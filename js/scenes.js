// Hand-drawn SVG scenery. All scenes share a 400x240 canvas, keep subjects inside y 40-215.
const INK = '#1F3550';
const sun = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="#FFF3C4" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFC94D"/>`;
const cloud = (x, y, s = 1) => `<g class="drift" ><path transform="translate(${x} ${y}) scale(${s})" d="M0 18a10 10 0 0 1 4-19 15 15 0 0 1 28-4 12 12 0 0 1 17 9 8 8 0 0 1-1 14z" fill="#fff"/></g>`;
const peak = (x, base, w, h, fill, snow = '#fff') => {
  const t = base - h, k = .32;
  return `<path d="M${x - w / 2} ${base}L${x - 7} ${t + 8}Q${x} ${t - 4} ${x + 7} ${t + 8}L${x + w / 2} ${base}z" fill="${fill}"/>` +
    (snow ? `<path d="M${x - w / 2 * k} ${t + h * k}L${x - 7} ${t + 8}Q${x} ${t - 4} ${x + 7} ${t + 8}L${x + w / 2 * k} ${t + h * k}l-${w * .06} -5 -${w * .06} 9 -${w * .08} -8 -${w * .06} 7z" fill="${snow}"/>` : '');
};
const sea = (y, c, l = '#fff') => `<rect y="${y}" width="400" height="${240 - y}" fill="${c}"/>` +
  [[30, 14], [150, 24], [300, 12], [80, 40], [240, 44], [350, 34]].map(([x, d]) => `<path d="M${x} ${y + d}q7-5 14 0t14 0" fill="none" stroke="${l}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`).join('');
const tree = (x, y, s = 1, c = '#2F7350') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-6" width="4" height="8" fill="#7A5138"/><path d="M0-34q2 0 3 3l9 16q1 3-2 3h2l3 6q1 3-2 3h-26q-3 0-2-3l3-6h2q-3 0-2-3l9-16q1-3 3-3z" fill="${c}"/></g>`;
const house = (x, y, w, h, wall, roof = INK, win = '#FFE9AE') => `<g><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wall}"/><path d="M${x - 4} ${y - h + 1}L${x + w / 2} ${y - h - w * .55}L${x + w + 4} ${y - h + 1}z" fill="${roof}" stroke="${roof}" stroke-width="3" stroke-linejoin="round"/><rect x="${x + w * .2}" y="${y - h + 7}" width="${w * .22}" height="9" rx="1.5" fill="${win}"/><rect x="${x + w * .58}" y="${y - h + 7}" width="${w * .22}" height="9" rx="1.5" fill="${win}"/></g>`;

export const puffin = (x, y, s = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-12 40q-5 5-9 4h14zM12 40q5 5 9 4h-14z" fill="#F28A2E" stroke="#F28A2E" stroke-width="4" stroke-linejoin="round"/>
<path d="M0-42c19 0 29 13 30 29 2 33-9 55-30 55s-32-22-30-55c1-16 11-29 30-29z" fill="${INK}"/>
<path d="M0 6c14 0 21 8 21 18 0 11-9 16-21 16s-21-5-21-16c0-10 7-18 21-18z" fill="#fff"/>
<ellipse cx="-14" cy="-15" rx="13" ry="14" fill="#fff"/><ellipse cx="14" cy="-15" rx="13" ry="14" fill="#fff"/>
<path d="M-22-23l6-6 5 6zM22-23l-6-6-5 6z" fill="#8FA3B5"/>
<g class="blink"><circle cx="-16.500" cy="-18" r="3.600" fill="${INK}"/><circle cx="16.500" cy="-18" r="3.600" fill="${INK}"/></g>
<circle cx="-15.300" cy="-19.300" r="1.200" fill="#fff"/><circle cx="17.700" cy="-19.300" r="1.200" fill="#fff"/>
<ellipse cx="-20" cy="-8" rx="4" ry="3" fill="#FFB3B8"/><ellipse cx="20" cy="-8" rx="4" ry="3" fill="#FFB3B8"/>
<path d="M0-27q11 3 12 13-3 13-12 19-9-6-12-19 1-10 12-13z" fill="#F0592B"/>
<path d="M0-27q9 2.500 11.300 9.500Q0-22-11.300-17.500-9-24.500 0-27z" fill="#5F7F9C"/>
<path d="M-11.600-16.500Q0-21 11.600-16.500l.3 3.500Q0-17.500-11.900-13z" fill="#FFC94D"/>
<path d="M-10.500-7Q0-3 10.500-7" fill="none" stroke="#A8330F" stroke-width="1.600" stroke-linecap="round"/>
<path d="M-28 4q-9 9-7 19 7-1 10-8zM28 4q9 9 7 19-7-1-10-8z" fill="${INK}"/>${extra}</g>`;
const scarf = `<path d="M-29 3q29 12 58 0l0 7q-29 12-58 0z" fill="#E4574C"/><path d="M12 10l9-2 3 17-9 1z" fill="#C9423A"/>`;
const pack = `<path d="M-29 6q29 10 58 0" fill="none" stroke="#FFC94D" stroke-width="4"/>`;
const beanie = `<path d="M-21-27q3-20 21-20t21 20q-21-7-42 0z" fill="#E4574C"/><path d="M-22-27q22-8 44 0v5q-22-8-44 0z" fill="#fff"/><circle cy="-49" r="5" fill="#fff"/>`;

const S = {
  oslo: () => `${sun(320, 62)}${cloud(50, 56)}${cloud(210, 40, .7)}${peak(80, 160, 220, 40, '#A5D0BC', '')}${peak(330, 160, 240, 46, '#8FC2AC', '')}
    ${[[40, 34, '#E4574C'], [66, 52, '#FFC94D'], [92, 40, '#fff'], [350, 44, '#fff'], [324, 58, '#F28A2E']].map(([x, h, c]) => `<rect x="${x}" y="${160 - h}" width="24" height="${h}" rx="2" fill="${c}"/><path d="M${x + 6} ${168 - h}h4m4 0h4m-12 10h4m4 0h4" stroke="${INK}" stroke-width="3" opacity=".55"/>`).join('')}
    ${sea(160, '#5EA6CC')}<path d="M112 178L176 128h100l34 50z" fill="#fff"/><path d="M176 128l-64 50h70z" fill="#DDE8EF"/><rect x="190" y="104" width="66" height="26" fill="#EAF2F6"/><path d="M196 134h82l24 38h-114z" fill="#7FB9D6"/><path d="M212 134l4 38m20-38l8 38m16-38l12 38" stroke="#fff" stroke-width="3"/>${puffin(146, 146, .55, scarf)}`,
  train: () => `${sun(70, 60)}${cloud(250, 44)}${peak(120, 190, 220, 120, '#8DB5A2')}${peak(290, 190, 260, 142, '#6F9F8A')}
    <path d="M298 98q-6 50 2 92" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 172q110-26 210-6t190-8v82H0z" fill="#5DA06F"/>
    <path d="M0 206h400" stroke="#7A5138" stroke-width="5"/><path d="M4 211h400" stroke="#7A5138" stroke-width="6" stroke-dasharray="6 10"/>
    <g class="chug"><rect x="60" y="164" width="88" height="36" rx="7" fill="#1E5C3C"/><rect x="154" y="164" width="88" height="36" rx="7" fill="#1E5C3C"/><path d="M248 200v-29q0-7 7-7h42q22 4 30 30 1 6-6 6z" fill="#1E5C3C"/><path d="M60 191h266" stroke="#FFC94D" stroke-width="4"/>
    ${[70, 96, 122, 164, 190, 216, 258].map(x => `<rect x="${x}" y="171" width="18" height="14" rx="3" fill="#FFF3C4"/>`).join('')}<path d="M286 171h11q12 4 17 14h-28z" fill="#DDF0F7"/>${[78, 130, 172, 224, 266, 306].map(x => `<circle cx="${x}" cy="202" r="6" fill="${INK}"/>`).join('')}</g>${tree(30, 176, 1.1)}${tree(372, 172, 1.2)}${tree(344, 168, .8)}`,
  fjord: () => `${cloud(170, 42, .9)}${sun(204, 82, 15)}<path d="M0 30q50 6 84 50t92 90v10H0z" fill="#4D8F6B"/><path d="M400 20q-60 10-96 60t-94 92v8h190z" fill="#3B7A59"/><path d="M0 78q44 10 70 50t60 48H0z" fill="#6DB084"/><path d="M400 74q-40 14-70 54t-60 48h130z" fill="#5B9F76"/>
    <path d="M96 100q-4 30 4 68M318 72q8 50 0 100" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>${sea(168, '#4FA3B4')}
    <g class="bob"><path d="M118 186h160q-6 24-26 24H142q-18 0-24-24z" fill="#fff"/><path d="M121 194h153" stroke="#E4574C" stroke-width="5"/><rect x="142" y="164" width="100" height="23" rx="5" fill="${INK}"/>${[150, 172, 194, 216].map(x => `<rect x="${x}" y="169" width="16" height="11" rx="3" fill="#BFE8E4"/>`).join('')}${puffin(262, 164, .5, scarf)}</g>${tree(24, 164, .9)}${tree(376, 162, 1)}`,
  bergen: () => `${cloud(40, 44)}${cloud(280, 36, .9)}${peak(200, 170, 420, 118, '#7DB08E', '')}${tree(60, 120, .7)}${tree(320, 104, .7)}${tree(270, 88, .6)}
    <path d="M206 66l66 80" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/><rect x="226" y="88" width="20" height="14" rx="4" fill="#E4574C"/>
    ${['#E4574C', '#FFC94D', '#fff', '#B8442F', '#F28A2E', '#E9B872', '#E4574C'].map((c, i) => house(30 + i * 49, 180, 43, 50 + (i % 2) * 7, c, i % 2 ? '#5C3A32' : INK, c === '#fff' ? '#7FB9D6' : '#FFF6DC')).join('')}
    <rect y="178" width="400" height="10" fill="#A98467"/>${sea(188, '#5E9DBD')}${puffin(330, 164, .58, `<path d="M-46-38q46-46 92 0z" fill="#FFC94D"/><path d="M0-56v14" stroke="${INK}" stroke-width="3"/>`)}
    ${[[20, 90], [120, 66], [180, 84], [350, 80], [90, 30]].map(([x, y]) => `<path d="M${x} ${y}l-3 9" stroke="#5E9DBD" stroke-width="3" stroke-linecap="round"/>`).join('')}`,
  alesund: () => `${sun(76, 62)}${cloud(240, 40)}${peak(70, 180, 200, 60, '#8EB7C9')}${peak(340, 180, 220, 76, '#7BA8BD')}
    ${[['#F7B6A6', 78, 58], ['#fff', 126, 72], ['#BFE0C8', 176, 62], ['#FFD37A', 226, 76], ['#D9D3F5', 278, 60]].map(([c, x, h], i) => `<rect x="${x}" y="${184 - h}" width="46" height="${h}" fill="${c}"/><path d="M${x - 2} ${185 - h}q8-4 10-20 15-14 30 0 2 16 10 20z" fill="${i % 2 ? '#4F7F78' : '#5C5470'}"/>${[14, 34].map(d => `<rect x="${x + 8}" y="${184 - h + d}" width="10" height="13" rx="5" fill="#3E6A85"/><rect x="${x + 28}" y="${184 - h + d}" width="10" height="13" rx="5" fill="#3E6A85"/>`).join('')}`).join('')}
    <rect x="166" y="100" width="20" height="84" fill="#fff"/><path d="M162 102q12-12 14-34 2 22 14 34z" fill="#B8442F"/>${sea(182, '#5AA7BE')}
    <g class="bob"><path d="M40 196h62q-4 16-14 16H54q-10 0-14-16z" fill="#E4574C"/><path d="M70 194v-34l22 30H70" fill="#fff" stroke="${INK}" stroke-width="2.500"/></g>${puffin(338, 158, .6, pack)}`,
  geiranger: () => `${sun(210, 58, 17)}${cloud(40, 34, .8)}<path d="M0 44q80-10 128 60t74 82H0z" fill="#3E8276"/><path d="M400 34q-90-4-128 66t-84 86h212z" fill="#2F6E66"/><path d="M0 40q30-6 58 4l-20 14-14-8-24 14zM400 30q-32-2-56 12l18 12 12-8 26 14z" fill="#fff"/>
    ${[[298, 88], [310, 78], [322, 72], [335, 66], [348, 64], [360, 62], [372, 62]].map(([x, y], i) => `<path d="M${x} ${y}v${176 - y}" stroke="#fff" stroke-width="${i % 2 ? 4 : 6}" stroke-linecap="round" opacity=".95"/>`).join('')}
    <path d="M10 166l70-10-60-14 62-12-54-12 46-10" fill="none" stroke="#FFF3C4" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>${sea(174, '#43A0A3')}
    <g class="bob"><path d="M130 200q50 16 104 0-8 14-52 14t-52-14z" fill="#F0592B"/><path d="M146 172l74 34" stroke="#FFC94D" stroke-width="4" stroke-linecap="round"/>${puffin(182, 178, .58, pack)}<path d="M150 200q32 8 64 0v8q-32 8-64 0z" fill="#F0592B"/></g>`,
  lofoten: () => `${sun(60, 74)}${cloud(280, 36, .8)}${peak(110, 172, 150, 96, '#7E8FA8')}${peak(230, 172, 190, 128, '#66799A')}${peak(330, 172, 180, 104, '#7E8FA8')}${sea(168, '#4C97B8')}
    <path d="M400 162q-90-4-150 22-50 10-110 8v12q130 4 260 0z" fill="#8FAE8B"/>
    ${[[150, 188], [204, 184], [262, 178]].map(([x, y]) => `<path d="M${x + 4} ${y}v16m16-16v16m16-16v16" stroke="#7A5138" stroke-width="4"/>${house(x, y, 42, 27, '#D8463C', '#3A3F52', '#fff')}<path d="M${x} ${y}h42" stroke="#fff" stroke-width="3"/>`).join('')}
    ${puffin(340, 160, .62, beanie)}<path d="M20 70q5-6 9 0 5-6 9 0M120 48q5-6 9 0 5-6 9 0" transform="translate(70 -8)" fill="none" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>`,
  road: () => `${sun(300, 66)}${cloud(60, 40)}${peak(90, 176, 200, 100, '#8C8FC0')}${peak(220, 176, 200, 78, '#A3A5D0')}${peak(340, 176, 190, 110, '#8285B8')}<path d="M0 160q110-18 220-4t180-6v90H0z" fill="#86B184"/>
    <path d="M190 156q10 0 14 0 30 12-20 28-60 20-40 56h150q10-40-46-56-30-14-44-28z" fill="#5A6275"/><path d="M200 160q22 10-4 24-24 16-8 56" fill="none" stroke="#FFC94D" stroke-width="3" stroke-dasharray="9 8"/>
    <g class="chug" ><path d="M224 200q0-12 10-13l7-13q3-5 9-5h26q7 0 11 6l8 13q11 1 11 12v9h-82z" fill="#E4574C"/><path d="M247 186l6-11h11v11zM269 175h9l7 11h-16z" fill="#DDF0F7"/><circle cx="243" cy="209" r="9" fill="${INK}"/><circle cx="289" cy="209" r="9" fill="${INK}"/><circle cx="243" cy="209" r="3.500" fill="#fff"/><circle cx="289" cy="209" r="3.500" fill="#fff"/></g>
    <g transform="translate(72 146)"><path d="M-3-12l-9-14m4 6l-9-1M9-12l9-14m-4 6l9-1" stroke="#7A5138" stroke-width="3.500" stroke-linecap="round"/><path d="M-6 0q9-22 18 0l-3 14h-12z" fill="#A9765A"/><path d="M-12 14q15-10 40 0l4 18h-44z" fill="#A9765A"/><path d="M-6 30v18M24 30v18M2 30v18M16 30v18" stroke="#7A5138" stroke-width="4.500" stroke-linecap="round"/><circle cx="0" cy="0" r="1.800" fill="${INK}"/><circle cx="7" cy="0" r="1.800" fill="${INK}"/><circle cx="3.500" cy="7" r="3.500" fill="#E4574C"/></g>${tree(140, 158, .8)}${tree(364, 166, 1.1)}`,
  tromso: () => `${sun(92, 92, 24)}${cloud(230, 38, .8)}${peak(60, 172, 210, 70, '#9A92CF')}${peak(330, 172, 260, 116, '#857CC0')}<path d="M0 172h400" stroke="#6C63A8" stroke-width="2"/>${sea(170, '#6FA3CF', '#FFF3C4')}
    <path d="M230 184q70-14 170-10v66H206z" fill="#A9CBA6"/>${[[0, 1], [22, .86], [44, .72]].map(([d, s], i) => `<path d="M${200 + d} 200L${246 + d} ${200 - 96 * s}L${292 + d} 200z" fill="${['#fff', '#E3E8F4', '#CBD3E8'][2 - i]}"/>`).reverse().join('')}<path d="M200 200L246 104L292 200z" fill="#fff"/><path d="M222 200L246 146L270 200z" fill="#7FB9D6"/><path d="M246 146v54M232 178h28" stroke="#fff" stroke-width="3.500"/>
    <path d="M0 176q90-34 190 0" fill="none" stroke="#fff" stroke-width="5"/>${[30, 62, 95, 128, 160].map(x => `<path d="M${x} ${164 + Math.abs(x - 95) * .07}v26" stroke="#fff" stroke-width="3.500"/>`).join('')}${puffin(354, 178, .62, beanie)}`,
  bye: () => `${sun(70, 80, 24)}${cloud(150, 70, 1.300)}${cloud(300, 140, 1.100)}${cloud(20, 160, 1.200)}${peak(120, 240, 240, 60, '#9A92CF')}${peak(310, 240, 280, 84, '#857CC0')}
    <path d="M60 190q60-20 110-50" stroke="#fff" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/><g class="bob"><g transform="translate(236 112) rotate(-14)"><path d="M-68 0q0-16 26-18h72q38 4 40 18-4 16-40 18h-72q-24-2-26-18z" fill="#fff"/><path d="M-60-12l-16-28h16l24 24z" fill="#E4574C"/><path d="M-10 6l-32 40h18l44-38z" fill="#E4574C"/><path d="M44-12q18 2 22 10h-20z" fill="#7FB9D6"/>${[-30, -10, 10, 28].map(x => `<rect x="${x - 5}" y="-11" width="10" height="12" rx="5" fill="#7FB9D6"/>`).join('')}</g></g>${puffin(338, 176, .7, scarf)}`,
};
const BY_DAY = ['oslo', 'oslo', 'train', 'fjord', 'bergen', 'alesund', 'geiranger', 'geiranger', 'lofoten', 'lofoten', 'lofoten', 'road', 'tromso', 'bye'];
const wrap = (body, sky) => `<svg class="scene" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="400" height="240" fill="${sky}"/>${body}</svg>`;
export const scene = (dayIndex, sky) => wrap(S[BY_DAY[dayIndex]](), sky);
export const sceneBy = (name, sky) => wrap(S[name](), sky);

const P = {
  see: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  eat: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 10h4"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M9 14h0M15 14h0M8 17l-2 4M16 17l2 4"/>',
  boat: '<path d="M3 14h18l-3 6H6zM6 14V9h12v5M12 9V4"/>',
  car: '<path d="M3 16v-3l2-1 2-5h10l2 5 2 1v3zM6 12h12"/><circle cx="7.500" cy="17" r="2"/><circle cx="16.500" cy="17" r="2"/>',
  plane: '<path d="M21 3c-2-1-4 1-6 3L4 4 3 6l8 4-4 4-3-.500L3 15l4 2 2 4 1.500-1L10 17l4-4 4 8 2-1-2-11c2-2 4-4 3-6z"/>',
  bus: '<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M12 4v7"/><circle cx="8" cy="18" r="1.800"/><circle cx="16" cy="18" r="1.800"/>',
  hike: '<path d="M2 20L9 7l4 7 3-4 6 10zM9 7V3l4 1.500L9 6"/>',
  sleep: '<path d="M3 19V6M3 16h18v3M21 16v-3a4 4 0 0 0-4-4h-6v7"/><circle cx="7" cy="12" r="2"/>',
  sun: '<circle cx="12" cy="11" r="4"/><path d="M12 3v1M5 11H4M20 11h-1M7 6l-.700-.700M17 6l.700-.700M3 18h18M7 21h10"/>',
  home: '<path d="M3 11.500L12 4l9 7.500M5.500 10v10h13V10M10 20v-6h4v6"/>',
  days: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4M8 14h3M8 17h6"/>',
  map: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
  check: '<path d="M8 6h12M8 12h12M8 18h12M3 6l1 1 2-2.500M3 12l1 1 2-2.500M3 18l1 1 2-2.500"/>',
  tips: '<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
};
export const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
