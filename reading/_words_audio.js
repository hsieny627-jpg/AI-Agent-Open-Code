/* reading/_words_audio.js — 2026-12-13 第一百一十六次（老師：朗讀 秘笈 點〔🔍〕進 秒懂 頁 聽不到 單字 的 聲音）
 * 原因：朗讀 頁 只 有「一整句」的 錄音，沒有 單字 錄音（秒懂 頁 找 window.say 找不到 ➜ 沒 聲音）。
 * 做法：朗讀 稿 每 一個 英文 字 ＝ 一個 單字 錄音 reading/au/w/<字>.mp3（HiFi-Captain 女聲 0.9 倍，跟 網站 其他 句子 同 一個 聲音）。
 *       spell/au 已經 有 的（Whisper 驗證 過）直接 複製。
 * 用法：TTS_MODELS=<放 vits-piper-en_US-hfc_female-medium 的 資料夾> node reading/_words_audio.js */
const fs = require('fs'), path = require('path'), cp = require('child_process'), D = __dirname, DATA = require('./_data.js');
const W = new Set(); [3, 4].forEach(g => DATA[g].segs.forEach(s => s[0].replace(/\*/g, '').split(/\s+/).forEach(t => { const w = t.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').replace(/’/g, "'"); if (/[A-Za-z]/.test(w)) W.add(w.toLowerCase()); })));
const NOFILE0 = ['at', 'of', 'pulled', 'put', 'shouted', "won't", 'be'];
const slug = w => w.replace(/'/g, '_');
const out = path.join(D, 'au', 'w'); fs.mkdirSync(out, { recursive: true }); let cpN = 0; const need = [];
[...W].forEach(w => { const f = path.join(out, slug(w) + '.mp3'); if (fs.existsSync(f) || NOFILE0.includes(w)) return; const sp = path.join(D, '..', 'spell', 'au', slug(w) + '.mp3'); if (fs.existsSync(sp)) { fs.copyFileSync(sp, f); cpN++; return; } need.push([slug(w), w.replace(/^i$/, 'I').replace(/^p\.e$/, 'P E'), 0, 0.9]); });
if (need.length) { const f = path.join(out, '_items.json'); fs.writeFileSync(f, JSON.stringify(need)); cp.execFileSync('python3', [path.join(D, '..', 'tools', 'tts_gen.py'), 'hf', '0', f, out], { stdio: 'inherit', env: process.env }); fs.unlinkSync(f); }
/* Whisper 聽寫（/tmp 的 chk.py 做法：tools/asr_lib.py）重做 3 輪 還 聽 錯 的 ＝ 不放 檔，網頁 用 瀏覽器 美式 語音（跟 spell 的 at 一樣）；
 * 同音字（are／R、know／no、our／hour、poor／pour、harry／hairy、louder／Lauder、moaned）、故事 自創 名字（Shazam、Outicus）＝ 聽寫 本來 就 寫 不 對，保留 */
const NOFILE = ['at', 'of', 'pulled', 'put', 'shouted', "won't", 'be'];
NOFILE.forEach(w => { try { fs.unlinkSync(path.join(out, slug(w) + '.mp3')); } catch (e) {} });
fs.writeFileSync(path.join(out, '_list.json'), JSON.stringify([...W].sort()));
console.log('朗讀 單字', W.size, '個：複製', cpN, '、新做', need.length);
