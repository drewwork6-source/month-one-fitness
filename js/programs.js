/* programs.js — ten programmes, two tracks by five goals, plus the four week
   progression that turns one week into twenty eight days. */

const GOALS = [
  { id: 'tone',     name: 'Tone & Define',  blurb: 'Lift moderately heavy, keep the rest short, hold on to muscle while the waist comes down.' },
  { id: 'build',    name: 'Build Muscle',   blurb: 'More volume, more food, heavier over time. The straight ahead mass programme.' },
  { id: 'sixpack',  name: 'Crazy 6-Pack',   blurb: 'Hard lifting so you keep the muscle, direct ab work almost daily, and the walking that actually strips fat.' },
  { id: 'strength', name: 'Pure Strength',  blurb: 'Squat, bench, deadlift, press. Low reps, long rest, add weight every week.' },
  { id: 'athletic', name: 'Lean Athlete',   blurb: 'Power work, full body lifting and real conditioning. Built to move well, not just to look a certain way.' }
];

const r = (x, s, reps, rest, n) => ({ x, s, r: reps, rest, n });
const REST = (note) => ({ rest: true, name: 'Rest', note: note || 'Walk if you feel like it. Eat, sleep, let the work land.' });

const PROGRAMS = {
  female: {
    tone: { week: [
      { name: 'Lower, glute focus', tag: 'Lift', items: [
        r('hipthrust', 4, '8-10', '90 s'), r('rdl', 3, '8-10', '90 s'), r('bss', 3, '10 each leg', '75 s'),
        r('legcurl', 3, '12', '60 s'), r('calf', 3, '15', '45 s'), r('plank', 3, '40 s hold', '45 s')] },
      { name: 'Upper body', tag: 'Lift', items: [
        r('dbshoulder', 3, '8-10', '90 s'), r('latpulldown', 3, '10-12', '75 s'), r('inclinedb', 3, '10', '75 s'),
        r('cablerow', 3, '12', '60 s'), r('lateral', 3, '15', '45 s'), r('facepull', 3, '15', '45 s')] },
      REST('A twenty minute walk is perfect here.'),
      { name: 'Lower, quad focus', tag: 'Lift', items: [
        r('goblet', 4, '10', '90 s'), r('lunge', 3, '10 each leg', '75 s'), r('legext', 3, '12', '60 s'),
        r('hipthrust', 3, '12', '60 s'), r('calf', 3, '15', '45 s'), r('deadbug', 3, '8 each side', '45 s')] },
      { name: 'Full body and finisher', tag: 'Lift', items: [
        r('deadlift', 3, '6', '2 min'), r('pushup', 3, 'as many as you can', '75 s'), r('dbrow', 3, '10 each arm', '60 s'),
        r('kbswing', 4, '15', '60 s'), r('carry', 3, '40 s', '60 s'), r('inclinewalk', null, '15 min', null)] },
      { name: 'Conditioning and core', tag: 'Cardio', items: [
        r('inclinewalk', null, '30 min', null), r('hangingraise', 3, '10', '60 s'),
        r('russian', 3, '16 total', '45 s'), r('hollow', 3, '30 s hold', '45 s')] },
      REST()
    ] },
    build: { week: [
      { name: 'Lower A, glutes', tag: 'Lift', items: [
        r('hipthrust', 4, '8', '2 min'), r('squat', 4, '6-8', '2-3 min'), r('rdl', 3, '8', '90 s'),
        r('legcurl', 3, '12', '60 s'), r('calf', 4, '12', '45 s')] },
      { name: 'Upper A, pull', tag: 'Lift', items: [
        r('latpulldown', 4, '8-10', '90 s'), r('row', 4, '8', '90 s'), r('cablerow', 3, '10', '75 s'),
        r('facepull', 3, '15', '45 s'), r('curl', 3, '10', '60 s'), r('hammer', 3, '10', '60 s')] },
      REST(),
      { name: 'Lower B, quads', tag: 'Lift', items: [
        r('bss', 4, '8 each leg', '90 s'), r('legpress', 4, '10', '90 s'), r('legext', 3, '12', '60 s'),
        r('hipthrust', 3, '10', '75 s'), r('calf', 4, '15', '45 s')] },
      { name: 'Upper B, push', tag: 'Lift', items: [
        r('dbshoulder', 4, '8', '90 s'), r('inclinedb', 4, '8-10', '90 s'), r('pushup', 3, '10-15', '60 s'),
        r('lateral', 4, '12', '45 s'), r('pushdown', 3, '12', '45 s'), r('fly', 3, '12', '60 s')] },
      { name: 'Full body and core', tag: 'Lift', items: [
        r('deadlift', 3, '5', '2-3 min'), r('kbswing', 3, '15', '60 s'), r('carry', 3, '40 s', '60 s'),
        r('cablecrunch', 3, '12', '45 s'), r('hangingraise', 3, '10', '45 s')] },
      REST()
    ] },
    sixpack: { week: [
      { name: 'Lower and abs', tag: 'Lift', items: [
        r('squat', 4, '6-8', '2 min'), r('rdl', 3, '8', '90 s'), r('hangingraise', 4, '10', '45 s'),
        r('cablecrunch', 3, '12', '45 s'), r('inclinewalk', null, '20 min', null)] },
      { name: 'Upper and abs', tag: 'Lift', items: [
        r('latpulldown', 4, '10', '75 s'), r('dbshoulder', 3, '10', '75 s'), r('cablerow', 3, '12', '60 s'),
        r('pushup', 3, 'as many as you can', '60 s'), r('abwheel', 3, '8', '60 s'), r('plank', 3, '45 s hold', '45 s')] },
      { name: 'Intervals and abs', tag: 'Cardio', items: [
        r('intervals', 10, '30 s hard, 90 s easy', null), r('russian', 3, '20 total', '45 s'),
        r('hollow', 3, '30 s hold', '45 s'), r('deadbug', 3, '10 each side', '45 s')] },
      { name: 'Lower and abs', tag: 'Lift', items: [
        r('hipthrust', 4, '10', '90 s'), r('bss', 3, '10 each leg', '75 s'), r('legcurl', 3, '12', '60 s'),
        r('hangingraise', 4, '12', '45 s'), r('mountain', 3, '40 s', '45 s')] },
      { name: 'Upper and abs', tag: 'Lift', items: [
        r('inclinedb', 4, '10', '75 s'), r('row', 4, '8', '90 s'), r('lateral', 3, '15', '45 s'),
        r('curl', 3, '12', '45 s'), r('cablecrunch', 4, '12', '45 s'), r('plank', 3, '60 s hold', '45 s')] },
      { name: 'Long walk and abs', tag: 'Cardio', items: [
        r('inclinewalk', null, '40 min', null), r('abwheel', 3, '10', '60 s'), r('hollow', 3, '40 s hold', '45 s')] },
      REST('Full day off. The abs show up in the kitchen, not here.')
    ] },
    strength: { week: [
      { name: 'Squat day', tag: 'Lift', items: [
        r('squat', 5, '5', '3 min'), r('bss', 3, '8 each leg', '90 s'), r('legcurl', 3, '10', '60 s'),
        r('plank', 3, '45 s hold', '45 s')] },
      { name: 'Press day', tag: 'Lift', items: [
        r('bench', 5, '5', '3 min'), r('dbshoulder', 3, '8', '90 s'), r('cablerow', 4, '8', '90 s'),
        r('pushdown', 3, '12', '45 s')] },
      REST(),
      { name: 'Deadlift day', tag: 'Lift', items: [
        r('deadlift', 5, '3', '3 min'), r('hipthrust', 4, '8', '2 min'), r('backext', 3, '12', '60 s'),
        r('carry', 3, '40 s', '90 s')] },
      { name: 'Upper accessory', tag: 'Lift', items: [
        r('latpulldown', 4, '8', '90 s'), r('row', 4, '8', '90 s'), r('inclinedb', 3, '8', '90 s'),
        r('curl', 3, '10', '60 s'), r('facepull', 3, '15', '45 s')] },
      REST('Easy walk, thirty minutes, nothing that leaves you sore.'),
      REST()
    ] },
    athletic: { week: [
      { name: 'Full body power', tag: 'Lift', items: [
        r('kbswing', 5, '12', '75 s'), r('goblet', 4, '8', '90 s'), r('pushup', 4, '10-15', '60 s'),
        r('dbrow', 4, '10 each arm', '60 s'), r('plank', 3, '45 s hold', '45 s')] },
      { name: 'Conditioning', tag: 'Cardio', items: [
        r('intervals', 8, '30 s hard, 90 s easy', null), r('jumprope', 10, '30 s on, 30 s off', null),
        r('mountain', 3, '40 s', '45 s')] },
      { name: 'Lower body', tag: 'Lift', items: [
        r('rdl', 4, '8', '90 s'), r('bss', 3, '10 each leg', '75 s'), r('hipthrust', 3, '12', '75 s'),
        r('calf', 3, '15', '45 s'), r('hangingraise', 3, '12', '45 s')] },
      REST(),
      { name: 'Upper body', tag: 'Lift', items: [
        r('latpulldown', 4, '10', '75 s'), r('dbshoulder', 4, '8', '90 s'), r('cablerow', 3, '12', '60 s'),
        r('lateral', 3, '15', '45 s'), r('curl', 3, '12', '45 s')] },
      { name: 'Engine and core', tag: 'Cardio', items: [
        r('rower', null, '20 min steady', null), r('carry', 4, '40 s', '60 s'),
        r('russian', 3, '20 total', '45 s'), r('hollow', 3, '30 s hold', '45 s')] },
      REST()
    ] }
  },

  male: {
    tone: { week: [
      { name: 'Upper body', tag: 'Lift', items: [
        r('bench', 4, '8-10', '90 s'), r('row', 4, '8-10', '90 s'), r('dbshoulder', 3, '10', '75 s'),
        r('latpulldown', 3, '12', '60 s'), r('lateral', 3, '15', '45 s'), r('pushdown', 3, '12', '45 s')] },
      { name: 'Lower body', tag: 'Lift', items: [
        r('squat', 4, '8', '2 min'), r('rdl', 3, '10', '90 s'), r('lunge', 3, '10 each leg', '75 s'),
        r('legcurl', 3, '12', '60 s'), r('calf', 4, '15', '45 s')] },
      REST('A twenty minute walk is perfect here.'),
      { name: 'Upper body', tag: 'Lift', items: [
        r('inclinedb', 4, '10', '90 s'), r('cablerow', 4, '10', '75 s'), r('dip', 3, 'as many as you can', '75 s'),
        r('facepull', 3, '15', '45 s'), r('curl', 3, '12', '45 s'), r('hammer', 3, '12', '45 s')] },
      { name: 'Full body and finisher', tag: 'Lift', items: [
        r('deadlift', 3, '6', '2 min'), r('pushup', 3, 'as many as you can', '60 s'), r('kbswing', 4, '15', '60 s'),
        r('carry', 3, '40 s', '60 s'), r('inclinewalk', null, '15 min', null)] },
      { name: 'Conditioning and core', tag: 'Cardio', items: [
        r('inclinewalk', null, '30 min', null), r('hangingraise', 3, '12', '45 s'),
        r('plank', 3, '45 s hold', '45 s'), r('russian', 3, '20 total', '45 s')] },
      REST()
    ] },
    build: { week: [
      { name: 'Push', tag: 'Lift', items: [
        r('bench', 4, '6-8', '2-3 min'), r('dbshoulder', 4, '8', '90 s'), r('inclinedb', 3, '10', '90 s'),
        r('lateral', 4, '12', '45 s'), r('pushdown', 3, '12', '45 s'), r('fly', 3, '12', '60 s')] },
      { name: 'Pull', tag: 'Lift', items: [
        r('pullup', 4, 'as many as you can', '2 min'), r('row', 4, '8', '90 s'), r('latpulldown', 3, '10', '75 s'),
        r('cablerow', 3, '12', '60 s'), r('curl', 4, '10', '60 s'), r('hammer', 3, '12', '45 s')] },
      { name: 'Legs', tag: 'Lift', items: [
        r('squat', 4, '6-8', '2-3 min'), r('rdl', 4, '8', '90 s'), r('legpress', 3, '12', '90 s'),
        r('legcurl', 3, '12', '60 s'), r('calf', 4, '15', '45 s')] },
      REST(),
      { name: 'Upper', tag: 'Lift', items: [
        r('inclinedb', 4, '8', '90 s'), r('dbrow', 4, '10 each arm', '75 s'), r('ohp', 4, '6', '2 min'),
        r('facepull', 3, '15', '45 s'), r('dip', 3, '10', '75 s'), r('shrug', 3, '12', '45 s')] },
      { name: 'Lower and core', tag: 'Lift', items: [
        r('deadlift', 4, '5', '3 min'), r('bss', 3, '10 each leg', '90 s'), r('legext', 3, '15', '45 s'),
        r('hangingraise', 3, '12', '45 s'), r('cablecrunch', 3, '12', '45 s')] },
      REST()
    ] },
    sixpack: { week: [
      { name: 'Push and abs', tag: 'Lift', items: [
        r('bench', 4, '8', '2 min'), r('dbshoulder', 3, '10', '75 s'), r('pushdown', 3, '12', '45 s'),
        r('hangingraise', 4, '12', '45 s'), r('cablecrunch', 3, '15', '45 s'), r('inclinewalk', null, '20 min', null)] },
      { name: 'Pull and abs', tag: 'Lift', items: [
        r('pullup', 4, 'as many as you can', '2 min'), r('row', 4, '8', '90 s'), r('curl', 3, '12', '45 s'),
        r('abwheel', 4, '10', '60 s'), r('plank', 3, '60 s hold', '45 s')] },
      { name: 'Intervals and abs', tag: 'Cardio', items: [
        r('intervals', 10, '30 s hard, 90 s easy', null), r('jumprope', 8, '30 s on, 30 s off', null),
        r('mountain', 4, '40 s', '45 s'), r('russian', 3, '20 total', '45 s')] },
      { name: 'Legs and abs', tag: 'Lift', items: [
        r('squat', 4, '8', '2 min'), r('rdl', 3, '10', '90 s'), r('legcurl', 3, '12', '60 s'),
        r('hangingraise', 4, '15', '45 s'), r('hollow', 3, '40 s hold', '45 s')] },
      { name: 'Upper and abs', tag: 'Lift', items: [
        r('inclinedb', 4, '10', '90 s'), r('cablerow', 4, '10', '75 s'), r('lateral', 3, '15', '45 s'),
        r('dip', 3, 'as many as you can', '75 s'), r('cablecrunch', 4, '15', '45 s')] },
      { name: 'Long walk and abs', tag: 'Cardio', items: [
        r('inclinewalk', null, '40 min', null), r('abwheel', 3, '12', '60 s'), r('plank', 3, '60 s hold', '45 s')] },
      REST('Full day off. Abs are built here and revealed in the kitchen.')
    ] },
    strength: { week: [
      { name: 'Squat day', tag: 'Lift', items: [
        r('squat', 5, '5', '3 min'), r('frontsquat', 3, '5', '2-3 min'), r('legcurl', 3, '10', '60 s'),
        r('plank', 3, '45 s hold', '45 s')] },
      { name: 'Bench day', tag: 'Lift', items: [
        r('bench', 5, '5', '3 min'), r('ohp', 4, '6', '2-3 min'), r('row', 4, '6', '2 min'),
        r('pushdown', 3, '12', '45 s')] },
      REST(),
      { name: 'Deadlift day', tag: 'Lift', items: [
        r('deadlift', 5, '3', '3-4 min'), r('rdl', 3, '6', '2 min'), r('backext', 3, '12', '60 s'),
        r('carry', 3, '40 s', '90 s')] },
      { name: 'Upper accessory', tag: 'Lift', items: [
        r('pullup', 4, 'as many as you can', '2 min'), r('inclinedb', 4, '8', '90 s'), r('dbrow', 4, '8 each arm', '75 s'),
        r('curl', 3, '10', '60 s'), r('facepull', 3, '15', '45 s')] },
      REST('Easy walk, thirty minutes. Nothing that leaves you sore for Monday.'),
      REST()
    ] },
    athletic: { week: [
      { name: 'Full body power', tag: 'Lift', items: [
        r('kbswing', 5, '12', '75 s'), r('frontsquat', 4, '6', '2 min'), r('pushup', 4, '15', '60 s'),
        r('pullup', 4, 'as many as you can', '90 s'), r('plank', 3, '45 s hold', '45 s')] },
      { name: 'Conditioning', tag: 'Cardio', items: [
        r('intervals', 8, '30 s hard, 90 s easy', null), r('jumprope', 10, '30 s on, 30 s off', null),
        r('mountain', 3, '40 s', '45 s')] },
      { name: 'Lower body', tag: 'Lift', items: [
        r('deadlift', 4, '5', '3 min'), r('bss', 3, '10 each leg', '90 s'), r('legcurl', 3, '12', '60 s'),
        r('calf', 3, '15', '45 s'), r('hangingraise', 3, '12', '45 s')] },
      REST(),
      { name: 'Upper body', tag: 'Lift', items: [
        r('ohp', 4, '6', '2 min'), r('row', 4, '8', '90 s'), r('dip', 3, 'as many as you can', '90 s'),
        r('latpulldown', 3, '12', '60 s'), r('curl', 3, '12', '45 s')] },
      { name: 'Engine and core', tag: 'Cardio', items: [
        r('rower', null, '20 min steady', null), r('carry', 4, '40 s', '60 s'),
        r('russian', 3, '20 total', '45 s'), r('hollow', 3, '30 s hold', '45 s')] },
      REST()
    ] }
  }
};

/* swaps for people training at home with a pair of dumbbells */
const HOME_SWAP = {
  bench: 'pushup', legpress: 'goblet', latpulldown: 'pullup', cablerow: 'dbrow',
  cablecrunch: 'russian', pushdown: 'dip', squat: 'goblet', frontsquat: 'goblet',
  hipthrust: 'hipthrust', intervals: 'jumprope', rower: 'jumprope', ohp: 'dbshoulder'
};

/* four week progression */
const WEEK_NOTES = {
  tone:     ['Week one sets the baseline. Write the weights down, they matter later.',
             'Same lifts, one more rep per set. Nudge the weight up where last week felt easy.',
             'Push week. First two lifts of each day get an extra set.',
             'Peak week. Same weights, rest cut by fifteen seconds. It will feel different.'],
  build:    ['Baseline week. Leave two reps in the tank on every set.',
             'Add one rep per set, or two and a half to five pounds on the main lifts.',
             'Hardest week. Extra set on the first two lifts, one rep from failure on the last set.',
             'Deload. Same lifts, drop about ten percent off the bar and one set. This is where the muscle is built.'],
  sixpack:  ['Baseline week. Lock in the walking, that is the part people skip.',
             'One more rep per set on the lifts, five more minutes on every walk.',
             'Push week. Extra set on the first two lifts, abs go to the edge.',
             'Peak week. Rest cut by fifteen seconds and the walks stay long.'],
  strength: ['Start conservative. Pick a weight you could do two more reps with.',
             'Add five pounds upper body, ten pounds lower body. No more.',
             'Heaviest week. Last set of the main lift is a genuine grind.',
             'Deload. Sixty percent of your week three weight, half the sets. You will feel strong again by Friday.'],
  athletic: ['Baseline. Move fast on the power work, never grind it.',
             'One more rep per set, one more round of intervals.',
             'Push week. Extra set on the first two lifts of each session.',
             'Peak week. Short rest, fast tempo, finish the month sharp.']
};

function bumpReps(reps, add) {
  if (!reps) return reps;
  const range = reps.match(/^(\d+)-(\d+)(.*)$/);
  if (range) return (+range[1] + add) + '-' + (+range[2] + add) + range[3];
  const flat = reps.match(/^(\d+)(\s*(?:each|total).*)?$/);
  if (flat) return (+flat[1] + add) + (flat[2] || '');
  return reps;
}
function shortenRest(rest) {
  if (!rest) return rest;
  const s = rest.match(/^(\d+) s$/);
  if (s) return Math.max(30, +s[1] - 15) + ' s';
  return rest;
}

/* build the whole 28 days for one choice */
function buildPlan(sex, goal, equipment) {
  const base = PROGRAMS[sex][goal];
  const days = [];
  for (let w = 0; w < 4; w++) {
    for (let d = 0; d < 7; d++) {
      const src = base.week[d];
      if (src.rest) { days.push({ rest: true, name: src.name, note: src.note, week: w + 1 }); continue; }
      const deload = w === 3 && (goal === 'build' || goal === 'strength');
      const peak = w === 3 && !deload;
      const items = src.items.map((it, i) => {
        let id = it.x;
        if (equipment === 'home' && HOME_SWAP[id] && EXERCISES[HOME_SWAP[id]]) id = HOME_SWAP[id];
        let sets = it.s, reps = it.r, rest = it.rest;
        if (w === 1) reps = bumpReps(reps, 1);
        if (w === 2) { reps = bumpReps(reps, 1); if (i < 2 && sets) sets = sets + 1; }
        if (deload && sets) { sets = Math.max(2, sets - 1); }
        if (peak) { reps = bumpReps(reps, 1); rest = shortenRest(rest); }
        return { id, sets, reps, rest, note: it.n, swapped: id !== it.x };
      });
      days.push({ rest: false, name: src.name, tag: src.tag, items, week: w + 1 });
    }
  }
  return { days, notes: WEEK_NOTES[goal] };
}

window.PLAN = { GOALS, PROGRAMS, buildPlan, WEEK_NOTES };
