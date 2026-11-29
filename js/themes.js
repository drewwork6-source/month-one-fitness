/* themes.js — 28 day themes per track. Each day owns a colour, and that colour
   tints the whole interface while you are looking at that day. */

/* women's track: a cute animal and its colour */
const ANIMALS = [
  { n: 'Red Panda',       e: '🦊', c: '#E0632F', w: 'Cinnamon', k: 'cat' },
  { n: 'Otter',           e: '🦦', c: '#8A6A4F', w: 'Riverbank', k: 'round' },
  { n: 'Hedgehog',        e: '🦔', c: '#B07A52', w: 'Acorn', k: 'spiky' },
  { n: 'Fennec Fox',      e: '🦊', c: '#D9A441', w: 'Dune', k: 'cat' },
  { n: 'Quokka',          e: '🐹', c: '#C48A5A', w: 'Sunny Sand', k: 'round' },
  { n: 'Koala',           e: '🐨', c: '#8E9AA6', w: 'Eucalyptus Grey', k: 'round' },
  { n: 'Axolotl',         e: '🦎', c: '#F08FB0', w: 'Bubblegum', k: 'frill' },
  { n: 'Bunny',           e: '🐰', c: '#E6A6B8', w: 'Clover Pink', k: 'long' },
  { n: 'Capybara',        e: '🦫', c: '#A1764C', w: 'Hot Spring', k: 'round' },
  { n: 'Penguin',         e: '🐧', c: '#3C6E9E', w: 'Pack Ice', k: 'bird' },
  { n: 'Panda',           e: '🐼', c: '#5E6670', w: 'Bamboo Slate', k: 'round' },
  { n: 'Sloth',           e: '🦥', c: '#9C8C5E', w: 'Slow Moss', k: 'round' },
  { n: 'Corgi',           e: '🐕', c: '#D98A4B', w: 'Butter Biscuit', k: 'floppy' },
  { n: 'Alpaca',          e: '🦙', c: '#C9A68B', w: 'Soft Wool', k: 'long' },
  { n: 'Chinchilla',      e: '🐭', c: '#9A93A8', w: 'Dusk Grey', k: 'round' },
  { n: 'Hummingbird',     e: '🐦', c: '#2FA98C', w: 'Nectar Green', k: 'bird' },
  { n: 'Seal Pup',        e: '🦭', c: '#7FA8C9', w: 'Shoreline', k: 'sea' },
  { n: 'Fawn',            e: '🦌', c: '#B98A5E', w: 'Woodland', k: 'horn' },
  { n: 'Owlet',           e: '🦉', c: '#8B7355', w: 'Night Branch', k: 'cat' },
  { n: 'Dormouse',        e: '🐁', c: '#BFA07A', w: 'Haystack', k: 'round' },
  { n: 'Clownfish',       e: '🐠', c: '#F0772B', w: 'Reef Orange', k: 'sea' },
  { n: 'Pygmy Goat',      e: '🐐', c: '#A8977F', w: 'Pebble', k: 'horn' },
  { n: 'Sugar Glider',    e: '🐿️', c: '#7E8AA6', w: 'Moonlit Blue', k: 'cat' },
  { n: 'Duckling',        e: '🐥', c: '#E6B92E', w: 'Sunny Yellow', k: 'bird' },
  { n: 'Snow Leopard Cub',e: '🐆', c: '#8FA3B5', w: 'Snowfield', k: 'cat' },
  { n: 'Narwhal',         e: '🐋', c: '#4D86B8', w: 'Deep Arctic', k: 'sea' },
  { n: 'Bumblebee',       e: '🐝', c: '#D8A317', w: 'Pollen Gold', k: 'bug' },
  { n: 'Kitten',          e: '🐱', c: '#C98FA8', w: 'Warm Mauve', k: 'cat' }
];

/* men's track: a Marvel character and the colour that goes with them.
   Names only, with original artwork. No logos, no likenesses. */
const HEROES = [
  { n: 'Iron Man',       c: '#C0392B', w: 'Hot Rod Red' },
  { n: 'Captain America',c: '#2B5BA8', w: 'Shield Blue' },
  { n: 'Thor',           c: '#9B59B6', w: 'Asgard Violet' },
  { n: 'Hulk',           c: '#3C8C41', w: 'Gamma Green' },
  { n: 'Black Widow',    c: '#7A2E33', w: 'Crimson Ledger' },
  { n: 'Hawkeye',        c: '#6B4FA3', w: 'Marksman Purple' },
  { n: 'Spider-Man',     c: '#D13438', w: 'Web Red' },
  { n: 'Doctor Strange', c: '#A8422E', w: 'Cloak Crimson' },
  { n: 'Black Panther',  c: '#4B3F72', w: 'Vibranium Night' },
  { n: 'Star-Lord',      c: '#A8392B', w: 'Outlaw Rust' },
  { n: 'Groot',          c: '#7A6A42', w: 'Heartwood' },
  { n: 'Rocket',         c: '#B5651D', w: 'Workshop Orange' },
  { n: 'Drax',           c: '#2E8B8B', w: 'Destroyer Teal' },
  { n: 'Gamora',         c: '#2F7F58', w: 'Deadly Green' },
  { n: 'Vision',         c: '#B8973F', w: 'Mind Gold' },
  { n: 'Scarlet Witch',  c: '#B02E4A', w: 'Chaos Scarlet' },
  { n: 'Falcon',         c: '#A33E2E', w: 'Redwing' },
  { n: 'Winter Soldier', c: '#5C6B78', w: 'Gunmetal' },
  { n: 'Ant-Man',        c: '#C0453B', w: 'Quantum Red' },
  { n: 'Wasp',           c: '#C8A02E', w: 'Stinger Yellow' },
  { n: 'Captain Marvel', c: '#2F6FB5', w: 'Binary Blue' },
  { n: 'Nick Fury',      c: '#4A5159', w: 'Director Steel' },
  { n: 'War Machine',    c: '#6E7378', w: 'Iron Patriot Grey' },
  { n: 'Loki',           c: '#3E8E5A', w: 'Trickster Green' },
  { n: 'Silver Surfer',  c: '#8392A3', w: 'Cosmic Chrome' },
  { n: 'Daredevil',      c: '#8E2B2B', w: "Hell's Kitchen" },
  { n: 'Wolverine',      c: '#C9A227', w: 'Adamantium Gold' },
  { n: 'Deadpool',       c: '#B32D2D', w: 'Merc Red' }
];

/* ---- cel art for the front page ----
   Drawn the way animation line art is: a heavy black outline, one flat colour
   inside it, one hard highlight, and a radial burst behind. No gradients. */
const INK = '#14181B';

function burstBG(color) {
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, b = a + 0.105;
    d += 'M24 24 L' + (24 + Math.cos(a) * 36).toFixed(1) + ' ' + (24 + Math.sin(a) * 36).toFixed(1) +
         ' L' + (24 + Math.cos(b) * 36).toFixed(1) + ' ' + (24 + Math.sin(b) * 36).toFixed(1) + ' Z ';
  }
  return '<path d="' + d + '" fill="' + color + '" opacity=".3"/>';
}

/* hero emblems: bold inked shape with the diagonal glint cel art puts on metal */
function emblemSVG(i, color) {
  const shapes = [
    '<circle cx="24" cy="24" r="14" fill="CC" stroke="II" stroke-width="3"/><circle cx="24" cy="24" r="5.5" fill="II"/>',
    '<path d="M24 8 L38 14 v11 c0 9 -7 14 -14 16 c-7 -2 -14 -7 -14 -16 V14 Z" fill="CC" stroke="II" stroke-width="3" stroke-linejoin="round"/>',
    '<path d="M27 6 L14 26 h8 l-4 16 L34 21 h-8 l5 -15 Z" fill="CC" stroke="II" stroke-width="3" stroke-linejoin="round"/>',
    '<path d="M9 34 q15 -24 30 0 Z" fill="CC" stroke="II" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="15" r="5.5" fill="CC" stroke="II" stroke-width="3"/>',
    '<rect x="9" y="9" width="30" height="30" rx="9" fill="CC" stroke="II" stroke-width="3"/><path d="M16 24 h16" stroke="II" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M24 6 L42 24 L24 42 L6 24 Z" fill="CC" stroke="II" stroke-width="3" stroke-linejoin="round"/><path d="M24 15 L33 24 L24 33 L15 24 Z" fill="II"/>',
    '<circle cx="24" cy="24" r="14" fill="CC" stroke="II" stroke-width="3"/><path d="M24 11 v26 M11 24 h26" stroke="II" stroke-width="3.4" stroke-linecap="round"/>'
  ];
  return '<svg viewBox="0 0 48 48" class="emblem" aria-hidden="true">' + burstBG(color) +
    shapes[i % shapes.length].replace(/CC/g, color).replace(/II/g, INK) +
    '<path d="M15 12 L21 12 L12 32 L8 27 Z" fill="#fff" opacity=".38"/></svg>';
}

/* chibi faces, one archetype per animal, big eyes and all */
function critterSVG(kind, color) {
  const ears = {
    cat:   '<path d="M11 18 L13 4 L24 13 Z" fill="CC" stroke="II" stroke-width="2.6" stroke-linejoin="round"/>' +
           '<path d="M37 18 L35 4 L24 13 Z" fill="CC" stroke="II" stroke-width="2.6" stroke-linejoin="round"/>',
    round: '<circle cx="11" cy="14" r="7" fill="CC" stroke="II" stroke-width="2.6"/>' +
           '<circle cx="37" cy="14" r="7" fill="CC" stroke="II" stroke-width="2.6"/>',
    long:  '<ellipse cx="16" cy="9" rx="4" ry="9" fill="CC" stroke="II" stroke-width="2.6"/>' +
           '<ellipse cx="32" cy="9" rx="4" ry="9" fill="CC" stroke="II" stroke-width="2.6"/>',
    floppy:'<ellipse cx="9" cy="27" rx="5" ry="9.5" fill="CC" stroke="II" stroke-width="2.6"/>' +
           '<ellipse cx="39" cy="27" rx="5" ry="9.5" fill="CC" stroke="II" stroke-width="2.6"/>',
    spiky: '<path d="M8 20 L5 7 L15 13 L18 2 L24 11 L30 2 L33 13 L43 7 L40 20 Z" fill="CC" stroke="II" stroke-width="2.4" stroke-linejoin="round"/>',
    horn:  '<path d="M16 13 q-4 -9 -9 -10" fill="none" stroke="II" stroke-width="3" stroke-linecap="round"/>' +
           '<path d="M32 13 q4 -9 9 -10" fill="none" stroke="II" stroke-width="3" stroke-linecap="round"/>',
    bug:   '<path d="M17 12 q-5 -8 -9 -9" fill="none" stroke="II" stroke-width="2.4" stroke-linecap="round"/>' +
           '<path d="M31 12 q5 -8 9 -9" fill="none" stroke="II" stroke-width="2.4" stroke-linecap="round"/>' +
           '<circle cx="7.5" cy="3" r="2.8" fill="II"/><circle cx="40.5" cy="3" r="2.8" fill="II"/>',
    frill: '<path d="M11 20 L2 13 M10 26 L0 26 M37 20 L46 13 M38 26 L48 26" stroke="II" stroke-width="2.6" stroke-linecap="round"/>',
    bird:  '<path d="M24 11 q3 -6 7 -7 q-1 5 -3 8 Z" fill="CC" stroke="II" stroke-width="2.2" stroke-linejoin="round"/>',
    sea:   '<path d="M24 8 q7 4 7 10 h-14 q0 -6 7 -10 Z" fill="CC" stroke="II" stroke-width="2.4" stroke-linejoin="round"/>'
  }[kind] || '';
  const mouth = kind === 'bird'
    ? '<path d="M24 29 L29.5 33 L18.5 33 Z" fill="#E6A33A" stroke="II" stroke-width="2" stroke-linejoin="round"/>'
    : '<path d="M20.5 32 q3.5 3.5 7 0" fill="none" stroke="II" stroke-width="2.2" stroke-linecap="round"/>';
  const eye = (x) =>
    '<ellipse cx="' + x + '" cy="25" rx="3.7" ry="4.8" fill="II"/>' +
    '<circle cx="' + (x - 1.2) + '" cy="23" r="1.6" fill="#fff"/>' +
    '<circle cx="' + (x + 1.3) + '" cy="26.8" r=".9" fill="#fff" opacity=".75"/>';
  return ('<svg viewBox="0 0 48 48" class="emblem" aria-hidden="true">' + burstBG(color) + ears +
    '<circle cx="24" cy="26" r="15" fill="CC" stroke="II" stroke-width="2.8"/>' +
    '<path d="M9 26 a15 15 0 0 0 30 0 Z" fill="#000" opacity=".13"/>' +
    '<ellipse cx="12.5" cy="31" rx="3.4" ry="2" fill="#fff" opacity=".45"/>' +
    '<ellipse cx="35.5" cy="31" rx="3.4" ry="2" fill="#fff" opacity=".45"/>' +
    eye(17) + eye(31) + mouth + '</svg>').replace(/CC/g, color).replace(/II/g, INK);
}

window.THEMES = { ANIMALS, HEROES, emblemSVG, critterSVG };
