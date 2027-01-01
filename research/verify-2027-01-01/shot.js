const p=require('/Users/saburo.hasegawa/.openclaw/workspace/pet-funeral-navi-src/node_modules/puppeteer');const B='http://localhost:18973';
(async()=>{const b=await p.launch({headless:true});const g=await b.newPage();await g.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
await g.setRequestInterception(true);g.on('request',r=>r.url().startsWith(B)||r.url().startsWith('data:')?r.continue():r.abort());
for(const [u,n,h] of [['/cost/repair-price/','rp',4200],['/company/kurashi-market/','km',1800],['/guide/subsidy/','sb',1500],['/area/nerima/','ne',300],['/guide/cleaning-failure/','cf',300],['/guide/cleaning-estimate/','ce',300],['/guide/leak-after-cleaning/','la',300],['/guide/kurashi-market-cleaning/','kc',300],['/guide/kurashi-market-installation/','ki',300],['/area/tachikawa/','ta',300]]){
await g.goto(B+u,{waitUntil:'load'});console.log(u,await g.title(),await g.evaluate(()=>document.documentElement.scrollWidth));
await g.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}});await new Promise(r=>setTimeout(r,800));
if(n=='rp')console.log('table overflow',await g.evaluate(()=>[...document.querySelectorAll('table')].map(t=>t.scrollWidth+'/'+t.parentElement.clientWidth).join(' ')));
if(h>300)await g.screenshot({path:__dirname+'/'+n+'.png',clip:{x:0,y:0,width:390,height:h},captureBeyondViewport:true});}
await b.close()})()
