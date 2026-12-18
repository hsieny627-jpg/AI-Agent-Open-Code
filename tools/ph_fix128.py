# tools/ph_fix128.py — 2026-12-18 第一百二十八次：短 o（s_aa）、短 u（s_uh）兩個 單獨 的 聲音 做 候選 A／B／C（老師 選 了 才 換 進 網站）
#   老師：學生 分不清 o 和 u。量 現在 的 檔（Praat Burg）：s_aa 中間 F1 724／F2 1202、s_uh 中間 F1 877／F2 1432
#     ➜ 現在 的 u 嘴巴 開 得 比 o 還 大（F1 更 高），兩個 長度 也 幾乎 一樣（0.68／0.65 秒）＝ 真的 很 難 分。
#   做法：讓 同 一個 女聲 唸 真的 音節（o：pɑːp、hɑːt…；u：kʌt、ʌt、ʌp…），只 留 母音 中間（聲帶 震動、離 子音 遠 的 那 一段），
#     用 pyworld 拉 到 要 的 長度（照 原本 的 一格 一格 內插 ＝ 不是 一格 重複，聲音 不 死板），音高 微微 往下。
#     A ＝ 只 做 到 這裡（兩個 一樣 長 0.5 秒）
#     B ＝ A＋把 聲音 顏色 拉開（頻譜 包絡 分段 線性 移動）：o 的 F1 往上（嘴巴 更 開）、F2 不 動；u 的 F1 往下（嘴巴 小）、F2 不 動。一樣 長。
#     C ＝ B 的 聲音 顏色＋長短 也 拉開：o 0.55 秒、u 0.30 秒（短 促）
#   兩個 都 用 同 一個 音高（200 Hz 微微 往下），不 讓 音高 變成 線索。電腦 聽寫（Whisper，連 唸 3 次）只 當 參考：o 應該 聽成 ah、u 聽成 uh／but／up。
#   ⚠ F1 往上／往下 各 移 約 90 Hz（DO／DU）：移 太 多 兩個 山峰 會 黏 在 一起（試過 ＋150）；u 的 F2 太 高（1750）會 靠近 e ➜ 來源 只 挑 F2 1350～1560。
#   ⚠ 女聲 音高 約 190 Hz ＝ 量 出來 的 F1 只 能 準 到 一個 泛音（約 ±90 Hz）；語音 模型 每 次 唸 的 都 有 一點 不同 ＝ 重跑 數字 會 差 一點。
#   音量 ＝ 跟 s_eh 一樣（第五十次：字母 聲音 音量 一致）。每 個 候選 量 F1／F2（開頭 1/3、中間、後 1/3）寫 進 _out.json 給 試聽頁。
# 用法：TTS_MODELS=/tmp/models python3 tools/ph_fix128.py          ➜ listen/2026-12-18_P128/{now,A,B,C}/s_aa.mp3、s_uh.mp3、_out.json（不 動 phonics/au）
#       TTS_MODELS=/tmp/models python3 tools/ph_fix128.py use B    ➜ 老師 選 了 以後：把 B 複製 進 phonics/au（舊 的 已經 在 now/）
import os, sys, json, shutil, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AU = os.path.join(ROOT, 'phonics', 'au'); LI = os.path.join(ROOT, 'listen', '2026-12-18_P128')
SR = 22050; F0BASE = 200.0; DO = float(os.environ.get('DO', 90)); DU = float(os.environ.get('DU', 90))
def ftrack(y, step=.01):
    import parselmouth
    snd = parselmouth.Sound(y.astype(np.float64), SR); fm = snd.to_formant_burg(time_step=step, maximum_formant=5500); pt = snd.to_pitch(time_step=step, pitch_floor=120, pitch_ceiling=450)
    return [(t, fm.get_value_at_time(1, t) or 0, fm.get_value_at_time(2, t) or 0, pt.get_value_at_time(t) or 0) for t in np.arange(.02, snd.duration - .02, step)]
def meas(y):
    F = [f for f in ftrack(y) if f[3] > 0]; n = len(F); P = lambda a, b: (int(np.median([f[1] for f in F[a:b]])), int(np.median([f[2] for f in F[a:b]])))
    return {'sec': round(len(y) / SR, 2), 'f': [P(0, n // 3), P(n // 3, n * 2 // 3), P(n * 2 // 3, n)], 'mid': P(n // 4, n * 3 // 4)}
def env(y):
    """pyworld 頻譜 包絡 的 前 兩個 山峰（女聲 音高 高，Burg 量 的 F1 會 被 泛音 拉走 ➜ 兩種 都 量）"""
    import pyworld as pw
    x = y.astype(np.float64); f0, t = pw.harvest(x, SR, f0_floor=120, f0_ceil=450); sp = pw.cheaptrick(x, f0, t, SR); v = np.where(f0 > 0)[0]; v = v[len(v) // 4:len(v) * 3 // 4]
    m = np.log(sp[v].mean(0)); fr = np.linspace(0, SR / 2, len(m)); pk = [int(fr[i]) for i in range(2, len(m) - 2) if m[i] > m[i - 1] and m[i] >= m[i + 1] and 350 < fr[i] < 3500]
    return {'f0': int(np.median(f0[v])), 'pk': pk[:3]}
def core(y):
    """母音 中間：聲帶 震動 的 那 一段 的 25%～75%"""
    F = [f for f in ftrack(y) if f[3] > 0]
    if len(F) < 8: return None
    a, b = F[len(F) // 4][0], F[len(F) * 3 // 4][0]; m = F[len(F) // 4:len(F) * 3 // 4]
    return y[int(a * SR):int(b * SR)], float(np.median([f[1] for f in m])), float(np.median([f[2] for f in m]))
def warp(sp, pts):
    """頻譜 包絡 分段 線性 移動：pts ＝ [(舊 Hz, 新 Hz)…]，新 的 f 去 拿 舊 的 g(f)"""
    n = sp.shape[1]; fr = np.linspace(0, SR / 2, n); old = [0] + [p[0] for p in pts] + [3200, SR / 2]; new = [0] + [p[1] for p in pts] + [3200, SR / 2]
    src = np.interp(fr, new, old); return np.array([np.interp(src, fr, r) for r in sp])
def render(seg, dur, pts=None, fall=0.88, fo=0.10):
    import pyworld as pw
    from ph_iso50 import fade
    x = seg.astype(np.float64); f0, t = pw.harvest(x, SR, f0_floor=120, f0_ceil=450, frame_period=5.0); sp = pw.cheaptrick(x, f0, t, SR); ap = pw.d4c(x, f0, t, SR)
    v = np.where(f0 > 0)[0]; a, b = v[0] + 2, v[-1] - 1; n = int(dur / 0.005); idx = np.linspace(a, b, n)
    I = lambda M: np.array([np.interp(idx, np.arange(len(M)), M[:, k]) for k in range(M.shape[1])]).T
    S = I(sp); A = I(ap); base = F0BASE   # 兩個 聲音 用 同 一個 音高（不 讓 音高 變成 線索）
    if pts: S = warp(S, pts)
    z = pw.synthesize(np.ascontiguousarray(base * np.linspace(1.0, fall, n)), np.ascontiguousarray(S), np.ascontiguousarray(A), SR, 5.0)
    return fade(z.astype(np.float32), 0.025, fo)
def build():
    import tts_gen as T, asr_lib
    from ph_iso50 import load, act_rms, level
    from ph_fix56 import trim
    os.makedirs(LI, exist_ok=True); tg = act_rms(load(os.path.join(AU, 's_eh.mp3'))); out = {'now': {}, 'A': {}, 'B': {}, 'C': {}, 'src': {}}
    for d in ('now', 'A', 'B', 'C'): os.makedirs(os.path.join(LI, d), exist_ok=True)
    for c in ('s_aa', 's_uh'):
        if not os.path.exists(os.path.join(LI, 'now', c + '.mp3')): shutil.copy(os.path.join(AU, c + '.mp3'), os.path.join(LI, 'now', c + '.mp3'))
        y0 = load(os.path.join(LI, 'now', c + '.mp3')); out['now'][c] = meas(y0); out['now'][c]['env'] = env(y0); out['now'][c]['rms'] = round(act_rms(y0), 4)
    # 來源：o ＝ F1 最 高、F2 低（嘴巴 最 開、舌頭 在 後）；u ＝ F2 在 中間 1350～1560（太 高 會 像 e）、F1 最 低
    C = {'s_aa': [], 's_uh': []}
    for c, PH in (('s_aa', ('pˈɑːːp', 'hˈɑːt', 'hˈɑːːt', 'ˈɑːks', 'dˈɑːːt', 'bˈɑːːb')), ('s_uh', ('kˈʌt', 'ˈʌt', 'ˈʌp', 'hˈʌt', 'bˈʌt', 'ˈʌs'))):
        for ph in PH:
            for sp in (0.55, 0.65, 0.8):
                r = core(trim(T.hf_raw(ph, 0, sp * T.HFBASE), 0.03))
                if r and len(r[0]) > SR * .07: C[c].append((ph, sp) + r)
    # 每 個 來源 先 做 成 B（拉開 以後）給 電腦 聽 3 次：o 要 聽成 ah、u 要 聽成 uh／but／up…（聽成 oh／eh／ah 的 不 用）；通過 的 裡面 o 挑 F1 最 高、u 挑 F1 最 低
    import re
    def heard(x, c):
        pts = [(x[3], x[3] + DO), (x[4], x[4])] if c == 's_aa' else [(x[3], x[3] - DU), (x[4], x[4])]
        y = level(render(x[2], .5, pts), tg); h = asr_lib.hear(np.concatenate([y, np.zeros(8000, np.float32)] * 3), SR).lower()
        ok = bool(re.search(r'\bah\b', h)) and not re.search(r'\b(uh|oh|eh)\b', h) if c == 's_aa' else bool(re.search(r'\b(uh|but|up|ugh|huh|us)\b', h)) and not re.search(r'\b(ah|oh|eh|it|at)\b', h)
        return ok, h
    def choose(c, order):
        for x in order:
            ok, h = heard(x, c); print('  試', c, x[0], x[1], int(x[3]), int(x[4]), repr(h), '✔' if ok else '')
            if ok: return x
        return order[0]
    o = choose('s_aa', sorted([x for x in C['s_aa'] if x[4] < 1320] or C['s_aa'], key=lambda x: -x[3]))
    u = choose('s_uh', sorted([x for x in C['s_uh'] if 1350 <= x[4] <= 1700] or C['s_uh'], key=lambda x: x[3]))
    out['src'] = {'s_aa': [o[0], o[1], int(o[3]), int(o[4])], 's_uh': [u[0], u[1], int(u[3]), int(u[4])]}; print('來源', out['src'])
    # B／C 的 目標：o F1 ➜ 880（F2 留著）；u F1 ➜ 620（F2 留著）
    po = [(o[3], o[3] + DO), (o[4], o[4])]; pu = [(u[3], u[3] - DU), (u[4], u[4])]
    plan = {'A': (('s_aa', o, .50, None), ('s_uh', u, .50, None)), 'B': (('s_aa', o, .50, po), ('s_uh', u, .50, pu)), 'C': (('s_aa', o, .55, po), ('s_uh', u, .30, pu))}
    for k, P in plan.items():
        for c, s, dur, pts in P:
            y = level(render(s[2], dur, pts, fo=0.10 if dur > .4 else 0.07), tg); p = os.path.join(LI, k, c + '.mp3'); T.mp3(y, SR, p); m = meas(load(p)); m['env'] = env(load(p)); m['rms'] = round(act_rms(load(p)), 4); m['asr'] = asr_lib.hear(np.concatenate([load(p), np.zeros(8000, np.float32)] * 3), SR); out[k][c] = m; print(k, c, m)
    out['rms_eh'] = round(tg, 4); json.dump(out, open(os.path.join(LI, '_out.json'), 'w'), ensure_ascii=False, indent=1)
if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == 'use' and sys.argv[2] in ('A', 'B', 'C'):
        for c in ('s_aa', 's_uh'): shutil.copy(os.path.join(LI, sys.argv[2], c + '.mp3'), os.path.join(AU, c + '.mp3'))
        print('換 好 了：phonics/au/s_aa.mp3、s_uh.mp3 ＝', sys.argv[2], '（舊 的 在 listen/2026-12-18_P128/now/）')
    else: build()
