/* 截圖 老師 專區（假 資料）：node review2/_shot_t.js 輸出資料夾 */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const src=fs.readFileSync(path.join(__dirname,'_verify_85.js'),'utf8'); const a0=src.indexOf('const FAKE = ')+13, a1=src.indexOf('\nconst CH'); const FAKE=eval('('+src.slice(a0,a1).trim().replace(/;$/,'')+')');
const CH = { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'black and white', lk: 'bones', cn: 'play ball' };
const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
 for(const [W,H] of [[1180,820],[820,1180]]){const ctx=await b.newContext({viewport:{width:W,height:H}});
  await ctx.route('**/*', r => /score\/url\.js|live\/fb\.js|googleapis|firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
  await ctx.addInitScript("addEventListener('DOMContentLoaded', " + FAKE.toString() + ")");
  const p=await ctx.newPage();const now = Date.now(), sat = Date.parse('2026-12-12T15:00:00+08:00'), mon = Date.parse('2026-12-08T10:00:00+08:00');
  await p.goto('file://'+path.join(__dirname,'teacher.html')); await p.waitForTimeout(400);
  await p.evaluate(({ CH, sat, mon }) => { const ln = n => ({ n, en: 'My name is Ken.', tot: 90 - n*6, acc: 100-n*5, spd: 60, cpm: 20, sec: 15, miss: n-1, h: n === 2 ? { cap: 1 } : {} });
      const sp = n => ({ n, en: 'I have a dog.', tot: 84-n*3, pr: 86, in: 78, it: [['發音', 3, '很 清楚'], ['語調', 2, '句尾 往下']], weak: n === 3 ? ['dog'] : [], miss: [] });
      sessionStorage.setItem('__mem', JSON.stringify({ rooms: { '9402': {
        r2: { w1: { m: ['40205'], c: CH, seed: 3, sc: 85, t: sat, ok: 1, fx: 4 }, w2: { m: ['40207'], c: Object.assign({}, CH, { pet: 'cat' }), seed: 1, sc: 70, t: mon, ok: 0 } },
        r2d: { '40205': { a: { t: sat, home: 1, mode: 1, ch: CH, st: 85, ok: 1, fx: 4, ty: { tot: 86, ln: [ln(1), ln(2), ln(3),ln(4),ln(5),ln(6)] }, sp: { tot: 84, ln: [sp(1), sp(2), sp(3),sp(4),sp(5),sp(6)] } } },
               '40207': { b: { t: mon, home: 0, mode: 1, ch: CH, st: 70, ok: 0, ty: { tot: 66, ln: [ln(1)] }, sp: { tot: 72, ln: [sp(1)] } } } },
        r2a: { '40205': { 1: { a: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=', s: 84, en: 'My name is Ken.', t: sat } } } } } })); }, { CH, sat, mon });
  await p.reload(); await p.waitForTimeout(400); await p.evaluate('(' + FAKE.toString() + ')()'); await p.evaluate(() => pick('402')); await p.waitForTimeout(800);
  await p.screenshot({path:path.join(OUT,'T_'+W+'.png'),fullPage:true});
  await p.click('.kp>div:nth-child(3)');await p.waitForTimeout(5200);await p.screenshot({path:path.join(OUT,'TX_'+W+'.png')});await p.click('#ex127 [data-a=x]');
  await p.evaluate(()=>open1('40205'));await p.waitForTimeout(1500);await p.evaluate(()=>T127.play(1));await p.waitForTimeout(1800);
  await p.screenshot({path:path.join(OUT,'T1_'+W+'.png')});
  for(const y of [700,1400,2100]){await p.evaluate((y)=>{document.getElementById('ov').scrollTop=y},y);await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,'T'+y+'_'+W+'.png')});}
  await ctx.close();}
 await b.close();})();
