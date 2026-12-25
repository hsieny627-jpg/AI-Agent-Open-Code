# 看素材用：把幾個模型排成一排拍一張（python v_pl.py 輸出名 高 俯角 名字,名字…）
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from lib import *
S = reset(); S.cycles.samples = 20; grad_world((.17, .30, .62), (.66, .62, .72), (.30, .32, .26), 1.0); sun(4.4, (1, .85, .64), .02); A = coll('A'); x = 0; h = 0
for n in sys.argv[4].split(','):
    L = recenter(imp(n))
    for o in L:
        a, b = bb(o); w = b[0] - a[0]; put(o, A, (x + w / 2, 0, 0)); print(n, o.name, len(o.data.polygons), (b - a).round(2), [m.name for m in o.data.materials], 'x', round(x, 2)); x += w * 1.08 + .02; h = max(h, b[2])
H = float(sys.argv[2]) or h * 1.05; ortho(x / 2, 0, H / 2, x, H, pitch=float(sys.argv[3]), px=float(sys.argv[5]) if len(sys.argv) > 5 else 1600 / x); f = ENV + '/r/' + sys.argv[1]; render(f + '.exr'); np.save(f + '.npy', exr(f + '.exr').astype(np.float16))
