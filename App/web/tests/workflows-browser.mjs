// Local UI smoke test. Start workflows-http.test.mts with WORKFLOWS_UI_FIXTURE first.
// The script creates its own Chrome BrowserContext and uses only the synthetic fixture session.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const fixturePath = process.env.WORKFLOWS_UI_FIXTURE;
assert.ok(fixturePath, 'WORKFLOWS_UI_FIXTURE is required');
const fixture = JSON.parse(readFileSync(fixturePath, 'utf8'));
assert.equal(new URL(fixture.base).hostname, '127.0.0.1', 'only a local synthetic fixture is allowed');
const output = process.env.WORKFLOWS_UI_OUTPUT ?? mkdtempSync(path.join(os.tmpdir(), 'workflows-browser-'));
mkdirSync(output, { recursive: true });
const debug = process.env.CHROME_DEBUG_URL ?? 'http://127.0.0.1:9333';
const info = await (await fetch(debug + '/json/version')).json();
const ws = new WebSocket(info.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let sequence = 0;
const pending = new Map();
const dialogs = [];
let ownSession;
let acceptDialogs = false;
let dialogError;
ws.onmessage = event => {
  const message = JSON.parse(event.data);
  if (pending.has(message.id)) {
    const promise = pending.get(message.id);
    clearTimeout(promise.timer); pending.delete(message.id);
    if (message.error) promise.reject(Error(message.error.message)); else promise.resolve(message.result);
  } else if (message.method === 'Page.javascriptDialogOpening' && message.sessionId === ownSession) {
    dialogs.push({ type: message.params.type, message: message.params.message, accepted: acceptDialogs });
    void send('Page.handleJavaScriptDialog', { accept: acceptDialogs }, ownSession).catch(error => { dialogError = error; });
  }
};
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(Error('CDP timeout: ' + method)); }, 20000);
    pending.set(id, { resolve, reject, timer });
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
}
const pause = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const until = async (predicate, label, attempts = 150) => {
  for (let i = 0; i < attempts; i++) {
    if (dialogError) throw dialogError;
    if (await predicate()) return;
    await pause(100);
  }
  throw Error('UI condition not reached: ' + label);
};
const { browserContextId } = await send('Target.createBrowserContext');
try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  ownSession = sessionId;
  const cdp = (method, params = {}) => send(method, params, sessionId);
  const evaluate = async expression => {
    const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  };
  const wait = expression => until(async () => {
    try { return Boolean(await evaluate(expression)); }
    catch (error) { if (/context.*destroyed|Cannot find context/i.test(error.message)) return false; throw error; }
  }, expression);
  const fill = (id, value) => evaluate(`(() => {
    const element = document.getElementById(${JSON.stringify(id)});
    if (!element || element.disabled) throw Error('Field unavailable: ' + ${JSON.stringify(id)});
    const prototype = element.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : element.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(prototype, 'value').set.call(element, ${JSON.stringify(value)});
    element.dispatchEvent(new Event(element.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
  })()`);
  const click = (text, aria = false) => evaluate(`(() => {
    const element = [...document.querySelectorAll('button')].find(button => ${aria ? 'button.getAttribute("aria-label")' : 'button.textContent.trim()'} === ${JSON.stringify(text)});
    if (!element || element.disabled) throw Error('Button unavailable: ' + ${JSON.stringify(text)});
    element.click();
  })()`);
  const link = text => evaluate(`(() => {
    const element = [...document.querySelectorAll('a')].find(anchor => anchor.textContent.trim() === ${JSON.stringify(text)});
    if (!element) throw Error('Link unavailable: ' + ${JSON.stringify(text)});
    element.click();
  })()`);
  const noOverflow = async label => assert.ok(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), label + ' fits the viewport');
  const screenshot = async filename => {
    await evaluate('window.scrollTo(0, 0)');
    await pause(150);
    const shot = await cdp('Page.captureScreenshot', { format: 'png' });
    writeFileSync(path.join(output, filename), Buffer.from(shot.data, 'base64'));
  };
  const savedWorkflow = () => evaluate(`(async () => {
    const response = await fetch('/api/workflows/' + location.pathname.split('/').pop());
    if (!response.ok) throw Error('Could not read synthetic workflow');
    return (await response.json()).workflow;
  })()`);
  const saveSettled = () => wait(`!document.querySelector('[role="alert"]') && [...document.querySelectorAll('button')].some(button => button.textContent.trim() === 'Guardar' && button.disabled)`);

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Network.enable');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: path.resolve(output), browserContextId });
  const separator = fixture.cookie.indexOf('=');
  await cdp('Network.setCookie', { name: fixture.cookie.slice(0, separator), value: fixture.cookie.slice(separator + 1), url: fixture.base, httpOnly: true, sameSite: 'Lax' });
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await cdp('Page.navigate', { url: fixture.base + '/playground' });
  await wait("document.readyState === 'complete' && !!document.getElementById('playground-title')");
  await pause(400); // Let the first server-rendered page hydrate before testing its Link transition.
  await noOverflow('Home at 390 px');
  await screenshot('playground-mobile.png');
  assert.ok(await evaluate("document.body.innerText.includes('Tu primer flujo empieza aquí')"));
  const documentMarker = await evaluate("window.__workflowDocumentMarker = crypto.randomUUID()");
  await link('Nuevo flujo');
  await wait("location.pathname === '/playground/nuevo' && !!document.getElementById('workflow-name')");
  assert.equal(await evaluate('window.__workflowDocumentMarker'), documentMarker, 'Next Link navigation preserves the document for the Back test');
  assert.ok(await evaluate("'navigation' in window"), 'Chrome supports the Navigation API');

  const title = 'Resumen de prueba para mi negocio';
  await fill('workflow-name', title);
  await fill('workflow-description', 'Preparar un resumen y revisarlo antes de usarlo.');
  await fill('workflow-trigger', 'cron');
  await wait("!!document.getElementById('step-cron')");
  await fill('step-cron', '0 7 * * 1-5');
  await fill('step-timezone', 'America/Cancun');
  await click('Agente');
  await wait("!!document.getElementById('step-prompt')");
  await click('Deshacer', true);
  await wait("document.getElementById('workflow-selected-step')?.options.length === 1 && !!document.getElementById('step-cron')");
  assert.equal(await evaluate("document.getElementById('step-cron').value"), '0 7 * * 1-5');
  assert.equal(await evaluate("document.getElementById('step-timezone').value"), 'America/Cancun');
  await click('Rehacer', true);
  await wait("document.getElementById('workflow-selected-step')?.options.length === 2 && !!document.getElementById('step-prompt')");
  await fill('workflow-step-name', 'Preparar resumen');
  await fill('step-prompt', 'Organiza el contexto en cinco puntos. No envíes mensajes ni publiques nada.');
  await click('Aprobación humana');
  await wait("!!document.getElementById('step-mensaje')");
  await fill('step-mensaje', 'Revisa la exactitud del resumen antes de usarlo.');

  const beforeBack = dialogs.length;
  await evaluate('history.back()');
  await until(() => dialogs.length > beforeBack, 'Back opens an unsaved-changes dialog');
  assert.equal(dialogs[beforeBack].type, 'confirm');
  assert.equal(dialogs[beforeBack].accepted, false);
  await pause(200);
  assert.equal(await evaluate('location.pathname'), '/playground/nuevo', 'canceling Back keeps the editor open');
  assert.equal(await evaluate("document.getElementById('workflow-name').value"), title);
  assert.equal(await evaluate('window.__workflowDocumentMarker'), documentMarker);
  await click('Guardar');
  await wait("/^[a-f0-9-]{36}$/.test(location.pathname.split('/').pop()) && !!document.getElementById('workflow-name')");
  await saveSettled();
  const created = await savedWorkflow();
  assert.equal(created.nombre, title); assert.equal(created.version, 1); assert.equal(created.estado, 'borrador');
  assert.equal(created.nodes.length, 2); assert.equal(created.edges.length, 2);
  assert.equal(created.trigger.config.cron, '0 7 * * 1-5'); assert.equal(created.trigger.config.timezone, 'America/Cancun');
  assert.ok(created.nodes.some(node => node.tipo === 'agente' && node.config.prompt.includes('cinco puntos')));
  assert.ok(created.nodes.some(node => node.tipo === 'aprobacion' && node.config.mensaje.includes('exactitud')));
  assert.ok(await evaluate("[...document.querySelectorAll('button')].find(button => button.textContent.trim() === 'Ejecutar')?.disabled"));

  const networkDraft = 'Se conserva mientras no hay red y se guarda al reintentar.';
  await fill('workflow-description', networkDraft);
  await cdp('Network.setBlockedURLs', { urls: ['*/api/workflows/*'] });
  await click('Guardar');
  await wait("!!document.querySelector('[role=alert]')");
  assert.equal(await evaluate("document.getElementById('workflow-description').value"), networkDraft);
  await cdp('Network.setBlockedURLs', { urls: [] });
  await click('Guardar');
  await saveSettled();
  assert.equal((await savedWorkflow()).version, 2);
  await cdp('Page.reload');
  await wait(`document.getElementById('workflow-description')?.value === ${JSON.stringify(networkDraft)}`);
  assert.equal(await evaluate("document.getElementById('step-cron').value"), '0 7 * * 1-5');
  await noOverflow('Editor at 390 px');
  await screenshot('editor-mobile.png');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await wait('innerWidth === 1440');
  await noOverflow('Editor at 1440 px');
  await screenshot('editor-desktop.png');

  const remoteDescription = 'Cambios guardados desde otra pestaña sintética.';
  await evaluate(`(async () => {
    const endpoint = '/api/workflows/' + location.pathname.split('/').pop();
    const { workflow } = await (await fetch(endpoint)).json();
    const { id, estado, version, created_at, updated_at, ...draft } = workflow;
    const response = await fetch(endpoint, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Workflow-Account': 'workflows-test-b' }, body: JSON.stringify({ draft: { ...draft, descripcion: ${JSON.stringify(remoteDescription)} }, version }) });
    if (!response.ok) throw Error('Could not simulate concurrent edit');
  })()`);
  const localDescription = 'Mis cambios locales deben sobrevivir al conflicto.';
  await fill('workflow-description', localDescription);
  await click('Guardar');
  await wait("document.querySelector('[role=alert]')?.textContent.includes('otra pestaña')");
  assert.equal(await evaluate("document.getElementById('workflow-description').value"), localDescription);
  assert.ok(await evaluate("document.querySelector('[role=alert]').textContent.includes('Recargar versión del servidor')"));
  assert.equal((await savedWorkflow()).descripcion, remoteDescription, 'conflict never overwrites the other save');
  await click('Exportar mis cambios');
  const exportFile = path.join(output, `flujo-${created.id}.json`);
  await until(() => existsSync(exportFile), 'local draft export finishes');
  const exported = JSON.parse(readFileSync(exportFile, 'utf8'));
  assert.equal(exported.descripcion, localDescription); assert.equal(exported.estado, 'borrador');
  assert.equal(exported.nodes.length, 2); assert.equal(exported.trigger.config.cron, '0 7 * * 1-5');
  await screenshot('editor-conflict-desktop.png');
  const beforeReload = dialogs.length;
  acceptDialogs = true;
  await evaluate("setTimeout(() => [...document.querySelectorAll('button')].find(button => button.textContent.trim() === 'Recargar versión del servidor').click(), 0)");
  await wait(`document.getElementById('workflow-description')?.value === ${JSON.stringify(remoteDescription)} && !document.querySelector('[role=alert]')`);
  assert.ok(dialogs.slice(beforeReload).some(dialog => dialog.type === 'confirm' && dialog.accepted), 'reload requires explicit discard confirmation');
  acceptDialogs = false;
  assert.equal((await savedWorkflow()).version, 3);

  await link('Todos mis flujos');
  await wait("location.pathname === '/playground' && !!document.getElementById('playground-title')");
  assert.ok(await evaluate(`document.body.innerText.includes(${JSON.stringify(title)})`));
  await link('Configurar plantilla');
  await wait("location.pathname === '/playground/nuevo' && !!document.getElementById('workflow-name')");
  assert.ok(await evaluate("document.body.innerText.includes('Plantilla wf-') || document.body.innerText.includes('Plantilla ec-')"));
  assert.ok(await evaluate("document.getElementById('workflow-selected-step').options.length > 1"));
  await click('Guardar');
  await wait("/^[a-f0-9-]{36}$/.test(location.pathname.split('/').pop()) && !!document.getElementById('workflow-name')");
  await saveSettled();
  const template = await savedWorkflow();
  assert.ok(template.origen_ficha); assert.equal(template.estado, 'borrador');
  assert.ok(await evaluate("[...document.querySelectorAll('button')].find(button => button.textContent.trim() === 'Ejecutar')?.disabled"));
  console.log('PASS UI: mobile/desktop layout, same-document Back cancellation, undo/redo, durable graph, network retry, conflict export/reload and catalog template draft.');
  console.log('Screenshots and synthetic export: ' + output);
} finally {
  await send('Target.disposeBrowserContext', { browserContextId });
  ws.close();
  writeFileSync(fixturePath + '.done', 'done');
}
