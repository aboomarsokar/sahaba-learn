import sys, random, importlib, traceback
sys.path.insert(0, '.')
from lib import *
def probe(mod, only=None, n=60, show=1):
    u = importlib.import_module(mod)
    for L in u.LES:
        if only and only not in L['t']: continue
        for lv, fn in L['mk']:
            bad = 0; err = None; samp = None
            for k in range(n):
                r = random.Random(f"p|{k}")
                try:
                    res = fn(r)
                    q, a, ws = res[0], res[1], res[2]
                    cf = (lambda s: ('s', s)) if (len(res) > 4 and res[4]) else canon
                    c = {cf(a)}
                    gw = []
                    for w in ws:
                        if cf(w) not in c: c.add(cf(w)); gw.append(w)
                    if len(gw) < 3: bad += 1; samp = samp or (q, a, ws)
                except Exception as e:
                    err = traceback.format_exc().splitlines()[-1]; bad += 1; break
            if bad or err: print("BAD", L['t'], lv, getattr(fn,'__name__','?'), bad, err, samp)
            elif show:
                res = fn(random.Random("s"))
                print("  ok", lv, res[0][:70], "→", res[1])
if __name__ == "__main__":
    probe(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None, show=0)
