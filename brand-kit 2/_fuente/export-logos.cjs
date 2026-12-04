const { chromium } = require('/Users/rogergv/node_modules/playwright');
const fs = require('fs'), path = require('path');
const KIT = path.resolve(process.argv[2] || ".."), SVG = path.join(KIT, 'logos/svg');
const SIZES = { isotipo: [64, 128, 256, 512, 1024], vertical: [400, 800, 1600], default: [600, 1200, 2400] };
(async () => {
  const b = await chromium.launch(); let n = 0;
  for (const f of fs.readdirSync(SVG).filter(x => x.endsWith('.svg'))) {
    const src = fs.readFileSync(path.join(SVG, f), 'utf8');
    const [, vw, vh] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
    const kind = f.includes('isotipo') ? 'isotipo' : f.includes('vertical') ? 'vertical' : 'default';
    for (const w of SIZES[kind]) {
      const h = Math.round(w * vh / vw);
      const pg = await b.newPage({ viewport: { width: w, height: h } });
      await pg.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${w}px;height:${h}px}</style>${src}`);
      const out = path.join(KIT, 'logos/png', f.replace('.svg', `-${w}.png`)); fs.mkdirSync(path.dirname(out), { recursive: true });
      await pg.screenshot({ path: out, omitBackground: true }); await pg.close(); n++;
    }
    // PDF vectorial (para imprenta / Illustrator)
    const pg = await b.newPage();
    await pg.setContent(`<style>@page{size:${vw}px ${vh}px;margin:0}html,body{margin:0}svg{display:block;width:${vw}px;height:${vh}px}</style>${src}`);
    const out = path.join(KIT, 'logos/pdf', f.replace('.svg', '.pdf')); fs.mkdirSync(path.dirname(out), { recursive: true });
    await pg.pdf({ path: out, width: `${vw}px`, height: `${vh}px`, printBackground: true, pageRanges: '1' }); await pg.close();
  }
  await b.close(); console.log(n, 'PNG');
})();
