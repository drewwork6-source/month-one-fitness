/* figure.js — a parametric human.
   A pose says where the hips, hands and feet are. Two bone inverse kinematics
   works out the knees and elbows, so the bar path, the foot placement and the
   contact with the bench are right by construction rather than by eye. */

const SEG = {
  torso: 34, headR: 8.5, neck: 11,
  upper: 23, fore: 21,
  thigh: 29, shin: 29, foot: 11,
  hipW: 7.5, shoW: 9.5
};
const FLOOR = 172;

function dir(a, len) { const r = (a * Math.PI) / 180; return [Math.sin(r) * len, -Math.cos(r) * len]; }
function add(p, v) { return [p[0] + v[0], p[1] + v[1]]; }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function len(v) { return Math.hypot(v[0], v[1]); }
function norm(v) { const l = len(v) || 1; return [v[0] / l, v[1] / l]; }

/* two bone IK. returns the joint and the reachable end point. */
function ik(root, target, l1, l2, bend) {
  const d0 = sub(target, root);
  let d = len(d0) || 0.001;
  const u = norm(d0);
  const lo = Math.abs(l1 - l2) + 0.01, hi = l1 + l2 - 0.01;
  d = Math.min(Math.max(d, lo), hi);
  const end = [root[0] + u[0] * d, root[1] + u[1] * d];
  const x = (d * d + l1 * l1 - l2 * l2) / (2 * d);
  const hh = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const p = [-u[1], u[0]];
  return {
    joint: [root[0] + u[0] * x + p[0] * hh * bend, root[1] + u[1] * x + p[1] * hh * bend],
    end: end
  };
}

/* ---- pose helper. every exercise is written with these ---- */
function pz(o) {
  const q = {
    hip: o.hip, torso: o.torso == null ? 4 : o.torso,
    head: o.head == null ? (o.torso == null ? 2 : o.torso * 0.45) : o.head,
    handL: o.handL, handR: o.handR || [o.handL[0] - 3, o.handL[1] + 1],
    ankleL: o.ankleL, ankleR: o.ankleR || [o.ankleL[0] - 4, o.ankleL[1]],
    toeL: o.toeL == null ? 92 : o.toeL,
    toeR: o.toeR == null ? (o.toeL == null ? 92 : o.toeL) : o.toeR,
    legBend: o.legBend == null ? -1 : o.legBend,
    armBend: o.armBend == null ? 1 : o.armBend,
    view: o.view || 'side'
  };
  return q;
}

function solve(p) {
  const hip = p.hip;
  const chest = add(hip, dir(p.torso, SEG.torso));
  const head = add(chest, dir(p.head, SEG.neck + SEG.headR));
  const j = { hip, chest, head, view: p.view };
  const front = p.view === 'front';
  for (const s of ['L', 'R']) {
    const sgn = s === 'L' ? 1 : -1;
    const hipPt = front ? [hip[0] + sgn * SEG.hipW, hip[1]] : hip;
    const shoPt = front ? [chest[0] + sgn * SEG.shoW, chest[1]] : chest;
    const legB = front ? (s === 'L' ? -1 : 1) * Math.abs(p.legBend) * (p.legBend < 0 ? 1 : -1) : p.legBend;
    const armB = front ? (s === 'L' ? -1 : 1) * (p.armBend < 0 ? -1 : 1) : p.armBend;
    const leg = ik(hipPt, p['ankle' + s], SEG.thigh, SEG.shin, legB);
    const arm = ik(shoPt, p['hand' + s], SEG.upper, SEG.fore, armB);
    j['hipP' + s] = hipPt; j['shoP' + s] = shoPt;
    j['knee' + s] = leg.joint; j['ankle' + s] = leg.end;
    j['elbow' + s] = arm.joint; j['hand' + s] = arm.end;
    j['toe' + s] = add(leg.end, dir(p['toe' + s], SEG.foot));
  }
  return j;
}

const VEC_KEYS = ['hip', 'handL', 'handR', 'ankleL', 'ankleR'];
const NUM_KEYS = ['torso', 'head', 'toeL', 'toeR'];
function lerpPose(a, b, t) {
  const o = { legBend: a.legBend, armBend: a.armBend, view: a.view };
  for (const k of VEC_KEYS) o[k] = [a[k][0] + (b[k][0] - a[k][0]) * t, a[k][1] + (b[k][1] - a[k][1]) * t];
  for (const k of NUM_KEYS) o[k] = a[k] + (b[k] - a[k]) * t;
  return o;
}

const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs) {
  const n = document.createElementNS(NS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}
function line(cls, w) { return el('line', { class: cls, 'stroke-width': w, 'stroke-linecap': 'round' }); }
function setLine(n, a, b) {
  n.setAttribute('x1', a[0].toFixed(2)); n.setAttribute('y1', a[1].toFixed(2));
  n.setAttribute('x2', b[0].toFixed(2)); n.setAttribute('y2', b[1].toFixed(2));
}

/* ---- scenery ---- */
function scenery(kind) {
  const g = el('g', { class: 'scene' });
  const put = (n) => { g.appendChild(n); return n; };
  const rect = (x, y, w, hgt, cls, r) => put(el('rect', { x: x, y: y, width: w, height: hgt, rx: r == null ? 3 : r, class: cls || 'gear' }));
  const ground = () => put(el('line', { x1: 6, y1: FLOOR, x2: 194, y2: FLOOR, class: 'floor', 'stroke-width': 3, 'stroke-linecap': 'round' }));
  switch (kind) {
    case 'floor': ground(); break;
    case 'bench': rect(44, 126, 104, 9); rect(58, 135, 7, 37); rect(128, 135, 7, 37); ground(); break;
    case 'benchLow': rect(104, 136, 80, 9); rect(142, 145, 7, 27); ground(); break;
    case 'benchBack': rect(14, 136, 84, 9); rect(44, 145, 7, 27); ground(); break;
    case 'inclineBench':
      put(el('path', { d: 'M50 164 L128 100 L136 110 L58 172 Z', class: 'gear' }));
      rect(118, 108, 7, 64); ground(); break;
    case 'seat': rect(70, 132, 62, 9); rect(96, 141, 9, 31); ground(); break;
    case 'bike':
      rect(76, 128, 40, 8); rect(92, 136, 8, 28); rect(148, 92, 7, 54); rect(140, 90, 26, 6);
      put(el('circle', { cx: 138, cy: 152, r: 15, class: 'gear-line-s' }));
      put(el('circle', { cx: 138, cy: 152, r: 3.5, class: 'plate' })); ground(); break;
    case 'seatBack': rect(62, 132, 68, 9); rect(92, 141, 9, 31); rect(56, 90, 9, 46); ground(); break;
    case 'rowRail': rect(52, 150, 118, 6); rect(150, 126, 11, 28); ground(); break;
    case 'bar':
      put(el('line', { x1: 34, y1: 22, x2: 166, y2: 22, class: 'gear-line', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      rect(38, 6, 5, 16); rect(157, 6, 5, 16); break;
    case 'towerOver':
      rect(150, 14, 12, 158); rect(94, 14, 62, 8);
      rect(74, 130, 56, 9); rect(98, 139, 9, 33);
      put(el('circle', { cx: 98, cy: 22, r: 5.5, class: 'gear-line-s' })); ground(); break;
    case 'towerHigh':
      rect(164, 16, 12, 156);
      put(el('circle', { cx: 170, cy: 26, r: 5.5, class: 'gear-line-s' })); ground(); break;
    case 'towerLow':
      rect(164, 86, 12, 86); rect(34, 144, 92, 8); rect(136, 132, 11, 34);
      put(el('circle', { cx: 170, cy: 148, r: 5.5, class: 'gear-line-s' })); ground(); break;
    case 'towerPair':
      rect(10, 30, 11, 142); rect(179, 30, 11, 142);
      put(el('circle', { cx: 15.5, cy: 62, r: 5, class: 'gear-line-s' }));
      put(el('circle', { cx: 184.5, cy: 62, r: 5, class: 'gear-line-s' })); ground(); break;
    case 'legSled':
      rect(16, 108, 10, 64); rect(24, 138, 56, 9);
      put(el('path', { d: 'M112 82 L148 95 L132 133 L96 120 Z', class: 'gear' })); ground(); break;
    case 'dipBars':
      rect(26, 99, 10, 73); rect(30, 92, 116, 6, 'gear', 3);
      rect(22, 88, 10, 70, 'gear'); rect(26, 86, 108, 5, 'gear', 2);
      put(el('ellipse', { cx: 140, cy: 95, rx: 7, ry: 3.5, class: 'plate' })); ground(); break;
    case 'hyper':
      rect(92, 124, 40, 10); rect(108, 134, 8, 38); rect(144, 148, 14, 24); ground(); break;
    default: break;
  }
  return g;
}

/* ---- demo ---- */
class FigureDemo {
  constructor(host, ex, opts) {
    opts = opts || {};
    this.ex = ex;
    this.speed = opts.speed || 1;
    this.front = ex.a.view === 'front';
    this.svg = el('svg', { viewBox: '0 0 200 200', class: 'fig', role: 'img', 'aria-label': ex.name + ' demonstration' });
    if (ex.scene) this.svg.appendChild(scenery(ex.scene));

    const far = el('g', { class: 'far' });
    const near = el('g', { class: 'near' });
    const props = el('g', { class: 'props' });
    const fc = this.front ? 'limb' : 'limb-far';
    const hc = this.front ? 'hand' : 'hand-far';

    this.thighR = line(fc, 9.5); this.shinR = line(fc, 7.5); this.footR = line(fc, 5.5);
    this.armR = line(fc, 7.5); this.foreR = line(fc, 6.5);
    this.handRc = el('circle', { r: 3.4, class: hc });
    far.append(this.thighR, this.shinR, this.footR, this.armR, this.foreR, this.handRc);

    this.trunk = el('path', { class: 'trunk' });
    this.neck = line('trunk-line', 7);
    this.headC = el('circle', { r: SEG.headR, class: 'head' });
    this.thighL = line('limb', 10); this.shinL = line('limb', 8); this.footL = line('limb', 5.5);
    this.armL = line('limb', 8); this.foreL = line('limb', 7);
    this.handLc = el('circle', { r: 3.6, class: 'hand' });
    near.append(this.thighL, this.shinL, this.footL, this.neck, this.trunk, this.headC, this.armL, this.foreL, this.handLc);

    if (ex.prop === 'barbell') this.svg.append(props, far, near);
    else this.svg.append(far, near, props);
    this.propsG = props;
    this.buildProps();
    host.appendChild(this.svg);

    this.t = 0; this.raf = null; this.playing = false;
    this.draw(0);
    this.io = new IntersectionObserver((e) => { for (const x of e) x.isIntersecting ? this.play() : this.pause(); }, { threshold: 0.08 });
    this.io.observe(this.svg);
  }

  buildProps() {
    const k = this.ex.prop, P = this.prop = {};
    const r = (w, hgt, cls) => el('rect', { width: w, height: hgt, rx: 2.5, class: cls || 'plate' });
    if (k === 'barbell') {
      P.bar = line('gear-line', 4.5);
      P.p1 = r(6, 17); P.p2 = r(6, 17);
      this.propsG.append(P.bar, P.p1, P.p2);
    } else if (k === 'dumbbell' || k === 'dumbbell1') {
      /* side on, a dumbbell is a bar with two ends. head on, it is a small block. */
      const w = this.front ? 10 : 19, hgt = this.front ? 15 : 7.5;
      P.dw = w; P.dh = hgt;
      P.d1 = r(w, hgt);
      this.propsG.append(P.d1);
      if (k === 'dumbbell') { P.d2 = r(w, hgt, this.front ? 'plate' : 'plate-far'); this.propsG.append(P.d2); }
    } else if (k === 'kettlebell') {
      P.k = el('path', { class: 'plate', d: '' });
      this.propsG.append(P.k);
    } else if (k === 'wheel') {
      P.k = el('circle', { r: 9, class: 'gear-line-s' });
      P.k2 = line('gear-line', 3);
      this.propsG.append(P.k2, P.k);
    } else if (k === 'cableHigh' || k === 'cableLow' || k === 'cableOver') {
      P.c = line('cable', 2); P.g = r(15, 5);
      this.propsG.append(P.c, P.g);
    } else if (k === 'cablePair') {
      P.c1 = line('cable', 2); P.c2 = line('cable', 2);
      this.propsG.append(P.c1, P.c2);
    }
  }

  drawProps(J) {
    const k = this.ex.prop, P = this.prop;
    if (!k) return;
    const mid = [(J.handL[0] + J.handR[0]) / 2, (J.handL[1] + J.handR[1]) / 2];
    if (k === 'barbell') {
      setLine(P.bar, [mid[0], mid[1] - 25], [mid[0], mid[1] + 25]);
      P.p1.setAttribute('x', mid[0] - 3); P.p1.setAttribute('y', mid[1] - 24);
      P.p2.setAttribute('x', mid[0] - 3); P.p2.setAttribute('y', mid[1] + 7);
    } else if (k === 'dumbbell' || k === 'dumbbell1') {
      const place = (n, p) => { n.setAttribute('x', p[0] - P.dw / 2); n.setAttribute('y', p[1] - P.dh / 2); };
      place(P.d1, J.handL);
      if (P.d2) place(P.d2, J.handR);
    } else if (k === 'kettlebell') {
      const x = mid[0], y = mid[1];
      P.k.setAttribute('d', 'M' + (x - 5) + ' ' + y + ' q0 -6 5 -6 q5 0 5 6 a9 9 0 1 1 -10 0 Z');
    } else if (k === 'wheel') {
      P.k.setAttribute('cx', mid[0] + 2); P.k.setAttribute('cy', FLOOR - 9);
      setLine(P.k2, J.handL, [mid[0] + 2, FLOOR - 9]);
    } else if (k === 'cableHigh' || k === 'cableLow' || k === 'cableOver') {
      const anchor = k === 'cableHigh' ? [170, 26] : k === 'cableLow' ? [170, 148] : [98, 22];
      setLine(P.c, anchor, mid);
      P.g.setAttribute('x', mid[0] - 7.5); P.g.setAttribute('y', mid[1] - 2.5);
    } else if (k === 'cablePair') {
      setLine(P.c1, [15.5, 62], J.handL);
      setLine(P.c2, [184.5, 62], J.handR);
    }
  }

  draw(t) {
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const J = solve(lerpPose(this.ex.a, this.ex.b, e));

    /* torso as a tapered body, hips narrow, shoulders wide */
    const axis = norm(sub(J.chest, J.hip));
    const perp = [-axis[1], axis[0]];
    const hw = SEG.hipW, sw = SEG.shoW;
    const pts = [
      [J.hip[0] + perp[0] * hw, J.hip[1] + perp[1] * hw],
      [J.chest[0] + perp[0] * sw, J.chest[1] + perp[1] * sw],
      [J.chest[0] - perp[0] * sw, J.chest[1] - perp[1] * sw],
      [J.hip[0] - perp[0] * hw, J.hip[1] - perp[1] * hw]
    ];
    this.trunk.setAttribute('d', 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z');
    setLine(this.neck, J.chest, [J.chest[0] + (J.head[0] - J.chest[0]) * 0.55, J.chest[1] + (J.head[1] - J.chest[1]) * 0.55]);
    this.headC.setAttribute('cx', J.head[0].toFixed(2));
    this.headC.setAttribute('cy', J.head[1].toFixed(2));

    for (const s of ['L', 'R']) {
      setLine(this['thigh' + s], J['hipP' + s], J['knee' + s]);
      setLine(this['shin' + s], J['knee' + s], J['ankle' + s]);
      setLine(this['foot' + s], J['ankle' + s], J['toe' + s]);
      setLine(this['arm' + s], J['shoP' + s], J['elbow' + s]);
      setLine(this['fore' + s], J['elbow' + s], J['hand' + s]);
      const c = s === 'L' ? this.handLc : this.handRc;
      c.setAttribute('cx', J['hand' + s][0].toFixed(2));
      c.setAttribute('cy', J['hand' + s][1].toFixed(2));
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

window.SPFigure = { FigureDemo, pz, FLOOR };
