// The puffin mascot and line icons.
const INK = '#1F3550';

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
