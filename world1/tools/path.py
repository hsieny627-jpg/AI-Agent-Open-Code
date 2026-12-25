# world1/tools/path.py 名字 [px每公尺] [spp]：走路的地面（16 公尺一段，左右可以接起來；鏡頭往下看 20 度）
#   path ＝ 古老的石板路（青苔、短草、花瓣）、turf ＝ 草地底色
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from ruins import *
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 64; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 24
PER = 16.0; Y0, Y1 = -2.0, 2.4; PIT = 20.0     # Y0 ＝ 靠近鏡頭那一邊（遊戲 z ＝ 2.0）、Y1 ＝ 遠的那一邊（遊戲 z ＝ -2.4）
S = reset(); light(amb=1.55); C = coll('C'); G = coll('G'); R = np.random.default_rng(5); D = math.radians
def cyc(o):
    for k in (-1, 1): x = o.copy(); x.location.x += k * PER; o.users_collection[0].objects.link(x)
def cells(n, w, y0, y1, seed, relax=6):
    """左右接得起來的不規則石板（Voronoi）"""
    from mathutils import geometry as MG
    q = np.random.default_rng(seed); P = q.uniform([0, y0], [w, y1], (n, 2))
    def poly(i):
        A = [(P[i][0] - 3, y0 - .0), (P[i][0] + 3, y0 - .0), (P[i][0] + 3, y1), (P[i][0] - 3, y1)]
        for j in range(n):
            for k in (-1, 0, 1):
                if j == i and k == 0: continue
                a = P[i]; b = P[j] + (k * w, 0); d = b - a
                if d @ d > 16: continue
                m = (a + b) / 2; B = []
                for s in range(len(A)):
                    p, r = A[s], A[(s + 1) % len(A)]; f = (p[0] - m[0]) * d[0] + (p[1] - m[1]) * d[1]; g = (r[0] - m[0]) * d[0] + (r[1] - m[1]) * d[1]
                    if f <= 0: B.append(p)
                    if f * g < 0: t = f / (f - g); B.append((p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t))
                A = B
                if len(A) < 3: return None
        return A
    for _ in range(relax):
        for i in range(n):
            A = poly(i)
            if A: a = np.array(A); x, y = a[:, 0], a[:, 1]; c = x * np.roll(y, -1) - np.roll(x, -1) * y; s = c.sum() / 2; P[i] = [((x + np.roll(x, -1)) * c).sum() / (6 * s) % w, ((y + np.roll(y, -1)) * c).sum() / (6 * s)]
    return [(P[i].copy(), poly(i)) for i in range(n)]
# 土
bm = bmesh.new(); nx, ny = 200, 60; V = [[bm.verts.new((-4 + (PER + 8) * i / nx, Y0 - 2 + (Y1 - Y0 + 4) * j / ny, .03 * MN.noise(Vector(((-4 + (PER + 8) * i / nx) * 1.3 % 100, j * .15, 1))))) for i in range(nx + 1)] for j in range(ny + 1)]
for j in range(ny):
    for i in range(nx): bm.faces.new((V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]))
soil = bpy.data.materials.new('soil'); soil.use_nodes = True; nt = soil.node_tree; b = bsdf(soil); g = nt.nodes.new('ShaderNodeNewGeometry'); 
mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, .5, .5); nt.links.new(g.outputs['Position'], mp.inputs[0]); im = nt.nodes.new('ShaderNodeTexImage'); im.image = bpy.data.images.load(PH + 'forrest_ground_01/Diffuse.jpg'); nt.links.new(mp.outputs[0], im.inputs[0]); h = nt.nodes.new('ShaderNodeHueSaturation'); h.inputs['Value'].default_value = .42; h.inputs['Saturation'].default_value = 1.0; nt.links.new(im.outputs[0], h.inputs['Color']); nt.links.new(h.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1
C.objects.link(fin(bm, 'soil', soil, ang=180)); PT = []
if name == 'path':
    MS = [marble('slab%d' % i, tint=t, moss=-.20 + .05 * (i % 2), dirt=1.0, sc=.55) for i, t in enumerate(((.60, .55, .49), (.68, .62, .54), (.52, .49, .46), (.74, .68, .60)))]
    def wob(x): return .16 * math.sin(x / PER * 6.2832 * 2 + 1) + .10 * math.sin(x / PER * 6.2832 * 5 + 2)
    CE = cells(54, PER, -.95, .95, 3)
    for n, (c, A) in enumerate(CE):
        if A is None or R.random() < .10: continue
        a = np.array(A); ctr = a.mean(0); rr = R.uniform(.945, .97); a = ctr + (a - ctr) * rr; bm = bmesh.new(); th = .16; lift = R.uniform(-.008, .022); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in a]); r = bmesh.ops.extrude_face_region(bm, geom=[f]); up = [v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]; bmesh.ops.translate(bm, verts=up, vec=(0, 0, th)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        if R.random() < .4: chip(bm, rnd(n), 1, .16, (np.ptp(a[:, 0]) * .8, np.ptp(a[:, 1]) * .8, th)) if False else None
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.022, segments=3, affect='EDGES', clamp_overlap=True); bmesh.ops.triangulate(bm, faces=bm.faces[:])
        for _ in range(3): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .16], cuts=1); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        rough_up(bm, .012, 2.4, n); o = fin(bm, 'slab', MS[int(R.integers(4))], ang=50); o.location = (0, wob(ctr[0]), -.135 + lift); q = (R.uniform(-.03, .03), R.uniform(-.03, .03)); o.rotation_euler = (0, 0, 0); C.objects.link(o); cyc(o)
        PT.append((ctr[0], ctr[1] + wob(ctr[0])))
bpy.context.view_layer.update()
def free(x, y, m=.0):
    """這裡有沒有石板（打光線）"""
    ok, loc, nor, i, o, mm = bpy.context.scene.ray_cast(bpy.context.evaluated_depsgraph_get(), Vector((x, y, 1)), Vector((0, 0, -1))); return ok and o.name.startswith('soil')
bm_ = blade_mat(); W0 = lambda x: 0
def grass(seed, n, y0, y1, L, W, dens=None, h=0):
    P = []; q = np.random.default_rng(seed); t = 0
    while len(P) < n and t < n * 6:
        t += 1; x, y = q.uniform(0, PER), q.uniform(y0, y1)
        if dens and q.random() > dens(x, y): continue
        if name == 'path' and abs(y) < 1.3 and not free(x, y): continue
        P.append((x, y, h))
    o = blades('g%d' % seed, P, seed, L, W, (.4, 1.4), 5); o.data.materials.append(bm_); wrap(o, G, PER)
if name == 'path':
    edge = lambda x, y: min(1, max(0, (abs(y - .1 * math.sin(x * 1.57)) - .72) / .55)) ** 1.2
    grass(1, 42000, Y0, Y1, (.06, .13), (.007, .012), edge); grass(2, 16000, -1.15, 1.15, (.03, .07), (.006, .009))
    pet = leaf_mesh('pet', 'petal'); I = []; q = rnd(4)
    for _ in range(420):
        x, y = q.uniform(0, PER), q.uniform(-1.6, 1.9); d = Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-.1, .2))).normalized(); I.append((Vector((x, y, .055)), d, Vector((q.uniform(-.3, .3), q.uniform(-.3, .3), 1)), q.uniform(.035, .06)))
    o = leaves('petals', I, pet, leaf_mat('petal', ((.72, .42, .58), (.85, .62, .72), (.94, .80, .84), (.97, .92, .92)), .4, .6, (1.05, .9, .95)), 2); wrap(o, G, PER)
    PB = [block(.10, .08, .06, marble(), i, .012, 1, .03) for i in range(5)]
    for _ in range(70):
        x, y = q.uniform(0, PER), q.choice((-1, 1)) * q.uniform(.7, 1.5); o = PB[q.randrange(5)].copy(); o.location = (x, y, .03); o.rotation_euler = (q.uniform(-.4, .4), q.uniform(-.4, .4), q.uniform(0, 6)); o.scale = (q.uniform(.5, 1.4),) * 3; C.objects.link(o); cyc(o)
else: grass(3, 60000, Y0, Y1, (.05, .11), (.007, .012))
k = math.sin(D(PIT)); hh = (Y1 - Y0) * k; cam = ortho(PER / 2, (Y0 + Y1) / 2, 0, PER, hh, pitch=PIT, px=PX); S.render.resolution_y = int(round(hh * PX * (256 / (hh * 128)))) if PX == 128 else int(round(hh * PX))
f = ENV + '/r/pa_' + name; render(f + '.exr', SPP); save(f); print('y', Y0, Y1, 'h', hh)
