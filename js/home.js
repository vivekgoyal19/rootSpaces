{
  // category pictures
  document.querySelectorAll('[data-art]').forEach(el => { el.innerHTML = pic(el.dataset.art === 'zebra' ? PRODUCTS.find(p => p.v === 'SDSR 06') : byId(el.dataset.art)); });
  document.querySelectorAll('[data-thumb]').forEach(el => { el.innerHTML = pic(PRODUCTS.find(p => p.id === el.dataset.thumb || p.v === el.dataset.thumb)); });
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
  const v = id => $('#' + id).value.trim();
  const picked = () => list.get().map(id => { const p = byId(id); return `${title(p)} (${p.t})`; });
  const text = () => ['Hello Root Spaces, I would like a quote.\n', `Name: ${v('name')}`, v('phone') && `Phone: ${v('phone')}`, v('email') && `Email: ${v('email')}`, v('area') && `Location: ${v('area')}`, `Interested in: ${v('need')}`, v('note') && `Details: ${v('note')}`,
    picked().length && '\nShortlisted products:\n- ' + picked().join('\n- ')].filter(Boolean).join('\n');
  const say = (t, id) => { $('#msg').textContent = t; if (id) $('#' + id).focus(); return false; };
  const named = () => v('name') ? !say('') : say('Please add your name.', 'name');
  const reachable = () => {
    if (!v('phone') && !v('email')) return say('Please add a phone number or an email so we can reply.', 'phone');
    if (v('phone') && v('phone').replace(/\D/g, '').length < 10) return say('That phone number looks too short.', 'phone');
    if (!$('#email').checkValidity()) return say('Please check the email address.', 'email');
    return true;
  };

  f.onsubmit = async e => {
    e.preventDefault();
    if (!named() || !reachable()) return;
    if ($('#trap').value) return; // filled in only by bots
    if (!FORM_KEY) {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from ' + v('name'))}&body=${encodeURIComponent(text())}`;
      return say(`Your email app should open with the message ready to send. If it does not, write to ${EMAIL} or use WhatsApp.`);
    }
    const b = $('#send'); b.disabled = true; b.textContent = 'Sending…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(20000), body: JSON.stringify({
        access_key: FORM_KEY, subject: `Website enquiry: ${v('need')}, ${v('name')}`, from_name: 'Root Spaces website', ...(v('email') && { email: v('email') }),
        Name: v('name'), Phone: v('phone') || '-', Location: v('area') || '-', 'Interested in': v('need'), Details: v('note') || '-', Shortlist: picked().join('; ') || '-' }) });
      const d = await r.json();
      if (!r.ok || !d.success) throw new Error(d.message || r.status);
      f.reset(); list.set([]); f.hidden = true; $('#done').hidden = false; $('#done').focus();
    } catch (err) {
      console.warn('Enquiry not sent:', err.message);
      say('Sorry, that did not go through. Please try again, or use the WhatsApp button; your details are still here.');
    } finally { b.disabled = false; b.textContent = 'Send enquiry'; }
  };
  $('#again').onclick = () => { $('#done').hidden = true; f.hidden = false; $('#name').focus(); };
  $('#wa').onclick = () => { if (named()) location.href = waLink(text()); };
}
