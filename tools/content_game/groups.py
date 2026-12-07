"""يطبع مجموعات الألعاب (كل ثلاثة دروس) لتطبيقٍ: python3 tools/content_game/groups.py science5  ← أسطر JSON {key, groups:[[عناوين الدروس]]}"""
import sys, json
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import make_pack8 as mp
if __name__ == "__main__":
    for k in sys.argv[1:]:
        if k == "science6":
            import make_sci6 as m6
            cap = {}
            m6.build = lambda u: cap.setdefault("u", u)
            m6.main()
            units = cap["u"]
        else:
            units = {"science": mp.science_units, "science7": lambda: mp.science7_units()[0], "science5": lambda: mp.science5_units()[0], "science9": lambda: mp.science9_units()[0]}[k]()
        print(json.dumps({"key": k, "groups": [[units[u]["lessons"][i]["t"] for i in ch] for u, ch in mp.groups(units)]}, ensure_ascii=False))
