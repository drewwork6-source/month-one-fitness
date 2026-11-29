/* exercises.js — the movement library. Each entry is two poses; the renderer
   animates between them, so every demo is a real rep rather than a static icon. */
const P = window.SPFigure.pose;

const EXERCISES = {
  /* ---------------- LEGS ---------------- */
  squat: {
    name: 'Back Squat', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3000,
    muscles: 'Quads, glutes, adductors, trunk',
    cues: ['Bar on the shelf of your traps, not your neck', 'Sit between your hips, knees track over toes',
           'Brace like you are about to be poked in the stomach', 'Drive the floor away, hips and chest rise together'],
    alt: 'Goblet squat with one heavy dumbbell',
    a: P('stand', { armL: 215, foreL: 20, armR: 217, foreR: 22 }),
    b: P('stand', { root: [84, 136], torso: 30, head: 12, armL: 243, foreL: 48, armR: 245, foreR: 50,
                    thighL: 106, shinL: 200, footL: 86, thighR: 108, shinR: 200, footR: 86 })
  },
  goblet: {
    name: 'Goblet Squat', group: 'legs', prop: 'dumbbell1', scene: 'floor', tempo: 2800,
    muscles: 'Quads, glutes, upper back',
    cues: ['Hold one dumbbell vertical against your chest', 'Elbows inside your knees at the bottom',
           'Pause for one count down low', 'Stand tall, squeeze the glutes'],
    alt: 'Hold a backpack loaded with books',
    a: P('stand', { armL: 196, foreL: 28, armR: 198, foreR: 30 }),
    b: P('stand', { root: [86, 138], torso: 22, head: 8, armL: 218, foreL: 50, armR: 220, foreR: 52,
                    thighL: 104, shinL: 198, footL: 86, thighR: 106, shinR: 198, footR: 86 })
  },
  frontsquat: {
    name: 'Front Squat', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3000,
    muscles: 'Quads, trunk, upper back',
    cues: ['Bar rests on the front delts, fingers only', 'Elbows high the whole way',
           'Stay vertical, this one punishes leaning', 'Deep breath at the top of every rep'],
    alt: 'Goblet squat',
    a: P('stand', { armL: 150, foreL: 22, armR: 152, foreR: 24 }),
    b: P('stand', { root: [90, 140], torso: 14, head: 4, armL: 164, foreL: 36, armR: 166, foreR: 38,
                    thighL: 100, shinL: 196, footL: 86, thighR: 102, shinR: 196, footR: 86 })
  },
  rdl: {
    name: 'Romanian Deadlift', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3200,
    muscles: 'Hamstrings, glutes, spinal erectors',
    cues: ['Soft knees, then push the hips straight back', 'Bar stays shaved against your legs',
           'Stop where the hamstrings run out of slack', 'Finish by squeezing the glutes, not by leaning back'],
    alt: 'Dumbbell RDL, same hinge',
    a: P('stand', { armL: 176, foreL: 178, armR: 178, foreR: 180 }),
    b: P('hinge', { root: [104, 110], torso: 74, head: 48, thighL: 170, shinL: 188, thighR: 172, shinR: 188,
                    armL: 174, foreL: 176, armR: 176, foreR: 178 })
  },
  deadlift: {
    name: 'Deadlift', group: 'legs', prop: 'barbell', scene: 'floor', tempo: 3200,
    muscles: 'Whole posterior chain, grip, trunk',
    cues: ['Bar over mid foot before you touch it', 'Pull the slack out, then push the floor away',
           'Hips and shoulders rise at the same speed', 'Reset every single rep'],
    alt: 'Dumbbell deadlift from blocks',
    a: P('hinge', { root: [92, 126], torso: 58, head: 34, thighL: 128, shinL: 196, footL: 86,
                    thighR: 130, shinR: 196, footR: 86, armL: 174, foreL: 176, armR: 176, foreR: 178 }),
    b: P('stand', { armL: 176, foreL: 178, armR: 178, foreR: 180 })
  },
  hipthrust: {
    name: 'Barbell Hip Thrust', group: 'legs', prop: 'barbell', scene: 'benchLow', tempo: 2600,
    muscles: 'Glutes, hamstrings',
    cues: ['Shoulder blades on the bench edge, chin tucked', 'Shins vertical at the top',
           'Squeeze hard for a full second up top', 'Ribs down, do not arch your lower back to finish'],
    alt: 'Single leg glute bridge off the couch',
    a: { root: [112, 152], torso: 54, head: 66, armL: 120, foreL: 170, armR: 122, foreR: 172,
         thighL: 66, shinL: 180, footL: 92, thighR: 68, shinR: 180, footR: 92 },
    b: { root: [106, 134], torso: 87, head: 96, armL: 128, foreL: 178, armR: 130, foreR: 180,
         thighL: 103, shinL: 180, footL: 92, thighR: 105, shinR: 180, footR: 92 }
  },
  lunge: {
    name: 'Walking Lunge', group: 'legs', prop: 'dumbbell', scene: 'floor', tempo: 2800,
    muscles: 'Quads, glutes, balance',
    cues: ['Long step, then drop straight down', 'Back knee hovers just off the floor',
           'Front shin close to vertical', 'Push through the whole front foot'],
    alt: 'Bodyweight reverse lunge',
    a: P('stand', { armL: 178, foreL: 180, armR: 178, foreR: 180 }),
    b: P('stand', { root: [96, 132], torso: 8, head: 4, armL: 178, foreL: 180, armR: 178, foreR: 180,
                    thighL: 140, shinL: 184, footL: 88, thighR: 216, shinR: 140, footR: 100 })
  },
  bss: {
    name: 'Bulgarian Split Squat', group: 'legs', prop: 'dumbbell', scene: 'benchLow', tempo: 3000,
    muscles: 'Quads, glutes, single leg stability',
    cues: ['Back foot on the bench, laces down', 'Front foot far enough out that the knee stays happy',
           'Lean the torso slightly forward for more glute', 'Slow down, this is not a race'],
    alt: 'Rear foot on a chair, hold one dumbbell',
    a: { root: [92, 116], torso: 14, head: 6, armL: 178, foreL: 180, armR: 178, foreR: 180,
         thighL: 172, shinL: 178, footL: 88, thighR: 222, shinR: 160, footR: 120 },
    b: { root: [90, 140], torso: 22, head: 10, armL: 178, foreL: 180, armR: 178, foreR: 180,
         thighL: 148, shinL: 190, footL: 88, thighR: 236, shinR: 150, footR: 120 }
  },
  stepup: {
    name: 'Dumbbell Step Up', group: 'legs', prop: 'dumbbell', scene: 'benchLow', tempo: 2600,
    muscles: 'Quads, glutes, single leg drive',
    cues: ['Knee height box or bench', 'All the weight in the top foot',
           'Do not push off the bottom foot', 'Lower under control, do not fall off'],
    alt: 'Stairs at home work fine',
    a: { root: [96, 118], torso: 12, head: 6, armL: 178, foreL: 180, armR: 178, foreR: 180,
         thighL: 134, shinL: 196, footL: 88, thighR: 182, shinR: 180, footR: 88 },
    b: { root: [112, 100], torso: 6, head: 2, armL: 178, foreL: 180, armR: 178, foreR: 180,
         thighL: 176, shinL: 182, footL: 88, thighR: 196, shinR: 178, footR: 110 }
  },
  legpress: {
    name: 'Leg Press', group: 'legs', prop: null, scene: 'machineLeg', tempo: 2600,
    muscles: 'Quads, glutes',
    cues: ['Feet mid platform, shoulder width', 'Lower until your hips start to curl, not past it',
           'Never lock the knees out hard', 'Press through the heels'],
    alt: 'Heavy goblet squat',
    a: { root: [78, 136], torso: 100, head: 96, armL: 170, foreL: 196, armR: 172, foreR: 198,
         thighL: 96, shinL: 86, footL: 92, thighR: 98, shinR: 88, footR: 94 },
    b: { root: [78, 136], torso: 100, head: 96, armL: 170, foreL: 196, armR: 172, foreR: 198,
         thighL: 76, shinL: 78, footL: 86, thighR: 78, shinR: 80, footR: 88 }
  },
  legcurl: {
    name: 'Lying Leg Curl', group: 'legs', prop: null, scene: 'bench', tempo: 2400,
    muscles: 'Hamstrings',
    cues: ['Hips stay glued to the pad', 'Curl all the way, squeeze at the top',
           'Lower slowly, three full seconds', 'Point your toes to shift work into the hamstring'],
    alt: 'Nordic curl or slider leg curl',
    a: { root: [96, 120], torso: 268, head: 266, armL: 186, foreL: 188, armR: 188, foreR: 190,
         thighL: 92, shinL: 92, footL: 96, thighR: 94, shinR: 94, footR: 98 },
    b: { root: [96, 120], torso: 268, head: 266, armL: 186, foreL: 188, armR: 188, foreR: 190,
         thighL: 92, shinL: 6, footL: 20, thighR: 94, shinR: 8, footR: 22 }
  },
  legext: {
    name: 'Leg Extension', group: 'legs', prop: null, scene: 'seat', tempo: 2400,
    muscles: 'Quads',
    cues: ['Sit tall, hold the handles', 'Straighten fully and pause one count',
           'Lower slower than you lift', 'Light enough that the knees feel fine'],
    alt: 'Sissy squat holding a doorframe',
    a: P('sitUpright', { armL: 196, foreL: 150, armR: 198, foreR: 152 }),
    b: P('sitUpright', { thighL: 96, shinL: 94, footL: 96, thighR: 98, shinR: 96, footR: 98,
                         armL: 196, foreL: 150, armR: 198, foreR: 152 })
  },
  calf: {
    name: 'Standing Calf Raise', group: 'legs', prop: 'dumbbell', scene: 'floor', tempo: 2000,
    muscles: 'Calves',
    cues: ['Stand on an edge if you have one', 'Full stretch at the bottom',
           'Rise all the way onto the big toe', 'Pause at the top, no bouncing'],
    alt: 'Single leg calf raise off a stair',
    a: P('stand', { footL: 86, footR: 86 }),
    b: P('stand', { root: [100, 104], footL: 50, footR: 52 })
  },
  kbswing: {
    name: 'Kettlebell Swing', group: 'legs', prop: 'kettlebell', scene: 'floor', tempo: 1600,
    muscles: 'Glutes, hamstrings, conditioning',
    cues: ['This is a hinge, not a squat', 'Snap the hips, the arms are just rope',
           'Bell floats to chest height, no higher', 'Breathe out hard at the top'],
    alt: 'Dumbbell swing, hold one bell by the head',
    a: P('hinge', { root: [104, 112], torso: 66, head: 42, armL: 196, foreL: 198, armR: 198, foreR: 200 }),
    b: P('stand', { armL: 110, foreL: 108, armR: 112, foreR: 110 })
  },
  backext: {
    name: 'Back Extension', group: 'legs', prop: null, scene: 'benchLow', tempo: 2800,
    muscles: 'Erectors, glutes, hamstrings',
    cues: ['Round down slowly, segment by segment', 'Come up to a straight line and stop',
           'No hyperextending at the top', 'Hands on the chest, add weight later'],
    alt: 'Floor superman holds',
    a: { root: [112, 128], torso: 130, head: 126, armL: 206, foreL: 150, armR: 208, foreR: 152,
         thighL: 196, shinL: 188, footL: 150, thighR: 198, shinR: 190, footR: 152 },
    b: { root: [112, 128], torso: 86, head: 84, armL: 164, foreL: 110, armR: 166, foreR: 112,
         thighL: 196, shinL: 188, footL: 150, thighR: 198, shinR: 190, footR: 152 }
  },

  /* ---------------- PUSH ---------------- */
  bench: {
    name: 'Barbell Bench Press', group: 'push', prop: 'barbell', scene: 'bench', tempo: 2800,
    muscles: 'Chest, front delts, triceps',
    cues: ['Shoulder blades pinched and pulled down', 'Touch the lower chest, not the throat',
           'Feet pressed hard into the floor', 'Bar path is a shallow arc, not straight down'],
    alt: 'Floor press or push ups with a loaded backpack',
    a: P('supineBench', { armL: 0, foreL: 0, armR: 2, foreR: 2 }),
    b: P('supineBench', { armL: 250, foreL: 350, armR: 252, foreR: 352 })
  },
  inclinedb: {
    name: 'Incline Dumbbell Press', group: 'push', prop: 'dumbbell', scene: 'inclineBench', tempo: 2800,
    muscles: 'Upper chest, front delts',
    cues: ['Bench at thirty degrees, no steeper', 'Dumbbells over the collarbones, not the face',
           'Stretch at the bottom, do not crash', 'Press slightly together at the top'],
    alt: 'Incline push ups with hands on the couch',
    a: { root: [92, 132], torso: 58, head: 56, armL: 330, foreL: 330, armR: 332, foreR: 332,
         thighL: 136, shinL: 188, footL: 90, thighR: 138, shinR: 190, footR: 92 },
    b: { root: [92, 132], torso: 58, head: 56, armL: 286, foreL: 352, armR: 288, foreR: 354,
         thighL: 136, shinL: 188, footL: 90, thighR: 138, shinR: 190, footR: 92 }
  },
  pushup: {
    name: 'Push Up', group: 'push', prop: null, scene: 'floor', tempo: 2400,
    muscles: 'Chest, triceps, trunk',
    cues: ['Hands just outside the shoulders', 'Squeeze the glutes so the hips do not sag',
           'Elbows at about forty five degrees', 'Chest to the floor, full lockout at the top'],
    alt: 'Hands elevated on a counter to make it easier',
    a: P('plank', { root: [104, 122], armL: 166, foreL: 178, armR: 168, foreR: 180, torso: 74, head: 70 }),
    b: P('plank', { root: [104, 150], armL: 132, foreL: 212, armR: 134, foreR: 214, torso: 80, head: 76 })
  },
  dbpress: {
    name: 'Flat Dumbbell Press', group: 'push', prop: 'dumbbell', scene: 'bench', tempo: 2800,
    muscles: 'Chest, front delts, triceps',
    cues: ['Wrists stacked over the elbows', 'Lower until you feel the chest stretch',
           'Do not clang the dumbbells together', 'Control the negative, three seconds'],
    alt: 'Floor press with any two weights',
    a: P('supineBench', { armL: 0, foreL: 0, armR: 2, foreR: 2 }),
    b: P('supineBench', { armL: 246, foreL: 346, armR: 248, foreR: 348 })
  },
  ohp: {
    name: 'Overhead Press', group: 'push', prop: 'barbell', scene: 'floor', tempo: 2800,
    muscles: 'Shoulders, triceps, trunk',
    cues: ['Squeeze the glutes, do not lean back', 'Bar starts on the front delts',
           'Move your head back, then through the window', 'Finish with biceps by the ears'],
    alt: 'Standing dumbbell press',
    a: P('stand', { armL: 158, foreL: 16, armR: 160, foreR: 18 }),
    b: P('stand', { armL: 4, foreL: 2, armR: 6, foreR: 4 })
  },
  dbshoulder: {
    name: 'Seated Dumbbell Press', group: 'push', prop: 'dumbbell', scene: 'seat', tempo: 2800,
    muscles: 'Shoulders, triceps',
    cues: ['Back flat against the pad', 'Start at ear height, elbows slightly forward',
           'Press up and slightly in', 'Stop just short of locking out to keep tension'],
    alt: 'Standing press with water jugs',
    a: P('sitUpright', { armL: 150, foreL: 20, armR: 152, foreR: 22 }),
    b: P('sitUpright', { armL: 6, foreL: 4, armR: 8, foreR: 6 })
  },
  lateral: {
    name: 'Lateral Raise', group: 'push', prop: 'dumbbell', scene: 'floor', tempo: 2400,
    muscles: 'Side delts',
    cues: ['Light weight, this is not a power movement', 'Lead with the elbows, pinkies slightly high',
           'Stop at shoulder height', 'Lower all the way down slowly'],
    alt: 'Any two small weights, or water bottles',
    a: P('stand', { armL: 176, foreL: 178, armR: 178, foreR: 180 }),
    b: P('stand', { armL: 96, foreL: 100, armR: 98, foreR: 102 })
  },
  dip: {
    name: 'Dip', group: 'push', prop: null, scene: 'dipBars', tempo: 2600,
    muscles: 'Lower chest, triceps, front delts',
    cues: ['Lean forward for chest, stay upright for triceps', 'Lower until the upper arm is parallel',
           'Shoulders stay down away from the ears', 'Add weight once you can do twelve'],
    alt: 'Bench dips with feet on the floor',
    a: { root: [100, 112], torso: 12, head: 8, armL: 184, foreL: 180, armR: 186, foreR: 182,
         thighL: 198, shinL: 148, footL: 118, thighR: 200, shinR: 150, footR: 120 },
    b: { root: [100, 134], torso: 20, head: 14, armL: 212, foreL: 152, armR: 214, foreR: 154,
         thighL: 200, shinL: 146, footL: 118, thighR: 202, shinR: 148, footR: 120 }
  },
  pushdown: {
    name: 'Triceps Pushdown', group: 'push', prop: 'cableHigh', scene: 'towerHigh', tempo: 2200,
    muscles: 'Triceps',
    cues: ['Elbows pinned to your sides', 'Only the forearms move',
           'Full lockout, squeeze one count', 'Let it come up to ninety degrees, no further'],
    alt: 'Overhead triceps extension with one dumbbell',
    a: P('stand', { armL: 186, foreL: 110, armR: 188, foreR: 112 }),
    b: P('stand', { armL: 186, foreL: 170, armR: 188, foreR: 172 })
  },
  fly: {
    name: 'Dumbbell Fly', group: 'push', prop: 'dumbbell', scene: 'bench', tempo: 3000,
    muscles: 'Chest, stretch under load',
    cues: ['Soft bend in the elbow, locked there', 'Open wide until you feel the stretch',
           'Hug a barrel on the way up', 'Light weight, long range'],
    alt: 'Floor fly, the floor stops you safely',
    a: P('supineBench', { armL: 0, foreL: 2, armR: 2, foreR: 4 }),
    b: P('supineBench', { armL: 286, foreL: 300, armR: 288, foreR: 302 })
  },

  /* ---------------- PULL ---------------- */
  pullup: {
    name: 'Pull Up', group: 'pull', prop: null, scene: 'bar', tempo: 2800,
    muscles: 'Lats, mid back, biceps',
    cues: ['Start from a dead hang every rep', 'Pull the elbows down to your ribs',
           'Chin clears the bar, chest towards it', 'Band assist or negatives until you get one'],
    alt: 'Band assisted pull up or inverted row under a table',
    a: P('hang', {}),
    b: P('hang', { root: [100, 134], armL: 28, foreL: 348, armR: 30, foreR: 350,
                   thighL: 186, shinL: 176, footL: 140, thighR: 188, shinR: 178, footR: 142 })
  },
  latpulldown: {
    name: 'Lat Pulldown', group: 'pull', prop: 'cableHigh', scene: 'towerHigh', tempo: 2600,
    muscles: 'Lats, mid back, biceps',
    cues: ['Chest up, slight lean back and hold it', 'Pull to the collarbone',
           'Think elbows into the back pockets', 'Control the bar all the way up'],
    alt: 'Band pulldown anchored over a door',
    a: P('sitUpright', { torso: 352, head: 350, armL: 14, foreL: 12, armR: 16, foreR: 14 }),
    b: P('sitUpright', { torso: 348, head: 346, armL: 46, foreL: 332, armR: 48, foreR: 334 })
  },
  row: {
    name: 'Barbell Row', group: 'pull', prop: 'barbell', scene: 'floor', tempo: 2600,
    muscles: 'Mid back, lats, rear delts',
    cues: ['Hinge to about forty five degrees and stay there', 'Pull to the belly button',
           'Squeeze the shoulder blades together', 'No heaving with the lower back'],
    alt: 'Two dumbbell bent over row',
    a: P('hinge', { root: [102, 112], torso: 62, head: 40, armL: 170, foreL: 172, armR: 172, foreR: 174 }),
    b: P('hinge', { root: [102, 112], torso: 62, head: 40, armL: 204, foreL: 128, armR: 206, foreR: 130 })
  },
  dbrow: {
    name: 'One Arm Dumbbell Row', group: 'pull', prop: 'dumbbell1', scene: 'benchLow', tempo: 2600,
    muscles: 'Lats, mid back',
    cues: ['One hand and one knee on the bench', 'Pull the dumbbell to the hip, not the shoulder',
           'Let it stretch all the way down each rep', 'Keep the hips square to the floor'],
    alt: 'Single arm row with a backpack, hand on a chair',
    a: { root: [96, 124], torso: 86, head: 72, armL: 176, foreL: 178, armR: 164, foreR: 166,
         thighL: 186, shinL: 178, footL: 120, thighR: 250, shinR: 176, footR: 150 },
    b: { root: [96, 124], torso: 86, head: 72, armL: 214, foreL: 124, armR: 164, foreR: 166,
         thighL: 186, shinL: 178, footL: 120, thighR: 250, shinR: 176, footR: 150 }
  },
  cablerow: {
    name: 'Seated Cable Row', group: 'pull', prop: 'cableLow', scene: 'towerLow', tempo: 2600,
    muscles: 'Mid back, lats, rear delts',
    cues: ['Sit tall, do not round forward to reach', 'Pull to the bottom of the ribs',
           'Pause with the blades squeezed', 'Let the arms straighten fully each rep'],
    alt: 'Band row anchored around a table leg',
    a: P('sitUpright', { torso: 14, head: 12, armL: 96, foreL: 96, armR: 98, foreR: 98 }),
    b: P('sitUpright', { torso: 356, head: 354, armL: 150, foreL: 76, armR: 152, foreR: 78 })
  },
  facepull: {
    name: 'Face Pull', group: 'pull', prop: 'cableHigh', scene: 'towerHigh', tempo: 2400,
    muscles: 'Rear delts, rotator cuff, upper back',
    cues: ['Rope at eye level', 'Pull towards your forehead, hands split apart',
           'Thumbs end up behind your ears', 'Light weight, high reps, every single week'],
    alt: 'Band pull apart at face height',
    a: P('stand', { armL: 70, foreL: 68, armR: 72, foreR: 70 }),
    b: P('stand', { armL: 92, foreL: 8, armR: 94, foreR: 10 })
  },
  curl: {
    name: 'Dumbbell Curl', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2400,
    muscles: 'Biceps',
    cues: ['Elbows stay at your sides', 'No swinging the hips to start the rep',
           'Supinate, turn the pinky up at the top', 'Lower for three full seconds'],
    alt: 'Any two weights, or a resistance band under your feet',
    a: P('stand', { armL: 176, foreL: 178, armR: 178, foreR: 180 }),
    b: P('stand', { armL: 172, foreL: 56, armR: 174, foreR: 58 })
  },
  hammer: {
    name: 'Hammer Curl', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2400,
    muscles: 'Biceps, brachialis, forearms',
    cues: ['Palms face each other the whole time', 'Elbows locked at your sides',
           'Slight pause at the top', 'This one builds the thickness of the arm'],
    alt: 'Hammer curl with two full water jugs',
    a: P('stand', { armL: 176, foreL: 178, armR: 178, foreR: 180 }),
    b: P('stand', { armL: 174, foreL: 48, armR: 176, foreR: 50 })
  },
  shrug: {
    name: 'Dumbbell Shrug', group: 'pull', prop: 'dumbbell', scene: 'floor', tempo: 2000,
    muscles: 'Traps',
    cues: ['Straight up, no rolling the shoulders', 'Pause hard at the top for two counts',
           'Arms are hooks, they do not bend', 'Heavy is fine, sloppy is not'],
    alt: 'Shrug holding two heavy bags',
    a: P('stand', { armL: 178, foreL: 180, armR: 180, foreR: 182 }),
    b: P('stand', { torso: 0, armL: 178, foreL: 180, armR: 180, foreR: 182, root: [100, 108] })
  },

  /* ---------------- CORE ---------------- */
  plank: {
    name: 'Forearm Plank', group: 'core', prop: null, scene: 'floor', tempo: 3400,
    muscles: 'Whole trunk',
    cues: ['Elbows under the shoulders', 'Tuck the tailbone, squeeze the glutes',
           'Pull the elbows towards the toes without moving', 'If it is easy you are not bracing'],
    alt: 'Knees down plank, same brace',
    a: P('plank', { armL: 168, foreL: 112, armR: 170, foreR: 114 }),
    b: P('plank', { root: [104, 130], armL: 168, foreL: 112, armR: 170, foreR: 114, torso: 78 })
  },
  hangingraise: {
    name: 'Hanging Leg Raise', group: 'core', prop: null, scene: 'bar', tempo: 3000,
    muscles: 'Lower abs, hip flexors, grip',
    cues: ['Dead hang, no swinging', 'Curl the pelvis up, do not just lift the legs',
           'Lower with control the whole way', 'Bend the knees if straight legs are too much'],
    alt: 'Lying leg raise on the floor',
    a: P('hang', {}),
    b: P('hang', { thighL: 94, shinL: 92, footL: 96, thighR: 96, shinR: 94, footR: 98, torso: 356 })
  },
  cablecrunch: {
    name: 'Cable Crunch', group: 'core', prop: 'cableHigh', scene: 'towerHigh', tempo: 2600,
    muscles: 'Rectus abdominis',
    cues: ['Kneel, rope beside your head', 'Curl the ribs towards the hips',
           'Hips stay still, this is spine flexion', 'Squeeze at the bottom, do not just fall'],
    alt: 'Weighted crunch holding a plate on the chest',
    a: { root: [100, 134], torso: 8, head: 6, armL: 28, foreL: 330, armR: 30, foreR: 332,
         thighL: 196, shinL: 92, footL: 110, thighR: 198, shinR: 94, footR: 112 },
    b: { root: [100, 134], torso: 46, head: 70, armL: 60, foreL: 10, armR: 62, foreR: 12,
         thighL: 196, shinL: 92, footL: 110, thighR: 198, shinR: 94, footR: 112 }
  },
  deadbug: {
    name: 'Dead Bug', group: 'core', prop: null, scene: 'floor', tempo: 3000,
    muscles: 'Deep trunk, anti extension',
    cues: ['Lower back stays flat on the floor', 'Opposite arm and leg, slowly',
           'Breathe out as you reach', 'Stop the moment the back arches'],
    alt: 'Nothing needed, this is the home version',
    a: P('supineFloor', { armL: 0, foreL: 0, armR: 0, foreR: 0, thighL: 96, shinL: 10, thighR: 98, shinR: 12 }),
    b: P('supineFloor', { armL: 300, foreL: 300, armR: 0, foreR: 0, thighL: 96, shinL: 10,
                          thighR: 186, shinR: 182, footR: 160 })
  },
  russian: {
    name: 'Russian Twist', group: 'core', prop: 'dumbbell1', scene: 'floor', tempo: 1800,
    muscles: 'Obliques',
    cues: ['Lean back to about forty five degrees', 'Rotate from the ribs, not the arms',
           'Touch the weight down beside the hip', 'Feet up makes it harder'],
    alt: 'Hold any household weight',
    a: { root: [100, 150], torso: 44, head: 40, armL: 108, foreL: 106, armR: 110, foreR: 108,
         thighL: 118, shinL: 40, footL: 60, thighR: 120, shinR: 42, footR: 62 },
    b: { root: [100, 150], torso: 44, head: 40, armL: 146, foreL: 150, armR: 148, foreR: 152,
         thighL: 118, shinL: 40, footL: 60, thighR: 120, shinR: 42, footR: 62 }
  },
  abwheel: {
    name: 'Ab Wheel Rollout', group: 'core', prop: 'wheel', scene: 'floor', tempo: 3400,
    muscles: 'Whole trunk, lats',
    cues: ['Start on the knees', 'Tuck the pelvis before you move an inch',
           'Go only as far as you can keep the back flat', 'Pull yourself back with the abs, not the arms'],
    alt: 'Slider or towel rollout on a smooth floor',
    a: { root: [104, 136], torso: 36, head: 30, armL: 166, foreL: 168, armR: 168, foreR: 170,
         thighL: 200, shinL: 96, footL: 112, thighR: 202, shinR: 98, footR: 114 },
    b: { root: [104, 150], torso: 74, head: 60, armL: 118, foreL: 120, armR: 120, foreR: 122,
         thighL: 212, shinL: 98, footL: 112, thighR: 214, shinR: 100, footR: 114 }
  },
  hollow: {
    name: 'Hollow Hold', group: 'core', prop: null, scene: 'floor', tempo: 3600,
    muscles: 'Anterior trunk',
    cues: ['Press the lower back into the floor first', 'Lift the shoulders and the legs together',
           'Lower the legs until the back wants to lift, then stop', 'Rock is optional, the hold is the point'],
    alt: 'Tuck the knees in to shorten the lever',
    a: P('supineFloor', { armL: 4, foreL: 2, armR: 6, foreR: 4, thighL: 170, shinL: 178, thighR: 172, shinR: 180 }),
    b: P('supineFloor', { torso: 82, head: 72, armL: 352, foreL: 350, armR: 354, foreR: 352,
                          thighL: 150, shinL: 158, footL: 140, thighR: 152, shinR: 160, footR: 142 })
  },
  mountain: {
    name: 'Mountain Climber', group: 'core', prop: null, scene: 'floor', tempo: 1200,
    muscles: 'Trunk, hip flexors, conditioning',
    cues: ['Plank position, hands under shoulders', 'Hips stay low and level',
           'Drive the knee to the chest, do not bounce the butt', 'Fast feet, quiet hands'],
    alt: 'Slow it down to a knee tuck if the wrists complain',
    a: P('quad', { armL: 178, foreL: 180, armR: 180, foreR: 182, thighL: 256, shinL: 256, footL: 212,
                   thighR: 258, shinR: 258, footR: 214 }),
    b: P('quad', { armL: 178, foreL: 180, armR: 180, foreR: 182, thighL: 150, shinL: 206, footL: 180,
                   thighR: 258, shinR: 258, footR: 214 })
  },
  carry: {
    name: 'Farmer Carry', group: 'core', prop: 'dumbbell', scene: 'floor', tempo: 1400,
    muscles: 'Grip, traps, trunk, everything',
    cues: ['Heaviest thing you can hold for forty seconds', 'Stand tall, ribs down',
           'Short quick steps, do not waddle', 'Set them down, do not drop them'],
    alt: 'Two shopping bags loaded with cans',
    a: P('stand', { thighL: 172, shinL: 184, thighR: 188, shinR: 176, armL: 178, foreL: 180, armR: 180, foreR: 182 }),
    b: P('stand', { thighL: 188, shinL: 176, thighR: 172, shinR: 184, armL: 178, foreL: 180, armR: 180, foreR: 182 })
  },

  /* ---------------- CONDITIONING ---------------- */
  inclinewalk: {
    name: 'Incline Treadmill Walk', group: 'cardio', prop: null, scene: 'floor', tempo: 1500,
    muscles: 'Aerobic base, calves, glutes',
    cues: ['Ten to twelve percent incline, three miles an hour', 'Do not hold the handles',
           'You should be able to talk, barely', 'This is the least painful fat loss tool there is'],
    alt: 'Any hill, or stairs',
    a: P('stand', { thighL: 164, shinL: 190, thighR: 196, shinR: 172, armL: 166, foreL: 150, armR: 192, foreR: 206 }),
    b: P('stand', { thighL: 196, shinL: 172, thighR: 164, shinR: 190, armL: 192, foreL: 206, armR: 166, foreR: 150 })
  },
  intervals: {
    name: 'Bike Intervals', group: 'cardio', prop: null, scene: 'seat', tempo: 900,
    muscles: 'Anaerobic capacity, quads',
    cues: ['Thirty seconds hard, ninety easy', 'Eight to ten rounds',
           'Hard means you cannot talk', 'Easy means you actually recover'],
    alt: 'Hill sprints or a rower',
    a: P('sitUpright', { thighL: 120, shinL: 150, thighR: 76, shinR: 120, armL: 128, foreL: 126, armR: 130, foreR: 128 }),
    b: P('sitUpright', { thighL: 76, shinL: 120, thighR: 120, shinR: 150, armL: 128, foreL: 126, armR: 130, foreR: 128 })
  },
  jumprope: {
    name: 'Jump Rope', group: 'cardio', prop: null, scene: 'floor', tempo: 700,
    muscles: 'Calves, shoulders, coordination',
    cues: ['Small jumps, an inch off the floor', 'Wrists turn the rope, not the arms',
           'Land on the balls of the feet', 'Thirty seconds on, thirty off, to start'],
    alt: 'Rope-less jumps in place',
    a: P('stand', { root: [100, 112], footL: 60, footR: 62, armL: 150, foreL: 110, armR: 152, foreR: 112 }),
    b: P('stand', { root: [100, 100], thighL: 172, shinL: 190, thighR: 174, shinR: 192, footL: 40, footR: 42,
                    armL: 150, foreL: 110, armR: 152, foreR: 112 })
  },
  rower: {
    name: 'Rowing Machine', group: 'cardio', prop: null, scene: 'seat', tempo: 1600,
    muscles: 'Full body conditioning',
    cues: ['Legs, then back, then arms', 'Arms, then back, then legs on the way in',
           'Drive with the legs, the arms are last', 'Keep the stroke rate low and the power high'],
    alt: 'Ski erg, bike, or brisk incline walk',
    a: P('sitUpright', { thighL: 76, shinL: 122, thighR: 78, shinR: 124, torso: 352, armL: 110, foreL: 108, armR: 112, foreR: 110 }),
    b: P('sitUpright', { thighL: 100, shinL: 176, thighR: 102, shinR: 178, torso: 28, head: 20,
                         armL: 150, foreL: 80, armR: 152, foreR: 82 })
  }
};

window.EXERCISES = EXERCISES;
