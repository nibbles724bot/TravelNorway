import * as D from './data.js';
import { MAP } from './map-data.js';
import { PHOTOS } from './photos.js';
import { puffin, icon } from './scenes.js';

const store = {
  get(k, d) { try { const v = localStorage.getItem('no14.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('no14.' + k, JSON.stringify(v)); } catch { /* private mode: keep going in memory */ } },
};
const st = {
  lang: store.get('lang', (navigator.language || '').toLowerCase().startsWith('zh') ? 0 : 1),
  start: store.get('start', D.DEFAULT_START), done: store.get('done', {}), notes: store.get('notes', {}),
  rate: store.get('rate', D.DEFAULT_RATE), flight: store.get('flight', D.DEFAULT_FLIGHT),
  people: store.get('people', 2), style: store.get('style', 'std'), cur: store.get('cur', 'TWD'),
};
const save = (k, v) => { st[k] = v; store.set(k, v); };

const $ = (s, r = document) => r.querySelector(s);
const t = (p) => p[st.lang];
const L = (zh, en) => [zh, en][st.lang];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const locale = () => L('zh-TW', 'en-GB');
const dateOf = (i) => { const [y, m, d] = st.start.split('-').map(Number); return new Date(y, m - 1, d + i); };
const fmt = (i, o) => !st.start ? '' : new Intl.DateTimeFormat(locale(), o).format(dateOf(i));
const longDate = (i) => fmt(i, { month: 'long', day: 'numeric', weekday: 'short' });
const daysUntil = () => { if (!st.start) return null; const n = new Date(); return Math.round((dateOf(0) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
const tripDay = () => { const n = -daysUntil(); return st.start && n >= 0 && n < D.DAYS.length ? n : 0; };
const vars = (r) => `--sky:${D.REGIONS[r].sky};--deep:${D.REGIONS[r].deep}`;
const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const TABS = [
  ['home', ['首頁', 'Home']], ['days', ['行程', 'Days']], ['map', ['地圖', 'Map']], ['budget', ['預算', 'Budget']], ['prep', ['準備', 'Prep']],
];
const TABICON = { home: 'home', days: 'days', map: 'map', budget: 'coin', prep: 'check' };
const coin = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8a3 3 0 0 1 3-3h10v3M4 8v9a3 3 0 0 0 3 3h13V8H4zM20 12h-4a2 2 0 0 0 0 4h4"/></svg>';
const ic = (n) => n === 'coin' ? coin : icon(n);

/* ---------- views ---------- */
function home() {
  const n = daysUntil();
  const count = n === null ? `<b class="tbd">${L('日期未定', 'No date yet')}</b>`
    : n > 0 ? `<b>${n}</b><span>${L('天後出發', n === 1 ? 'day to go' : 'days to go')}</span>`
    : n > -D.DAYS.length ? `<b>${L(`第 ${1 - n} 天`, `Day ${1 - n}`)}</b><span>${L('正在挪威', 'You are in Norway')}</span>`
      : `<b>${L('回家了', 'Home')}</b><span>${L('下次再來', 'Until next time')}</span>`;
  const b = calc();
  const groups = [];
  D.DAYS.forEach((d, i) => { const g = groups.at(-1); g && g.r === d.region ? g.idx.push(i) : groups.push({ r: d.region, idx: [i] }); });
  const cover = { oslo: '1-2', flam: '4-2', bergen: '4-4', alesund: '6-2', geiranger: '7-4', lofoten: '11-1', tromso: '13-3' };
  return `<div class="home">
    <section class="hero">${banner('10-4')}
      <div class="hero-t"><h1>${L('挪威 14 天', '14 days in Norway')}</h1><p>${L('從奧斯陸的港邊，一路玩到不下山的太陽。', 'From the Oslo waterfront to a sun that never sets.')}</p></div>
    </section>
    <section class="count"><div class="count-n">${count}</div>
      <label class="date"><span>${L('出發日', 'Start date')}</span><b aria-hidden="true">${icon('days')}${fmt(0, { year: 'numeric', month: st.lang ? 'short' : 'long', day: 'numeric' }) || L('選擇日期', 'Pick a date')}</b><input type="date" id="start" value="${st.start}"></label></section>
    <a class="budget-peek" href="#/budget"><span>${L('每人預估總花費', 'Estimated total per person')}<small>${L('含國際機票與住宿', 'Flights and lodging included')}</small></span><b>${money(b.per)}</b>${icon('next')}</a>
    <div class="h-row"><h2>${L('一路往北', 'Heading north')}</h2><a href="#/days">${L('看行程總覽', 'See the whole trip')}${icon('next')}</a></div>
    <div class="stops">${groups.map((g) => `<section class="stop" style="${vars(g.r)}">
      <figure class="stop-pic"><a href="#/days/${g.idx[0] + 1}" tabindex="-1" aria-hidden="true"><img src="photos/${PHOTOS[cover[g.r]].file}" alt="" loading="lazy" decoding="async"></a><figcaption class="cr">${credit(PHOTOS[cover[g.r]])}</figcaption></figure>
      <div class="stop-b"><h3>${t(D.REGIONS[g.r].name)}</h3><ul>${g.idx.map((i) => `<li><a href="#/days/${i + 1}"><i>${i + 1}</i><span>${t(D.DAYS[i].title)}</span></a></li>`).join('')}</ul></div></section>`).join('')}</div>
  </div>`;
}

const strip = (i) => `<nav class="strip" aria-label="${L('選擇日期', 'Choose a day')}"><a class="all" href="#/days" ${i < 0 ? 'aria-current="page"' : ''}>${icon('check')}<small>${L('總覽', 'All')}</small></a>${D.DAYS.map((x, j) => `<a href="#/days/${j + 1}" style="${vars(x.region)}" ${j === i ? 'aria-current="page"' : ''} aria-label="${L(`第 ${j + 1} 天`, `Day ${j + 1}`)}${st.start ? `, ${longDate(j)}` : ''}"><b>${j + 1}</b>${st.start ? `<small>${fmt(j, { month: 'numeric', day: 'numeric' })}</small>` : ''}</a>`).join('')}</nav>`;

function overview() {
  const today = st.start ? -daysUntil() : -1;
  return `<div class="ov">${strip(-1)}
    <header class="ov-h"><h1>${L('行程總覽', 'The whole trip')}</h1><p>${st.start ? `${longDate(0)} ${L('到', 'to')} ${longDate(D.DAYS.length - 1)}` : L('14 天，出發日未定', '14 days, start date not set')}</p></header>
    <div class="ov-cols" aria-hidden="true"><span>${st.start ? L('日期', 'Date') : L('天數', 'Day')}</span><span>${L('地點與重點', 'Place and highlights')}</span><span>${L('交通', 'Transport')}</span><span>${L('住宿', 'Stay')}</span></div>
    <ol class="ov-l">${D.OVERVIEW.map(([place, hi, k, mv], i) => `<li style="${vars(D.DAYS[i].region)}"><a href="#/days/${i + 1}">
      <span class="ov-d"><b>${i + 1}</b>${st.start ? `<span>${fmt(i, { month: 'numeric', day: 'numeric' })}<small>${fmt(i, { weekday: 'short' })}</small></span>` : ''}</span>
      <span class="ov-m"><b>${t(place)}${i === today ? `<em>${L('今天', 'Today')}</em>` : ''}</b><span>${t(hi)}</span></span>
      <span class="ov-x">${icon(k)}<span>${t(mv)}</span></span><span class="ov-x">${icon('sleep')}<span>${t(D.DAYS[i].stay)}</span></span></a></li>`).join('')}</ol></div>`;
}

const credit = (p) => `<a href="${esc(p.source)}" target="_blank" rel="noopener">${L('攝影', 'Photo')}: ${esc(p.author)}</a>, ${p.licenseUrl ? `<a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>` : esc(p.license)}`;
// Large photo with its credit laid over the corner. Decorative: the heading beside it names the place.
const banner = (key) => `<figure class="ban"><img src="photos/${PHOTOS[key].file}" alt="" decoding="async"><figcaption class="cr">${credit(PHOTOS[key])}</figcaption></figure>`;
const DAY_COVER = ['1-2', '2-1', '3-2', '4-2', '4-4', '6-2', '7-2', '7-4', '9-4', '10-3', '11-1', '12-3', '13-3', '14-3'];
const photo = (key, alt) => {
  const p = PHOTOS[key]; if (!p) return '';
  return `<figure class="ph"><img src="photos/${p.file}" width="${p.w}" height="${p.h}" alt="${esc(p.note ? t(p.note) : alt)}" loading="lazy" decoding="async"><figcaption>${p.note ? `<b>${t(p.note)}</b>` : ''}${credit(p)}</figcaption></figure>`;
};

function day(i) {
  const d = D.DAYS[i], key = 'd' + (i + 1);
  return `<div class="day" style="${vars(d.region)}">
    ${strip(i)}
    <article class="sheet" id="sheet">
      <header class="day-h">${banner(DAY_COVER[i])}<div class="day-t"><p>${L(`第 ${i + 1} 天`, `Day ${i + 1}`)}<span>${longDate(i)}</span></p><h1>${t(d.title)}</h1></div></header>
      <p class="lead">${t(d.note)}</p>
      <ol class="line">${d.items.map(([tm, en, k, a, b, q], j) => `<li><span class="dot">${icon(k)}</span><div class="ev"><time>${st.lang && en ? en : tm}</time><h2>${t(a)}</h2>${photo(`${i + 1}-${j + 1}`, t(a))}<p>${t(b)}</p><a class="go" href="${maps(q)}" target="_blank" rel="noopener" aria-label="${L('在 Google 地圖開啟', 'Open in Google Maps')}: ${esc(t(a))}">${icon('map')}${L('地圖', 'Map')}</a></div></li>`).join('')}</ol>
      <div class="stay">${icon('sleep')}<span>${L('今晚住', 'Tonight')}</span><b>${t(d.stay)}</b></div>
      <aside class="tip"><svg viewBox="-34 -46 68 96" aria-hidden="true">${puffin(0, 0)}</svg><p>${t(d.tip)}</p></aside>
      <label class="note"><span>${L('我的筆記', 'My notes')}</span><textarea id="note" data-k="${key}" rows="3" placeholder="${L('訂位代號、想吃的店…', 'Booking codes, places to try…')}">${esc(st.notes[key] || '')}</textarea></label>
      <nav class="pn">${i ? `<a href="#/days/${i}">${icon('prev')}${L('前一天', 'Previous')}</a>` : '<span></span>'}${i < D.DAYS.length - 1 ? `<a href="#/days/${i + 2}">${L('下一天', 'Next')}${icon('next')}</a>` : ''}</nav>
    </article>
    <aside class="side">${mapSvg(i)}</aside></div>`;
}

function mapSvg(active = -1) {
  const P = MAP.pts, legs = D.LEGS.map(([a, b, mode, dy, c]) => {
    const [x1, y1] = P[a], [x2, y2] = P[b], dx = x2 - x1, dyy = y2 - y1, len = Math.hypot(dx, dyy) || 1;
    const mx = (x1 + x2) / 2 - dyy / len * -c, my = (y1 + y2) / 2 + dx / len * -c;
    return `<path class="leg ${mode} ${active === dy - 1 ? 'on' : ''}" d="M${x1} ${y1}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}"/>`;
  }).join('');
  const cur = active >= 0 ? (D.DAYS[active].to || D.DAYS[active].at) : null;
  const pins = D.STOPS.map((s) => { const [x, y] = P[s.pt], on = s.pt === cur, w = s.tag.length * 7.4 + 14, tx = x + s.dx, ty = y + s.dy;
    const bx = s.anchor === 'end' ? tx - w : s.anchor === 'middle' ? tx - w / 2 : tx, by = s.up ? ty - 36 : ty + 7;
    return `<a href="#/days/${s.day}" class="pin ${on ? 'on' : ''}" aria-label="${t(s.label)}, ${L('第', 'day')} ${s.days} ${L('天', '')}"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/><circle class="p" cx="${x}" cy="${y}" r="${on ? 9 : 6.5}" fill="${D.REGIONS[s.region].deep}"/><text x="${x + s.dx}" y="${y + s.dy}" text-anchor="${s.anchor || 'start'}">${t(s.label)}</text><g class="tag"><rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${w.toFixed(1)}" height="19" rx="9.5" fill="${D.REGIONS[s.region].deep}"/><text x="${(bx + w / 2).toFixed(1)}" y="${(by + 14).toFixed(1)}">${s.tag}</text></g></a>`; }).join('');
  return `<svg class="map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="group" aria-label="${L('挪威路線圖', 'Route map of Norway')}"><path d="${MAP.others}" fill="#E3EBE4"/><path d="${MAP.norway}" fill="#fff" stroke="#9CC5B0" stroke-width="1.2" stroke-linejoin="round"/>
    <g class="circle"><path d="${MAP.arctic}"/><text x="12" y="187">${L('北極圈', 'Arctic Circle')}</text></g>${legs}${pins}<g class="bob">${puffin(62, 256, .8)}</g></svg>`;
}
const mapView = () => `<div class="mapv"><section class="mapbox">${mapSvg()}</section><section class="mapside"><h1>${L('從南玩到北', 'South to north')}</h1>
  <ul class="legend">${[['train', '火車', 'Train'], ['boat', '船與巴士', 'Boat and bus'], ['plane', '飛機', 'Plane'], ['car', '自駕', 'Drive']].map(([m, z, e]) => `<li><svg viewBox="0 0 40 8" aria-hidden="true"><path class="leg ${m}" d="M2 4h36"/></svg>${L(z, e)}</li>`).join('')}</ul>
  <ol class="legs">${[[3, 'train', '奧斯陸到弗洛姆', 'Oslo to Flåm', '約 6 小時', 'about 6 h'], [4, 'boat', '弗洛姆到卑爾根', 'Flåm to Bergen', '船、巴士、火車', 'boat, bus, train'], [6, 'plane', '卑爾根到奧勒松', 'Bergen to Ålesund', '50 分鐘', '50 min'], [7, 'car', '奧勒松到蓋朗厄爾', 'Ålesund to Geiranger', '約 2.5 小時', 'about 2.5 h'], [9, 'plane', '奧勒松到 Evenes', 'Ålesund to Evenes', '含轉機 4 到 6 小時', '4 to 6 h with connection'], [9, 'car', 'Evenes 到斯沃爾韋爾', 'Evenes to Svolvær', '約 2.5 到 3 小時', 'about 2.5 to 3 h'], [10, 'car', '斯沃爾韋爾到 Reine', 'Svolvær to Reine', '約 2 小時', 'about 2 h'], [12, 'car', '斯沃爾韋爾到特羅姆瑟', 'Svolvær to Tromsø', '約 6.5 到 7 小時', 'about 6.5 to 7 h']].map(([n, k, z, e, a, b]) => `<li><a href="#/days/${n}">${icon(k)}<span>${L(z, e)}<small>${L(a, b)}</small></span><em>D${n}</em></a></li>`).join('')}</ol></section></div>`;

/* ---------- budget ---------- */
function calc() {
  const n = st.people, f = D.STYLES.find((s) => s[0] === st.style)[2], rate = st.rate;
  const rows = D.BUDGET.map((c) => {
    const k = (c.scale ? f : 1) * (c.by === 'person' ? n : c.by === 'room' ? Math.ceil(n / 2) : 1);
    const items = c.items.map(([l, v]) => [l, v * k * rate]);
    return { ...c, items, total: items.reduce((a, x) => a + x[1], 0) };
  });
  const land = rows.reduce((a, r) => a + r.total, 0);
  const all = [
    { id: 'flight', title: ['國際來回機票', 'International flights'], unit: ['每人，經濟艙含轉機', 'per person, economy with connections'], items: [[['台北進奧斯陸、特羅姆瑟出', 'Taipei to Oslo, home from Tromsø'], st.flight * n]], total: st.flight * n },
    ...rows,
    { id: 'misc', title: ['保險、網路、備用金', 'Insurance, data, buffer'], unit: ['備用金為境內花費的 10%', 'buffer is 10% of costs in Norway'], items: [[['旅平險與 eSIM', 'Travel insurance and eSIM'], D.EXTRAS_TWD * n], [['備用金', 'Buffer'], land * D.BUFFER]], total: D.EXTRAS_TWD * n + land * D.BUFFER },
  ];
  const total = all.reduce((a, r) => a + r.total, 0);
  return { all, total, per: total / n };
}
const money = (twd) => { const v = st.cur === 'TWD' ? twd : twd / st.rate, step = v >= 10000 ? 100 : 10; return (st.cur === 'TWD' ? 'NT$' : 'NOK ') + (Math.round(v / step) * step).toLocaleString('en-US'); };
const BC = { flight: '#5B4BA0', stay: '#B03A54', move: '#2F7350', car: '#B0402C', food: '#C98A1B', fun: '#1C6E72', misc: '#6C7A8C' };
function results() {
  const b = calc();
  return `<div class="total"><p>${L('每人總計', 'Total per person')}</p><b>${money(b.per)}</b><span>${st.people > 1 ? L(`${st.people} 人共 ${money(b.total)}`, `${money(b.total)} for ${st.people}`) : L('一個人的旅程', 'Travelling solo')}</span>
    <div class="bar" aria-hidden="true">${b.all.map((r) => `<i style="flex:${r.total};background:${BC[r.id]}"></i>`).join('')}</div></div>
    <div class="cats">${b.all.map((r) => `<details data-id="${r.id}" ${['flight', 'stay'].includes(r.id) ? 'open' : ''}><summary><i style="background:${BC[r.id]}"></i><span>${t(r.title)}<small>${t(r.unit)}</small></span><b>${money(r.total / st.people)}</b></summary>
      <dl>${r.items.map(([l, v]) => `<div><dt>${t(l)}</dt><dd>${money(v / st.people)}</dd></div>`).join('')}</dl></details>`).join('')}</div>`;
}
const seg = (name, opts, cur) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" data-${name}="${v}" aria-pressed="${v === cur}">${l}</button>`).join('')}</div>`;
const budget = () => `<div class="bud"><section class="ctl"><h1>${L('這趟要花多少', 'What it costs')}</h1>
  <div class="row"><span>${L('人數', 'Travellers')}</span><div class="step"><button type="button" data-p="-1" aria-label="${L('減少一人', 'One fewer')}" ${st.people <= 1 ? 'disabled' : ''}>−</button><output id="ppl">${st.people}</output><button type="button" data-p="1" aria-label="${L('增加一人', 'One more')}" ${st.people >= 4 ? 'disabled' : ''}>+</button></div></div>
  <div class="row"><span>${L('住宿與餐飲', 'Lodging and food')}</span>${seg('style', D.STYLES.map((s) => [s[0], t(s[1])]), st.style)}</div>
  <div class="row"><span>${L('幣別', 'Currency')}</span>${seg('cur', [['TWD', L('台幣', 'TWD')], ['NOK', L('克朗', 'NOK')]], st.cur)}</div>
  <label class="row"><span>${L('機票，每人台幣', 'Flight, TWD each')}</span><input id="flight" type="number" inputmode="numeric" min="0" step="500" value="${st.flight}"></label>
  <label class="row"><span>${L('匯率，1 克朗等於台幣', 'Rate, TWD per 1 NOK')}</span><input id="rate" type="number" inputmode="decimal" min="0.1" step="0.01" value="${st.rate}"></label>
  <p class="fine">${L('以下明細都是每人金額，住宿以兩人一間、租車以全員一台均分。價格是 2026 年 12 月整理的估算，不是報價。機票參考當時 6 月來回約 NT$40,000 到 45,000，訂到實際價格後直接改上面的數字。', 'All lines are per person, with two sharing a room and everyone sharing one car. These are estimates put together in December 2026, not quotes. June return fares were around NT$40,000 to 45,000 at the time. Replace the numbers above once you book.')}</p></section>
  <section id="res" aria-live="polite">${results()}</section></div>`;

/* ---------- prep ---------- */
function prep(sub) {
  const head = `<nav class="seg wide" aria-label="${L('準備', 'Prep')}"><a href="#/prep" ${sub !== 'tips' ? 'aria-current="page"' : ''}>${L('清單', 'Checklist')}</a><a href="#/prep/tips" ${sub === 'tips' ? 'aria-current="page"' : ''}>${L('旅遊小抄', 'Travel notes')}</a></nav>`;
  if (sub === 'tips') return `<div class="prep">${head}<div class="cols">${D.TIPS.map(([h, xs]) => `<section class="card"><h2>${t(h)}</h2><ul class="tips">${xs.map((x) => `<li>${t(x)}</li>`).join('')}</ul></section>`).join('')}
    <section class="card"><h2>${L('說點挪威語', 'A little Norwegian')}</h2><dl class="phr">${D.PHRASES.map(([n, m, s]) => `<div><dt lang="no">${n}</dt><dd>${t(m)}<small>${s}</small></dd></div>`).join('')}</dl></section>
    <section class="card"><h2>${L('緊急電話', 'Emergency numbers')}</h2><div class="sos">${D.SOS.map(([n, l]) => `<a href="tel:${n}"><b>${n}</b>${t(l)}</a>`).join('')}</div><p class="fine">${L('台灣在挪威沒有代表處，急難事務由駐瑞典代表處兼管。', 'Taiwan has no office in Norway. The mission in Sweden covers it.')}</p></section>
    <section class="card"><h2>${L('裝到手機', 'Install on your phone')}</h2><p>${L('用瀏覽器選單的「加入主畫面」，就能像 App 一樣開啟，看過的內容離線也能用。', 'Choose “Add to Home Screen” in your browser menu. It opens like an app and works offline after the first visit.')}</p></section></div></div>`;
  const all = D.CHECKS.flatMap((c) => c.items), n = all.filter((x) => st.done[x[0]]).length;
  return `<div class="prep">${head}<div class="prog"><svg viewBox="-34 -52 68 100" aria-hidden="true">${puffin(0, 0)}</svg><div><p id="pt">${progText(n, all.length)}</p><div class="pbar"><i id="pb" style="width:${n / all.length * 100}%"></i></div></div></div>
    <div class="cols">${D.CHECKS.map((c) => `<section class="card"><h2>${t(c.title)}</h2>${c.items.map(([id, l, w]) => `<label class="chk"><input type="checkbox" data-c="${id}" ${st.done[id] ? 'checked' : ''}><span>${t(l)}</span>${w ? `<em>${t(w)}</em>` : ''}</label>`).join('')}</section>`).join('')}</div></div>`;
}
const progText = (n, a) => n === a ? L('全部準備好了，出發！', 'All packed. Off you go!') : L(`準備好 ${n} 項，還有 ${a - n} 項`, `${n} ready, ${a - n} to go`);

/* ---------- shell ---------- */
let last = '';
function parse() { const [, tab = 'home', arg] = location.hash.split('/'); return { tab: TABS.some((x) => x[0] === tab) ? tab : 'home', arg }; }
function render() {
  const { tab, arg } = parse();
  let i = parseInt(arg, 10) - 1; if (!(i >= 0 && i < D.DAYS.length)) i = tripDay();
  const all = tab === 'days' && !arg;
  document.documentElement.lang = L('zh-Hant-TW', 'en');
  const name = t(TABS.find((x) => x[0] === tab)[1]);
  document.title = tab === 'home' ? L('挪威 14 天', '14 days in Norway') : `${all ? L('行程總覽', 'The whole trip') : tab === 'days' ? L(`第 ${i + 1} 天`, `Day ${i + 1}`) : name} · ${L('挪威 14 天', '14 days in Norway')}`;
  $('#brand').innerHTML = `<svg viewBox="-34 -46 68 96" aria-hidden="true">${puffin(0, 0)}</svg><span>${L('挪威 14 天', 'Norway 14')}</span>`;
  $('#tabs').setAttribute('aria-label', L('主選單', 'Main'));
  $('#tabs').innerHTML = TABS.map(([k, l]) => `<a href="#/${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(TABICON[k])}<span>${t(l)}</span></a>`).join('');
  document.querySelectorAll('#lang button').forEach((b, j) => b.setAttribute('aria-pressed', j === st.lang));
  const strip = $('.strip')?.scrollLeft || 0;
  const v = $('#view');
  v.innerHTML = tab === 'days' ? (all ? overview() : day(i)) : tab === 'map' ? mapView() : tab === 'budget' ? budget() : tab === 'prep' ? prep(arg) : home();
  const s = $('.strip');
  if (s) { s.scrollLeft = strip; const c = $('[aria-current]', s); s.scrollTo({ left: c.offsetLeft - s.clientWidth / 2 + c.clientWidth / 2, behavior: 'auto' }); }
  const now = location.hash;
  if (now !== last) { window.scrollTo(0, 0); if (last !== '') { v.focus({ preventScroll: true }); v.classList.remove('in'); void v.offsetWidth; v.classList.add('in'); } last = now || '#/'; }
}
const refreshBudget = () => { const open = new Set([...document.querySelectorAll('#res details[open]')].map((d) => d.dataset.id)); $('#res').innerHTML = results(); document.querySelectorAll('#res details').forEach((d) => { d.open = open.has(d.dataset.id); }); };

document.addEventListener('click', (e) => {
  if (e.target.id === 'start') { try { e.target.showPicker(); } catch { /* older browsers open it themselves */ } return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.lang) { save('lang', +b.dataset.lang); render(); }
  else if (b.dataset.p) { save('people', Math.min(4, Math.max(1, st.people + +b.dataset.p))); $('#ppl').textContent = st.people; $('[data-p="-1"]').disabled = st.people <= 1; $('[data-p="1"]').disabled = st.people >= 4; refreshBudget(); }
  else for (const k of ['style', 'cur']) if (b.dataset[k]) { save(k, b.dataset[k]); b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); refreshBudget(); }
});
document.addEventListener('input', (e) => {
  const x = e.target;
  if (x.id === 'note') { st.notes[x.dataset.k] = x.value; store.set('notes', st.notes); }
  else if (x.id === 'flight' && x.value !== '' && +x.value >= 0) { save('flight', +x.value); refreshBudget(); }
  else if (x.id === 'rate' && +x.value > 0) { save('rate', +x.value); refreshBudget(); }
});
document.addEventListener('change', (e) => {
  const x = e.target;
  if (x.id === 'start') { save('start', x.value); render(); $('#start').focus({ preventScroll: true }); }
  else if (x.dataset.c) { st.done[x.dataset.c] = x.checked; store.set('done', st.done); const a = D.CHECKS.flatMap((c) => c.items), n = a.filter((i) => st.done[i[0]]).length; $('#pt').textContent = progText(n, a.length); $('#pb').style.width = n / a.length * 100 + '%'; }
});
let sx = 0, sy = 0, sw = false;
document.addEventListener('touchstart', (e) => { sw = e.touches.length === 1 && !!e.target.closest('#sheet') && !e.target.closest('textarea'); sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
document.addEventListener('touchend', (e) => {
  if (!sw) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) $(`.strip a[aria-current]`)?.[dx < 0 ? 'nextElementSibling' : 'previousElementSibling']?.click();
}, { passive: true });
window.addEventListener('hashchange', render);
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
