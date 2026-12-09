import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blockedBrowserUrl } from '../network-policy.mjs';

test('browser denies local/private HTTP, DNS and Docker aliases', () => {
  for (const url of [
    'http://127.0.0.1:8788/', 'https://localhost/', 'https://localhost./',
    'https://muse-broker:8788/', 'https://192.168.1.1/', 'https://10.2.3.4/',
    'https://172.18.0.1/', 'https://169.254.169.254/', 'https://100.64.0.1/',
    'https://metadata.google.internal/', 'https://foo.local/', 'https://[::1]/',
    'https://[::ffff:127.0.0.1]/', 'https://[::ffff:10.0.0.1]/',
    'file:///etc/passwd', 'not a url',
  ]) assert.equal(blockedBrowserUrl(url), true, url);
});

test('browser allows public TLS origins used by Muse and Meta', () => {
  for (const url of ['https://muse.ai/', 'https://www.facebook.com/login', 'https://hatch.metaaivm.com/v1/noise', 'wss://hatch.metaaivm.com/v1/noise']) {
    assert.equal(blockedBrowserUrl(url), false, url);
  }
});
