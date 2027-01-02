/* fbq/opts.js — 📝 遊戲結束的問卷：選項（老師 2026-12-30 訊息 166 第 4 點）
 *   學生的問卷 q.js、老師的〔學生回饋〕teacher.html 都用這一份。
 *   🔒 前面的代號（sk、vw…）是雲端存的資料，不可以改、不可以刪；字和圖可以改，新的選項接在最後面。
 *   一格 ＝ 代號|圖（fbq/pic/）|字（最多 7 個字，一秒看得懂）。每一題 12 個：4×3、3×4、6×2 都排得整齊。 */
(function () {
  'use strict';
  var P = function (s) { return s.trim().split(/\s*\n\s*/).map(function (x) { var a = x.split('|'); return { c: a[0], i: a[1], t: a[2] }; }); };
  var LIKE = 'sk|sword|招式很帥\nvw|world|3D 很漂亮\npk|vs|跟同學 PK\nop|pad|很好操作\nme|crown|我是主角\nex|bolt|很刺激\nqz|target|題目剛剛好\nhit|boom|答對就出招\nln|book|學得會英文\nnw|dice|每次不一樣\nfr|scale|很公平\nag|again|還想再玩';
  var HELP = 'wd|abc|記住單字\nst|puzzle|會排句子\nak|ask|會問問題\nan|chat|會回答\nls|ear|聽得懂\nrd|eyes|看得懂句子\nsp|write|會拼字\nft|watch|反應變快\ner|find|知道哪裡錯\nfc|brain|更專心\npr|up|有進步\nlv|heart|更喜歡英文';
  var FIX = 'op|stick|不好操作\nfz|ipad|平板會卡住\nhw|think|看不懂怎麼玩\nsd|mute|聲音聽不清楚\nsm|glass|字太小\nms|swirl|畫面太亂\ntf|sand|時間太趕\nwt|snail|等太久\nhd|books|題目太難\nez|yawn|題目太簡單\nsk|dagger|招式太少\nfr|scale|不公平';
  window.FBQO = {
    /* g ＝ 左右對戰 3D；o ＝ 一人一台的遊戲；s ＝ 口說 */
    y: {
      g: P(LIKE), o: P(LIKE.replace('pk|vs|跟同學 PK', 'bs|trophy|打敗對手')),
      s: P('kw|point|知道說哪一句\nrd|speaker|先唸給我聽\nrp|again|可以再聽一次\nhit|sword|說對就出招\nsn|film|故事看得懂\nsc|chart|馬上看到分數\ntp|bulb|建議有幫助\ntg|two|跟同學一起說\ntm|clock|時間剛剛好\ncm|smile|不會緊張\ndr|mic|敢說英文了\nag|reload|還想再說\nhn|bulb|提示有幫助\ntk|brain|自己想出來')
    },
    h: {
      g: P(HELP), o: P(HELP),
      s: P('op|talk|敢開口說\npn|mic|發音更清楚\nak|ask|會問問題\nan|chat|會回答\nmm|brain|記住整句\nls|ear|聽得懂\ner|find|知道哪裡錯\nft|watch|說得更快\ncf|star|更有自信\nwd|abc|記住單字\npr|up|有進步\nlv|heart|更喜歡英文')
    },
    z: {
      g: P(FIX), o: P(FIX),
      s: P('mi|mike|平板聽不到我\nwh|think|不知道說什麼\ntf|sand|時間太趕\nwt|snail|等太久\nsd|low|聲音太小聲\nns|horn|旁邊太吵\nsc|hund|分數不準\ntp|chat|建議看不懂\nnv|fear|會緊張\nhd|books|句子太難\nez|yawn|句子太簡單\nfz|ipad|平板會卡住')
    },
    /* 「無」：放最後面、小一點；選了要打字說原因（老師訊息 166） */
    no: { y: '都不喜歡', h: '沒有幫助', z: '都很好，不用改' },
    /* 題目：一句話 */
    q: { s: { g: '好玩嗎？', o: '好玩嗎？', s: '喜歡嗎？' }, y: '最喜歡哪 3 個？', h: '幫你學會什麼？選 3 個', z: '哪裡要改？', x: ['想改什麼？想增加什麼玩法？', '說明愈詳細愈好。'] /* 老師 2026-12-30 訊息 174 指定的字，不可以改 */ },
    /* 打字那一頁灰色的例子：讓學生知道「詳細」是什麼 */
    eg: { g: '例：我想增加接力賽。兩人輪流答題，先對 10 題的贏。', o: '例：我想增加大魔王。答對 5 題，大魔王才會出現。', s: '例：我想跟同學一問一答，兩個人都說對，才能出招。' },
    st: { g: ['不好玩', '普通', '還不錯', '好玩', '超好玩'], o: ['不好玩', '普通', '還不錯', '好玩', '超好玩'], s: ['不喜歡', '普通', '還不錯', '喜歡', '超喜歡'] },
    /* ⏱ 15 秒版（老師 2026-12-31 訊息 175：打字暫時關閉，只留星星＋理由前三名）。full ＝ 1 ➜ 打開以前 5 頁＋打字的版本
       r ＝ 理由：y 喜歡的、z 要改的，各 10 個。4～5 顆星看 y、1～2 顆星看 z、3 顆星各看前 5 個。a ＝ 口說〔進階〕、f ＝ 3D 闖關 25 題 */
    full: 0,
    r: {
      g: { y: 'sk vw pk hit ln op me ex nw ag', z: 'op fz hw hd sk ms tf wt ez sm' }, o: { y: 'sk vw bs hit ln op me ex nw ag', z: 'op fz hw hd sk ms tf wt ez sm' },
      s: { y: 'kw hit sc tp dr rd sn tg cm ag', z: 'mi wh tf hd nv wt sd ns sc fz' }, a: { y: 'tk hit sc tp dr hn sn tg cm ag', z: 'mi wh tf hd nv wt sd ns sc fz' },
      /* f ＝ 3D 闖關 25 題（一個人一台、8 關 8 種遊戲，沒有對手）*/
      f: { y: 'vw sk op ex hit qz ln nw me ag', z: 'op fz hw hd ez sd ms tf wt sm' }
    },
    /* 遊戲：代號 ➜ [名字, 哪一套選項, 圖]；圖的路徑從網站根目錄算 */
    gm: {
      me_drive: ['極速賽車', 'g', 'listen/2026-12-28_ACT/th/me_drive.jpg'], me_race: ['極速重機', 'g', 'listen/2026-12-28_ACT/th/me_race.jpg'], me_hoop: ['空中灌籃', 'g', 'listen/2026-12-28_ACT/th/me_hoop.jpg'],
      me_siege: ['彈弓攻城', 'g', 'listen/2026-12-28_ACT/th/me_siege.jpg'], me_blade: ['劍氣對決', 'g', 'listen/2026-12-28_ACT/th/me_blade.jpg'], me_light: ['神殿光束', 'g', 'listen/2026-12-28_ACT/th/me_light.jpg'],
      me_snake: ['神龍爭霸', 'g', 'listen/2026-12-28_ACT/th/me_snake.jpg'], me_gem: ['水晶連線', 'g', 'listen/2026-12-28_ACT/th/me_gem.jpg'],
      me_stk: ['答對就出招', 'g', 'listen/2026-12-28_ACT/th/stk1.jpg'], me_vs: ['左右對戰', 'g', 'deco/bg/colo.jpg'],
      one_raid: ['城堡闖關', 'o', 'listen/2026-12-24_A3/th/raid.jpg'], one_fps: ['太空站', 'o', 'listen/2026-12-24_A3/th/fps.jpg'], one_run: ['屋頂跑酷', 'o', 'listen/2026-12-24_A3/th/run.jpg'], one_jet: ['噴射戰機', 'o', 'listen/2026-12-24_A3/th/jet.jpg'],
      one_25: ['25 題闖關', 'o', 'deco/bg/colo.jpg'], one_f2: ['3D 闖關 25 題', 'o', 'g3mid/img/x25/C.jpg', 'f'],
      me_say: ['口說', 's', ''], say5: ['口說 5 題', 's', ''], sayb: ['口說〔基礎〕', 's', ''], saya: ['口說〔進階〕', 's', '', 'a']
    },
    /* 12/29 第一版問卷（rooms/9000/act3d）的字 ➜ 現在的代號（老師的統計把兩版加在一起） */
    old: {
      y: { '招式很帥': 'sk', '3D 畫面很漂亮': 'vw', '可以跟同學 PK': 'pk', '很好操作': 'op', '題目剛剛好': 'qz', '真的學會英文': 'ln', '下一次還想玩': 'ag' },
      z: { '不好操作': 'op', '太快，來不及': 'tf', '等太久': 'wt', '題目太難': 'hd', '題目太簡單': 'ez', '看不懂怎麼玩': 'hw', '畫面太亂': 'ms', '字太小': 'sm', '平板會卡住': 'fz', '都很好，不用改': '-' }
    }
  };
})();
