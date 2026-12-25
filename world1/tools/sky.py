# world1/tools/sky.py 名字 [幾分之一大] [執行緒]：用 cloud.c 算天空的雲（一般的 python＋numpy）
#   pano ＝ 一整圈的雲（方位 -65～+50 度、仰角 -6～+22.75 度）；sea0～sea2 ＝ 左右接得起來的雲海
import sys, os, math, random, subprocess, numpy as np
ENV = os.environ.get('W1ENV', '/tmp/claude-0/s/371507992290/scratchpad/env'); SUN = (-.60, .66, .46)
name = sys.argv[1]; K = int(sys.argv[2]) if len(sys.argv) > 2 else 4; TH = int(sys.argv[3]) if len(sys.argv) > 3 else 2
def puff(R, L, x, y, z, r, lev, q=.52, n=9, up=.25, ys=1.0):
    """一團 ➜ 表面再長小團（花椰菜的樣子）"""
    L.append((x, y, z, r, ys))
    if lev <= 0: return
    for i in range(n):
        while True:
            a = R.random() * 2 - 1; b = R.random() * 1.5 - .5; c = R.random() * 1.5 - .5; d = math.sqrt(a * a + b * b + c * c)
            if .2 < d < 1.2: break
        s = r * q * (.6 + .6 * R.random()); k = r * (.92 - .25 * R.random()); puff(R, L, x + a / d * k, y + b / d * k * ys + up * s, z + c / d * k, s, lev - 1, q, max(4, n - 3), up, ys)
def tower(R, L, cx, by, cz, w, h, m=7, lev=2, lean=0.0, taper=.66):
    for i in range(m):
        u = (i + .5 * R.random()) / m; f = 1 - taper * u ** 1.35; r = w * .30 * f * (.85 + .35 * R.random()); puff(R, L, cx + lean * u * h + (R.random() * 2 - 1) * w * .26 * f, by + r * .55 + u * (h - r * 1.5), cz + (R.random() * 2 - 1) * w * .18 * f, r, lev)
def pol(az, d): a = math.radians(az); return d * math.sin(a), -d * math.cos(a)
def run(nm, L, W, H, **k):
    os.makedirs(ENV + '/c', exist_ok=True); f = ENV + '/c/' + nm
    with open(f + '.txt', 'w') as o:
        o.write('size %d %d\nthreads %d\n' % (W, H, TH))
        for a, b in k.items(): o.write(a + ' ' + (' '.join('%g' % v for v in b) if hasattr(b, '__len__') else '%g' % b) + '\n')
        for s in L: o.write('s %.3f %.3f %.3f %.3f %.3f\n' % s)
    subprocess.run([ENV + '/bin/cloud', f + '.txt', f + '.raw'], check=True); a = np.fromfile(f + '.raw', np.float32).reshape(H, W, 4); np.save(ENV + '/r/sk_%s.npy' % nm, a.astype(np.float16)); return a
if name == 'pano':
    R = random.Random(5); L = []
    def T(az, d, wdeg, hdeg, base=-1.0, m=7, lev=2, lean=0, tp=.66):
        x, z = pol(az, d); w = d * math.radians(wdeg); by = d * math.tan(math.radians(base)); h = d * math.tan(math.radians(hdeg)) - by; tower(R, L, x, by, z, w, h, m, lev, lean, tp)
    # 右邊的大雲塔（遠方主島的後面）、左邊的雲塔、遠遠的雲
    T(33, 1000, 17, 17.5, m=8, lean=.10); T(44, 1050, 15, 11.5, m=5); T(22.5, 1150, 13, 8.6, m=5); T(51, 1000, 12, 14, m=6)
    T(-24, 1050, 15, 12.2, m=6, lean=-.12); T(-36, 1100, 17, 17.0, m=8, lean=.06); T(-12.5, 1250, 11, 6.2, m=4); T(-50, 1000, 19, 12, m=6); T(-63, 1050, 15, 18, m=7)
    for i in range(34): az = -68 + i * 3.6 + R.random() * 2; d = 1250 + R.random() * 250; x, z = pol(az, d); r = d * math.radians(2.0 + R.random() * 1.5); puff(R, L, x, d * math.tan(math.radians(-.8 + R.random() * 1.6)), z, r, 1, ys=.8)
    print(len(L)); W, H = 4096 // K, 1024 // K
    run('pano', L, W, H, cam=(0, 0, 0), cyl=1, az=(-65, 50), el=(-6, 22.75), sun=(-.80, .52, .32), sunc=(1.62, 1.36, 1.02), top=(.15, .24, .50), bot=(.26, .21, .30), ext=.115, scale=56, amp=.55, oct=5 if K > 2 else 6, gain=2.2, soft=.55, smk=7, warp=.10, fade=(-55, 60), wisp=.35, fadet=60, step=1.0, haze=(700, 2600), hazec=(.62, .70, .84))
else:                                        # 雲海：一長條一長條的雲浪（左右接得起來；上面是空的，下面是雲的身體）
    R = random.Random(20 + ord(name[-1])); L = []; P = 104.0; W, H = 2048 // K, 512 // K
    for z, y, r, n, lev in ((-6, -1.0, 7.0, 7, 2), (6, -9.0, 6.5, 8, 2)):
        for i in range(n): x = P * (i + .1 + .8 * R.random()) / n; q = r * (.55 + .85 * R.random() ** 1.4); puff(R, L, x, y + (q - r) * .9, z + (R.random() - .5) * 7, q, lev, ys=.80, up=.32)
    for i in range(18):
        for z, y in ((-9, -10), (2, -15), (9, -21), (14, -27)): L.append((P * i / 18, y, z, 7.0, .8))
    print(len(L)); run(name, L, W, H, cam=(P / 2, -4.0 + 120 * math.sin(math.radians(9)), 120 * math.cos(math.radians(9))), view=(P, P * H / W), rot=(9, 0), per=P, sun=(-.86, .40, .30), sunc=(1.55, 1.22, .86), top=(.105, .18, .42), bot=(.20, .17, .29), ext=.85, scale=13, amp=.44, oct=5 if K > 2 else 6, gain=2,   # 雜訊 8 格 ＝ 104 公尺 ➜ 左右接得起來
         soft=.55, smk=1.3, warp=.10, step=1.0)
