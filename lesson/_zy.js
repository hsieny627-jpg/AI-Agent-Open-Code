/* lesson/_zy.js — 句型 秒懂 動畫 的「每 個 英文 字 正下方 雙語 注音」（2026-12-02 第六十七次；老師 Word 檔 主詞 表）
 * 顏色（老師）：子音 ＝ 藍 方框、母音 ＝ 紅 方框、不 發音 字母 ＝ 灰、唸 字母 名字 的 母音 字母 ＝ 黃底（跟 phonics 字卡 一樣）
 * 寫法 跟 phonics/_book.js 一樣：g ＝ '字母:音素 字母:音素'（'h:-' 不 發音），sy ＝ 音節（· 分開）
 * 雙語 注音 規則 照 phonics/_games.js bkTile（字尾 塞音 〃、字尾 m n ～、字尾 l ＝ ㄛ、母音 後 的 r ＝ ㄦ；66 注音積木：小 的 在 右上角 ＝ 先 唸）
 * 課本 字 用 phonics/_book.js（strong thin short tall he she tired angry happy sad yes no not、房間…），其他 字 寫 在 下面 W；查不到 ＝ build 失敗 */
const BOOK = require('../phonics/_book.js');
const W = {
  /* 2026-12-24 第一百四十六次 phonics/go.html「兩台機甲」：CVC＋CVC 的長字（跟 CMU 美式字典比過；bathtub 的 u 照 Merriam-Webster ʌ）*/
  sunset: { g: 's:S u:AH1 n:N s:S e:EH t:T', sy: 'sun·set' }, catfish: { g: 'c:K a:AE t:T f:F i:IH sh:SH', sy: 'cat·fish' }, bathtub: { g: 'b:B a:AE th:TH t:T u:AH1 b:B', sy: 'bath·tub' }, laptop: { g: 'l:L a:AE p:P t:T o:AA p:P', sy: 'lap·top' }, backpack: { g: 'b:B a:AE ck:K p:P a:AE ck:K', sy: 'back·pack' }, cobweb: { g: 'c:K o:AA b:B w:W e:EH b:B', sy: 'cob·web' },
  /* 2026-12-17 第一百二十二次 Review 2 新 單字 60 個（寵物 20、喜歡 20、會做 20）要 的 字（音素 用 程式 跟 CMU 美式 字典 一個 一個 對過）*/
  giraffe: { g: 'g:JH i:AH0 r:R a:AE ff:F e:-', sy: 'gi·raffe' }, zebra: { g: 'z:Z e:IY b:B r:R a:AH0', sy: 'ze·bra' }, bear: { g: 'b:B ea:EH r:RC', sy: 'bear' }, dragon: { g: 'd:D r:R a:AE g:G o:AH0 n:N', sy: 'dra·gon' },
  dinosaur: { g: 'd:D i:AY n:N o:AH0 s:S au:AO r:RC', sy: 'di·no·saur' }, squirrel: { g: 's:S q:K u:W i:ERV rr:RC e:AH0 l:L', sy: 'squirr·el' }, shark: { g: 'sh:SH a:AA r:RC k:K', sy: 'shark' }, whale: { g: 'w:W h:- a:EY l:L e:-', sy: 'whale' },
  crab: { g: 'c:K r:R a:AE b:B', sy: 'crab' }, snail: { g: 's:S n:N ai:EY l:L', sy: 'snail' }, butterfly: { g: 'b:B u:AH tt:T e:AH0 r:RC f:F l:L y:AY', sy: 'bu·tter·fly' },
  oranges: { g: 'o:AO r:R a:IH n:N g:JH e:IH s:Z', sy: 'o·ran·ges' }, grapes: { g: 'g:G r:R a:EY p:P e:- s:S', sy: 'grapes' }, tomatoes: { g: 't:T o:AH0 m:M a:EY t:T o:OW e:- s:Z', sy: 'to·ma·toes' },
  pumpkins: { g: 'p:P u:AH m:M p:P k:K i:AH0 n:N s:Z', sy: 'pump·kins' }, nuts: { g: 'n:N u:AH t:T s:S', sy: 'nuts' }, rice: { g: 'r:R i:AY c:S e:-', sy: 'rice' }, water: { g: 'w:W a:AO t:T e:AH0 r:RC', sy: 'wa·ter' },
  bread: { g: 'b:B r:R ea:EH d:D', sy: 'bread' }, kids: { g: 'k:K i:IH d:D s:Z', sy: 'kids' }, parks: { g: 'p:P a:AA r:RC k:K s:S', sy: 'parks' }, stars: { g: 's:S t:T a:AA r:RC s:Z', sy: 'stars' },
  rain: { g: 'r:R ai:EY n:N', sy: 'rain' }, snow: { g: 's:S n:N ow:OW', sy: 'snow' }, naps: { g: 'n:N a:AE p:P s:S', sy: 'naps' }, walks: { g: 'w:W a:AO l:- k:K s:S', sy: 'walks' }, songs: { g: 's:S o:AO ng:NG s:Z', sy: 'songs' },
  kites: { g: 'k:K i:AY t:T e:- s:S', sy: 'kites' }, trees: { g: 't:T r:R ee:IY s:Z', sy: 'trees' }, walk: { g: 'w:W a:AO l:- k:K', sy: 'walk' }, kick: { g: 'k:K i:IH ck:K', sy: 'kick' }, hide: { g: 'h:HH i:AY d:D e:-', sy: 'hide' },
  kiss: { g: 'k:K i:IH ss:S', sy: 'kiss' }, wink: { g: 'w:W i:IH n:NG k:K', sy: 'wink' }, bow: { g: 'b:B ow:AW', sy: 'bow' }, fetch: { g: 'f:F e:EH tch:CH', sy: 'fetch' }, bark: { g: 'b:B a:AA r:RC k:K', sy: 'bark' },
  roar: { g: 'r:R oa:AO r:RC', sy: 'roar' }, paint: { g: 'p:P ai:EY n:N t:T', sy: 'paint' }, count: { g: 'c:K ou:AW n:N t:T', sy: 'count' }, fast: { g: 'f:F a:AE s:S t:T', sy: 'fast' }, high: { g: 'h:HH igh:AY', sy: 'high' },
  /* 2026-12-11 第一百零五次 B 🌟 夢想 短文（dream/）要 的 字（音素 照 CMU 美式 字典；名字 照 常見 美式 唸法）*/
  want: { g: 'w:W a:AA n:N t:T', sy: 'want' }, /* 第一百零八次 夢想 第三句 I want to ___（CMU：T IY1 CH／S IH1 NG）*/ teach: { g: 't:T ea:IY ch:CH', sy: 'teach' }, sing: { g: 's:S i:IH ng:NG', sy: 'sing' }, be: { g: 'b:B e:IY', sy: 'be' }, esports: { g: 'e:IY s:S p:P o:AO r:RC t:T s:S', sy: 'e·sports' },
  cartoonist: { g: 'c:K a:AA r:RC t:T oo:UW n:N i:IH s:S t:T', sy: 'car·too·nist' }, astronaut: { g: 'a:AE s:S t:T r:R o:AH0 n:N a:AA u:- t:T', sy: 'as·tro·naut' } /* 第一百零六次 老師：au 的 u 灰（不 發音）、a ＝ ㄚ（美式 /ˈæstrəˌnɑt/，Merriam-Webster 也 列 -ˌnät）*/,
  engineer: { g: 'e:EH n:N g:JH i:AH0 n:N e:IY e:- r:RC', sy: 'en·gi·neer' }, sick: { g: 's:S i:IH ck:K', sy: 'sick' }, people: { g: 'p:P eo:IY p:P l:AH0+L e:-', sy: 'peo·ple' },
  teaching: { g: 't:T ea:IY ch:CH i:IH ng:NG', sy: 'tea·ching' }, making: { g: 'm:M a:EY k:K i:IH ng:NG', sy: 'ma·king' }, baking: { g: 'b:B a:EY k:K i:IH ng:NG', sy: 'ba·king' },
  cake: { g: 'c:K a:EY k:K e:-', sy: 'cake' }, doing: { g: 'd:D o:UW i:IH ng:NG', sy: 'do·ing' }, experiment: { g: 'e:IH x:K+S p:P e:EH r:R i:AH0 m:M e:AH0 n:N t:T', sy: 'ex·pe·ri·ment' },
  flying: { g: 'f:F l:L y:AY i:IH ng:NG', sy: 'fly·ing' }, spaceship: { g: 's:S p:P a:EY c:S e:- sh:SH i:IH p:P', sy: 'space·ship' }, plane: { g: 'p:P l:L a:EY n:N e:-', sy: 'plane' },
  building: { g: 'b:B u:- i:IH l:L d:D i:IH ng:NG', sy: 'buil·ding' }, robot: { g: 'r:R o:OW b:B o:AA t:T', sy: 'ro·bot' }, taking: { g: 't:T a:EY k:K i:IH ng:NG', sy: 'ta·king' },
  care: { g: 'c:K a:EH r:RC e:-', sy: 'care' }, of: { g: 'o:AH f:V', sy: 'of' }, on: { g: 'o:AA n:N', sy: 'on' }, field: { g: 'f:F ie:IY l:L d:D', sy: 'field' },
  classroom: { g: 'c:K l:L a:AE ss:S r:R oo:UW m:M', sy: 'class·room' }, stage: { g: 's:S t:T a:EY g:JH e:-', sy: 'stage' }, lab: { g: 'l:L a:AE b:B', sy: 'lab' },
  space: { g: 's:S p:P a:EY c:S e:-', sy: 'space' }, sky: { g: 's:S k:K y:AY', sy: 'sky' },
  ryan: { g: 'R:R y:AY a:AH0 n:N', sy: 'Ry·an' }, alex: { g: 'A:AE l:L e:AH0 x:K+S', sy: 'A·lex' }, zoe: { g: 'Z:Z o:OW e:IY', sy: 'Zo·e' }, kate: { g: 'K:K a:EY t:T e:-', sy: 'Kate' },
  ivy: { g: 'I:AY v:V y:IY', sy: 'I·vy' }, ella: { g: 'E:EH ll:L a:AH0', sy: 'E·lla' }, nina: { g: 'N:N i:IY n:N a:AH0', sy: 'Ni·na' },
  /* 2026-12-10 第九十五次 E：句型卡、Review 1、單字 網站、自然發音 字卡 的〔🔍〕秒懂 頁 要 的 字（音素 對照 CMU 美式 字典；品牌 名 對照 官方 唸法）*/
  alan: { g: 'A:AE l:L a:AH0 n:N', sy: 'A·lan' }, animal: { g: 'A:AE n:N i:AH0 m:M a:AH0 l:L', sy: 'A·ni·mal' }, beyblade: { g: 'B:B ey:EY b:B l:L a:EY d:D e:-', sy: 'Bey·blade' }, beyblades: { g: 'B:B ey:EY b:B l:L a:EY d:D e:- s:Z', sy: 'Bey·blades' },
  crossing: { g: 'C:K r:R o:AO ss:S i:IH ng:NG', sy: 'Cro·ssing' }, french: { g: 'F:F r:R e:EH n:N ch:CH', sy: 'French' }, hi: { g: 'H:HH i:AY', sy: 'Hi' }, kart: { g: 'K:K a:AA r:RC t:T', sy: 'Kart' },
  lego: { g: 'L:L E:EH G:G O:OW', sy: 'LE·GO' }, minecraft: { g: 'M:M i:AY n:N e:- c:K r:R a:AE f:F t:T', sy: 'Mine·craft' }, pocket: { g: 'P:P o:AA ck:K e:AH0 t:T', sy: 'Po·cket' }, roblox: { g: 'R:R o:OW b:B l:L o:AA x:K+S', sy: 'Ro·blox' },
  splatoon: { g: 'S:S p:P l:L a:AH0 t:T oo:UW n:N', sy: 'Spla·toon' }, switch: { g: 'S:S w:W i:IH tch:CH', sy: 'Switch' }, why: { g: 'W:W h:- y:AY', sy: 'Why' }, youtube: { g: 'Y:Y ou:UW T:T u:Y+UW b:B e:-', sy: 'You·Tube' },
  youtuber: { g: 'Y:Y ou:UW T:T u:Y+UW b:B e:AH0 r:RC', sy: 'You·Tu·ber' }, amusement: { g: 'a:AH0 m:M u:Y+UW s:Z e:- m:M e:AH0 n:N t:T', sy: 'a·muse·ment' }, art: { g: 'a:AA r:RC t:T', sy: 'art' }, aunt: { g: 'a:AE u:- n:N t:T', sy: 'aunt' },
  badminton: { g: 'b:B a:AE d:D m:M i:IH n:N t:T o:AH0 n:N', sy: 'bad·min·ton' }, bag: { g: 'b:B a:AE g:G', sy: 'bag' }, bake: { g: 'b:B a:EY k:K e:-', sy: 'bake' }, baker: { g: 'b:B a:EY k:K e:AH0 r:RC', sy: 'ba·ker' },
  baseball: { g: 'b:B a:EY s:S e:- b:B a:AO ll:L', sy: 'base·ball' }, bat: { g: 'b:B a:AE t:T', sy: 'bat' }, bed: { g: 'b:B e:EH d:D', sy: 'bed' }, best: { g: 'b:B e:EH s:S t:T', sy: 'best' },
  bike: { g: 'b:B i:AY k:K e:-', sy: 'bike' }, bin: { g: 'b:B i:IH n:N', sy: 'bin' }, book: { g: 'b:B oo:UH k:K', sy: 'book' }, box: { g: 'b:B o:AA x:K+S', sy: 'box' },
  bubble: { g: 'b:B u:AH bb:B l:AH0+L e:-', sy: 'bu·bble' }, bug: { g: 'b:B u:AH g:G', sy: 'bug' }, build: { g: 'b:B u:- i:IH l:L d:D', sy: 'build' }, but: { g: 'b:B u:AH t:T', sy: 'but' },
  cakes: { g: 'c:K a:EY k:K e:- s:S', sy: 'cakes' }, camping: { g: 'c:K a:AE m:M p:P i:IH ng:NG', sy: 'cam·ping' }, candy: { g: 'c:K a:AE n:N d:D y:IY', sy: 'can·dy' }, cap: { g: 'c:K a:AE p:P', sy: 'cap' },
  cards: { g: 'c:K a:AA r:RC d:D s:Z', sy: 'cards' }, chat: { g: 'ch:CH a:AE t:T', sy: 'chat' }, chef: { g: 'ch:SH e:EH f:F', sy: 'chef' }, chips: { g: 'ch:CH i:IH p:P s:S', sy: 'chips' },
  chocolate: { g: 'ch:CH o:AO c:K o:- l:L a:AH0 t:T e:-', sy: 'choco·late' }, class: { g: 'c:K l:L a:AE ss:S', sy: 'class' }, classmate: { g: 'c:K l:L a:AE ss:S m:M a:EY t:T e:-', sy: 'class·mate' }, code: { g: 'c:K o:OW d:D e:-', sy: 'code' },
  cola: { g: 'c:K o:OW l:L a:AH0', sy: 'co·la' }, collect: { g: 'c:K o:AH0 ll:L e:EH c:K t:T', sy: 'co·llect' }, cousin: { g: 'c:K ou:AH s:Z i:AH0 n:N', sy: 'cou·sin' }, crafts: { g: 'c:K r:R a:AE f:F t:T s:S', sy: 'crafts' },
  cream: { g: 'c:K r:R ea:IY m:M', sy: 'cream' }, cup: { g: 'c:K u:AH p:P', sy: 'cup' }, curry: { g: 'c:K u:ERV rr:RC y:IY', sy: 'curr·y' }, cut: { g: 'c:K u:AH t:T', sy: 'cut' },
  dancer: { g: 'd:D a:AE n:N c:S e:AH0 r:RC', sy: 'dan·cer' }, daughter: { g: 'd:D au:AO gh:- t:T e:AH0 r:RC', sy: 'daugh·ter' }, designer: { g: 'd:D e:IH s:Z i:AY g:- n:N e:AH0 r:RC', sy: 'de·sig·ner' }, detective: { g: 'd:D e:IH t:T e:EH c:K t:T i:IH v:V e:-', sy: 'de·tec·tive' },
  dodgeball: { g: 'd:D o:AA dge:JH b:B a:AO ll:L', sy: 'dodge·ball' }, dolls: { g: 'd:D o:AA ll:L s:Z', sy: 'dolls' }, donuts: { g: 'd:D o:OW n:N u:AH t:T s:S', sy: 'do·nuts' }, dot: { g: 'd:D o:AA t:T', sy: 'dot' },
  fin: { g: 'f:F i:IH n:N', sy: 'fin' }, fix: { g: 'f:F i:IH x:K+S', sy: 'fix' }, fox: { g: 'f:F o:AA x:K+S', sy: 'fox' }, fried: { g: 'f:F r:R ie:AY d:D', sy: 'fried' },
  friend: { g: 'f:F r:R i:- e:EH n:N d:D', sy: 'friend' }, friends: { g: 'f:F r:R i:- e:EH n:N d:D s:Z', sy: 'friends' }, fries: { g: 'f:F r:R ie:AY s:Z', sy: 'fries' }, fun: { g: 'f:F u:AH n:N', sy: 'fun' },
  game: { g: 'g:G a:EY m:M e:-', sy: 'game' }, games: { g: 'g:G a:EY m:M e:- s:Z', sy: 'games' }, grandfather: { g: 'g:G r:R a:AE n:N d:D f:F a:AA th:DH e:AH0 r:RC', sy: 'grand·fa·ther' }, grandmother: { g: 'g:G r:R a:AE n:N d:D m:M o:AH th:DH e:AH0 r:RC', sy: 'grand·mo·ther' },
  grandparents: { g: 'g:G r:R a:AE n:N d:D p:P a:EH r:R e:AH0 n:N t:T s:S', sy: 'grand·pa·rents' }, gummies: { g: 'g:G u:AH mm:M ie:IY s:Z', sy: 'gu·mmies' }, ham: { g: 'h:HH a:AE m:M', sy: 'ham' }, hamburgers: { g: 'h:HH a:AE m:M b:B u:AH0 r:RC g:G e:AH0 r:RC s:Z', sy: 'ham·bur·gers' },
  hat: { g: 'h:HH a:AE t:T', sy: 'hat' }, hen: { g: 'h:HH e:EH n:N', sy: 'hen' }, hug: { g: 'h:HH u:AH g:G', sy: 'hug' }, husband: { g: 'h:HH u:AH s:Z b:B a:AH0 n:N d:D', sy: 'hus·band' },
  hut: { g: 'h:HH u:AH t:T', sy: 'hut' }, ice: { g: 'i:AY c:S e:-', sy: 'ice' }, instant: { g: 'i:IH n:N s:S t:T a:AH0 n:N t:T', sy: 'in·stant' }, jet: { g: 'j:JH e:EH t:T', sy: 'jet' },
  juice: { g: 'j:JH u:UW i:- c:S e:-', sy: 'juice' }, kid: { g: 'k:K i:IH d:D', sy: 'kid' }, kite: { g: 'k:K i:AY t:T e:-', sy: 'kite' }, leg: { g: 'l:L e:EH g:G', sy: 'leg' },
  lip: { g: 'l:L i:IH p:P', sy: 'lip' }, listen: { g: 'l:L i:IH s:S t:- e:AH0 n:N', sy: 'lis·ten' }, log: { g: 'l:L o:AA g:G', sy: 'log' }, mad: { g: 'm:M a:AE d:D', sy: 'mad' },
  magician: { g: 'm:M a:AH0 g:JH i:IH ci:SH a:AH0 n:N', sy: 'ma·gi·cian' }, make: { g: 'm:M a:EY k:K e:-', sy: 'make' }, map: { g: 'm:M a:AE p:P', sy: 'map' }, men: { g: 'm:M e:EH n:N', sy: 'men' },
  mix: { g: 'm:M i:IH x:K+S', sy: 'mix' }, mobile: { g: 'm:M o:OW b:B i:AH0 l:L e:-', sy: 'mo·bile' }, mother: { g: 'm:M o:AH th:DH e:AH0 r:RC', sy: 'mo·ther' }, movie: { g: 'm:M o:UW v:V ie:IY', sy: 'mo·vie' },
  mug: { g: 'm:M u:AH g:G', sy: 'mug' }, nap: { g: 'n:N a:AE p:P', sy: 'nap' }, nephew: { g: 'n:N e:EH ph:F ew:Y+UW', sy: 'ne·phew' }, net: { g: 'n:N e:EH t:T', sy: 'net' },
  niece: { g: 'n:N ie:IY c:S e:-', sy: 'niece' }, noodles: { g: 'n:N oo:UW d:D l:AH0+L e:- s:Z', sy: 'noo·dles' }, nut: { g: 'n:N u:AH t:T', sy: 'nut' }, often: { g: 'o:AO f:F t:- e:AH0 n:N', sy: 'of·ten' },
  outside: { g: 'ou:AW t:T s:S i:AY d:D e:-', sy: 'out·side' }, painter: { g: 'p:P ai:EY n:N t:T e:AH0 r:RC', sy: 'pain·ter' }, pan: { g: 'p:P a:AE n:N', sy: 'pan' }, parent: { g: 'p:P a:EH r:R e:AH0 n:N t:T', sy: 'pa·rent' },
  pen: { g: 'p:P e:EH n:N', sy: 'pen' }, pet: { g: 'p:P e:EH t:T', sy: 'pet' }, photographer: { g: 'ph:F o:AH0 t:T o:AA g:G r:R a:AH0 ph:F e:AH0 r:RC', sy: 'pho·to·gra·pher' }, photos: { g: 'ph:F o:OW t:T o:OW s:Z', sy: 'pho·tos' },
  picture: { g: 'p:P i:IH c:K t:CH u:AH0 r:RC e:-', sy: 'pic·ture' }, pilot: { g: 'p:P i:AY l:L o:AH0 t:T', sy: 'pi·lot' }, pin: { g: 'p:P i:IH n:N', sy: 'pin' }, pizza: { g: 'p:P i:IY zz:T+S a:AH0', sy: 'pi·zza' },
  player: { g: 'p:P l:L a:EY y:- e:AH0 r:RC', sy: 'play·er' }, pot: { g: 'p:P o:AA t:T', sy: 'pot' }, potato: { g: 'p:P o:AH0 t:T a:EY t:T o:OW', sy: 'po·ta·to' }, programmer: { g: 'p:P r:R o:OW g:G r:R a:AE mm:M e:AH0 r:RC', sy: 'pro·gra·mmer' },
  ramen: { g: 'r:R a:AA m:M e:AH0 n:N', sy: 'ra·men' }, rat: { g: 'r:R a:AE t:T', sy: 'rat' }, recess: { g: 'r:R e:IY c:S e:EH ss:S', sy: 're·cess' }, ride: { g: 'r:R i:AY d:D e:-', sy: 'ride' },
  rope: { g: 'r:R o:OW p:P e:-', sy: 'rope' }, science: { g: 's:S c:- i:AY e:AH0 n:N c:S e:-', sy: 'sci·ence' }, scientist: { g: 's:S c:- i:AY e:AH0 n:N t:T i:IH s:S t:T', sy: 'sci·en·tist' }, skateboard: { g: 's:S k:K a:EY t:T e:- b:B oa:AO r:RC d:D', sy: 'skate·board' },
  smartphones: { g: 's:S m:M a:AA r:RC t:T ph:F o:OW n:N e:- s:Z', sy: 'smart·phones' }, snacks: { g: 's:S n:N a:AE ck:K s:S', sy: 'snacks' }, son: { g: 's:S o:AH n:N', sy: 'son' }, spaghetti: { g: 's:S p:P a:AH0 g:G h:- e:EH tt:T i:IY', sy: 'spa·ghe·tti' },
  star: { g: 's:S t:T a:AA r:RC', sy: 'star' }, stay: { g: 's:S t:T a:EY y:-', sy: 'stay' }, stickers: { g: 's:S t:T i:IH ck:K e:AH0 r:RC s:Z', sy: 'sti·ckers' }, stories: { g: 's:S t:T o:AO r:R ie:IY s:Z', sy: 'sto·ries' },
  sun: { g: 's:S u:AH n:N', sy: 'sun' }, sushi: { g: 's:S u:UW sh:SH i:IY', sy: 'su·shi' }, tablets: { g: 't:T a:AE b:B l:L e:AH0 t:T s:S', sy: 'ta·blets' }, take: { g: 't:T a:EY k:K e:-', sy: 'take' },
  tea: { g: 't:T ea:IY', sy: 'tea' }, these: { g: 'th:DH e:IY s:Z e:-', sy: 'these' }, time: { g: 't:T i:AY m:M e:-', sy: 'time' }, to: { g: 't:T o:UW', sy: 'to' },
  top: { g: 't:T o:AA p:P', sy: 'top' }, uncle: { g: 'u:AH n:NG c:K l:AH0+L e:-', sy: 'un·cle' }, vet: { g: 'v:V e:EH t:T', sy: 'vet' }, video: { g: 'v:V i:IH d:D e:IY o:OW', sy: 'vi·de·o' },
  videos: { g: 'v:V i:IH d:D e:IY o:OW s:Z', sy: 'vi·de·os' }, visit: { g: 'v:V i:IH s:Z i:IH t:T', sy: 'vi·sit' }, watch: { g: 'w:W a:AA tch:CH', sy: 'watch' }, weather: { g: 'w:W ea:EH th:DH e:AH0 r:RC', sy: 'wea·ther' },
  web: { g: 'w:W e:EH b:B', sy: 'web' }, wet: { g: 'w:W e:EH t:T', sy: 'wet' }, wife: { g: 'w:W i:AY f:F e:-', sy: 'wife' }, win: { g: 'w:W i:IH n:N', sy: 'win' },
  with: { g: 'w:W i:IH th:DH', sy: 'with' }, year: { g: 'y:Y ea:IH r:RC', sy: 'year' }, zip: { g: 'z:Z i:IH p:P', sy: 'zip' },
  /* 2026-12-07 第七十九次：四年級 Review 2 About My Pet（review2/）*/
  about: { g: 'a:AH0 b:B ou:AW t:T', sy: 'a·bout' }, like: { g: 'l:L i:AY k:K e:-', sy: 'like' }, likes: { g: 'l:L i:AY k:K e:- s:S', sy: 'likes' }, and: { g: 'a:AE n:N d:D', sy: 'and' },
  red: { g: 'r:R e:EH d:D', sy: 'red' }, blue: { g: 'b:B l:L u:UW e:-', sy: 'blue' }, yellow: { g: 'y:Y e:EH ll:L ow:OW', sy: 'ye·llow' },
  purple: { g: 'p:P u:ERV r:RC p:P l:AH0+L e:-', sy: 'pur·ple' }, orange: { g: 'o:AO r:R a:IH n:N g:JH e:-', sy: 'o·range' },
  pink: { g: 'p:P i:IH n:NG k:K', sy: 'pink' }, black: { g: 'b:B l:L a:AE ck:K', sy: 'black' }, brown: { g: 'b:B r:R ow:AW n:N', sy: 'brown' },
  gray: { g: 'g:G r:R a:EY y:-', sy: 'gray' }, gold: { g: 'g:G o:OW l:L d:D', sy: 'gold' }, silver: { g: 's:S i:IH l:L v:V e:AH0 r:RC', sy: 'sil·ver' },
  balls: { g: 'b:B a:AO ll:L s:Z', sy: 'balls' }, apples: { g: 'a:AE pp:P l:AH0+L e:- s:Z', sy: 'a·pples' }, 'yo-yos': { g: 'y:Y o:OW -:- y:Y o:OW s:Z', sy: 'yo-·yos' },
  carrots: { g: 'c:K a:AE rr:R o:AH0 t:T s:S', sy: 'ca·rrots' }, bones: { g: 'b:B o:OW n:N e:- s:Z', sy: 'bones' }, cookies: { g: 'c:K oo:UH k:K i:IY e:- s:Z', sy: 'coo·kies' },
  bananas: { g: 'b:B a:AH0 n:N a:AE n:N a:AH0 s:Z', sy: 'ba·na·nas' }, eggs: { g: 'e:EH gg:G s:Z', sy: 'eggs' }, boxes: { g: 'b:B o:AA x:K+S e:AH0 s:Z', sy: 'box·es' },
  seeds: { g: 's:S ee:IY d:D s:Z', sy: 'seeds' }, worms: { g: 'w:W o:ERV r:RC m:M s:Z', sy: 'worms' }, cheese: { g: 'ch:CH ee:IY s:Z e:-', sy: 'cheese' },
  milk: { g: 'm:M i:IH l:L k:K', sy: 'milk' }, grass: { g: 'g:G r:R a:AE ss:S', sy: 'grass' },
  read: { g: 'r:R ea:IY d:D', sy: 'read' }, draw: { g: 'd:D r:R aw:AO', sy: 'draw' }, write: { g: 'w:- r:R i:AY t:T e:-', sy: 'write' },
  dance: { g: 'd:D a:AE n:N c:S e:-', sy: 'dance' }, swim: { g: 's:S w:W i:IH m:M', sy: 'swim' }, run: { g: 'r:R u:AH n:N', sy: 'run' },
  jump: { g: 'j:JH u:AH m:M p:P', sy: 'jump' }, fly: { g: 'f:F l:L y:AY', sy: 'fly' }, climb: { g: 'c:K l:L i:AY m:M b:-', sy: 'climb' },
  hop: { g: 'h:HH o:AA p:P', sy: 'hop' }, dig: { g: 'd:D i:IH g:G', sy: 'dig' }, talk: { g: 't:T a:AO l:- k:K', sy: 'talk' }, /* 2026-12-07 第七十九次 句子 結構 的 秘密 */ eat: { g: 'ea:IY t:T', sy: 'eat' }, eats: { g: 'ea:IY t:T s:S', sy: 'eats' }, sleep: { g: 's:S l:L ee:IY p:P', sy: 'sleep' }, study: { g: 's:S t:T u:AH d:D y:IY', sy: 'stu·dy' }, years: { g: 'y:Y ea:IH r:RC s:Z', sy: 'years' }, old: { g: 'o:OW l:L d:D', sy: 'old' },
  roll: { g: 'r:R o:OW ll:L', sy: 'roll' }, play: { g: 'p:P l:L a:EY y:-', sy: 'play' },
  puppy: { g: 'p:P u:AH pp:P y:IY', sy: 'pu·ppy' }, kitten: { g: 'k:K i:IH tt:T e:AH0 n:N', sy: 'ki·tten' }, parrot: { g: 'p:P a:AE rr:R o:AH0 t:T', sy: 'pa·rrot' },
  goldfish: { g: 'g:G o:OW l:L d:D f:F i:IH sh:SH', sy: 'gold·fish' }, lizard: { g: 'l:L i:IH z:Z a:AH0 r:RC d:D', sy: 'li·zard' },
  hedgehog: { g: 'h:HH e:EH dg:JH e:- h:HH o:AA g:G', sy: 'hedge·hog' }, pony: { g: 'p:P o:OW n:N y:IY', sy: 'po·ny' }, snake: { g: 's:S n:N a:EY k:K e:-', sy: 'snake' },
  lucky: { g: 'L:L u:AH ck:K y:IY', sy: 'Lu·cky' }, coco: { g: 'C:K o:OW c:K o:OW', sy: 'Co·co' }, max: { g: 'M:M a:AE x:K+S', sy: 'Max' },
  lulu: { g: 'L:L u:UW l:L u:UW', sy: 'Lu·lu' }, bella: { g: 'B:B e:EH ll:L a:AH0', sy: 'Be·lla' }, mimi: { g: 'M:M i:IY m:M i:IY', sy: 'Mi·mi' },
  bobo: { g: 'B:B o:OW b:B o:OW', sy: 'Bo·bo' }, kiki: { g: 'K:K i:IY k:K i:IY', sy: 'Ki·ki' }, momo: { g: 'M:M o:OW m:M o:OW', sy: 'Mo·mo' },
  sunny: { g: 'S:S u:AH nn:N y:IY', sy: 'Su·nny' }, oreo: { g: 'O:AO r:R e:IY o:OW', sy: 'O·re·o' }, tiger: { g: 'T:T i:AY g:G e:AH0 r:RC', sy: 'Ti·ger' },
  /* 2026-12-08 第八十六次：Review 2 新 字（動物 丙、喜歡＋20、會做＋20；Cambridge 美式；音節 照 全站 規則：一個 子音 的 聲音 搬到 後面）*/
  penguin: { g: 'p:P e:EH n:NG g:G u:W i:IH n:N', sy: 'pen·guin' }, koala: { g: 'k:K o:OW a:AA l:L a:AH0', sy: 'ko·a·la' },
  dolphin: { g: 'd:D o:AA l:L ph:F i:IH n:N', sy: 'dol·phin' }, unicorn: { g: 'u:Y+UW n:N i:IH c:K o:AO r:RC n:N', sy: 'u·ni·corn' },
  chick: { g: 'ch:CH i:IH ck:K', sy: 'chick' }, piglet: { g: 'p:P i:IH g:G l:L e:AH0 t:T', sy: 'pig·let' }, lamb: { g: 'l:L a:AE m:M b:-', sy: 'lamb' },
  guinea: { g: 'g:G u:- i:IH n:N ea:IY', sy: 'gui·nea' },
  strawberries: { g: 's:S t:T r:R aw:AA b:B e:EH rr:R i:IY e:- s:Z', sy: 'straw·be·rries' }, music: { g: 'm:M u:Y+UW s:Z i:IH c:K', sy: 'mu·sic' },
  books: { g: 'b:B oo:UH k:K s:S', sy: 'books' }, stuffed: { g: 's:S t:T u:AH ff:F e:- d:T', sy: 'stuffed' }, animals: { g: 'a:AE n:N i:AH0 m:M a:AH0 l:L s:Z', sy: 'a·ni·mals' },
  basketball: { g: 'b:B a:AE s:S k:K e:IH t:T b:B a:AO ll:L', sy: 'bas·ket·ball' }, soccer: { g: 's:S o:AA cc:K e:AH0 r:RC', sy: 'so·ccer' },
  comics: { g: 'c:K o:AA m:M i:IH c:K s:S', sy: 'co·mics' }, tv: { g: 'T:T+IY V:V+IY', sy: 'T·V' }, dogs: { g: 'd:D o:AA g:G s:Z', sy: 'dogs' }, cats: { g: 'c:K a:AE t:T s:S', sy: 'cats' },
  socks: { g: 's:S o:AA ck:K s:S', sy: 'socks' }, hugs: { g: 'h:HH u:AH g:G s:Z', sy: 'hugs' }, toys: { g: 't:T oy:OY s:Z', sy: 'toys' },
  flowers: { g: 'f:F l:L ow:AW e:AH0 r:RC s:Z', sy: 'flow·ers' }, leaves: { g: 'l:L ea:IY v:V e:- s:Z', sy: 'leaves' },
  watermelon: { g: 'w:W a:AA t:T e:AH0 r:RC m:M e:EH l:L o:AH0 n:N', sy: 'wa·ter·me·lon' }, shoes: { g: 'sh:SH oe:UW s:Z', sy: 'shoes' },
  baths: { g: 'b:B a:AE th:TH s:S', sy: 'baths' }, peanuts: { g: 'p:P ea:IY n:N u:AH t:T s:S', sy: 'pea·nuts' },
  piano: { g: 'p:P i:IY a:AE n:N o:OW', sy: 'pi·a·no' }, drums: { g: 'd:D r:R u:AH m:M s:Z', sy: 'drums' }, guitar: { g: 'g:G u:- i:IH t:T a:AA r:RC', sy: 'gui·tar' },
  taekwondo: { g: 't:T ae:AY k:K w:W o:AA n:N d:D o:OW', sy: 'tae·kwon·do' }, speak: { g: 's:S p:P ea:IY k:K', sy: 'speak' },
  english: { g: 'E:IH n:NG g:G l:L i:IH sh:SH', sy: 'Eng·lish' }, magic: { g: 'm:M a:AE g:JH i:IH c:K', sy: 'ma·gic' }, tricks: { g: 't:T r:R i:IH ck:K s:S', sy: 'tricks' },
  tag: { g: 't:T a:AE g:G', sy: 'tag' }, skate: { g: 's:S k:K a:EY t:T e:-', sy: 'skate' }, surf: { g: 's:S u:ERV r:RC f:F', sy: 'surf' }, ski: { g: 's:S k:K i:IY', sy: 'ski' },
  spin: { g: 's:S p:P i:IH n:N', sy: 'spin' }, wave: { g: 'w:W a:EY v:V e:-', sy: 'wave' }, smile: { g: 's:S m:M i:AY l:L e:-', sy: 'smile' },
  clap: { g: 'c:K l:L a:AE p:P', sy: 'clap' }, shake: { g: 'sh:SH a:EY k:K e:-', sy: 'shake' }, hands: { g: 'h:HH a:AE n:N d:D s:Z', sy: 'hands' }, sit: { g: 's:S i:IH t:T', sy: 'sit' },
  /* 主詞（老師 Word 檔）*/
  i: { g: 'I:AY', sy: 'I' }, you: { g: 'y:Y o:- u:UW', sy: 'you', nn: 1 }, it: { g: 'i:IH t:T', sy: 'it' }, we: { g: 'w:W e:IY', sy: 'we' },
  they: { g: 'th:DH e:EH y:IY', sy: 'they' },   /* 老師 Word 檔：e ＝ ㄝ、y ＝ 一（分開 兩格）；you 的 u 紅色（不是 黃底）＝ nn */
  at: { g: 'a:AE t:T', sy: 'at' }, home: { g: 'h:HH o:OW m:M e:-', sy: 'home' },   /* 第七十三次 統整：at home */
  am: { g: 'a:AE m:M', sy: 'am' }, is: { g: 'i:IH s:Z', sy: 'is' }, are: { g: 'a:AA r:RC e:-', sy: 'are' },
  my: { g: 'm:M y:AY', sy: 'my' }, your: { g: 'y:Y o:AO u:- r:RC', sy: 'your' }, his: { g: 'h:HH i:IH s:Z', sy: 'his' }, her: { g: 'h:HH e:ERV r:RC', sy: 'her' },
  /* 縮寫 的 後半（’ 自己 一格 不 寫 注音）*/
  "'m": { g: "':- m:M", sy: "'m", tail: 1 }, "'re": { g: "':- r:RC e:-", sy: "'re", tail: 1 }, "'s": { g: "':- s:Z", sy: "'s", tail: 1 }, "'s.s": { g: "':- s:S", sy: "'s", tail: 1 },
  /* 第四課、Daily Talk */
  how: { g: 'h:HH ow:AW', sy: 'how' }, fine: { g: 'f:F i:AY n:N e:-', sy: 'fine' }, ok: { g: 'O:OW K:K+EY', sy: 'O·K' },
  good: { g: 'g:G oo:UH d:D', sy: 'good' }, job: { g: 'j:JH o:AA b:B', sy: 'job' }, try: { g: 't:T r:R y:AY', sy: 'try' },
  again: { g: 'a:AH0 g:G a:EH i:- n:N', sy: 'a·gain' }, what: { g: 'w:W h:- a:AH t:T', sy: 'what' }, who: { g: 'w:- h:HH o:UW', sy: 'who' },
  name: { g: 'n:N a:EY m:M e:-', sy: 'name' }, look: { g: 'l:L oo:UH k:K', sy: 'look' }, can: { g: 'c:K a:AE n:N', sy: 'can' },
  help: { g: 'h:HH e:EH l:L p:P', sy: 'help' }, me: { g: 'm:M e:IY', sy: 'me' }, mike: { g: 'M:M i:AY k:K e:-', sy: 'Mike' },
  owen: { g: 'O:OW w:- e:AH0 n:N', sy: 'O·wen' }, ken: { g: 'K:K e:EH n:N', sy: 'Ken' }, amy: { g: 'A:EY m:M y:IY', sy: 'A·my' },
  /* 四年級 第三課 */
  where: { g: 'w:W h:- e:EH r:RC e:-', sy: 'where' }, in: { g: 'i:IH n:N', sy: 'in' }, the: { g: 'th:DH e:AH0', sy: 'the' },
  dad: { g: 'd:D a:AE d:D', sy: 'dad' }, mom: { g: 'm:M o:AA m:M', sy: 'mom' }, brother: { g: 'b:B r:R o:AH th:DH e:AH0 r:RC', sy: 'bro·ther' },
  sister: { g: 's:S i:IH s:S t:T e:AH0 r:RC', sy: 'sis·ter' }, grandpa: { g: 'g:G r:R a:AE n:N d:- p:P a:AA', sy: 'grand·pa' }, grandma: { g: 'g:G r:R a:AE n:N d:- m:M a:AA', sy: 'grand·ma' },
  wendy: { g: 'W:W e:EH n:N d:D y:IY', sy: 'Wen·dy' }, emma: { g: 'E:EH mm:M a:AH0', sy: 'E·mma' }, teddy: { g: 'T:T e:EH dd:D y:IY', sy: 'Te·ddy' }, now: { g: 'n:N ow:AW', sy: 'now' },
  dining: { g: 'd:D i:AY n:N i:IH ng:NG', sy: 'di·ning' },
  /* 2026-12-03 第七十一次：四年級 第四課 Do you have a dog?（don’t ＝ 一個 字；’ 自己 一格 不 發音）*/
  do: { g: 'd:D o:UW', sy: 'do' }, "don't": { g: "d:D o:OW n:N ':- t:T", sy: 'don’t' }, have: { g: 'h:HH a:AE v:V e:-', sy: 'have' }, a: { g: 'a:AH0', sy: 'a' },
  welcome: { g: 'w:W e:EH l:L c:K o:AH m:M e:-', sy: 'wel·come' },
  /* 2026-12-06 第七十三次：四年級 老師 上課 版 新 的 卡（比較、否定、統整）*/
  father: { g: 'f:F a:AA th:DH e:AH0 r:RC', sy: 'fa·ther' }, six: { g: 's:S i:IH x:K+S', sy: 'six' }, ten: { g: 't:T e:EH n:N', sy: 'ten' },
  student: { g: 's:S t:T u:UW d:D e:AH0 n:N t:T', sy: 'stu·dent' }, singing: { g: 's:S i:IH ng:NG i:IH ng:NG', sy: 'sing·ing' },
  doctor: { g: 'd:D o:AA c:K t:T o:AH0 r:RC', sy: 'doc·tor' }, "aren't": { g: "a:AA r:RC e:- n:N ':- t:T", sy: 'aren’t' },
  "isn't": { g: "i:IH s:Z n:AH0+N ':- t:T", sy: 'is·n’t' }, big: { g: 'b:B i:IH g:G', sy: 'big' }, does: { g: 'd:D o:AH e:- s:Z', sy: 'does' },
  "doesn't": { g: "d:D o:AH e:- s:Z n:AH0+N ':- t:T", sy: 'does·n’t' }, reading: { g: 'r:R ea:IY d:D i:IH ng:NG', sy: 'rea·ding' },
  taiwan: { g: 'T:T ai:AY w:W a:AA n:N', sy: 'Tai·wan' }, this: { g: 'th:DH i:IH s:S', sy: 'this' }, pikachu: { g: 'P:P i:IY k:K a:AH0 ch:CH u:UW', sy: 'Pi·ka·chu' }, come: { g: 'c:K o:AH m:M e:-', sy: 'come' },
  /* 2026-12-06 第七十三次：🎰 句型 拉霸機 造 出來 的 句子（四種 關鍵字 前 10 名＋Taiwan；Spider-Man ＝ Spider＋Man）*/
  mickey: { g: 'M:M i:IH ck:K e:- y:IY', sy: 'Mi·ckey' }, mouse: { g: 'm:M ou:AW s:S e:-', sy: 'mouse' },
  winnie: { g: 'W:W i:IH nn:N ie:IY', sy: 'Wi·nnie' }, pooh: { g: 'P:P oo:UW h:-', sy: 'Pooh' },
  anpanman: { g: 'A:AA n:N p:P a:AA n:N m:M a:AA n:N', sy: 'An·pan·man' }, barbie: { g: 'B:B a:AA r:RC b:B ie:IY', sy: 'Bar·bie' },
  harry: { g: 'H:HH a:AE rr:R y:IY', sy: 'Ha·rry' }, potter: { g: 'P:P o:AA tt:T e:AH0 r:RC', sy: 'Po·tter' },
  hello: { g: 'H:HH e:AH0 ll:L o:OW', sy: 'He·llo' }, kitty: { g: 'K:K i:IH tt:T y:IY', sy: 'Ki·tty' },
  batman: { g: 'B:B a:AE t:T m:M a:AE n:N', sy: 'Bat·man' }, spider: { g: 'S:S p:P i:AY d:D e:AH0 r:RC', sy: 'Spi·der' }, man: { g: 'M:M a:AE n:N', sy: 'Man' },
  optimus: { g: 'O:AA p:P t:T i:AH0 m:M u:AH0 s:S', sy: 'Op·ti·mus' }, prime: { g: 'P:P r:R i:AY m:M e:-', sy: 'Prime' },
  talking: { g: 't:T a:AO l:- k:K i:IH ng:NG', sy: 'tal·king' }, thinking: { g: 'th:TH i:IH n:NG k:K i:IH ng:NG', sy: 'thin·king' },
  working: { g: 'w:W o:ERV r:RC k:K i:IH ng:NG', sy: 'wor·king' }, waiting: { g: 'w:W ai:EY t:T i:IH ng:NG', sy: 'wai·ting' },
  running: { g: 'r:R u:AH nn:N i:IH ng:NG', sy: 'ru·nning' }, playing: { g: 'p:P l:L a:EY y:- i:IH ng:NG', sy: 'play·ing' },
  sitting: { g: 's:S i:IH tt:T i:IH ng:NG', sy: 'si·tting' }, walking: { g: 'w:W a:AO l:- k:K i:IH ng:NG', sy: 'wal·king' },
  eating: { g: 'ea:IY t:T i:IH ng:NG', sy: 'ea·ting' },
  garden: { g: 'g:G a:AA r:RC d:D e:AH0 n:N', sy: 'gar·den' }, hallway: { g: 'h:HH a:AO ll:L w:W a:EY y:-', sy: 'hall·way' },
  basement: { g: 'b:B a:EY s:S e:- m:M e:AH0 n:N t:T', sy: 'base·ment' }, yard: { g: 'y:Y a:AA r:RC d:D', sy: 'yard' },
  garage: { g: 'g:G a:AH0 r:R a:AA g:JH e:-', sy: 'ga·rage' },
  school: { g: 's:S ch:K oo:UW l:L', sy: 'school' }, hospital: { g: 'h:HH o:AA s:S p:P i:IH t:T a:AH0 l:L', sy: 'hos·pi·tal' },
  airport: { g: 'ai:EH r:RC p:P o:AO r:RC t:T', sy: 'air·port' }, hotel: { g: 'h:HH o:OW t:T e:EH l:L', sy: 'ho·tel' },
  station: { g: 's:S t:T a:EY ti:SH o:AH0 n:N', sy: 'sta·tion' }, beach: { g: 'b:B ea:IY ch:CH', sy: 'beach' },
  store: { g: 's:S t:T o:AO r:RC e:-', sy: 'store' }, restaurant: { g: 'r:R e:EH s:S t:T au:- r:ER0 a:AA n:N t:T', sy: 'res·tau·rant' },
  park: { g: 'p:P a:AA r:RC k:K', sy: 'park' },
  america: { g: 'A:AH0 m:M e:EH r:R i:AH0 c:K a:AH0', sy: 'A·me·ri·ca' }, china: { g: 'Ch:CH i:AY n:N a:AH0', sy: 'Chi·na' },
  england: { g: 'E:IH n:NG g:G l:L a:AH0 n:N d:D', sy: 'Eng·land' }, france: { g: 'F:F r:R a:AE n:N c:S e:-', sy: 'France' },
  india: { g: 'I:IH n:N d:D i:IY a:AH0', sy: 'In·di·a' }, germany: { g: 'G:JH e:ERV r:RC m:M a:AH0 n:N y:IY', sy: 'Ger·ma·ny' },
  japan: { g: 'J:JH a:AH0 p:P a:AE n:N', sy: 'Ja·pan' }, mexico: { g: 'M:M e:EH x:K+S i:AH0 c:K o:OW', sy: 'Me·xi·co' },
  canada: { g: 'C:K a:AE n:N a:AH0 d:D a:AH0', sy: 'Ca·na·da' }, italy: { g: 'I:IH t:T a:AH0 l:L y:IY', sy: 'I·ta·ly' },
  please: { g: 'p:P l:L ea:IY s:Z e:-', sy: 'please' }, thank: { g: 'th:TH a:AE n:NG k:K', sy: 'thank' }, living: { g: 'l:L i:IH v:V i:IH ng:NG', sy: 'li·ving' }, room: { g: 'r:R oo:UW m:M', sy: 'room' }, know: { g: 'k:- n:N ow:OW', sy: 'know' },
  /* 2026-12-06 第七十六次 老師 4：統整 頁「更多」替換字 也 要 雙語 注音（名字、數字、外表 心情、身分、動作、房間、地點、國家、角色、動物）*/
  ben: { g: 'B:B e:EH n:N', sy: 'Ben' }, tom: { g: 'T:T o:AA m:M', sy: 'Tom' }, sam: { g: 'S:S a:AE m:M', sy: 'Sam' }, leo: { g: 'L:L e:IY o:OW', sy: 'Le·o' },
  lily: { g: 'L:L i:IH l:L y:IY', sy: 'Li·ly' }, mia: { g: 'M:M i:IY a:AH0', sy: 'Mi·a' }, anna: { g: 'A:AE nn:N a:AH0', sy: 'A·nna' },
  jack: { g: 'J:JH a:AE ck:K', sy: 'Jack' }, lucy: { g: 'L:L u:UW c:S y:IY', sy: 'Lu·cy' }, max: { g: 'M:M a:AE x:K+S', sy: 'Max' },
  emily: { g: 'E:EH m:M i:AH0 l:L y:IY', sy: 'E·mi·ly' }, eric: { g: 'E:EH r:R i:IH c:K', sy: 'E·ric' }, grace: { g: 'G:G r:R a:EY c:S e:-', sy: 'Grace' },
  kevin: { g: 'K:K e:EH v:V i:IH n:N', sy: 'Ke·vin' }, judy: { g: 'J:JH u:UW d:D y:IY', sy: 'Ju·dy' }, peter: { g: 'P:P e:IY t:T e:AH0 r:RC', sy: 'Pe·ter' },
  sally: { g: 'S:S a:AE ll:L y:IY', sy: 'Sa·lly' },
  seven: { g: 's:S e:EH v:V e:AH0 n:N', sy: 'se·ven' }, eight: { g: 'eigh:EY t:T', sy: 'eight' }, nine: { g: 'n:N i:AY n:N e:-', sy: 'nine' },
  /* 第一百零二次：三年級 數字 單字〔🔍〕（CMU 美式 字典：Z IH1 R OW0 / W AH1 N / T UW1 / TH R IY1 / F AO1 R / F AY1 V）*/
  zero: { g: 'z:Z e:IH r:R o:OW', sy: 'ze·ro' }, one: { g: 'o:W+AH n:N e:-', sy: 'one' }, two: { g: 't:T w:- o:UW', sy: 'two' }, three: { g: 'th:TH r:R ee:IY', sy: 'three' }, four: { g: 'f:F ou:AO r:RC', sy: 'four' }, five: { g: 'f:F i:AY v:V e:-', sy: 'five' },
  eleven: { g: 'e:IH l:L e:EH v:V e:AH0 n:N', sy: 'e·le·ven' }, twelve: { g: 't:T w:W e:EH l:L v:V e:-', sy: 'twelve' },
  cute: { g: 'c:K+Y u:UW t:T e:-', sy: 'cute' }, small: { g: 's:S m:M a:AO ll:L', sy: 'small' }, young: { g: 'y:Y ou:AH ng:NG', sy: 'young' },
  hungry: { g: 'h:HH u:AH n:NG g:G r:R y:IY', sy: 'hun·gry' }, thirsty: { g: 'th:TH i:ERV r:RC s:S t:T y:IY', sy: 'thirs·ty' },
  sleepy: { g: 's:S l:L ee:IY p:P y:IY', sy: 'slee·py' }, scared: { g: 's:S c:K a:EH r:RC e:- d:D', sy: 'scared' },
  excited: { g: 'e:IH x:K+S c:S i:AY t:T e:AH0 d:D', sy: 'ex·ci·ted' }, hot: { g: 'h:HH o:AA t:T', sy: 'hot' }, cold: { g: 'c:K o:OW l:L d:D', sy: 'cold' },
  teacher: { g: 't:T ea:IY ch:CH e:AH0 r:RC', sy: 'tea·cher' }, cook: { g: 'c:K oo:UH k:K', sy: 'cook' }, farmer: { g: 'f:F a:AA r:RC m:M e:AH0 r:RC', sy: 'far·mer' },
  singer: { g: 's:S i:IH ng:NG e:AH0 r:RC', sy: 'sing·er' }, firefighter: { g: 'f:F i:AY r:RC e:- f:F i:AY gh:- t:T e:AH0 r:RC', sy: 'fire·figh·ter' },
  police: { g: 'p:P o:AH0 l:L i:IY c:S e:-', sy: 'po·lice' }, officer: { g: 'o:AO ff:F i:IH c:S e:AH0 r:RC', sy: 'o·ffi·cer' },
  an: { g: 'a:AH0 n:N', sy: 'an' }, artist: { g: 'a:AA r:RC t:T i:IH s:S t:T', sy: 'ar·tist' },
  dancing: { g: 'd:D a:AE n:N c:S i:IH ng:NG', sy: 'dan·cing' }, drawing: { g: 'd:D r:R aw:AO i:IH ng:NG', sy: 'draw·ing' },
  cooking: { g: 'c:K oo:UH k:K i:IH ng:NG', sy: 'coo·king' }, swimming: { g: 's:S w:W i:IH mm:M i:IH ng:NG', sy: 'swi·mming' },
  sleeping: { g: 's:S l:L ee:IY p:P i:IH ng:NG', sy: 'slee·ping' }, jumping: { g: 'j:JH u:AH m:M p:P i:IH ng:NG', sy: 'jum·ping' },
  writing: { g: 'w:- r:R i:AY t:T i:IH ng:NG', sy: 'wri·ting' }, drinking: { g: 'd:D r:R i:IH n:NG k:K i:IH ng:NG', sy: 'drin·king' },
  laughing: { g: 'l:L au:AE gh:F i:IH ng:NG', sy: 'laugh·ing' }, helping: { g: 'h:HH e:EH l:L p:P i:IH ng:NG', sy: 'hel·ping' },
  shopping: { g: 'sh:SH o:AA pp:P i:IH ng:NG', sy: 'sho·pping' }, painting: { g: 'p:P ai:EY n:N t:T i:IH ng:NG', sy: 'pain·ting' },
  cleaning: { g: 'c:K l:L ea:IY n:N i:IH ng:NG', sy: 'clea·ning' }, learning: { g: 'l:L ea:ERV r:RC n:N i:IH ng:NG', sy: 'lear·ning' },
  studying: { g: 's:S t:T u:AH d:D y:IY i:IH ng:NG', sy: 'stu·dy·ing' }, smiling: { g: 's:S m:M i:AY l:L i:IH ng:NG', sy: 'smi·ling' },
  backyard: { g: 'b:B a:AE ck:K y:Y a:AA r:RC d:D', sy: 'back·yard' }, closet: { g: 'c:K l:L o:AA s:Z e:AH0 t:T', sy: 'clo·set' },
  attic: { g: 'a:AE tt:T i:IH c:K', sy: 'a·ttic' }, cellar: { g: 'c:S e:EH ll:L a:AH0 r:RC', sy: 'ce·llar' },
  nursery: { g: 'n:N u:ERV r:RC s:S e:AH0 r:R y:IY', sy: 'nur·se·ry' }, den: { g: 'd:D e:EH n:N', sy: 'den' },
  pantry: { g: 'p:P a:AE n:N t:T r:R y:IY', sy: 'pan·try' }, family: { g: 'f:F a:AE m:M i:AH0 l:L y:IY', sy: 'fa·mi·ly' },
  guest: { g: 'g:G u:- e:EH s:S t:T', sy: 'guest' }, laundry: { g: 'l:L au:AO n:N d:D r:R y:IY', sy: 'laun·dry' },
  playroom: { g: 'p:P l:L a:EY y:- r:R oo:UW m:M', sy: 'play·room' },
  library: { g: 'l:L i:AY b:B r:R a:EH r:R y:IY', sy: 'li·bra·ry' }, market: { g: 'm:M a:AA r:RC k:K e:IH t:T', sy: 'mar·ket' },
  farm: { g: 'f:F a:AA r:RC m:M', sy: 'farm' }, gym: { g: 'g:JH y:IH m:M', sy: 'gym' }, mall: { g: 'm:M a:AO ll:L', sy: 'mall' },
  museum: { g: 'm:M+Y u:UW s:Z e:IY u:AH0 m:M', sy: 'mu·se·um' }, pool: { g: 'p:P oo:UW l:L', sy: 'pool' },
  theater: { g: 'th:TH e:IY a:AH0 t:T e:AH0 r:RC', sy: 'the·a·ter' }, zoo: { g: 'z:Z oo:UW', sy: 'zoo' },
  bus: { g: 'b:B u:AH s:S', sy: 'bus' }, stop: { g: 's:S t:T o:AA p:P', sy: 'stop' },
  supermarket: { g: 's:S u:UW p:P e:AH0 r:RC m:M a:AA r:RC k:K e:IH t:T', sy: 'su·per·mar·ket' }, movies: { g: 'm:M o:UW v:V ie:IY s:Z', sy: 'mo·vies' },
  bakery: { g: 'b:B a:EY k:K e:AH0 r:R y:IY', sy: 'ba·ke·ry' }, stadium: { g: 's:S t:T a:EY d:D i:IY u:AH0 m:M', sy: 'sta·di·um' },
  bookstore: { g: 'b:B oo:UH k:K s:S t:T o:AO r:RC e:-', sy: 'book·store' }, playground: { g: 'p:P l:L a:EY y:- g:G r:R ou:AW n:N d:D', sy: 'play·ground' },
  dentist: { g: 'd:D e:EH n:N t:T i:IH s:S t:T', sy: 'den·tist' }, convenience: { g: 'c:K o:AH0 n:N v:V e:IY n:N i:Y e:AH0 n:N c:S e:-', sy: 'con·ve·ni·ence' },
  night: { g: 'n:N igh:AY t:T', sy: 'night' },
  egypt: { g: 'E:IY g:JH y:IH p:P t:T', sy: 'E·gypt' }, israel: { g: 'I:IH s:Z r:R a:IY e:AH0 l:L', sy: 'Is·ra·el' },
  russia: { g: 'R:R u:AH ss:SH i:- a:AH0', sy: 'Ru·ssia' }, vietnam: { g: 'V:V i:IY e:EH t:T n:N a:AA m:M', sy: 'Vi·et·nam' },
  australia: { g: 'A:AO u:- s:S t:T r:R a:EY l:L i:Y a:AH0', sy: 'Aus·tra·lia' }, spain: { g: 'S:S p:P ai:EY n:N', sy: 'Spain' },
  brazil: { g: 'B:B r:R a:AH0 z:Z i:IH l:L', sy: 'Bra·zil' }, ireland: { g: 'I:AY r:RC e:- l:L a:AH0 n:N d:D', sy: 'Ire·land' },
  turkey: { g: 'T:T u:ERV r:RC k:K e:- y:IY', sy: 'Tur·key' }, korea: { g: 'K:K o:AH0 r:R e:IY a:AH0', sy: 'Ko·re·a' },
  philippines: { g: 'Ph:F i:IH l:L i:AH0 pp:P i:IY n:N e:- s:Z', sy: 'Phi·li·ppines' }, greece: { g: 'G:G r:R ee:IY c:S e:-', sy: 'Greece' },
  argentina: { g: 'A:AA r:RC g:JH e:AH0 n:N t:T i:IY n:N a:AH0', sy: 'Ar·gen·ti·na' }, sweden: { g: 'S:S w:W e:IY d:D e:AH0 n:N', sy: 'Swe·den' },
  indonesia: { g: 'I:IH n:N d:D o:AH0 n:N e:IY s:ZH i:- a:AH0', sy: 'In·do·ne·sia' }, thailand: { g: 'T:T h:- ai:AY l:L a:AE n:N d:D', sy: 'Thai·land' },
  singapore: { g: 'S:S i:IH n:NG g:G a:AH0 p:P o:AO r:RC e:-', sy: 'Sin·ga·pore' }, new: { g: 'n:N ew:UW', sy: 'new' }, zealand: { g: 'Z:Z ea:IY l:L a:AH0 n:N d:D', sy: 'Zea·land' },
  naruto: { g: 'N:N a:AA r:R u:UW t:T o:OW', sy: 'Na·ru·to' }, lightning: { g: 'L:L igh:AY t:T n:N i:IH ng:NG', sy: 'Light·ning' },
  mcqueen: { g: 'M:M+AH0 c:K Qu:K+W ee:IY n:N', sy: 'Mc·Queen' }, bugs: { g: 'B:B u:AH g:G s:Z', sy: 'Bugs' }, bunny: { g: 'B:B u:AH nn:N y:IY', sy: 'Bu·nny' },
  spongebob: { g: 'S:S p:P o:AH n:N g:JH e:- B:B o:AA b:B', sy: 'Sponge·Bob' }, woody: { g: 'W:W oo:UH d:D y:IY', sy: 'Woo·dy' },
  simba: { g: 'S:S i:IH m:M b:B a:AH0', sy: 'Sim·ba' }, dora: { g: 'D:D o:AO r:R a:AH0', sy: 'Do·ra' }, pac: { g: 'P:P a:AE c:K', sy: 'Pac' },
  snoopy: { g: 'S:S n:N oo:UW p:P y:IY', sy: 'Snoo·py' }, elsa: { g: 'E:EH l:L s:S a:AH0', sy: 'El·sa' }, mario: { g: 'M:M a:AA r:R i:IY o:OW', sy: 'Ma·ri·o' },
  stitch: { g: 'S:S t:T i:IH tch:CH', sy: 'Stitch' },
  hamster: { g: 'h:HH a:AE m:M s:S t:T e:AH0 r:RC', sy: 'ham·ster' }, frog: { g: 'f:F r:R o:AA g:G', sy: 'frog' }, duck: { g: 'd:D u:AH ck:K', sy: 'duck' },
  horse: { g: 'h:HH o:AO r:RC s:S e:-', sy: 'horse' }, pig: { g: 'p:P i:IH g:G', sy: 'pig' }, goat: { g: 'g:G oa:OW t:T', sy: 'goat' }, sheep: { g: 'sh:SH ee:IY p:P', sy: 'sheep' },
  cow: { g: 'c:K ow:AW', sy: 'cow' }, chicken: { g: 'ch:CH i:IH ck:K e:AH0 n:N', sy: 'chi·cken' }, monkey: { g: 'm:M o:AH n:NG k:K e:- y:IY', sy: 'mon·key' },
  panda: { g: 'p:P a:AE n:N d:D a:AH0', sy: 'pan·da' }, lion: { g: 'l:L i:AY o:AH0 n:N', sy: 'li·on' }, tiger: { g: 't:T i:AY g:G e:AH0 r:RC', sy: 'ti·ger' },
  /* 2026-12-14 第一百一十八次 夢想 15 個 新 職業（CMU 美式 字典）*/
  pharmacist: { g: 'ph:F a:AA r:RC m:M a:AH0 c:S i:IH s:S t:T', sy: 'phar·ma·cist' }, zookeeper: { g: 'z:Z oo:UW k:K ee:IY p:P e:AH0 r:RC', sy: 'zoo·kee·per' },
  hairdresser: { g: 'h:HH ai:EH r:RC d:D r:R e:EH ss:S e:AH0 r:RC', sy: 'hair·dre·sser' }, kindergarten: { g: 'k:K i:IH n:N d:D e:AH0 r:RC g:G a:AA r:RC t:T e:AH0 n:N', sy: 'kin·der·gar·ten' },
  architect: { g: 'a:AA r:RC ch:K i:AH0 t:T e:EH c:K t:T', sy: 'ar·chi·tect' }, coach: { g: 'c:K oa:OW ch:CH', sy: 'coach' }, writer: { g: 'w:- r:R i:AY t:T e:AH0 r:RC', sy: 'wri·ter' },
  lawyer: { g: 'l:L aw:AO y:Y e:AH0 r:RC', sy: 'law·yer' }, florist: { g: 'f:F l:L o:AO r:R i:AH0 s:S t:T', sy: 'flo·rist' }, flight: { g: 'f:F l:L igh:AY t:T', sy: 'flight' },
  attendant: { g: 'a:AH0 tt:T e:EH n:N d:D a:AH0 n:N t:T', sy: 'a·tten·dant' }, give: { g: 'g:G i:IH v:V e:-', sy: 'give' }, medicine: { g: 'm:M e:EH d:D i:AH0 c:S i:AH0 n:N e:-', sy: 'me·di·cine' },
  feed: { g: 'f:F ee:IY d:D', sy: 'feed' }, hair: { g: 'h:HH ai:EH r:RC', sy: 'hair' }, children: { g: 'ch:CH i:IH l:L d:D r:R e:AH0 n:N', sy: 'chil·dren' }, fight: { g: 'f:F igh:AY t:T', sy: 'fight' },
  fires: { g: 'f:F i:AY r:RC e:- s:Z', sy: 'fires' }, design: { g: 'd:D e:IH s:Z i:AY g:- n:N', sy: 'de·sign' }, houses: { g: 'h:HH ou:AW s:Z e:IH s:Z', sy: 'hou·ses' },
  pictures: { g: 'p:P i:IH c:K t:CH u:AH0 r:RC e:- s:Z', sy: 'pic·tures' }, sell: { g: 's:S e:EH ll:L', sy: 'sell' }, grow: { g: 'g:G r:R ow:OW', sy: 'grow' },
  vegetables: { g: 'v:V e:EH g:JH e:- t:T a:AH0 b:B l:AH0+L e:- s:Z', sy: 've·ge·ta·bles' }, office: { g: 'o:AO ff:F i:AH0 c:S e:-', sy: 'o·ffice' },
  pharmacy: { g: 'ph:F a:AA r:RC m:M a:AH0 c:S y:IY', sy: 'phar·ma·cy' }, salon: { g: 's:S a:AH0 l:L o:AA n:N', sy: 'sa·lon' }, city: { g: 'c:S i:IH t:T y:IY', sy: 'ci·ty' },
  courtroom: { g: 'c:K ou:AO r:RC t:T r:R oo:UW m:M', sy: 'court·room' }, flower: { g: 'f:F l:L ow:AW e:AH0 r:RC', sy: 'flow·er' }, shop: { g: 'sh:SH o:AA p:P', sy: 'shop' }
};
const VL = 'aeiouy', NAMEV = { a: 'EY', e: 'IY', i: 'AY', o: 'OW', u: 'UW' };
const BKC = { B: 'ㄅ', P: 'ㄆ', M: 'ㄇ', F: 'ㄈ', D: 'ㄉ', T: 'ㄊ', N: 'ㄋ', L: 'ㄌ', K: 'ㄎ', G: 'ㄍ', HH: 'ㄏ', S: 'ㄙ', Z: 'z', JH: 'ㄓ', CH: 'ㄔ', SH: 'ㄕ', TH: 'θ', DH: 'ð', W: 'ㄨ', R: ['ㄖ', 'ㄨ'] /* st:1 ＝ 上下疊、兩個一樣大（老師 Phonics Master 的寫法）；🔒 老師 2026-12-25：不可以把 ㄨ 畫成右上角小字 */, Y: '一', V: 'v', NG: 'ㄥ', ZH: 'ʒ' };
/* 母音：[大, 右上 小（先 唸）]（第六十六次 66 注音積木）*/
const BKV = { OY: ['一', 'ㄛ'] /* 第八十六次 toys：ㄛ一（44 音 字卡；小 的 ㄛ 先 唸）*/, AE: ['ㄚ', 'ㄝ'], EH: ['ㄝ'], IH: ['ㄜ', '一'], AA: ['ㄚ'], AO: ['ㄛ'], AH: ['ㄜ'], IY: ['一'], UW: ['ㄨ'], AY: ['ㄞ'], OW: ['ㄨ', 'ㄜ'], EY: ['一', 'ㄝ'], AW: ['ㄠ', 'ㄝ'], UH: ['ㄜ', 'ㄨ'], ERV: ['ㄜ'], ER: ['ㄜ'] };
/* KK、IPA：[KK, IPA]（phonics/_games.js 的 BKC／BKV；輕 的 母音 AH0 ＝ ə、IY0 ＝ ɪ／i）*/
const KC = { B: ['b', 'b'], P: ['p', 'p'], M: ['m', 'm'], F: ['f', 'f'], D: ['d', 'd'], T: ['t', 't'], N: ['n', 'n'], L: ['l', 'l'], K: ['k', 'k'], G: ['g', 'ɡ'], HH: ['h', 'h'], S: ['s', 's'], Z: ['z', 'z'],
  JH: ['dʒ', 'dʒ'], CH: ['tʃ', 'tʃ'], SH: ['ʃ', 'ʃ'], TH: ['θ', 'θ'], DH: ['ð', 'ð'], W: ['w', 'w'], R: ['r', 'ɹ'], Y: ['j', 'j'], V: ['v', 'v'], NG: ['ŋ', 'ŋ'], ZH: ['ʒ', 'ʒ'], RC: ['r', 'ɹ'], ER0: ['ɚ', 'ɚ'] };
const KV = { OY: ['ɔɪ', 'ɔɪ'], AE: ['æ', 'æ'], EH: ['ɛ', 'ɛ'], IH: ['ɪ', 'ɪ'], AA: ['ɑ', 'ɑː'], AO: ['ɔ', 'ɔː'], AH: ['ʌ', 'ʌ'], AH0: ['ə', 'ə'], IY: ['i', 'iː'], IY0: ['ɪ', 'i'], UW: ['u', 'uː'], AY: ['aɪ', 'aɪ'],
  OW: ['o', 'oʊ'], EY: ['e', 'eɪ'], AW: ['aʊ', 'aʊ'], UH: ['ʊ', 'ʊ'], ERV: ['ɝ', 'ɜ'], ER: ['ɝ', 'ɝ'] };
const kip = p => { const q = p.replace(/[12]/g, ''); return KV[q] || KC[q] || KV[q.replace(/\d/g, '')] || KC[q.replace(/\d/g, '')]; };
const isV = p => p !== 'ER0' && p !== 'RC' && !!BKV[p.replace(/\d/g, '')];
/* 一個 字 ➜ [{l 字母, k 種類, t [方塊]}]；方塊 {t, s(右上 小), c:'v'|'c', st(上下 疊)} */
Object.assign(W, require('./_zy_read.js'));   /* 第一百一十三次：朗讀 比賽 稿 的 字 */
{ const XM = require('./_zy_xmas.js'); Object.keys(XM).forEach(k => { if (!W[k] && !BOOK.W[k]) W[k] = XM[k]; }); }   /* 2026-12-23 第一百四十六次：聖誕卡片 的 字（已經 有 的 不 蓋掉）*/
{ const WL = require('./_zy_wall.js'); Object.keys(WL).forEach(k => { if (!W[k] && !BOOK.W[k]) W[k] = WL[k]; }); }   /* 2026-12-25 第一百五十次：Review 2 班級動態牆 */
{ const SL = require('./_zy_sel.js'); Object.keys(SL).forEach(k => { if (!W[k] && !BOOK.W[k]) W[k] = SL[k]; }); }   /* 2026-12-27 第一百五十次：Review 2「為什麼選這一句」「心情救生卡」*/
{ const LS = require('./_zy_last.js'); Object.keys(LS).forEach(k => { if (!W[k] && !BOOK.W[k]) W[k] = LS[k]; }); }   /* 2026-12-26 第一百五十次：Review 2 最後一句「對寵物說的話」。課本已經有的字（when、white、happy…）一律照課本那一份：when 的 h 是灰色 */
function groups(word) {
  const key = word.toLowerCase().replace(/’/g, "'");
  const B = BOOK.W[key] || (BOOK.WX || {})[key], x = W[key] || (B && { g: B.g, sy: B.sy }), NN = x && x.nn, TL = x && x.tail;
  if (!x) return null;
  const S = x.sy.split('·').map(s => s.replace(/[^A-Za-z']/g, '')); let si = 0, used = 0;
  const G = x.g.split(' ').map(t => { const i = t.indexOf(':'), l = t.slice(0, i), p = t.slice(i + 1), o = { l, P: p === '-' ? [] : p.split('+'), s: si };
    used += l.length; if (S[si] && used >= S[si].length) { si++; used = 0; } return o; });
  return G.map((o, k) => {
    const lo = o.l.toLowerCase(), v = o.P.length && isV(o.P[0]), first = o.P.length ? o.P[0].replace(/\d/g, '') : '';
    const coda = !v && o.P.length && (TL || G.some((q, j) => j < k && q.s === o.s && q.P.length && isV(q.P[0])));
    let cls = o.l === "'" ? 'apo' : !o.P.length ? 'x' : v ? (!NN && lo.length === 1 && NAMEV[lo] === first ? 'nm' : 'v') : (lo.length > 1 && lo[0] !== lo[1] && /^(th|sh|ch|ng|wh|ck)$/.test(lo) ? 'dg' : 'c');
    if (cls === 'v' && !/^[aeiouy]+$/.test(lo)) cls = 'v';   /* 字母 是 子音 但 唸 母音（K 的 ㄝ一）*/
    const T = o.P.map((p, j) => Object.assign(tile(p, j), { kk: kip(p)[0], ipa: kip(p)[1] }));
    function tile(p, j) { const b = p.replace(/\d/g, '');
      if (p === 'RC' || p === 'ER0') return { t: 'ㄦ', c: 'c' };
      if (BKV[b]) return { t: BKV[b][0], s: BKV[b][1] || '', c: 'v' };
      const z = BKC[b]; if (!z) throw new Error('沒有 注音：' + word + ' ' + b);
      let cd = coda || (j > 0 && v) || (j > 0 && o.P.slice(0, j).some(isV));
      /* 2026-12-19 第一百三十一次 老師 選 甲：n 後面 沒有 母音 聲音 ＝ ㄋ~（pen、panda、corn）；後面 接 母音 ＝ ㄋ（banana）——不管 音節 怎麼 切 */
      if (b === 'N') { let nx = o.P[j + 1]; for (let q = k + 1; !nx && q < G.length; q++) nx = G[q].P[0]; cd = !(nx && (isV(nx) || nx === 'ER0')); }
      if (cd) { if (b === 'L') return { t: 'ㄛ', c: 'c' }; if (b === 'R') return { t: 'ㄦ', c: 'c' };
        return { t: Array.isArray(z) ? z[0] : z, s: { B: '〃', P: '〃', D: '〃', T: '〃', G: '〃', K: '〃', M: '~', N: '~' }[b] || '', c: 'c' }; }
      return Array.isArray(z) ? { t: z[0], s: z[1], c: 'c', st: 1 } : { t: z, c: 'c' }; }
    return { l: o.l, k: cls, t: T, s: o.s };
  });
}
/* 拼字 一定 要 跟 原本 的 字 一樣（大小寫 照 原本）*/
function zy(word) {
  const w = word.replace(/’/g, "'"), lo = w.toLowerCase();
  let key = lo; if (lo === "'s" && arguments[1] === 's') key = "'s.s";
  const g = groups(key); if (!g) return null;
  let i = 0; const out = g.map(o => { const l = w.substr(i, o.l.length); i += o.l.length; return Object.assign({}, o, { l: l.replace(/'/g, '’') }); });
  if (out.map(o => o.l).join('').replace(/’/g, "'").toLowerCase() !== lo) throw new Error('拼字 對不上：' + word + ' ' + out.map(o => o.l).join(''));
  /* 第一百零六次（夢想）➜ 第一百零七次 老師：全站 st 的 t ＝ ㄉ（s 後面 的 t 不 送氣）；字尾 st（fast、best）照舊 ㄙ ㄊ〃（t 有 〃 ＝ 字尾，不改）*/
  if (OPT.stD) out.forEach((o, k) => { const pv = out[k - 1]; if (k && /^t$/i.test(o.l) && pv && /^s$/i.test(pv.l) && o.t[0] && o.t[0].t === 'ㄊ' && !o.t[0].s) o.t = [Object.assign({}, o.t[0], { t: 'ㄉ' })].concat(o.t.slice(1)); });
  return out;
}
const OPT = { stD: true };   /* 2026-12-12 第一百零七次 老師 1(2)：全站 st 的 t ＝ ㄉ（以前 只有 夢想）*/
module.exports = { zy, W, OPT };
