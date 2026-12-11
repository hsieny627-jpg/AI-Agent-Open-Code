/* dream/_jobs.js — 🎰 夢想 拉霸機 的 20 個 夢想 職業（2026-12-11 第一百零五次 預覽；研究 dream/研究_兒童夢想職業.md）
 * 每 個：en 英文、zh 中文、ic 圖示、can 會做（甲：I can ___.）、ing 正在做（乙：I'm ___.）、at 地點（乙）、ev 研究 證據（哪 幾 份 調查 前 10 名）
 * 老師 說「同意」以前 只 用 在 預覽 頁 listen/2026-12-11_B/ */
var DREAM = [
  { en: 'baseball player', zh: '棒球 選手', ic: '⚾', can: 'play baseball', canz: '打 棒球', ing: 'playing baseball', ingz: '正在 打 棒球', at: 'in the stadium', atz: '在 球場', ev: 'JP（野球）＋TW KR UK（運動員）' },
  { en: 'soccer player', zh: '足球 選手', ic: '⚽', can: 'play soccer', canz: '踢 足球', ing: 'playing soccer', ingz: '正在 踢 足球', at: 'in the stadium', atz: '在 球場', ev: 'JP（サッカー）＋TW KR UK（運動員）' },
  { en: 'basketball player', zh: '籃球 選手', ic: '🏀', can: 'play basketball', canz: '打 籃球', ing: 'playing basketball', ingz: '正在 打 籃球', at: 'in the gym', atz: '在 體育館', ev: 'TW KR UK（運動員）' },
  { en: 'doctor', zh: '醫生', ic: '🩺', can: 'help sick people', canz: '幫助 生病 的 人', ing: 'helping a sick boy', ingz: '正在 幫助 一個 生病 的 男孩', at: 'in the hospital', atz: '在 醫院', ev: 'KR JP UK CN' },
  { en: 'teacher', zh: '老師', ic: '🧑‍🏫', can: 'teach English', canz: '教 英文', ing: 'teaching English', ingz: '正在 教 英文', at: 'in the classroom', atz: '在 教室', ev: 'KR JP UK CN' },
  { en: 'YouTuber', zh: 'YouTuber（影片 創作者）', ic: '📹', can: 'make funny videos', canz: '做 好笑 的 影片', ing: 'making a video', ingz: '正在 做 一部 影片', at: 'in my room', atz: '在 我的 房間', ev: 'TW KR JP UK' },
  { en: 'esports player', zh: '電競 選手', ic: '🎮', can: 'play video games', canz: '玩 電玩', ing: 'playing a video game', ingz: '正在 玩 電玩', at: 'on the stage', atz: '在 舞台 上', ev: 'TW' },
  { en: 'baker', zh: '麵包 糕點 師', ic: '🧁', can: 'bake cakes', canz: '烤 蛋糕', ing: 'baking a cake', ingz: '正在 烤 一個 蛋糕', at: 'in the bakery', atz: '在 麵包店', ev: 'TW JP KR' },
  { en: 'cook', zh: '廚師', ic: '🍳', can: 'cook noodles', canz: '煮 麵', ing: 'cooking noodles', ingz: '正在 煮 麵', at: 'in the kitchen', atz: '在 廚房', ev: 'KR UK CN' },
  { en: 'artist', zh: '畫家', ic: '🎨', can: 'draw pictures', canz: '畫 圖', ing: 'drawing a picture', ingz: '正在 畫 一幅 圖', at: 'in the park', atz: '在 公園', ev: 'UK CN' },
  { en: 'cartoonist', zh: '漫畫家', ic: '✏️', can: 'draw comics', canz: '畫 漫畫', ing: 'drawing comics', ingz: '正在 畫 漫畫', at: 'in my room', atz: '在 我的 房間', ev: 'JP KR' },
  { en: 'singer', zh: '歌手', ic: '🎤', can: 'sing songs', canz: '唱 歌', ing: 'singing a song', ingz: '正在 唱 一首 歌', at: 'on the stage', atz: '在 舞台 上', ev: 'JP UK CN' },
  { en: 'dancer', zh: '舞者', ic: '💃', can: 'dance', canz: '跳舞', ing: 'dancing', ingz: '正在 跳舞', at: 'on the stage', atz: '在 舞台 上', ev: 'UK CN' },
  { en: 'vet', zh: '獸醫', ic: '🐶', can: 'help sick animals', canz: '幫助 生病 的 動物', ing: 'helping a sick dog', ingz: '正在 幫助 一隻 生病 的 狗', at: 'in the animal hospital', atz: '在 動物 醫院', ev: 'TW UK' },
  { en: 'scientist', zh: '科學家', ic: '🔬', can: 'do experiments', canz: '做 實驗', ing: 'doing an experiment', ingz: '正在 做 一個 實驗', at: 'in the lab', atz: '在 實驗室', ev: 'UK CN JP' },
  { en: 'astronaut', zh: '太空人', ic: '🚀', can: 'fly to the moon', canz: '飛 到 月球', ing: 'flying to the moon', ingz: '正在 飛 到 月球', at: 'in space', atz: '在 太空', ev: 'CN（LEGO）' },
  { en: 'police officer', zh: '警察', ic: '👮', can: 'help people', canz: '幫助 人', ing: 'helping people', ingz: '正在 幫助 人', at: 'in the street', atz: '在 街上', ev: 'UK CN' },
  { en: 'nurse', zh: '護理師', ic: '🏥', can: 'take care of sick people', canz: '照顧 生病 的 人', ing: 'taking care of a sick girl', ingz: '正在 照顧 一個 生病 的 女孩', at: 'in the hospital', atz: '在 醫院', ev: 'JP UK CN' },
  { en: 'engineer', zh: '工程師', ic: '🛠️', can: 'build robots', canz: '做 機器人', ing: 'building a robot', ingz: '正在 做 一個 機器人', at: 'in the lab', atz: '在 實驗室', ev: 'UK' },
  { en: 'pilot', zh: '飛行員', ic: '✈️', can: 'fly a plane', canz: '開 飛機', ing: 'flying a plane', ingz: '正在 開 飛機', at: 'in the sky', atz: '在 天空', ev: 'UK CN' }
];
if (typeof module !== 'undefined') module.exports = DREAM;
