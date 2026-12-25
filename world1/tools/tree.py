# world1/tools/tree.py 名字 [px每公尺] [spp]：會開花的大樹（掃描的樹幹＋自己長的花），前、中、後三層分開拍（遊戲裡有前後視差）
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from plants import *
import bmesh
name = sys.argv[1]; PX = float(sys.argv[2]) if len(sys.argv) > 2 else 48; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 16; LAY = sys.argv[4] if len(sys.argv) > 4 else 'all'
S = reset(); S.cycles.transparent_max_bounces = 48; light(); A = coll('A')
SC = {
  'pink': dict(src='jacaranda_tree', s=.37, n=60000, keep=.10, cols=((.66, .36, .54), (.82, .54, .68), (.92, .74, .81), (.97, .90, .90)), tcol=(1.08, .86, .95), size=(.036, .064), leafc=((.10, .055, .035), (.20, .13, .04), (.24, .22, .05)), rz=0),
  'gold': dict(src='jacaranda_tree', s=.33, n=6000, keep=.8, cols=((.75, .55, .20), (.92, .80, .42), (.96, .92, .75)), tcol=(1.1, 1.0, .6), size=(.036, .06), leafc=((.075, .13, .030), (.17, .25, .045), (.34, .36, .08)), rz=140),
}[name]
o = imp(SC['src'])[0]; me = o.data; names = [m.name for m in me.materials]; li = [i for i, n in enumerate(names) if 'leaves' in n][0]
np_ = len(me.polygons); mi = np.empty(np_, np.int32); me.polygons.foreach_get('material_index', mi); vc = len(me.vertices); co = np.empty(vc * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); a, b = co.min(0), co.max(0); lt = np.empty(np_, np.int32); me.polygons.foreach_get('loop_total', lt); ls = np.empty(np_, np.int32); me.polygons.foreach_get('loop_start', ls); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv)
tri = lv[ls[:, None] + np.arange(3)[None]]; cen = co[tri].mean(1); R = np.random.default_rng(4); s = SC['s']; M = Matrix.Rotation(math.radians(SC['rz']), 4, 'Z') @ Matrix.Scale(s, 4) @ Matrix.Translation((-(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, -a[2]))
def sub(sel, nm, mats):
    """只留一部分的面 ➜ 新物件"""
    f = np.nonzero(sel)[0]; t = tri[f]; u, inv = np.unique(t, return_inverse=True); m = bpy.data.meshes.new(nm); m.from_pydata(co[u].tolist(), [], inv.reshape(-1, 3).tolist()); uv0 = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv0); uv0 = uv0.reshape(-1, 2); q = m.uv_layers.new(name='UVMap'); q.data.foreach_set('uv', uv0[(ls[f][:, None] + np.arange(3)[None]).reshape(-1)].reshape(-1)); 
    for x in mats: m.materials.append(x)
    m.polygons.foreach_set('material_index', np.searchsorted(np.unique(mi[f]), mi[f]).astype(np.int32)); m.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); m.transform(M); x = bpy.data.objects.new(nm, m); A.objects.link(x); return x
wood = mi != li; wm = [me.materials[i] for i in np.unique(mi[wood])]
for m in list(me.materials): novc(m)
for m in wm:
    if m.name + '_w' not in bpy.data.materials: m.name = m.name + '_w'; regrade(m, sat=.70, val=1.5)
trunk = sub(wood, 'trunk', wm)
# 葉子：以「連在一起的一片」為單位留一部分
isl = np.nonzero(mi == li)[0]; key = np.floor(cen[isl] / .55).astype(np.int64); h = (key[:, 0] * 73856093 ^ key[:, 1] * 19349663 ^ key[:, 2] * 83492791) % 1000 / 1000.0; k = np.zeros(np_, bool); k[isl[h < SC['keep']]] = True
def world_y(c): return (np.asarray(M)[:3, :3] @ c.T).T[:, 1] + M[1][3]
wy = world_y(cen); ys = wy[isl]; y1, y2 = np.quantile(ys, [.30, .72]); lm = me.materials[li]; regrade(lm, hue=.5, sat=.85, val=1.9, trans=.45, tcol=(1.3, 1.25, .5)); LF = []
for i, sel in enumerate((wy > y2, (wy <= y2) & (wy >= y1), wy < y1)):
    q = k & sel
    if q.any(): LF.append((i, sub(q, 'leaf%d' % i, [lm])))
# 花：一朵 5 片花瓣；沿著葉子的位置長
if SC['n']:
    c = cen[isl]; pk = c[R.choice(len(c), SC['n'] // 5)]; pt = (pk[:, None] + R.normal(0, .23, (len(pk), 5, 3))).reshape(-1, 3); P = (np.asarray(M)[:3, :3] @ pt.T).T + np.array(M)[:3, 3]; ce = P.mean(0); mt = leaf_mat('petal', SC['cols'], .5, .6, SC['tcol']); lf = leaf_mesh('pet', 'petal', 1.0); IT = [[], [], []]; rr = rnd(3)
    for p in P:
        d = Vector(p - ce); d.z *= .8; d = (d.normalized() * .9 + Vector((rr.uniform(-1, 1), rr.uniform(-1, 1), rr.uniform(-.5, 1))) * .8 + Vector((0, -.35, .35))).normalized(); u = d.orthogonal().normalized(); w = d.cross(u); sz = rr.uniform(*SC['size']); i = 0 if p[1] > y2 else 2 if p[1] < y1 else 1; a0 = rr.uniform(0, 1.2)
        for j in range(5): t = a0 + j * 1.2566; v = (u * math.cos(t) + w * math.sin(t)); IT[i].append((Vector(p), v * .92 + d * .40, d, sz * rr.uniform(.85, 1.1)))
    for i in range(3):
        if IT[i]: x = leaves('bl%d' % i, IT[i], lf, mt, i + 5); LF.append((i, x)); A.objects.link(x)
        # 同一朵花的顏色要一樣
        if IT[i]: n = len(IT[i]) // 5; at = x.data.attributes['c']; vv = np.random.default_rng(i).random(n) ** .9; at.data.foreach_set('value', np.repeat(np.clip(np.repeat(vv, 5) + np.random.default_rng(i + 9).normal(0, .06, n * 5), 0, 1), len(lf.vertices)).astype(np.float32))
bpy.context.view_layer.update(); w = (b[0] - a[0]) * s * 1.12 if SC['rz'] == 0 else (b[0] - a[0]) * s * 1.2; hh = (b[2] - a[2]) * s * 1.06; print('size', round(w, 2), round(hh, 2), 'y', round(float(y1), 2), round(float(y2), 2)); ortho(0, 0, hh / 2 - .05, w, hh, pitch=4, yaw=9, px=PX)
f = ENV + '/r/tr_' + name
def show(ids, tr):
    trunk.visible_camera = tr
    for i, x in LF: x.visible_camera = i in ids
if LAY == 'all': render(f + '.exr', SPP); save(f)
else:
    for k, (ids, tr) in dict(b=((0,), False), m=((1,), True), f=((2,), False)).items(): show(ids, tr); render(f + '_' + k + '.exr', SPP); save(f + '_' + k)
