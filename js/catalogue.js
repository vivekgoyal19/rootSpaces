{
  const PAGE = 48, st = { c: 'All', n: PAGE };
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.c))];
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-');
  const q = $('#q'), type = $('#type'), light = $('#light'), fam = $('#fam'), grid = $('.grid'), dlg = $('dialog');
  const uniq = k => [...new Set(PRODUCTS.filter(p => p.c === 'Blinds').map(p => p[k]).filter(Boolean))];
  const fill = (el, a) => el.insertAdjacentHTML('beforeend', a.map(x => `<option>${esc(x)}</option>`).join(''));
  fill(type, uniq('t')); fill(light, uniq('l')); fill(fam, uniq('f').sort());

  const words = p => [p.s, p.v, p.t, p.c, p.l, p.f, p.d, p.own ? 'custom' : 'vista'].join(' ').toLowerCase();
  const index = new Map(PRODUCTS.map(p => [p.id, words(p)]));
  // the unfiltered view takes one product from each type in turn, so it opens with variety
  const groups = [...new Set(PRODUCTS.map(p => p.t))].map(t => PRODUCTS.filter(p => p.t === t)), mixed = [];
  for (let i = 0; mixed.length < PRODUCTS.length; i++) for (const g of groups) if (g[i]) mixed.push(g[i]);
  const found = () => { const w = q.value.toLowerCase().split(/\s+/).filter(Boolean), bl = st.c === 'All' || st.c === 'Blinds';
    const plain = st.c === 'All' && !w.length && !type.value && !light.value && !fam.value;
    return (plain ? mixed : PRODUCTS).filter(p => (st.c === 'All' || p.c === st.c) && w.every(x => index.get(p.id).includes(x)) && (!bl || ((!type.value || p.t === type.value) && (!light.value || p.l === light.value) && (!fam.value || p.f === fam.value)))); };

  const draw = () => {
    const a = found(), bl = st.c === 'All' || st.c === 'Blinds';
    document.querySelectorAll('.bl').forEach(e => e.hidden = !bl);
    $('.cats').innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === st.c}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    $('#n').textContent = a.length === 1 ? '1 product' : `${a.length} products`;
    grid.innerHTML = a.slice(0, st.n).map(p => `<button type="button" class="card" data-id="${p.id}"><div class="art">${pic(p)}</div><b>${esc(p.v || p.s)}</b><span>${esc(p.v ? p.s + ', ' + p.t.toLowerCase() : p.t)}</span></button>`).join('');
    $('.more').hidden = a.length <= st.n; $('.empty').hidden = a.length > 0;
    $('#reset').hidden = !(q.value || type.value || light.value || fam.value || st.c !== 'All');
  };
  const again = () => { st.n = PAGE; draw(); };
  const pick = c => { st.c = c; again(); };
  $('.cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c; history.replaceState(null, '', c === 'All' ? location.pathname : '#' + slug(c)); pick(c); [...$('.cats').children].find(x => x.dataset.c === c).focus({ preventScroll: true }); };
  q.oninput = again; type.onchange = light.onchange = fam.onchange = again;
  $('#reset').onclick = () => { q.value = type.value = light.value = fam.value = ''; history.replaceState(null, '', location.pathname); pick('All'); };
  $('.more button').onclick = () => { const i = st.n; st.n += PAGE; draw(); grid.children[i]?.focus({ preventScroll: true }); };

  const open = id => {
    const p = byId(id), ph = photos(p), sw = shades(p), on = list.get().includes(id);
    const rows = { ...(p.l && { 'Light control': p.l }), ...p.sp };
    dlg.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><div class="dlg"><div class="look"><div class="art">${pic(p, 0, title(p))}</div>${ph.length > 1 ? `<div class="views">${ph.map((u, i) => `<button type="button" aria-label="Photo ${i + 1}" aria-pressed="${!i}"><img src="${u}" alt=""></button>`).join('')}</div>` : ''}</div><div><h2 id="dt">${esc(title(p))}</h2><p>${p.own ? 'Made to order by Root Spaces' : 'Vista ' + esc(p.t.toLowerCase())}</p>${p.d ? `<p>${esc(p.d)}</p>` : ''}
      ${Object.keys(rows).length ? `<table>${Object.entries(rows).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>` : '<br>'}
      ${sw.length ? `<p><strong>Shades</strong></p><div class="shades">${sw.map((u, i) => `<img src="${u}" alt="Shade ${i + 1}" width="52" height="52">`).join('')}</div>` : ''}
      <div class="row"><a class="btn dark" target="_blank" rel="noopener" href="${waLink(`Hello Root Spaces, I would like a price for: ${title(p)} (${p.t}).`)}">Ask for a price</a><button class="btn line" type="button" id="save">${on ? 'Remove from shortlist' : 'Add to shortlist'}</button></div>
      <p class="note">${ph.length ? 'Photos are' : 'The picture is'} a guide; colours vary by screen. Ask to see a sample before you order.</p></div></div>`;
    $('.x', dlg).onclick = () => dlg.close();
    $('#save').onclick = e => { list.toggle(id); e.target.textContent = list.get().includes(id) ? 'Remove from shortlist' : 'Add to shortlist'; };
    const views = [...dlg.querySelectorAll('.views button')];
    views.forEach((b, i) => b.onclick = () => { $('.look .art', dlg).innerHTML = pic(p, i, `${title(p)}, photo ${i + 1}`); views.forEach(x => x.setAttribute('aria-pressed', x === b)); });
    dlg.showModal();
  };
  grid.onclick = e => { const c = e.target.closest('.card'); if (c) open(c.dataset.id); };
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

  // links such as catalogue.html#awnings or #roller-blinds open filtered
  const route = () => { const h = location.hash.slice(1); type.value = light.value = fam.value = q.value = ''; const t = uniq('t').find(x => slug(x).startsWith(h)); const c = cats.find(x => slug(x) === h); if (c) pick(c); else if (h && t) { type.value = t; pick('Blinds'); } else pick('All'); };
  addEventListener('hashchange', route); route();
}
