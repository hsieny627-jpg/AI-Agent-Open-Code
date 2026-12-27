/* phonics/_vow8_bank.js — 🏁 母音家族 5 個「25 題 次第闖關」的題庫（2026-12-28 第一百五十次；老師訊息 113、115、116、117）
 * 5 個闖關共用這一份。f ＝ 第幾個家族（1～8）；9 ＝ 複習 1～3、10 ＝ 複習 4～6、11 ＝ 複習 7～8、12 ＝ 跨家族（同一個字母，換一個唸法）。
 * 🔒 題號 ＝ 第幾個，上線以後固定，新的題目只可以接在最後面（老師看板存的是題號）。o[0] 一定是正確答案（畫面上會洗牌）。
 * 題型（k）由易到難：ls 聽聲音 ➜ 哪一種寫法｜lt 看字母 ➜ 什麼聲音｜tx 看課本單字 ➜ 母音什麼聲音｜mv 聽沒學過的字 ➜ 母音怎麼寫｜mt 聽沒學過的字 ➜ 母音什麼聲音｜mp 聽 ➜ 是哪一個字
 *   複習才有：sw 看聲音 ➜ 哪一種寫法｜ss 哪一個字也有這個母音聲音｜dm 同一個字母，哪一個唸得不一樣
 * 欄位跟 _vow_bank.js 一樣：ot L 字母｜T 聲音方塊｜W 課本單字｜P 沒學過的字；{ai} ＝ 這裡放聲音方塊。
 * 🔒 聽力題（ls mv mt mp）不放圖、不放中文、答案不用學過的字；選項不可以有另一個也對；選項一律是真的英文字。 */
(function (root) {
  var V = typeof module !== 'undefined' && module.exports ? require('./_vow_bank.js') : root.VQB, A = [], W = {}, i;
  for (i in V.W) W[i] = V.W[i];
  W.hair = ['h.air=air', 'w_c62_hair', '頭髮', '💇']; W.chair = ['ch.air=air', 'x_chair', '椅子', '🪑']; W.hear = ['h.ear=ear', 'w_c62_hear', '聽見', '👂'];
  function add(f, k, o) { o.id = A.length; o.f = f; o.k = k; A.push(o); }
  /* 每一種寫法：[聲音, 規則, 例字]；公布答案的時候說一句「為什麼」，再唸例字 */
  var R = {
    a: ['ae', 'a 後面是子音 ➜ 唸 {ae}', 'cat'], e: ['eh', 'e 後面是子音 ➜ 唸 {eh}', 'bed'], i: ['ih', 'i 後面是子音 ➜ 唸 {ih}', 'fish'], o: ['aa', 'o 後面是子音 ➜ 唸 {aa}', 'not'], u: ['uh', 'u 後面是子音 ➜ 唸 {uh}', 'cup'],
    a_e: ['ai', '最後有 e ➜ a 唸「名字」{ai}', 'cake'], ai: ['ai', 'ai 在一起 ➜ 唸 {ai}', 'rain'], ay: ['ai', 'ay 在一起 ➜ 唸 {ai}', 'day'], ou: ['ou', 'ou 可以唸 {ou}', 'house'], ow: ['ou', 'ow 可以唸 {ou}', 'cow'],
    'e ': ['ee', 'e 在最後 ➜ 唸「名字」{ee}', 'he'], ee: ['ee', 'ee 在一起 ➜ 唸 {ee}', 'bee'], ea: ['ee', 'ea 在一起 ➜ 唸 {ee}', 'tea'], 'y ': ['ee', '長的字，y 在最後 ➜ 唸 {ee}', 'happy'], u_e: ['yu', '最後有 e ➜ u 唸「名字」{yu}', 'cute'],
    oo: ['uu', 'oo 可以唸 {uu}', 'room'], 'oo ': ['oo', 'oo 也可以唸 {oo}', 'book'],
    'o ': ['oa', 'o 在最後 ➜ 唸「名字」{oa}', 'no'], o_e: ['oa', '最後有 e ➜ o 唸「名字」{oa}', 'nose'], oa: ['oa', 'oa 在一起 ➜ 唸 {oa}', 'boat'], 'ow ': ['oa', 'ow 也可以唸 {oa}', 'snow'],
    er: ['er', 'er 一起唸 {er}', 'her'], ir: ['er', 'ir 一起唸 {er}', 'bird'], ur: ['er', 'ur 一起唸 {er}', 'turtle'],
    all: ['ao', 'a 後面是 ll ➜ 唸 {ao}', 'tall'], ong: ['ao', 'o 後面是 ng ➜ 唸 {ao}', 'strong'], oy: ['oy', 'oy 一起唸 {oy}', 'boy'], or: ['or', 'or 一起唸 {or}', 'short'],
    ar: ['ar', 'ar 一起唸 {ar}', 'car'], i_e: ['ii', '最後有 e ➜ i 唸「名字」{ii}', 'bike'], y: ['ii', '短的字，y 在最後 ➜ 唸 {ii}', 'my'], air: ['air', 'air 一起唸 {air}', 'hair'], ear: ['ear', 'ear 一起唸 {ear}', 'hear'] };
  function ex(k, w) { var L = W[w || R[k][2]]; return { say: L[1], sp: L[0], zh: L[2], w: w || R[k][2], why: R[k][1] }; }
  function mix(a, b) { for (var x in b) a[x] = b[x]; return a; }
  /* ls 聽聲音 ➜ 哪一種寫法：'對的寫法|例字: 錯 錯 錯' */
  function ls(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), k = h[0]; add(f, 'ls', mix({ q: '聽聲音：是哪一種寫法？', au: 's_' + R[k][0], ot: 'L', o: [k.trim()].concat(p[1].trim().split(' ')) }, ex(k, h[1]))); }); }
  /* lt 看字母 ➜ 聲音：'寫法: 對 錯 錯 錯' */
  function lt(f, L) { L.forEach(function (s) { var p = s.split(':'), k = p[0], b = k.trim(), T = p[1].trim().split(' '); add(f, 'lt', mix({ q: b === 'all' ? 'all 的 a，是什麼聲音？' : b === 'ong' ? 'ong 的 o，是什麼聲音？' : b + ' 是什麼聲音？', big: b, ot: 'T', o: T }, ex(k))); }); }
  /* tx 看課本單字 ➜ 母音什麼聲音：'字|寫法|從第幾個字母(0 開始)|幾個: 對 錯 錯 錯' */
  function tx(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), w = h[0], n = +h[2], c = +h[3]; add(f, 'tx', { q: w + ' 的 ' + w.slice(n, n + c) + '，是什麼聲音？', word: W[w][0], w: w, hl: [n, c], ot: 'T', o: p[1].trim().split(' '), say: W[w][1], sp: W[w][0], zh: W[w][2], why: R[h[1]][1] }); }); }
  /* mv 聽沒學過的字 ➜ 母音怎麼寫：'拆字|聲音檔|寫法|中文: 錯 錯 錯'；mt ➜ 是什麼聲音 */
  function mv(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), k = h[2]; add(f, 'mv', { q: '聽這個字：母音是哪一種寫法？', au: h[1], ot: 'L', o: [k.trim()].concat(p[1].trim().split(' ')), say: h[1], sp: h[0], zh: h[3], why: R[k][1] }); }); }
  function mt(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'); add(f, 'mt', { q: '聽這個字：母音是哪一個聲音？', au: h[1], ot: 'T', o: p[1].trim().split(' '), say: h[1], sp: h[0], zh: h[3], why: R[h[2]][1] }); }); }
  /* mp 聽 ➜ 是哪一個字：'拆字|聲音檔|寫法|中文: 對 錯 錯 錯' */
  function mp(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'); add(f, 'mp', { q: '聽到哪一個字？', au: h[1], ot: 'P', o: p[1].trim().split(' '), say: h[1], sp: h[0], zh: h[3], why: R[h[2]][1] }); }); }

  /* ══ 家族 1：a e i o u 的聲音 ══ */
  ls(1, ['a|sad:i o u', 'a:o i u', 'e|yes:o u i', 'e:u o i', 'i|pig:a o u', 'i:o u a', 'o|hot:a e i', 'o:i e a', 'u|bus:a e i', 'u:i a e']);
  lt(1, ['a:ae ai ih uh', 'e:eh ee aa uh', 'i:ih ii ae aa', 'o:aa oa eh ih', 'u:uh yu ih ae']);
  tx(1, ['sad|a|1|1:ae ai ih uh', 'cat|a|1|1:ae aa ih ai', 'yes|e|1|1:eh ee aa uh', 'fish|i|1|1:ih ii ae uh', 'thin|i|2|1:ih ii aa ae', 'not|o|1|1:aa oa eh ih']);
  mv(1, ['t.a.p|t-ae-p|a|輕拍:i o u', 'g.a.p|g-ae-p|a|縫隙:o u i', 'p.e.g|p-eh-g|e|木釘:o u a', 'd.e.n|d-eh-n|e|獸穴:u o i', 'r.i.p|r-ih-p|i|撕開:a o u', 'd.i.g|d-ih-g|i|挖:o u a', 'c.o.b|k-aa-b|o|玉米芯:e i a', 'j.o.g|j-aa-g|o|慢跑:i e a', 'r.u.g|r-uh-g|u|地毯:i e a', 'h.u.m|h-uh-m|u|哼歌:e i a']);
  mp(1, ['h.u.m|h-uh-m|u|哼歌:hum him hem ham', 'j.o.g|j-aa-g|o|慢跑:jog jig jag jug', 'm.u.d|m-uh-d|u|泥巴:mud mid mad mod', 'f.i.n|f-ih-n|i|魚鰭:fin fan fun fen', 'l.u.ck|l-uh-k|u|運氣:luck lick lack lock', 'p.i.ck|p-ih-k|i|挑選:pick pack puck peck']);
  /* ══ 家族 2：ㄝ、ㄝ一、ㄝㄚ、ㄝㄠ ══ */
  ls(2, ['a_e:ow e a', 'ai:ou a e', 'ay:a ow e', 'ou:ai e a', 'ow:a ay e', 'e|yes:ay ou a', 'a|sad:ai ow e']);
  lt(2, ['a_e:ai ae eh ou', 'ai:ai ou ae eh', 'ay:ai eh ou ae', 'ou:ou ai eh ae', 'e:eh ai ou ae', 'a:ae ai eh ou']);
  tx(2, ['cake|a_e|1|1:ai ae ou eh', 'name|a_e|1|1:ai ae eh ou', 'rain|ai|1|2:ai ou ae eh', 'day|ay|1|2:ai ae ou eh', 'cow|ow|1|2:ou ai ae eh', 'house|ou|1|2:ou eh ai ae', 'sad|a|1|1:ae ai ou eh', 'yes|e|1|1:eh ai ou ae']);
  mv(2, ['f.a!=ai.d.e~|f-ai-d|a_e|褪色:e ou a', 'g.a!=ai.t.e~|g-ai-t|a_e|大門:a ow e', 'm.ai!.n|m-ai-n|ai|主要的:ou e a', 't.ai!.l|t-ai-l|ai|尾巴:a ow e', 'm.ay!|m-ai|ay|可以:ow a e', 's.ay!|s-ai|ay|說:e ou a', 'l.ou.d|l-ou-d|ou|大聲的:ai e a', 'sh.ou.t|sh-ou-t|ou|大叫:a ay e', 's.a.g|s-ae-g|a|下垂:ai ou e', 'j.a.m|j-ae-m|a|果醬:ow e ay', 'j.e.t|j-eh-t|e|噴射機:ay ou a', 'v.e.t|v-eh-t|e|獸醫:ai a ow']);
  mp(2, ['l.ou.d|l-ou-d|ou|大聲的:loud lad led laid', 'f.a!=ai.d.e~|f-ai-d|a_e|褪色:fade fad fed feed', 'b.ai!.t|b-ai-t|ai|魚餌:bait bat bet bout', 'sh.ou.t|sh-ou-t|ou|大叫:shout shot shut sheet', 't.a!=ai.p.e~|t-ai-p|a_e|膠帶:tape tap tip top', 'm.e.ss|m-eh-s|e|髒亂:mess mass miss moss']);
  /* ══ 家族 3：一、ㄜ一、一ㄨ ══ */
  ls(3, ['ee:i u_e a_e', 'ea:i ou u_e', 'e |she:u_e i ow', 'i:ee u_e a_e', 'i|thin:ea u_e ai', 'u_e:ee i ou']);
  lt(3, ['ee:ee ih yu eh', 'ea:ee yu ih ou', 'i:ih ii ee yu', 'u_e:yu uh ee ih']);
  tx(3, ['he|e |1|1:ee eh ih yu', 'she|e |2|1:ee eh yu ih', 'happy|y |4|1:ee ii ih yu', 'tea|ea|1|2:ee eh ai ih', 'bee|ee|1|2:ee ih eh yu', 'fish|i|1|1:ih ii ee yu', 'thin|i|2|1:ih ee ii yu', 'cute|u_e|1|1:yu uh ih ee', 'rabbit|i|4|1:ih ii ee yu']);
  mv(3, ['s.ee!.d|s-ee-d|ee|種子:i u_e a_e', 'f.ee!.t|f-ee-t|ee|腳（兩隻）:i ou u_e', 'h.ea!.p|h-ee-p|ea|一堆:i u_e ai', 'f.i.t|f-ih-t|i|合身的:ee u_e ay', 'd.i.p|d-ih-p|i|沾:ea u_e ai', 'm.u!=yu.t.e~|m-yu-t|u_e|靜音:ee i ou', 'c.u!=yu.b.e~|k-yu-b|u_e|方塊:ea i a_e']);
  mp(3, ['f.ee!.t|f-ee-t|ee|腳（兩隻）:feet fit fat fate', 'h.ea!.p|h-ee-p|ea|一堆:heap hip hop hope', 'l.i.p|l-ih-p|i|嘴唇:lip leap lap lop', 's.i.p|s-ih-p|i|小口喝:sip seep sap soap', 'm.u!=yu.t.e~|m-yu-t|u_e|靜音:mute meet mitt mat', 'c.u!=yu.b.e~|k-yu-b|u_e|方塊:cube cub cab cob']);
  /* ══ 家族 4：ㄨ、ㄨㄛ（都寫 oo）══ */
  ls(4, ['oo:a_e i ea', 'oo|bedroom:e a ee', 'oo :a ee i', 'oo |good:ai e i']);
  tx(4, ['room|oo|1|2:uu oo aa uh', 'bedroom|oo|4|2:uu oa oo uh', 'bathroom|oo|5|2:uu oo ou aa', 'book|oo |1|2:oo uu oa uh', 'good|oo |1|2:oo uu aa oa']);
  mt(4, ['f.oo.d|f-uu-d|oo|食物:uu oo uh ou', 'm.oo.n|m-uu-n|oo|月亮:uu oa oo uh', 'h.oo.p|h-uu-p|oo|圓圈:uu oo oa uh', 'b.oo.t|b-uu-t|oo|靴子:uu oo uh oa', 'w.oo=oo.d|w-oo-d|oo |木頭:oo uu oa er', 'f.oo=oo.t|f-oo-t|oo |腳（一隻）:oo uu uh oa']);
  mp(4, ['m.oo.n|m-uu-n|oo|月亮:moon man mean main', 'f.oo.d|f-uu-d|oo|食物:food fad feed fade', 'h.oo.p|h-uu-p|oo|圓圈:hoop hip heap hop', 'b.oo.t|b-uu-t|oo|靴子:boot bat beat bit', 'w.oo=oo.d|w-oo-d|oo |木頭:wood weed wade wed', 'f.oo=oo.t|f-oo-t|oo |腳（一隻）:foot feet fat fit']);
  /* ══ 家族 5：ㄜ、ㄜㄨ、ㄜㄦ ══ */
  ls(5, ['u|bus:oa ir ee', 'u:ow ur a', 'oa:u ir i', 'o_e:u er a', 'ow :u ur e', 'er:u oa a', 'ir:u ow e', 'ur:o_e u i']);
  lt(5, ['u:uh yu er oa', 'oa:oa uh er aa', 'o_e:oa aa uh er', 'er:er uh oa eh', 'ir:er ih oa uh', 'ur:er uh yu oa']);
  tx(5, ['cup|u|1|1:uh oa er yu', 'bus|u|1|1:uh er yu oa', 'no|o |1|1:oa uh er aa', 'nose|o_e|1|1:oa uh aa er', 'boat|oa|1|2:oa er uh aa', 'snow|ow |2|2:oa uh er ou', 'bird|ir|1|2:er oa ih uh', 'turtle|ur|1|2:er uh oa yu', 'her|er|1|2:er eh uh oa']);
  mv(5, ['b.u.d|b-uh-d|u|花苞:oa ir ee', 'n.u.t|n-uh-t|u|堅果:o_e ur i', 'h.u.g|h-uh-g|u|擁抱:oa er i', 'c.oa!.t|k-oa-t|oa|外套:u ir a', 'b.o!=oa.n.e~|b-oa-n|o_e|骨頭:u er i', 'h.o!=oa.p.e~|h-oa-p|o_e|希望:ur u e', 'r.o!=oa.b.e~|r-oa-b|o_e|長袍:ir u e', 't.ur.n|t-er-n|ur|轉彎:u oa i', 'h.ur.t|h-er-t|ur|受傷:o_e u a', 'f.er.n|f-er-n|er|蕨類:oa u i', 'sh.ir.t|sh-er-t|ir|襯衫:u oa a']);
  mp(5, ['c.oa!.t|k-oa-t|oa|外套:coat cut kit cat', 'b.o!=oa.n.e~|b-oa-n|o_e|骨頭:bone bun burn bean', 't.ur.n|t-er-n|ur|轉彎:turn ton tone tan', 'h.ur.t|h-er-t|ur|受傷:hurt hut heat hit', 'f.er.n|f-er-n|er|蕨類:fern fun fan fin', 'r.o!=oa.b.e~|r-oa-b|o_e|長袍:robe rub rib rob', 'sh.ir.t|sh-er-t|ir|襯衫:shirt shut sheet shot']);
  /* ══ 家族 6：ㄛ、ㄛ一、ㄛㄦ ══ */
  ls(6, ['all|ball:oy or i', 'all:or oy ee', 'ong:oy or i', 'or:all oy ee', 'or|fork:ong oy i', 'oy:or all a_e', 'oy|toy:ong or i']);
  lt(6, ['all:ao oy or ae', 'ong:ao or oy uh', 'oy:oy ao or ee', 'or:or ao oy uh']);
  tx(6, ['tall|all|1|1:ao ae or oy', 'ball|all|1|1:ao oy ae or', 'strong|ong|3|1:ao or oy oa', 'boy|oy|1|2:oy ao or ee', 'toy|oy|1|2:oy or ao ii', 'short|or|2|2:or ao oy oa', 'fork|or|1|2:or oy ao oa']);
  mv(6, ['m.a=ao.ll|v8_mall|all|購物中心:oy or i', 'w.a=ao.ll|v8_wall|all|牆壁:or oy i', 'h.a=ao.ll|v8_hall|all|走廊:oy or ee', 's.o=ao.ng|v8_song|ong|歌:or oy i', 'l.o=ao.ng|v8_long|ong|長的:oy or a', 'j.oy|v8_joy|oy|喜悅:or all ee', 's.oy|v8_soy|oy|黃豆:all or a', 'c.or.n|k-or-n|or|玉米:all oy i', 'h.or.n|h-or-n|or|號角:oy ong i', 't.or.ch|v8_torch|or|火把:oy all ee', 'st.or.m|v8_storm|or|暴風雨:all oy i']);
  mp(6, ['s.o=ao.ng|v8_song|ong|歌:song sing sung sang', 'm.a=ao.ll|v8_mall|all|購物中心:mall mill mule meal', 'h.a=ao.ll|v8_hall|all|走廊:hall hill hole heel', 'w.a=ao.ll|v8_wall|all|牆壁:wall will well wool', 'j.oy|v8_joy|oy|喜悅:joy jaw jay jar', 's.oy|v8_soy|oy|黃豆:soy saw say see', 'c.or.n|k-or-n|or|玉米:corn cone coin keen', 'c.or.d|k-or-d|or|繩子:cord code card kid', 't.or.ch|v8_torch|or|火把:torch touch teach tech']);
  /* ══ 家族 7：ㄚ、ㄚㄦ、ㄞ ══ */
  ls(7, ['o|hot:ar i_e ee', 'o:i_e ar u', 'ar:o i_e ee', 'ar|park:i_e o u', 'i_e:o ar ee', 'i_e|kite:ar o u', 'y:o ar u']);
  lt(7, ['o:aa ar ii oa', 'ar:ar aa ii ae', 'i_e:ii aa ar ih']);
  tx(7, ['not|o|1|1:aa ar oa ii', 'hot|o|1|1:aa oa ii ar', 'box|o|1|1:aa ii ar oa', 'park|ar|1|2:ar aa ii ae', 'car|ar|1|2:ar ae aa ii', 'bike|i_e|1|1:ii ih aa ar', 'kite|i_e|1|1:ii aa ih ar', 'my|y|1|1:ii ee ar aa', 'tired|i_e|1|1:ii ih ar aa']);
  mv(7, ['l.o.ck|l-aa-k|o|鎖:ar i_e u', 'm.o.p|m-aa-p|o|拖把:i_e ar ee', 'r.o.d|r-aa-d|o|竿子:ar i_e u', 'p.o.t|p-aa-t|o|鍋子:i_e ar ee', 'f.ar.m|f-ar-m|ar|農場:o i_e ee', 'c.ar.t|k-ar-t|ar|手推車:i_e o u', 'h.ar.d|h-ar-d|ar|硬的:o i_e ee', 'b.ar.n|b-ar-n|ar|穀倉:i_e o u', 'r.i!=ii.d.e~|r-ii-d|i_e|騎:o ar ee', 't.i!=ii.m.e~|t-ii-m|i_e|時間:ar o u', 'h.i!=ii.d.e~|h-ii-d|i_e|躲藏:o ar ee']);
  mp(7, ['l.o.ck|l-aa-k|o|鎖:lock lack lick leak', 'c.ar.t|k-ar-t|ar|手推車:cart cut coat kit', 'h.ar.d|h-ar-d|ar|硬的:hard hid hide heed', 'r.i!=ii.d.e~|r-ii-d|i_e|騎:ride rod rid road', 'f.ar.m|f-ar-m|ar|農場:farm fame foam firm', 'b.ar.n|b-ar-n|ar|穀倉:barn burn bone bun', 'p.o.t|p-aa-t|o|鍋子:pot pat pit part', 'h.i!=ii.d.e~|h-ii-d|i_e|躲藏:hide hid hard heed']);
  /* ══ 家族 8：ㄚㄦ、ㄛㄦ、ㄜㄦ、ㄝㄦ、一ㄦ ══ */
  ls(8, ['ar:or ir air', 'ar|park:ur or ear', 'or:ar ur ear', 'or|fork:ir ar air', 'er:ar or oy', 'ir:ar or oy', 'ur:or ar oy', 'air:ar or oy', 'air|chair:or ar oa', 'ear:ar or oa']);
  lt(8, ['ar:ar or er air', 'or:or ar er ear', 'er:er ar or ee', 'ir:er ar or ii', 'ur:er or ar yu', 'air:air ar or ii', 'ear:ear ar or oa']);
  tx(8, ['park|ar|1|2:ar or er air', 'car|ar|1|2:ar er or ear', 'short|or|2|2:or ar er air', 'fork|or|1|2:or er ar ear', 'bird|ir|1|2:er ar or ii', 'turtle|ur|1|2:er or ar oa', 'her|er|1|2:er ar or ee', 'hair|air|1|3:air ar or ii', 'chair|air|2|3:air or ar oa', 'hear|ear|1|3:ear ar or oa']);
  mv(8, ['c.ar.d|k-ar-d|ar|卡片:or ir air', 'p.ar.t|p-ar-t|ar|部分:ur or ear', 'f.ar.m|f-ar-m|ar|農場:or ir ear', 'b.or.n|b-or-n|or|出生:ar ur air', 'f.or.m|f-or-m|or|表格:ir ar ear', 'st.or.m|v8_storm|or|暴風雨:ar ur air', 'b.ur.n|b-er-n|ur|燃燒:ar or oy', 'f.ir.m|f-er-m|ir|堅固的:or ar oy', 'p.air=air|x_pair|air|一雙:ar or oy', 'st.air=air|v8_stair|air|階梯:or ar oa', 'f.ear=ear|v8_fear|ear|害怕:ar or oa', 'n.ear=ear|v8_near|ear|靠近:or ar oy']);
  mp(8, ['f.or.m|f-or-m|or|表格:form farm firm foam', 'b.or.n|b-or-n|or|出生:born barn burn bone', 'c.ar.d|k-ar-d|ar|卡片:card cord curd code', 'b.ur.n|b-er-n|ur|燃燒:burn barn born bone', 'p.air=air|x_pair|air|一雙:pair par purr peer', 'st.air=air|v8_stair|air|階梯:stair star stir steer', 'f.ear=ear|v8_fear|ear|害怕:fear far fur four']);

  /* ══ 複習：看聲音 ➜ 哪一種寫法（sw）、哪一個字也有（ss）、哪一個唸得不一樣（dm）══ */
  function sw(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), k = h[0]; add(f, 'sw', mix({ q: '哪一種寫法，唸這個聲音？', tile: R[k][0], ot: 'L', o: [k.trim()].concat(p[1].trim().split(' ')) }, ex(k, h[1]))); }); }
  function ss(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), o = p[1].trim().split(' '), Z = W[o[0]]; add(f, 'ss', { q: '哪一個字，也有 ' + h[0] + ' 的母音聲音？', cmp: h[0], ot: 'W', o: o, say: Z[1], sp: Z[0], zh: Z[2], why: h[1] }); }); }
  function dm(f, L) { L.forEach(function (s) { var p = s.split(':'), h = p[0].split('|'), o = p[1].trim().split(' '), Z = W[o[0]]; add(f, 'dm', { q: '哪一個字的 ' + h[0] + '，唸得不一樣？', l: h[0], ot: 'W', o: o, say: Z[1], sp: Z[0], zh: Z[2], why: R[h[1]][1] }); }); }
  sw(9, ['ay:ow e i', 'a_e:ou i ee', 'ou:ai ee a', 'ow:ay i ea', 'ea:ai ou i', 'ee:i a_e ow', 'u_e:u ee ow', 'a|sad:ay e i', 'e|yes:ea a ou']);
  ss(9, ['cake|a_e、ai、ay 都唸 {ai}:rain cat he house', 'day|a_e、ai、ay 都唸 {ai}:name sad cow bee', 'sad|a 後面是子音 ➜ 唸 {ae}:cat cake fish cow', 'cow|ou 和 ow 都可以唸 {ou}:house cake cat he', 'he|ee、ea、e 都可以唸 {ee}:tea fish bed cake', 'she|ee、ea、e 都可以唸 {ee}:bee yes cute rain', 'fish|i 後面是子音 ➜ 唸 {ih}:thin he cute bed', 'yes|e 後面是子音 ➜ 唸 {eh}:bed he name fish', 'cup|u 後面是子音 ➜ 唸 {uh}:bus cute not cat', 'not|o 後面是子音 ➜ 唸 {aa}:hot cow cup bed']);
  dm(9, ['a|a_e:cake sad cat happy', 'a|a_e:name cat happy sad', 'e|e :he yes bed ten', 'e|e :she red yes bed']);
  sw(10, ['oa:u ir or', 'o_e:er oy u', 'ur:or oa oy', 'ir:oy u all', 'all:or oy u', 'ong:oy er u', 'u|bus:oa er or', 'or:er oy all', 'oy:or oa ir']);
  ss(10, ['room|oo 可以唸 {uu}:bedroom book no bus', 'book|oo 也可以唸 {oo}:good room boat cup', 'no|o、o_e、oa、ow 都可以唸 {oa}:boat bus her room', 'nose|o、o_e、oa、ow 都可以唸 {oa}:snow bird cup tall', 'bird|er、ir、ur 都唸 {er}:turtle cup snow short', 'her|er、ir、ur 都唸 {er}:bird no fork bus', 'tall|a 後面是 ll ➜ 唸 {ao}:ball boy fork cup', 'short|or 一起唸 {or}:fork tall bird boat', 'cup|u 後面是子音 ➜ 唸 {uh}:bus no her book', 'boy|oy 一起唸 {oy}:toy short ball no']);
  dm(10, ['oo|oo :book room bedroom bathroom', 'oo|oo :good bathroom room bedroom']);
  sw(11, ['i_e:ar o air', 'y:or ear o', 'ir:ar or air', 'er:or ar air', 'air:ar or o', 'ar:or o ur', 'or:ar air ir', 'ear:ar or o', 'o|hot:ar i_e or']);
  ss(11, ['car|ar 一起唸 {ar}:park her hot hair', 'not|o 後面是子音 ➜ 唸 {aa}:hot car my bird', 'bike|i_e 和 y 都可以唸 {ii}:my fish hot car', 'my|i_e 和 y 都可以唸 {ii}:kite happy box park', 'hair|air 一起唸 {air}:chair car her short', 'her|er、ir、ur 都唸 {er}:bird hair car fork', 'turtle|er、ir、ur 都唸 {er}:her park short chair', 'short|or 一起唸 {or}:fork car hair bird']);
  dm(11, ['i|i_e:bike fish thin pig', 'i|ir:bird fish pig thin', 'o|or:short not hot box', 'a|ar:car cat sad happy']);
  dm(12, ['a|all:tall cat sad happy', 'o|o :no not hot box', 'o|ow :snow not box hot', 'e|er:her bed yes ten', 'a|ai:rain sad happy cat', 'o|oa:boat hot not box', 'i|ir:bird fish thin pig', 'o|oy:toy box hot not']);
  var B = { all: A, W: W, R: R };
  if (typeof module !== 'undefined' && module.exports) module.exports = B; else root.VQ8 = B;
})(typeof window !== 'undefined' ? window : this);
