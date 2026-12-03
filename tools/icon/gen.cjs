// Gera o ícone final do Eracrest (proposta B "Colina com estandarte", versão legível em 48 px).
// Uso: node gen.cjs [pasta-de-saída]
const fs = require('node:fs');
const ClipperLib = require('clipper-lib');
const OUT = process.argv[2] || '/home/user/Era_Empires/assets/icon/';
const P = (process.env.P && JSON.parse(process.env.P)) || {};

// ---- parâmetros do desenho (unidades de 108 dp; círculo seguro: centro 54,54, raio 33) ----
const G = Object.assign({
  eH: 30, eCy: 46.5, bold: 110,          // altura do "E", centro vertical, engrossamento (unidades da fonte, total)
  bx0: 37.5, bx1: 70.5, by0: 28.4, tail: 72, notch: 64.5, // estandarte
  poleW: 2.6, poleTop: 25, poleBot: 76,
  barX0: 36.6, barX1: 71.4, barY: 26.2, barH: 2.4,
  finR: 2.5, finY: 24.2,
}, P);

// "E" da Marcellus SC (OFL), unidades da fonte (y para cima, 2048/em)
const E_D = 'M143 1434Q268 1434 391.5 1435.0Q515 1436 618.0 1437.5Q721 1439 794.0 1442.0Q867 1445 893 1450L844 1317Q811 1326 767 1333Q729 1339 674.5 1344.5Q620 1350 549 1350Q525 1350 491.5 1348.5Q458 1347 427 1345Q391 1343 354 1341V795Q457 796 540.0 801.0Q623 806 681 811Q749 817 801 825L770 680Q701 689 629 697Q567 704 494.0 709.5Q421 715 354 715V88Q472 88 571.0 98.0Q670 108 744 121Q830 135 901 154L872 -8Q860 -7 836.0 -6.0Q812 -5 782.5 -4.0Q753 -3 720.5 -2.5Q688 -2 659.0 -1.5Q630 -1 607.5 -0.5Q585 0 575 0H143V4Q149 25 154.5 56.0Q160 87 164.0 133.0Q168 179 170.0 242.5Q172 306 172 391V1042Q172 1127 170.0 1190.5Q168 1254 164.0 1300.5Q160 1347 154.5 1378.0Q149 1409 143 1430V1434Z';

function flatten(d) {
  const t = d.match(/[MQLHVZ]|-?\d*\.?\d+/g); let i = 0, x = 0, y = 0, cmd; const pts = [];
  const num = () => +t[i++];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) cmd = t[i++];
    if (cmd === 'M' || cmd === 'L') { x = num(); y = num(); pts.push([x, y]); }
    else if (cmd === 'H') { x = num(); pts.push([x, y]); }
    else if (cmd === 'V') { y = num(); pts.push([x, y]); }
    else if (cmd === 'Q') { const cx = num(), cy = num(), ex = num(), ey = num();
      for (let k = 1; k <= 10; k++) { const s = k / 10, u = 1 - s;
        pts.push([u * u * x + 2 * u * s * cx + s * s * ex, u * u * y + 2 * u * s * cy + s * s * ey]); }
      x = ex; y = ey; }
    else if (cmd === 'Z') { }
  }
  return pts;
}
const SC = 100; // escala inteira do Clipper
const toC = pts => pts.map(([X, Y]) => ({ X: Math.round(X * SC), Y: Math.round(Y * SC) }));
const fromC = poly => poly.map(p => [p.X / SC, p.Y / SC]);

// "E" engrossado (offset arredondado) e já posicionado em dp
function boldE(cx, cy, h, bold) {
  const co = new ClipperLib.ClipperOffset(2, 0.25 * SC);
  co.AddPath(toC(flatten(E_D)), ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  const sol = new ClipperLib.Paths(); co.Execute(sol, (bold / 2) * SC);
  const s = h / 1458;
  return sol.map(poly => fromC(poly).map(([X, Y]) => [cx + (X - 522) * s, cy - (Y - 721) * s]));
}
const r2 = n => +n.toFixed(2);
const dOf = polys => polys.map(p => 'M' + p.map(([x, y]) => `${r2(x)} ${r2(y)}`).join('L') + 'Z').join('');
const circlePts = (cx, cy, r, n = 48) => Array.from({ length: n }, (_, k) => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n)]);
const rectPts = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function clip(op, subj, clp) {
  const c = new ClipperLib.Clipper(); const sc = p => toC(p);
  c.AddPaths(subj.map(sc), ClipperLib.PolyType.ptSubject, true);
  c.AddPaths(clp.map(sc), ClipperLib.PolyType.ptClip, true);
  const sol = new ClipperLib.Paths(); c.Execute(op, sol, ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  return sol.map(fromC);
}
// simplifica pontos quase colineares (arquivos menores)
const tidy = polys => polys.map(p => fromC(ClipperLib.Clipper.CleanPolygon(toC(p), 0.04 * SC)));

const E = tidy(boldE(54, G.eCy, G.eH, G.bold));
const banner = [[G.bx0, G.by0], [G.bx1, G.by0], [G.bx1, G.tail], [54, G.notch], [G.bx0, G.tail]];
const pole = rectPts(54 - G.poleW / 2, G.poleTop, 54 + G.poleW / 2, G.poleBot);
const bar = rectPts(G.barX0, G.barY, G.barX1, G.barY + G.barH);
const fin = circlePts(54, G.finY, G.finR);

// ---- camadas ----
const fundo = `<rect width="108" height="108" fill="#2a2152"/>
<circle cx="54" cy="70" r="31" fill="#7a3f55"/>
<circle cx="54" cy="70" r="23" fill="#ffc861"/>
<path d="M0 77L20 70.5 36 74.5 54 69 72 74.5 88 70 108 76V108H0Z" fill="#3a3466"/>
<path d="M0 95Q28 89 40 82.5Q49 75.5 54 75Q59 75.5 68 82.5Q80 89 108 93V108H0Z" fill="#1d4a52"/>`;
const frente = `<path d="${dOf([pole])}" fill="#efe3c2"/>
<path d="M${G.bx0} ${G.by0}H${G.bx1}V${G.tail}L54 ${G.notch}L${G.bx0} ${G.tail}Z" fill="#c0414f" stroke="#7d2232" stroke-width=".9" stroke-linejoin="round"/>
<rect x="${G.barX0}" y="${G.barY}" width="${r2(G.barX1 - G.barX0)}" height="${G.barH}" rx="${G.barH / 2}" fill="#efe3c2"/>
<circle cx="54" cy="${G.finY}" r="${G.finR}" fill="#f4bd50"/>
<path d="${dOf(E)}" fill="#ffe3a1"/>`;
// monocromático: estandarte + mastro + travessa + ponta, com o "E" vazado
const silhueta = clip(ClipperLib.ClipType.ctDifference, clip(ClipperLib.ClipType.ctUnion, [banner, pole, bar, fin], []), E);
const mono = `<path fill="#000" fill-rule="evenodd" d="${dOf(tidy(silhueta))}"/>`;

// verifica a zona segura (círculo de 66 dp)
let maxR = 0; for (const p of [banner, pole, bar, fin, ...E]) for (const [x, y] of p) maxR = Math.max(maxR, Math.hypot(x - 54, y - 54));
const eb = E.flat(); const ey = eb.map(p => p[1]), ex = eb.map(p => p[0]);
console.log(`raio máx. da frente: ${maxR.toFixed(2)} dp (limite 33); E: ${Math.min(...ex).toFixed(1)}–${Math.max(...ex).toFixed(1)} x ${Math.min(...ey).toFixed(1)}–${Math.max(...ey).toFixed(1)}; E em 48 px ≈ ${((Math.max(...ey) - Math.min(...ey)) / 72 * 48).toFixed(1)} px`);
if (maxR > 33) throw new Error('fora da zona segura');

const NOTE = '<!-- Eracrest — ícone do app (proposta B "Colina com estandarte", versão final). Gerado por script; o "E" é a letra da Marcellus SC (OFL) engrossada e convertida em caminho. -->';
const svg = (vb, w, label, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w}" viewBox="${vb}" role="img" aria-label="${label}">\n${NOTE}\n${extra}${body}\n</svg>\n`;
const files = {
  'eracrest-512.svg': svg('18 18 72 72', 512, 'Eracrest', fundo + '\n' + frente, '<!-- Play Store 512×512: área visível (72 dp) do ícone adaptativo de 108 dp. -->\n'),
  'ic_launcher_background.svg': svg('0 0 108 108', 432, 'Eracrest (fundo)', fundo, '<!-- Ícone adaptativo: camada de FUNDO, 108×108 dp (só 72 dp aparecem; o resto é para o efeito de movimento). -->\n'),
  'ic_launcher_foreground.svg': svg('0 0 108 108', 432, 'Eracrest (frente)', frente, '<!-- Ícone adaptativo: camada da FRENTE, 108×108 dp, fundo transparente; tudo dentro do círculo seguro de 66 dp. -->\n'),
  'ic_launcher_monochrome.svg': svg('0 0 108 108', 432, 'Eracrest (monocromático)', mono, '<!-- Android 13+: ícone temático. Uma cor só (o sistema troca a cor); o "E" é vazado. 108×108 dp, dentro do círculo seguro de 66 dp. -->\n'),
  'favicon.svg': svg('18 18 72 72', 32, 'Eracrest', `<clipPath id="r"><rect x="18" y="18" width="72" height="72" rx="13"/></clipPath>\n<g clip-path="url(#r)">\n${fundo}\n${frente}\n</g>`, '<!-- Favicon (aba do navegador): o mesmo desenho com cantos arredondados. -->\n'),
};
for (const [n, c] of Object.entries(files)) fs.writeFileSync(OUT + n, c);
