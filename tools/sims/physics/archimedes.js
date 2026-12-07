/* الموائع السكونية: قاعدة أرخميدس — الطفو والانغمار */
(function () {
  var N = function (x, d) { return SIMS.ar(String(+x.toFixed(d == null ? 1 : d))); };
  var V = 0.001;
  function info(s) { var w = s.ro * V * 10, st = s.ro > s.rl ? 0 : s.ro === s.rl ? 1 : 2, fb = st === 2 ? w : s.rl * V * 10, f = st === 2 ? 0 : 1; return { w: w, st: st, fb: fb, app: st === 2 ? 0 : w - fb }; }
  var ST = ["ينغمر", "يعلق", "يطفو"];
  SIMS.register("phy_archimedes", {
    lesson: "الموائع السكونية", title: "قاعدة أرخميدس: الطفو والانغمار",
    goal: "جسمٌ حجمه ١ لتر (٠٫٠٠١ م³). غيّر كثافة الجسم وكثافة السائل، وراقب قوة الطفو والوزن الظاهري وحالة الجسم.",
    note: "قوة الطفو = وزن المائع المزاح. ينغمر الجسم إذا كانت كثافته أكبر من كثافة السائل، ويعلق إذا تساوتا، ويطفو إذا كانت أقل.",
    height: 250,
    controls: [{ k: "ro", label: "كثافة الجسم", min: 200, max: 3000, step: 100, v: 2000, unit: "كغم/م³", fmt: function (v) { return N(v, 0); } }, { k: "rl", label: "كثافة السائل", min: 800, max: 1400, step: 200, v: 1000, unit: "كغم/م³", fmt: function (v) { return N(v, 0); } }],
    readouts: [{ label: "وزن الجسم", fn: function (s) { return N(info(s).w, 1) + " نيوتن"; } }, { label: "قوة الطفو", fn: function (s) { return N(info(s).fb, 1) + " نيوتن"; } }, { label: "الوزن الظاهري", fn: function (s) { return N(info(s).app, 1) + " نيوتن"; } }, { label: "الحالة", fn: function (s) { return ST[info(s).st]; } }],
    tasks: [{ q: "اجعل كثافة الجسم أقل من السائل فيطفو", ok: function (s) { return s.ro < s.rl; } },
      { q: "اجعل الكثافتين متساويتين فيعلق الجسم", ok: function (s) { return s.ro === s.rl; } },
      { q: "اجعل كثافة الجسم أكبر فينغمر", ok: function (s) { return s.ro > s.rl; } }],
    draw: function (c, W, H, s, t, api) {
      var q = info(s), tx = 40, ty = 70, tw = 160, th = 160, top = ty + 20; c.fillStyle = "#8ec9ee"; c.globalAlpha = .6; c.fillRect(tx, top, tw, ty + th - top); c.globalAlpha = 1;
      c.strokeStyle = "#5c5030"; c.lineWidth = 3; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty + th); c.lineTo(tx + tw, ty + th); c.lineTo(tx + tw, ty); c.stroke();
      var sz = 44, cy, sub = q.st === 2 ? s.ro / s.rl : 1; if (q.st === 0) cy = ty + th - sz; else if (q.st === 1) cy = (top + ty + th) / 2 - sz / 2; else cy = top - sz * (1 - sub);
      c.fillStyle = "#0a5230"; c.fillRect(tx + tw / 2 - sz / 2, cy, sz, sz); api.text(c, ST[q.st], tx + tw / 2, cy + sz / 2, { size: 12, b: 1, col: "#fff" });
      c.strokeStyle = "#1b2b22"; c.lineWidth = 1; c.beginPath(); c.moveTo(tx, top); c.lineTo(tx + tw, top); c.stroke();
      api.arrow(c, 260, 150, 260, 150 - q.fb * 2.2 - 6, "#00a152", 4); api.text(c, "الطفو", 260, 166, { size: 12, b: 1, col: "#00a152" });
      api.arrow(c, 312, 100, 312, 100 + q.w * 2.2 + 6, "#d64545", 4); api.text(c, "الوزن", 312, 88, { size: 12, b: 1, col: "#d64545" });
      api.text(c, "الطفو = وزن المائع المزاح", 270, 40, { size: 12, b: 1 }); api.text(c, "الحالة: " + ST[q.st], 270, 62, { size: 15, b: 1, col: "#0a5230" });
    }
  });
})();
