// Limited adapter using Muse-Chat-MCP's documented selectors; real Meta login not yet validated here.
// No file uploads, browser navigation, approvals or automatic retries of a sent prompt.
const EDITOR = '[data-lexical-editor="true"], [data-hatch-composer-root] textarea, [data-hatch-composer-prehydration-input], [data-hatch-composer-root] [contenteditable="true"]';
const ASSISTANT = '[data-message-item][data-message-role="assistant"]';
const STOP = '[data-testid="hatch-composer-stop-button"]';
const APPROVAL = '[data-hatch-composer-approval-stack]';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export async function chatWithMuse(page, prompt, { timeoutMs = 90000, wait = sleep, now = Date.now } = {}) {
  if (typeof prompt !== 'string' || prompt.trim().length < 1 || prompt.length > 2000) throw new Error('invalid prompt');
  const url = new URL(page.url());
  if (url.protocol !== 'https:' || !['muse.ai', 'www.muse.ai'].includes(url.hostname)) throw new Error('not on Muse');
  const editor = page.locator(EDITOR).first();
  await editor.waitFor({ state: 'visible', timeout: 10000 });
  const before = await page.locator(ASSISTANT).count();
  await editor.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(prompt);
  await page.keyboard.press('Enter');

  // A new assistant item is the only evidence a reply belongs to THIS request.
  let sent = false;
  for (let i = 0; i < 10; i++) {
    await wait(300);
    const remaining = await editor.evaluate(el => 'value' in el ? el.value : el.innerText);
    if (!remaining?.trim() || await page.locator(STOP).count() > 0) { sent = true; break; }
  }
  if (!sent) throw new Error('Muse did not accept the message');
  const deadline = now() + timeoutMs;
  let last = ''; let stableSince = now();
  while (now() < deadline) {
    const count = await page.locator(ASSISTANT).count();
    if (count > before) {
      const text = (await page.locator(ASSISTANT).last().innerText()).trim();
      if (text !== last) { last = text; stableSince = now(); }
      const writing = (await page.locator(STOP).count()) > 0;
      if (text && !writing && now() - stableSince >= 2000) {
        const needsApproval = (await page.locator(APPROVAL).count()) > 0;
        return { reply: text.slice(0, 20000), needsApproval };
      }
    }
    await wait(300);
  }
  throw new Error('Muse reply not confirmed before timeout');
}
