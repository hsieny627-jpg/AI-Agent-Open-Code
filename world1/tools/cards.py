# world1/tools/cards.py 名字|all [倍率] [spp]：一叢一叢的植物、石頭、小遺跡（去背的卡片）
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from ruins import *
which = sys.argv[1]; K = float(sys.argv[2]) if len(sys.argv) > 2 else .5; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 16; D = math.radians
GR = dict(trans=.35, val=1.45, tcol=(1.3, 1.2, .5))
def gset(n, **k): q = dict(GR); q.update(k); return [green(o, **q) for o in recenter(imp(n))]
def base(C, w, n=90, L=(.08, .18), d=.25, seed=1, y=0):
    """腳下的短草（跟地面接起來）"""
    R = np.random.default_rng(seed); tu = tufts(seed, L, 5, n=22, R=.06, W=(.006, .010))
    for i in range(n): x = R.normal(0, w * .22); x = max(-w * .46, min(w * .46, x)); put(tu[int(R.integers(5))], C, (x, y + R.uniform(-d, d * .6), -.02), (0, 0, R.uniform(0, 6.2)), R.uniform(.7, 1.2) * (1.15 - abs(x) / w))
def rockm(n, amt=.55):
    L = recenter(imp(n))
    for o in L:
        for i, m in enumerate(list(o.data.materials)):
            if not m.name.endswith('_c'): q = mossy(m, amt, sat=.42, val=1.5, tint=(1.02, .98, .95), name=m.name + '_c'); o.data.materials[i] = q
    return L
def bush(C, src, part, s, bl=None, n=0, size=(.03, .05), rz=0, leafv=1.9, hue=.5):
    o = recenter(imp(src))[part]; me = o.data
    for m in list(me.materials):
        novc(m)
        if not m.get('ok'): m['ok'] = 1; regrade(m, hue=hue, sat=.85, val=leafv, trans=.4 if 'twig' not in m.name else 0, tcol=(1.3, 1.25, .5))
    x = put(o, C, (0, 0, 0), (0, 0, rz), s); bpy.context.view_layer.update()
    if bl:
        li = [i for i, m in enumerate(me.materials) if 'leav' in m.name or len(me.materials) == 1][0]; np_ = len(me.polygons); mi = np.empty(np_, np.int32); me.polygons.foreach_get('material_index', mi); ce = np.empty(np_ * 3, np.float32); me.polygons.foreach_get('center', ce); ce = ce.reshape(-1, 3)[mi == li]; R = np.random.default_rng(3); c = ce[R.choice(len(ce), n * 3)]; m0 = c.mean(0); q = np.linalg.norm((c - m0) / np.ptp(ce, 0) * 2, axis=1); c = c[np.argsort(-q + R.normal(0, .15, len(q)))][:n]; P = c @ np.array(x.matrix_world)[:3, :3].T; m0 = m0 @ np.array(x.matrix_world)[:3, :3].T; I = []; rr = rnd(4)
        for p in P:
            d = Vector(p - m0); d = (d.normalized() + Vector((rr.uniform(-.6, .6), rr.uniform(-.8, .1), rr.uniform(-.1, .8)))).normalized(); u = d.orthogonal().normalized(); w = d.cross(u); sz = rr.uniform(*size); a0 = rr.uniform(0, 1.2); pp = Vector(p) + d * .03
            for j in range(5): t = a0 + j * 1.2566; v = u * math.cos(t) + w * math.sin(t); I.append((pp, v * .92 + d * .4, d, sz))
        b = leaves('bb', I, leaf_mesh('pb', 'petal'), leaf_mat('petb' + src, bl, .45, .6, (1.06, .88, .95)), 5); C.objects.link(b)
PINK = ((.66, .36, .54), (.82, .54, .68), (.92, .74, .81), (.97, .90, .90)); LILA = ((.40, .34, .78), (.58, .52, .88), (.76, .72, .94), (.92, .90, .97)); WHT = ((.80, .78, .80), (.90, .88, .86), (.96, .95, .92))
def fern(C): F = gset('fern_02'); put(F[1], C, (0, 0, 0), (0, 0, .5), 1.0); put(F[0], C, (-.34, -.12, 0), (0, 0, 2), .8); put(F[3], C, (.36, -.1, 0), (0, 0, 1), .85); base(C, 1.2, 60)
def cala(C): F = gset('calathea_orbifolia_01', val=1.7); put(F[0], C, (0, 0, 0), (0, 0, .4), 1.1); put(F[1], C, (.28, -.12, 0), (0, 0, 2), .9); put(F[3], C, (-.3, -.1, 0), (0, 0, 1), 1.1); base(C, 1.0, 50)
def anth(C): F = gset('anthurium_botany_01', val=1.8); put(F[1], C, (0, .05, 0), (0, 0, 1.2), 1.0); put(F[3], C, (-.36, -.1, 0), (0, 0, 3), 1.0); put(F[4], C, (.38, -.12, 0), (0, 0, 0), 1.2); base(C, 1.2, 60)
def spire(C):
    o = recenter(imp('shrub_01'))[0]; green(o, **GR); bm = bmesh.new(); bm.from_mesh(o.data); 
    for i, (x, y, r, s) in enumerate(((0, .05, 0, 1.25), (.1, -.1, 2.6, 1.0))): put(o, C, (x + (1.25 * s if i == 0 else -1.2 * s) * 0, y, 0), (0, 0, r * 0), s)
    bm.free(); base(C, 1.6, 70)
def leip(C): F = [green(o, trans=.3, val=1.35) for o in recenter(imp('leipoldtia_schultzei'))]; put(F[0], C, (0, 0, 0), (0, 0, 0), 1.0); put(F[1], C, (.42, -.12, 0), (0, 0, 2), .9); base(C, 1.3, 60)
def heli(C): F = [green(o, trans=.3, val=1.35) for o in recenter(imp('flower_heliophila'))]; put(F[1], C, (-.1, 0, 0), (0, 0, 0), 1.3); put(F[2], C, (.38, -.1, 0), (0, 0, 2), 1.4); put(F[1], C, (.15, .1, 0), (0, 0, 2.4), 1.1); base(C, 1.3, 80, (.10, .24))
def rock1(C): L = rockm('rock_moss_set_01'); print(len(L), [np.ptp(np.array(bb(o)), 0).round(2) for o in L]); put(L[0], C, (0, 0, -.12), (0, 0, .4), .62); put(L[2 % len(L)], C, (.62, -.3, -.08), (0, 0, 2), .34); base(C, 1.9, 110, d=.5, y=-.3)
def rock2(C): L = rockm('rock_moss_set_01'); put(L[1 % len(L)], C, (0, 0, -.10), (0, 0, 1.2), .52); base(C, 1.4, 80, d=.4, y=-.2)
def bushg(C): bush(C, 'searsia_burchellii', 1, .62, LILA, 700, (.030, .048)); base(C, 2.0, 90)
def bushp(C): bush(C, 'searsia_burchellii', 0, .44, PINK, 3400, (.034, .054), 1.0); base(C, 1.7, 80)
def bushy(C): bush(C, 'didelta_spinosa', 0, .85, None, 0, rz=.6, leafv=1.35, hue=.51); base(C, 1.8, 80)
def blk(C):
    M = marble(); a = block(1.15, .7, .55, M, 3, .035, 3, .3); a.location = (0, 0, .2); a.rotation_euler = (.05, D(-9), D(14)); C.objects.link(a); a = block(.5, .42, .34, M, 8, .03, 2, .2); a.location = (.82, -.25, .12); a.rotation_euler = (.1, D(12), D(-30)); C.objects.link(a); bpy.context.view_layer.update(); P, Q = surf_points(list(C.objects), 60, 1, .7); inst_on(tufts(6, (.06, .14)), P, Q, C, 1, (.7, 1.2), .3, .01); base(C, 1.9, 90, d=.35, y=-.3)
def drum(C):
    M = marble(); d = lathe([(.40, 0), (.40, 1.1)], 160, M, 'drum', (20, .085, -1, 9), .004, 3); group([d], C, (-.55, .1, .33), (D(90), D(0), D(72))); d = lathe([(.46, 0), (.50, .05), (.50, .13), (.42, .19), (.37, .23), (.37, .36), (.43, .40), (.43, .46), (.38, .52)], 64, M, 'cb', a=.004); group([d], C, (.72, -.12, .05), (D(24), D(-14), 0)); bpy.context.view_layer.update(); P, Q = surf_points(list(C.objects), 70, 1, .75); inst_on(tufts(6, (.06, .14)), P, Q, C, 1, (.7, 1.2), .3, .01); base(C, 2.0, 100, d=.35, y=-.35)
def cog(C):
    O = gear(.78, 22, .20, gold(), 6, .25, .18); group(O, C, (0, 0, .42), (D(-14), D(9), D(-18))); base(C, 1.7, 110, (.10, .24), d=.3, y=-.12)
def ivyc(C):
    """從上面垂下來的藤（前景用）"""
    rr = rnd(3); I = []; T = []
    for i in range(13):
        x = rr.uniform(-.62, .62); z = 1.5; y = rr.uniform(-.1, .1); vx = 0; L = rr.uniform(.6, 1.45) * (1.15 - abs(x)); pp = []; t = 0
        while t < L:
            pp.append(((x, y, z), .006 * (1 - .5 * t / L)))
            for _ in range(2): d = Vector((rr.uniform(-1, 1), rr.uniform(-.3, .1), rr.uniform(-1, .2))).normalized(); s = rr.uniform(.05, .10); I.append((Vector((x, y, z)) + d * s * .3, d, Vector((rr.uniform(-.5, .5), -1, rr.uniform(0, .8))).normalized(), s))
            vx = vx * .8 + rr.uniform(-.5, .5); x += vx * .03; z -= .04; t += .04
        T.append(pp)
    C.objects.link(leaves('iv', I, leaf_mesh('il', 'ivy'), leaf_mat('ivy_m', ((.035, .085, .022), (.075, .15, .030), (.17, .24, .05))), 3)); C.objects.link(tube('ivs', T, simple_mat('stem', (.09, .07, .045))))
SC = {  # 名字: (函式, 寬, 高, 每公尺幾點)
 'fern': (fern, 1.5, .75, 220), 'cala': (cala, 1.25, .65, 220), 'anth': (anth, 1.6, .75, 200), 'leip': (leip, 1.5, .55, 220), 'heli': (heli, 1.6, .75, 220), 'rock1': (rock1, 2.4, 1.25, 180), 'rock2': (rock2, 1.8, .95, 180), 'bushg': (bushg, 2.5, 1.8, 150), 'bushp': (bushp, 2.2, 1.7, 170), 'bushy': (bushy, 2.2, 1.9, 150), 'blk': (blk, 2.2, .95, 180), 'drum': (drum, 2.4, 1.0, 180), 'cog': (cog, 2.0, 1.35, 190), 'ivyc': (ivyc, 1.5, 1.6, 170) }
for n in (SC if which == 'all' else which.split(',')):
    LIB.clear(); S = reset(); light(amb=1.7); S.cycles.transparent_max_bounces = 32; f, w, h, px = SC[n]; C = coll('C'); f(C); bpy.context.view_layer.update(); ortho(0, 0, h / 2 - .06, w, h, pitch=9 if n != 'ivyc' else 0, yaw=9, px=px * K); p = ENV + '/r/pl_' + n; render(p + '.exr', SPP); save(p)
