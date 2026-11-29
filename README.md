# Month One · a 28 day training plan

An interactive four week training plan that runs entirely in the browser. Pick a track and a goal, and you get a themed month where every day has its own colour and character and every exercise animates so you can see the rep before you do it.

**Live:** https://drewwork6-source.github.io/month-one-fitness/

## What it does

- **Character select.** It opens on two choices, Man and Woman. Hover over one and the whole screen fills with that track's roster, 28 heroes or 28 animals, each in its own colour, while the other side falls away.
- **Cel animation artwork.** The front page is drawn the way animation line art is: heavy ink outlines, one flat colour, one hard highlight, radial action lines and a screentone wash. The animals are chibi faces with big eyes, built from ten archetypes, and the heroes are inked emblems. All of it is generated SVG, no image files.
- **Two tracks.** The women's track gives each of the 28 days a cute animal and a colour. The men's track gives each day a Marvel character and a colour. The theme colour takes over the whole interface while you are on that day.
- **Five goals.** Tone and define, build muscle, crazy six pack, pure strength, lean athlete. Each one is a genuinely different split, not the same week with a different title.
- **Different programming per track.** The women's programmes carry more glute, hamstring and upper back volume. The men's carry more chest, back, shoulder and arm volume. That split is about what people on each track usually ask for, nothing more, and either programme works for anybody.
- **Every exercise animates.** Around forty movements, each one built from joint angles and played through the actual rep. Nothing is a stock photo.
- **Four week progression.** Week one sets the baseline, weeks two and three add reps and sets, and week four either deloads or peaks depending on the goal.
- **Home mode.** Swaps the machine work for things you can do with a pair of dumbbells and something to hang from.
- **It remembers.** Ticked sessions and the weights you log are saved in your browser.

## How the figures work

There are no images in this repo. `js/figure.js` holds a parametric human, and a pose says only where the hips, the hands and the feet are. Two bone inverse kinematics then solves the knees and the elbows, which means the bar path, the foot placement and the contact with the bench come out right by construction instead of by eye.

So an exercise is a start pose and an end pose:

```js
squat: {
  name: 'Back Squat', prop: 'barbell', scene: 'floor',
  a: Z({ hip: [100, 112], torso: 5,  handL: [96, 72],  ankleL: [100, 170] }),
  b: Z({ hip: [86, 140],  torso: 34, handL: [100, 104], ankleL: [100, 170] })
}
```

The feet stay planted at y=170 in both poses, so the legs fold correctly on the way down with no guesswork. Add an entry to `js/exercises.js` and it renders, animates, picks up its equipment and appears in the library.

Poses can be written from the side or, with `view: 'front'`, head on, which is the only honest way to draw a lateral raise or a cable fly.

## Files

| File | What is in it |
|---|---|
| `index.html` | The shell. Everything else is loaded from here. |
| `css/styles.css` | Tokens, light and dark themes, layout. |
| `js/figure.js` | The parametric figure, the scenery, the animation loop. |
| `js/exercises.js` | The movement library. Poses, cues, muscles, home alternatives. |
| `js/themes.js` | The 28 animals and the 28 characters, with their colours. |
| `js/programs.js` | The ten programmes and the four week progression. |
| `js/app.js` | State, screens, saving to local storage. |

No build step, no dependencies, no framework. Open `index.html` and it runs.

## On a phone

Built for it, and checked at 375px and 320px with no horizontal scroll anywhere. The character select stacks, and because a phone has no hover, each half simply shows its own roster rather than waiting for a hover that never comes. The month runs two days across, the day view puts the animation above the sets and reps, and the move library is one card wide.

## Running it locally

```bash
python3 -m http.server 8791
```

Then open http://127.0.0.1:8791.

## A note on the training

This is a template, not medical advice. If you have an injury, a condition, or you are new to lifting, get eyes on your technique from somebody qualified before you load anything heavy.
