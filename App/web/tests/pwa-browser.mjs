// Uses a local production test server; simulates install events without installing an OS app.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const { base, cookie } = JSON.parse(readFileSync(process.env.CONTEXT_UI_FIXTURE, 'utf8'));
assert.equal(new URL(base).hostname, '127.0.0.1');
const info = await (await fetch((process.env.CHROME_DEBUG_URL || 'http://127.0.0.1:9333') + '/json/version')).json();
const ws = new WebSocket(info.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { const p = pending.get(m.id);clearTimeout(p.timer);pending.delete(m.id);if(m.error)p.reject(Error(m.error.message));else p.resolve(m.result); } };
function send(method, params = {}, sessionId) { return new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(Error('Timeout '+method));},15000);pending.set(n,{resolve,reject,timer});ws.send(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})}));}); }
const { browserContextId } = await send('Target.createBrowserContext');
try {
  const { targetId } = await send('Target.createTarget',{url:'about:blank',browserContextId});
  const { sessionId } = await send('Target.attachToTarget',{targetId,flatten:true});
  const cdp=(m,p={})=>send(m,p,sessionId);
  await cdp('Page.enable');
  const run=async expression=>{const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
  const wait=async expression=>{for(let n=0;n<100;n++){if(await run(expression))return;await new Promise(r=>setTimeout(r,100));}throw Error('Not reached: '+expression);};
  const click=text=>run(`(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(text)});if(!e||e.disabled)throw Error('button unavailable');e.click();})()`);
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await cdp('Page.navigate',{url:base+'/'});
  await wait("!!document.querySelector('[data-install-invite]')");
  const strip = await run("(()=>{const e=document.querySelector('[data-install-invite]');return {position:getComputedStyle(e).position,height:e.getBoundingClientRect().height,bottom:e.getBoundingClientRect().bottom,mainTop:document.querySelector('main').getBoundingClientRect().top,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth}})()");
  assert.equal(strip.position,'static'); assert.ok(strip.height<=72); assert.ok(strip.mainTop>=strip.bottom); assert.equal(strip.overflow,false);
  assert.ok(await run("document.querySelector('h1').textContent.includes('Personas + IA,') && document.querySelector('h1').textContent.includes('creando juntas')"));
  const welcomeShot=await cdp('Page.captureScreenshot',{format:'png'});
  writeFileSync(path.join(process.env.PI_SCRATCH_DIR,'pwa-subtle-welcome.png'),Buffer.from(welcomeShot.data,'base64'));
  await cdp('DOM.enable'); await cdp('CSS.enable');
  const doc = await cdp('DOM.getDocument');
  const cta = await cdp('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'.install-cta'});
  assert.ok(cta.nodeId, 'branded CTA exists');
  await cdp('CSS.forcePseudoState',{nodeId:cta.nodeId,forcedPseudoClasses:['active']});
  await wait("Math.abs(new DOMMatrix(getComputedStyle(document.querySelector('.install-cta')).transform).m42-3)<0.1");
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await wait("matchMedia('(prefers-reduced-motion: reduce)').matches && getComputedStyle(document.querySelector('.install-cta')).transform==='none'");
  await cdp('CSS.forcePseudoState',{nodeId:cta.nodeId,forcedPseudoClasses:[]});
  await cdp('Emulation.setEmulatedMedia',{features:[]});
  await cdp('Emulation.setDeviceMetricsOverride',{width:320,height:760,deviceScaleFactor:1,mobile:true});
  assert.ok(await run('document.documentElement.scrollWidth<=document.documentElement.clientWidth'), '320px has no overflow');
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  const m=await (await fetch(base+'/manifest.webmanifest')).json();
  assert.equal(m.display,'standalone');assert.equal(m.start_url,'/inicio');
  for(const icon of m.icons)assert.ok((await fetch(base+icon.src)).ok);
  await wait("!!navigator.serviceWorker.controller");
  assert.deepEqual(await run('caches.keys()'),[]);
  const sw=await fetch(base+'/sw.js');assert.match(sw.headers.get('cache-control'),/no-store/);
  await run("localStorage.setItem('agenticos:install-invite-seen','1')"); // legacy impression is not dismissal
  await cdp('Page.navigate',{url:base+'/login'});
  await wait("document.readyState==='complete' && !!document.querySelector('form') && !!document.querySelector('[data-install-invite]')");
  await run("document.querySelector('[aria-label=\"Cerrar invitación de instalación\"]').click()");
  await wait("!document.querySelector('[data-install-invite]')");
  assert.equal(await run("localStorage.getItem('agenticos:install-invite-dismissed')"),'1');
  await cdp('Page.navigate',{url:base+'/login'});
  await wait("document.readyState==='complete' && !!document.querySelector('form')");
  await new Promise(r=>setTimeout(r,500));
  assert.equal(await run("!!document.querySelector('[data-install-invite]')"),false,'welcome must not repeat');
  assert.ok(await run("!document.body.innerText.includes('Menos prompts')"));
  const sep=cookie.indexOf('=');
  await cdp('Network.setCookie',{name:cookie.slice(0,sep),value:cookie.slice(sep+1),url:base,httpOnly:true,sameSite:'Lax'});
  await cdp('Page.navigate',{url:base+'/perfil'});
  await wait("!!document.querySelector('[data-profile-install]')");
  assert.equal(await run("!!document.querySelector('[data-install-invite]')"),false);
  const profileShot=await cdp('Page.captureScreenshot',{format:'png'});
  writeFileSync(path.join(process.env.PI_SCRATCH_DIR,'pwa-subtle-profile.png'),Buffer.from(profileShot.data,'base64'));
  await run("window.dispatchEvent(new Event('appinstalled'))");
  await wait("!document.querySelector('[data-profile-install]')");
  await run("localStorage.removeItem('agenticos:install-confirmed')");
  await cdp('Page.navigate',{url:base+'/instalar'});
  await wait("document.body.innerText.includes('Este navegador no ofrece') || document.body.innerText.includes('Instalar en este dispositivo')");
  for(const title of ['iPhone y iPad','Android','Mac','Windows y otros equipos'])assert.ok(await run(`document.body.innerText.includes(${JSON.stringify(title)})`));
  await run("window.__promptCalls=0;const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.__promptCalls++};e.userChoice=Promise.resolve({outcome:'dismissed'});window.dispatchEvent(e)");
  await wait("[...document.querySelectorAll('button')].some(e=>e.textContent.trim()==='Instalar en este dispositivo')");
  assert.equal(await run('window.__promptCalls'),0,'must wait for user click');
  await click('Instalar en este dispositivo');
  await wait("document.body.innerText.includes('Puedes instalarla después')");
  assert.equal(await run('window.__promptCalls'),1);
  await run("window.dispatchEvent(new Event('appinstalled'))");
  await wait("document.body.innerText.includes('registró una instalación')");
  // A separate tab with an iOS-style navigator, not a claim of Safari hardware testing.
  const ios = await send('Target.createTarget',{url:'about:blank',browserContextId});
  const iosSession=await send('Target.attachToTarget',{targetId:ios.targetId,flatten:true});
  await send('Page.enable',{},iosSession.sessionId);
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'userAgent',{get:()=> 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1'});"},iosSession.sessionId);
  await send('Page.navigate',{url:base+'/instalar'},iosSession.sessionId);
  let iosMatched=false;
  for(let n=0;n<50;n++){const r=await send('Runtime.evaluate',{expression:"[...document.querySelectorAll('article')].some(e=>e.textContent.includes('iPhone y iPad')&&e.textContent.includes('Guía sugerida'))",returnByValue:true},iosSession.sessionId);if(r.result.value){iosMatched=true;break;}await new Promise(r=>setTimeout(r,100));}
  if (!iosMatched) {
    const state = await send('Runtime.evaluate',{expression:"JSON.stringify({ua:navigator.userAgent,ready:document.readyState,text:document.body.innerText.slice(0,1600)})",returnByValue:true},iosSession.sessionId);
    throw new Error('iOS simulation did not select guidance: ' + state.result.value);
  }
  // Simulate iOS standalone in a fresh document: prompt must remain hidden.
  await cdp('Page.addScriptToEvaluateOnNewDocument',{source:"Object.defineProperty(navigator,'standalone',{get:()=>true});"});
  await run("localStorage.removeItem('agenticos:install-snoozed-until')");
  await cdp('Page.navigate',{url:base+'/instalar'});
  await wait("document.body.innerText.includes('Estás usando AgenticOS en modo app')");
  await cdp('Page.navigate',{url:base+'/perfil'});
  await wait("document.body.innerText.includes('Mi perfil')");
  await new Promise(r=>setTimeout(r,500));
  assert.equal(await run("!!document.querySelector('[data-profile-install], [data-install-invite]')"),false);
  const screenshot=await cdp('Page.captureScreenshot',{format:'png'});
  writeFileSync(path.join(process.env.PI_SCRATCH_DIR,'pwa-mobile.png'),Buffer.from(screenshot.data,'base64'));
  console.log('PASS PWA: compact non-overlay strip, reappears across visits until explicitly dismissed, profile independent of dismissal, detected installation hides controls, new slogan and existing install flow.');
} finally { await send('Target.disposeBrowserContext',{browserContextId});ws.close();writeFileSync(process.env.CONTEXT_UI_FIXTURE+'.done','done'); }
