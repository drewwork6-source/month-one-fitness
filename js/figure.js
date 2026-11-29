/* figure.js — a small parametric human, drawn in SVG, animated between two poses.
   Every exercise demo on the site is this one renderer fed different joint angles. */

const SEG = {
  torso: 34, headR: 8.5, headGap: 11,
  upper: 23, fore: 21,
  thigh: 29, shin: 29, foot: 11
};

/* angles are degrees, 0 = straight up, 90 = right, 180 = straight down */
function dir(a, len) {
  const r = (a * Math.PI) / 180;
  return [Math.sin(r) * len, -Math.cos(r) * len];
}
function add(p, v) { return [p[0] + v[0], p[1] + v[1]]; }

/* base poses. every exercise pose is one of these plus overrides. */
const BASE = {
  stand: { root: [100, 112], torso: 2, head: 2, armL: 178, foreL: 178, armR: 178, foreR: 178,
           thighL: 179, shinL: 180, footL: 86, thighR: 181, shinR: 180, footR: 86 },
  hinge: { root: [104, 108], torso: 62, head: 36, armL: 176, foreL: 178, armR: 176, foreR: 178,
           thighL: 172, shinL: 186, footL: 86, thighR: 174, shinR: 186, footR: 86 },
  sitUpright: { root: [100, 120], torso: 4, head: 2, armL: 170, foreL: 170, armR: 170, foreR: 170,
           thighL: 96, shinL: 176, footL: 88, thighR: 96, shinR: 176, footR: 88 },
  supineBench: { root: [96, 118], torso: 92, head: 92, armL: 0, foreL: 0, armR: 0, foreR: 0,
           thighL: 150, shinL: 196, footL: 150, thighR: 152, shinR: 196, footR: 150 },
  supineFloor: { root: [96, 150], torso: 92, head: 92, armL: 0, foreL: 0, armR: 0, foreR: 0,
           thighL: 140, shinL: 200, footL: 140, thighR: 142, shinR: 200, footR: 140 },
  hang: { root: [100, 104], torso: 2, head: 2, armL: 6, foreL: 4, armR: 6, foreR: 4,
           thighL: 179, shinL: 180, footL: 140, thighR: 181, shinR: 180, footR: 140 },
  plank: { root: [104, 128], torso: 76, head: 72, armL: 170, foreL: 108, armR: 170, foreR: 108,
           thighL: 256, shinL: 258, footL: 212, thighR: 258, shinR: 258, footR: 212 },
  quad: { root: [106, 124], torso: 84, head: 72, armL: 178, foreL: 180, armR: 178, foreR: 180,
           thighL: 262, shinL: 184, footL: 230, thighR: 264, shinR: 184, footR: 230 }
};

function pose(baseName, over) { return Object.assign({}, BASE[baseName], over || {}); }

function solve(p) {
  const root = p.root;
  const chest = add(root, dir(p.torso, SEG.torso));
  const head = add(chest, dir(p.head, SEG.headGap + SEG.headR));
  const neck = add(chest, dir(p.head, 4));
  const j = { root, chest, head, neck };
  for (const s of ['L', 'R']) {
    j['elbow' + s] = add(chest, dir(p['arm' + s], SEG.upper));
    j['hand' + s] = add(j['elbow' + s], dir(p['fore' + s], SEG.fore));
    j['knee' + s] = add(root, dir(p['thigh' + s], SEG.thigh));
    j['ankle' + s] = add(j['knee' + s], dir(p['shin' + s], SEG.shin));
    j['toe' + s] = add(j['ankle' + s], dir(p['foot' + s], SEG.foot));
  }
  return j;
}

const NUM_KEYS = ['torso','head','armL','foreL','armR','foreR','thighL','shinL','footL','thighR','shinR','footR'];

function lerpPose(a, b, t) {
  const out = { root: [a.root[0] + (b.root[0] - a.root[0]) * t, a.root[1] + (b.root[1] - a.root[1]) * t] };
  for (const k of NUM_KEYS) out[k] = a[k] + (b[k] - a[k]) * t;
  return out;
}

const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}
function line(cls, w, cap) {
  return el('line', { class: cls, 'stroke-width': w, 'stroke-linecap': cap || 'round' });
}
function setLine(n, a, b) {
  n.setAttribute('x1', a[0].toFixed(2)); n.setAttribute('y1', a[1].toFixed(2));
  n.setAttribute('x2', b[0].toFixed(2)); n.setAttribute('y2', b[1].toFixed(2));
}

/* ---- scenery: drawn once, behind the figure ---- */
function scenery(kind) {
  const g = el('g', { class: 'scene' });
  const put = (n) => { g.appendChild(n); return n; };
  const rect = (x, y, w, h, cls, r) => put(el('rect', { x, y, w, h, rx: r == null ? 3 : r, class: cls || 'gear' }));
  switch (kind) {
    case 'floor':
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'bench':
      rect(52, 126, 96, 9);
      rect(66, 135, 7, 37); rect(127, 135, 7, 37);
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'benchLow':
      rect(104, 136, 76, 9);
      rect(140, 145, 7, 27);
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'inclineBench':
      put(el('path', { d: 'M58 160 L150 110 L156 120 L64 170 Z', class: 'gear' }));
      rect(62, 158, 7, 14); rect(140, 118, 7, 54);
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'seat':
      rect(74, 132, 56, 9); rect(98, 141, 8, 31);
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'bar':
      put(el('line', { x1: 36, y1: 24, x2: 164, y2: 24, class: 'gear-line', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      put(el('line', { x1: 40, y1: 24, x2: 40, y2: 8, class: 'gear-line', 'stroke-width': 4 }));
      put(el('line', { x1: 160, y1: 24, x2: 160, y2: 8, class: 'gear-line', 'stroke-width': 4 }));
      break;
    case 'towerHigh':
      rect(166, 18, 12, 154, 'gear', 4);
      put(el('circle', { cx: 172, cy: 26, r: 6, class: 'gear-line-s' }));
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'towerLow':
      rect(166, 60, 12, 112, 'gear', 4);
      put(el('circle', { cx: 172, cy: 148, r: 6, class: 'gear-line-s' }));
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'machineLeg':
      rect(150, 96, 12, 76, 'gear', 4);
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    case 'dipBars':
      rect(74, 140, 7, 32); rect(126, 140, 7, 32);
      put(el('ellipse', { cx: 77.5, cy: 140, rx: 9, ry: 4, class: 'plate-far' }));
      put(el('ellipse', { cx: 129.5, cy: 140, rx: 9, ry: 4, class: 'plate-far' }));
      put(el('line', { x1: 8, y1: 172, x2: 192, y2: 172, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      break;
    default: break;
  }
  return g;
}

/* ---- the demo ---- */
class FigureDemo {
  constructor(host, ex, opts) {
    opts = opts || {};
    this.ex = ex;
    this.speed = opts.speed || 1;
    this.svg = el('svg', { viewBox: '0 0 200 200', class: 'fig', role: 'img',
      'aria-label': ex.name + ' demonstration' });
    if (ex.scene) this.svg.appendChild(scenery(ex.scene));

    const far = el('g', { class: 'far' });
    const near = el('g', { class: 'near' });
    const props = el('g', { class: 'props' });

    this.thighR = line('limb-far', 8); this.shinR = line('limb-far', 7); this.footR = line('limb-far', 5);
    this.armR = line('limb-far', 7); this.foreR = line('limb-far', 6);
    far.append(this.thighR, this.shinR, this.footR, this.armR, this.foreR);

    this.trunk = line('trunk', 17);
    this.headC = el('circle', { r: SEG.headR, class: 'head' });
    this.thighL = line('limb', 9); this.shinL = line('limb', 8); this.footL = line('limb', 5);
    this.armL = line('limb', 8); this.foreL = line('limb', 7);
    near.append(this.trunk, this.thighL, this.shinL, this.footL, this.headC, this.armL, this.foreL);

    if (ex.prop === 'barbell') this.svg.append(props, far, near);
    else this.svg.append(far, near, props);
    this.propsG = props;
    this.buildProps();
    host.appendChild(this.svg);

    this.t = 0; this.raf = null; this.playing = false;
    this.draw(0);
    this.io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? this.play() : this.pause();
    }, { threshold: 0.1 });
    this.io.observe(this.svg);
  }

  buildProps() {
    const kind = this.ex.prop;
    this.prop = {};
    if (kind === 'barbell') {
      this.prop.bar = line('gear-line', 5, 'round');
      this.prop.p1 = el('rect', { width: 6, height: 15, rx: 2, class: 'plate' });
      this.prop.p2 = el('rect', { width: 6, height: 15, rx: 2, class: 'plate' });
      this.propsG.append(this.prop.bar, this.prop.p1, this.prop.p2);
    } else if (kind === 'dumbbell' || kind === 'dumbbell1') {
      this.prop.d1 = el('rect', { width: 20, height: 8, rx: 3, class: 'plate' });
      this.propsG.append(this.prop.d1);
      if (kind === 'dumbbell') {
        this.prop.d2 = el('rect', { width: 20, height: 8, rx: 3, class: 'plate-far' });
        this.propsG.append(this.prop.d2);
      }
    } else if (kind === 'kettlebell') {
      this.prop.k = el('circle', { r: 8, class: 'plate' });
      this.propsG.append(this.prop.k);
    } else if (kind === 'cableHigh' || kind === 'cableLow') {
      this.prop.cable = line('cable', 2, 'round');
      this.prop.grip = el('rect', { width: 16, height: 5, rx: 2, class: 'plate' });
      this.propsG.append(this.prop.cable, this.prop.grip);
    } else if (kind === 'wheel') {
      this.prop.k = el('circle', { r: 9, class: 'gear-line-s' });
      this.propsG.append(this.prop.k);
    }
  }

  drawProps(J) {
    const k = this.ex.prop, P = this.prop;
    const mid = [(J.handL[0] + J.handR[0]) / 2, (J.handL[1] + J.handR[1]) / 2];
    if (k === 'barbell') {
      const a = [mid[0], mid[1] - 24], b = [mid[0], mid[1] + 24];
      setLine(P.bar, a, b);
      P.p1.setAttribute('x', mid[0] - 3); P.p1.setAttribute('y', mid[1] - 23);
      P.p2.setAttribute('x', mid[0] - 3); P.p2.setAttribute('y', mid[1] + 8);
    } else if (k === 'dumbbell' || k === 'dumbbell1') {
      P.d1.setAttribute('x', J.handL[0] - 10); P.d1.setAttribute('y', J.handL[1] - 4);
      if (P.d2) { P.d2.setAttribute('x', J.handR[0] - 10); P.d2.setAttribute('y', J.handR[1] - 4); }
    } else if (k === 'kettlebell') {
      P.k.setAttribute('cx', mid[0]); P.k.setAttribute('cy', mid[1] + 9);
    } else if (k === 'cableHigh' || k === 'cableLow') {
      const anchor = k === 'cableHigh' ? [172, 26] : [172, 148];
      setLine(P.cable, anchor, mid);
      P.grip.setAttribute('x', mid[0] - 8); P.grip.setAttribute('y', mid[1] - 2.5);
    } else if (k === 'wheel') {
      P.k.setAttribute('cx', mid[0]); P.k.setAttribute('cy', mid[1] + 8);
    }
  }

  draw(t) {
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const p = lerpPose(this.ex.a, this.ex.b, e);
    const J = solve(p);
    setLine(this.trunk, J.root, J.chest);
    this.headC.setAttribute('cx', J.head[0].toFixed(2));
    this.headC.setAttribute('cy', J.head[1].toFixed(2));
    for (const s of ['L', 'R']) {
      setLine(this['arm' + s], J.chest, J['elbow' + s]);
      setLine(this['fore' + s], J['elbow' + s], J['hand' + s]);
      setLine(this['thigh' + s], J.root, J['knee' + s]);
      setLine(this['shin' + s], J['knee' + s], J['ankle' + s]);
      setLine(this['foot' + s], J['ankle' + s], J['toe' + s]);
    }
    this.drawProps(J);
  }

  play() {
    if (this.playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.playing = true;
    let last = performance.now();
    const period = (this.ex.tempo || 2600) / this.speed;
    const step = (now) => {
      if (!this.playing) return;
      this.t = (this.t + (now - last) / period) % 2;
      last = now;
      this.draw(this.t <= 1 ? this.t : 2 - this.t);
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  pause() { this.playing = false; if (this.raf) cancelAnimationFrame(this.raf); this.raf = null; }
  destroy() { this.pause(); this.io.disconnect(); }
}

window.SPFigure = { FigureDemo, pose, BASE };
