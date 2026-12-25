# world1/_stage.py — 擂台：老師的 16 張風景 ➜ 每一張「哪裡近、哪裡遠」的小圖（arena.js 用它把畫撐成立體的，主角站在畫裡的石頭平台上）
# 用法：python _stage.py 深度圖資料夾（Depth Anything V2 Small，_d.png）輸出資料夾
# 做法：畫的最下面中間 ＝ 平台 ＝ 真的地面（用它算出「近遠」要乘多少），其他地方照比例推出去
import sys, os, numpy as np, cv2
W, H, YH, FP, HR = 2048, 878, .47, 1010., 1.65    # 參考鏡頭：地平線在 47%，高 1.65 公尺
NX, NY = 168, 72
def ground(v): return np.maximum(0, (v - YH) * H / (HR * FP))    # 這一列如果是地面，1／距離
def one(f):
    d = cv2.imread(f, -1).astype(np.float32) / 65535; d = cv2.resize(d, (1024, 439), interpolation=cv2.INTER_AREA); v = (np.arange(439) + .5) / 439; g = np.repeat(ground(v)[:, None], 1024, 1)
    m = np.zeros_like(d, bool); m[int(439 * .90):int(439 * .985), int(1024 * .30):int(1024 * .70)] = 1
    # a*d + b ＝ 1／距離；最遠（天空）＝ 70 公尺
    x = np.concatenate([d[m], np.full(6000, 0.)]); y = np.concatenate([g[m], np.full(6000, 1 / 70)]); A = np.stack([x, np.ones_like(x)], 1); a, b = np.linalg.lstsq(A, y, rcond=None)[0]; e = np.clip(a * d + b, 1 / 70, 1 / 2.2)
    r = np.where(g > .02, e / np.maximum(g, 1e-4), 9); k = np.clip((r - .70) / .16, 0, 1) * np.clip((1.42 - r) / .16, 0, 1); k = cv2.GaussianBlur((k * (v[:, None] > .62)).astype(np.float32), (0, 0), 3); e = e * (1 - k) + g * k    # 差不多是地面 ➜ 就是地面
    bot = np.clip((v[:, None] - .93) / .05, 0, 1); e = e * (1 - bot) + np.minimum(np.maximum(e, g), g * 1.5) * bot; e = cv2.GaussianBlur(e.astype(np.float32), (0, 0), 1.6)
    return a, b, cv2.resize(e, (NX, NY), interpolation=cv2.INTER_AREA)
if __name__ == '__main__':
    src, out = sys.argv[1:3]; R = []
    for i in range(1, 17):
        a, b, e = one('%s/st%02d_d.png' % (src, i)); R.append(np.clip(e * 2.2 * 255, 0, 255).round().astype(np.uint8)); print('st%02d a %.3f b %.3f 近 %.1f 遠 %.1f 公尺' % (i, a, b, 1 / e.max(), 1 / e.min()))
    A = np.concatenate(R, 0); cv2.imwrite(out + '/std.png', A, [cv2.IMWRITE_PNG_COMPRESSION, 9]); print(A.shape, os.path.getsize(out + '/std.png'))
