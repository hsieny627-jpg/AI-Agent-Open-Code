# world1/tools/grass.py 名字 [px每公尺] [spp]：可以左右接起來的草（8 公尺一段、去背）
# 用法：python grass.py meadow 128 32
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from plants import *
import bmesh
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 128; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 32
PER = 8.0; S = reset(); light(amb=1.7, low=(.40, .46, .34))
C = coll('C'); bm = blade_mat()
def add(o, m=bm): 
    if m: o.data.materials.clear(); o.data.materials.append(m)
    wrap(o, C, PER)
def flowers(kind, tops, s=1.0, seed=3):
    R = rnd(seed)
    for (p, d, l) in tops:
        q = (d + Vector((R.uniform(-.3, .1), R.uniform(-.75, -.15), .25))).normalized().to_track_quat('Z', 'Y').to_euler(); o = kind[R.randrange(len(kind))]
        for k in (-1, 0, 1): x = bpy.data.objects.new('fl', o.data); x.location = p + Vector((k * PER, 0, 0)); x.rotation_euler = q; x.scale = (s * R.uniform(.8, 1.25),) * 3; C.objects.link(x)
def patch(x):            # 一段高、一段矮（自然的起伏，8 公尺一輪）
    a = x / PER * 2 * math.pi; return .5 + .22 * math.sin(a * 2 + .6) + .16 * math.sin(a * 5 + 2.1) + .12 * math.sin(a * 9 + 4)
if name == 'meadow':
    HH = .5; 
    P = scatter(1, 9000, 0, PER, -.16, .16, .75, .22); k = [p for p in P if patch(p[0]) > .35]; add(blades('a', k, 1, (.24, .40), (.007, .012), (.3, 1.1))); add(blades('b', P, 2, (.14, .26), (.006, .010), (.4, 1.3))); s, t = stalks('s', scatter(5, 46, 0, PER, -.1, .14), 5, (.34, .46)); add(s)
elif name == 'short':
    HH = .25; P = scatter(11, 9000, 0, PER, -.14, .14, .8, .2); add(blades('a', P, 11, (.06, .13), (.005, .009), (.5, 1.5))); k = [p for p in P if patch(p[0]) > .62]; add(blades('b', k, 12, (.10, .19), (.006, .010), (.4, 1.2)))
elif name == 'tall':
    HH = .75; P = scatter(21, 9000, 0, PER, -.2, .2, .8, .3); k = [p for p in P if patch(p[0]) > .42]; add(blades('a', k, 21, (.42, .66), (.008, .013), (.25, 1.0))); add(blades('b', P, 22, (.22, .40), (.007, .011), (.3, 1.2))); s, t = stalks('s', scatter(25, 90, 0, PER, -.15, .18, .8, .5), 25, (.46, .62)); add(s)
elif name in ('flowa', 'flowb'):
    HH = .5625; P = scatter(31, 8000, 0, PER, -.18, .18, .8, .26); add(blades('b', P, 32, (.16, .30), (.006, .010), (.4, 1.3))); k = [p for p in P if patch(p[0] + 2) > .5]; add(blades('a', k, 31, (.22, .36), (.007, .011), (.3, 1.1)))
    if name == 'flowa': s, t = stalks('s', scatter(35, 250, 0, PER, -.15, .14, .85, .6), 35, (.24, .46), .0016, None); add(s); flowers([daisy('dw', 15, .022), daisy('dw2', 12, .017, (.80, .82, .88))], t, 1.35)
    else:
        s, t = stalks('s', scatter(45, 330, 0, PER, -.15, .14, .9, .7), 45, (.22, .44), .0016, None); add(s); flowers([daisy('dv', 5, .020, (.36, .30, .82), (.9, .8, .4), .5, .8), daisy('dv2', 5, .017, (.55, .46, .90), (.9, .8, .4), .5, .8), daisy('dp', 6, .018, (.90, .48, .66), (.95, .8, .3), .4, .7)], t, 1.4)
elif name == 'lip':
    # 懸崖邊：草、青苔、蕨往下垂（上面 .35 公尺在地面以上、下面 .9 公尺垂在岩壁前面）
    HH = 1.25; me = bmesh.new(); nx = 160; V = []
    def edge(x, k=0): a = x / PER * 2 * math.pi; return .16 + .12 * math.sin(a * 3 + 1 + k) + .08 * math.sin(a * 7 + 2 + k) + .05 * math.sin(a * 13 + k)
    for j in range(10):
        for i in range(nx + 1):
            x = -PER * .25 + PER * 1.5 * i / nx; t = j / 9; dr = edge(x) + .22; an = t * 1.75; V.append(me.verts.new((x, .34 - .50 * math.sin(min(an, 1.57)) - .03 * t, -dr * max(0, t - .32) * 1.5)))
    for j in range(9):
        for i in range(nx): me.faces.new((V[j * (nx + 1) + i], V[j * (nx + 1) + i + 1], V[(j + 1) * (nx + 1) + i + 1], V[(j + 1) * (nx + 1) + i]))
    ms = bpy.data.materials.new('mossb'); ms.use_nodes = True; nt = ms.node_tree; b = bsdf(ms); g = nt.nodes.new('ShaderNodeNewGeometry'); n = noise_node(nt, 14, 6, .7, g.outputs['Position']); r = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(n.outputs['Fac'], r.inputs[0]); e = r.color_ramp.elements; e[0].position = .3; e[0].color = (.022, .038, .012, 1); e[1].position = .8; e[1].color = (.11, .14, .035, 1); nt.links.new(r.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1; bpy.context.view_layer.update()
    from ruins import fin
    o = fin(me, 'turfedge', ms, ang=180); C.objects.link(o); bpy.context.view_layer.update(); P, Q = surf_points([o], 26000, 3, -2, lambda c, m: (c[:, 0] > 0) & (c[:, 0] < PER)); R = np.random.default_rng(4)
    # 往下、往外彎的草
    k = len(P); ax = np.stack([R.normal(0, .35, k), -.45 - R.random(k) * .6, .75 - (Q[:, 2] < .35) * R.uniform(.5, 1.25, k)], 1); ax /= np.linalg.norm(ax, axis=1, keepdims=True); sg = 6; ln = R.uniform(.10, .26, k) * np.where(R.random(k) < .12, 1.5, 1); wd = R.uniform(.006, .011, k); v = np.empty((k, 2 * (sg + 1), 3)); p = P.copy(); d = ax.copy(); sd = np.cross(d, Q); sd /= np.linalg.norm(sd, axis=1, keepdims=True) + 1e-6
    for i in range(sg + 1): w = wd * max(.04, 1 - (i / sg) ** 2.4) * .5; v[:, 2 * i] = p - sd * w[:, None]; v[:, 2 * i + 1] = p + sd * w[:, None]; p = p + d * (ln / sg)[:, None]; d = d + np.array([0, -.02, -.27]); d /= np.linalg.norm(d, axis=1, keepdims=True)
    F = (np.array([[2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2] for i in range(sg)])[None] + (np.arange(k) * 2 * (sg + 1))[:, None, None]).reshape(-1, 4); m = bpy.data.meshes.new('hang'); m.from_pydata(v.reshape(-1, 3).tolist(), [], F.tolist()); m.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); a = m.attributes.new('t', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.tile(np.repeat(np.linspace(0, 1, sg + 1), 2), k).astype(np.float32)); c = m.attributes.new('c', 'FLOAT', 'POINT'); c.data.foreach_set('value', np.repeat(np.clip(R.random(k) ** 1.3 * .95, 0, 1), 2 * (sg + 1)).astype(np.float32)); add(bpy.data.objects.new('hang', m))
    P2 = [(p[0], p[1] + .20 + .1, 0) for p in scatter(8, 5200, 0, PER, -.12, .1, .7, .3)]; add(blades('up', P2, 8, (.14, .30), (.006, .010), (.4, 1.3)))
    rr = rnd(5); fe = [green(q, trans=.35, val=1.5, tcol=(1.3, 1.2, .5)) for q in recenter(imp('fern_02'))]
    for i in range(9): x = rr.uniform(0, PER); q = fe[rr.randrange(4)]; s = rr.uniform(.42, .66); L = Euler((rr.uniform(.5, .9), rr.uniform(-.2, .2), rr.uniform(0, 6)))
    for i in range(9):
        x = PER * (i + rr.uniform(.1, .9)) / 9; q = fe[rr.randrange(4)]; s = rr.uniform(.40, .62)
        for kk in (-1, 0, 1): z = put(q, C, (x + kk * PER, -.10, -.10 - .1 * rr.random() * 0), (.75, 0, i * 1.7), s)
    bpy.context.view_layer.update()
    # 垂下來的藤（前面這一條自己做，才接得起來）
    I = []; TT = []
    for i in range(26):
        x = PER * (i + rr.random()) / 26; y = -.20; z = -.05; vx = 0; Lh = rr.uniform(.35, .85); pp = []; t = 0
        while t < Lh:
            pp.append(((x, y, z), .004)); 
            for _ in range(2): d = Vector((rr.uniform(-1, 1), rr.uniform(-.3, 0), rr.uniform(-1, .2))).normalized(); s = rr.uniform(.035, .075); I.append((Vector((x, y, z)) + d * s * .3, d, Vector((rr.uniform(-.4, .4), -1, rr.uniform(0, .8))).normalized(), s))
            vx = vx * .8 + rr.uniform(-.5, .5); x += vx * .022; z -= .034; y += rr.uniform(-.004, .004); t += .034
        TT.append(pp)
    lm = leaf_mat('ivy_m', ((.035, .085, .022), (.075, .15, .030), (.17, .24, .05))); add(leaves('iv', I, leaf_mesh('ivl', 'ivy'), lm, 3), None); add(tube('ivs', TT, simple_mat('stem', (.09, .07, .045))), None)
h = HH; zc = h / 2 - .02 if name != 'lip' else -.275; cam = ortho(PER / 2, 0, zc, PER, h, pitch=10 if name != 'lip' else 12, px=PX); S.cycles.transparent_max_bounces = 24
f = ENV + '/r/gr_' + name; render(f + '.exr', SPP); save(f)
