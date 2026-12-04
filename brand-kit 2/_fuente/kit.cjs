// Generador del kit de redes de AgenticOS. Uso: node kit.cjs <carpeta_kit>
// Renderiza plantillas HTML a PNG/JPG en tamaños exactos con Playwright (Chromium).
const { chromium } = require('/Users/rogergv/node_modules/playwright');
const fs = require('fs'), path = require('path');
const KIT = path.resolve(process.argv[2] || "..");
const SVG = path.join(KIT, 'logos/svg');
const TMP = path.join(require('os').tmpdir(), 'agenticos-kit-render'); fs.mkdirSync(TMP, { recursive: true });
const FONTS = path.join(__dirname, 'fonts');
const logo = n => fs.readFileSync(path.join(SVG, `agenticos-${n}.svg`), 'utf8').replace(/ width="\d+" height="\d+"/, ' width="100%" height="100%"');

const CSS = `
@font-face{font-family:"Inter Tight";src:url(file://${FONTS}/InterTight.ttf);font-weight:100 900}
@font-face{font-family:"Inter";src:url(file://${FONTS}/Inter.ttf);font-weight:100 900}
:root{--negro:#070B0B;--grafito:#111817;--acero:#25302E;--niebla:#8E9C98;--blanco:#F5F7F4;--verde:#2EF59B;--menta:#82E596;--cristal:#C3F7E6;--esmeralda:#0B7A4B;--bosque:#0E3B2A}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:var(--W);height:var(--H);overflow:hidden;background:transparent}
body{font-family:Inter,sans-serif;color:var(--blanco);-webkit-font-smoothing:antialiased}
.stage{position:relative;width:var(--W);height:var(--H);overflow:hidden;background:var(--negro)}
.bg-grid{position:absolute;inset:0;background:
  linear-gradient(rgba(37,48,46,.55) 1px,transparent 1px) 0 0/var(--g) var(--g),
  linear-gradient(90deg,rgba(37,48,46,.55) 1px,transparent 1px) 0 0/var(--g) var(--g)}
.bg-fade{position:absolute;inset:0}
.glow{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(46,245,155,.30),rgba(46,245,155,.08) 55%,transparent);filter:blur(2px)}
.d{font-family:"Inter Tight";font-weight:900;letter-spacing:-.04em;line-height:.95;word-spacing:.05em}
.d em{font-style:normal;color:var(--verde)}
.eb{font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:var(--verde)}
.rule{height:var(--rh,4px);background:var(--verde);box-shadow:0 0 18px rgba(46,245,155,.55)}
.mut{color:#C9D1CE}
.pill{display:inline-flex;align-items:center;gap:.6em;border:2px solid rgba(46,245,155,.55);background:rgba(46,245,155,.08);color:var(--cristal);border-radius:.6em;padding:.5em .9em;font-weight:600}
.pill:before{content:"";width:.55em;height:.55em;border-radius:50%;background:var(--verde);box-shadow:0 0 12px var(--verde)}
.cta{display:inline-block;background:var(--verde);color:var(--negro);font-family:"Inter Tight";font-weight:800;letter-spacing:-.01em;border-radius:.55em;padding:.7em 1.1em}
.logo svg,.iso svg{display:block}
/* ---- flujo isométrico de placas de cristal ---- */
.flow{position:absolute;width:var(--fw);height:var(--fh)}
.plane{position:absolute;left:50%;top:50%;width:calc(var(--cw)*1px);transform-style:preserve-3d;transform:translate(-50%,-50%) rotateX(58deg) rotateZ(-38deg)}
.card{position:relative;width:calc(var(--cw)*1px);height:calc(var(--cw)*.58px);border-radius:calc(var(--cw)*.09px);
  background:linear-gradient(150deg,rgba(195,247,230,.16),rgba(195,247,230,.04) 45%,rgba(17,24,23,.9));
  border:calc(var(--cw)*.012px) solid rgba(195,247,230,.28);
  box-shadow:calc(var(--cw)*.03px) calc(var(--cw)*.03px) 0 #0b1513,calc(var(--cw)*.045px) calc(var(--cw)*.045px) 0 rgba(46,245,155,.25),0 0 calc(var(--cw)*.12px) rgba(46,245,155,.18)}
.card .ph{position:absolute;left:9%;top:24%;width:20%;height:42%;border-radius:12%;background:rgba(195,247,230,.22)}
.card .l1,.card .l2{position:absolute;left:36%;height:9%;border-radius:999px;background:rgba(195,247,230,.28)}
.card .l1{top:30%;width:46%}.card .l2{top:50%;width:32%}
.card.done{border-color:rgba(46,245,155,.85);box-shadow:calc(var(--cw)*.03px) calc(var(--cw)*.03px) 0 #0b1513,calc(var(--cw)*.045px) calc(var(--cw)*.045px) 0 rgba(46,245,155,.45),0 0 calc(var(--cw)*.22px) rgba(46,245,155,.45),inset 0 0 calc(var(--cw)*.1px) rgba(46,245,155,.25)}
.card.done svg{position:absolute;left:50%;top:50%;width:46%;height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 0 calc(var(--cw)*.03px) #2EF59B)}
.link{position:relative;height:calc(var(--cw)*.26px);margin-left:calc(var(--cw)*.78px);width:calc(var(--cw)*.012px);background:var(--verde);box-shadow:0 0 calc(var(--cw)*.04px) var(--verde)}
.link:before,.link:after{content:"";position:absolute;left:50%;width:calc(var(--cw)*.05px);height:calc(var(--cw)*.05px);border-radius:50%;background:var(--verde);transform:translateX(-50%);box-shadow:0 0 calc(var(--cw)*.05px) var(--verde)}
.link:before{top:calc(var(--cw)*-.025px)}.link:after{bottom:calc(var(--cw)*-.025px)}
`;
const CHECK = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="rgba(46,245,155,.06)" stroke="#2EF59B" stroke-width="7"/><path d="m40 61 14 14 27-29" fill="none" stroke="#2EF59B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function flow({ x, y, w, h, cw, n = 4 }) {
  let cards = '';
  for (let i = 0; i < n; i++) {
    const last = i === n - 1;
    cards += last ? `<div class="card done">${CHECK}</div>` : `<div class="card"><i class="ph"></i><i class="l1"></i><i class="l2"></i></div><div class="link"></div>`;
  }
  return `<div class="flow" style="left:${x}px;top:${y}px;--fw:${w}px;--fh:${h}px"><div class="plane" style="--cw:${cw}">${cards}</div></div>`;
}
const bg = (g = 56, fade = 'linear-gradient(90deg,#070B0B 30%,rgba(7,11,11,.35) 70%,rgba(7,11,11,.1))') => `<div class="bg-grid" style="--g:${g}px"></div><div class="bg-fade" style="background:${fade}"></div>`;
const glow = (x, y, w, h) => `<div class="glow" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`;
const L = (name, x, y, w, h) => `<div class="logo" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h || 'auto'}px">${logo(name)}</div>`;

// Icono de línea dentro de placa (destacadas de Instagram)
const ICONS = {
  taller: '<path d="M12 2.5c3.5 2.5 5 6.2 4.5 11L12 17l-4.5-3.5C7 8.7 8.5 5 12 2.5z"/><circle cx="12" cy="9.5" r="1.8"/><path d="M7.6 13.4 5 16.5l2.8.8M16.4 13.4l2.6 3.1-2.8.8M10.5 19.5 12 22l1.5-2.5"/>',
  comunidad: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17.2" cy="9" r="2.4"/><path d="M16 14.2a4.6 4.6 0 0 1 5.5 4.8"/>',
  agentes: '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 7V4"/><circle cx="12" cy="3.2" r="1"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M2 12v3M22 12v3"/>',
  recursos: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  preguntas: '<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 12.5h5"/>',
  resultados: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
};
const icon = (k, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="#2EF59B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 ${s * .06}px rgba(46,245,155,.7))">${ICONS[k]}</svg>`;

const TALLER = { t1: 'De preguntarle a la IA', t2: 'a ponerla a trabajar', fecha: 'Martes 15 de diciembre · 19:00 CDMX', url: 'agenticos.club/taller' };

// ---------------- Piezas ----------------
const P = [];
const add = (file, W, H, html, opts = {}) => P.push({ file, W, H, html, ...opts });

// Avatares (círculo-seguro: el isotipo ocupa ≤ 62% para no cortarse en recorte circular)
for (const [dir, s] of [['perfil', 1080], ['youtube', 800], ['whatsapp', 640], ['skool', 512], ['linkedin', 400], ['x', 400], ['tiktok', 1080], ['instagram', 1080], ['facebook', 1080]]) {
  add(`redes/${dir}/${dir === 'perfil' ? 'avatar-oscuro' : 'perfil'}-${s}.png`, s, s,
    `<div class="stage">${glow(-s * .1, s * .35, s * 1.2, s * .9)}<div class="iso" style="position:absolute;left:${s * .19}px;top:${s * .19}px;width:${s * .62}px;height:${s * .62}px">${logo('isotipo-color-sobre-oscuro')}</div></div>`);
}
add('redes/perfil/avatar-verde-1080.png', 1080, 1080, `<div class="stage" style="background:var(--verde)"><div class="iso" style="position:absolute;left:205px;top:205px;width:670px;height:670px">${logo('isotipo-negro')}</div></div>`);
add('redes/perfil/avatar-claro-1080.png', 1080, 1080, `<div class="stage" style="background:var(--blanco)"><div class="iso" style="position:absolute;left:205px;top:205px;width:670px;height:670px">${logo('isotipo-color-sobre-claro')}</div></div>`);

// YouTube
add('redes/youtube/banner-2560x1440.png', 2560, 1440, `<div class="stage">${bg(64, 'radial-gradient(ellipse 60% 55% at 50% 50%,rgba(7,11,11,.2),#070B0B 80%)')}${glow(1300, 700, 1300, 700)}
  ${flow({ x: 1780, y: 380, w: 620, h: 700, cw: 250 })}
  <div style="position:absolute;left:560px;top:540px;width:1240px">
    ${L('horizontal-color-sobre-oscuro', 0, 0, 470)}
    <p class="d" style="position:absolute;top:165px;font-size:84px;white-space:nowrap">Menos prompts, <em>más sistemas.</em></p>
    <p class="eb" style="position:absolute;top:290px;font-size:24px;white-space:nowrap">Talleres · Comunidad · Agentes de IA</p>
  </div></div>`);
add('redes/youtube/marca-de-agua-150.png', 150, 150, `<div class="iso" style="width:150px;height:150px">${logo('isotipo-color-sobre-oscuro')}</div>`, { transparent: true });
const thumb = (file, a, b, tag) => add(file, 1280, 720, `<div class="stage">${bg(48)}${glow(700, 380, 700, 420)}
  ${flow({ x: 760, y: 70, w: 480, h: 600, cw: 200 })}
  ${L('horizontal-color-sobre-oscuro', 56, 48, 250)}
  <p class="d" style="position:absolute;left:56px;top:190px;width:760px;font-size:118px">${a}<br><em>${b}</em></p>
  ${tag ? `<span class="pill" style="position:absolute;left:56px;bottom:56px;font-size:30px">${tag}</span>` : ''}</div>`);
thumb('redes/youtube/miniatura-ejemplo-1280x720.png', 'Tu primer', 'agente de IA', 'Sin programar · 60 min');
thumb('redes/youtube/miniatura-plantilla-1280x720.png', 'Titular de', 'dos líneas', '');

// Instagram
add('redes/instagram/post-1080x1080-tagline.png', 1080, 1080, `<div class="stage">${bg(54, 'linear-gradient(180deg,#070B0B 35%,rgba(7,11,11,.3))')}${glow(250, 640, 800, 520)}
  ${flow({ x: 470, y: 420, w: 560, h: 620, cw: 230 })}
  ${L('horizontal-color-sobre-oscuro', 72, 72, 300)}
  <p class="d" style="position:absolute;left:72px;top:210px;font-size:124px">Menos<br>prompts,<br><em>más<br>sistemas.</em></p>
  <p style="position:absolute;left:72px;bottom:64px;font-size:30px;font-weight:600;color:var(--niebla)">agenticos.club</p></div>`);
add('redes/instagram/post-1080x1350-taller.png', 1080, 1350, `<div class="stage">${bg(54, 'linear-gradient(180deg,#070B0B 45%,rgba(7,11,11,.35))')}${glow(200, 900, 900, 520)}
  ${flow({ x: 500, y: 760, w: 540, h: 560, cw: 210 })}
  ${L('horizontal-color-sobre-oscuro', 72, 72, 300)}
  <span class="pill" style="position:absolute;left:72px;top:210px;font-size:30px">Taller gratis · en vivo</span>
  <p class="d" style="position:absolute;left:72px;top:310px;width:940px;font-size:112px">${TALLER.t1} <em>${TALLER.t2}</em></p>
  <p style="position:absolute;left:72px;top:800px;font-size:36px;font-weight:700;font-family:'Inter Tight';color:var(--cristal)">Martes 15 dic<br>19:00 CDMX</p>
  <span class="cta" style="position:absolute;left:72px;bottom:80px;font-size:38px">Regístrate gratis ↗</span>
  <p style="position:absolute;left:72px;bottom:40px;font-size:24px;color:var(--niebla)">${TALLER.url}</p></div>`);
const story = file => add(file, 1080, 1920, `<div class="stage">${bg(54, 'linear-gradient(180deg,#070B0B 40%,rgba(7,11,11,.25) 75%,#070B0B)')}${glow(90, 1180, 900, 640)}
  ${flow({ x: 240, y: 1040, w: 600, h: 620, cw: 240 })}
  ${L('horizontal-color-sobre-oscuro', 90, 200, 330)}
  <span class="pill" style="position:absolute;left:90px;top:380px;font-size:32px">Taller gratis · en vivo</span>
  <p class="d" style="position:absolute;left:90px;top:480px;width:900px;font-size:124px">${TALLER.t1} <em>${TALLER.t2}</em></p>
  <p style="position:absolute;left:90px;top:960px;font-size:40px;font-weight:700;font-family:'Inter Tight';color:var(--cristal)">${TALLER.fecha}</p>
  <span class="cta" style="position:absolute;left:90px;bottom:330px;font-size:44px">Aparta tu lugar ↗</span>
  <p style="position:absolute;left:90px;bottom:270px;font-size:28px;color:var(--niebla)">${TALLER.url}</p></div>`);
story('redes/instagram/story-1080x1920-taller.png');
story('redes/whatsapp/estado-1080x1920-taller.png');
story('redes/facebook/story-1080x1920-taller.png');
for (const k of Object.keys(ICONS)) add(`redes/instagram/destacadas/${k}-1080x1920.png`, 1080, 1920, `<div class="stage">${glow(140, 560, 800, 800)}
  <div style="position:absolute;left:290px;top:710px;width:500px;height:500px;border-radius:120px;display:grid;place-items:center;
     background:linear-gradient(150deg,rgba(195,247,230,.12),rgba(195,247,230,.02) 50%),#111817;border:4px solid rgba(46,245,155,.5);box-shadow:0 0 90px rgba(46,245,155,.22),inset 0 0 60px rgba(46,245,155,.08)">${icon(k, 280)}</div></div>`);

// TikTok
add('redes/tiktok/portada-video-1080x1920.png', 1080, 1920, `<div class="stage">${bg(54, 'linear-gradient(180deg,#070B0B 45%,rgba(7,11,11,.3) 80%,#070B0B)')}${glow(90, 1100, 900, 640)}
  ${flow({ x: 240, y: 980, w: 600, h: 620, cw: 240 })}
  ${L('horizontal-color-sobre-oscuro', 90, 260, 330)}
  <p class="d" style="position:absolute;left:90px;top:440px;width:900px;font-size:150px">Tu primer<br><em>agente de IA</em></p>
  <p style="position:absolute;left:90px;top:800px;font-size:44px;font-weight:700;font-family:'Inter Tight';color:var(--cristal)">Sin programar · paso a paso</p></div>`);

// Facebook
add('redes/facebook/portada-1640x624.png', 1640, 624, `<div class="stage">${bg(52, 'linear-gradient(90deg,rgba(7,11,11,.3),#070B0B 30%,#070B0B 62%,rgba(7,11,11,.3))')}${glow(1050, 300, 700, 420)}
  ${flow({ x: 1080, y: 20, w: 460, h: 600, cw: 190 })}
  <div style="position:absolute;left:330px;top:150px">${L('horizontal-color-sobre-oscuro', 0, 0, 380)}
  <p class="d" style="position:absolute;top:140px;width:800px;font-size:74px">Personas + IA,<br><em>trabajando juntas.</em></p>
  <p class="eb" style="position:absolute;top:330px;font-size:20px;white-space:nowrap">Talleres · Comunidad · Agentes de IA</p></div></div>`);
add('redes/facebook/evento-1920x1005-taller.png', 1920, 1005, `<div class="stage">${bg(56)}${glow(1150, 520, 800, 500)}
  ${flow({ x: 1230, y: 130, w: 620, h: 760, cw: 260 })}
  ${L('horizontal-color-sobre-oscuro', 110, 96, 380)}
  <span class="pill" style="position:absolute;left:110px;top:270px;font-size:30px">Taller gratis · en vivo por Zoom</span>
  <p class="d" style="position:absolute;left:110px;top:360px;width:1150px;font-size:100px;white-space:nowrap">${TALLER.t1}<br><em>${TALLER.t2}</em></p>
  <p style="position:absolute;left:110px;bottom:110px;font-size:40px;font-weight:700;font-family:'Inter Tight';color:var(--cristal)">${TALLER.fecha} · 90 min</p></div>`);

// WhatsApp: vista previa de enlace (Open Graph) y web
const og = file => add(file, 1200, 630, `<div class="stage">${bg(48)}${glow(640, 330, 640, 380)}
  ${flow({ x: 720, y: 20, w: 440, h: 590, cw: 185 })}
  ${L('horizontal-color-sobre-oscuro', 72, 70, 300)}
  <p class="d" style="position:absolute;left:72px;top:200px;width:720px;font-size:92px">Personas + IA,<br><em>trabajando juntas.</em></p>
  <p style="position:absolute;left:72px;bottom:70px;font-size:28px;font-weight:600;color:var(--niebla)">Comunidad y talleres · agenticos.club</p></div>`);
og('web/og-image-1200x630.png');
og('redes/whatsapp/vista-previa-enlace-1200x630.png');
add('redes/whatsapp/icono-grupo-taller-640.png', 640, 640, `<div class="stage" style="background:var(--bosque)">${glow(-60, 220, 760, 560)}<div class="iso" style="position:absolute;left:120px;top:120px;width:400px;height:400px">${logo('isotipo-color-sobre-oscuro')}</div></div>`);

// Skool
add('redes/skool/portada-grupo-1084x576.png', 1084, 576, `<div class="stage">${bg(44)}${glow(560, 300, 560, 340)}
  ${flow({ x: 640, y: 40, w: 400, h: 500, cw: 165 })}
  ${L('horizontal-color-sobre-oscuro', 64, 64, 270)}
  <p class="eb" style="position:absolute;left:64px;top:186px;font-size:16px">Academia + Comunidad</p>
  <p class="d" style="position:absolute;left:64px;top:230px;width:620px;font-size:76px">Menos prompts,<br><em>más sistemas.</em></p>
  <p class="mut" style="position:absolute;left:64px;bottom:64px;width:560px;font-size:22px;line-height:1.45">Construye agentes y automatizaciones que trabajen contigo, aunque no programes.</p></div>`);
const course = (file, a, b, sub) => add(file, 1460, 752, `<div class="stage">${bg(52)}${glow(800, 400, 760, 440)}
  ${flow({ x: 860, y: 60, w: 540, h: 640, cw: 225 })}
  ${L('horizontal-color-sobre-oscuro', 58, 52, 250)}
  <p class="d" style="position:absolute;left:58px;top:180px;width:800px;font-size:132px">${a}<br>${b}</p>
  <p style="position:absolute;left:58px;bottom:70px;font-size:40px;font-weight:600;font-family:'Inter Tight';color:var(--blanco)">${sub}</p></div>`);
course('redes/skool/portada-curso-ejemplo-1460x752.png', 'Tu primer', '<em>agente</em>', 'Contexto · Encargo · <span style="color:var(--menta)">Revisión</span>');
course('redes/skool/portada-curso-plantilla-1460x752.png', 'Titular', 'del curso', 'Subtítulo · tres pasos · <span style="color:var(--menta)">resultado</span>');

// LinkedIn y X (la foto de perfil tapa la esquina inferior izquierda: el texto va a la derecha)
add('redes/linkedin/banner-personal-1584x396.png', 1584, 396, `<div class="stage">${bg(44, 'linear-gradient(90deg,rgba(7,11,11,.4),#070B0B 40%)')}${glow(140, 80, 560, 320)}
  ${flow({ x: 120, y: 0, w: 380, h: 396, cw: 150 })}
  <div style="position:absolute;right:90px;top:90px;text-align:right">
   <div style="width:300px;margin-left:auto">${logo('horizontal-color-sobre-oscuro')}</div>
   <p class="d" style="margin-top:28px;font-size:64px">Menos prompts, <em>más sistemas.</em></p>
   <p class="eb" style="margin-top:20px;font-size:16px">Talleres · Comunidad · Agentes de IA</p></div></div>`);
add('redes/linkedin/banner-pagina-1128x191.png', 1128, 191, `<div class="stage">${bg(32)}${glow(760, 30, 420, 240)}
  ${L('horizontal-color-sobre-oscuro', 56, 58, 260)}
  <p class="d" style="position:absolute;right:60px;top:66px;font-size:48px">Menos prompts, <em>más sistemas.</em></p></div>`);
add('redes/linkedin/post-1200x627.png', 1200, 627, '', { copyOf: 'web/og-image-1200x630.png' }); // se genera abajo con su tamaño
add('redes/x/header-1500x500.png', 1500, 500, `<div class="stage">${bg(44, 'linear-gradient(90deg,rgba(7,11,11,.4),#070B0B 38%)')}${glow(100, 120, 560, 380)}
  ${flow({ x: 90, y: 10, w: 420, h: 480, cw: 170 })}
  <div style="position:absolute;right:90px;top:110px;text-align:right">
   <div style="width:320px;margin-left:auto">${logo('horizontal-color-sobre-oscuro')}</div>
   <p class="d" style="margin-top:30px;font-size:72px">Personas + IA,<br><em>trabajando juntas.</em></p></div></div>`);

// Zoom / Meet (fondo virtual: el centro queda libre para la persona)
add('redes/zoom/fondo-virtual-1920x1080.jpg', 1920, 1080, `<div class="stage">${bg(60, 'radial-gradient(ellipse 40% 60% at 50% 60%,rgba(7,11,11,.85),rgba(7,11,11,.4) 70%)')}${glow(1300, 600, 800, 500)}
  ${flow({ x: 1420, y: 280, w: 460, h: 680, cw: 190 })}
  ${L('horizontal-color-sobre-oscuro', 90, 80, 330)}
  <p class="eb" style="position:absolute;left:96px;bottom:90px;font-size:22px">agenticos.club</p></div>`, { jpg: true });
add('redes/zoom/fondo-virtual-taller-1920x1080.jpg', 1920, 1080, `<div class="stage">${bg(60, 'radial-gradient(ellipse 40% 60% at 50% 60%,rgba(7,11,11,.85),rgba(7,11,11,.4) 70%)')}${glow(1300, 600, 800, 500)}
  ${flow({ x: 1420, y: 280, w: 460, h: 680, cw: 190 })}
  ${L('horizontal-color-sobre-oscuro', 90, 80, 330)}
  <p class="d" style="position:absolute;left:96px;bottom:150px;width:520px;font-size:44px">${TALLER.t1} <em>${TALLER.t2}</em></p>
  <p class="eb" style="position:absolute;left:96px;bottom:90px;font-size:20px">Taller en vivo · agenticos.club</p></div>`, { jpg: true });

// Firma de correo
add('redes/correo/firma-600x150.png', 600, 150, `<div class="stage">${bg(24)}${glow(380, 20, 300, 160)}
  ${L('horizontal-color-sobre-oscuro', 30, 30, 200)}
  <p style="position:absolute;left:32px;bottom:30px;font-size:15px;font-weight:600;color:var(--niebla)">Menos prompts, <span style="color:var(--verde)">más sistemas.</span> · agenticos.club</p></div>`);

// Web: favicons
for (const s of [16, 32, 48, 180, 192, 512]) add(`web/favicon-${s}.png`, s, s, `<div class="iso" style="width:${s}px;height:${s}px">${logo('isotipo-color-sobre-oscuro')}</div>`, { transparent: s < 180 });

(async () => {
  const b = await chromium.launch();
  for (const p of P) {
    if (p.copyOf) continue;
    const out = path.join(KIT, p.file); fs.mkdirSync(path.dirname(out), { recursive: true });
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body style="--W:${p.W}px;--H:${p.H}px">${p.html}</body></html>`;
    const f = path.join(TMP, p.file.replace(/[\/]/g, '__') + '.html'); fs.writeFileSync(f, html);
    const pg = await b.newPage({ viewport: { width: p.W, height: p.H }, deviceScaleFactor: 1 });
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: out, omitBackground: !!p.transparent, type: p.jpg ? 'jpeg' : 'png', quality: p.jpg ? 92 : undefined });
    await pg.close();
  }
  // LinkedIn post 1200x627 = OG recortado
  const og = path.join(KIT, 'web/og-image-1200x630.png');
  const pg = await b.newPage({ viewport: { width: 1200, height: 627 } });
  await pg.goto('file://' + og); await pg.screenshot({ path: path.join(KIT, 'redes/linkedin/post-1200x627.png') });
  await b.close();
  console.log(P.length, 'piezas');
})().catch(e => { console.error(e); process.exit(1); });
