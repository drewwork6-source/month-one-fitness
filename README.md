# Month One · a 28 day training plan

An interactive four week training plan that runs entirely in the browser. Pick a track and a goal, and you get a themed month where every day has its own colour and character and every exercise animates so you can see the rep before you do it.

**Live:** https://drewwork6-source.github.io/month-one-fitness/

## What it does

- **Two tracks.** The women's track gives each of the 28 days a cute animal and a colour. The men's track gives each day a Marvel character and a colour. The theme colour takes over the whole interface while you are on that day.
- **Five goals.** Tone and define, build muscle, crazy six pack, pure strength, lean athlete. Each one is a genuinely different split, not the same week with a different title.
- **Different programming per track.** The women's programmes carry more glute, hamstring and upper back volume. The men's carry more chest, back, shoulder and arm volume. That split is about what people on each track usually ask for, nothing more, and either programme works for anybody.
- **Every exercise animates.** Around forty movements, each one built from joint angles and played through the actual rep. Nothing is a stock photo.
- **Four week progression.** Week one sets the baseline, weeks two and three add reps and sets, and week four either deloads or peaks depending on the goal.
- **Home mode.** Swaps the machine work for things you can do with a pair of dumbbells and something to hang from.
- **It remembers.** Ticked sessions and the weights you log are saved in your browser.

## How the figures work

There is no image library here. `js/figure.js` holds a small parametric human: a root at the pelvis, a torso, and limbs described as angles. `solve()` walks the chain and turns angles into points, the renderer draws those points as rounded strokes, and the animation interpolates between a start pose and an end pose with an ease.

So an exercise is just two poses:

```js
squat: {
  name: 'Back Squat', prop: 'barbell', scene: 'floor',
  a: P('stand', { armL: 215, foreL: 20 }),
  b: P('stand', { root: [84, 136], torso: 30, thighL: 106, shinL: 200 })
}
```

Add an entry to `js/exercises.js` and it renders, animates and appears in the library with no other work.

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

## Running it locally

```bash
python3 -m http.server 8791
```

Then open http://127.0.0.1:8791.

## A note on the themes

Marvel character names belong to Marvel. They are used here only as labels on the days of a personal training plan, with original artwork. There are no logos, no likenesses and nothing copied.

## A note on the training

This is a template, not medical advice. If you have an injury, a condition, or you are new to lifting, get eyes on your technique from somebody qualified before you load anything heavy.
