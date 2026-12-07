"""يطبع مجموعات الألعاب (كل ثلاثة دروس): python3 tools/content_game/groups.py <key>… ← JSON {key, groups}.  --src يكتب نصّ الدروس أيضاً إلى ملفّ: groups.py --src out.json key"""
import sys, json
from pathlib import Path
R = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R)); sys.path.insert(0, str(R / "content_act"))
import check as ca, make_pack8 as mp
if __name__ == "__main__":
    a = sys.argv[1:]; src = None
    if a and a[0] == "--src": src = a[1]; a = a[2:]
    for k in a:
        units = ca.units_of(k); fl = (k in ("physics", "chemistry", "biology") or k[:6] in ("arabic", "englis"))
        if fl: units = [{"title": k, "lessons": [l for un in units for l in un["lessons"]]}]
        print(json.dumps({"key": k, "groups": [[units[u]["lessons"][i]["t"] for i in ch] for u, ch in mp.groups(units, fl)]}, ensure_ascii=False))
        if src: json.dump([{"unit": u.get("title"), "lessons": [{"t": l["t"], "e": l["e"]} for l in u["lessons"]]} for u in units], open(src, "w", encoding="utf-8"), ensure_ascii=False)
