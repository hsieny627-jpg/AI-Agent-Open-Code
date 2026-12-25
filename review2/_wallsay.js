/* review2/_wallsay.js — 📱 班級動態牆：同學回饋的句子（學生只能選，不能自己打字）。wall.html 和 teacher.html 共用這一份。
 * 老師 2026-12-23：「至少 選2句 優點」優點句子至少 10 句；「選1句，鼓勵同學 : 下次可以更好」至少 10 句。
 * 🔒 只可以接在後面：同學給過的回饋存的是「第幾句」（rooms/9班/r2f/作品/5碼 ＝ {h, s:[第幾句], w:第幾句}）。
 * 寫法 [整句中文（詞和詞中間空一格）, '英文|中文 英文|中文 …']：一個英文字一欄，中文在正下方；底線 ＝ 空格；沒有中文 ＝ 不寫 | 後面。
 * 建議句只放學生真的做得到的（作品的字一定打對才能送出 ➜ 不放「檢查句點」「檢查大寫」這種不會發生的建議）。 */
var STAR = [
  ['我 喜歡 你的 寵物。', 'I|我 like|喜歡 your|你的 pet.|寵物'],
  ['你的 寵物 好 可愛！', 'Your|你的 pet|寵物 is|是 so|好 cute!|可愛'],
  ['你的 照片 很 漂亮。', 'Your|你的 photo|照片 is|是 beautiful.|漂亮的'],
  ['你的 聲音 很 清楚。', 'Your|你的 voice|聲音 is|是 clear.|清楚的'],
  ['每 一個 字 我 都 聽得見。', 'I|我 can|能 hear|聽見 every|每一個 word.|字'],
  ['你 英文 說得 很好。', 'You|你 speak|說 English|英文 well.|很好'],
  ['你的 短文 很 有趣。', 'Your|你的 story|短文 is|是 fun.|有趣的'],
  ['你的 短文 很 好讀。', 'Your|你的 story|短文 is|是 easy|容易 to read.|讀的'],
  ['我 喜歡 你 用的 新 字。', 'I|我 like|喜歡 your|你的 new|新的 words.|字'],
  ['我 喜歡 你 寵物 的 名字。', 'I|我 like|喜歡 your|你的 pet’s|寵物的 name.|名字'],
  ['你的 影片 好 酷！', 'Your|你的 movie|影片 is|是 so|好 cool!|酷'],
  ['顏色 很 漂亮。', 'The|這些 colors|顏色 are|是 pretty.|漂亮的'],
  ['我 也 想要 一隻 這樣的 寵物！', 'I|我 want|想要 a|一隻 pet|寵物 like|像 yours!|你的'],
  ['你 做得 真 棒！', 'You|你 did|做了 a|一份 great|很棒的 job!|工作']
];
var WISH = [
  ['下次 說 大聲 一點。', 'Next|下 time,|次 speak|說 louder.|大聲一點'],
  ['下次 慢慢 說。', 'Next|下 time,|次 speak|說 slowly.|慢慢地'],
  ['下次 每 一個 字 都 說 清楚。', 'Next|下 time,|次 say|說 every|每一個 word|字 clearly.|清楚地'],
  ['下次 說得 更 有 感情。', 'Next|下 time,|次 speak|說 with|帶著 more|更多 feeling.|感情'],
  ['下次 說話 的 時候，笑 一笑。', 'Next|下 time,|次 smile|微笑 when|當 you|你 speak.|說話'],
  ['下次 不 看 字，試試看。', 'Next|下 time,|次 try|試試 it|它 without|不 looking.|看'],
  ['下次 用 一個 新的 字。', 'Next|下 time,|次 use|用 a|一個 new|新的 word.|字'],
  ['下次 寫 一隻 新的 寵物。', 'Next|下 time,|次 write|寫 about|關於 a|一隻 new|新的 pet.|寵物'],
  ['下次 試試 新的 顏色。', 'Next|下 time,|次 try|試試 a|一個 new|新的 color.|顏色'],
  ['下次 試試 新的 特效。', 'Next|下 time,|次 try|試試 a|一個 new|新的 effect.|特效'],
  ['下次 多 說 一點 你的 寵物。', 'Next|下 time,|次 tell|告訴 us|我們 more|更多 about|關於 your|你的 pet.|寵物'],
  ['再 聽 一次，再 試 一次。', 'Listen|聽 one|一 more|再 time,|次 and|然後 try|試 again.|再一次'],
  ['繼續 加油！你 做得到！', 'Keep|繼續 going!|前進 You|你 can|能 do|做到 it!|它']
];
/* 收到回饋以後，回一句 */
var REPLY = [['謝謝 你！', 'Thank|謝謝 you!|你', '🙏'], ['我 會 試試看！', 'I’ll|我會 try!|試試', '💪']];
/* 一項一顆 ❤（做到了就點亮；不是打總分 ➜ 不會變成比人氣） */
var HEART = [['🐾', '寵物介紹清楚'], ['✍️', '句子正確'], ['🎤', '聲音清楚'], ['🎨', '作品好看'], ['💖', '我喜歡']];
function wsW(s) { return s.split(' ').map(function (x) { var a = x.split('|'); return [a[0].replace(/_/g, ' '), (a[1] || '').replace(/_/g, ' ')]; }); }
function wsEn(s) { return wsW(s).map(function (w) { return w[0]; }).join(' '); }
if (typeof module !== 'undefined') module.exports = { STAR: STAR, WISH: WISH, REPLY: REPLY, HEART: HEART, wsW: wsW, wsEn: wsEn };
