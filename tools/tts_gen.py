"""يولّد <مجلّد التطبيق>/tts-map.js من tools/tts_data/tashkeel-<app>.json (للقراءة الصوتية، يُحمَّل كسولاً عند أول ضغط على «🔊 اسمع»).
الصيغة: window.TTSMAP=[…] مصفوفة من النصوص المشكَّلة (المفتاح يُشتقّ في المتصفّح بـ norm(value)) لتقليل الحجم؛
وما لا يطابق مفتاحه norm(قيمته) يُكتب زوجاً [مفتاح,قيمة]. الملف غير الموجود يعطي مصفوفة فارغة."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent / "tts_data"))
from norm import norm
D = Path(__file__).resolve().parent / "tts_data"
APP = {"math5": "math5", "science5": "sci5", "math6": "math6", "science6": "sci6",
       "math7": "math7", "math": "math8", "math9": "math9", "science7": "sci7", "science": "sci8", "science9": "sci9"}

def write_map(out_dir, sid):
    app = APP[sid]; f = D / f"tashkeel-{app}.json"; arr = []; bad = 0
    if f.exists():
        try:
            d = json.loads(f.read_text(encoding="utf-8"))
        except Exception as e:
            print("⚠ تعذّرت قراءة", f.name, e); d = {}
        for k, v in d.items():
            if not isinstance(v, str) or not v.strip(): continue
            v = " ".join(v.split())
            if norm(v) == norm(k):
                if v != norm(k): arr.append(v)       # بلا تشكيل فعلي: لا فائدة
            else: arr.append([norm(k), v]); bad += 1
    (Path(out_dir) / "tts-map.js").write_text("window.TTSMAP=" + json.dumps(arr, ensure_ascii=False, separators=(",", ":")) + ";", encoding="utf-8")
    print(f"  🔊 tts-map.js: {len(arr)} نصاً" + (f" ({bad} بمفتاح مختلف)" if bad else "") + ("" if f.exists() else " (لا ملف تشكيل بعد)"))
    return len(arr)
