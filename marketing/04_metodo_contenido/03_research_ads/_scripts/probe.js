const { chromium } = require('/Users/rogergv/.npm/_npx/a50edfa03303c0a4/node_modules/playwright-core');
(async () => {
  const q = process.argv[2] || 'agentes de IA';
  const country = process.argv[3] || 'MX';
  const out = process.argv[4];
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ locale: 'es-MX', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', viewport: {width:1400,height:1000} });
  const page = await ctx.newPage();
  const bodies = [];
  page.on('response', async r => {
    const u = r.url();
    if (u.includes('/api/graphql')) { try { bodies.push(await r.text()); } catch(e){} }
  });
  const url = `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${country}&q=${encodeURIComponent(q)}&search_type=keyword_unordered&media_type=all`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6000);
  for (let i=0;i<4;i++){ await page.mouse.wheel(0, 4000); await page.waitForTimeout(2500); }
  const html = await page.content();
  const text = await page.evaluate(()=>document.body.innerText);
  require('fs').writeFileSync(out+'.html', html);
  require('fs').writeFileSync(out+'.txt', text);
  require('fs').writeFileSync(out+'.gql.json', JSON.stringify(bodies));
  console.log('html', html.length, 'text', text.length, 'gql', bodies.length);
  console.log(text.slice(0,1500));
  await browser.close();
})();
