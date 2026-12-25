# world1/tools/ruin.py 名字 [px每公尺] [spp]：遺跡（拱門、柱廊、半埋的大齒輪、鐘環…），去背、帶深度
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from ruins import *
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 48; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 16
S = reset(); light(); A = coll('A'); G = coll('G'); D = math.radians; M = marble(); GD = gold(); R = rnd(7)
def wall(x, y, z, w, d, courses, seed, brk=0):
    """一段石牆／橋墩：一層一層疊"""
    zz = z
    for i, h in enumerate(courses):
        ww = w * (1 + R.uniform(-.012, .012)); n = 2 if w > 1.0 and i % 2 else 1; xs = [x] if n == 1 else [x - ww * .24, x + ww * .26]; ws = [ww] if n == 1 else [ww * .50, ww * .47]
        for k in range(n):
            if brk and i >= len(courses) - brk and R.random() < .35: continue
            o = block(ws[k] - .01, d * R.uniform(.98, 1.02), h - .012, M, seed + i * 3 + k, .022, 1 if R.random() < .5 else 0, .2); o.location = (xs[k] + R.uniform(-.012, .012), y + R.uniform(-.015, .015), zz + h / 2); A.objects.link(o)
        zz += h
    return zz
def molding(x0, x1, y, z, d, seed, h=.42, broken=False):
    """簷口：一節一節的線腳"""
    n = max(1, round((x1 - x0) / 1.25)); w = (x1 - x0) / n; P = [(0, 0), (.06, 0), (.06, .10), (.12, .14), (.16, .22), (.27, .27), (.29, .30), (.29, .40), (0, .40)]
    for i in range(n):
        bm = bmesh.new(); X = [x0 + w * i + .008, x0 + w * (i + 1) - .008]; q = [[bm.verts.new((xx, y - d / 2 - u * h / .42, z + v * h / .42)) for u, v in P] for xx in X]; k = len(P); b = [[bm.verts.new((xx, y + d / 2, z + v)) for v in (0, .40 * h / .42)] for xx in X]
        for j in range(k - 1): bm.faces.new((q[0][j], q[0][j + 1], q[1][j + 1], q[1][j]))
        bm.faces.new((q[0][k - 1], b[0][1], b[1][1], q[1][k - 1])); bm.faces.new((b[0][0], q[0][0], q[1][0], b[1][0])); bm.faces.new(q[0][::-1] + b[0]); bm.faces.new(q[1] + b[1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        if broken and i in (0, n - 1): chip(bm, rnd(seed + i), 3, .35, (0, 0, 0)) if 0 else None
        bmesh.ops.bevel(bm, geom=[e for e in bm.edges if e.calc_face_angle(0) > .3], offset=.008, segments=1, affect='EDGES', clamp_overlap=True); bmesh.ops.triangulate(bm, faces=bm.faces[:])
        for _ in range(2): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .3], cuts=1); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        rough_up(bm, .008, 1.4, seed + i); o = fin(bm, 'mo', M, ang=28); o.location = (0, R.uniform(-.02, .02), R.uniform(-.012, .012)); A.objects.link(o)
def rubble(pts, seed):
    q = rnd(seed)
    for (x, y, s) in pts: o = block(s * q.uniform(.7, 1.3), s * q.uniform(.6, 1.0), s * q.uniform(.45, .8), M, seed + int(x * 10), .03, 3, s * .35); o.location = (x, y, s * .2); o.rotation_euler = (q.uniform(-.3, .3), q.uniform(-.35, .35), q.uniform(0, 3)); A.objects.link(o)
if name == 'arch':
    W_, H_ = 9.2, 8.2; pw = 1.45; X = 2.95; r0 = 2.2; zc = 3.45
    for s, br in ((-1, 0), (1, 0)): wall(s * X, 0, -.2, pw + .28, 1.75, [.42], 10 + s); wall(s * X, 0, .22, pw, 1.5, [.58, .50, .62, .48, .55], 20 + s * 7); molding(s * X - pw / 2 - .10, s * X + pw / 2 + .10, 0, 2.93, 1.5, 30 + s, .34)
    voussoirs(A, 0, zc, r0, r0 + .78, 1.36, 15, 0, math.pi, 0, 3, skip=(0, 1)); A.objects.link(o := ring(r0 - .02, [(-.09, .60), (-.09, .72), (0, .76), (.10, .74), (.10, .60)], GD, 96, 'gtrim', D(24), D(180))); o.location = (0, 0, zc)
    # 拱肩的石牆（右邊塌了）
    zt = 6.35
    for i, (z0, h) in enumerate(((3.30, .62), (3.92, .58), (4.50, .62), (5.12, .56), (5.68, .60))):
        for s in (-1, 1):
            xo = X + pw / 2; dz = z0 + h / 2 - zc; xi = math.sqrt(max(.01, (r0 + .80) ** 2 - dz * dz)) if dz < r0 + .8 else .02
            if s > 0 and i > 1: xo -= (i - 1) * .55
            if xo - xi < .15: continue
            n = max(1, round((xo - xi) / .95)); w = (xo - xi) / n
            for k in range(n): o = block(w - .012, 1.28, h - .012, M, 60 + i * 9 + k + s, .02, 1 if s > 0 else 0, .22); o.location = (s * (xi + w * (k + .5)), R.uniform(-.02, .02), z0 + h / 2); A.objects.link(o)
    molding(-X - pw / 2 - .16, 1.35, 0, 6.28, 1.34, 90, .46); wall(-2.6, 0, 6.74, 2.0, 1.1, [.42], 97)
    # 拱心石上的小鐘
    A.objects.link(o := ring(.42, [(-.07, 0), (-.07, .10), (0, .15), (.08, .10), (.08, 0)], GD, 64)); o.location = (0, -.72, zc + r0 + .42); A.objects.link(o := lathe([(.40, 0), (.40, .04), (.02, .05)], 48, marble('dial', moss=-.6, dirt=.3), 'dl')); o.rotation_euler = (D(90), 0, 0); o.location = (0, -.72, zc + r0 + .42)
    for i in range(12): a = i * math.pi / 6; o = block(.028, .03, .10, GD, 1, .004, 0); o.location = (math.sin(a) * .30, -.79, zc + r0 + .42 + math.cos(a) * .30); o.rotation_euler = (0, a, 0); A.objects.link(o)
    for a, l in ((.9, .26), (-1.1, .18)): o = block(.03, .02, l, GD, 1, .004, 0); o.location = (math.sin(a) * l / 2, -.81, zc + r0 + .42 + math.cos(a) * l / 2); o.rotation_euler = (0, a, 0); A.objects.link(o)
    rubble([(4.0, -1.2, .7), (3.3, -1.6, .45), (4.6, -.4, .55), (1.9, -1.0, .35), (-4.1, -1.1, .4), (2.6, -2.0, .28)], 200)
    iv = [(-3.5, .9), (-3.1, 1.2), (-2.4, 1.6), (-1.7, 1.4), (-.9, 1.0), (.9, .7), (-2.8, 2.6), (-3.55, 2.8)]
elif name == 'cols':
    W_, H_ = 10.4, 6.6; X = [-3.9, -1.6, .7, 3.2]; br = [None, None, 2.9, 1.5]
    for i, x in enumerate(X): group(column(4.7, .40, 40 + i * 11, br[i]), A, (x, R.uniform(-.05, .05), 0), (0, 0, R.uniform(0, 1)))
    wall(-2.75, 0, 4.7, 3.3, .82, [.50], 300); molding(-4.45, -1.05, 0, 5.2, .82, 310, .40); a = block(1.7, .7, .36, M, 320, .03, 3, .3); a.location = (-3.5, 0, 5.8); A.objects.link(a)
    d = lathe([(.40, 0), (.40, 1.15)], 160, M, 'drum', (20, .085, -1, 9), .004, 3); d.rotation_euler = (D(88), D(12), D(64)); d.location = (2.0, -1.5, .36); A.objects.link(d); d = lathe([(.38, 0), (.37, .8)], 160, M, 'drum', (20, .085, -1, 9), .004, 5, .7); d.rotation_euler = (D(96), 0, D(-30)); d.location = (4.4, -1.1, .33); A.objects.link(d); rubble([(-.4, -1.3, .5), (2.9, -2.1, .35), (-2.8, -1.4, .4), (4.9, .3, .6)], 210); iv = [(-4.2, 1.4), (-3.2, 1.1), (-2.0, 1.6), (-1.3, 1.0), (.6, 2.8), (3.1, 1.4)]
elif name == 'gear':
    W_, H_ = 6.4, 5.0; O = gear(2.55, 34, .42, GD, 7, .22, .17); group(O, A, (0, 0, 1.75), (D(-8), D(17), D(-16))); O = gear(1.05, 18, .30, GD, 5, .26, .22); group(O, A, (2.35, -.55, .55), (D(-20), 0, D(22))); rubble([(-2.0, -1.1, .55), (1.3, -1.3, .6), (.4, -1.5, .35), (-2.8, -.5, .4), (2.9, .3, .7)], 220); iv = [(-1.6, 3.6), (.3, 4.2), (1.5, 3.4)]
bpy.context.view_layer.update(); OB = list(A.objects)
tu = tufts(1, (.10, .24)) + tufts(2, (.16, .30), 3); P, Q = surf_points(OB, 520, 1, .75, lambda c, m: c[:, 2] > .35); inst_on(tu, P, Q, G, 1, (.6, 1.15), .3, .01)
if name in ('arch', 'cols'): ivy([(x, -.9, 3.3 + (z if name == 'arch' else 0) * 1.1 + (2.4 if name == 'cols' else 0)) for x, z in iv for _ in range(2)], G, 6, (1.0, 3.0), (.07, .15), .5, 60)
else: ivy([(x, -.9, z) for x, z in iv for _ in range(2)], G, 6, (1.0, 2.6), (.07, .14), .6, 50)
f = ENV + '/r/ru_' + name; ortho(0, 0, H_ / 2 - .35, W_, H_, pitch=6, yaw=9, px=PX); render(f + '.exr', SPP, depth=True); save(f, True)
