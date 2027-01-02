{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const full = c => `${c.year} ${c.make} ${c.name}`;
const pic = (c, i, small) => `img/${c.id}-${i}${small ? '-s' : ''}.webp`;
const WORD = { available: 'On the lot', arriving: 'Arriving', reserved: 'Reserved', sold: 'Sold' };
const word = c => c.status === 'arriving' && c.eta ? 'Arriving ' + c.eta : WORD[c.status];
const get = p => CARS.find(c => c.plot === +p);

// What the dealer changed and what the visitor saved stay in this browser only.
const store = { read(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const START = CARS.map(c => ({ plot: c.plot, price: c.price, status: c.status }));
for (const e of store.read('p13-stock', [])) { const c = get(e.plot); if (c && e.price > 0 && WORD[e.status]) { c.price = +e.price; c.status = e.status } }
let saved = new Set(store.read('p13-saved', []).filter(get));

let toastTimer;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('on'), 2200) }
async function copy(t, said) { try { await navigator.clipboard.writeText(t); toast(said) } catch { toast('Copy was blocked. Select the text and copy it.') } }

/* Lights */
const hero = $('.hero'), sw = $('#lights'), nav = $('#nav');
function lights(on) {
  hero.classList.toggle('off', !on); hero.classList.remove('lamps'); nav.classList.toggle('dark', !on);
  sw.setAttribute('aria-checked', on); $('span', sw).textContent = on ? 'Lights on' : 'Lights off';
}
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let show = [];
function startUp() {
  show.forEach(clearTimeout); lights(false);
  const at = (ms, f) => setTimeout(f, ms), lamps = v => () => hero.classList.toggle('lamps', v);
  show = [at(350, lamps(true)), at(430, lamps(false)), at(560, lamps(true)), at(1300, () => lights(true))];
}
sw.onclick = () => { show.forEach(clearTimeout); if (sw.getAttribute('aria-checked') === 'true') lights(false); else if (calm) lights(true); else startUp() };
const scrolled = () => nav.classList.toggle('solid', !$('#home-view').hidden ? scrollY > hero.offsetHeight - 90 : true);
addEventListener('scroll', scrolled, { passive: true }); addEventListener('resize', scrolled);

/* The lot */
$('#f-make').insertAdjacentHTML('beforeend', [...new Set(CARS.map(c => c.make))].sort().map(m => `<option>${m}</option>`).join(''));
const saveBtn = c => `<button class="save" type="button" data-save="${c.plot}" aria-pressed="${saved.has(c.plot)}" aria-label="Save ${full(c)}">${saved.has(c.plot) ? 'Saved' : 'Save'}</button>`;
function bay(c) {
  return `<li class="bay ${c.status}${c.plot === 13 ? ' star' : ''}"><a class="card" href="#plot-${c.plot}"><div class="pic"><img src="${pic(c, 0, c.plot !== 13)}" alt="${full(c)}, ${c.colour.toLowerCase()}" loading="lazy">${c.pics > 1 ? `<img src="${pic(c, 1, true)}" alt="" loading="lazy">` : ''}<span class="tag ${c.status}">${word(c)}</span></div>
  <div class="info"><span class="num"><span class="vh">Plot </span>${c.plot}</span><div><h3>${c.make} ${c.name}</h3><p class="meta">${c.year}, ${c.km.toLocaleString()} km</p><p class="price">${naira(c.price)}</p></div></div></a>${c.status === 'sold' ? '' : saveBtn(c)}</li>`;
}
const vacant = `<li class="bay vacant"><a class="card" href="#find"><div class="pic">Waiting for your car</div><div class="info"><span class="num"><span class="vh">Plot </span>12</span><div><h3>Not on the lot?</h3><p class="meta">Tell us what to import for you.</p></div></div></a></li>`;
function drawLot() {
  const type = $('[name=type]:checked').value, make = $('#f-make').value, max = +$('#f-budget').value * 1e6, st = $('#f-status').value, any = type || make || max || st;
  const hit = CARS.filter(c => (!type || c.type === type) && (!make || c.make === make) && (!max || c.price <= max) && (!st || c.status === st));
  $('#bays').innerHTML = hit.map(c => (c.plot === 13 && !any ? vacant : '') + bay(c)).join('');
  $('#none').hidden = hit.length > 0;
  const n = s => CARS.filter(c => c.status === s).length;
  $('#count').textContent = any ? `${hit.length} of ${CARS.length} cars` : `${n('available')} on the lot, ${n('arriving')} arriving, 1 plot waiting for you`;
  const sea = CARS.filter(c => c.status === 'arriving');
  $('#berths').innerHTML = sea.map(c => `<li><a class="pic" href="#plot-${c.plot}"><img src="${pic(c, 0, true)}" alt="${full(c)}" loading="lazy"></a><h3>${c.make} ${c.name}</h3><p class="meta">${c.year}. ${c.eta ? 'Expected ' + c.eta : 'Date to be confirmed'}, Plot ${c.plot}</p><p class="price">${naira(c.price)}</p><p class="row"><button class="btn light" type="button" data-ask="${c.plot}" data-mode="hold">Reserve it</button></p></li>`).join('') || '<li><p>Nothing at sea today. Ask us to find your car.</p></li>';
}
$('#filters').addEventListener('input', drawLot); $('#filters').onsubmit = e => e.preventDefault();
$('#clear').onclick = () => { $('#filters').reset(); drawLot() };

/* Saved cars */
function drawTray() {
  store.write('p13-saved', [...saved]);
  $('#tray').hidden = !saved.size; $('#tray-t').textContent = saved.size + ' saved';
  $('#tray-ask').textContent = saved.size === 1 ? 'Ask about it' : 'Ask about them';
  $$('[data-save]').forEach(b => { const on = saved.has(+b.dataset.save); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Saved' : b.dataset.long || 'Save' });
}
$('#tray-clear').onclick = () => { saved.clear(); drawTray() };
$('#tray-ask').onclick = () => openAsk([...saved].map(get), 'ask');

/* Walk round a car: drag, slider, buttons or arrow keys */
function viewer(box, c, all) {
  const walk = c.walk, n = all ? c.pics : walk, idx = [...Array(n).keys()];
  box.className = 'viewer';
  box.innerHTML = `<div class="stage${walk ? ' drag' : ''}">${idx.map(i => `<img src="${pic(c, i)}" alt="${full(c)}: ${c.labels[i]}" ${i ? 'loading="lazy"' : ''} draggable="false">`).join('')}<span class="where" aria-live="polite"></span>${walk ? '<span class="hint">Drag to walk round</span>' : ''}</div>`
    + (walk ? `<div class="ctl"><button type="button" aria-label="Turn left">←</button><input type="range" min="0" max="${walk - 1}" value="0" step="1" aria-label="Walk round the car"><button type="button" aria-label="Turn right">→</button></div>` : '')
    + (all && n > 1 ? `<div class="thumbs">${idx.map(i => `<button type="button" aria-label="${c.labels[i]}"><img src="${pic(c, i, true)}" alt="" loading="lazy"></button>`).join('')}</div>` : '');
  const stage = $('.stage', box), imgs = $$('.stage img', box), range = $('input', box), th = $$('.thumbs button', box);
  let at = 0;
  const go = i => {
    at = i; imgs.forEach((m, k) => { m.classList.toggle('on', k === i); m.setAttribute('aria-hidden', k !== i) });
    $('.where', box).textContent = c.labels[i];
    if (range && i < walk) { range.value = i; range.setAttribute('aria-valuetext', c.labels[i]) }
    th.forEach((b, k) => b.setAttribute('aria-current', k === i));
    if (th[i]) { const s = th[i].parentNode; s.scrollLeft = th[i].offsetLeft - s.offsetLeft - s.clientWidth / 2 + 56 }
  };
  const turn = d => go(((at < walk ? at : 0) + d + walk) % walk);
  th.forEach((b, i) => b.onclick = () => go(i));
  if (walk) {
    const [l, r] = $$('.ctl button', box); l.onclick = () => turn(-1); r.onclick = () => turn(1); range.oninput = () => go(+range.value);
    let x = null;
    stage.onpointerdown = e => { x = e.clientX; stage.setPointerCapture(e.pointerId); imgs.slice(0, walk).forEach(m => m.loading = 'eager'); $('.hint', box)?.remove() };
    stage.onpointermove = e => { if (x === null) return; const step = Math.max(38, stage.clientWidth / 11), d = Math.trunc((e.clientX - x) / step); if (d) { turn(d > 0 ? 1 : -1); x += Math.sign(d) * step } };
    stage.onpointerup = stage.onpointercancel = () => x = null;
  }
  go(0);
}

/* One car */
function drawCar(c) {
  const v = $('#car-view'), open = c.status !== 'sold', near = CARS.filter(o => o !== c && o.status !== 'sold').sort((a, b) => Math.abs(a.price - c.price) - Math.abs(b.price - c.price)).slice(0, 3);
  v.innerHTML = `<article class="car wrap"><p class="back"><a class="link" href="#lot">Back to the lot</a></p><div class="car-top"><div id="car-pics"></div>
  <div class="panel"><p class="plot">${c.plot}<span>${word(c)}</span></p><h1 tabindex="-1">${full(c)}</h1><p class="cost">${naira(c.price)}</p><p class="line">${c.line}</p>
  <div class="acts">${open ? `<button class="btn" type="button" data-ask="${c.plot}" data-mode="ask">Ask on WhatsApp</button><div class="pair">${c.status === 'arriving' ? '' : `<button class="btn ghost" type="button" data-ask="${c.plot}" data-mode="see">Inspect it</button>`}<button class="btn ghost" type="button" data-ask="${c.plot}" data-mode="hold">Reserve it</button>${c.status === 'arriving' ? `<button class="btn ghost" type="button" data-save="${c.plot}" data-long="Save">Save</button>` : ''}</div>` : `<a class="btn" href="#find">Find me one like this</a>`}</div>
  <p class="note">Sample car and price. Reserving never takes payment on this page.</p></div></div>
  <dl class="facts">${[['Mileage', c.km.toLocaleString() + ' km'], ['Engine', c.engine], ['Gearbox', 'Automatic'], ['Drive', c.drive], ['Colour', c.colour], ['Inside', c.inside], ['Seats', c.seats], ['Came from', c.from]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
  <div class="trust"><section><h2>What we checked</h2><ul>${[['Engine and gearbox', 'No fault found'], ['Accident repair', 'No sign found'], ['Air conditioning', 'Cold'], ['Tyres', 'Good tread'], ['What to know', c.flaw]].map(([a, b]) => `<li>${a}<b>${c.status === 'arriving' && a !== 'What to know' ? 'Checked on landing' : b}</b></li>`).join('')}</ul><p class="note">Sample results. The dealer’s own inspection goes here, faults included. Showing a small fault earns more trust than hiding it.</p></section>
  <section><h2>Papers you can ask to see</h2><ul>${[['Customs duty payment', 'Shown at inspection'], ['Shipping documents', 'Shown at inspection'], ['Chassis number', 'Sent when you ask'], ['Title from the last country', 'Shown at inspection'], ['Receipt and change of ownership', 'Given at handover']].map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join('')}</ul><p class="note">Sample list, to be matched to the papers the dealer really holds for each car.</p></section></div>
  <section class="near"><h2>Parked in the same price range</h2><ul>${near.map(o => `<li><a href="#plot-${o.plot}"><div class="pic"><img src="${pic(o, 0, true)}" alt="${full(o)}" loading="lazy"></div><h3>Plot ${o.plot}: ${o.make} ${o.name}</h3><p class="price">${naira(o.price)}</p></a></li>`).join('')}</ul></section></article>
  ${open ? `<div class="bar"><span>${naira(c.price)}</span><button class="btn" type="button" data-ask="${c.plot}" data-mode="ask">Ask on WhatsApp</button></div>` : ''}`;
  viewer($('#car-pics'), c, true);
}

/* Messages: ask, inspect, reserve */
const dlg = $('#ask'); let asking = [];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const next = new Date(); next.setDate(next.getDate() + 1); if (!next.getDay()) next.setDate(next.getDate() + 1);
{ const min = new Date(); min.setDate(min.getDate() + 1); $('#a-day').min = iso(min); $('#a-day').value = iso(next) }
function drawAsk() {
  if (!asking.length) return;
  const mode = $('[name=mode]:checked').value, many = asking.length > 1, name = $('#a-name').value.trim(), day = $('#a-day').value;
  const list = many ? asking.map(c => `Plot ${c.plot}: ${full(c)}, ${naira(c.price)}`).join('\n') : `Plot ${asking[0].plot}, the ${full(asking[0])} at ${naira(asking[0].price)}`;
  const dep = asking.reduce((s, c) => s + c.price, 0) * .05;
  $$('.when').forEach(e => e.hidden = mode !== 'see'); $('#a-hold').hidden = mode !== 'hold';
  $('#a-hold').textContent = `Refundable deposit to hold ${many ? 'these cars' : 'this car'}: ${naira(dep)} (sample, 5% of the price).`;
  const when = day ? new Date(day + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : 'a day that suits you';
  const body = { ask: many ? `I am interested in these cars:\n${list}\n\nAre they still available?` : `I am interested in ${list}. Is it still available?`,
    see: many ? `I would like to inspect these cars on ${when} at ${$('#a-time').value}:\n${list}` : `I would like to inspect ${list}, on ${when} at ${$('#a-time').value}. Does that work?`,
    hold: many ? `I would like to reserve these cars:\n${list}\n\nPlease send the deposit steps.` : `I would like to reserve ${list}. Please send the deposit steps.` }[mode];
  const msg = `Hello Plot 13 Autos.${name ? ` My name is ${name}.` : ''} ${body}`;
  $('#ask-h').textContent = { ask: 'Ask about', see: 'Inspect', hold: 'Reserve' }[mode] + (many ? ` ${asking.length} cars` : ` Plot ${asking[0].plot}`);
  $('#ask-sub').textContent = many ? asking.map(c => c.make + ' ' + c.name).join(', ') : full(asking[0]);
  $('#a-msg').textContent = msg; $('#a-send').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
}
function openAsk(cars, mode) { asking = cars; $(`[name=mode][value=${mode}]`).checked = true; drawAsk(); dlg.showModal() }
dlg.addEventListener('input', drawAsk);
$('#ask-close').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close() };
$('#a-copy').onclick = () => copy($('#a-msg').textContent, 'Message copied');

function drawFind() {
  const n = $('#w-name').value.trim(), msg = `Hello Plot 13 Autos.${n ? ` My name is ${n}.` : ''} Please find me a ${$('#w-car').value.trim() || 'car'}, ${$('#w-year').value} or newer. My budget is ${$('#w-budget').value.replace('Up', 'up').replace('Above', 'above')}.`;
  $('#w-msg').textContent = msg; $('#w-send').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
}
$('#findform').addEventListener('input', drawFind); $('#findform').onsubmit = e => e.preventDefault();
$('#w-copy').onclick = () => copy($('#w-msg').textContent, 'Message copied');

/* Dealer's view */
const advert = c => `${c.status === 'sold' ? 'SOLD: ' : ''}${full(c)}\n${naira(c.price)}\n${c.km.toLocaleString()} km, ${c.engine}, ${c.colour.toLowerCase()}\n${word(c)}, Plot ${c.plot}, Plot 13 Autos\n${c.line}`;
function sums() {
  const on = CARS.filter(c => c.status === 'available');
  $('#sums').innerHTML = [[on.length, 'on the lot'], [CARS.filter(c => c.status === 'arriving').length, 'arriving'], [CARS.filter(c => c.status === 'reserved').length, 'reserved'], [CARS.filter(c => c.status === 'sold').length, 'sold'], ['₦' + Math.round(on.reduce((s, c) => s + c.price, 0) / 1e6).toLocaleString() + 'm', 'of cars on the lot']].map(([a, b]) => `<p><b>${a}</b>${b}</p>`).join('');
}
function drawDealer() {
  $('#dealer-view').innerHTML = `<div class="dealer wrap"><h1 tabindex="-1" class="vh">Dealer’s view</h1><h2>Run the lot from your phone.</h2><p class="intro">Change a price or a status and the showroom updates at once. In this demo the changes stay on this device only.</p><div class="sums" id="sums"></div>
  <ul class="stock">${CARS.map(c => `<li><img src="${pic(c, 0, true)}" alt=""><div><h2>${full(c)}</h2><p>Plot ${c.plot}</p></div><label>Price in naira<input id="d-price-${c.plot}" data-price="${c.plot}" inputmode="numeric" autocomplete="off" value="${c.price.toLocaleString()}"></label><label>Status<select id="d-status-${c.plot}" data-status="${c.plot}">${Object.keys(WORD).map(s => `<option value="${s}"${s === c.status ? ' selected' : ''}>${WORD[s]}</option>`).join('')}</select></label><button class="btn ghost" type="button" data-ad="${c.plot}">Copy advert</button></li>`).join('')}</ul>
  <p class="row"><a class="btn" href="#lot">See the lot</a><button class="btn ghost" type="button" id="reset">Put the samples back</button></p></div>`;
  sums();
  $('#reset').onclick = () => { START.forEach(s => Object.assign(get(s.plot), s)); keep(); drawDealer(); toast('Samples are back') };
}
function keep() { store.write('p13-stock', CARS.map(({ plot, price, status }) => ({ plot, price, status }))); for (const p of saved) if (get(p).status === 'sold') saved.delete(p); drawLot(); drawTray() }
$('#dealer-view').addEventListener('change', e => {
  const t = e.target, c = get(t.dataset.price || t.dataset.status); if (!c) return;
  if (t.dataset.price) { const n = +t.value.replace(/\D/g, ''); if (n > 0) c.price = n; t.value = c.price.toLocaleString() } else c.status = t.value;
  keep(); sums(); toast(`Plot ${c.plot} updated`);
});

document.addEventListener('click', e => {
  const s = e.target.closest('[data-save]'), a = e.target.closest('[data-ask]'), d = e.target.closest('[data-ad]');
  if (s) { const p = +s.dataset.save; saved.has(p) ? saved.delete(p) : saved.add(p); drawTray() }
  if (a) openAsk([get(a.dataset.ask)], a.dataset.mode);
  if (d) copy(advert(get(d.dataset.ad)), 'Advert copied, ready to paste');
});

/* Pages: #plot-5 is a car, #dealer is the dealer's view, anything else is the showroom */
function route(first) {
  const h = location.hash.slice(1), c = /^plot-\d+$/.test(h) && get(h.slice(5)), dealer = h === 'dealer', other = c || dealer, was = $('#home-view').hidden;
  if (dlg.open) dlg.close();
  $('#home-view').hidden = !!other; $('#car-view').hidden = !c; $('#dealer-view').hidden = !dealer;
  document.body.classList.toggle('on-car', !!c);
  if (c) { drawCar(c); drawTray() } else $('#car-view').innerHTML = '';
  if (dealer) drawDealer();
  document.title = c ? `${full(c)}, Plot ${c.plot}` : dealer ? 'Dealer’s view' : 'Plot 13 Autos showroom';
  if (other) { scrollTo({ top: 0, behavior: 'instant' }); if (first !== true) $('h1', c ? $('#car-view') : $('#dealer-view'))?.focus({ preventScroll: true }) }
  else if (was || first === true) { const t = h && document.getElementById(h); t ? t.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }) }
  scrolled();
}
addEventListener('hashchange', route);

drawLot(); drawFind(); drawTray(); viewer($('#round-view'), get(6), false); route(true);
if (!calm && !location.hash) startUp();
}
