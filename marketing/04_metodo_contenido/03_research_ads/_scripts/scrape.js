// Uso: node scrape.js terms.tsv outdir  (tsv: slug \t term \t country)
const { chromium } = require('/Users/rogergv/.npm/_npx/a50edfa03303c0a4/node_modules/playwright-core');
const fs = require('fs');
(async () => {
  const lines = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>l.split('\t'));
  const outdir = process.argv[3];
  const browser = await chromium.launch({ headless: true });
  for (const [slug, q, country, lang] of lines) {
    if (fs.existsSync(`${outdir}/${slug}.html`)) continue;
    const ctx = await browser.newContext({ locale: 'es-MX', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', viewport: {width:1400,height:1000} });
    const page = await ctx.newPage();
    const bodies = [];
    page.on('response', async r => { if (r.url().includes('/api/graphql')) { try { const t = await r.text(); if (t.includes('ad_archive_id')) bodies.push(t); } catch(e){} } });
    let url = `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${country||'MX'}&q=${encodeURIComponent(q)}&search_type=keyword_unordered&media_type=all`;
    if (lang !== 'any') url += '&content_languages[0]=es';
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(5000);
      for (let i=0;i<4;i++){ await page.mouse.wheel(0, 5000); await page.waitForTimeout(2200); }
      fs.writeFileSync(`${outdir}/${slug}.html`, await page.content());
      fs.writeFileSync(`${outdir}/${slug}.gql.json`, JSON.stringify(bodies));
      fs.writeFileSync(`${outdir}/${slug}.meta.json`, JSON.stringify({slug,q,country,url,fetched:new Date().toISOString()}));
      console.log('ok', slug, bodies.length);
    } catch(e) { console.log('ERR', slug, e.message); }
    await ctx.close();
    await new Promise(r=>setTimeout(r, 3000));
  }
  await browser.close();
})();
