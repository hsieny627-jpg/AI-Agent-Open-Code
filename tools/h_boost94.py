# tools/h_boost94.py — 2026-12-09 第九十四次 第二種 做法（第一種「切開 接 老師 的 h」電腦 聽寫 反而 變差：接縫 像 ㄆ，hop ➜ pop）
#   不 切開：母音 前面 那 一小段 h 的 氣聲（不 震動、過零率 高）整段 放大 到 母音 的 3 成，最後 20 毫秒 慢慢 回到 原本，接縫 平順。
#   用法：python3 tools/h_boost94.py 清單.json [只 試 幾個]；舊 檔 備份 在 listen/2026-12-09_P94/old/
import os, sys, json, shutil
__file__ = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'h_fix94.py')
exec(open(__file__).read().split("if __name__")[0])
def hreg(y):
    e, z = frames(y); vv = np.where((e > e.max() * .3) & (z < .15))[0]
    if not len(vv): return None
    v = int(vv[0]); vr = float(e[v:v + 16].mean())
    while v > 0 and z[v - 1] < .15 and e[v - 1] > vr * .08: v -= 1
    a = max(0, v - 36); seg = [i for i in range(a, v) if z[i] >= .1 and e[i] > vr * .004]
    if not seg: return None
    s0 = seg[0]; return s0, v, vr, float(np.sqrt((e[s0:v] ** 2).mean()))
def boost(y, tgt=float(os.environ.get('HT', .3)), gmax=float(os.environ.get('HG', 14))):
    r = hreg(y)
    if not r: return None
    s0, v, vr, hr = r; g = float(np.clip(tgt * vr / hr, 1, gmax))
    if g <= 1.05: return None
    G = np.ones(len(y), np.float32); a, b = s0 * W, v * W; up = int(SR * .012); dn = min(int(SR * float(os.environ.get('HD', .02))), (b - a) // 2)
    G[a:b] = g; G[a:a + up] = np.linspace(1, g, up)[:len(G[a:a + up])]; G[b - dn:b] = np.linspace(g, 1, dn)
    z = y * G; pk = float(np.abs(y).max()); m = float(np.abs(z).max())
    return z * (pk / m if m > pk else 1), g, (v - s0) * 5
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); lim = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    LI = os.path.join(ROOT, 'listen', '2026-12-09_P94'); os.makedirs(os.path.join(LI, 'old'), exist_ok=True); out = {}; seen = set()
    for p, wd in L:
        if p in seen: continue
        seen.add(p); fp = os.path.join(ROOT, p); bk = os.path.join(LI, 'old', p.replace('/', '__'))
        if not os.path.exists(bk): shutil.copy(fp, bk)
        r = boost(load(bk))
        if r is None: shutil.copy(bk, fp); out[p] = ['same']; continue
        save(r[0], fp); out[p] = ['boost', round(r[1], 2), r[2]]
        if lim and len(out) >= lim: break
    json.dump(out, open(os.path.join(LI, '_boost.json'), 'w'), ensure_ascii=False)
    print({k: sum(1 for v in out.values() if v[0] == k) for k in ('boost', 'same')})
