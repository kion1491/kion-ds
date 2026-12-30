// 선택 막대가 마지막 줄과 쪽 번호를 가리지 않는다
const { launch, DEMO, axe, finish } = require('./browser.cjs');
(async()=>{const b=await launch();let bad=0;
for(const[n,w,h]of[['p',390,844],['ps',375,667],['tab',820,1180],['d',1440,844],['ds',1280,560]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<900,isMobile:w<500});const p=await c.newPage();await p.goto(DEMO+'?frame=screen-tasks');await p.waitForTimeout(400);await p.getByRole('checkbox',{name:'로그인 화면 문구 다듬기 선택'}).click();await p.waitForTimeout(300);
const top=await p.locator('[data-kion=action-bar]').boundingBox();
await p.evaluate(()=>{for(const e of document.querySelectorAll('*'))if(e.scrollHeight>e.clientHeight+4)e.scrollTop=99999;scrollTo(0,99999)});await p.waitForTimeout(300);
const bar=await p.locator('[data-kion=action-bar]').boundingBox(),pg=await p.locator('[data-kion=pagination]').boundingBox();
const last=await p.evaluate(()=>{const c=[...document.querySelectorAll('[role=checkbox],input[type=checkbox]')].filter(e=>(e.getAttribute('aria-label')||'').includes('도움말'))[0];const r=(c.closest('tr,li,[role=row]')||c.parentElement).getBoundingClientRect();return{y:r.y,b:r.bottom,h:r.height}});
const ok=top.y+top.height<=h&&last.h>=36&&last.b<=bar.y+1&&bar.y+bar.height<=pg.y+1;if(!ok)bad++;console.log(ok?'ok':'FAIL',n,'막대',Math.round(top.y),'→',Math.round(bar.y),'마지막 줄 끝',Math.round(last.b),'높이',Math.round(last.h),'쪽 번호',Math.round(pg.y))}
await b.close();finish('action-bar',bad)})()
