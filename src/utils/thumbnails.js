// Generates rich, illustrated 2D SVG thumbnails as data URLs for cards & sliced 2D puzzles

function toDataUrl(svgBody, bg1 = '#1e1b4b', bg2 = '#4338ca') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="240" fill="url(#bg)"/>
    ${svgBody}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ARTWORK = {
  'astray-3d': toDataUrl(
    `<g stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.5">
      <polygon points="40,40 280,40 240,200 80,200"/>
      <polygon points="85,70 235,70 210,170 110,170"/>
      <line x1="40" y1="40" x2="85" y2="70"/>
      <line x1="280" y1="40" x2="235" y2="70"/>
    </g>
    <circle cx="160" cy="120" r="34" fill="#f5c518" stroke="#fff" stroke-width="4"/>
    <circle cx="148" cy="108" r="10" fill="#fef08a" opacity="0.8"/>`,
    '#311068',
    '#7c3aed'
  ),
  hextris: toDataUrl(
    `<polygon points="160,42 228,81 228,159 160,198 92,159 92,81" fill="#1e293b" stroke="#f5c518" stroke-width="6"/>
    <polygon points="160,66 207,93 207,147 160,174 113,147 113,93" fill="#38bdf8"/>
    <polygon points="160,66 207,93 160,120 113,93" fill="#ef4444"/>
    <polygon points="160,120 207,93 207,147 160,174" fill="#2bb656"/>`,
    '#0f172a',
    '#1d4ed8'
  ),
  'pacman-arcade': toDataUrl(
    `<circle cx="120" cy="120" r="52" fill="#facc15"/>
    <polygon points="120,120 178,86 178,154" fill="#0f172a"/>
    <circle cx="125" cy="92" r="7" fill="#0f172a"/>
    <circle cx="195" cy="120" r="9" fill="#fde047"/>
    <circle cx="228" cy="120" r="9" fill="#fde047"/>
    <path d="M250,145 L250,105 A22,22 0 0,1 294,105 L294,145 L283,135 L272,145 L261,135 Z" fill="#ef4444"/>
    <circle cx="264" cy="108" r="5" fill="#fff"/><circle cx="280" cy="108" r="5" fill="#fff"/>`,
    '#0f172a',
    '#1e293b'
  ),
  'pacman-deluxe': toDataUrl(
    `<circle cx="110" cy="120" r="48" fill="#facc15"/>
    <polygon points="110,120 165,90 165,150" fill="#1e1b4b"/>
    <path d="M190,145 L190,105 A20,20 0 0,1 230,105 L230,145 Z" fill="#ec4899"/>
    <path d="M242,145 L242,105 A20,20 0 0,1 282,105 L282,145 Z" fill="#06b6d4"/>`,
    '#1e1b4b',
    '#4c1d95'
  ),
  'clumsy-bird': toDataUrl(
    `<rect x="48" y="0" width="42" height="80" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
    <rect x="230" y="140" width="42" height="100" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
    <ellipse cx="160" cy="120" rx="34" ry="26" fill="#facc15" stroke="#fff" stroke-width="3"/>
    <ellipse cx="145" cy="124" rx="14" ry="9" fill="#fef08a"/>
    <circle cx="176" cy="112" r="8" fill="#fff"/><circle cx="179" cy="112" r="4" fill="#000"/>
    <polygon points="190,118 212,124 190,130" fill="#f97316"/>`,
    '#0284c7',
    '#38bdf8'
  ),
  '2048': toDataUrl(
    `<rect x="65" y="25" width="190" height="190" rx="18" fill="#bbada0"/>
    <rect x="78" y="38" width="78" height="78" rx="10" fill="#edc22e"/>
    <rect x="164" y="38" width="78" height="78" rx="10" fill="#f59563"/>
    <rect x="78" y="124" width="78" height="78" rx="10" fill="#eee4da"/>
    <rect x="164" y="124" width="78" height="78" rx="10" fill="#f2b179"/>
    <text x="117" y="88" font-family="sans-serif" font-weight="900" font-size="24" fill="#fff" text-anchor="middle">2048</text>
    <text x="203" y="88" font-family="sans-serif" font-weight="900" font-size="26" fill="#fff" text-anchor="middle">16</text>`,
    '#78350f',
    '#d97706'
  ),
  tetris: toDataUrl(
    `<g stroke="#fff" stroke-width="2">
      <rect x="90" y="55" width="32" height="32" rx="4" fill="#06b6d4"/>
      <rect x="122" y="55" width="32" height="32" rx="4" fill="#06b6d4"/>
      <rect x="154" y="55" width="32" height="32" rx="4" fill="#06b6d4"/>
      <rect x="122" y="87" width="32" height="32" rx="4" fill="#06b6d4"/>
      <rect x="165" y="145" width="32" height="32" rx="4" fill="#f5c518"/>
      <rect x="197" y="145" width="32" height="32" rx="4" fill="#f5c518"/>
      <rect x="165" y="177" width="32" height="32" rx="4" fill="#f5c518"/>
      <rect x="197" y="177" width="32" height="32" rx="4" fill="#f5c518"/>
      <rect x="75" y="177" width="32" height="32" rx="4" fill="#ec4899"/>
      <rect x="107" y="177" width="32" height="32" rx="4" fill="#ec4899"/>
    </g>`,
    '#1e1b4b',
    '#312e81'
  ),
  'alien-invasion': toDataUrl(
    `<rect x="112" y="50" width="96" height="54" rx="14" fill="#2bb656"/>
    <circle cx="138" cy="74" r="9" fill="#fff"/><circle cx="182" cy="74" r="9" fill="#fff"/>
    <circle cx="138" cy="74" r="4" fill="#000"/><circle cx="182" cy="74" r="4" fill="#000"/>
    <rect x="156" y="120" width="8" height="24" rx="4" fill="#f5c518"/>
    <polygon points="160,158 124,208 196,208" fill="#38bdf8" stroke="#fff" stroke-width="3"/>`,
    '#090d16',
    '#3b0764'
  ),
  'rocket-run': toDataUrl(
    `<polygon points="160,34 192,102 128,102" fill="#ef4444"/>
    <rect x="128" y="102" width="64" height="72" rx="12" fill="#f8fafc"/>
    <circle cx="160" cy="134" r="16" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/>
    <polygon points="128,150 96,184 128,174" fill="#ef4444"/>
    <polygon points="192,150 224,184 192,174" fill="#ef4444"/>
    <polygon points="145,174 160,214 175,174" fill="#f5c518"/>`,
    '#1e1b4b',
    '#0284c7'
  ),
  'tower-game': toDataUrl(
    `<rect x="110" y="140" width="100" height="50" rx="6" fill="#f59e0b" stroke="#fff" stroke-width="3"/>
    <rect x="114" y="88" width="92" height="50" rx="6" fill="#38bdf8" stroke="#fff" stroke-width="3"/>
    <line x1="160" y1="0" x2="160" y2="42" stroke="#facc15" stroke-width="4"/>
    <rect x="118" y="38" width="84" height="44" rx="6" fill="#ec4899" stroke="#fff" stroke-width="3"/>`,
    '#0284c7',
    '#38bdf8'
  ),
  'highway-racer': toDataUrl(
    `<polygon points="20,240 300,240 205,110 115,110" fill="#334155"/>
    <line x1="160" y1="110" x2="160" y2="240" stroke="#facc15" stroke-width="6" stroke-dasharray="14,10"/>
    <rect x="112" y="154" width="96" height="40" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
    <rect x="128" y="138" width="64" height="20" rx="6" fill="#38bdf8"/>
    <circle cx="160" cy="64" r="32" fill="#facc15"/>`,
    '#b45309',
    '#f97316'
  ),
  breakout: toDataUrl(
    `<g stroke="#fff" stroke-width="2">
      <rect x="34" y="36" width="58" height="22" rx="4" fill="#ef4444"/><rect x="98" y="36" width="58" height="22" rx="4" fill="#f59e0b"/>
      <rect x="162" y="36" width="58" height="22" rx="4" fill="#22c55e"/><rect x="226" y="36" width="58" height="22" rx="4" fill="#38bdf8"/>
      <rect x="34" y="64" width="58" height="22" rx="4" fill="#ec4899"/><rect x="162" y="64" width="58" height="22" rx="4" fill="#a855f7"/>
    </g>
    <circle cx="154" cy="140" r="12" fill="#facc15" stroke="#fff" stroke-width="3"/>
    <rect x="108" y="192" width="104" height="16" rx="8" fill="#38bdf8" stroke="#fff" stroke-width="3"/>`,
    '#881337',
    '#e11d48'
  ),
  gauntlet: toDataUrl(
    `<rect x="44" y="34" width="232" height="172" rx="16" fill="#1e1b4b" stroke="#f5c518" stroke-width="4"/>
    <circle cx="120" cy="116" r="24" fill="#2bb656" stroke="#fff" stroke-width="3"/>
    <circle cx="210" cy="116" r="22" fill="#ef4444" stroke="#fff" stroke-width="3"/>
    <polygon points="160,64 176,88 144,88" fill="#facc15"/>`,
    '#2e1065',
    '#5b21b6'
  ),
  'bike-escape': toDataUrl(
    `<rect x="0" y="0" width="320" height="240" fill="#d97706"/>
    <polygon points="88,0 232,0 262,240 58,240" fill="#334155"/>
    <line x1="160" y1="0" x2="160" y2="240" stroke="#facc15" stroke-width="6" stroke-dasharray="18,14"/>
    <circle cx="44" cy="60" r="24" fill="#92400e"/><circle cx="278" cy="180" r="28" fill="#78350f"/>
    <circle cx="160" cy="150" r="18" fill="#0f172a"/><circle cx="160" cy="185" r="18" fill="#0f172a"/>
    <rect x="144" y="138" width="32" height="54" rx="12" fill="#ef4444" stroke="#fff" stroke-width="3"/>
    <circle cx="160" cy="156" r="13" fill="#facc15" stroke="#000" stroke-width="2.5"/>
    <circle cx="72" cy="150" r="14" fill="#f5c518" stroke="#fff" stroke-width="3"/>`,
    '#f59e0b',
    '#b45309'
  ),
  'submarine-adventure': toDataUrl(
    `<circle cx="62" cy="54" r="16" fill="#f5c518" stroke="#fff" stroke-width="3"/>
    <circle cx="255" cy="185" r="14" fill="#f5c518" stroke="#fff" stroke-width="3"/>
    <path d="M220,66 Q255,44 285,68 Q265,80 280,96 Q248,82 220,66 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
    <rect x="65" y="96" width="165" height="68" rx="34" fill="#facc15" stroke="#854d0e" stroke-width="4"/>
    <rect x="122" y="64" width="42" height="36" rx="10" fill="#eab308" stroke="#854d0e" stroke-width="3"/>
    <circle cx="115" cy="130" r="15" fill="#38bdf8" stroke="#fff" stroke-width="3.5"/>
    <circle cx="155" cy="130" r="15" fill="#38bdf8" stroke="#fff" stroke-width="3.5"/>
    <circle cx="195" cy="130" r="12" fill="#38bdf8" stroke="#fff" stroke-width="3"/>
    <circle cx="48" cy="128" r="8" fill="#bae6fd" opacity="0.8"/><circle cx="34" cy="108" r="5" fill="#bae6fd" opacity="0.7"/>`,
    '#0284c7',
    '#0f766e'
  ),
  'alien-attack': toDataUrl(
    `<circle cx="52" cy="48" r="4" fill="#fff"/><circle cx="270" cy="42" r="5" fill="#facc15"/><circle cx="285" cy="120" r="3" fill="#fff"/>
    <rect x="172" y="42" width="96" height="58" rx="16" fill="#2bb656" stroke="#14532d" stroke-width="4"/>
    <circle cx="198" cy="68" r="10" fill="#fff"/><circle cx="242" cy="68" r="10" fill="#fff"/>
    <circle cx="198" cy="68" r="4.5" fill="#000"/><circle cx="242" cy="68" r="4.5" fill="#000"/>
    <rect x="134" y="114" width="12" height="28" rx="6" fill="#facc15"/>
    <polygon points="88,136 146,184 56,204" fill="#f97316" stroke="#fff" stroke-width="3.5"/>
    <circle cx="96" cy="166" r="12" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/>`,
    '#1e1b4b',
    '#059669'
  ),
  'bear-swing': toDataUrl(
    `<circle cx="66" cy="54" r="24" fill="#fff" opacity="0.8"/><circle cx="264" cy="70" r="28" fill="#fff" opacity="0.75"/>
    <path d="M20,10 Q160,180 300,220" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
    <circle cx="122" cy="86" r="18" fill="#92400e" stroke="#451a03" stroke-width="3"/>
    <circle cx="198" cy="86" r="18" fill="#92400e" stroke="#451a03" stroke-width="3"/>
    <circle cx="160" cy="120" r="46" fill="#b45309" stroke="#451a03" stroke-width="3.5"/>
    <ellipse cx="160" cy="134" rx="22" ry="15" fill="#fde68a"/>
    <circle cx="142" cy="110" r="6" fill="#000"/><circle cx="178" cy="110" r="6" fill="#000"/>
    <circle cx="160" cy="126" r="6" fill="#000"/>`,
    '#0284c7',
    '#38bdf8'
  ),
  'snake-adventure': toDataUrl(
    `<ellipse cx="160" cy="215" rx="160" ry="35" fill="#15803d"/>
    <path d="M55,165 Q105,80 165,135 T245,95" fill="none" stroke="#22c55e" stroke-width="30" stroke-linecap="round"/>
    <circle cx="248" cy="92" r="24" fill="#4ade80" stroke="#14532d" stroke-width="3.5"/>
    <circle cx="256" cy="84" r="6" fill="#fff"/><circle cx="258" cy="84" r="3" fill="#000"/>
    <path d="M270,98 L286,94 M270,98 L286,104" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="96" cy="64" r="16" fill="#ef4444" stroke="#fff" stroke-width="3"/>`,
    '#4d7c0f',
    '#84cc16'
  ),
  'tap-the-ball': toDataUrl(
    `<line x1="0" y1="60" x2="320" y2="20" stroke="#fb923c" stroke-width="14" opacity="0.5"/>
    <line x1="0" y1="140" x2="320" y2="100" stroke="#fb923c" stroke-width="14" opacity="0.5"/>
    <polygon points="48,185 240,120 220,210 56,225" fill="#dc2626" stroke="#fff" stroke-width="4"/>
    <circle cx="204" cy="88" r="48" fill="#fff" stroke="#0f172a" stroke-width="5"/>
    <polygon points="204,64 226,80 218,106 190,106 182,80" fill="#0f172a"/>`,
    '#e11d48',
    '#f59e0b'
  ),
  'playpad-ludo': toDataUrl(
    `<g opacity="0.25" stroke="#38bdf8" stroke-width="6">
      <line x1="160" y1="120" x2="0" y2="0"/><line x1="160" y1="120" x2="320" y2="0"/>
      <line x1="160" y1="120" x2="0" y2="240"/><line x1="160" y1="120" x2="320" y2="240"/>
    </g>
    <polygon points="160,54 272,126 160,198 48,126" fill="#fff" stroke="#f5c518" stroke-width="5"/>
    <polygon points="160,64 208,95 160,126 112,95" fill="#ef4444"/>
    <polygon points="208,95 256,126 208,157 160,126" fill="#22c55e"/>
    <polygon points="112,95 160,126 112,157 64,126" fill="#3b82f6"/>
    <polygon points="160,126 208,157 160,188 112,157" fill="#facc15"/>
    <rect x="218" y="34" width="44" height="44" rx="10" fill="#fff" stroke="#1e293b" stroke-width="3" transform="rotate(14 240 56)"/>
    <circle cx="240" cy="56" r="5" fill="#0f172a"/><circle cx="230" cy="46" r="4" fill="#0f172a"/><circle cx="250" cy="66" r="4" fill="#0f172a"/>`,
    '#0f172a',
    '#1d4ed8'
  ),
};

// Reusable 2D character/scene SVG illustrations for Puzzles, Videos, and Quizzes
const CHARACTER_SCENES = {
  dino: toDataUrl(
    `<path d="M90,175 Q95,95 155,85 Q205,78 220,118 Q228,142 198,150 L198,195 L168,195 L168,162 L134,162 L134,195 L104,195 Z" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
    <circle cx="192" cy="108" r="7" fill="#fff"/><circle cx="194" cy="108" r="3.5" fill="#000"/>
    <polygon points="120,88 134,68 144,86" fill="#f5c518"/>
    <polygon points="148,84 162,64 172,84" fill="#f5c518"/>
    <circle cx="58" cy="52" r="22" fill="#facc15"/>`,
    '#15803d',
    '#84cc16'
  ),
  universe: toDataUrl(
    `<circle cx="160" cy="120" r="46" fill="#f59e0b"/>
    <ellipse cx="160" cy="120" rx="95" ry="24" fill="none" stroke="#38bdf8" stroke-width="8" transform="rotate(-18 160 120)"/>
    <circle cx="56" cy="54" r="6" fill="#fff"/>
    <circle cx="268" cy="64" r="8" fill="#facc15"/>
    <circle cx="250" cy="186" r="14" fill="#ec4899"/>`,
    '#1e1b4b',
    '#6d28d9'
  ),
  lion: toDataUrl(
    `<circle cx="160" cy="122" r="66" fill="#b45309"/>
    <circle cx="160" cy="124" r="46" fill="#f59e0b"/>
    <circle cx="142" cy="114" r="6" fill="#000"/><circle cx="178" cy="114" r="6" fill="#000"/>
    <polygon points="152,128 168,128 160,138" fill="#78350f"/>
    <path d="M145,144 Q160,156 175,144" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>`,
    '#d97706',
    '#facc15'
  ),
  panda: toDataUrl(
    `<circle cx="112" cy="70" r="22" fill="#0f172a"/>
    <circle cx="208" cy="70" r="22" fill="#0f172a"/>
    <circle cx="160" cy="126" r="56" fill="#fff" stroke="#cbd5e1" stroke-width="4"/>
    <ellipse cx="138" cy="118" rx="14" ry="18" fill="#0f172a"/>
    <ellipse cx="182" cy="118" rx="14" ry="18" fill="#0f172a"/>
    <circle cx="138" cy="116" r="5" fill="#fff"/><circle cx="182" cy="116" r="5" fill="#fff"/>
    <ellipse cx="160" cy="140" rx="10" ry="7" fill="#0f172a"/>`,
    '#059669',
    '#34d399'
  ),
  monument: toDataUrl(
    `<rect x="65" y="170" width="190" height="32" rx="6" fill="#fef3c7"/>
    <rect x="85" y="110" width="150" height="60" fill="#fde68a"/>
    <path d="M115,110 Q160,40 205,110 Z" fill="#f5c518"/>
    <rect x="142" y="130" width="36" height="40" rx="18" fill="#7c3aed"/>`,
    '#be185d',
    '#ec4899'
  ),
  defence: toDataUrl(
    `<polygon points="160,46 218,144 160,124 102,144" fill="#e2e8f0" stroke="#0f172a" stroke-width="4"/>
    <polygon points="160,64 176,110 144,110" fill="#38bdf8"/>
    <circle cx="72" cy="64" r="18" fill="#facc15"/>`,
    '#0284c7',
    '#1e3a8a'
  ),
  gorilla: toDataUrl(
    `<ellipse cx="160" cy="145" rx="68" ry="62" fill="#334155"/>
    <circle cx="112" cy="108" r="18" fill="#475569"/><circle cx="208" cy="108" r="18" fill="#475569"/>
    <circle cx="160" cy="104" r="46" fill="#1e293b"/>
    <ellipse cx="160" cy="120" rx="34" ry="26" fill="#94a3b8"/>
    <circle cx="144" cy="98" r="6" fill="#fff"/><circle cx="176" cy="98" r="6" fill="#fff"/>
    <circle cx="145" cy="98" r="3" fill="#000"/><circle cx="177" cy="98" r="3" fill="#000"/>
    <path d="M148,128 Q160,138 172,128" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="242" cy="64" r="10" fill="#f59e0b"/><circle cx="256" cy="56" r="8" fill="#ec4899"/>`,
    '#15803d',
    '#4ade80'
  ),
  kangaroo: toDataUrl(
    `<ellipse cx="160" cy="156" rx="44" ry="52" fill="#d97706"/>
    <ellipse cx="160" cy="164" rx="26" ry="34" fill="#fde68a"/>
    <ellipse cx="140" cy="62" rx="10" ry="28" fill="#b45309" transform="rotate(-14 140 62)"/>
    <ellipse cx="180" cy="62" rx="10" ry="28" fill="#b45309" transform="rotate(14 180 62)"/>
    <circle cx="160" cy="98" r="32" fill="#d97706"/>
    <circle cx="148" cy="92" r="5" fill="#000"/><circle cx="172" cy="92" r="5" fill="#000"/>
    <circle cx="160" cy="106" r="5" fill="#78350f"/>`,
    '#0284c7',
    '#22c55e'
  ),
  warship: toDataUrl(
    `<polygon points="48,154 272,154 242,192 78,192" fill="#475569" stroke="#1e293b" stroke-width="4"/>
    <rect x="108" y="114" width="104" height="40" rx="6" fill="#64748b"/>
    <rect x="134" y="84" width="52" height="30" rx="4" fill="#94a3b8"/>
    <line x1="160" y1="84" x2="160" y2="54" stroke="#f8fafc" stroke-width="4"/>
    <path d="M0,202 Q80,184 160,202 T320,202 L320,240 L0,240 Z" fill="#0ea5e9"/>`,
    '#0369a1',
    '#38bdf8'
  ),
};

const GENERATED_PUZZLE_ART = {
  'rocket-run': '/games-art/rocket-run.jpg',
  'tower-game': '/games-art/tower-game.jpg',
  'highway-racer': '/games-art/highway-racer.jpg',
  breakout: '/games-art/breakout.jpg',
  gauntlet: '/games/gauntlet/images/splash.jpg',
  hextris: '/games/hextris/images/facebook-opengraph.png',
  'clumsy-bird': '/games-art/clumsy-bird.jpg',
  'pacman-arcade': '/games-art/pacman-arcade.jpg',
  'pacman-deluxe': '/games-art/pacman-arcade.jpg',
  'alien-invasion': '/games-art/alien-invasion.jpg',
  'bike-escape': '/games-art/bike-escape.jpg',
  'playpad-ludo': '/games-art/playpad-ludo.jpg',
  'save-the-hog': '/games-art/save-the-hog.jpg',
  'thief-police': '/games-art/thief-police.jpg',
  'air-defence': '/puzzles/air-defence.jpg',
  'animal-vol-1': '/puzzles/animal-vol-1.jpg',
  'animal-vol-2': '/puzzles/animal-vol-2.jpg',
  'animal-vol-3': '/puzzles/animal-vol-3.jpg',
  'community-helper': '/puzzles/community-helper.jpg',
  'dino-puzzle': '/puzzles/dino-puzzle.jpg',
  'indian-monument-1': '/puzzles/indian-monument.jpg',
  'indian-monument-2': '/puzzles/indian-monument.jpg',
  'land-defence': '/puzzles/land-defence.jpg',
  'universe-puzzle': '/puzzles/universe-puzzle.jpg',
  'world-monument-1': '/puzzles/world-monument.jpg',
  'world-monument-2': '/puzzles/world-monument.jpg',
  'dino-adventure': '/puzzles/dino-puzzle.jpg',
  'dino-quiz': '/puzzles/dino-puzzle.jpg',
  'universe-video': '/puzzles/universe-puzzle.jpg',
  'universe-quiz': '/puzzles/universe-puzzle.jpg',
  'animal-quiz': '/puzzles/animal-vol-3.jpg',
  'monument-quiz': '/puzzles/world-monument.jpg',
};

export function getItemThumbnail(item) {
  if (item?.thumbnail) return item.thumbnail;
  if (GENERATED_PUZZLE_ART[item.id]) return GENERATED_PUZZLE_ART[item.id];
  if (ARTWORK[item.id]) return ARTWORK[item.id];
  if (item.id.includes('dino')) return CHARACTER_SCENES.dino;
  if (item.id.includes('universe') || item.id.includes('science')) return CHARACTER_SCENES.universe;
  if (item.id.includes('monument')) return CHARACTER_SCENES.monument;
  if (item.id === 'water-defence') return CHARACTER_SCENES.warship;
  if (item.id === 'animal-vol-4') return CHARACTER_SCENES.gorilla;
  if (item.id === 'animal-vol-5') return CHARACTER_SCENES.kangaroo;
  if (item.id.includes('defence') || item.id.includes('helper')) return CHARACTER_SCENES.defence;
  if (item.id.includes('animal-vol-2') || item.id.includes('animal-vol-3')) return CHARACTER_SCENES.panda;
  if (item.id.includes('ocean')) return CHARACTER_SCENES.warship;
  if (item.id.includes('animal')) return CHARACTER_SCENES.lion;
  return CHARACTER_SCENES.dino;
}
