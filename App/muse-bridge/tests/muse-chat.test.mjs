import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chatWithMuse } from '../muse-chat.mjs';

function pageFixture() {
  const typed = []; let sent = false; let time = 0;
  const page = {
    url: () => 'https://muse.ai/chat/test',
    keyboard: {
      press: async key => { if (key === 'Enter') sent = true; },
      insertText: async text => typed.push(text),
    },
    locator: selector => ({
      first: () => ({ waitFor: async () => {}, click: async () => {}, evaluate: async () => sent ? '' : typed.at(-1) || '' }),
      last: () => ({ innerText: async () => 'Respuesta de Muse' }),
      count: async () => selector.includes('data-message-role="assistant"') ? (sent ? 1 : 0) : 0,
    }),
  };
  return { page, typed, wait: async () => { time += 1000; }, now: () => time };
}

test('sends once and returns only a confirmed new assistant reply', async () => {
  const f = pageFixture();
  const result = await chatWithMuse(f.page, 'Hola Muse', { now: f.now, wait: f.wait, timeoutMs: 10000 });
  assert.equal(result.reply, 'Respuesta de Muse');
  assert.deepEqual(f.typed, ['Hola Muse']);
  assert.equal(result.needsApproval, false);
});

test('rejects empty, oversized and foreign-origin prompts before browser input', async () => {
  const f = pageFixture();
  await assert.rejects(chatWithMuse(f.page, ''));
  await assert.rejects(chatWithMuse(f.page, 'x'.repeat(2001)));
  await assert.rejects(chatWithMuse({ ...f.page, url: () => 'https://evil.example/' }, 'Hola'));
  assert.deepEqual(f.typed, []);
});

test('fails closed if Muse never presents a new reply', async () => {
  const f = pageFixture();
  const original = f.page.locator;
  f.page.locator = selector => {
    const locator = original(selector);
    if (selector.includes('data-message-role="assistant"')) locator.count = async () => 0;
    return locator;
  };
  await assert.rejects(chatWithMuse(f.page, 'Hola', { now: f.now, wait: f.wait, timeoutMs: 2000 }), /not confirmed/);
});

test('fails closed when Muse leaves the prompt in the composer', async () => {
  const f = pageFixture();
  const original = f.page.locator;
  f.page.locator = selector => {
    const locator = original(selector);
    if (selector.includes('data-lexical-editor')) locator.first = () => ({ waitFor: async () => {}, click: async () => {}, evaluate: async () => 'still composing' });
    return locator;
  };
  await assert.rejects(chatWithMuse(f.page, 'Hola', { now: f.now, wait: f.wait, timeoutMs: 20000 }), /did not accept/);
});
