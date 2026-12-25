# world1/tools/plants.py — 草、花、葉子的零件（自己長出來的草葉＋Poly Haven 掃描的植物）
from lib import *

def blades(name, pts, seed=1, L=(.28, .42), W=(.006, .011), bend=(.25, .9), seg=7, lean=(0, 0), hue=0.0, dry=.08, per=None, up=1.0):
    """pts：[(x,y,z)…] 每一點長一根草；回傳物件（帶 t＝根到尖、c＝顏色亂數 兩個屬性）"""
    R = np.random.default_rng(seed); n = len(pts); P = np.asarray(pts, np.float64); ln = R.uniform(*L, n) * R.uniform(.72, 1.12, n); wd = R.uniform(*W, n) * (.7 + .3 * ln / L[1]); az = R.uniform(0, 2 * np.pi, n); bd = R.uniform(*bend, n); dx = np.cos(az) + lean[0]; dy = np.sin(az) + lean[1]; q = np.hypot(dx, dy) + 1e-6; dx /= q; dy /= q; tw = R.uniform(-.6, .6, n)
    s = np.linspace(0, 1, seg + 1); ang = np.outer(bd, s ** 1.5) + R.uniform(0, .22, n)[:, None]          # 離開垂直的角度
    dl = ln / seg; h = np.cumsum(np.concatenate([np.zeros((n, 1)), np.cos(ang[:, 1:]) * dl[:, None]], 1), 1) * up; o = np.cumsum(np.concatenate([np.zeros((n, 1)), np.sin(ang[:, 1:]) * dl[:, None]], 1), 1)
    w = wd[:, None] * np.clip(np.minimum(1, .55 + s * 2.2) * (1 - s ** 2.6), 0.02, 1) * .5; ax = -dy[:, None] * np.cos(tw)[:, None] + dx[:, None] * np.sin(tw)[:, None]; ay = dx[:, None] * np.cos(tw)[:, None] + dy[:, None] * np.sin(tw)[:, None]
    cx = P[:, 0:1] + dx[:, None] * o; cy = P[:, 1:2] + dy[:, None] * o; cz = P[:, 2:3] + h; k = 2 * (seg + 1); v = np.empty((n, k, 3)); v[:, 0::2, 0] = cx - ax * w; v[:, 0::2, 1] = cy - ay * w; v[:, 0::2, 2] = cz; v[:, 1::2, 0] = cx + ax * w; v[:, 1::2, 1] = cy + ay * w; v[:, 1::2, 2] = cz
    f = np.array([[2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2] for i in range(seg)]); F = (f[None] + (np.arange(n) * k)[:, None, None]).reshape(-1, 4); m = bpy.data.meshes.new(name); m.from_pydata(v.reshape(-1, 3).tolist(), [], F.tolist()); m.polygons.foreach_set('use_smooth', np.ones(len(F), bool))
    a = m.attributes.new('t', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.tile(np.repeat(s, 2), n).astype(np.float32)); c = m.attributes.new('c', 'FLOAT', 'POINT'); cr = R.random(n) ** 1.3 * (1 - dry); cr[R.random(n) < dry] = 1; c.data.foreach_set('value', np.repeat(np.clip(cr + hue, 0, 1), k).astype(np.float32)); m.update(); return bpy.data.objects.new(name, m)

def blade_mat(name='blade', cols=((.050, .115, .040), (.125, .215, .045), (.26, .33, .070), (.48, .40, .14)), root=(.012, .026, .020), tipk=1.9, trans=.42, rough=.45):
    """cols：深綠、草綠、黃綠、枯黃（線性）"""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; K = nt.links; b = bsdf(m); t = N.new('ShaderNodeAttribute'); t.attribute_name = 't'; c = N.new('ShaderNodeAttribute'); c.attribute_name = 'c'
    r = N.new('ShaderNodeValToRGB'); K.new(c.outputs['Fac'], r.inputs[0]); e = r.color_ramp.elements; e[0].position = 0; e[0].color = (*cols[0], 1); e[1].position = 1; e[1].color = (*cols[3], 1); q = e.new(.45); q.color = (*cols[1], 1); q = e.new(.88); q.color = (*cols[2], 1)
    g = N.new('ShaderNodeValToRGB'); K.new(t.outputs['Fac'], g.inputs[0]); e = g.color_ramp.elements; e[0].position = 0; e[0].color = (.55, .62, .55, 1); e[1].position = 1; e[1].color = (tipk, tipk, tipk * .92, 1); q = e.new(.45); q.color = (1, 1, 1, 1)
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.clamp_result = False; K.new(r.outputs[0], x.inputs[6]); K.new(g.outputs[0], x.inputs[7]); o = x.outputs[2]
    K.new(o, b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = .35
    T = N.new('ShaderNodeBsdfTranslucent'); y = N.new('ShaderNodeMix'); y.data_type = 'RGBA'; y.blend_type = 'MULTIPLY'; y.inputs[0].default_value = 1; K.new(o, y.inputs[6]); y.inputs[7].default_value = (1.35, 1.25, .55, 1); K.new(y.outputs[2], T.inputs[0]); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; out = next(n for n in N if n.type == 'OUTPUT_MATERIAL'); K.new(b.outputs[0], mx.inputs[1]); K.new(T.outputs[0], mx.inputs[2]); K.new(mx.outputs[0], out.inputs[0]); return m

def scatter(seed, n, x0, x1, y0, y1, clump=.0, cs=.35, f=None):
    """亂數撒點（clump ＝ 一叢一叢的程度）"""
    R = np.random.default_rng(seed); out = []; cc = R.uniform([x0, y0], [x1, y1], (max(3, int((x1 - x0) * (y1 - y0) / (cs * cs))), 2))
    while len(out) < n:
        p = R.uniform([x0, y0], [x1, y1])
        if clump > 0: d = np.min(np.hypot(*(cc - p).T)) / cs; 
        if clump > 0 and R.random() < clump * min(1, d * 1.3): continue
        if f and not f(p[0], p[1], R): continue
        out.append((p[0], p[1], 0.0))
    return out

def wrap(o, c, per):
    """左右各多放一份 ➜ 圖可以左右接起來"""
    for k in (-1, 0, 1): x = bpy.data.objects.new(o.name, o.data); x.location = (k * per, 0, 0); c.objects.link(x)

def simple(name, col, trans=0, rough=.6, tcol=None):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = bsdf(m); b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    if trans: regrade(m, trans=trans, tcol=tcol)
    return m
def daisy(name, petals=13, R=.016, col=(.85, .82, .80), eye=(.75, .42, .03), cup=.25, w=.34, seed=0):
    """一朵小花（花瓣＋花心），正面朝 +Z"""
    rr = rnd(seed); v = []; f = []; mt = []
    for i in range(petals):
        a = i / petals * 2 * math.pi + rr.uniform(-.06, .06); l = R * rr.uniform(.88, 1.08); b = len(v); ww = l * w
        for j, (s, k) in enumerate(((.16, .35), (.45, .95), (.78, 1.0), (1, .45))):
            z = cup * l * (s ** 1.6) - (.18 * l if j == 3 else 0)
            for e in (-1, 1): v.append((math.cos(a) * s * l - math.sin(a) * e * k * ww * .5, math.sin(a) * s * l + math.cos(a) * e * k * ww * .5, z))
        for j in range(3): f.append((b + 2 * j, b + 2 * j + 1, b + 2 * j + 3, b + 2 * j + 2)); mt.append(0)
    b = len(v); n = 8; v.append((0, 0, R * .20)); 
    for i in range(n): a = i / n * 2 * math.pi; v.append((math.cos(a) * R * .25, math.sin(a) * R * .25, R * .07))
    for i in range(n): f.append((b, b + 1 + i, b + 1 + (i + 1) % n)); mt.append(1)
    m = bpy.data.meshes.new(name); m.from_pydata(v, [], f); m.materials.append(simple(name + '_p', col, .35, .7)); m.materials.append(simple(name + '_e', eye, 0, .8)); m.polygons.foreach_set('material_index', mt); m.polygons.foreach_set('use_smooth', [True] * len(f)); return bpy.data.objects.new(name, m)
def stalks(name, pts, seed, L=(.4, .6), r=.0014, head='seed', lean=.25):
    """細細的莖＋穗；回傳 (物件, 頂點位置和方向)"""
    R = rnd(seed); v = []; f = []; t = []; tops = []
    for (x, y, z) in pts:
        l = R.uniform(*L); a = R.uniform(0, 6.283); k = R.uniform(.05, lean); n = 8; b = len(v); px, py, pz = x, y, z; an = 0
        for i in range(n + 1):
            s = i / n; an = k * s * 1.6; w = r * (1.3 - .6 * s); v += [(px - w, py, pz), (px + w * .5, py + w * .87, pz), (px + w * .5, py - w * .87, pz)]; t += [s * .8] * 3
            if i < n: px += math.cos(a) * math.sin(an) * l / n; py += math.sin(a) * math.sin(an) * l / n; pz += math.cos(an) * l / n
        for i in range(n):
            for j in range(3): f.append((b + i * 3 + j, b + i * 3 + (j + 1) % 3, b + i * 3 + 3 + (j + 1) % 3, b + i * 3 + 3 + j))
        d = Vector((math.cos(a) * math.sin(an), math.sin(a) * math.sin(an), math.cos(an))); tops.append((Vector((px, py, pz)), d, l))
        if head == 'seed':
            q = d.to_track_quat('Z', 'Y'); hl = l * R.uniform(.16, .26); m = int(hl / .0052)
            for i in range(m):
                s = i / m; a2 = i * 2.4; w = .0026 * (1 - abs(s - .35) * .9); o = Vector((px, py, pz)) + d * (s * hl) + q @ Vector((math.cos(a2), math.sin(a2), 0)) * w * 1.4; tip = o + (d * .0085 + q @ Vector((math.cos(a2), math.sin(a2), 0)) * .0042); sd = q @ Vector((-math.sin(a2), math.cos(a2), 0)) * .0018; b = len(v); v += [tuple(o - sd), tuple(o + sd), tuple(tip)]; t += [.9, .9, 1.0]; f.append((b, b + 1, b + 2))
    m = bpy.data.meshes.new(name); m.from_pydata(v, [], f); A = m.attributes.new('t', 'FLOAT', 'POINT'); A.data.foreach_set('value', t); C = m.attributes.new('c', 'FLOAT', 'POINT'); C.data.foreach_set('value', [.92 if head == 'seed' else .4] * len(v)); m.polygons.foreach_set('use_smooth', [True] * len(f)); return bpy.data.objects.new(name, m), tops

def tuft(name, seed, n=26, L=(.10, .20), R=.05, bend=(.5, 1.5), W=(.005, .009), hue=0.0):
    """一小叢草（撒在岩石上用）"""
    r = np.random.default_rng(seed); a = r.uniform(0, 6.283, n); d = R * np.sqrt(r.random(n)); o = blades(name, [(math.cos(p) * q, math.sin(p) * q, 0) for p, q in zip(a, d)], seed, L, W, bend, 5, hue=hue); o.data.materials.append(blade_mat()); return o
def tufts(seed=0, L=(.10, .20), num=5, **k): return [tuft('tuft%d_%d' % (seed, i), seed * 10 + i, L=L, **k) for i in range(num)]
def green(o, **k):
    """掃描植物的葉子：加上透光、調亮"""
    for i, m in enumerate(list(o.data.materials)):
        q = m.name + '_g'
        if q not in bpy.data.materials: x = m.copy(); x.name = q; regrade(x, **k)
        o.data.materials[i] = bpy.data.materials[q]
    return o
