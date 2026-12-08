/* 2026-12-08 第八十三次（老師：第二次 以後 的 任何 學習 遊戲（包含 25 題 闖關）一次 10 題）── 共用「第幾次」小程式
   第 N 次 ＝ 同一天（在家）／同一場 現場任務（教室）同一個 任務 做完 第 1 次 以後 再 做 ＝ 第 2 次 …（這台 平板 記：localStorage rnd_任務_5碼）。
   第 2 次 以後：10 題、不 演 闖關 前 的 秒懂 動畫、前面（最多 5 題）＝ 上一次 答錯 的 那 一關 換 一題（同 一關 ＝ 同 一種 考法；先 出 沒 做過 的），其他 ＝ 還沒 做過 的 題目。 */
exports.js = `
var RND={N:10,WMAX:5,
 day:function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},
 k:function(t,id){return 'rnd_'+t+'_'+(id||'0')},
 get:function(t,id){var z={d:RND.day(),n:0,h:[],w:[]};try{var v=JSON.parse(localStorage.getItem(RND.k(t,id))||'null');if(!v||v.d!==z.d||!v.n)return z;v.h=v.h||[];v.w=v.w||[];return v}catch(e){return z}},
 done:function(t,id,o,w){var v=RND.get(t,id);v.n++;v.h.push(o);v.h=v.h.slice(-9);v.w=(w||[]).slice(0,20);try{localStorage.setItem(RND.k(t,id),JSON.stringify(v))}catch(e){}return v},
 sh:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a},
 /* P[關] ＝ 這一關 可以 出 的 題目 代號；W ＝ 上一次 答錯 的 [關, 代號]；seen(關,代號) ＝ 做過 了；cap[關] ＝ 這一關 最多 幾題 ➜ [[關, 代號, 1 ＝ 上次 錯 的 換 一題]] */
 pick:function(P,W,seen,cap){var out=[],used={},cnt={},has=function(l,k){return used[l+':'+k]},add=function(l,k,r){used[l+':'+k]=1;cnt[l]=(cnt[l]||0)+1;out.push([l,k,r])},
   srt=function(l,L){L=RND.sh(L);return L.filter(function(k){return !seen(l,k)}).concat(L.filter(function(k){return seen(l,k)}))},full=function(l){return cap&&cap[l]!=null&&(cnt[l]||0)>=cap[l]};
  var WK={};(W||[]).forEach(function(w){WK[w[0]+':'+w[1]]=1});
  (W||[]).forEach(function(w){if(out.length>=RND.WMAX)return;var l=w[0];if(!P[l]||!P[l].length||full(l))return;var L=srt(l,P[l].filter(function(k){return !WK[l+':'+k]&&!has(l,k)}));if(!L.length)L=srt(l,P[l].filter(function(k){return k!==w[1]&&!has(l,k)}));var k=L.length?L[0]:w[1];if(has(l,k))return;add(l,k,1)});
  var ord=RND.sh(P.map(function(_,i){return i}).filter(function(i){return P[i]&&P[i].length})),g=0;
  while(out.length<RND.N&&g++<60){var mv=0;ord.forEach(function(l){if(out.length>=RND.N||full(l)||(cnt[l]||0)>=g)return;var L=srt(l,P[l].filter(function(k){return !has(l,k)}));L=L.filter(function(k){return !WK[l+':'+k]}).concat(L.filter(function(k){return WK[l+':'+k]}));if(!L.length)return;add(l,L[0],0);mv=1});if(!mv)break}
  var by=function(a,b){return a[0]-b[0]};return out.filter(function(o){return o[2]}).sort(by).concat(out.filter(function(o){return !o[2]}).sort(by))},
 /* 結束 頁 最 上面：第 N 次＋跟 自己 上一次 比（只 寫 正向 的 話）*/
 head:function(rn,pv,sc){if(!rn||rn<2)return '';var d=pv==null?null:Math.round((sc-pv)*10)/10;
  return '<div class="rndh">🔁 第 '+rn+' 次 挑戰（10 題）'+(d==null?'':'<br><span>上一次 <b>'+pv+'</b> 分 ➜ 這一次 <b>'+sc+'</b> 分　'+(d>0?'<em class="up">📈 進步 ＋'+d+' 分！</em>':d===0?'<em>🛡 保持 住 了！</em>':'<em>💪 再 試 一次，錯 的 會 先 出 給 你 練</em>')+'</span>')+'</div>'},
 ban:function(rn,nr,cb){if(window.__NOGO||window.__NORNDB){cb();return}var b=document.createElement('div');b.className='rndb';b.innerHTML='🔁 第 '+rn+' 次 挑戰：10 題<small>'+(nr?'前面 '+nr+' 題 ＝ 上次 錯 的 題型 換 一題':'都 是 還沒 做過 的 題目')+'</small><small>不 看 動畫，直接 開始！</small>';document.body.appendChild(b);setTimeout(function(){b.remove()},3300);setTimeout(cb,2500)},
 tag:function(){return '<span class="rndt">🔁 上次 錯 的 題型</span>'}};
`;
exports.css = `.rndh{margin:8px auto 12px;max-width:820px;padding:12px 18px;border-radius:18px;background:linear-gradient(135deg,#3B2A7A,#5B3FB0);color:#fff;font-size:30px;font-weight:900;line-height:1.5;text-align:center;box-shadow:0 0 0 3px #FFD54A}
.rndh span{font-size:26px;font-weight:700}.rndh b{color:#FFD54A}.rndh em{font-style:normal;display:inline-block;padding:2px 10px;border-radius:12px;background:#ffffff22}.rndh em.up{background:#2BD46A;color:#06301A}
.rndt{display:inline-block;margin-left:8px;padding:2px 10px;border-radius:12px;background:#7B4BD6;color:#fff;font-size:18px;font-weight:900;vertical-align:middle}
.rndb{position:fixed;left:50%;top:14%;transform:translateX(-50%);z-index:9999;padding:18px 30px;border-radius:22px;background:#3B2A7A;color:#fff;font-size:34px;font-weight:900;text-align:center;line-height:1.5;box-shadow:0 0 0 4px #FFD54A,0 10px 40px #0008;animation:rndb 3.2s ease forwards;pointer-events:none}
.rndb small{display:block;font-size:24px;font-weight:700;color:#FFE9A8}
@keyframes rndb{0%{opacity:0;transform:translate(-50%,-20px) scale(.9)}10%,82%{opacity:1;transform:translate(-50%,0) scale(1)}100%{opacity:0;transform:translate(-50%,-10px)}}`;
