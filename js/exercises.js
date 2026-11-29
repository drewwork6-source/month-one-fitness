/* exercises.js — the movement library.
   A pose says where the hips, hands and feet are. The renderer solves the
   joints, so the bar path and the foot placement are accurate, not guessed.
   Floor is y=172. The figure faces right unless the pose says view: 'front'. */
const Z = window.SPFigure.pz;

const EXERCISES = {
  /* ---------------- LEGS ---------------- */
  squat: {
    name: 'Back Squat', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3200,
    muscles: 'Quads, glutes, adductors, trunk',
    cues: ['Bar on the shelf of your traps, never on the neck', 'Break at the hips and the knees together',
           'Knees track out over the toes, heels stay down', 'Hips and chest rise at the same speed'],
    alt: 'Goblet squat with one heavy dumbbell',
    a: Z({ hip: [100, 112], torso: 5, head: 2, handL: [96, 72], handR: [93, 74], armBend: -1, ankleL: [100, 170] }),
    b: Z({ hip: [86, 140], torso: 34, head: 16, handL: [100, 104], handR: [97, 106], armBend: -1, ankleL: [100, 170] })
  },
  goblet: {
    name: 'Goblet Squat', group: 'legs', prop: 'dumbbell1', scene: 'floor', tempo: 3000,
    muscles: 'Quads, glutes, upper back',
    cues: ['Dumbbell held vertical against the chest', 'Elbows travel inside the knees at the bottom',
           'Pause one count in the hole', 'The weight up front keeps you upright'],
    alt: 'A backpack loaded with books held to the chest',
    a: Z({ hip: [100, 112], torso: 5, handL: [112, 92], handR: [109, 93], armBend: -1, ankleL: [100, 170] }),
    b: Z({ hip: [88, 142], torso: 26, head: 12, handL: [114, 106], handR: [111, 107], armBend: -1, ankleL: [100, 170] })
  },
  frontsquat: {
    name: 'Front Squat', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3200,
    muscles: 'Quads, trunk, upper back',
    cues: ['Bar on the front delts, fingers only under it', 'Elbows high for the whole rep',
           'Stay vertical, this lift punishes any lean', 'Big breath held at the top of every rep'],
    alt: 'Goblet squat',
    a: Z({ hip: [100, 112], torso: 3, handL: [110, 74], handR: [107, 75], armBend: -1, ankleL: [100, 170] }),
    b: Z({ hip: [90, 142], torso: 15, head: 6, handL: [109, 105], handR: [106, 106], armBend: -1, ankleL: [100, 170] })
  },
  rdl: {
    name: 'Romanian Deadlift', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3400,
    muscles: 'Hamstrings, glutes, erectors',
    cues: ['Soft knees, then push the hips straight back', 'Bar stays shaved against the legs',
           'Stop where the hamstrings run out of slack', 'Finish by squeezing the glutes, not by leaning back'],
    alt: 'Dumbbell RDL, identical hinge',
    a: Z({ hip: [100, 112], torso: 4, handL: [103, 121], handR: [100, 122], ankleL: [100, 170] }),
    b: Z({ hip: [106, 112], torso: 74, head: 48, handL: [139, 146], handR: [136, 147], ankleL: [98, 170] })
  },
  deadlift: {
    name: 'Deadlift', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3400,
    muscles: 'The whole posterior chain, grip, trunk',
    cues: ['Bar over mid foot before you touch it', 'Pull the slack out, then push the floor away',
           'Shoulders just in front of the bar at the start', 'Reset the setup on every single rep'],
    alt: 'Dumbbell deadlift from a pair of blocks',
    a: Z({ hip: [92, 132], torso: 55, head: 34, handL: [120, 156], handR: [117, 157], ankleL: [103, 170] }),
    b: Z({ hip: [100, 112], torso: 4, handL: [103, 121], handR: [100, 122], ankleL: [103, 170] })
  },
  hipthrust: {
    name: 'Barbell Hip Thrust', group: 'legs', prop: 'barbell', scene: 'benchLow', tempo: 2800,
    muscles: 'Glutes, hamstrings',
    cues: ['Shoulder blades on the bench edge, chin tucked', 'Shins vertical at the top',
           'Squeeze hard for a full second up there', 'Ribs down, do not finish with the lower back'],
    alt: 'Single leg glute bridge with your back on the couch',
    a: Z({ hip: [124, 150], torso: 52, head: 74, handL: [124, 144], handR: [121, 145], armBend: -1,
           ankleL: [92, 170], ankleR: [88, 170], legBend: 1, toeL: 268, toeR: 268 }),
    b: Z({ hip: [118, 131], torso: 86, head: 102, handL: [118, 125], handR: [115, 126], armBend: -1,
           ankleL: [92, 170], ankleR: [88, 170], legBend: 1, toeL: 268, toeR: 268 })
  },
  lunge: {
    name: 'Walking Lunge', group: 'legs', prop: 'dumbbell', scene: 'floor', tempo: 3000,
    muscles: 'Quads, glutes, balance',
    cues: ['Long step, then drop straight down', 'Back knee hovers just off the floor',
           'Front shin close to vertical', 'Drive through the whole front foot to stand'],
    alt: 'Bodyweight reverse lunge',
    a: Z({ hip: [100, 112], torso: 4, handL: [103, 121], handR: [100, 122], ankleL: [100, 170], ankleR: [96, 170] }),
    b: Z({ hip: [98, 138], torso: 8, handL: [101, 147], handR: [98, 148],
           ankleL: [120, 170], ankleR: [74, 164], toeL: 92, toeR: 128 })
  },
  bss: {
    name: 'Bulgarian Split Squat', group: 'legs', prop: 'dumbbell', scene: 'benchBack', tempo: 3200,
    muscles: 'Quads, glutes, single leg stability',
    cues: ['Rear foot on the bench, laces down', 'Front foot far enough forward that the knee feels fine',
           'Small forward lean puts more of it in the glute', 'Slow on the way down, this one is not a race'],
    alt: 'Rear foot on a chair, one dumbbell in each hand',
    a: Z({ hip: [126, 114], torso: 10, handL: [129, 122], handR: [126, 123],
           ankleL: [132, 170], ankleR: [72, 132], toeL: 92, toeR: 206 }),
    b: Z({ hip: [124, 140], torso: 17, head: 8, handL: [127, 148], handR: [124, 149],
           ankleL: [132, 170], ankleR: [72, 132], toeL: 92, toeR: 206 })
  },
  stepup: {
    name: 'Dumbbell Step Up', group: 'legs', prop: 'dumbbell', scene: 'benchLow', tempo: 2800,
    muscles: 'Quads, glutes, single leg drive',
    cues: ['Knee height box or bench', 'Put all the weight through the top foot',
           'No push off the bottom foot', 'Lower under control, do not drop off it'],
    alt: 'Your stairs will do the job',
    a: Z({ hip: [76, 110], torso: 20, head: 10, handL: [82, 118], handR: [79, 119],
           ankleL: [114, 136], ankleR: [66, 170] }),
    b: Z({ hip: [120, 86], torso: 5, handL: [123, 94], handR: [120, 95],
           ankleL: [124, 136], ankleR: [106, 128], toeR: 120 })
  },
  legpress: {
    name: 'Leg Press', group: 'legs', prop: null, scene: 'legSled', tempo: 2800,
    muscles: 'Quads, glutes',
    cues: ['Feet mid platform, about shoulder width', 'Lower until the hips want to curl, then stop',
           'Never slam the knees into lockout', 'Press through the whole foot'],
    alt: 'Heavy goblet squat',
    a: Z({ hip: [62, 132], torso: 288, head: 292, handL: [46, 144], handR: [43, 145], armBend: -1,
           ankleL: [102, 114], ankleR: [98, 118], legBend: 1, toeL: 20, toeR: 20 }),
    b: Z({ hip: [62, 132], torso: 288, head: 292, handL: [46, 144], handR: [43, 145], armBend: -1,
           ankleL: [116, 104], ankleR: [112, 108], legBend: 1, toeL: 20, toeR: 20 })
  },
  legcurl: {
    name: 'Lying Leg Curl', group: 'legs', prop: null, scene: 'bench', tempo: 2600,
    muscles: 'Hamstrings',
    cues: ['Hips stay glued to the pad', 'Curl the whole way and squeeze at the top',
           'Three slow seconds on the way down', 'Point the toes to put more of it in the hamstring'],
    alt: 'Nordic curl, or a slider leg curl on a smooth floor',
    a: Z({ hip: [96, 120], torso: 268, head: 266, handL: [62, 134], handR: [59, 135], armBend: -1,
           ankleL: [152, 122], ankleR: [148, 126], legBend: 1, toeL: 110, toeR: 110 }),
    b: Z({ hip: [96, 120], torso: 268, head: 266, handL: [62, 134], handR: [59, 135], armBend: -1,
           ankleL: [124, 94], ankleR: [120, 98], legBend: 1, toeL: 40, toeR: 40 })
  },
  legext: {
    name: 'Leg Extension', group: 'legs', prop: null, scene: 'seatBack', tempo: 2600,
    muscles: 'Quads',
    cues: ['Sit tall and hold the handles', 'Straighten all the way, pause one count',
           'Lower slower than you lifted', 'Light enough that the knees stay quiet'],
    alt: 'Sissy squat holding a doorframe',
    a: Z({ hip: [78, 128], torso: 4, handL: [70, 138], handR: [67, 139], armBend: -1,
           ankleL: [86, 168], ankleR: [82, 168], toeL: 60, toeR: 60 }),
    b: Z({ hip: [78, 128], torso: 4, handL: [70, 138], handR: [67, 139], armBend: -1,
           ankleL: [134, 132], ankleR: [130, 135], toeL: 70, toeR: 70 })
  },
  calf: {
    name: 'Standing Calf Raise', group: 'legs', prop: 'dumbbell', scene: 'floor', tempo: 2200,
    muscles: 'Calves',
    cues: ['Stand on an edge if you have one', 'Full stretch at the bottom, no bouncing',
           'Rise all the way up onto the big toe', 'Hold the top for a count'],
    alt: 'Single leg calf raise off a stair',
    a: Z({ hip: [100, 112], torso: 3, handL: [103, 121], handR: [100, 122], ankleL: [100, 170] }),
    b: Z({ hip: [100, 102], torso: 3, handL: [103, 111], handR: [100, 112], ankleL: [100, 160], toeL: 124, toeR: 124 })
  },
  kbswing: {
    name: 'Kettlebell Swing', group: 'legs', prop: 'kettlebell', scene: 'floor', tempo: 1700,
    muscles: 'Glutes, hamstrings, conditioning',
    cues: ['This is a hinge, not a squat', 'Snap the hips, the arms are only rope',
           'Bell floats to chest height and no higher', 'Sharp breath out at the top'],
    alt: 'Dumbbell swing, hold one bell by the head',
    a: Z({ hip: [106, 116], torso: 66, head: 42, handL: [126, 144], handR: [123, 145], ankleL: [100, 170] }),
    b: Z({ hip: [100, 110], torso: 0, handL: [142, 80], handR: [139, 81], ankleL: [100, 170] })
  },
  backext: {
    name: 'Back Extension', group: 'legs', prop: null, scene: 'hyper', tempo: 3000,
    muscles: 'Erectors, glutes, hamstrings',
    cues: ['Round down slowly, one segment at a time', 'Come up to a straight line and stop there',
           'No hyperextending at the top', 'Hands on the chest first, weight later'],
    alt: 'Floor supermans, three seconds a rep',
    a: Z({ hip: [112, 124], torso: 212, head: 206, handL: [100, 152], handR: [97, 153], armBend: 1,
           ankleL: [150, 156], ankleR: [146, 158], legBend: -1, toeL: 110, toeR: 110 }),
    b: Z({ hip: [112, 124], torso: 283, head: 277, handL: [88, 122], handR: [85, 123], armBend: 1,
           ankleL: [150, 156], ankleR: [146, 158], legBend: -1, toeL: 110, toeR: 110 })
  },

  /* ---------------- PUSH ---------------- */
  bench: {
    name: 'Barbell Bench Press', group: 'push', prop: 'barbell', scene: 'bench', tempo: 3000,
    muscles: 'Chest, front delts, triceps',
    cues: ['Shoulder blades pinched and pulled down', 'Touch the lower chest, not the throat',
           'Feet pressed hard into the floor', 'Bar travels in a shallow arc, not straight down'],
    alt: 'Floor press, or push ups with a loaded backpack',
    a: Z({ hip: [96, 118], torso: 92, head: 92, handL: [132, 74], handR: [129, 75], armBend: -1,
           ankleL: [70, 168], ankleR: [66, 168], legBend: 1, toeL: 150, toeR: 150 }),
    b: Z({ hip: [96, 118], torso: 92, head: 92, handL: [124, 104], handR: [121, 105], armBend: -1,
           ankleL: [70, 168], ankleR: [66, 168], legBend: 1, toeL: 150, toeR: 150 })
  },
  dbpress: {
    name: 'Flat Dumbbell Press', group: 'push', prop: 'dumbbell', scene: 'bench', tempo: 3000,
    muscles: 'Chest, front delts, triceps',
    cues: ['Wrists stacked straight over the elbows', 'Lower until the chest stretches',
           'Do not clang them together at the top', 'Three second negative, every rep'],
    alt: 'Floor press with any two weights',
    a: Z({ hip: [96, 118], torso: 92, head: 92, handL: [133, 72], handR: [129, 76], armBend: -1,
           ankleL: [70, 168], ankleR: [66, 168], legBend: 1, toeL: 150, toeR: 150 }),
    b: Z({ hip: [96, 118], torso: 92, head: 92, handL: [126, 102], handR: [120, 106], armBend: -1,
           ankleL: [70, 168], ankleR: [66, 168], legBend: 1, toeL: 150, toeR: 150 })
  },
  inclinedb: {
    name: 'Incline Dumbbell Press', group: 'push', prop: 'dumbbell', scene: 'inclineBench', tempo: 3000,
    muscles: 'Upper chest, front delts',
    cues: ['Bench at thirty degrees, no steeper', 'Dumbbells over the collarbones, not over the face',
           'Stretch at the bottom, never crash into it', 'Press slightly together at the top'],
    alt: 'Incline push ups with your hands on the couch',
    a: Z({ hip: [86, 138], torso: 62, head: 50, handL: [128, 80], handR: [124, 84], armBend: -1,
           ankleL: [58, 170], ankleR: [54, 170] }),
    b: Z({ hip: [86, 138], torso: 62, head: 50, handL: [104, 110], handR: [98, 114], armBend: -1,
           ankleL: [58, 170], ankleR: [54, 170] })
  },
  pushup: {
    name: 'Push Up', group: 'push', prop: null, scene: 'floor', tempo: 2600,
    muscles: 'Chest, triceps, trunk',
    cues: ['Hands just outside the shoulders', 'Squeeze the glutes so the hips cannot sag',
           'Elbows at about forty five degrees, not flared', 'Chest to the floor, full lockout at the top'],
    alt: 'Hands up on a counter makes it easier straight away',
    a: Z({ hip: [104, 132], torso: 78, head: 66, handL: [140, 168], handR: [136, 168], armBend: -1,
           ankleL: [50, 158], ankleR: [46, 160], legBend: 1, toeL: 138, toeR: 138 }),
    b: Z({ hip: [104, 148], torso: 80, head: 68, handL: [140, 168], handR: [136, 168], armBend: -1,
           ankleL: [50, 164], ankleR: [46, 166], legBend: 1, toeL: 138, toeR: 138 })
  },
  ohp: {
    name: 'Overhead Press', group: 'push', prop: 'barbell', scene: 'floor', tempo: 3000,
    muscles: 'Shoulders, triceps, trunk',
    cues: ['Squeeze the glutes, do not lean back under it', 'Bar starts resting on the front delts',
           'Move the head back, then push through the window', 'Finish with the biceps by the ears'],
    alt: 'Standing dumbbell press',
    a: Z({ hip: [100, 112], torso: 0, handL: [111, 73], handR: [108, 74], armBend: -1, ankleL: [100, 170] }),
    b: Z({ hip: [100, 112], torso: 0, handL: [102, 36], handR: [99, 37], armBend: -1, ankleL: [100, 170] })
  },
  dbshoulder: {
    name: 'Dumbbell Shoulder Press', group: 'push', prop: 'dumbbell', scene: 'floor', tempo: 3000,
    muscles: 'Shoulders, triceps',
    cues: ['Ribs down, glutes tight, do not lean back', 'Start at ear height with the elbows slightly forward',
           'Press up and very slightly in', 'Stop just short of lockout to keep the tension'],
    alt: 'Standing press with two water jugs',
    a: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [76, 78], handR: [124, 78], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [88, 38], handR: [112, 38], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },
  lateral: {
    name: 'Lateral Raise', group: 'push', prop: 'dumbbell', scene: 'floor', tempo: 2600,
    muscles: 'Side delts',
    cues: ['Light weight, this is never a power movement', 'Lead with the elbows, pinkies a touch high',
           'Stop level with the shoulder', 'All the way down, slowly, every rep'],
    alt: 'Two small weights, or two full water bottles',
    a: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [84, 120], handR: [116, 120],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [58, 78], handR: [142, 78],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },
  dip: {
    name: 'Dip', group: 'push', prop: null, scene: 'dipBars', tempo: 2800,
    muscles: 'Lower chest, triceps, front delts',
    cues: ['Lean forward for chest, stay upright for triceps', 'Lower until the upper arm is parallel',
           'Shoulders stay down, away from the ears', 'Add weight once twelve is easy'],
    alt: 'Bench dips with your feet on the floor',
    a: Z({ hip: [120, 86], torso: 9, handL: [126, 95], handR: [118, 96], armBend: 1,
           ankleL: [96, 132], ankleR: [92, 134], legBend: 1, toeL: 206, toeR: 206 }),
    b: Z({ hip: [120, 108], torso: 17, head: 8, handL: [126, 95], handR: [118, 96], armBend: 1,
           ankleL: [96, 154], ankleR: [92, 156], legBend: 1, toeL: 206, toeR: 206 })
  },
  pushdown: {
    name: 'Triceps Pushdown', group: 'push', prop: 'cableHigh', scene: 'towerHigh', tempo: 2400,
    muscles: 'Triceps',
    cues: ['Elbows pinned to the ribs', 'Only the forearm moves, nothing else',
           'Full lockout, squeeze one count', 'Let it come back to ninety degrees, no further'],
    alt: 'Overhead triceps extension with one dumbbell',
    a: Z({ hip: [100, 112], torso: 6, handL: [118, 102], handR: [115, 103], armBend: 1, ankleL: [100, 170] }),
    b: Z({ hip: [100, 112], torso: 6, handL: [111, 120], handR: [108, 121], armBend: 1, ankleL: [100, 170] })
  },
  fly: {
    name: 'Cable Fly', group: 'push', prop: 'cablePair', scene: 'towerPair', tempo: 3000,
    muscles: 'Chest, loaded through the stretch',
    cues: ['Soft bend in the elbow, then lock it there', 'Open wide until the chest stretches',
           'Hug a barrel on the way in', 'Light weight, long range, slow'],
    alt: 'Floor fly with dumbbells, the floor stops you safely',
    a: Z({ view: 'front', hip: [100, 114], torso: 2, handL: [56, 96], handR: [144, 96],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 114], torso: 2, handL: [94, 104], handR: [106, 104],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },

  /* ---------------- PULL ---------------- */
  pullup: {
    name: 'Pull Up', group: 'pull', prop: null, scene: 'bar', tempo: 3000,
    muscles: 'Lats, mid back, biceps',
    cues: ['Start from a dead hang on every rep', 'Pull the elbows down towards the ribs',
           'Chin clears the bar, chest comes to it', 'Band assist or slow negatives until you own one'],
    alt: 'Band assisted pull up, or an inverted row under a table',
    a: Z({ hip: [100, 104], torso: 2, handL: [104, 24], handR: [100, 24], armBend: 1,
           ankleL: [94, 158], ankleR: [90, 160], legBend: 1, toeL: 140, toeR: 140 }),
    b: Z({ hip: [100, 80], torso: 2, handL: [104, 24], handR: [100, 24], armBend: 1,
           ankleL: [92, 134], ankleR: [88, 136], legBend: 1, toeL: 140, toeR: 140 })
  },
  latpulldown: {
    name: 'Lat Pulldown', group: 'pull', prop: 'cableOver', scene: 'towerOver', tempo: 2800,
    muscles: 'Lats, mid back, biceps',
    cues: ['Chest up, a small lean back, then hold that angle', 'Pull the bar to the collarbone',
           'Think about driving the elbows into your back pockets', 'Control it all the way back up'],
    alt: 'Band pulldown anchored over a door',
    a: Z({ hip: [100, 124], torso: 352, head: 358, handL: [98, 50], handR: [95, 51], armBend: 1,
           ankleL: [112, 168], ankleR: [108, 168], toeL: 70, toeR: 70 }),
    b: Z({ hip: [100, 124], torso: 344, head: 352, handL: [104, 94], handR: [101, 95], armBend: 1,
           ankleL: [112, 168], ankleR: [108, 168], toeL: 70, toeR: 70 })
  },
  row: {
    name: 'Barbell Row', group: 'pull', prop: 'barbell', scene: 'floor', tempo: 2800,
    muscles: 'Mid back, lats, rear delts',
    cues: ['Hinge to about forty five degrees and stay there', 'Pull the bar to the belly button',
           'Squeeze the shoulder blades together at the top', 'No heaving it up with the lower back'],
    alt: 'Two dumbbell bent over row',
    a: Z({ hip: [104, 114], torso: 64, head: 40, handL: [137, 143], handR: [134, 144], ankleL: [100, 170] }),
    b: Z({ hip: [104, 114], torso: 64, head: 40, handL: [128, 116], handR: [125, 117], ankleL: [100, 170] })
  },
  dbrow: {
    name: 'One Arm Dumbbell Row', group: 'pull', prop: 'dumbbell1', scene: 'benchLow', tempo: 2800,
    muscles: 'Lats, mid back',
    cues: ['Free hand braced on the bench, back flat', 'Pull the dumbbell to the hip, not to the shoulder',
           'Let it stretch all the way down each rep', 'Keep the hips square, do not twist to finish'],
    alt: 'Single arm row with a backpack, hand on a chair',
    a: Z({ hip: [76, 124], torso: 84, head: 62, handL: [112, 164], handR: [128, 134], armBend: -1,
           ankleL: [72, 170], ankleR: [66, 170] }),
    b: Z({ hip: [76, 124], torso: 84, head: 62, handL: [100, 136], handR: [128, 134], armBend: -1,
           ankleL: [72, 170], ankleR: [66, 170] })
  },
  cablerow: {
    name: 'Seated Cable Row', group: 'pull', prop: 'cableLow', scene: 'towerLow', tempo: 2800,
    muscles: 'Mid back, lats, rear delts',
    cues: ['Sit tall, never round forward to reach it', 'Pull to the bottom of the ribs',
           'Pause with the blades squeezed together', 'Let the arms straighten fully each rep'],
    alt: 'Band row anchored around a table leg',
    a: Z({ hip: [86, 138], torso: 22, head: 12, handL: [130, 124], handR: [127, 125], armBend: 1,
           ankleL: [142, 140], ankleR: [138, 143], legBend: -1, toeL: 40, toeR: 40 }),
    b: Z({ hip: [86, 138], torso: 352, head: 356, handL: [104, 112], handR: [101, 113], armBend: 1,
           ankleL: [142, 140], ankleR: [138, 143], legBend: -1, toeL: 40, toeR: 40 })
  },
  facepull: {
    name: 'Face Pull', group: 'pull', prop: 'cableHigh', scene: 'towerHigh', tempo: 2600,
    muscles: 'Rear delts, rotator cuff, upper back',
    cues: ['Rope set at eye level', 'Pull towards the forehead and split the hands apart',
           'Thumbs finish behind the ears', 'Light weight, high reps, every week of your life'],
    alt: 'Band pull apart held at face height',
    a: Z({ hip: [100, 112], torso: 4, handL: [142, 70], handR: [139, 72], armBend: -1, ankleL: [100, 170] }),
    b: Z({ hip: [100, 112], torso: 4, handL: [110, 62], handR: [107, 64], armBend: -1, ankleL: [100, 170] })
  },
  curl: {
    name: 'Dumbbell Curl', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2600,
    muscles: 'Biceps',
    cues: ['Elbows stay at your sides the whole rep', 'No swinging the hips to start it',
           'Turn the pinky up at the top', 'Lower for three full seconds'],
    alt: 'Any two weights, or a band stood on',
    a: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [84, 122], handR: [116, 122], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [88, 84], handR: [112, 84], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },
  hammer: {
    name: 'Hammer Curl', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2600,
    muscles: 'Biceps, brachialis, forearms',
    cues: ['Palms face each other the whole way', 'Elbows locked in at the sides',
           'Small pause at the top', 'This is the one that thickens the arm'],
    alt: 'Hammer curl with two full water jugs',
    a: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [86, 122], handR: [114, 122], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 112], torso: 0, handL: [90, 80], handR: [110, 80], armBend: -1,
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },
  shrug: {
    name: 'Dumbbell Shrug', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2200,
    muscles: 'Traps',
    cues: ['Straight up, never roll the shoulders', 'Hold the top hard for two counts',
           'The arms are hooks, they do not bend', 'Heavy is fine, sloppy is not'],
    alt: 'Shrug holding two heavy bags',
    a: Z({ view: 'front', hip: [100, 114], torso: 0, handL: [82, 124], handR: [118, 124],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 }),
    b: Z({ view: 'front', hip: [100, 110], torso: 0, handL: [82, 118], handR: [118, 118],
           ankleL: [90, 170], ankleR: [110, 170], toeL: 115, toeR: 65 })
  },

  /* ---------------- CORE ---------------- */
  plank: {
    name: 'Forearm Plank', group: 'core', prop: null, scene: 'floor', tempo: 3600,
    muscles: 'The whole trunk',
    cues: ['Elbows directly under the shoulders', 'Tuck the tailbone and squeeze the glutes',
           'Pull the elbows towards the toes without moving', 'If it feels easy you are not bracing'],
    alt: 'Knees down, same brace, same squeeze',
    a: Z({ hip: [104, 138], torso: 76, head: 64, handL: [152, 168], handR: [148, 168], armBend: -1,
           ankleL: [46, 164], ankleR: [42, 166], legBend: 1, toeL: 138, toeR: 138 }),
    b: Z({ hip: [104, 133], torso: 78, head: 66, handL: [152, 168], handR: [148, 168], armBend: -1,
           ankleL: [46, 164], ankleR: [42, 166], legBend: 1, toeL: 138, toeR: 138 })
  },
  hangingraise: {
    name: 'Hanging Leg Raise', group: 'core', prop: null, scene: 'bar', tempo: 3200,
    muscles: 'Lower abs, hip flexors, grip',
    cues: ['Dead hang, kill the swing before you start', 'Curl the pelvis up, do not only lift the legs',
           'Lower all the way with control', 'Bend the knees if straight legs are too much'],
    alt: 'Lying leg raise on the floor',
    a: Z({ hip: [100, 104], torso: 2, handL: [104, 24], handR: [100, 24], armBend: 1,
           ankleL: [98, 160], ankleR: [94, 162], legBend: 1, toeL: 150, toeR: 150 }),
    b: Z({ hip: [100, 106], torso: 356, handL: [104, 24], handR: [100, 24], armBend: 1,
           ankleL: [142, 104], ankleR: [138, 108], legBend: -1, toeL: 60, toeR: 60 })
  },
  cablecrunch: {
    name: 'Cable Crunch', group: 'core', prop: 'cableOver', scene: 'towerOver', tempo: 2800,
    muscles: 'Rectus abdominis',
    cues: ['Kneel with the rope beside your head', 'Curl the ribs down towards the hips',
           'Hips stay still, the spine does the work', 'Squeeze hard at the bottom, do not just fall'],
    alt: 'Weighted crunch holding a plate on the chest',
    a: Z({ hip: [100, 140], torso: 8, head: 4, handL: [112, 86], handR: [109, 88], armBend: 1,
           ankleL: [74, 160], ankleR: [70, 162], legBend: -1, toeL: 250, toeR: 250 }),
    b: Z({ hip: [100, 140], torso: 42, head: 60, handL: [126, 98], handR: [123, 100], armBend: 1,
           ankleL: [74, 160], ankleR: [70, 162], legBend: -1, toeL: 250, toeR: 250 })
  },
  deadbug: {
    name: 'Dead Bug', group: 'core', prop: null, scene: 'floor', tempo: 3200,
    muscles: 'Deep trunk, anti extension',
    cues: ['Lower back stays flat on the floor', 'Opposite arm and opposite leg, slowly',
           'Breathe out as you reach away', 'Stop the second the back arches off the floor'],
    alt: 'Nothing needed, this already is the home version',
    a: Z({ hip: [96, 154], torso: 92, head: 92, handL: [134, 112], handR: [131, 114], armBend: -1,
           ankleL: [60, 120], ankleR: [58, 124], legBend: 1, toeL: 300, toeR: 300 }),
    b: Z({ hip: [96, 154], torso: 92, head: 92, handL: [98, 116], handR: [131, 114], armBend: -1,
           ankleL: [48, 164], ankleR: [58, 124], legBend: 1, toeL: 280, toeR: 300 })
  },
  russian: {
    name: 'Russian Twist', group: 'core', prop: 'dumbbell1', scene: 'floor', tempo: 1900,
    muscles: 'Obliques',
    cues: ['Lean back to about forty five degrees and hold it', 'Rotate from the ribs, not from the arms',
           'Touch the weight down beside the hip', 'Feet off the floor makes it harder'],
    alt: 'Any household weight will do',
    a: Z({ view: 'front', hip: [100, 148], torso: 8, head: 6, handL: [68, 128], handR: [76, 130], armBend: -1,
           ankleL: [78, 116], ankleR: [122, 116], legBend: 1, toeL: 300, toeR: 60 }),
    b: Z({ view: 'front', hip: [100, 148], torso: 352, head: 354, handL: [124, 130], handR: [132, 128], armBend: -1,
           ankleL: [78, 116], ankleR: [122, 116], legBend: 1, toeL: 300, toeR: 60 })
  },
  abwheel: {
    name: 'Ab Wheel Rollout', group: 'core', prop: 'wheel', scene: 'floor', tempo: 3600,
    muscles: 'The whole trunk, lats',
    cues: ['Start from the knees', 'Tuck the pelvis before you move an inch',
           'Only as far as you can keep the back flat', 'Pull yourself back with the abs, not the arms'],
    alt: 'A towel or a pair of sliders on a smooth floor',
    a: Z({ hip: [104, 144], torso: 36, head: 26, handL: [142, 158], handR: [138, 159], armBend: -1,
           ankleL: [78, 158], ankleR: [74, 160], legBend: -1, toeL: 250, toeR: 250 }),
    b: Z({ hip: [110, 156], torso: 68, head: 54, handL: [180, 160], handR: [176, 161], armBend: -1,
           ankleL: [84, 162], ankleR: [80, 164], legBend: -1, toeL: 250, toeR: 250 })
  },
  hollow: {
    name: 'Hollow Hold', group: 'core', prop: null, scene: 'floor', tempo: 3800,
    muscles: 'The front of the trunk',
    cues: ['Press the lower back into the floor first', 'Lift the shoulders and the legs together',
           'Lower the legs until the back wants to lift, then stop', 'The hold is the exercise, the rock is optional'],
    alt: 'Tuck the knees in to shorten the lever',
    a: Z({ hip: [96, 158], torso: 92, head: 92, handL: [140, 160], handR: [137, 162], armBend: -1,
           ankleL: [40, 160], ankleR: [36, 162], legBend: 1, toeL: 290, toeR: 290 }),
    b: Z({ hip: [96, 160], torso: 76, head: 70, handL: [148, 118], handR: [145, 120], armBend: -1,
           ankleL: [44, 134], ankleR: [40, 136], legBend: 1, toeL: 290, toeR: 290 })
  },
  mountain: {
    name: 'Mountain Climber', group: 'core', prop: null, scene: 'floor', tempo: 1100,
    muscles: 'Trunk, hip flexors, conditioning',
    cues: ['Plank position, hands under the shoulders', 'Hips stay low and level',
           'Drive the knee to the chest, do not bounce the hips', 'Fast feet, quiet hands'],
    alt: 'Slow it to a knee tuck if the wrists complain',
    a: Z({ hip: [104, 136], torso: 78, head: 66, handL: [140, 168], handR: [136, 168], armBend: -1,
           ankleL: [48, 162], ankleR: [44, 164], legBend: 1, toeL: 138, toeR: 138 }),
    b: Z({ hip: [104, 136], torso: 78, head: 66, handL: [140, 168], handR: [136, 168], armBend: -1,
           ankleL: [108, 150], ankleR: [44, 164], legBend: 1, toeL: 120, toeR: 138 })
  },
  carry: {
    name: 'Farmer Carry', group: 'core', prop: 'dumbbell', scene: 'floor', tempo: 1500,
    muscles: 'Grip, traps, trunk, everything',
    cues: ['The heaviest thing you can hold for forty seconds', 'Stand tall, ribs down',
           'Short quick steps, no waddling', 'Set them down, never drop them'],
    alt: 'Two shopping bags loaded with tins',
    a: Z({ hip: [100, 112], torso: 2, handL: [103, 121], handR: [100, 122],
           ankleL: [112, 168], ankleR: [88, 168], toeL: 92, toeR: 100 }),
    b: Z({ hip: [100, 112], torso: 2, handL: [103, 121], handR: [100, 122],
           ankleL: [88, 168], ankleR: [112, 168], toeL: 100, toeR: 92 })
  },

  /* ---------------- CONDITIONING ---------------- */
  inclinewalk: {
    name: 'Incline Treadmill Walk', group: 'cardio', prop: null, scene: 'floor', tempo: 1600,
    muscles: 'Aerobic base, calves, glutes',
    cues: ['Ten to twelve percent, about three miles an hour', 'Do not hold onto the handles',
           'You should just about be able to talk', 'The least unpleasant fat loss tool there is'],
    alt: 'Any hill, or a stairwell',
    a: Z({ hip: [100, 112], torso: 8, handL: [112, 108], handR: [88, 128],
           ankleL: [120, 168], ankleR: [80, 164], toeL: 86, toeR: 120 }),
    b: Z({ hip: [100, 112], torso: 8, handL: [88, 128], handR: [112, 108],
           ankleL: [80, 164], ankleR: [120, 168], toeL: 120, toeR: 86 })
  },
  intervals: {
    name: 'Bike Intervals', group: 'cardio', prop: null, scene: 'bike', tempo: 900,
    muscles: 'Anaerobic capacity, quads',
    cues: ['Thirty seconds hard, ninety seconds easy', 'Eight to ten rounds is plenty',
           'Hard means you cannot speak', 'Easy means you genuinely recover'],
    alt: 'Hill sprints, or a rower',
    a: Z({ hip: [96, 122], torso: 22, head: 12, handL: [148, 104], handR: [145, 106], armBend: -1,
           ankleL: [138, 138], ankleR: [138, 166], legBend: -1, toeL: 70, toeR: 70 }),
    b: Z({ hip: [96, 122], torso: 22, head: 12, handL: [148, 104], handR: [145, 106], armBend: -1,
           ankleL: [138, 166], ankleR: [138, 138], legBend: -1, toeL: 70, toeR: 70 })
  },
  jumprope: {
    name: 'Jump Rope', group: 'cardio', prop: null, scene: 'floor', tempo: 650,
    muscles: 'Calves, shoulders, coordination',
    cues: ['Tiny jumps, an inch off the floor', 'The wrists turn the rope, not the arms',
           'Land on the balls of the feet', 'Thirty on, thirty off, to start'],
    alt: 'Rope-less jumps in place work the same',
    a: Z({ view: 'front', hip: [100, 110], torso: 0, handL: [76, 120], handR: [124, 120], armBend: -1,
           ankleL: [94, 166], ankleR: [106, 166], toeL: 130, toeR: 50 }),
    b: Z({ view: 'front', hip: [100, 100], torso: 0, handL: [76, 110], handR: [124, 110], armBend: -1,
           ankleL: [94, 150], ankleR: [106, 150], toeL: 150, toeR: 30 })
  },
  rower: {
    name: 'Rowing Machine', group: 'cardio', prop: null, scene: 'rowRail', tempo: 1700,
    muscles: 'Full body conditioning',
    cues: ['Legs, then back, then arms', 'Arms, then back, then legs on the way in',
           'The legs do the work, the arms finish it', 'Low stroke rate, high power'],
    alt: 'Ski erg, bike, or a brisk incline walk',
    a: Z({ hip: [116, 142], torso: 22, head: 12, handL: [156, 124], handR: [153, 125], armBend: 1,
           ankleL: [152, 136], ankleR: [148, 139], legBend: -1, toeL: 30, toeR: 30 }),
    b: Z({ hip: [76, 142], torso: 344, head: 350, handL: [88, 116], handR: [85, 117], armBend: 1,
           ankleL: [152, 136], ankleR: [148, 139], legBend: -1, toeL: 30, toeR: 30 })
  }
};

window.EXERCISES = EXERCISES;
