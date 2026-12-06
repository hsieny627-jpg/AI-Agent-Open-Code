/* 第七十四次：⚔️ 左右 對戰／自然 發音 25 題／第三、四課 25 題 超過 10 題 被 伺服器 退回 ＝ 修好 了 嗎？（只 印 失敗）*/
const SC=require('./_calc.js'),fs=require('fs');let n=0,f=0;const ok=(c,m)=>{n++;if(!c){f++;console.log('✗ '+m)}};
const Q=k=>Array.from({length:k},(_,i)=>[i%3?1:0,0,3,0,0.5,i]);const now=Date.now();
const R=(set,m,k)=>SC.clean({id:set[1]==='4'?'40905':'31105',set,m,qs:Q(k),u:'t'+k,t:now,name:'x'},now);
ok(!R('g3gm_vs-q1','q',30),'q 30 題 本來 就 會 被 退（證明 原因）');
ok(R('g3gm_vs-q1','g',30),'⚔️ g 30 題 收');ok(R('g3gm_vs-xl34-x25_ef','g',45),'⚔️ 主題 g 45 題 收');
ok(R('g3gm_ph-c25','g',25),'自然發音 25 題 收');ok(R('g3gm_l34-x25','g',25),'第三、四課 25 題 收');ok(R('g4gm_l34-x25','g',25),'四年級 25 題 收');
ok(R('g3gm_vs-q1','q',8),'10 題 以內 照舊 q');
const r=R('g3gm_vs-q1','g',30);ok(r&&r.acc===67&&r.n===30,'正確率 照算（'+(r&&r.acc)+'）');
/* 網頁 裡 的 程式 */
const has=(p,s)=>ok(fs.readFileSync(p,'utf8').includes(s),p+' 缺 '+s);
has('vs/index.html',"sd.Q.length > 10 ? 'g' : 'q'");has('score/_client.js',"r.m==='q'&&r.qs&&r.qs.length>10");
for(const p of ['phonics/games.html','phonics/map.html','phonics/map2.html','phonics/map3.html','phonics/sounds.html','phonics/sounds2.html'])has(p,"g.Q.length>10?'g':'q'");
for(const p of ['g3l34/index.html','g4l34/index.html','g4l3/index.html'])has(p,"G.rec.length>10?'g':'q'");
/* 網頁 裡 還有 沒有 別的 m:'q' 送 一大串 */
console.log((f?'❌ ':'✅ ')+'第七十四次 成績 送出 '+n+' 項 '+f+' 個 失敗');process.exit(f?1:0);
