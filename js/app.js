/* app.js — state, screens, and wiring */
(function () {
  const { ANIMALS, HEROES, emblemSVG, critterSVG } = window.THEMES;
  const { GOALS, buildPlan } = window.PLAN;
  const { FigureDemo } = window.SPFigure;
  const KEY = 'fit28.v1';

  const $ = (s, r) => (r || document).querySelector(s);
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  let state = load();
  let demos = [];
  let tab = 'plan';

  function blank() { return { sex: null, goal: null, equipment: 'gym', progress: {}, started: null }; }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.sex) {
        s.progress = s.progress || {};
        /* anything saved before progress was split by programme comes across */
        if (s.done || s.logs) {
          s.progress[s.sex + '|' + s.goal] = { done: s.done || {}, logs: s.logs || {} };
          delete s.done; delete s.logs;
        }
        return s;
      }
    } catch (e) {}
    return blank();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* the ticked days and logged weights for whichever programme you are on */
  function P() {
    const k = state.sex + '|' + state.goal;
    state.progress = state.progress || {};
    if (!state.progress[k]) state.progress[k] = { done: {}, logs: {} };
    return state.progress[k];
  }

  const themeFor = (i) => state.sex === 'female' ? ANIMALS[i] : HEROES[i];
  const badgeFor = (i, color) => '<span class="badge">' +
    (state.sex === 'female' ? critterSVG(ANIMALS[i].k, color) : emblemSVG(i, color)) + '</span>';

  function killDemos() { demos.forEach(d => d.destroy()); demos = []; }
  function setAccent(c) { document.documentElement.style.setProperty('--accent', c); }

  /* ---------------- character select ---------------- */
  function renderChoose() {
    killDemos();
    $('#shellTop').hidden = true;
    const app = $('#app');
    app.innerHTML = '';

    const tiles = (list, hero) => list.map((t, i) =>
      '<div class="tile" style="--tc:' + t.c + ';--i:' + i + ';--r:' + ((i % 3) - 1) * 1.1 + 'deg">' +
        '<span class="ic">' + (hero ? emblemSVG(i, t.c) : critterSVG(t.k, t.c)) + '</span>' +
        '<span class="nm">' + t.n + '</span></div>').join('');

    const ch = h(`<div class="chooser" id="chooser">
      <div class="lines"></div>
      <div class="lede">Choose your character</div>
      <div class="showcase" id="scHero">${tiles(HEROES, true)}</div>
      <div class="showcase" id="scAnimal">${tiles(ANIMALS, false)}</div>
      ${state.goal ? '<button class="resume" id="resume">Back to my month &middot; ' +
        (GOALS.find(g => g.id === state.goal) || {}).name + ' &rsaquo;</button>' : ''}
      <div class="panes">
        <button class="pane male" data-sex="male">
          <span class="big">MAN</span>
          <span class="say">Twenty eight heroes, twenty eight colours. One for every day of the month.</span>
          <span class="go">Start here</span>
        </button>
        <button class="pane female" data-sex="female">
          <span class="big">WOMAN</span>
          <span class="say">Twenty eight animals, twenty eight colours. One for every day of the month.</span>
          <span class="go">Start here</span>
        </button>
      </div>
    </div>`);
    app.appendChild(ch);

    let cycle = null;
    const show = (sex) => {
      if (ch.dataset.show === sex) return;
      ch.dataset.show = sex || '';
      $('#scHero').classList.toggle('on', sex === 'male');
      $('#scAnimal').classList.toggle('on', sex === 'female');
      clearInterval(cycle); cycle = null;
      if (!sex) { ch.style.removeProperty('--glow'); return; }
      /* the big word wears the colours of the set you are hovering */
      const list = sex === 'male' ? HEROES : ANIMALS;
      let k = 0;
      ch.style.setProperty('--glow', list[0].c);
      cycle = setInterval(() => { k = (k + 1) % list.length; ch.style.setProperty('--glow', list[k].c); }, 420);
    };

    if ($('#resume')) $('#resume').onclick = (ev) => {
      ev.stopPropagation();
      clearInterval(cycle);
      renderShell(); renderPlan();
    };
    ch.querySelectorAll('.pane').forEach(p => {
      p.addEventListener('mouseenter', () => show(p.dataset.sex));
      p.addEventListener('focus', () => show(p.dataset.sex));
      p.addEventListener('click', () => {
        clearInterval(cycle);
        state.sex = p.dataset.sex;
        save();
        renderSetup();
      });
    });
    ch.addEventListener('mouseleave', () => show(null));
    /* touch screens have no hover, so show the set that is being tapped */
    ch.querySelectorAll('.pane').forEach(p =>
      p.addEventListener('touchstart', () => show(p.dataset.sex), { passive: true }));
  }

  /* ---------------- setup screen ---------------- */
  function renderSetup() {
    killDemos();
    setAccent(state.sex === 'female' ? '#E0632F' : '#2B5BA8');
    const swatches = (list) => list.slice(0, 7).map(t => '<i style="background:' + t.c + '"></i>').join('');
    const app = $('#app');
    app.innerHTML = '';
    app.append(h(`
      <div class="wrap">
        <div class="hero">
          <div class="picked">
            <span class="swatches">${swatches(state.sex === 'female' ? ANIMALS : HEROES)}</span>
            <span>${state.sex === 'female' ? '28 animals, one a day' : '28 heroes, one a day'}</span>
            <button class="relink" id="changeSex">change</button>
          </div>
          <h1>${state.sex === 'female' ? 'Good pick.' : 'Good pick.'}<br>Now the hard part.</h1>
          <p>Your goal decides the whole month, the split, the lifts, the rep ranges and how week four plays out. Pick the one you actually want, not the one that sounds hardest.</p>
        </div>

        <div class="step">
          <div class="step-h"><span class="num">1</span><h3>Choose your goal</h3><span class="hint">the whole month changes with this</span></div>
          <div class="opts" id="goalOpts">
            ${GOALS.map(g => `<button class="opt" data-goal="${g.id}"><div class="t">${g.name}</div><div class="d">${g.blurb}</div></button>`).join('')}
          </div>
        </div>

        <div class="step">
          <div class="step-h"><span class="num">2</span><h3>Where are you training</h3><span class="hint">swaps the machine work out</span></div>
          <div class="opts" id="eqOpts">
            <button class="opt" data-eq="gym"><div class="t">Full gym</div><div class="d">Barbells, machines, cables, the lot.</div></button>
            <button class="opt" data-eq="home"><div class="t">Home, dumbbells only</div><div class="d">Everything that needs a machine gets swapped for something you can do with a pair of dumbbells and a bar to hang from.</div></button>
          </div>
        </div>

        <div class="center"><button class="cta" id="build" disabled>Build my month</button></div>

        <div class="note-card">
          <b>On the two tracks.</b> The split between them is about what most people on each track tell you they want to train, nothing more. Any programme here works for anybody, so pick the one you actually want and ignore the label.
        </div>
      </div>`));

    const pick = (sel, attr, key) => {
      app.querySelectorAll(sel + ' .opt').forEach(b => {
        b.setAttribute('aria-pressed', String(state[key] === b.dataset[attr]));
        b.onclick = () => {
          state[key] = b.dataset[attr];
          app.querySelectorAll(sel + ' .opt').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
          $('#build').disabled = !(state.sex && state.goal);
        };
      });
    };
    pick('#goalOpts', 'goal', 'goal');
    pick('#eqOpts', 'eq', 'equipment');
    $('#changeSex').onclick = () => { state.sex = null; save(); renderChoose(); };
    $('#build').disabled = !(state.sex && state.goal);
    $('#build').onclick = () => {
      state.started = state.started || new Date().toISOString().slice(0, 10);
      save(); renderShell(); renderPlan();
    };
    $('#shellTop').hidden = true;
  }

  /* ---------------- shell ---------------- */
  function renderShell() {
    const goal = GOALS.find(g => g.id === state.goal);
    const top = $('#shellTop');
    top.hidden = false;
    top.innerHTML = `<div class="wrap top-in">
      <button class="brand" id="homeBrand" title="Back to the front page"><span class="mark">28</span><span>Month One</span></button>
      <span class="chip">${state.sex === 'female' ? "Women's" : "Men's"} · ${goal.name}${state.equipment === 'home' ? ' · Home' : ''}</span>
      <div class="spacer"></div>
      <div class="tabs">
        <button data-tab="plan" aria-selected="${tab === 'plan'}">Plan</button>
        <button data-tab="lib" aria-selected="${tab === 'lib'}">Moves</button>
      </div>
      <button class="icon-btn" id="homeBtn" title="Front page, nothing is lost">⌂</button>
      <button class="icon-btn" id="themeBtn" title="Light or dark">◐</button>
      <button class="icon-btn" id="resetBtn" title="Wipe everything and start over">↺</button>
    </div>`;
    top.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
      tab = b.dataset.tab; renderShell(); tab === 'plan' ? renderPlan() : renderLibrary();
    });
    const goHome = () => renderChoose();
    $('#homeBtn').onclick = goHome;
    $('#homeBrand').onclick = goHome;
    $('#themeBtn').onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
      try { localStorage.setItem('fit28.theme', dark ? 'light' : 'dark'); } catch (e) {}
    };
    $('#resetBtn').onclick = () => {
      if (!confirm('Wipe everything? Every ticked day and logged weight goes, for all programmes.')) return;
      state = blank();
      save(); renderChoose();
    };
  }

  /* ---------------- plan ---------------- */
  function renderPlan() {
    killDemos();
    const goal = GOALS.find(g => g.id === state.goal);
    const plan = buildPlan(state.sex, state.goal, state.equipment);
    const doneCount = Object.keys(P().done).filter(k => P().done[k]).length;
    const trainDays = plan.days.filter(d => !d.rest).length;
    const pct = Math.round((doneCount / trainDays) * 100) || 0;
    setAccent(state.sex === 'female' ? '#E0632F' : '#2B5BA8');

    const app = $('#app');
    app.innerHTML = '';
    app.append(h(`<div class="wrap">
      <div class="plan-head">
        <div>
          <h2>${goal.name}</h2>
          <p>${goal.blurb}</p>
        </div>
        <div class="ring">
          <svg viewBox="0 0 44 44"><circle class="bg" cx="22" cy="22" r="18" fill="none" stroke-width="5"/>
            <circle class="fg" cx="22" cy="22" r="18" fill="none" stroke-width="5" stroke-linecap="round"
              stroke-dasharray="${(pct / 100 * 113).toFixed(1)} 113"/></svg>
          <span class="lbl"><b>${doneCount}/${trainDays}</b>sessions done</span>
        </div>
      </div>
      <div id="weeks"></div>
      <div class="note-card">
        <b>How to run it.</b> Train on the days as they fall, and if life moves one, shift the rest along rather than skipping it. Add a little weight only when every rep of the last set still looked clean. Soreness is not the goal, showing up twenty eight days in a row is.
      </div>
      <div class="foot">
        Built as a training template, not medical advice. If you have an injury or a condition, clear it with someone qualified first.
      </div>
    </div>`));

    const weeks = $('#weeks');
    for (let w = 0; w < 4; w++) {
      const sec = h(`<section class="week">
        <div class="week-h"><h3>Week ${w + 1}</h3><span class="note">${plan.notes[w]}</span></div>
        <div class="grid"></div></section>`);
      const grid = $('.grid', sec);
      for (let d = 0; d < 7; d++) {
        const i = w * 7 + d;
        const day = plan.days[i];
        const th = themeFor(i);
        const card = h(`<button class="day ${day.rest ? 'rest' : ''} ${P().done[i] ? 'done' : ''}" style="--dc:${th.c}">
          <span class="n">DAY ${i + 1}</span>
          ${badgeFor(i, th.c)}
          <span class="theme">${th.n}</span>
          <span class="colour">${th.w}</span>
          <span class="work">${day.rest ? 'Rest' : day.name}</span>
        </button>`);
        card.onclick = () => openDay(i, plan);
        grid.appendChild(card);
      }
      weeks.appendChild(sec);
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- one day ---------------- */
  function openDay(i, plan) {
    killDemos();
    const day = plan.days[i];
    const th = themeFor(i);
    setAccent(th.c);
    const logs = P().logs[i] || {};

    const sheet = h(`<div class="sheet">
      <div class="sheet-top">
        <div class="wrap"><button class="back">← All 28 days</button></div>
        <div class="wrap sheet-hero">
          <div>
            <div class="eyebrow">Day ${i + 1} · Week ${day.week} · ${th.w}</div>
            <h2>${day.rest ? 'Rest day' : day.name}</h2>
            <div class="sub">${state.sex === 'female' ? critterSVG(th.k, '#ffffff') : emblemSVG(i, '#ffffff')} <span>${th.n}</span>
              ${day.rest ? '' : '<span>·</span><span>' + day.items.length + ' movements</span>'}</div>
          </div>
        </div>
      </div>
      <div class="wrap">
        ${day.rest ? '<div class="note-card" style="margin-top:22px"><b>Nothing scheduled.</b> ' + day.note + '</div>' : '<div class="moves" id="moves"></div>'}
        <div class="done-bar">
          ${day.rest ? '' : '<button class="btn-done" id="markDone">' + (P().done[i] ? '✓ Session logged' : 'Mark this session done') + '</button>'}
          <button class="btn-ghost" id="closeDay">Back to the month</button>
        </div>
      </div>
    </div>`);
    document.body.appendChild(sheet);
    document.body.style.overflow = 'hidden';

    const close = () => {
      killDemos(); sheet.remove(); document.body.style.overflow = '';
      renderPlan();
    };
    $('.back', sheet).onclick = close;
    $('#closeDay', sheet).onclick = close;

    if (!day.rest) {
      const box = $('#moves', sheet);
      day.items.forEach((it, k) => {
        const ex = EXERCISES[it.id];
        if (!ex) return;
        const card = h(`<div class="move">
          <div class="fig-box" data-fig="${it.id}"></div>
          <div class="body">
            <h4>${ex.name}</h4>
            <div class="muscles">${ex.muscles}</div>
            <div class="pres">
              ${it.sets ? '<span><b>' + it.sets + '</b> sets</span>' : ''}
              <span><b>${it.reps}</b>${/^\d/.test(it.reps) && !/(min|s\b|hold)/.test(it.reps) ? ' reps' : ''}</span>
              ${it.rest ? '<span>rest <b>' + it.rest + '</b></span>' : ''}
            </div>
            <ul class="cues">${ex.cues.map(c => '<li>' + c + '</li>').join('')}</ul>
            ${it.swapped ? '<div class="swap"><b>Swapped for your setup.</b> ' + ex.alt + '</div>'
                         : '<div class="swap">No gear? ' + ex.alt + '</div>'}
            <div class="logrow">
              <label for="lg${k}">Weight used</label>
              <input id="lg${k}" type="text" inputmode="decimal" placeholder="e.g. 95 lb" value="${(logs[it.id] || '').replace(/"/g, '&quot;')}">
            </div>
          </div>
        </div>`);
        box.appendChild(card);
        demos.push(new FigureDemo($('.fig-box', card), ex));
        $('input', card).addEventListener('change', (e) => {
          P().logs[i] = P().logs[i] || {};
          P().logs[i][it.id] = e.target.value;
          save();
        });
      });

      $('#markDone', sheet).onclick = (e) => {
        P().done[i] = !P().done[i];
        save();
        e.target.textContent = P().done[i] ? '✓ Session logged' : 'Mark this session done';
      };
    }
    sheet.scrollTop = 0;
  }

  /* ---------------- move library ---------------- */
  function renderLibrary() {
    killDemos();
    setAccent(state.sex === 'female' ? '#E0632F' : '#2B5BA8');
    const groups = [['all', 'Everything'], ['legs', 'Legs'], ['push', 'Push'], ['pull', 'Pull'], ['core', 'Core'], ['cardio', 'Conditioning']];
    const app = $('#app');
    app.innerHTML = '';
    app.append(h(`<div class="wrap">
      <div class="plan-head"><div><h2>Every move, moving</h2>
        <p>The whole library. Each one is drawn from joint angles and animated through the actual rep, so you can check the path before you load the bar.</p></div></div>
      <div class="filters" id="filters">${groups.map(([id, n], i) =>
        '<button data-g="' + id + '" aria-pressed="' + (i === 0) + '">' + n + '</button>').join('')}</div>
      <div class="lib" id="lib"></div>
      <div class="foot">Figures are generated from pose data in this repo, not stock images.</div>
    </div>`));

    const draw = (g) => {
      killDemos();
      const lib = $('#lib');
      lib.innerHTML = '';
      Object.keys(EXERCISES).forEach(id => {
        const ex = EXERCISES[id];
        if (g !== 'all' && ex.group !== g) return;
        const card = h(`<div class="move">
          <div class="fig-box"></div>
          <div class="body"><h4>${ex.name}</h4><div class="muscles">${ex.muscles}</div>
            <ul class="cues">${ex.cues.slice(0, 2).map(c => '<li>' + c + '</li>').join('')}</ul></div>
        </div>`);
        lib.appendChild(card);
        demos.push(new FigureDemo($('.fig-box', card), ex));
      });
    };
    $('#filters').querySelectorAll('button').forEach(b => b.onclick = () => {
      $('#filters').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      draw(b.dataset.g);
    });
    draw('all');
    window.scrollTo(0, 0);
  }

  /* ---------------- boot ---------------- */
  try { const t = localStorage.getItem('fit28.theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) {}
  /* every visit opens on the character select. the month you are running is
     one click away on the button at the bottom. */
  renderChoose();
})();
