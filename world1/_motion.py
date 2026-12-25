# 真人動作（ACCAD / The Ohio State University, Open Motion Project, CC BY 3.0）➜ world1/h/mo.bin
# 用法：python world1/_motion.py 解壓縮的 BVH 資料夾 （Male1_bvh/ Male2_bvh/ …，網址 https://accad.osu.edu/research/motion-lab/mocap-system-and-data ）
# 做法：只看每一個關節在哪裡 ➜ 算出每一根骨頭的方向（手肘、膝蓋只往一邊彎）➜ 套到我們的骨架（T 字姿勢 ＝ 全部不轉）
import sys, os, re, json, struct, numpy as np
SRC = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9); cr = np.cross; T_ = lambda M: np.swapaxes(M, -1, -2)
def load(f):
    L = open(f, errors='ignore').read().split('\n'); J = []; st = []; i = 0; ch = 0; end = 0; cur = 0
    while not L[i].strip().startswith('MOTION'):
        t = L[i].split(); i += 1
        if not t: continue
        if t[0] in ('ROOT', 'JOINT'): J.append(dict(n=t[1], p=st[-1] if st else -1, c=[], o=None, e=None)); cur = len(J) - 1; end = 0
        elif t[0] == 'End': end = 1
        elif t[0] == '{': st.append(-9 if end else cur)
        elif t[0] == '}': st.pop(); end = 0
        elif t[0] == 'OFFSET':
            v = np.array(list(map(float, t[1:4])))
            if st[-1] == -9: J[[s for s in st if s >= 0][-1]]['e'] = v
            else: J[st[-1]]['o'] = v
        elif t[0] == 'CHANNELS': J[st[-1]]['c'] = [(x, ch + k) for k, x in enumerate(t[2:])]; ch += int(t[1])
    n = int(re.findall(r'\d+', L[i + 1])[0]); dt = float(L[i + 2].split(':')[1]); return J, dt, np.array([list(map(float, x.split())) for x in L[i + 3:i + 3 + n] if x.strip()])
def fk(f):
    J, dt, M = load(os.path.join(SRC, f)); st = max(1, round((1 / 30) / dt)); M = M[::st]; dt *= st; n = len(M); P, G, E = {}, [], {}
    def rot(ax, a): c, s = np.cos(a), np.sin(a); o = np.zeros_like(a); i = o + 1; return np.stack([np.stack(r, -1) for r in {'X': [[i, o, o], [o, c, -s], [o, s, c]], 'Y': [[c, o, s], [o, i, o], [-s, o, c]], 'Z': [[c, -s, o], [s, c, o], [o, o, i]]}[ax]], -2)
    pos = []
    for k, j in enumerate(J):
        T = np.repeat(j['o'][None], n, 0).astype(float); R = np.repeat(np.eye(3)[None], n, 0)
        for c, i in j['c']:
            if c.endswith('position'): T[:, 'XYZ'.index(c[0])] = M[:, i]
            else: R = R @ rot(c[0], np.radians(M[:, i]))
        if j['p'] < 0: pos.append(T); G.append(R)
        else: pos.append(pos[j['p']] + np.einsum('nij,nj->ni', G[j['p']], T)); G.append(G[j['p']] @ R)
        P[j['n']] = pos[-1]
        if j['e'] is not None: P[j['n'] + '_e'] = pos[-1] + np.einsum('nij,j->ni', G[-1], j['e'])
    return P, {j['n']: G[k] for k, j in enumerate(J)}, dt
def ortho(X, Y):  # X 為主
    X = nz(X); Z = nz(cr(X, Y)); return np.stack([X, cr(Z, X), Z], -1)
def m2q(M):
    M = M.reshape(-1, 3, 3); w = 1 + M[:, 0, 0] + M[:, 1, 1] + M[:, 2, 2]; Q = np.zeros((len(M), 4)); t = [np.stack([M[:, 2, 1] - M[:, 1, 2], M[:, 0, 2] - M[:, 2, 0], M[:, 1, 0] - M[:, 0, 1], w], 1), np.stack([1 + M[:, 0, 0] - M[:, 1, 1] - M[:, 2, 2], M[:, 0, 1] + M[:, 1, 0], M[:, 0, 2] + M[:, 2, 0], M[:, 2, 1] - M[:, 1, 2]], 1), np.stack([M[:, 0, 1] + M[:, 1, 0], 1 - M[:, 0, 0] + M[:, 1, 1] - M[:, 2, 2], M[:, 1, 2] + M[:, 2, 1], M[:, 0, 2] - M[:, 2, 0]], 1), np.stack([M[:, 0, 2] + M[:, 2, 0], M[:, 1, 2] + M[:, 2, 1], 1 - M[:, 0, 0] - M[:, 1, 1] + M[:, 2, 2], M[:, 1, 0] - M[:, 0, 1]], 1)]
    t = np.stack(t, 1); k = np.argmax(np.linalg.norm(t, axis=2), 1); return nz(t[np.arange(len(M)), k])
def qm(q): x, y, z, w = [q[..., i] for i in range(4)]; return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)
def cont(q):  # 同一邊
    q = q.copy()
    for i in range(1, len(q)):
        if q[i] @ q[i - 1] < 0: q[i] = -q[i]
    return q
def smooth(a, s):
    if s <= 0: return a
    r = int(s * 3 + 1); k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum(); p = np.concatenate([a[:1].repeat(r, 0), a, a[-1:].repeat(r, 0)]); return np.stack([np.convolve(p.reshape(len(p), -1)[:, i], k, 'valid') for i in range(p.reshape(len(p), -1).shape[1])], 1).reshape(a.shape)
def slq(a, b, t):  # 四元數中間值
    d = (a * b).sum(-1, keepdims=True); b = np.where(d < 0, -b, b); d = np.clip(np.abs(d), 0, 1); th = np.arccos(d); s = np.sin(th); f = s < 1e-4; s = np.where(f, 1, s); return nz(np.where(f, a * (1 - t) + b * t, (np.sin((1 - t) * th) * a + np.sin(t * th) * b) / s))
KEY = ['hips', 'spine', 'chest', 'uchest', 'neck', 'head', 'shL', 'uaL', 'laL', 'haL', 'shR', 'uaR', 'laR', 'haR', 'ulL', 'llL', 'ftL', 'toL', 'ulR', 'llR', 'ftR', 'toR']
def frames(P, G):  # 骨盆、胸、頭、腳的方向（還沒校正）
    F = {}; mid = (P['LeftUpLeg'] + P['RightUpLeg']) / 2; F['p'] = ortho(P['LeftUpLeg'] - P['RightUpLeg'], P['Spine'] - mid); F['c'] = ortho(P['LeftArm'] - P['RightArm'], P['Neck'] - P['Spine']); F['h'] = G['Head']
    for s in ('Left', 'Right'): z = nz(P[s + 'ToeBase'] - P[s + 'Foot']); x = nz(cr(P[s + 'Foot'] * 0 + np.array([0, 1., 0]), z)); F['f' + s[0]] = np.stack([x, cr(z, x), z], -1); F['g' + s[0]] = G[s + 'Foot']
    return F
REF = {}
def ref(sub, f, a, b):
    P, G, dt = fk(f); P = {k: v[a:b].mean(0, keepdims=True) for k, v in P.items()}; G = {k: np.stack([qmean(v[a:b])]) for k, v in G.items()}; F = frames(P, G); x = F['p'][0][:, 0] * np.array([1, 0, 1]); Y0 = ortho(x[None], np.array([[0, 1., 0]]))[0]; REF[sub] = dict(O={k: Y0.T @ F[k][0] for k in F}, hip=float((P['LeftUpLeg'][0, 1] + P['RightUpLeg'][0, 1]) / 2 - min(P['LeftToeBase'][0, 1], P['RightToeBase'][0, 1])), foot=float(P['LeftFoot'][0, 1]), toe=float(P['LeftToeBase'][0, 1]))
def qmean(M): q = cont(m2q(M)); return qm(nz(q.mean(0))[None])[0]
MYHIP = .917 - .03
def clip(sub, f, a, b, yaw='start', legs=1.0, arms=1.0, lean=0, sway=.35, sm=.6):
    """f 的第 a～b 格 ➜ {骨頭: 四元數}, 屁股位移；yaw ＝ start（第一格朝前）、move（跑的方向朝前）"""
    P, G, dt = fk(f); r = REF[sub]; n = len(P['Hips']); a0, b0 = max(0, a - 8), min(n, b + 9); P = {k: smooth(v[a0:b0], sm) for k, v in P.items()}; G = {k: v[a0:b0] for k, v in G.items()}; F = frames(P, G); F = {k: F[k] @ r['O'][k].T for k in F}; sc = MYHIP / r['hip']
    if yaw == 'move': d = P['Hips'][-1] - P['Hips'][0]
    else: d = F['p'][a - a0][:, 2]
    th = np.arctan2(d[0], d[2]) + (yaw if isinstance(yaw, (int, float)) else 0); c, s = np.cos(-th), np.sin(-th); Ry = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]); P = {k: v @ Ry.T for k, v in P.items()}; F = {k: Ry @ v for k, v in F.items()}; Q = {}; W = {}
    m = len(P['Hips']); W['hips'] = F['p']; qp, qc = cont(m2q(F['p'])), cont(m2q(F['c'])); W['spine'] = qm(slq(qp, qc, .34)); W['chest'] = qm(slq(qp, qc, .68)); W['uchest'] = F['c']; qh = cont(m2q(F['h'])); W['neck'] = qm(slq(cont(m2q(F['c'])), qh, .45)); W['head'] = F['h']
    for s, sg in (('L', 1), ('R', -1)):
        S = 'Left' if sg > 0 else 'Right'; A, E, H, HE = P[S + 'Arm'], P[S + 'ForeArm'], P[S + 'Hand'], P[S + 'Hand_e']; W['sh' + s] = F['c']; u, v = nz(E - A), nz(H - E); nn = cr(u, v); w = np.clip((np.linalg.norm(nn, axis=1) - .10) / .25, 0, 1); hy = -nz(nn) * sg; Y = np.zeros((m, 3)); k0 = int(np.argmax(w)); Y[k0] = hy[k0]
        for rg in (range(k0 + 1, m), range(k0 - 1, -1, -1)):
            for i in rg: q = Y[i - 1 if rg.step > 0 else i + 1]; q = q - u[i] * (q @ u[i]); q = q / max(np.linalg.norm(q), 1e-6); t = hy[i] if hy[i] @ q > -.2 else q; z = q * (1 - w[i]) + t * w[i]; Y[i] = z / max(np.linalg.norm(z), 1e-6)
        if arms != 1: pass
        fr = lambda x: np.stack([x * sg, nz(Y - x * (Y * x).sum(1, keepdims=True)), cr(x * sg, nz(Y - x * (Y * x).sum(1, keepdims=True)))], -1); W['ua' + s] = fr(u); W['la' + s] = fr(v); h = nz(HE - H); h = nz(v * .45 + h * .55); W['ha' + s] = fr(h)
        K, C, B, Fo, To = P[S + 'UpLeg'], P[S + 'Leg'], P[S + 'Foot'], P[S + 'ToeBase'], P[S + 'ToeBase_e']; u, v = nz(C - K), nz(B - C); nn = cr(u, v); w = np.clip((np.linalg.norm(nn, axis=1) - .10) / .22, 0, 1); lat = F['p'][:, :, 0]; hx = nz(nn); X = nz(lat * (1 - w)[:, None] * 1.0 + np.where((hx * lat).sum(1, keepdims=True) > -.1, hx, lat) * w[:, None]); X = nz(smooth(X, .8)); fl = lambda y: np.stack([nz(X - y * (X * y).sum(1, keepdims=True)), -y, cr(nz(X - y * (X * y).sum(1, keepdims=True)), -y)], -1); W['ul' + s] = fl(u); W['ll' + s] = fl(v); W['ft' + s] = F['f' + s]
        pit = np.clip(np.arcsin(np.clip(-F['f' + s][:, 1, 2], -1, 1)), 0, 1.0); low = np.clip(1 - (P[S + 'ToeBase'][:, 1] - r['toe']) / 9., 0, 1); a_ = pit * low; W['to' + s] = W['ft' + s] @ np.stack([np.stack([a_ * 0 + 1, a_ * 0, a_ * 0], -1), np.stack([a_ * 0, np.cos(a_), np.sin(a_)], -1), np.stack([a_ * 0, -np.sin(a_), np.cos(a_)], -1)], -2)
    par = dict(hips=None, spine='hips', chest='spine', uchest='chest', neck='uchest', head='neck'); 
    for s in 'LR': par.update({'sh' + s: 'uchest', 'ua' + s: 'sh' + s, 'la' + s: 'ua' + s, 'ha' + s: 'la' + s, 'ul' + s: 'hips', 'll' + s: 'ul' + s, 'ft' + s: 'll' + s, 'to' + s: 'ft' + s})
    for k in KEY: Q[k] = cont(m2q(W[k] if par[k] is None else T_(W[par[k]]) @ W[k]))[a - a0:a - a0 + (b - a)]
    hp = (P['LeftUpLeg'] + P['RightUpLeg']) / 2; y = (hp[:, 1] - min(r['toe'], 99)) * sc; xz = hp[:, [0, 2]] * sc; lowp = smooth(xz, 7) if sway != 'all' else xz * 0 + xz[a - a0]; xz = (xz - lowp) * (1 if sway == 'all' else sway); T = np.stack([xz[:, 0], y - MYHIP, xz[:, 1]], 1)[a - a0:a - a0 + (b - a)]
    if legs != 1 or lean:  # 步伐更大、身體往前壓
        for k in ('ulL', 'ulR'): Q[k] = nz(slq(np.zeros_like(Q[k]) + np.array([0, 0, 0, 1.]), Q[k], 1.0) + 0); q = Q[k]; ang = 2 * np.arctan2(q[:, 0], q[:, 3]); d = ang * (legs - 1); Q[k] = qmulA(np.stack([np.sin(d / 2), 0 * d, 0 * d, np.cos(d / 2)], 1), q)
    return Q, T
def qmulA(a, b): x, y, z, w = a.T; X, Y, Z, W = b.T; return np.stack([w * X + x * W + y * Z - z * Y, w * Y - x * Z + y * W + z * X, w * Z + x * Y - y * X + z * W, w * W - x * X - y * Y - z * Z], 1)
def loop(sub, f, lo, hi, per, **kw):  # 找最像的兩格 ➜ 一個循環，尾巴慢慢接回開頭
    Q, T = clip(sub, f, lo, hi, **kw); n = hi - lo; best = None
    V = np.concatenate([Q[k] * (2 if k[:2] in ('ul', 'll') else 1) for k in KEY if k != 'hips'], 1)
    for s in range(1, n - per[0] - 1):
        for p in range(per[0], per[1] + 1):
            if s + p >= n - 1: continue
            e = np.abs(V[s] - V[s + p]).sum() + .7 * np.abs((V[s + 1] - V[s]) - (V[s + p + 1] - V[s + p])).sum()
            if best is None or e < best[0]: best = (e, s, p)
    e, s, p = best; w = max(3, p // 4); print('   循環', f, '從', lo + s, '長', p, '差', round(float(e), 2)); out = {}
    def tail(A, quat):
        B = A[s:s + p].copy()
        for i in range(w): j = p - w + i; t = (i + 1) / (w + 1); t = t * t * (3 - 2 * t); c = A[max(s - w + i, 0)]; B[j] = slq(A[s + j][None], c[None], np.array([[t]]))[0] if quat else A[s + j] * (1 - t) + c * t
        return B
    return {k: tail(Q[k], True) for k in Q}, tail(T, False)
OUTC = {}
def put(name, qt, lp=0, fps=30): OUTC[name] = dict(Q=qt[0], T=qt[1], lp=lp, fps=fps); print(name, len(qt[1]), '格')
# ── 手擺的姿勢（滑翔、衝刺、縮成一團、被撞、騎乘）：說出每一節手腳往哪裡 ──
def eul(x, y, z):  # Y·X·Z（度）
    x, y, z = np.radians([x, y, z]) / 2; qx = np.array([np.sin(x), 0, 0, np.cos(x)]); qy = np.array([0, np.sin(y), 0, np.cos(y)]); qz = np.array([0, 0, np.sin(z), np.cos(z)]); return qmulA(qmulA(qy[None], qx[None]), qz[None])[0]
def pose(T=(0, 0, 0), hips=(0, 0, 0), spine=(0, 0, 0), chest=(0, 0, 0), uchest=(0, 0, 0), neck=(0, 0, 0), head=(0, 0, 0), aL=None, aR=None, lL=None, lR=None, fL=(0, 0, 0), fR=(0, 0, 0), hL=(0, 0), hR=(0, 0), sL=(0, 0, 0), sR=(0, 0, 0)):
    """aL ＝ (上手臂往哪裡, 前手臂往哪裡)；lL ＝ (大腿, 小腿)；方向都是「身體站直的時候」：x 左、y 上、z 前（胸、骨盆的座標）；hL ＝ 手掌（往外翻幾度、往手背彎幾度）；sL ＝ 肩膀"""
    Q = {k: np.array([0, 0, 0, 1.]) for k in KEY}; n1 = lambda v: np.array(v, float) / np.linalg.norm(v)
    for k, v in dict(hips=hips, spine=spine, chest=chest, uchest=uchest, neck=neck, head=head).items(): Q[k] = eul(*v)
    for s, sg, A, L, f in (('L', 1, aL, lL, fL), ('R', -1, aR, lR, fR)):
        u, v = map(n1, A); nn = np.cross(u, v); hy = -n1(nn) * sg if np.linalg.norm(nn) > .06 else np.array([0, 1., 0]); fr = lambda x: (lambda Y: np.stack([x * sg, Y, np.cross(x * sg, Y)], -1))(n1(hy - x * (hy @ x))); W1, W2 = fr(u), fr(v); Q['ua' + s] = m2q(W1[None])[0]; Q['la' + s] = m2q((W1.T @ W2)[None])[0]; hh = hL if sg > 0 else hR; Q['ha' + s] = qmulA(eul(-hh[0], 0, 0)[None], eul(0, 0, hh[1] * sg)[None])[0]; Q['sh' + s] = eul(*(sL if sg > 0 else sR))
        u, v = map(n1, L); nn = np.cross(u, v); X = n1(nn) if np.linalg.norm(nn) > .06 and nn[0] > 0 else np.array([1., 0, 0]); fl = lambda y: (lambda q: np.stack([q, -y, np.cross(q, -y)], -1))(n1(X - y * (X @ y))); W1, W2 = fl(u), fl(v); Q['ul' + s] = m2q(W1[None])[0]; Q['ll' + s] = m2q((W1.T @ W2)[None])[0]; Q['ft' + s] = eul(*f)
    return Q, np.array(T, float)
def poses(L, n, lp):  # 幾個姿勢平均排開
    m = len(L); Q = {k: [] for k in KEY}; T = []
    for i in range(n):
        u = i / n * m if lp else i / max(n - 1, 1) * (m - 1); a = int(u); t = u - a; t = t * t * (3 - 2 * t); A, B = L[a % m], L[(a + 1) % m]
        for k in KEY: Q[k].append(slq(A[0][k][None], B[0][k][None], np.array([[t]]))[0])
        T.append(A[1] * (1 - t) + B[1] * t)
    return {k: cont(np.array(v)) for k, v in Q.items()}, np.array(T)
def roll0(qt):  # 跑步：第 0 格 ＝ 左腳往前踩地
    q = qt[0]['ulL']; k = int(np.argmin([2 * np.arctan2(v[0], v[3]) if v[3] > 0 else 2 * np.arctan2(-v[0], -v[3]) for v in q])); return {a: cont(np.roll(v, -k, 0)) for a, v in qt[0].items()}, np.roll(qt[1], -k, 0)
def cut(qt, a, b): return {k: v[a:b] for k, v in qt[0].items()}, qt[1][a:b]
def yaw0(qt, i):  # 第 i 格的身體朝前
    q = qt[0]['hips'][i]; z = qm(q[None])[0][:, 2]; th = np.arctan2(z[0], z[2]); h = np.array([0, np.sin(-th / 2), 0, np.cos(-th / 2)]); Q = dict(qt[0]); Q['hips'] = cont(qmulA(np.repeat(h[None], len(Q['hips']), 0), Q['hips'])); c, s = np.cos(-th), np.sin(-th); T = qt[1] @ np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]).T; return Q, T
# ── 校正：站直的那幾格 ＝ 我們的站直 ──
M2, M1 = 'Male2_bvh/', 'Male1_bvh/'
def build():
    ref('m2', M2 + 'Male2_D1_StandToReady.bvh', 0, 8); ref('m1', M1 + 'Male1_A1_Stand.bvh', 0, 20); X3 = M2 + 'Male2_Extended_3.bvh'
    put('stand', loop('m1', M1 + 'Male1_A2_Sway.bvh', 5, 120, (60, 100), sway='all'), 1)
    I_ = lambda b, a, k: pose(T=(-.035, -.010 - .004 * b, 0), hips=(-1, 9 + k, 2.5), spine=(-1 + .5 * b, -3, -2), chest=(-2 + 1.0 * b, -5, -2), uchest=(-3 + 1.2 * b, -6 - k, -1.5), neck=(3 - b, 1, 1), head=(5 - b, 3 + k * .6, 2), aL=((.30, -1, -.16 - .02 * a), (.20, -1, .40 + .05 * a)), aR=((-.34, -.92, .06 + .03 * a), (-.72, .16 + .05 * a, .66)), lL=((.20, -1, .20), (.10, -1, -.12)), lR=((-.03, -1, .02), (-.01, -1, -.05)), fL=(-4, 22, 0), fR=(2, -14, 0), hL=(12, -10 - 3 * a), hR=(98, 20 + 4 * a), sL=(0, 0, -2 + 1.2 * b), sR=(0, 0, 2 - 1.2 * b))
    put('hero', poses([I_(0, 0, 0), I_(1, .6, 1.5), I_(.2, 1, 2.5), I_(.9, .4, 1)], 120, 1), 1)
    put('ready', cut(clip('m2', M2 + 'Male2_D1_StandToReady.bvh', 0, 88, sway='all'), 14, 88))
    put('run', loop('m2', M2 + 'Male2_C3_Run.bvh', 3, 55, (19, 26), yaw='move'), 1); OUTC['run'].update(zip('QT', roll0((OUTC['run']['Q'], OUTC['run']['T']))))
    put('sprint', loop('m1', M1 + 'Male1_C03_Run.bvh', 2, 44, (15, 22), yaw='move'), 1); OUTC['sprint'].update(zip('QT', roll0((OUTC['sprint']['Q'], OUTC['sprint']['T']))))
    put('stop', clip('m2', M2 + 'Male2_C2_RunToStand.bvh', 0, 60, yaw='move'))
    put('jump', clip('m2', M2 + 'Male2_C19_RunToJumpToWalk.bvh', 9, 46, yaw='move'))
    put('s1', yaw0(clip('m2', X3, 304, 340, sway='all'), 18)); put('s2', yaw0(clip('m2', X3, 1146, 1182, sway='all'), 20)); put('s3', clip('m2', X3, 1066, 1132, sway='all'))
    G = lambda a, b, c: pose(hips=(60 + a, 0, 0), spine=(-3, 0, 0), chest=(-5, 0, 0), uchest=(-8, 0, 0), neck=(-18, 0, 0), head=(-26, 0, 0), aL=((.93, .08 + b, -.34), (.88, -.06 + b, -.44)), aR=((-.93, .08 + b, -.34), (-.88, -.06 + b, -.44)), lL=((.10, -1, .04 + c), (.05, -1, -.30 + c)), lR=((-.09, -1, .16 - c), (-.05, -.86, -.52 - c)), fL=(34, 0, 0), fR=(38, 0, 0))
    put('glide', poses([G(0, 0, 0), G(3, .07, .05), G(1, .02, .02), G(-2, -.05, -.04)], 48, 1), 1)
    put('dash', poses([pose(hips=(66, 14, 0), spine=(-2, 6, 0), chest=(-4, 10, 0), uchest=(-4, 12, 0), neck=(-20, -18, 0), head=(-26, -16, 0), aL=((.55, .72, .42), (.18, .95, .25)), aR=((-.82, -.45, -.36), (-.72, -.55, -.42)), lL=((.10, -1, .22), (.04, -.8, -.6)), lR=((-.10, -1, -.12), (-.04, -1, -.22)), fL=(36, 0, 0), fR=(40, 0, 0))] * 2, 2, 0))
    put('tuck', poses([pose(hips=(20, 0, 0), spine=(18, 0, 0), chest=(20, 0, 0), uchest=(14, 0, 0), neck=(10, 0, 0), head=(12, 0, 0), aL=((.30, -.62, .72), (-.10, -.62, .78)), aR=((-.30, -.62, .72), (.10, -.62, .78)), lL=((.12, .12, 1), (.04, -1, -.10)), lR=((-.12, .02, 1), (-.04, -1, -.18)), fL=(24, 0, 0), fR=(24, 0, 0))] * 2, 2, 0))
    put('hurt', poses([pose(hips=(-24, 0, 0), spine=(-8, 0, 0), chest=(-8, 0, 0), uchest=(-4, 0, 0), neck=(16, 0, 0), head=(16, 0, 0), aL=((.72, .18, .68), (.52, .35, .78)), aR=((-.72, .10, .70), (-.55, .20, .80)), lL=((.12, -.76, .64), (.06, -1, .12)), lR=((-.12, -.92, .36), (-.06, -.88, -.46)), fL=(16, 0, 0), fR=(24, 0, 0))] * 2, 2, 0))
    put('ride', poses([pose(T=(0, .02, 0), hips=(14, 0, 0), spine=(4, 0, 0), chest=(6, 0, 0), uchest=(4, 0, 0), neck=(-14, 0, 0), head=(-12, 0, 0), aL=((.30, -.72, .62), (.02, -.22, .97)), aR=((-.30, -.72, .62), (-.02, -.22, .97)), lL=((.62, -.52, .60), (.10, -1, -.18)), lR=((-.62, -.52, .60), (-.10, -1, -.18)), fL=(-6, 0, 0), fR=(-6, 0, 0))] * 2, 2, 0))
    put('win', clip('m2', M2 + 'Male2_D9_Victory1.bvh', 26, 128, sway='all'))
if __name__ == '__main__':
    build(); out = os.path.join(HERE, 'h', 'mo.bin'); H = dict(bones=KEY, clips={}); B = b''; n0 = 0
    for k, c in OUTC.items():
        n = len(c['T']); q = np.stack([c['Q'][b] for b in KEY], 1); H['clips'][k] = [n0, n, c['lp'], c['fps']]; B += np.round(np.clip(q, -1, 1) * 32767).astype('<i2').tobytes(); n0 += n
    B += np.round(np.concatenate([c['T'] for c in OUTC.values()]) * 10000).astype('<i2').tobytes(); H['n'] = n0; j = json.dumps(H, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); open(out, 'wb').write(struct.pack('<I', len(j)) + j + B); print(out, n0, '格', round((len(B) + len(j)) / 1024), 'KB')
