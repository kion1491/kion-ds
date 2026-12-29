// 카탈로그의 모든 메뉴와 예시 화면이 열린다
const { launch, DEMO, axe, finish } = require('./browser.cjs');
(async()=>{let fail=0;const b=await launch();
for(const[n,w,h]of[['desktop',1440,844],['phone',390,844]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<500,isMobile:w<500});const p=await c.newPage();const errs=[],net=[];
p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>['error','warning'].includes(m.type())&&errs.push(m.text()));p.on('request',r=>/^https?:/.test(r.url())&&net.push(r.url()));
await p.goto(DEMO);await p.waitForTimeout(600);
const src=require('node:fs').readFileSync(require('node:path').resolve(__dirname,'../demo/main.tsx'),'utf8');const parts=eval(src.match(/const PARTS = (\[.*?\]);/s)[1]);
let ok=0;const bad=[];
for(const x of parts){try{
 if(w<500){await p.locator('header').getByRole('button',{name:'메뉴 열기'}).tap({timeout:3000});await p.waitForTimeout(400)}
 await p.locator(w<500?'[role=dialog]':'nav,aside').getByText(x,{exact:true}).first().click({timeout:3000});await p.waitForTimeout(w<500?500:250);
 const r=await p.evaluate(id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return{y:b.y,h:b.height,vh:innerHeight,dlg:!!document.querySelector('[role=dialog]')}},x);
 (r&&r.h>20&&r.y<r.vh&&r.y+r.h>0)?ok++:bad.push([x,r])}catch(e){bad.push([x,String(e).split('\n')[0]])}}
console.log(n,'메뉴',ok+'/'+parts.length,JSON.stringify(bad));
for(const s of['업무','대시보드','일정','설정']){await p.evaluate(s=>location.hash=s,s);await p.waitForTimeout(300);console.log(' ',s,await p.locator('h1').first().innerText(),await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth))}
await p.evaluate(()=>location.hash='');await p.waitForTimeout(300);
for(const i of[1,2,0]){await p.locator('header').getByRole('radio').nth(i).click({timeout:3000}).catch(async()=>{let fail=0;await p.locator('header [data-kion=segmented-control] button').nth(i).click({timeout:3000}).catch(e=>errs.push('mode '+i))});await p.waitForTimeout(150);console.log('  모드',i,await p.evaluate(()=>document.documentElement.dataset.theme+' '+getComputedStyle(document.body).backgroundColor))}
fail+=bad.length+errs.length+net.length;console.log('  오류',errs.length,errs.slice(0,3),'외부 요청',[...new Set(net)].slice(0,5))}
await b.close();finish('catalog',fail)})()
