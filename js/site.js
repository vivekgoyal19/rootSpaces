// Shared by both pages: contact details, drawn product art, shortlist, menu.
const PHONE = '919310146486', EMAIL = 'rootspaces01@gmail.com';
// Contact form delivery through Web3Forms. To replace the key, get a free one at https://web3forms.com with the company email, and paste it here.
// The key is meant to be public. If it is empty, the form opens the visitor's email app instead.
const FORM_KEY = 'd2f67f5f-29ea-43ae-a0df-674bde209268';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const byId = id => PRODUCTS.find(p => p.id === id);
const title = p => p.v ? `${p.s} – ${p.v}` : p.s;
const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

/* ---------- shortlist, kept in this browser ---------- */
const list = {
  get() { try { return JSON.parse(localStorage.getItem('rs-list') || '[]').filter(byId); } catch { return list.mem || []; } },
  set(ids) { list.mem = ids; try { localStorage.setItem('rs-list', JSON.stringify(ids)); } catch {} list.show(); },
  toggle(id) { const a = list.get(); list.set(a.includes(id) ? a.filter(x => x !== id) : [...a, id]); },
  show() { $('#count').textContent = list.get().length; document.dispatchEvent(new Event('list')); }
};

/* ---------- colour helper: mix hex with black (t<0) or white (t>0) ---------- */
const mix = (h, t) => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t).toString(16).padStart(2, '0'); }).join('');

/* ---------- product art ---------- */
let uid = 0;
const svg = (body, box = '0 0 300 200') => `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
function art(p) {
  const h = p.h, d = mix(h, -.18), dd = mix(h, -.4), l = mix(h, .3), k = 'g' + uid++;
  const css = b => `<i style="background:${b}"></i>`;
  if (/^Roller/.test(p.t)) return css(`linear-gradient(100deg,rgba(255,255,255,.22),rgba(0,0,0,.09)),repeating-linear-gradient(0deg,rgba(0,0,0,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(0,0,0,.04) 0 1px,transparent 1px 3px),${h}`);
  if (/^Sheer/.test(p.t)) return css(`linear-gradient(100deg,rgba(255,255,255,.18),rgba(0,0,0,.07)),repeating-linear-gradient(180deg,${h} 0 27px,${d} 27px 28px,${mix(h, .62)} 28px 45px,${d} 45px 46px)`);
  if (/^Wooden ven/.test(p.t)) return css(`linear-gradient(90deg,transparent 22%,${dd} 22% 23.5%,transparent 23.5% 76%,${dd} 76% 77.5%,transparent 77.5%),repeating-linear-gradient(180deg,${l} 0 2px,${h} 2px 17px,${dd} 17px 22px)`);
  const pane = '<rect width="300" height="200" fill="#e9e2d5"/><rect x="50" y="24" width="200" height="176" fill="#cfe0e2"/><path d="M50 150q50-34 100-10t100-14v74H50z" fill="#93a777"/>';
  const g = (stops, v) => `<linearGradient id="${k}" ${v ? 'x2="0" y2="1"' : ''}>${stops}</linearGradient>`;
  const roll = `<linearGradient id="${k}" x2="0" y2="1"><stop stop-color="${l}"/><stop offset=".7" stop-color="${h}"/><stop offset="1" stop-color="${dd}"/></linearGradient>`;
  const A = {
    roman: () => pane + roll + [0, 1, 2, 3].map(i => `<path d="M42 ${18 + i * 30}h216v34q-108 8-216 0z" fill="url(#${k})"/>`).join(''),
    cellular: () => pane + roll + Array.from({ length: 13 }, (_, i) => `<rect x="42" y="${16 + i * 10}" width="216" height="10" fill="url(#${k})"/>`).join(''),
    contour: () => pane + `<rect x="42" y="16" width="216" height="140" fill="${l}" opacity=".7"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M42 ${26 + i * 27}q108-9 216 0v13q-108 9-216 0z" fill="${h}"/>`).join(''),
    vertical: () => pane + `<rect x="38" y="14" width="224" height="8" fill="${dd}"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${42 + i * 17} 22h14v164h-14z" fill="${i % 2 ? h : l}"/><path d="M${54 + i * 17} 22h2v164h-2z" fill="${dd}" opacity=".5"/>`).join(''),
    aluminium: () => pane + Array.from({ length: 19 }, (_, i) => `<path d="M42 ${18 + i * 8}h216v5H42z" fill="${i % 2 ? h : l}"/>`).join('') + `<path d="M90 14v158M210 14v158" stroke="${dd}"/>`,
    energy: () => pane + `<rect x="42" y="16" width="216" height="140" fill="${h}" opacity=".86"/><path d="M42 156 182 16h40L82 156z" fill="#fff" opacity=".35"/><rect x="42" y="154" width="216" height="6" fill="${dd}"/>`,
    skylight: () => `<path d="M0 0h300v200H0z" fill="#e3dccd"/><path d="m70 30 150-10 50 150-190 14z" fill="#fff"/><path d="m82 40 130-9 42 128-163 12z" fill="#bcd8e2"/><path d="m82 40 130-9 24 72-149 10z" fill="${h}"/>` + [1, 2, 3, 4, 5, 6].map(i => `<path d="m${82 + i * .8} ${40 + i * 10.4} ${130 + i * 2.6}-${9 + i * .2}" stroke="${dd}" opacity=".45"/>`).join(''),
    plank: () => `<rect width="300" height="200" fill="${dd}"/>` + Array.from({ length: 6 }, (_, r) => [0, 1, 2].map(c => { const x = c * 150 - (r * 67) % 150, t = ((r * 7 + c * 5) % 5 - 2) * .06; return `<rect x="${x}" y="${r * 34}" width="149" height="33" fill="${mix(h, t)}"/><path d="M${x + 8} ${r * 34 + 11}q60-6 130 1M${x + 14} ${r * 34 + 22}q50 5 118-1" stroke="${dd}" opacity=".3" fill="none"/>`; }).join('')).join(''),
    chevron: () => `<rect width="300" height="200" fill="${dd}"/>` + Array.from({ length: 5 }, (_, c) => Array.from({ length: 13 }, (_, r) => `<path d="M${c * 60} ${r * 22 - 60 + (c % 2 ? 0 : 40)}l60 ${c % 2 ? 40 : -40}v21l-60 ${c % 2 ? -40 : 40}z" fill="${mix(h, ((r * 3 + c * 2) % 5 - 2) * .07)}"/>`).join('')).join(''),
    herringbone: () => { // cell (x,y): planks four cells long, alternating direction along each diagonal
      const u = 17; let o = '';
      for (let y = -14; y < 14; y++) for (let n = -4; n < 4; n++) {
        const x = y + n * 8, t = i => ((i % 5 + 5) % 5 - 2) * .07;
        o += `<rect x="${x * u}" y="${y * u}" width="${4 * u - 1}" height="${u - 1}" fill="${mix(h, t(y * 3 + n))}"/><rect x="${(x - 1) * u}" y="${y * u}" width="${u - 1}" height="${4 * u - 1}" fill="${mix(h, t(y * 2 + n + 1) + .06)}"/>`;
      }
      return `<rect width="300" height="200" fill="${dd}"/><g transform="translate(150 100) rotate(45)">${o}</g>`; },
    awning: () => { const drop = /drop/.test(p.id), tun = /tunnel/.test(p.id), but = /butter/.test(p.id), hood = /dutch/.test(p.id), n = 10; const base = `<rect width="300" height="200" fill="#ece5d8"/><rect x="70" y="80" width="160" height="120" fill="#4c5a55"/><rect x="78" y="88" width="69" height="112" fill="#b9cdcb"/><rect x="153" y="88" width="69" height="112" fill="#b9cdcb"/><path d="M0 190h300v10H0z" fill="#b8ab93"/>`;
      const st = (f) => Array.from({ length: n }, (_, i) => f(i, i % 2 ? '#fbf7ee' : h)).join('');
      if (drop) return base + st((i, c) => `<rect x="${60 + i * 18}" y="30" width="18" height="120" fill="${c}"/>`) + `<rect x="54" y="22" width="192" height="12" rx="5" fill="${dd}"/><rect x="58" y="148" width="184" height="6" fill="${dd}"/>`;
      if (tun) return `<rect width="300" height="200" fill="#dfe6da"/><path d="M0 170h300v30H0z" fill="#b8ab93"/>` + [0, 1, 2, 3].map(i => `<path d="M${40 + i * 24} 185V${95 + i * 8}a${110 - i * 24} ${80 - i * 14} 0 0 1 ${220 - i * 48} 0V185h-${16 - i * 2}V${95 + i * 8}a${94 - i * 22} ${66 - i * 12} 0 0 0-${188 - i * 44} 0V185z" fill="${i % 2 ? '#fbf7ee' : mix(h, -i * .08)}"/>`).join('');
      if (but) return `<rect width="300" height="200" fill="#dbe5dc"/><path d="M0 176h300v24H0z" fill="#b8ab93"/><path d="M146 60h8v124h-8z" fill="${dd}"/>` + st((i, c) => i < 5 ? `<path d="M${150 - i * 4} 50 ${150 - (i + 1) * 4} 50 ${150 - (i + 1) * 25} 96v12H${150 - i * 25}V96z" fill="${c}"/><path d="M${150 + i * 4} 50 ${150 + (i + 1) * 4} 50 ${150 + (i + 1) * 25} 96v12H${150 + i * 25}V96z" fill="${c}"/>` : '') + `<rect x="124" y="42" width="52" height="10" rx="5" fill="${dd}"/>`;
      if (hood) return base + st((i, c) => `<path d="M${150 + (i - 5) * 17} 30Q${150 + (i - 5) * 24} 40 ${150 + (i - 5) * 23} 100h23Q${150 + (i - 4) * 24} 40 ${150 + (i - 4) * 17} 30z" fill="${c}"/>`);
      return base + st((i, c) => `<path d="M${70 + i * 16} 34h16L${40 + (i + 1) * 22} 92v8a11 9 0 0 1-22 0v-8z" fill="${c}"/>`) + `<rect x="64" y="26" width="172" height="10" rx="4" fill="${dd}"/>`; },
    umbrella: () => { const side = /side/.test(p.id), gz = /gazebo|garden/.test(p.id), px = side ? 252 : 147; return `<rect width="300" height="200" fill="#d9e6e3"/><path d="M0 150q80-26 160-8t140-10v68H0z" fill="#9caf80"/><rect x="${px}" y="${side ? 26 : 40}" width="6" height="146" fill="#6b5a44"/>` + (side ? `<path d="M150 34q60-24 106-4" stroke="#6b5a44" stroke-width="6" fill="none"/>` : '') + (gz ? `<path d="M150 26 34 84h232z" fill="${h}"/><path d="M150 26 110 84h80z" fill="${l}"/><path d="M34 84h232v14H34z" fill="${dd}"/>` : `<path d="M150 32C92 34 52 60 42 94q18-9 36 0 18-9 36 0 18-9 36 0 18-9 36 0 18-9 36 0 18-9 36 0C248 60 208 34 150 32z" fill="${h}"/><path d="M150 32c-22 12-34 34-36 62q18-9 36 0 18-9 36 0c-2-28-14-50-36-62z" fill="${l}"/>`) + `<ellipse cx="${side ? 255 : 150}" cy="174" rx="26" ry="6" fill="#6b5a44"/><path d="M96 142h${side ? 90 : 108}v6H96zM108 148h4v26h-4zM${side ? 172 : 188} 148h4v26h-4z" fill="#8a6b45"/>`; },
    curtain: () => pane + g(`<stop stop-color="${dd}"/><stop offset=".45" stop-color="${l}"/><stop offset="1" stop-color="${d}"/>`) + `<rect x="50" y="14" width="200" height="186" fill="#fff" opacity=".42"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${6 + i * 19} 14h19l${i > 2 ? -3 : 2} 186h-19z" fill="url(#${k})"/><path d="M${199 + i * 19} 14h19l2 186h-19z" fill="url(#${k})"/>`).join('') + `<rect y="8" width="300" height="7" fill="#7a6138"/>`,
    track: () => { const id = p.id, fire = /fire/.test(id), hosp = /hosp/.test(id); if (fire) return `<rect width="300" height="200" fill="#e4ded2"/><rect x="60" y="22" width="180" height="178" fill="#41453a"/><rect x="60" y="22" width="180" height="112" fill="${h}"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M60 ${42 + i * 20}h180" stroke="${dd}" opacity=".5"/>`).join('') + `<rect x="48" y="12" width="204" height="18" fill="#5c5f55"/><rect x="60" y="130" width="180" height="8" fill="#2f3228"/>`;
      const folds = (n, x, y, w, ht) => g(`<stop stop-color="${dd}"/><stop offset=".45" stop-color="${l}"/><stop offset="1" stop-color="${d}"/>`) + Array.from({ length: n }, (_, i) => `<rect x="${x + i * w}" y="${y}" width="${w}" height="${ht}" fill="url(#${k})"/>`).join('');
      const wall = '<rect width="300" height="200" fill="#ece5d8"/>';
      if (/curved/.test(id)) return wall + g(`<stop stop-color="${dd}"/><stop offset=".45" stop-color="${l}"/><stop offset="1" stop-color="${d}"/>`) + Array.from({ length: 13 }, (_, i) => { const x = 30 + i * 18.5, y = 52 - Math.sin(i / 12 * Math.PI) * 24; return `<rect x="${x}" y="${y}" width="18.5" height="${148 + 24}" fill="url(#${k})"/>`; }).join('') + `<path d="M26 54Q150-8 274 54" stroke="#6b5a44" stroke-width="7" fill="none"/>`;
      if (/panel/.test(id)) return wall + [0, 1, 2, 3].map(i => `<rect x="${30 + i * 58}" y="${36 + i % 2 * 3}" width="64" height="164" fill="${i % 2 ? h : l}" stroke="${d}"/>`).join('') + '<path d="M20 28h260v5H20zM20 36h260v4H20z" fill="#6b5a44"/>';
      if (hosp) return `<rect width="300" height="200" fill="#e6ecea"/>` + folds(12, 30, 66, 20, 124) + `<rect x="30" y="34" width="240" height="34" fill="${l}" opacity=".55"/><path d="M30 42h240M30 50h240M30 58h240" stroke="#fff"/><rect x="20" y="26" width="260" height="8" fill="#8d9492"/>`;
      return wall + folds(5, 24, 44, 19, 156) + `<g transform="translate(157)">${folds(5, 24, 44, 19, 156)}</g><rect x="14" y="32" width="272" height="9" rx="4" fill="#6b5a44"/>` + (/motor/.test(id) ? '<rect x="262" y="32" width="18" height="52" rx="4" fill="#383d1f"/><circle cx="271" cy="74" r="3" fill="#c9a45c"/>' : ''); },
    upvc: () => `<rect width="300" height="200" fill="#e9e2d5"/><rect x="26" y="12" width="248" height="188" fill="#cfe0e2"/><path d="M26 140q60-40 120-12t128-20v92H26z" fill="#8ba06d"/><path d="M26 168h248v32H26z" fill="#b6c593"/><path d="m40 150 90-138h34L60 172zM176 180 268 30v50l-60 110z" fill="#fff" opacity=".28"/><g fill="none" stroke="${h}"><rect x="26" y="12" width="248" height="194" stroke-width="10"/><path d="M150 12v188" stroke-width="16"/></g><path d="M139 96h4v26h-4z" fill="#d8d4c8"/><path d="M150 14v186" stroke="#1f231c"/>`,
    mesh: () => `<rect width="300" height="200" fill="#e9e2d5"/><rect x="26" y="12" width="248" height="188" fill="#cfe0e2"/><path d="M26 140q60-40 120-12t128-20v92H26z" fill="#8ba06d"/>` + Array.from({ length: 17 }, (_, i) => `<path d="M${30 + i * 10} 14h5v186h-5z" fill="${dd}" opacity=".42"/><path d="M${35 + i * 10} 14h5v186h-5z" fill="${l}" opacity=".42"/>`).join('') + `<rect x="198" y="12" width="9" height="188" fill="#383d1f"/><rect x="26" y="12" width="248" height="194" fill="none" stroke="#383d1f" stroke-width="9"/>`
  };
  return svg((A[p.a] || A.track)());
}

/* ---------- photos, with the drawings above as backup ---------- */
const USE_PHOTOS = true; // set to false to show the drawn pictures everywhere
const photos = p => !USE_PHOTOS ? [] : p.src ? [p.src] : Array.from({ length: p.ph || 0 }, (_, i) => `assets/photos/${p.id}-${i + 1}.webp`);
const shades = p => !USE_PHOTOS ? [] : Array.from({ length: p.sw || 0 }, (_, i) => `assets/photos/${p.id}-s${i + 1}.webp`);
const pic = (p, i = 0, alt = '') => photos(p)[i] ? `<img src="${photos(p)[i]}" alt="${esc(alt)}" data-p="${p.id}" loading="lazy" decoding="async">` : art(p);
// a photo that fails to load is replaced by its drawing
document.addEventListener('error', e => { const el = e.target; if (el.tagName === 'IMG' && el.dataset.p) el.outerHTML = art(byId(el.dataset.p)); }, true);

/* ---------- header ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const b = $('.burger'), n = $('.top nav');
  b.onclick = () => b.setAttribute('aria-expanded', n.classList.toggle('open'));
  n.onclick = e => { if (e.target.closest('a')) { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } };
  list.show();
});
