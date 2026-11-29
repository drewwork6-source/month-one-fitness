/* themes.js — 28 day themes per track. Each day owns a colour, and that colour
   tints the whole interface while you are looking at that day. */

/* women's track: a cute animal and its colour */
const ANIMALS = [
  { n: 'Red Panda',       e: '🦊', c: '#E0632F', w: 'Cinnamon' },
  { n: 'Otter',           e: '🦦', c: '#8A6A4F', w: 'Riverbank' },
  { n: 'Hedgehog',        e: '🦔', c: '#B07A52', w: 'Acorn' },
  { n: 'Fennec Fox',      e: '🦊', c: '#D9A441', w: 'Dune' },
  { n: 'Quokka',          e: '🐹', c: '#C48A5A', w: 'Sunny Sand' },
  { n: 'Koala',           e: '🐨', c: '#8E9AA6', w: 'Eucalyptus Grey' },
  { n: 'Axolotl',         e: '🦎', c: '#F08FB0', w: 'Bubblegum' },
  { n: 'Bunny',           e: '🐰', c: '#E6A6B8', w: 'Clover Pink' },
  { n: 'Capybara',        e: '🦫', c: '#A1764C', w: 'Hot Spring' },
  { n: 'Penguin',         e: '🐧', c: '#3C6E9E', w: 'Pack Ice' },
  { n: 'Panda',           e: '🐼', c: '#5E6670', w: 'Bamboo Slate' },
  { n: 'Sloth',           e: '🦥', c: '#9C8C5E', w: 'Slow Moss' },
  { n: 'Corgi',           e: '🐕', c: '#D98A4B', w: 'Butter Biscuit' },
  { n: 'Alpaca',          e: '🦙', c: '#C9A68B', w: 'Soft Wool' },
  { n: 'Chinchilla',      e: '🐭', c: '#9A93A8', w: 'Dusk Grey' },
  { n: 'Hummingbird',     e: '🐦', c: '#2FA98C', w: 'Nectar Green' },
  { n: 'Seal Pup',        e: '🦭', c: '#7FA8C9', w: 'Shoreline' },
  { n: 'Fawn',            e: '🦌', c: '#B98A5E', w: 'Woodland' },
  { n: 'Owlet',           e: '🦉', c: '#8B7355', w: 'Night Branch' },
  { n: 'Dormouse',        e: '🐁', c: '#BFA07A', w: 'Haystack' },
  { n: 'Clownfish',       e: '🐠', c: '#F0772B', w: 'Reef Orange' },
  { n: 'Pygmy Goat',      e: '🐐', c: '#A8977F', w: 'Pebble' },
  { n: 'Sugar Glider',    e: '🐿️', c: '#7E8AA6', w: 'Moonlit Blue' },
  { n: 'Duckling',        e: '🐥', c: '#E6B92E', w: 'Sunny Yellow' },
  { n: 'Snow Leopard Cub',e: '🐆', c: '#8FA3B5', w: 'Snowfield' },
  { n: 'Narwhal',         e: '🐋', c: '#4D86B8', w: 'Deep Arctic' },
  { n: 'Bumblebee',       e: '🐝', c: '#D8A317', w: 'Pollen Gold' },
  { n: 'Kitten',          e: '🐱', c: '#C98FA8', w: 'Warm Mauve' }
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

/* an abstract emblem for the hero days, drawn from scratch, no real marks */
function emblemSVG(i, color) {
  const shapes = [
    '<circle cx="24" cy="24" r="15" fill="none" stroke="CC" stroke-width="4"/><circle cx="24" cy="24" r="6" fill="CC"/>',
    '<path d="M24 8 L39 15 v12 c0 9 -7 14 -15 17 c-8 -3 -15 -8 -15 -17 V15 Z" fill="none" stroke="CC" stroke-width="4"/>',
    '<path d="M18 7 L33 7 L25 21 L35 21 L16 41 L21 25 L13 25 Z" fill="CC"/>',
    '<path d="M10 32 q14 -22 28 0" fill="none" stroke="CC" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="18" r="5" fill="CC"/>',
    '<rect x="10" y="10" width="28" height="28" rx="8" fill="none" stroke="CC" stroke-width="4"/><path d="M17 24 h14" stroke="CC" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M24 6 L42 24 L24 42 L6 24 Z" fill="none" stroke="CC" stroke-width="4"/><path d="M24 15 L33 24 L24 33 L15 24 Z" fill="CC"/>',
    '<path d="M8 24 h32 M24 8 v32" stroke="CC" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="24" r="9" fill="none" stroke="CC" stroke-width="4"/>'
  ];
  return '<svg viewBox="0 0 48 48" class="emblem" aria-hidden="true">' +
    shapes[i % shapes.length].replace(/CC/g, color) + '</svg>';
}

window.THEMES = { ANIMALS, HEROES, emblemSVG };
