/* 第九十三次：三、四年級 複習／成長測驗 的「聽 開頭 的 音」題目，每 一個 字 都 有 聲音（檔案 在、真的 有 聲音）。
   node tools/verify_fs93.js */
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const R=path.join(__dirname,'..');let bad=[],n=0;
function load(f){const w={};const s=fs.readFileSync(f,'utf8');new Function('window',s)(w);return w}
const akey=s=>String(s).replace(/[’]/g,"'").replace(/[=＝≠➜→⇒…＿_　]+/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
function loud(f){const r=spawnSync('ffmpeg',['-hide_banner','-i',f,'-af','volumedetect','-f','null','-'],{encoding:'utf8'});const m=/max_volume: (-?[\d.]+)/.exec(r.stderr);const d=/Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr);return {mx:m?+m[1]:-99,du:d?+d[3]+60*d[2]:0}}
function check(site,words,maps){const A={};maps.forEach(m=>Object.assign(A,m));words.forEach(w=>{n++;const k=akey(w);let f=null;
  if(A.M[k])f='audio/m1/'+A.M[k][0];else if(A.E[k])f='audio/'+A.E[k][0];else if(A.W&&A.W[k])f='audio/w/'+A.W[k][0];
  if(!f){bad.push(site+' '+w+'：沒有 音檔');return}const p=path.join(R,site,f);if(!fs.existsSync(p)){bad.push(site+' '+w+'：檔案 不在 '+f);return}
  const L=loud(p);if(L.mx<-24||L.du<0.1)bad.push(site+' '+w+'：沒有 聲音 '+JSON.stringify(L))})}
function maps(site){const M=load(path.join(R,site,'audio/m1/aud.js')),E=load(path.join(R,site,'audio/aud.js'));let W={};const wf=path.join(R,site,'audio/w/aud.js');if(fs.existsSync(wf))W=load(wf).ENAUDW||{};return [{M:M.ENAUDM||{},E:E.ENAUD||{},W:Object.assign({},E.ENAUDW||{},W)}]}
// 四年級：M1（W1）、n1（字首音 氣球 的 單字）
const MD=require('../midterm/_data.js');const w4=new Set();
const src=fs.readFileSync(path.join(R,'midterm/_data.js'),'utf8');const W1=eval(/const W1 = (\[[\s\S]*?\]);/.exec(src)[1]);W1.forEach(r=>w4.add(r[0]));
const PL=require('../midterm/_pool.js');(PL.NB&&PL.NB.N1||[]).forEach(r=>{if(r[1]==='L')w4.add(r[2])});
check('midterm',[...w4],maps('midterm'));
// 三年級：q1 打地鼠（PH）、成長測驗 開頭 的 音（GTW）
const s3=fs.readFileSync(path.join(R,'g3mid/_data.js'),'utf8');const w3=new Set();
eval(/var PH = (\[[\s\S]*?\]);/.exec(s3)[1]).forEach(r=>w3.add(r[0]));
const gt=fs.readFileSync(path.join(R,'g3mid/_gt_data.js'),'utf8');const gw=/GTW\s*=\s*(\{[\s\S]*?\});/.exec(gt);if(gw)Object.keys(eval('('+gw[1]+')')).forEach(k=>w3.add(k));
check('g3mid',[...w3],maps('g3mid'));
console.log((bad.length?bad.join('\n')+'\n':'')+(bad.length?'❌':'✅')+' 聽 開頭 的 音：'+n+' 個 字，失敗 '+bad.length+'（四年級 '+w4.size+'、三年級 '+w3.size+'）');process.exit(bad.length?1:0);
