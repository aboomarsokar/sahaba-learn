"""مفتاح التطابق بين نصّ الدرس المعروض ونصّه المشكَّل للصوت.
norm(s): يحذف التشكيل والتطويل، ويوحّد الفراغات. يجب أن يطابق مثيله في JS (tools/tts.js)."""
import re
_DIAC = re.compile(r"[ً-ٰٟۖ-ۭـ]")
def strip_diac(s): return _DIAC.sub("", s)
def norm(s):
    s = strip_diac(s).replace(" ", " ")
    return re.sub(r"\s+", " ", s).strip()
