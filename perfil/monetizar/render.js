// node render.js → guia_cordon_perfecto.pdf, checklist_gratis.pdf, portada_guia.jpg, preview_*.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const u = f => 'file://' + path.join(__dirname, f);
  for (const [src, out] of [['guia.html', 'guia_cordon_perfecto.pdf'], ['checklist.html', 'checklist_gratis.pdf']]) {
    await p.goto(u(src), { waitUntil: 'networkidle' });
    await p.pdf({ path: path.join(__dirname, out), format: 'Letter', printBackground: true, preferCSSPageSize: true });
  }
  await p.setViewportSize({ width: 1080, height: 1350 });
  await p.goto(u('portada.html'), { waitUntil: 'networkidle' });
  await p.screenshot({ path: path.join(__dirname, 'portada_guia.jpg'), quality: 90 });
  await b.close();
  console.log('RENDER_OK');
})();
