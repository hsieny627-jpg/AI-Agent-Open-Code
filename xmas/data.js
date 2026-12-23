/* xmas/data.js — 🎄 聖誕卡網頁的全部內容（2026-12-23 第一百四十六次）。改文字、加句子、加底圖只改這一支，再跑 node xmas/_build.js
 * w ＝ 一個英文字一欄 [英文, 正下方的中文]；中文空白 ＝ 這個字不翻。片語（Keep it up）整個一欄。 */
(function (root) {
  var X = {};
  /* ── 祝福句 24 句（老師 12/23：最簡短、最基本、最道地，適合低、中年級）：a ＝ ⭐ 最常用 10 句、b ＝ ❤ 感謝和關心 8 句（SEL）、c ＝ 🌍 給全世界 6 句（國際教育）──
     when ＝ 什麼時候說；sc ＝ 秒懂動畫的 3D 場景（底圖、主角、特效） */
  X.S = [
    { id: 1, g: 'a', w: [['Merry', '快樂的'], ['Christmas!', '聖誕節']], zh: '聖誕快樂！', when: '聖誕節，對每一個人說', sc: { bg: 'btree', h: 'tree', fx: ['snow', 'gold'] } },
    { id: 2, g: 'a', w: [['Happy', '快樂的'], ['Holidays!', '節日']], zh: '佳節愉快！', when: '聖誕節和新年，都可以說', sc: { bg: 'royal', h: 'wreath', fx: ['flake'] } },
    { id: 3, g: 'a', w: [['Happy', '快樂的'], ['New', '新的'], ['Year!', '年']], zh: '新年快樂！', when: '新的一年要開始了', sc: { bg: 'taipei', h: 'year', fx: ['fire'] } },
    { id: 4, g: 'a', w: [['Merry', '快樂的'], ['Christmas', '聖誕節'], ['to', '給'], ['you!', '你']], zh: '祝你聖誕快樂！', when: '看著一個人，祝福他', sc: { bg: 'red', h: 'gift', fx: ['gold'] } },
    { id: 5, g: 'a', w: [['Merry', '快樂的'], ['Christmas,', '聖誕節'], ['everyone!', '每一個人']], zh: '大家聖誕快樂！', when: '對全班、全家人一起說', sc: { bg: 'nyc', h: 'tree', fx: ['conf', 'snow'] } },
    { id: 6, g: 'a', w: [['Have', '有'], ['a', '一個'], ['merry', '快樂的'], ['Christmas!', '聖誕節']], zh: '祝你有一個快樂的聖誕節！', when: '說再見的時候', sc: { bg: 'gold', h: 'globe', fx: ['snow'] } },
    { id: 7, g: 'a', w: [['Have', '有'], ['a', '一個'], ['great', '很棒的'], ['Christmas!', '聖誕節']], zh: '祝你有一個很棒的聖誕節！', when: '說再見的時候', sc: { bg: 'glow', h: 'bells', fx: ['gold'] } },
    { id: 8, g: 'a', w: [['Merry', '快樂的'], ['Christmas', '聖誕節'], ['and', '和'], ['a', '一個'], ['Happy', '快樂的'], ['New', '新的'], ['Year!', '年']], zh: '聖誕快樂，新年快樂！', when: '一次祝福兩個節日', sc: { bg: 'tallinn', h: 'tree', fx: ['fire', 'snow'] } },
    { id: 9, g: 'a', w: [['We', '我們'], ['wish', '祝福'], ['you', '你'], ['a', '一個'], ['merry', '快樂的'], ['Christmas!', '聖誕節']], zh: '我們祝你聖誕快樂！', when: '很多人一起祝福（也是一首歌）', sc: { bg: 'milky', h: 'sleigh', fx: ['snow', 'shoot'] } },
    { id: 10, g: 'a', w: [['Ho,', '呵'], ['ho,', '呵'], ['ho!', '呵'], ['Merry', '快樂的'], ['Christmas!', '聖誕節']], zh: '呵呵呵！聖誕快樂！', when: '學聖誕老人說話', sc: { bg: 'home', h: 'sleigh', fx: ['snow', 'gold'] } },
    { id: 11, g: 'b', w: [['I', '我'], ['love', '愛'], ['you!', '你']], zh: '我愛你！', when: '對家人、最愛的人說', sc: { bg: 'pink', h: 'heart', fx: ['heart'] } },
    { id: 12, g: 'b', w: [['I', '我'], ['love', '愛'], ['my', '我的'], ['family!', '家人']], zh: '我愛我的家人！', when: '寫給全家人', sc: { bg: 'dinner', h: 'heart', fx: ['heart', 'gold'] } },
    { id: 13, g: 'b', w: [['Thank', '謝謝'], ['you', '你'], ['so', '非常'], ['much!', '多']], zh: '非常謝謝你！', when: '有人幫助你、對你好', sc: { bg: 'candle', h: 'candles', fx: ['heart'] } },
    { id: 14, g: 'b', w: [['You', '你'], ['are', '是'], ['the', ''], ['best!', '最棒的']], zh: '你最棒！', when: '稱讚一個人', sc: { bg: 'milky', h: 'star', fx: ['shoot'] } },
    { id: 15, g: 'b', w: [['You', '你'], ['are', '是'], ['my', '我的'], ['best', '最好的'], ['friend!', '朋友']], zh: '你是我最好的朋友！', when: '寫給好朋友', sc: { bg: 'dawn', h: 'balls', fx: ['heart', 'snow'] } },
    { id: 16, g: 'b', w: [['You', '你'], ['make', '讓'], ['me', '我'], ['happy!', '快樂的']], zh: '你讓我很快樂！', when: '寫給讓你開心的人', sc: { bg: 'pink', h: 'snowman', fx: ['snow'] } },
    { id: 17, g: 'b', w: [['Big', '大大的'], ['hugs!', '擁抱']], zh: '給你大大的擁抱！', when: '有人難過，或很想念他', sc: { bg: 'fire', h: 'heart', fx: ['heart'] } },
    { id: 18, g: 'b', w: [['This', '這個'], ['is', '是'], ['for', '給'], ['you!', '你']], zh: '這是給你的！', when: '送禮物、送卡片的時候', sc: { bg: 'bokeh', h: 'gift', fx: ['gold'] } },
    { id: 19, g: 'c', w: [['Peace', '和平'], ['on', '在'], ['Earth!', '地球']], zh: '願世界和平！', when: '希望全世界都沒有戰爭', sc: { bg: 'milky', h: 'earth', fx: ['gold'] } },
    { id: 20, g: 'c', w: [['Joy', '喜悅'], ['to', '給'], ['the', ''], ['world!', '世界']], zh: '把喜悅帶給全世界！', when: '卡片上常見，也是一首歌', sc: { bg: 'bay', h: 'earth', fx: ['fire'] } },
    { id: 21, g: 'c', w: [['Peace', '和平'], ['and', '和'], ['love!', '愛']], zh: '和平和愛！', when: '祝福所有的人', sc: { bg: 'dawn', h: 'dove', fx: ['heart'] } },
    { id: 22, g: 'c', w: [['Merry', '快樂的'], ['Christmas', '聖誕節'], ['from', '從'], ['Taiwan!', '台灣']], zh: '從台灣祝你聖誕快樂！', when: '寄給外國的朋友', sc: { bg: 'taipei', h: 'sleigh', fx: ['lantern'] } },
    { id: 23, g: 'c', w: [['Share', '分享'], ['the', ''], ['love!', '愛']], zh: '把愛分享出去！', when: '邀請大家一起幫助別人', sc: { bg: 'market', h: 'drone', fx: ['lantern'] } },
    { id: 24, g: 'c', w: [['Be', '當'], ['kind!', '善良的']], zh: '對別人好！', when: '提醒大家：善良是最棒的禮物', sc: { bg: 'ice', h: 'dove', fx: ['gold', 'heart'] } },
    /* 🚀 進階 12 句（老師 12/23：聖誕節 進階 短句 給 高成就 學生）*/
    { id: 25, g: 'd', w: [['Wishing', '祝福'], ['you', '你'], ['joy', '喜悅'], ['and', '和'], ['peace', '平安'], ['this', '這個'], ['Christmas!', '聖誕節']], zh: '祝你這個聖誕節充滿喜悅和平安！', when: '寫在卡片裡，祝福長輩、老師', sc: { bg: 'royal', h: 'star', fx: ['gold', 'snow'] } },
    { id: 26, g: 'd', w: [['May', '願'], ['all', '所有的'], ['your', '你的'], ['Christmas', '聖誕節'], ['wishes', '願望'], ['come true!', '實現']], zh: '願你的聖誕願望都實現！', when: '希望他的願望成真', sc: { bg: 'milky', h: 'star', fx: ['shoot', 'gold'] } },
    { id: 27, g: 'd', w: [['Warm', '溫暖的'], ['wishes', '祝福'], ['to', '給'], ['you', '你'], ['and', '和'], ['your', '你的'], ['family!', '家人']], zh: '溫暖的祝福，送給你和你的家人！', when: '祝福他和他的全家', sc: { bg: 'home', h: 'house', fx: ['snow'] } },
    { id: 28, g: 'd', w: [['Thank', '謝謝'], ['you', '你'], ['for', ''], ['always', '一直'], ['being there for', '陪著'], ['me!', '我']], zh: '謝謝你一直陪在我身邊！', when: '寫給一直陪你、幫你的人', sc: { bg: 'fire', h: 'candles', fx: ['heart'] } },
    { id: 29, g: 'd', w: [['You', '你'], ['make', '讓'], ['my', '我的'], ['Christmas', '聖誕節'], ['special!', '特別的']], zh: '你讓我的聖誕節好特別！', when: '寫給最重要的人', sc: { bg: 'pink', h: 'gift', fx: ['heart', 'gold'] } },
    { id: 30, g: 'd', w: [['Have', '有'], ['a', '一個'], ['wonderful', '美好的'], ['Christmas', '聖誕節'], ['with', '和'], ['your', '你的'], ['family!', '家人']], zh: '祝你和家人有一個美好的聖誕節！', when: '放假前，跟老師、朋友說', sc: { bg: 'dinner', h: 'globe', fx: ['snow'] } },
    { id: 31, g: 'd', w: [['Sending', '寄給'], ['you', '你'], ['lots of', '很多'], ['love', '愛'], ['this', '這個'], ['Christmas!', '聖誕節']], zh: '這個聖誕節，寄給你滿滿的愛！', when: '寄給住得很遠、很想念的人', sc: { bg: 'dawn', h: 'heart', fx: ['heart', 'ribbon'] } },
    { id: 32, g: 'd', w: [['Christmas', '聖誕節'], ['is', '是'], ['better', '更棒的'], ['with', '有'], ['you!', '你']], zh: '有你，聖誕節更棒！', when: '寫給好朋友、家人', sc: { bg: 'btree', h: 'snowman', fx: ['snow', 'heart'] } },
    { id: 33, g: 'd', w: [['Kindness', '善良'], ['is', '是'], ['the', ''], ['best', '最好的'], ['gift!', '禮物']], zh: '善良是最好的禮物！', when: '提醒大家：對人好，比什麼禮物都珍貴', sc: { bg: 'ice', h: 'dove', fx: ['gold'] } },
    { id: 34, g: 'd', w: [['I', '我'], ['am', '是'], ['so', '好'], ['lucky', '幸運的'], ['to', ''], ['have', '擁有'], ['you!', '你']], zh: '有你，我好幸運！', when: '謝謝家人、好朋友', sc: { bg: 'aurora', h: 'balls', fx: ['firefly', 'snow'] } },
    { id: 35, g: 'd', w: [['May', '願'], ['your', '你的'], ['Christmas', '聖誕節'], ['be', ''], ['merry', '快樂的'], ['and', '和'], ['bright!', '明亮的']], zh: '願你的聖誕節快樂又閃亮！', when: '卡片上的祝福', sc: { bg: 'nyc', h: 'tree', fx: ['gold', 'snow'] } },
    { id: 36, g: 'd', w: [['Sending', '寄出'], ['love', '愛'], ['from', '從'], ['Taiwan', '台灣'], ['to', '給'], ['the', ''], ['world!', '世界']], zh: '從台灣把愛寄給全世界！', when: '寄給外國的朋友', sc: { bg: 'taipei', h: 'earth', fx: ['lantern'] } }
  ];
  X.G = { a: ['⭐', '最常用 10 句'], b: ['❤', '感謝和關心 8 句'], c: ['🌍', '給全世界 6 句'], d: ['🚀', '進階 12 句'] };
  /* ── ❤ 心裡的話（SEL）：他為我做了什麼？（最短的句子）── */
  X.TY = [
    ['help', [['You', '你'], ['help', '幫助'], ['me.', '我']], '你幫助我。', '🤝'], ['cook', [['You', '你'], ['cook', '煮飯'], ['for', '給'], ['me.', '我']], '你煮飯給我吃。', '🍲'], ['play', [['You', '你'], ['play', '玩'], ['with', '和'], ['me.', '我']], '你陪我玩。', '⚽'],
    ['teach', [['You', '你'], ['teach', '教'], ['me.', '我']], '你教我。', '📖'], ['listen', [['You', '你'], ['listen', '聽'], ['to', ''], ['me.', '我']], '你聽我說話。', '👂'], ['love', [['You', '你'], ['love', '愛'], ['me.', '我']], '你愛我。', '💗'],
    ['read', [['You', '你'], ['read', '讀書'], ['to', '給'], ['me.', '我']], '你讀書給我聽。', '📚'], ['laugh', [['You', '你'], ['make', '讓'], ['me', '我'], ['laugh.', '大笑']], '你讓我大笑。', '😄'], ['kind', [['You', '你'], ['are', '是'], ['kind', '好心的'], ['to', '對'], ['me.', '我']], '你對我很好。', '🌷'],
    ['work', [['You', '你'], ['work', '工作'], ['hard.', '努力']], '你工作很努力。', '💼'], ['share', [['You', '你'], ['share', '分享'], ['with', '和'], ['me.', '我']], '你和我分享。', '🍪'], ['care', [['You', '你'], ['care', '關心'], ['about', ''], ['me.', '我']], '你關心我。', '🩹']
  ];
  /* 🚀 進階 的 心裡的話（跟 上面 同 一個 代號）*/
  X.TY2 = {
    help: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['helping', '幫助'], ['me.', '我']], '謝謝你幫助我。'],
    cook: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['cooking', '煮飯'], ['for', '給'], ['me.', '我']], '謝謝你煮飯給我吃。'],
    play: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['playing', '玩'], ['with', '和'], ['me.', '我']], '謝謝你陪我玩。'],
    teach: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['teaching', '教'], ['me.', '我']], '謝謝你教我。'],
    listen: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['listening', '聽'], ['to', ''], ['me.', '我']], '謝謝你聽我說話。'],
    love: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['loving', '愛'], ['me.', '我']], '謝謝你愛我。'],
    read: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['reading', '讀書'], ['to', '給'], ['me.', '我']], '謝謝你讀書給我聽。'],
    laugh: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['making', '讓'], ['me', '我'], ['laugh.', '大笑']], '謝謝你讓我大笑。'],
    kind: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['being', ''], ['kind', '好心的'], ['to', '對'], ['me.', '我']], '謝謝你對我這麼好。'],
    work: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['working', '工作'], ['so', '這麼'], ['hard.', '努力']], '謝謝你這麼努力工作。'],
    share: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['sharing', '分享'], ['with', '和'], ['me.', '我']], '謝謝你和我分享。'],
    care: [[['Thank', '謝謝'], ['you', '你'], ['for', ''], ['caring', '關心'], ['about', ''], ['me.', '我']], '謝謝你關心我。']
  };
  /* ── 🎟 愛的承諾券：回到真實生活真的做到（Good for one big hug. ＝ 這張券可以換一個大大的擁抱）── */
  X.CP = [['hug', [['one', '一個'], ['big', '大大的'], ['hug.', '擁抱']], '這張券可以換：一個大大的擁抱', '🤗'], ['help', [['one', '一次'], ['helping hand.', '幫忙']], '這張券可以換：我幫你做一件事', '🧹'], ['song', [['one', '一首'], ['happy', '快樂的'], ['song.', '歌']], '這張券可以換：我唱一首快樂的歌', '🎤'], ['game', [['one', '一個'], ['fun', '好玩的'], ['game.', '遊戲']], '這張券可以換：一起玩一個遊戲', '🎲'],
    ['walk', [['one', '一次'], ['nice', '美好的'], ['walk.', '散步']], '這張券可以換：一起去散步', '🚶'], ['room', [['one', '一個'], ['clean', '乾淨的'], ['room.', '房間']], '這張券可以換：我把房間整理乾淨', '🛏️'], ['story', [['one', '一個'], ['good', '好的'], ['story.', '故事']], '這張券可以換：我說一個好故事', '📖'], ['smile', [['one', '一個'], ['big', '大大的'], ['smile.', '笑容']], '這張券可以換：一個大大的笑容', '😊']];
  X.CPH = [['Good for', '可以換']];
  /* ── 卡片底圖 28 種（真實照片，Pexels License 免費使用；n ＝ Pexels 照片號碼）── dk 1 ＝ 深色照片 ── */
  X.BG = [
    ['btree', 383646, '夢幻光點樹', 1, '#FF9BC8'], ['bokeh', 19969548, '金色燈光', 1, '#FFC46B'], ['glow', 35196840, '星光閃閃', 1, '#FFE27A'], ['glit', 751374, '香檳金粉', 0, '#B8860B'],
    ['royal', 5725833, '皇家藍金雪花', 1, '#FFD76B'], ['red', 10168318, '經典聖誕紅', 1, '#FFFFFF'], ['white', 639110, '白木與松果', 0, '#8A5A2B'], ['grey', 5802142, '雪白禮物', 0, '#3E5A4A'],
    ['aurora', 1674624, '極光小屋（挪威）', 1, '#7CFFD0'], ['cabin', 91216, '藍色極光木屋', 1, '#7FD6FF'], ['ice', 624015, '極光冰隧道', 1, '#A7C4FF'], ['bay', 10903696, '極光海灣', 1, '#7CFFD0'],
    ['home', 15688616, '亮著燈的家（挪威）', 1, '#FFE08A'], ['pink', 7161460, '粉紅雪原', 0, '#B23A78'], ['gold', 9291059, '金色雪地', 1, '#FFD98A'], ['wood', 801787, '冰雪森林', 0, '#1E5FA8'],
    ['dawn', 1887624, '紅色晨光', 1, '#FFB36B'], ['milky', 13328047, '銀河雪山', 1, '#CFE0FF'], ['crystal', 774664, '藍色冰晶', 1, '#BFE6FF'], ['flake', 813872, '黑夜雪花', 1, '#BFE6FF'],
    ['fire', 30756857, '溫暖壁爐', 1, '#FFD27A'], ['candle', 8633325, '燭光', 1, '#FFD9A0'], ['dinner', 5779183, '團圓大餐', 1, '#FFE9C7'], ['wool', 29818810, '毛線與肉桂', 0, '#7A4A20'],
    ['market', 6544328, '聖誕市集小屋', 1, '#FFD27A'], ['tallinn', 29845108, '聖誕市集（愛沙尼亞）', 1, '#FFD27A'], ['nyc', 40069153, '紐約大聖誕樹（美國）', 1, '#FFE08A'], ['taipei', 15354978, '台北 101（台灣）', 1, '#FFC46B']
  ];
  /* ── 卡片格式 10 種 ── */
  X.FM = [['full', '滿版夜空', '🌌'], ['gold', '金色花邊', '👑'], ['arch', '雪國拱窗', '🪟'], ['pola', '拍立得', '📷'], ['post', '國際明信片', '💌'], ['letter', '手寫信紙', '📜'], ['movie', '電影海報', '🎬'], ['holo', '未來光幕', '💠'], ['frost', '冰霜水晶', '❄️'], ['globe', '圓形水晶球', '🔮']];
  /* ── 3D 主角 18 種（一張卡選一個）── */
  X.H = [['tree', '聖誕樹', '🎄', [['Christmas', '聖誕節'], ['tree', '樹']]],
    ['globe', '雪球', '🔮', [['snow', '雪'], ['globe', '球']]],
    ['gift', '聖誕禮物', '🎁', [['Christmas', '聖誕節'], ['gift', '禮物']]],
    ['star', '金色的星星', '⭐', [['golden', '金色的'], ['star', '星星']]],
    ['bells', '聖誕鈴鐺', '🔔', [['Christmas', '聖誕節'], ['bells', '鈴鐺']]],
    ['sleigh', '聖誕老人的雪橇', '🦌', [['Santa’s', '聖誕老人的'], ['sleigh', '雪橇']]],
    ['snowman', '雪人', '⛄', [['snowman', '雪人']]],
    ['house', '薑餅屋', '🏠', [['gingerbread', '薑餅'], ['house', '房子']]],
    ['candles', '聖誕蠟燭', '🕯️', [['Christmas', '聖誕節'], ['candles', '蠟燭']]],
    ['wreath', '聖誕花圈', '🌿', [['Christmas', '聖誕節'], ['wreath', '花圈']]],
    ['balls', '聖誕吊飾', '🔴', [['Christmas', '聖誕節'], ['ornaments', '吊飾']]],
    ['heart', '發光的愛心', '❤️', [['glowing', '發光的'], ['heart', '愛心']]],
    ['earth', '地球', '🌍', [['planet', '行星'], ['Earth', '地球']]],
    ['dove', '白色的鴿子（和平）', '🕊️', [['white', '白色的'], ['dove', '鴿子']]],
    ['drone', '無人機燈光秀', '🛸', [['drone', '無人機'], ['light', '燈光'], ['show', '表演']]],
    ['holo', '全像投影樹', '💠', [['hologram', '全像投影'], ['tree', '樹']]],
    ['crystal', '雪花', '❄️', [['giant', '巨大的'], ['snowflake', '雪花']]],
    ['year', '新年', '🎆', [['New', '新的'], ['Year', '年']]]];
  /* ── 3D 裝飾 20 種（最多放 6 個，手指拖著擺）── */
  X.D = [['cane', '拐杖糖', '🍭', [['candy', '糖果'], ['cane', '拐杖']]],
    ['ballr', '紅色的吊飾', '🔴', [['red', '紅色的'], ['ornament', '吊飾']]],
    ['ballg', '金色的吊飾', '🟡', [['gold', '金色的'], ['ornament', '吊飾']]],
    ['ballb', '藍色的吊飾', '🔵', [['blue', '藍色的'], ['ornament', '吊飾']]],
    ['star', '小星星', '⭐', [['little', '小的'], ['star', '星星']]],
    ['flake', '雪花', '❄️', [['snowflake', '雪花']]],
    ['gift1', '紅色的禮物', '🎁', [['red', '紅色的'], ['gift', '禮物']]],
    ['gift2', '綠色的禮物', '🎁', [['green', '綠色的'], ['gift', '禮物']]],
    ['bell', '鈴鐺', '🔔', [['golden', '金色的'], ['bell', '鈴鐺']]],
    ['holly', '冬青', '🌿', [['holly', '冬青']]],
    ['bow', '紅色的緞帶', '🎀', [['red', '紅色的'], ['ribbon', '緞帶']]],
    ['ginger', '薑餅人', '🍪', [['gingerbread', '薑餅'], ['man', '人']]],
    ['pine', '松樹', '🌲', [['pine', '松'], ['tree', '樹']]],
    ['heart', '紅色的愛心', '❤️', [['red', '紅色的'], ['heart', '愛心']]],
    ['lamp', '燈籠', '🏮', [['lantern', '燈籠']]],
    ['stock', '聖誕襪', '🧦', [['Christmas', '聖誕節'], ['stocking', '長襪']]],
    ['hat', '聖誕帽', '🎅', [['Santa', '聖誕老人'], ['hat', '帽子']]],
    ['gem', '魔法水晶', '💎', [['magic', '魔法'], ['crystal', '水晶']]],
    ['bulbs', '聖誕燈', '💡', [['Christmas', '聖誕節'], ['lights', '燈']]],
    ['cone', '松果', '🌰', [['pine', '松'], ['cone', '毬果']]]];
  /* ── 3D 特效 14 種（最多 3 種）── */
  X.FX = [['snow', '下雪', '🌨️', [['falling', '落下的'], ['snow', '雪']]],
    ['flake', '很多雪花', '❄️', [['snowflakes', '雪花']]],
    ['gold', '金色的亮光', '✨', [['golden', '金色的'], ['sparkles', '亮光']]],
    ['heart', '飄浮的愛心', '💗', [['floating', '飄浮的'], ['hearts', '愛心']]],
    ['fire', '煙火', '🎆', [['fireworks', '煙火']]],
    ['shoot', '流星', '🌠', [['shooting', '快速飛過的'], ['stars', '星星']]],
    ['aurora', '北極光', '🌌', [['northern', '北方的'], ['lights', '光']]],
    ['lantern', '天燈（台灣）', '🏮', [['sky', '天空'], ['lanterns', '燈籠']]],
    ['ribbon', '光的緞帶', '🎗️', [['ribbons', '緞帶'], ['of', '的'], ['light', '光']]],
    ['vortex', '魔法漩渦', '🌀', [['magic', '魔法'], ['swirl', '漩渦']]],
    ['holo', '光環', '💠', [['rings', '環'], ['of', '的'], ['light', '光']]],
    ['firefly', '螢火蟲', '🌟', [['fireflies', '螢火蟲']]],
    ['warp', '光速', '🚀', [['light', '光'], ['speed', '速度']]],
    ['conf', '彩色紙片', '🎉', [['confetti', '彩色紙片']]]];
  /* ── 配樂 14 首（公版傳統曲，這個網站自己編曲；tools/xmas_music.py）── */
  X.MU = [['silent', 'Silent Night', '平安夜', '🎵 音樂盒', '安靜、溫柔'], ['jingle', 'Jingle Bells', '聖誕鈴聲', '🛷 雪橇鈴', '開心、熱鬧'], ['wewish', 'We Wish You a Merry Christmas', '我們祝你聖誕快樂', '🎻 管弦樂', '祝福、歡樂'], ['deck', 'Deck the Halls', '裝飾大廳', '🎧 電音舞曲', '顛覆傳統'], ['tree', 'O Christmas Tree', '聖誕樹', '☕ Lo-fi', '放鬆、悠閒'],
    ['joy', 'Joy to the World', '普世歡騰', '🎺 銅管', '光榮、響亮'], ['noel', 'The First Noel', '第一個聖誕節', '🎼 豎琴長笛', '悠揚、夢幻'], ['faith', 'O Come, All Ye Faithful', '齊來崇拜', '🎶 合唱', '莊嚴、溫暖'], ['hark', 'Hark! The Herald Angels Sing', '聽！天使高聲唱', '🎻 管弦樂', '明亮、感動'], ['angels', 'Angels We Have Heard on High', '天使歌唱在高天', '🌌 太空合成器', '未來感'],
    ['nick', 'Jolly Old Saint Nicholas', '快樂的聖誕老人', '🎷 爵士', '俏皮'], ['carol', 'Carol of the Bells', '鐘聲頌', '🎬 史詩電影', '震撼'], ['canon', 'Canon in D', '卡農', '🎼 豎琴長笛', '平靜、優雅'], ['auld', 'Auld Lang Syne', '驪歌（友誼萬歲）', '🎹 鋼琴', '懷念、感謝']];
  /* ── 字型 6 種 ── */
  X.FT = [['andika', 'Andika', '清楚'], ['vibes', 'Great Vibes', '優雅'], ['cinzel', 'Cinzel Decorative', '華麗'], ['moc', 'Mountains of Christmas', '聖誕'], ['paci', 'Pacifico', '圓潤'], ['kaus', 'Kaushan Script', '帥氣']];
  X.CO = ['#FFFFFF', '#FFE08A', '#FFB3C7', '#A8F0FF', '#B8FFC9', '#FFD0A0', '#D43A3A', '#1E6B3C'];
  /* ── 送給誰（預設；自己打的只留在這台平板和連結裡，不放上作品牆）── */
  X.TO = [['Mom', '媽媽', 1, '👩'], ['Dad', '爸爸', 1, '👨'], ['Mom and Dad', '媽媽和爸爸', 1, '👨‍👩‍👧'], ['Grandma', '奶奶／外婆', 1, '👵'], ['Grandpa', '爺爺／外公', 1, '👴'], ['Family', '家人', 1, '🏠'], ['Sister', '姊姊／妹妹', 1, '👧'], ['Brother', '哥哥／弟弟', 1, '👦'], ['Teacher', '老師', 0, '🍎'], ['Friend', '朋友', 0, '🤝'], ['Classmates', '同學們', 0, '🏫'], ['Everyone', '大家', 0, '🌍']];   /* 第三個 1 ＝ 家人 ➜ 署名用 Love, ／ 0 ➜ From */
  /* 署名：作品牆只放這些暱稱（不放姓名、班級、號碼）*/
  X.FR = ['Snow Star', 'Little Elf', 'Happy Deer', 'Silver Bell', 'Lucky Bear', 'Magic Owl', 'Kind Fox', 'Brave Lion', 'Sunny Bee', 'Cool Penguin', 'Dream Rabbit', 'Golden Moon', 'Sweet Panda', 'Blue Whale', 'Warm Heart', 'Shiny Diamond', 'Smart Dolphin', 'Super Cat', 'Gentle Bird', 'Winter Wind'];
  /* ── 給同學的暖心短句 16 句（最短、最常用）── */
  X.PH = [[['So', '好'], ['beautiful!', '漂亮的']], [['I', '我'], ['love', '超愛'], ['it!', '它']], [['Good job!', '做得好']], [['Great job!', '做得很棒']], [['So', '好'], ['cool!', '酷的']], [['So', '好'], ['cute!', '可愛的']], [['So', '好'], ['creative!', '有創意的']], [['I', '我'], ['like', '喜歡'], ['your', '你的'], ['card!', '卡片']],
    [['Nice', '好看的'], ['colors!', '顏色']], [['I', '我'], ['like', '喜歡'], ['the', '這個'], ['music!', '音樂']], [['Well done!', '做得好']], [['You', '你'], ['are', '是'], ['a', '一顆'], ['star!', '星星']], [['Keep it up!', '繼續保持']], [['It', '它'], ['makes', '讓'], ['me', '我'], ['happy!', '快樂的']], [['Thank', '謝謝'], ['you', '你'], ['for', ''], ['sharing!', '分享']], [['Merry', '快樂的'], ['Christmas', '聖誕節'], ['to', '給'], ['you,', '你'], ['too!', '也']]];
  X.PHZ = ['好漂亮！', '我超愛的！', '做得好！', '做得太棒了！', '好酷！', '好可愛！', '好有創意！', '我喜歡你的卡片！', '顏色好好看！', '我喜歡這個音樂！', '做得好！', '你好棒！', '繼續保持，加油！', '它讓我很快樂！', '謝謝你的分享！', '也祝你聖誕快樂！'];
  /* ── 🌍 世界聖誕護照 10 國（郵票）：gr ＝ 當地怎麼說、fact ＝ 怎麼過聖誕節（2026-12-23 打開原文核對，出處在 src）；lo/la ＝ 首都附近的經緯度 ── */
  X.WD = [
    { 0: 'tw', en: 'Taiwan', w: 'Taiwan!', zh: '台灣', ic: '🏮', c: ['#FF8A5C', '#C8283A'], gr: '聖誕快樂！', fact: '新北「歡樂耶誕城」今年從 11 月 13 日亮燈到 12 月 27 日！', lo: 121, la: 24, src: ['TVBS 新聞：2026 新北歡樂耶誕城', 'https://news.tvbs.com.tw/life/4039630'] },
    { 0: 'us', en: 'the USA', w: 'the USA!', zh: '美國', ic: '🗽', c: ['#5A8AE0', '#1E3A7A'], gr: 'Merry Christmas!', fact: '紐約洛克斐勒中心，每年都有一棵超級大的聖誕樹！', lo: -74, la: 40, src: ['Rockefeller Center Christmas Tree', 'https://en.wikipedia.org/wiki/Rockefeller_Center_Christmas_Tree'] },
    { 0: 'gb', en: 'the UK', w: 'the UK!', zh: '英國', ic: '🎉', c: ['#E05A6A', '#8A1428'], gr: 'Happy Christmas!', fact: '兩個人一起拉「聖誕拉炮」，啪！裡面有紙皇冠、小禮物和笑話！', lo: 0, la: 51, src: ['Christmas cracker', 'https://en.wikipedia.org/wiki/Christmas_cracker'] },
    { 0: 'de', en: 'Germany', w: 'Germany!', zh: '德國', ic: '🥨', c: ['#F0B84A', '#A86410'], gr: 'Frohe Weihnachten!', fact: '德勒斯登的聖誕市集，1434 年就有了，快要 600 歲！', lo: 13, la: 51, src: ['Christmas market', 'https://en.wikipedia.org/wiki/Christmas_market'] },
    { 0: 'jp', en: 'Japan', w: 'Japan!', zh: '日本', ic: '🍗', c: ['#FFB0C4', '#D84A70'], gr: 'メリークリスマス！', fact: '很多人在聖誕節吃炸雞！', lo: 139, la: 36, src: ['Christmas in Japan', 'https://en.wikipedia.org/wiki/Christmas_in_Japan'] },
    { 0: 'au', en: 'Australia', w: 'Australia!', zh: '澳洲', ic: '🏖️', c: ['#7AD8F0', '#1E88B8'], gr: 'Merry Christmas!', fact: '12 月是夏天！大家去海邊、烤肉過聖誕節！', lo: 151, la: -33, src: ['HISTORY：Christmas Traditions Worldwide', 'https://www.history.com/articles/christmas-traditions-worldwide'] },
    { 0: 'ph', en: 'the Philippines', w: 'the Philippines!', zh: '菲律賓', ic: '🌟', c: ['#8A6AF0', '#3A1E8A'], gr: 'Maligayang Pasko!', fact: '家家戶戶掛上星星燈籠 parol，9 月就開始了！', lo: 121, la: 14, src: ['Parol', 'https://en.wikipedia.org/wiki/Parol'] },
    { 0: 'se', en: 'Sweden', w: 'Sweden!', zh: '瑞典', ic: '🕯️', c: ['#6AB0F0', '#1A5A9A'], gr: 'God jul!', fact: '12 月 13 日是露西亞節，頭上戴著蠟燭花環！', lo: 18, la: 59, src: ["Saint Lucy's Day", 'https://en.wikipedia.org/wiki/Saint_Lucy%27s_Day'] },
    { 0: 'mx', en: 'Mexico', w: 'Mexico!', zh: '墨西哥', ic: '🪅', c: ['#4AC88A', '#0E6A44'], gr: '¡Feliz Navidad!', fact: '小朋友輪流打「皮納塔」，打破了，糖果像下雨一樣！', lo: -99, la: 19, src: ['HISTORY：Christmas Traditions Worldwide', 'https://www.history.com/articles/christmas-traditions-worldwide'] },
    { 0: 'fi', en: 'Finland', w: 'Finland!', zh: '芬蘭', ic: '🎅', c: ['#A8C8F0', '#3A5AA8'], gr: 'Hyvää joulua!', fact: '羅瓦涅米是聖誕老人的家鄉，可以寄信給他！', lo: 25, la: 66, src: ['Santa Claus Village', 'https://en.wikipedia.org/wiki/Santa_Claus_Village'] }
  ];
  X.CLS = { 3: ['304', '307', '311'], 4: ['402', '406', '409', '410', '400'] };
  X.en = function (s) { return s.w.map(function (p) { return p[0]; }).join(' '); };
  X.by = function (L, k) { for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i]; return null; };
  X.by2 = function (id) { for (var i = 0; i < X.S.length; i++) if (X.S[i].id === +id) return X.S[i]; return X.S[0]; };
  /* ── 用心完成的作品（老師 2026-12-24：每人最多 3 張、隨便做的不算、事先講清楚）──
   * 6 個 ✔ 都有 ＝ 1 張完成的作品。門檻改這裡：REC 錄音 AI 分數、TRY 認真錄幾次也算、SEC 用心做幾秒、MAX 最多幾張、DEC 裝飾幾個、INK 光之筆幾個點
   * END ＝ 非上課時間 ✖5 到什麼時候（台灣 2026-12-31 23:59）；HOL ＝ 平日放假的日子（整天都算非上課）*/
  X.WK = { MAX: 3, REC: 70, TRY: 3, SEC: 180, DEC: 3, INK: 20, END: Date.UTC(2026, 11, 31, 15, 59, 59), X: 5, HOL: ['2026-12-25', '2027-01-01'] };
  X.CK = [['ty', '❤', '心裡的話', '選 1 句「他為你做過什麼」', 1], ['d', '🎀', '3 個裝飾', '放 3 個以上的裝飾', 3], ['dr', '✍️', '光之筆', '自己畫一畫，或寫一個字', 4], ['cp', '🎟', '承諾券', '選一張「我可以為你做的事」', 4], ['rec', '🎤', '錄音', '唸對祝福句（可以一直重錄）', 5], ['sec', '⏱', '用心 3 分鐘', '慢慢做，做滿 3 分鐘', 3]];
  if (typeof module !== 'undefined' && module.exports) module.exports = X; else root.XD = X;
})(this);
