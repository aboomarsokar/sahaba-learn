# مساعدات بناء بيانات تطبيق العربية للسادس
Q = []
def _add(sem, cat, key, t, q, a, w):
    Q.append([sem, cat, key, t, q, a, w])
class L:
    """سياق درس: يضيف أسئلةً لدرسٍ محدّد"""
    def __init__(self, sem, cat, key): self.sem, self.cat, self.key = sem, cat, key
    def mc(self, q, a, *w): _add(self.sem, self.cat, self.key, 'mc', q, a, list(w)); return self
    def fill(self, q, a, *w): _add(self.sem, self.cat, self.key, 'fill', q, a, list(w)); return self
    def tf(self, q, ok):
        _add(self.sem, self.cat, self.key, 'tf', q, 'صواب' if ok else 'خطأ', ['خطأ' if ok else 'صواب']); return self
UNITS = []
def unit(**k): UNITS.append(k)
