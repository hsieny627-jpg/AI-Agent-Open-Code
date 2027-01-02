// 舊主角：從骨架讀到的身材，跟原本寫死的數字一樣嗎？
var fs=require('fs'); var P=process.argv[2], L=process.argv.slice(3);
L.forEach(function(n){ var b=fs.readFileSync(P+n+'r.bin'), k=b.readUInt32LE(0), h=JSON.parse(b.slice(4,4+k).toString('utf8')), z={};
 h.bones.forEach(function(q){ z[q[0]]=q; });
 var f=function(q){ return q.slice(2,5).map(function(x){return (+x).toFixed(4);}).join(',')+' | 轉 '+q.slice(5,9).map(function(x){return (+x).toFixed(4);}).join(','); };
 console.log(n,'soft',h.soft,'bones',h.bones.length);
 ['hips','spine','chest','uchest','shL','uaL','laL','haL','shR','uaR'].forEach(function(k){ console.log('  ',k,f(z[k])); });
 var len=function(q){ return Math.sqrt(q[2]*q[2]+q[3]*q[3]+q[4]*q[4]).toFixed(4); };
 console.log('   上臂',len(z.laL),'前臂',len(z.haL),'肩膀',[2,3,4].map(function(i){return (z.shL[i]+z.uaL[i]).toFixed(4);}).join(','));
});
