// Vista previa del Media Hub: portadas (1.ª página de PDF, fotograma de video) y visor de PDF con pdf.js.
// pdf.js vive en vendor/pdfjs (copia local, sin CDN) y solo se descarga cuando hace falta.
const base = (p) => new URL(p, import.meta.url).href;
let pdfjsCarga;

function pdfjs() {
  pdfjsCarga ??= import('./vendor/pdfjs/pdf.min.mjs?v=6.5.438').then((lib) => {
    lib.GlobalWorkerOptions.workerSrc = base('vendor/pdfjs/pdf.worker.min.mjs?v=6.5.438');
    return lib;
  });
  return pdfjsCarga;
}

async function abrirPDF(url) {
  const lib = await pdfjs();
  return lib.getDocument({
    url,
    isEvalSupported: false, // nunca compilar código desde el PDF
    standardFontDataUrl: base('vendor/pdfjs/standard_fonts/'),
    wasmUrl: base('vendor/pdfjs/wasm/'),
  });
}

const aBlob = (c) => new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.86));

// Primera página de un PDF (o .ai compatible con PDF) → JPEG de 720 px de ancho.
export async function portadaPDF(url, ancho = 720) {
  const tarea = await abrirPDF(url);
  tarea.promise.catch(() => {});
  try {
    const doc = await tarea.promise;
    const pag = await doc.getPage(1);
    const v1 = pag.getViewport({ scale: 1 });
    const vp = pag.getViewport({ scale: Math.min(ancho / v1.width, 4) });
    const c = document.createElement('canvas');
    c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await pag.render({ canvasContext: ctx, viewport: vp }).promise;
    return { blob: await aBlob(c), paginas: doc.numPages };
  } finally {
    tarea.destroy();
  }
}

// Un fotograma del video (al 10 % o en el segundo 1) → JPEG de 720 px como máximo.
export function fotogramaVideo(url, max = 720) {
  return new Promise((ok, mal) => {
    const v = document.createElement('video');
    const limpiar = () => { clearTimeout(t); v.removeAttribute('src'); v.load(); };
    const t = setTimeout(() => { limpiar(); mal(new Error('El video tardó demasiado')); }, 25000);
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.onerror = () => { limpiar(); mal(new Error('El navegador no puede decodificar este video')); };
    v.onloadedmetadata = () => {
      const d = Number.isFinite(v.duration) ? v.duration : 0;
      v.currentTime = d ? Math.min(1, d * 0.1) : 0.1;
    };
    v.onseeked = async () => {
      if (!v.videoWidth) { limpiar(); return mal(new Error('Sin imagen')); }
      const k = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
      c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      const r = { blob: await aBlob(c), ancho: v.videoWidth, alto: v.videoHeight };
      limpiar(); ok(r);
    };
    v.src = url;
  });
}

// Visor de PDF: todas las páginas en columna, ajustadas al ancho, renderizadas al acercarse.
// Devuelve el control al instante (para poder cerrarlo aunque el PDF siga cargando); `listo` avisa si falla.
export function visorPDF(cont, url, alCambiarPagina) {
  let vivo = true, tarea, io, ioPag;
  const control = { destruir() { vivo = false; io?.disconnect(); ioPag?.disconnect(); tarea?.destroy(); } };
  control.listo = (async () => {
    tarea = await abrirPDF(url);
    tarea.promise.catch(() => {}); // al cerrar el visor a media carga, pdf.js rechaza: no es un error
    if (!vivo) { tarea.destroy(); return; }
    const doc = await tarea.promise;
    if (!vivo) return;
    const v1 = (await doc.getPage(1)).getViewport({ scale: 1 });
    const ancho = Math.max(200, Math.min(cont.clientWidth - 32, 1000));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cont.innerHTML = '';
    const hojas = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const h = document.createElement('div');
      h.className = 'hoja'; h.dataset.n = n;
      h.style.width = ancho + 'px';
      h.style.aspectRatio = `${v1.width} / ${v1.height}`;
      cont.append(h); hojas.push(h);
    }
    const pintar = async (h) => {
      if (h.dataset.listo) return;
      h.dataset.listo = '1';
      try {
        const pag = await doc.getPage(+h.dataset.n);
        if (!vivo) return;
        const b1 = pag.getViewport({ scale: 1 });
        h.style.aspectRatio = `${b1.width} / ${b1.height}`;
        const vp = pag.getViewport({ scale: (ancho / b1.width) * dpr });
        const c = document.createElement('canvas');
        c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        await pag.render({ canvasContext: ctx, viewport: vp }).promise;
        if (vivo) h.append(c);
      } catch (e) {
        if (vivo) h.textContent = 'No se pudo mostrar esta página';
      }
    };
    io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && pintar(e.target)), { root: cont, rootMargin: '800px 0px' });
    ioPag = new IntersectionObserver((es) => {
      const v = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (v) alCambiarPagina?.(+v.target.dataset.n, doc.numPages);
    }, { root: cont, threshold: [0.25, 0.5, 0.75] });
    hojas.forEach((h) => { io.observe(h); ioPag.observe(h); });
    alCambiarPagina?.(1, doc.numPages);
  })();
  return control;
}
