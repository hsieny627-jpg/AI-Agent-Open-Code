/* xmas/tdata.js — 🎄 聖誕卡片工坊：前測／後測（A、B 兩份平行卷）＋😊 學習動機問卷。題目只改這一個檔案。
 * 13 題 100 分：🎧 聽 4（各 7 分）、📖 讀 3（各 8）、💬 情境應用 2（各 8）、🌍 世界文化 2（各 8）、✍️ 寫 2（各 8；一格一格算：每一個字、大寫、最後的標點）。
 * 另外 🎤 說 1 題（錄音，不算進 100 分；老師在結果頁用 0～4 分的規準評分，不知道是前測還是後測 ＝ 盲評）。
 * 公平：單號 前測 A 卷、後測 B 卷；雙號 對調 ➜ 兩份卷就算難度差一點點，也會互相抵銷。每一題都有「我不知道」➜ 不用亂猜。
 * 前測做完不公布答案；後測做完才看「前 ➜ 後」和錯題。
 * 題目：t 種類、q 中文題目、au 唸出來的英文（只有聽力題）、o 選項（第一個 ＝ 正確答案，畫面會打亂）、w 正確答案的逐字中文、z 整句中文。
 * 選項：'p:h_snowman' ＝ 圖；'c:中文' ＝ 中文；'e:English' ＝ 英文；'f:jp' ＝ 國旗＋國名。 */
(function (root) {
  var N = function (s) { return s.split('/').map(function (x) { var a = x.split('='); return [a[0], a[1] || '']; }); };
  var T = {
    SEC: { l: ['🎧', '聽'], r: ['📖', '讀'], u: ['💬', '用'], c: ['🌍', '世界'], w: ['✍️', '寫'], s: ['🎤', '說'] },
    CARD: {
      A: { t: 'Dear Grandma,', b: ['Merry Christmas from Japan!', 'Thank you for cooking for me.', 'I love you!'], f: 'Love, Amy' },
      B: { t: 'Dear Dad,', b: ['Merry Christmas from Germany!', 'Thank you for playing with me.', 'I love you!'], f: 'Love, Leo' }
    },
    A: [
      { t: 'l', pt: 7, q: '聽英文，是哪一張圖？', au: 'snowman', o: ['p:h_snowman', 'p:d_flake', 'p:h_globe', 'p:d_ginger'], w: N('snowman=雪人'), z: '雪人' },
      { t: 'l', pt: 7, q: '聽英文，是哪一張圖？', au: 'candy cane', o: ['p:d_cane', 'p:h_candles', 'p:d_stock', 'p:h_wreath'], w: N('candy=糖果/cane=拐杖'), z: '拐杖糖' },
      { t: 'l', pt: 7, q: '聽英文，是什麼意思？', au: 'Thank you for helping me.', o: ['c:謝謝你幫助我。', 'c:謝謝你陪我玩。', 'c:謝謝你教我。', 'c:謝謝你煮飯給我吃。'], w: N('Thank=謝謝/you=你/for=/helping=幫助/me.=我'), z: '謝謝你幫助我。' },
      { t: 'l', pt: 7, q: '聽英文，是什麼意思？', au: 'You are my best friend!', o: ['c:你是我最好的朋友！', 'c:你讓我好開心！', 'c:我愛我的家人！', 'c:這個送給你！'], w: N('You=你/are=是/my=我的/best=最好的/friend!=朋友'), z: '你是我最好的朋友！' },
      { t: 'r', pt: 8, q: '這張卡片是寫給誰的？', o: ['e:Grandma', 'e:Amy', 'e:Mom', 'e:Santa'], w: N('Dear=親愛的/Grandma,=奶奶'), z: '親愛的奶奶：' },
      { t: 'r', pt: 8, q: '卡片是從哪一個國家寄來的？', o: ['e:Japan', 'e:Germany', 'e:Australia', 'e:Mexico'], w: N('Merry=快樂的/Christmas=聖誕節/from=從/Japan!=日本'), z: '從日本祝你聖誕快樂！' },
      { t: 'r', pt: 8, q: '寫卡片的人在謝什麼？', o: ['c:煮飯給他吃', 'c:陪他玩', 'c:教他', 'c:送他禮物'], w: N('Thank=謝謝/you=你/for=/cooking=煮飯/for=給/me.=我'), z: '謝謝你煮飯給我吃。' },
      { t: 'u', pt: 8, q: '好朋友今天很難過。你要說哪一句？', o: ['e:Big hugs!', 'e:Happy New Year!', 'e:Ho, ho, ho!', 'e:Joy to the world!'], w: N('Big=大大的/hugs!=擁抱'), z: '給你一個大大的擁抱！' },
      { t: 'u', pt: 8, q: '今天是 1 月 1 日。你要說哪一句？', o: ['e:Happy New Year!', 'e:Merry Christmas!', 'e:You are the best!', 'e:This is for you!'], w: N('Happy=快樂的/New=新的/Year!=年'), z: '新年快樂！' },
      { t: 'c', pt: 8, q: '哪一個國家的聖誕節是夏天？', o: ['f:au', 'f:fi', 'f:de', 'f:gb'], w: N('Australia=澳洲'), z: '澳洲在南半球，12 月是夏天。' },
      { t: 'c', pt: 8, q: '哪一個國家過聖誕節，會掛星星形狀的燈籠？', o: ['f:ph', 'f:jp', 'f:gb', 'f:au'], w: N('the=/Philippines=菲律賓'), z: '菲律賓的星星燈籠叫做 parol。' },
      { t: 'w', pt: 8, q: '看中文，寫英文：', z: '聖誕快樂！', an: 'Merry Christmas!', w: N('Merry=快樂的/Christmas!=聖誕節') },
      { t: 'w', pt: 8, q: '看中文，寫英文：', z: '我愛你！', an: 'I love you!', w: N('I=我/love=愛/you!=你') }
    ],
    B: [
      { t: 'l', pt: 7, q: '聽英文，是哪一張圖？', au: 'snow globe', o: ['p:h_globe', 'p:h_snowman', 'p:d_flake', 'p:h_earth'], w: N('snow=雪/globe=球'), z: '雪球' },
      { t: 'l', pt: 7, q: '聽英文，是哪一張圖？', au: 'Santa hat', o: ['p:d_hat', 'p:h_sleigh', 'p:d_stock', 'p:h_house'], w: N('Santa=聖誕老人/hat=帽子'), z: '聖誕帽' },
      { t: 'l', pt: 7, q: '聽英文，是什麼意思？', au: 'Thank you for teaching me.', o: ['c:謝謝你教我。', 'c:謝謝你幫助我。', 'c:謝謝你陪我玩。', 'c:謝謝你煮飯給我吃。'], w: N('Thank=謝謝/you=你/for=/teaching=教/me.=我'), z: '謝謝你教我。' },
      { t: 'l', pt: 7, q: '聽英文，是什麼意思？', au: 'You make me happy!', o: ['c:你讓我好開心！', 'c:你是我最好的朋友！', 'c:我愛我的家人！', 'c:這個送給你！'], w: N('You=你/make=讓/me=我/happy!=快樂的'), z: '你讓我好開心！' },
      { t: 'r', pt: 8, q: '這張卡片是寫給誰的？', o: ['e:Dad', 'e:Leo', 'e:Mom', 'e:Santa'], w: N('Dear=親愛的/Dad,=爸爸'), z: '親愛的爸爸：' },
      { t: 'r', pt: 8, q: '卡片是從哪一個國家寄來的？', o: ['e:Germany', 'e:Japan', 'e:Finland', 'e:Mexico'], w: N('Merry=快樂的/Christmas=聖誕節/from=從/Germany!=德國'), z: '從德國祝你聖誕快樂！' },
      { t: 'r', pt: 8, q: '寫卡片的人在謝什麼？', o: ['c:陪他玩', 'c:煮飯給他吃', 'c:教他', 'c:送他禮物'], w: N('Thank=謝謝/you=你/for=/playing=玩/with=和/me.=我'), z: '謝謝你陪我玩。' },
      { t: 'u', pt: 8, q: '你把禮物拿給同學。你要說哪一句？', o: ['e:This is for you!', 'e:Happy New Year!', 'e:Ho, ho, ho!', 'e:I love my family!'], w: N('This=這個/is=是/for=給/you!=你'), z: '這個送給你！' },
      { t: 'u', pt: 8, q: '同學幫了你一個大忙。你要說哪一句？', o: ['e:Thank you so much!', 'e:Merry Christmas!', 'e:Joy to the world!', 'e:Peace on Earth!'], w: N('Thank=謝謝/you=你/so=非常/much!=多'), z: '真的很謝謝你！' },
      { t: 'c', pt: 8, q: '哪一個國家過聖誕節，會打破星星形狀的彩球拿糖果？', o: ['f:mx', 'f:jp', 'f:fi', 'f:au'], w: N('Mexico=墨西哥'), z: '墨西哥的彩球叫做 piñata（皮納塔）。' },
      { t: 'c', pt: 8, q: '哪一個國家吃聖誕大餐時，會兩個人一起拉「聖誕拉炮」？', o: ['f:gb', 'f:ph', 'f:se', 'f:jp'], w: N('the=/UK=英國'), z: '英國的聖誕拉炮叫做 Christmas cracker。' },
      { t: 'w', pt: 8, q: '看中文，寫英文：', z: '新年快樂！', an: 'Happy New Year!', w: N('Happy=快樂的/New=新的/Year!=年') },
      { t: 'w', pt: 8, q: '看中文，寫英文：', z: '謝謝你！', an: 'Thank you!', w: N('Thank=謝謝/you!=你') }
    ],
    SAY: '用英文說聖誕祝福，送給你最想謝謝的人。會說幾句，就說幾句。',
    RUB: ['沒有說，或聽不出是英文', '說出 1 個英文單字或片語', '說出 1 句，大部分聽得懂', '說出 2 句以上，清楚', '說出 2 句以上，清楚、流暢，還說出「謝謝什麼」'],
    /* 問卷：4 非常同意、3 同意、2 不同意、1 非常不同意。前 6 題和 Review 2、我的夢想一字不差（可以比較）；rev ＝ 反向題（結果頁 5 − 分）；po ＝ 只有後測 */
    Q: [
      { k: 'int', t: '我喜歡上英文課。', d: '學習興趣' }, { k: 'eff', t: '我覺得我可以學好英文。', d: '學習信心' }, { k: 'sp', t: '我敢開口說英文句子。', d: '開口意願' }, { k: 'wr', t: '我會自己打出正確的英文句子（大寫、空格、句點）。', d: '書寫信心' }, { k: 'per', t: '遇到不會的英文，我會再試一次。', d: '堅持' }, { k: 'anx', t: '上英文課的時候，我常常覺得很緊張。', d: '英文焦慮', rev: 1 },
      { k: 'say', t: '我會用英文祝福別人。', d: '祝福表達' }, { k: 'thx', t: '我會把「謝謝」和「愛」說出來，讓對方知道。', d: '感恩表達（SEL）' }, { k: 'wor', t: '我想認識別的國家的人怎麼過節。', d: '國際視野' },
      { k: 'p1', t: '自己錄聲音，讓我更敢開口說英文。', d: '錄音', po: 1 }, { k: 'p2', t: '做自己的卡片，讓我更想學英文。', d: '創作', po: 1 }, { k: 'p3', t: '有真的人收到我的卡片，讓我更用心。', d: '真實的對象', po: 1 }, { k: 'p4', t: '收到或送出愛心和好話，讓我覺得溫暖。', d: '互相鼓勵', po: 1 }
    ],
    LIKE: [['3d', '🎄 布置 3D 卡片'], ['rec', '🎤 錄自己的聲音'], ['pen', '✍️ 光之筆'], ['world', '🌍 世界聖誕護照'], ['learn', '🎬 學祝福動畫'], ['mus', '🎵 選配樂'], ['cp', '🎟 承諾券'], ['wall', '🖼 作品牆互相鼓勵']],
    form: function (n, ph) { return (+n % 2 === 1) === (ph === 'pre') ? 'A' : 'B'; },
    /* 寫：每一個字 1 格、第一個字母大寫 1 格、最後的標點 1 格（! 和 . 都可以）*/
    cells: function (an, tx) {
      var c = function (s) { return String(s || '').replace(/[‘’]/g, "'").replace(/[！]/g, '!').replace(/[。．]/g, '.').replace(/\s+/g, ' ').trim(); }, a = c(an).replace(/[.!?]+$/, '').toLowerCase().split(' '), t = c(tx), b = t.replace(/[.!?]+/g, ' ').trim().toLowerCase().split(/\s+/).filter(Boolean), i, j, m = [];
      for (i = 0; i <= a.length; i++) { m[i] = []; for (j = 0; j <= b.length; j++) m[i][j] = !i || !j ? 0 : a[i - 1] === b[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]); }
      var ok = m[a.length][b.length], ex = Math.max(0, b.length - a.length), cap = ok > 0 && /^[A-Z]/.test(t) ? 1 : 0, dot = ok > 0 && /[.!]$/.test(t) ? 1 : 0;
      return { got: Math.max(0, ok - ex) + cap + dot, all: a.length + 2, cap: cap, dot: dot, ok: ok, n: a.length };
    }
  };
  T.AU = T.A.concat(T.B).filter(function (x) { return x.au; }).map(function (x) { return x.au; }).concat(T.A.concat(T.B).map(function (x) { return x.w.map(function (q) { return q[0]; }).join(' '); }));
  if (typeof module !== 'undefined' && module.exports) module.exports = T; else root.XT = T;
})(typeof window !== 'undefined' ? window : this);
