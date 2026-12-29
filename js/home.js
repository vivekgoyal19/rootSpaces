{
  // category pictures
  document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = art(el.dataset.art === 'zebra' ? PRODUCTS.find(p => p.v === 'SDSR 06') : byId(el.dataset.art)); });
  document.querySelectorAll('[data-n]').forEach(el => { el.textContent = PRODUCTS.filter(p => p.c === 'Blinds' ? p.t === el.dataset.n : p.c === el.dataset.n).length; });

  // hero blind: real fabrics from the catalogue
  const range = $('#drop'), dots = $('.dots');
  const picks = ['SDAM 03 Peach', 'SDSR 06', 'SDAM 07 Grey', 'SDAM 09 Deep Blue'].map(v => PRODUCTS.find(p => p.v === v)).filter(Boolean);
  const lower = () => { const h = 30 + range.value * 3.4; $('#cut').setAttribute('height', h); $('#rail').setAttribute('y', 96 + h - 8); $('#dim').setAttribute('opacity', range.value * .0022); $('#sun').setAttribute('opacity', .6 - range.value * .0045); };
  const fabric = i => { const c = picks[i].h; $('#solid').setAttribute('fill', c); $('#mesh').setAttribute('fill', mix(c, .55)); $('#rail').setAttribute('fill', mix(c, -.3)); $('#head').setAttribute('fill', mix(c, -.15)); [...dots.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
  dots.innerHTML = picks.map(p => `<button type="button" style="background:${p.h}" aria-label="${esc(title(p))}" title="${esc(title(p))}"></button>`).join('');
  [...dots.children].forEach((b, i) => b.onclick = () => fabric(i));
  range.oninput = lower; fabric(0); lower();

  // enquiry
  const f = $('form'), chips = $('#chips');
  const draw = () => { const a = list.get(); $('#picked').hidden = !a.length; chips.innerHTML = a.map(id => `<li>${esc(title(byId(id)))}<button type="button" data-id="${id}" aria-label="Remove ${esc(title(byId(id)))}">×</button></li>`).join(''); };
  document.addEventListener('list', draw);
  chips.onclick = e => { const b = e.target.closest('button'); if (b) list.toggle(b.dataset.id); };
  const text = () => {
    const v = id => $('#' + id).value.trim(), a = list.get();
    return ['Hello Root Spaces, I would like a quote.\n', `Name: ${v('name')}`, v('phone') && `Phone: ${v('phone')}`, v('area') && `Location: ${v('area')}`, `Interested in: ${v('need')}`, v('note') && `Details: ${v('note')}`, a.length && '\nShortlisted products:\n' + a.map(id => { const p = byId(id); return `- ${title(p)} (${p.t})`; }).join('\n')].filter(Boolean).join('\n');
  };
  const ok = () => { const good = $('#name').value.trim(); $('#msg').textContent = good ? '' : 'Please add your name so we know who to reply to.'; if (!good) $('#name').focus(); return good; };
  f.onsubmit = e => { e.preventDefault(); if (ok()) location.href = waLink(text()); };
  $('#mail').onclick = () => { if (ok()) location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Quote request from ' + $('#name').value.trim())}&body=${encodeURIComponent(text())}`; };
}
