/* العناصر الكيميائية في حياتنا: مستكشف عنصر من الجدول الدوري (العدد الذري والكتلي والتوزيع والدورة والمجموعة) */
SIMS.register("che_element_explorer", {
  lesson: "العناصر الكيميائية في حياتنا", title: "مستكشف العناصر في الجدول الدوري",
  goal: "اضغط على أيّ عنصر في الجدول؛ سترى توزيعه الإلكتروني ودورته ومجموعته ورقم تأكسده.",
  note: "رقم الدورة = عدد مستويات الطاقة، ورقم المجموعة = عدد إلكترونات التكافؤ (المستوى الأخير). عناصر المجموعة الواحدة متشابهة في خصائصها.",
  tasks: [
    { q: "اختر الصوديوم Na وتأمّل توزيعه ٢، ٨، ١", ok: function (s) { return s.seen.Na; } },
    { q: "اعثر على العنصر الذي توزيعه ٢، ٨، ٢ (الدورة ٣، المجموعة IIA)", ok: function (s) { return s.cfg === "2,8,2"; } },
    { q: "اختر غازاً نبيلاً (المجموعة VIIIA) لا يشكّل مركبات", ok: function (s) { return s.noble; } }],
  init: function (s) { s.seen = {}; s.cfg = ""; s.noble = false; },
  custom: function (host, api, s) {
    var EL = [["Li", "ليثيوم", 3, 7], ["Be", "بيريليوم", 4, 9], ["B", "بورون", 5, 11], ["C", "كربون", 6, 12], ["N", "نيتروجين", 7, 14], ["O", "أكسجين", 8, 16], ["F", "فلور", 9, 19], ["Ne", "نيون", 10, 20],
      ["Na", "صوديوم", 11, 23], ["Mg", "مغنيسيوم", 12, 24], ["Al", "ألمنيوم", 13, 27], ["Si", "سيليكون", 14, 28], ["P", "فوسفور", 15, 31], ["S", "كبريت", 16, 32], ["Cl", "كلور", 17, 35], ["Ar", "أرجون", 18, 40], ["K", "بوتاسيوم", 19, 39], ["Ca", "كالسيوم", 20, 40]];
    var ROM = ["", "IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"], GN = { 1: "الفلزات القلوية", 2: "الفلزات القلوية الترابية", 7: "الهالوجينات", 8: "الغازات النبيلة (الخاملة)" };
    function cfgOf(z) { var cap = [2, 8, 8, 2], out = [], r = z; for (var i = 0; i < 4 && r > 0; i++) { var k = Math.min(cap[i], r); out.push(k); r -= k; } return out; }
    var ar = api.ar, E = api.el, grid = E("div"); grid.style.cssText = "display:grid;grid-template-columns:repeat(8,1fr);gap:4px;direction:ltr;margin-bottom:8px";
    var cells = {}, hd = ["IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"];
    hd.forEach(function (h) { var d = E("div", "", h); d.style.cssText = "font-size:.72rem;text-align:center;color:#7a6a40;font-weight:700"; grid.appendChild(d); });
    for (var p = 2; p <= 4; p++) for (var g = 1; g <= 8; g++) {
      var e = EL.filter(function (x) { var c = cfgOf(x[2]); return c.length === p && (c[c.length - 1] === g || (p === 4 && c[c.length - 1] === g)); })[0];
      if (!e) { grid.appendChild(E("div")); continue; }
      (function (e) { var b = E("button", "", e[0]); b.type = "button"; b.style.cssText = "border:2px solid #e9dfc8;background:#fffdf0;border-radius:10px;padding:8px 0;font-weight:700;font-size:.95rem;color:#0a5230"; b.onclick = function () { pick(e); }; cells[e[0]] = b; grid.appendChild(b); })(e);
    }
    var cv = E("canvas"); cv.width = 720; cv.height = 400; cv.style.cssText = "width:100%;background:#fbf8ef;border:2px solid #e9dfc8;border-radius:14px"; var c = cv.getContext("2d"); c.scale(2, 2);
    var info = E("div", "ro"); host.append(grid, cv, info);
    function pick(e, init) {
      var z = e[2], cf = cfgOf(z), val = cf[cf.length - 1], per = cf.length, grp = val, key = cf.join(",");
      s.seen[e[0]] = true; s.cfg = key; s.noble = grp === 8; Object.keys(cells).forEach(function (k) { cells[k].style.background = k === e[0] ? "#ffc107" : "#fffdf0"; });
      c.clearRect(0, 0, 360, 200); c.fillStyle = "#fbf8ef"; c.fillRect(0, 0, 360, 200);
      var cx = 180, cy = 100, sp = per === 4 ? 21 : 24, r0 = 26;
      cf.forEach(function (n, i) { var r = r0 + sp * i; c.strokeStyle = "#b9ad88"; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
        for (var j = 0; j < n; j++) { var a = j / n * 6.2832 - 1.57 + i * .4; c.fillStyle = i === per - 1 ? "#ffc107" : "#00a152"; c.strokeStyle = "#0a5230"; c.lineWidth = 1; c.beginPath(); c.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 0, 7); c.fill(); c.stroke(); } });
      c.fillStyle = "#d64545"; c.beginPath(); c.arc(cx, cy, 18, 0, 7); c.fill(); api.text(c, e[0], cx, cy, { b: 1, size: 15, col: "#fff", ltr: 1 });
      api.text(c, "مستوى التكافؤ", 60, 18, { size: 11, col: "#7a6a40" }); c.fillStyle = "#ffc107"; c.beginPath(); c.arc(112, 18, 4.5, 0, 7); c.fill();
      var ox = grp <= 3 ? "+" + ar(grp) : (grp >= 5 && grp <= 7 ? "−" + ar(8 - grp) : (grp === 8 ? "لا يوجد" : "—"));
      var ty = grp <= 3 && e[0] !== "Be" && e[0] !== "B" ? "أيونية فقط" : (grp >= 5 && grp <= 7 ? "أيونية وتشاركية" : (grp === 8 ? "لا يشكّل مركبات" : "—"));
      var rows = [["العنصر", e[1] + " (" + e[0] + ")"], ["العدد الذري Z", ar(z)], ["العدد الكتلي A", ar(e[3])], ["التوزيع الإلكتروني", cf.map(ar).join(", ")], ["الدورة", ar(per)], ["المجموعة", ROM[grp] + (GN[grp] ? " — " + GN[grp] : "")], ["إلكترونات التكافؤ", ar(val)], ["رقم التأكسد", ox], ["نوع المركبات", ty]];
      info.innerHTML = ""; rows.forEach(function (r) { var d = E("div", "", r[0]), b = E("b", "", r[1]); b.style.direction = r[0] === "التوزيع الإلكتروني" ? "ltr" : "rtl"; d.appendChild(b); info.appendChild(d); });
      if (!init) api.change();
    }
    pick(EL[3], true);
  }
});
