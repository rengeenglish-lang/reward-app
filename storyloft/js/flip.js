/**
 * Flipper: a book you can turn by hand, drawn with WebGL.
 *
 * Every turning page is a fine mesh rolled around a cylinder. The cylinder is placed so that the point of
 * paper the reader grabbed stays under their finger, and it shrinks when it would pull paper out of the spine,
 * so a finished turn lies exactly where the next still page is drawn. Nothing is swapped, so nothing flickers.
 *
 * Page coordinates: the spine is x = 0, the outer edge is x = W, y runs down from 0 to H, z rises to the reader.
 * All lengths are device pixels. Turning back in a two-page book is the same turn, mirrored.
 */
const PI = Math.PI;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Where the fold lies when the edge point C has been carried to P. Exported for tests. */
export function solveFold(C, P, W, H, maxR) {
  // Paper cannot stretch: P stays as close to both ends of the spine as C was.
  let { x, y } = P;
  for (let pass = 0; pass < 4; pass++) for (const sy of [0, H]) {
    const reach = Math.hypot(C.x, C.y - sy), far = Math.hypot(x, y - sy);
    if (far > reach) { x *= reach / far; y = sy + (y - sy) * (reach / far); }
  }
  const dx = C.x - x, dy = C.y - y, L = Math.hypot(dx, dy);
  if (L < 0.01) return { nx: 1, ny: 0, c: W + 1, R: maxR, L: 0 };
  const nx = dx / L, ny = dy / L;
  const nC = nx * C.x + ny * C.y;
  const room = Math.max(0, nC - Math.max(0, ny * H)); // furthest the fold may travel before reaching the spine
  const R = clamp((2 * room - L) / PI, 0.0002, maxR);
  let D;
  if (L >= PI * R) D = (L + PI * R) / 2;
  else { let lo = 0, hi = PI * R; for (let i = 0; i < 26; i++) { D = (lo + hi) / 2; if (D - R * Math.sin(D / R) < L) lo = D; else hi = D; } }
  D = Math.min(D, room);
  return { nx, ny, c: nC - D, R, L };
}

const PAGE_VS = `
precision highp float;
attribute vec2 a;
uniform vec2 uPage, uView, uAt; uniform vec4 uFold; uniform float uZoom, uSide, uLift, uFocal, uRigid;
varying vec2 vUv; varying float vD; varying float vX;
void main(){
  vec2 p = a * uPage; float z = 0.0; vD = -1.0;
  if (uRigid >= 0.0) { z = p.x * sin(uRigid); p.x *= cos(uRigid); }
  else {
    float R = uFold.w, d = dot(uFold.xy, p) - uFold.z; vD = d;
    if (d > 0.0) {
      float s;
      if (d < 3.14159265 * R) { s = R * sin(d / R); z = R * (1.0 - cos(d / R)); }
      else { s = 3.14159265 * R - d; z = 2.0 * R; }
      p += uFold.xy * (s - d);
    }
  }
  vUv = a; vX = p.x;
  p.x *= uSide;
  vec2 s = uAt + p * uZoom - uView * 0.5;
  float zz = z * uZoom + uLift, w = 1.0 - z * uZoom / uFocal;
  gl_Position = vec4(s.x / uView.x * 2.0, -s.y / uView.y * 2.0, (0.5 - zz / uFocal) * w, w);
}`;
const PAGE_FS = `
precision highp float;
uniform sampler2D uFront, uBack; uniform vec2 uHas; uniform vec4 uFold; uniform vec2 uPage;
uniform float uSide, uRigid, uGutter, uGhost, uFade; uniform vec3 uTint;
varying vec2 vUv; varying float vD; varying float vX;
const vec3 PAPER = vec3(0.992, 0.988, 0.976);
void main(){
  float th = 0.0;
  if (uRigid >= 0.0) th = uRigid; else if (vD > 0.0) th = min(vD / uFold.w, 3.14159265);
  bool back = th > 1.46; // a little early, so the facets of the mesh do not show along the bend
  vec2 rightUv = vUv, leftUv = vec2(1.0 - vUv.x, vUv.y);
  vec3 col;
  if (!back) col = mix(PAPER, texture2D(uFront, uSide > 0.0 ? rightUv : leftUv).rgb, uHas.x);
  else if (uGhost > 0.5) col = mix(PAPER, texture2D(uFront, rightUv).rgb, 0.1 * uHas.x);
  else col = mix(PAPER, texture2D(uBack, uSide > 0.0 ? leftUv : rightUv).rgb, uHas.y);
  float s = sin(th), light;
  if (!back) light = 1.0 - 0.30 * s * s;
  else light = 1.0 - 0.30 * pow(s, 1.6) + 0.05 * exp(-pow((th - 2.45) / 0.28, 2.0)) * (uRigid >= 0.0 ? 0.0 : 1.0);
  float g = vUv.x;
  light *= 1.0 - uGutter * (0.34 * exp(-g * 26.0) + 0.10 * exp(-g * 7.0));
  float a = 1.0 - uFade * smoothstep(0.0, -0.75 * uPage.x, vX);
  gl_FragColor = vec4(col * uTint * light * a, a);
}`;
const FLAT_VS = `
precision highp float;
attribute vec2 a;
uniform vec4 uRect; uniform vec2 uView, uAt; uniform float uZoom, uSide, uLift, uFocal;
varying vec2 vP;
void main(){
  vP = mix(uRect.xy, uRect.zw, a);
  vec2 s = uAt + vec2(vP.x * uSide, vP.y) * uZoom - uView * 0.5;
  gl_Position = vec4(s.x / uView.x * 2.0, -s.y / uView.y * 2.0, 0.5 - uLift / uFocal, 1.0);
}`;
// kind 0: soft shadow of a box. 1: shadow of the curl. 2: the cut edges of the pages underneath.
const FLAT_FS = `
precision highp float;
uniform int uKind; uniform vec4 uBox, uFold; uniform vec2 uPage; uniform float uSoft, uAlpha; uniform vec3 uTint;
varying vec2 vP;
float box(vec2 p, vec4 b){ vec2 c = (b.xy + b.zw) * 0.5, h = abs(b.zw - b.xy) * 0.5; return length(max(abs(p - c) - h, 0.0)); }
void main(){
  float k;
  if (uKind == 2) {
    float x = (vP.x - uBox.x) / max(uBox.z - uBox.x, 0.001);
    float line = 0.5 + 0.5 * sin((vP.x - uBox.x) * uSoft);
    vec3 col = mix(vec3(0.93, 0.915, 0.88), vec3(0.74, 0.715, 0.67), line * 0.6 + x * 0.35);
    gl_FragColor = vec4(col * uTint, 1.0); return;
  }
  if (uKind == 0) k = box(vP, uBox) / uSoft;
  else {
    float R = uFold.w, s = dot(uFold.xy, vP) - uFold.z, d, e = 0.0;
    if (s <= 0.0) d = 3.14159265 * R - s;
    else if (s < R) d = 3.14159265 * R - R * asin(s / R);
    else { d = 1.5707963 * R; e = s - R; }
    vec2 q = vP + uFold.xy * (d - s + e);
    q -= uFold.xy * e;
    k = (box(q, vec4(0.0, 0.0, uPage)) + e) / uSoft;
  }
  gl_FragColor = vec4(0.0, 0.0, 0.0, uAlpha * exp(-k * k * 2.2) );
}`;

export class Flipper {
  /**
   * @param canvas  the element to draw in; the book fills it
   * @param source  { count, aspect, render(page, w, h, gate) -> Promise<canvas> }
   * @param opts    { onChange, onTurn, onEnd, onTapMiddle, onZoom, inset: { x, top, bottom }, layout, wheel }
   */
  constructor(canvas, source, opts = {}) {
    Object.assign(this, { canvas, source, opts, t: 0, zoom: 1, pan: { x: 0, y: 0 }, flip: null, pending: 0, tint: [1, 1, 1], layout: opts.layout || 'auto' });
    this.tex = new Map(); this.queue = []; this.held = []; this.pointers = new Map();
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, depth: true });
    if (this.gl) this.setup(); else this.ctx = canvas.getContext('2d');
    this.off = new AbortController();
    const on = (el, name, fn, extra) => el.addEventListener(name, fn, { signal: this.off.signal, ...extra });
    on(canvas, 'webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    on(canvas, 'webglcontextrestored', () => { this.lost = false; this.setup(); this.tex.clear(); this.ensure(); this.draw(); });
    on(canvas, 'pointerdown', (e) => this.down(e));
    on(canvas, 'pointermove', (e) => this.move(e));
    on(canvas, 'pointerup', (e) => this.up(e));
    on(canvas, 'pointercancel', (e) => this.up(e, true));
    on(canvas, 'pointerleave', () => this.peek(null));
    if (opts.wheel !== false) on(canvas, 'wheel', (e) => this.wheel(e), { passive: false });
    this.watch = new ResizeObserver(() => this.resize());
    this.watch.observe(canvas);
    this.resize();
  }

  destroy() {
    this.dead = true; this.off.abort(); this.watch.disconnect(); cancelAnimationFrame(this.raf); clearTimeout(this.sharpen);
    this.queue = []; this.release();
    if (this.gl) { for (const x of this.tex.values()) this.gl.deleteTexture(x.tex); this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
    this.tex.clear();
  }

  // ---- the book's shape -------------------------------------------------------------------------------------
  get last() { return this.double ? Math.floor(this.source.count / 2) : this.source.count - 1; }
  get page() { return this.double ? Math.max(1, this.t * 2) : this.t + 1; }
  get pages() { return this.pair(this.t).filter(Boolean); }
  pair(t) {
    const n = this.source.count;
    if (!this.double) return [0, t + 1];
    return [t > 0 ? t * 2 : 0, t * 2 + 1 <= n ? t * 2 + 1 : 0];
  }
  turnOf(page) { return clamp(this.double ? Math.floor(page / 2) : page - 1, 0, this.last); }
  shift(t) {
    if (!this.double) return -this.W / 2;
    const [l, r] = this.pair(t);
    return l && r ? 0 : l ? this.W / 2 : -this.W / 2;
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || !r.height || this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5), page = this.W ? this.page : 0;
    this.dpr = dpr;
    const vw = Math.round(r.width * dpr), vh = Math.round(r.height * dpr);
    if (this.canvas.width !== vw || this.canvas.height !== vh) { this.canvas.width = vw; this.canvas.height = vh; }
    this.vw = vw; this.vh = vh;
    // The canvas may run under toolbars, so that a rising page is never cut off; the insets keep the still book clear of them.
    const { x: px, top, bottom } = { x: 18, top: 18, bottom: 18, ...this.opts.inset }, a = this.source.aspect;
    this.cy = Math.round((top * dpr + vh - bottom * dpr) / 2);
    const fit = (across) => { const h = Math.max(20, Math.min(vh - (top + bottom) * dpr, (vw - px * 2 * dpr) / across / a)); return [Math.max(2, 2 * Math.round(h * a / 2)), Math.max(2, 2 * Math.round(h / 2))]; };
    const one = fit(1), two = fit(2);
    // Two pages unless they would come out much smaller than one page would, or the pages are already wide.
    const auto = a < 1.15 && two[1] > one[1] * 0.72;
    const was = this.double, double = this.source.count > 1 && (this.layout === 'double' || (this.layout === 'auto' && auto));
    if (this.flip) this.finish(true);
    this.double = double;
    [this.W, this.H] = double ? two : one;
    if (page) this.t = this.turnOf(page);
    if (page && (page !== this.page || was !== double)) this.opts.onChange?.(this);
    this.clampPan(); this.ensure(); this.draw();
  }

  setLayout(layout) { this.layout = layout; this.resize(); this.opts.onChange?.(this); }
  setTint(tint) { this.tint = tint; this.draw(); }

  // ---- page pictures ----------------------------------------------------------------------------------------
  visible() {
    const set = new Set(this.pair(this.t));
    if (this.flip) for (const p of [this.flip.front, this.flip.back, ...this.flip.under]) set.add(p);
    set.delete(0); return set;
  }
  ensure() {
    if (this.dead || !this.W) return;
    const max = this.gl && !this.lost ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 4096;
    const grow = Math.min(this.zoom, Math.min(max, 4096) / Math.max(this.W, this.H));
    const here = this.flip ? this.flip.to : this.t, want = new Map();
    const add = (t, scale) => { if (t >= 0 && t <= this.last) for (const p of this.pair(t)) if (p && !want.has(p)) want.set(p, Math.round(this.W * scale)); };
    add(this.t, grow); add(here, grow); add(here + 1, 1); add(here - 1, 1); add(here + 2, 1); add(here - 2, 1);
    this.want = want;
    this.queue = [...want].filter(([p, w]) => { const x = this.tex.get(p); return !x || (this.visible().has(p) ? Math.abs(x.w - w) > 1 : x.w < w - 1); });
    for (const [p, x] of this.tex) if (!want.has(p) && !this.visible().has(p)) { if (this.gl) this.gl.deleteTexture(x.tex); this.tex.delete(p); }
    this.pump();
  }
  async pump() {
    if (this.working || this.dead) return;
    this.working = true;
    try {
      while (this.queue.length && !this.dead) {
        const [page, w] = this.queue.shift(), h = Math.round(w * this.H / this.W);
        let pic;
        // Keep the thread free while paper is moving, unless the page being drawn is one the reader can see.
        const gate = (go) => { if (this.dead) return; if (this.moving && !this.visible().has(page)) this.held.push(go); else go(); };
        await new Promise(gate);
        try { pic = await this.source.render(page, w, h, gate); } catch (error) { if (this.dead) return; console.error(`Page ${page} could not be drawn`, error); pic = this.sorry(w, h, page); }
        if (this.dead) return;
        await new Promise(gate);
        if (this.dead || !this.want.has(page)) continue;
        this.upload(page, pic, w, h);
        this.draw();
      }
    } finally { this.working = false; }
  }
  release() { const go = this.held; this.held = []; for (const fn of go) fn(); }
  sorry(w, h, page) {
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d');
    x.fillStyle = '#fdfcf9'; x.fillRect(0, 0, w, h); x.fillStyle = '#4c5b6b'; x.textAlign = 'center'; x.font = `600 ${w / 20}px sans-serif`;
    x.fillText(`Page ${page} could not be drawn`, w / 2, h / 2); return c;
  }
  upload(page, pic, w, h) {
    const old = this.tex.get(page), entry = { w, h, born: old ? old.born : performance.now() };
    if (this.gl) {
      const gl = this.gl;
      if (this.lost) return;
      entry.tex = old?.tex || gl.createTexture();
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, entry.tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic);
      pic.width = pic.height = 0; // hand the memory back at once: iPads run out otherwise
    } else entry.pic = pic;
    this.tex.set(page, entry);
    const waiting = this.waiters; this.waiters = []; waiting?.forEach((fn) => fn());
  }
  /** Resolves when the pages of turn t are drawn, or after ms. */
  ready(t, ms) {
    const done = () => this.pair(t).every((p) => !p || this.tex.has(p));
    return new Promise((resolve) => {
      const end = performance.now() + ms; setTimeout(resolve, ms);
      const check = () => { if (done() || performance.now() > end || this.dead) resolve(); else (this.waiters ||= []).push(check); };
      check();
    });
  }

  // ---- turning ----------------------------------------------------------------------------------------------
  begin(to, grabY) {
    const from = this.t;
    if (to === from || to < 0 || to > this.last) return null;
    const forward = to > from, rewind = !this.double && !forward; // one page wide: going back replays the turn in reverse
    const [al, ar] = this.pair(from), [bl, br] = this.pair(to), W = this.W;
    const f = { from, to, dir: this.double && !forward ? -1 : 1, rewind, C: { x: W, y: grabY ?? this.H }, speed: 1 };
    if (!this.double) { f.front = rewind ? br : ar; f.back = 0; f.under = [0, rewind ? ar : br]; }
    else if (forward) { f.front = ar; f.back = bl; f.under = [al, br]; }
    else { f.front = al; f.back = br; f.under = [bl, ar]; }
    // Covers are stiff board. They swing instead of curling.
    f.rigid = this.double && (Math.min(from, to) === 0 || (Math.max(from, to) === this.last && !this.pair(this.last)[1]));
    f.home = rewind ? -W : W; f.goal = -f.home;
    f.P = { x: f.home, y: f.C.y };
    this.flip = f; this.ensure();
    return f;
  }
  /** Let the page travel to its goal on its own. */
  travel(f, ms = 820) {
    f.mode = 'auto'; f.peeking = false; f.P0 = { ...f.P }; f.e = 0; f.commit = true;
    f.ms = ms * clamp(Math.abs(f.goal - f.P.x) / (2 * this.W), 0.35, 1);
    f.rise = (f.C.y > this.H / 2 ? -1 : 1) * this.H * 0.17;
    this.opts.onTurn?.(this.pending ? 0.6 : 1);
    this.run();
  }
  spring(f, commit, vx = 0) {
    f.mode = 'spring'; f.commit = commit; f.v = { x: vx, y: 0 }; f.aim = { x: commit ? f.goal : f.home, y: f.C.y };
    if (commit) this.opts.onTurn?.(0.8);
    this.run();
  }
  turn(step) {
    if (this.drag) return;
    const f = this.flip;
    if (f && !f.peeking && f.mode) {
      if (f.commit && Math.abs(this.pending + step) <= 4) { this.pending += step; f.speed = 2.4; }
      return;
    }
    const to = this.t + step;
    if (to > this.last) { this.peek(null); this.opts.onEnd?.(); return; }
    if (to < 0) return;
    if (this.reduced.matches) { this.flip = null; this.t = to; this.arrived(); return; }
    if (f && f.to === to) return this.travel(f);
    this.flip = null;
    const next = this.begin(to); if (next) { next.speed = this.pending ? 1.7 : 1; this.travel(next); }
  }
  next() { this.turn(1); }
  prev() { this.turn(-1); }
  async goTo(page, animate = true) {
    const to = this.turnOf(page);
    if (this.flip) this.finish(true);
    this.pending = 0; this.drag = null;
    if (to === this.t) return;
    if (!animate || this.reduced.matches) { this.t = to; this.arrived(); return; }
    const f = this.begin(to); f.mode = 'wait'; f.commit = true;
    await this.ready(to, 700);
    if (this.flip === f && !this.dead) this.travel(f);
  }
  finish(quiet) {
    const f = this.flip; if (!f) return;
    this.flip = null; this.moving = false;
    if (f.commit) { this.t = f.to; this.arrived(quiet); } else { this.ensure(); this.draw(); }
    this.release();
  }
  arrived(quiet) {
    this.ensure(); this.draw(); this.opts.onChange?.(this);
    if (!quiet && this.pending) { const s = Math.sign(this.pending); this.pending -= s; this.turn(s); }
  }
  run() { this.moving = true; if (!this.ticking) { this.ticking = true; this.then = performance.now(); this.raf = requestAnimationFrame((n) => this.tick(n)); } }
  tick(now) {
    this.ticking = false;
    if (this.dead) return;
    const dt = clamp(now - this.then, 1, 34), f = this.flip, W = this.W; this.then = now;
    if (!f || !['auto', 'spring'].includes(f.mode)) { this.moving = !!this.drag; if (!this.moving) this.release(); this.draw(); return; }
    let done = false;
    if (f.mode === 'auto') {
      f.e = Math.min(1, f.e + dt / f.ms * f.speed);
      const e = ease(f.e);
      f.P.x = f.P0.x + (f.goal - f.P0.x) * e;
      f.P.y = f.P0.y + (f.C.y - f.P0.y) * e + f.rise * Math.sin(PI * e);
      done = f.e >= 1;
    } else {
      const k = 130 * f.speed, damp = 2 * Math.sqrt(k);
      for (let i = 0; i < 4; i++) {
        const h = dt / 4000;
        for (const a of ['x', 'y']) { f.v[a] += (k * (f.aim[a] - f.P[a]) - damp * f.v[a]) * h; f.P[a] += f.v[a] * h; }
      }
      if (Math.abs(f.P.x) >= W) { f.P.x = clamp(f.P.x, -W, W); if (f.v.x * f.P.x > 0) f.v.x = 0; }
      done = Math.hypot(f.aim.x - f.P.x, f.aim.y - f.P.y) < 0.6 && Math.hypot(f.v.x, f.v.y) < 30;
      if (done && f.peeking && f.aim.peek) { f.mode = 'rest'; f.v = null; this.moving = false; this.release(); this.draw(); return; }
    }
    if (done) { this.finish(); if (!this.flip) return; }
    this.draw(); this.run();
  }

  // ---- hands ------------------------------------------------------------------------------------------------
  at(e) {
    const r = this.canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * this.dpr, y = (e.clientY - r.top) * this.dpr;
    return { sx: x, sy: y, x: (x - this.vw / 2 - this.pan.x) / this.zoom, y: (y - this.cy - this.pan.y) / this.zoom + this.H / 2 };
  }
  down(e) {
    if (e.button > 0) return;
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* the pointer has already gone */ }
    const p = this.at(e); this.pointers.set(e.pointerId, p);
    if (this.pointers.size === 2) { this.dropDrag(); const [a, b] = [...this.pointers.values()]; this.pinch = { d: Math.hypot(a.sx - b.sx, a.sy - b.sy), zoom: this.zoom, mx: (a.sx + b.sx) / 2, my: (a.sy + b.sy) / 2 }; return; }
    if (this.pointers.size > 2) return;
    this.drag = { id: e.pointerId, p, time: e.timeStamp, path: [{ t: e.timeStamp, x: p.sx }], pan: { ...this.pan }, was: this.flip && !this.flip.peeking ? { mode: this.flip.mode, P: { ...this.flip.P } } : null };
  }
  move(e) {
    const p = this.at(e);
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
    if (this.pinch && this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()], mx = (a.sx + b.sx) / 2, my = (a.sy + b.sy) / 2;
      this.pan.x += mx - this.pinch.mx; this.pan.y += my - this.pinch.my; this.pinch.mx = mx; this.pinch.my = my;
      this.setZoom(this.pinch.zoom * Math.hypot(a.sx - b.sx, a.sy - b.sy) / Math.max(20, this.pinch.d), mx, my);
      return;
    }
    const d = this.drag;
    if (!d) { if (e.pointerType === 'mouse' && !this.pointers.size) this.hover(p); return; }
    if (d.id !== e.pointerId) return;
    // Timed by when the finger moved, not by when a busy tablet got round to telling us.
    d.path.push({ t: e.timeStamp, x: p.sx }); while (d.path.length > 2 && e.timeStamp - d.path[0].t > 110) d.path.shift();
    const dx = p.sx - d.p.sx, dy = p.sy - d.p.sy;
    if (!d.live) {
      if (Math.hypot(dx, dy) < 7 * this.dpr) return;
      d.live = true;
      if (this.zoom > 1.01 && !d.was) d.panning = true;
      else if (d.was && d.was.mode !== 'wait') { const f = this.flip; if (f) { d.f = f; d.P0 = { ...f.P }; } else d.dead = true; }
      else if (d.was) d.dead = true;
      else {
        const to = this.t + (dx < 0 ? 1 : -1);
        if (this.flip) this.flip = null;
        const y = clamp(d.p.y, 0, this.H);
        d.f = Math.abs(dx) > Math.abs(dy) * 0.6 ? this.begin(to, y) : null;
        if (d.f) d.P0 = { ...d.f.P }; else d.dead = true;
      }
      if (d.f) {
        const f = d.f; f.mode = 'hand'; f.commit = false; this.pending = 0;
        // Scale the hand's travel so that the page is fully turned as the finger reaches the far edge.
        const s = f.rewind || f.dir < 0 ? 1 : -1, far = this.double ? this.shift(f.to) + s * this.W : s * this.W / 2;
        d.gain = d.was ? 1.25 : 2 * this.W / Math.max(this.W * 0.45, s * (far - d.p.x));
        d.sign = f.rewind ? 1 : f.dir;
      }
    }
    if (d.panning) { this.pan = { x: d.pan.x + dx, y: d.pan.y + dy }; this.clampPan(); this.draw(); return; }
    if (d.f && this.flip === d.f) {
      this.moving = true;
      d.f.P.x = clamp(d.P0.x + dx * d.sign * d.gain / this.zoom, -this.W, this.W);
      d.f.P.y = d.P0.y + dy * 0.7 / this.zoom;
      this.draw();
    }
  }
  up(e, cancelled) {
    this.pointers.delete(e.pointerId);
    if (this.pinch) { if (this.pointers.size < 2) { this.pinch = null; if (this.zoom < 1.05) this.setZoom(1); } return; }
    const d = this.drag; if (!d || d.id !== e.pointerId) return;
    this.drag = null;
    if (d.f && this.flip === d.f) {
      const f = d.f, a = d.path[0], b = d.path.at(-1), still = e.timeStamp - b.t > 90;
      const v = still ? 0 : (b.x - a.x) / Math.max(12, b.t - a.t) * d.sign, toward = v * Math.sign(f.goal); // positive when heading for the goal
      const past = (f.P.x - f.home) / (f.goal - f.home);
      const commit = !cancelled && (toward > 0.25 * this.dpr || (past > 0.42 && toward > -0.25 * this.dpr));
      this.spring(f, commit, clamp(v * 1000 * d.gain, -9000, 9000));
      return;
    }
    if (d.live || cancelled || e.timeStamp - d.time > 500) return;
    if (d.was) { if (d.p.x > this.W * -0.1) this.turn(1); else this.turn(-1); return; }
    if (this.zoom > 1.01) return;
    const x = d.p.x / this.W; // -1..1 across an open book, -.5...5 across one page
    if (!this.double && Math.abs(x) < 0.2) return this.opts.onTapMiddle?.();
    const step = x > 0 ? 1 : -1;
    if (d.p.y < -20 * this.dpr || d.p.y > this.H + 20 * this.dpr) return this.opts.onTapMiddle?.();
    // A closed book has one cover in the middle: a tap anywhere on it opens it.
    const open = this.t === 0 && this.double ? 1 : this.t === this.last && this.double && !this.pair(this.t)[1] ? (x > 0.55 ? 1 : -1) : step;
    this.turn(open);
  }
  dropDrag() { const d = this.drag; this.drag = null; if (d?.f && this.flip === d.f) this.spring(d.f, false); }

  hover(p) {
    if (this.zoom > 1.01 || this.reduced.matches || (this.flip && !this.flip.peeking)) return;
    const [l, r] = this.pair(this.t), x = p.x - this.shift(this.t), edge = this.W * 0.13, inY = p.y > 0 && p.y < this.H;
    let to = -1;
    if (inY && r && x > this.W - edge && x < this.W + 4) to = this.t + 1;
    else if (inY && l && x < edge - this.W && x > -this.W - 4) to = this.t - 1;
    this.canvas.style.cursor = to >= 0 && to <= this.last ? 'pointer' : 'grab';
    this.peek(to >= 0 && to <= this.last ? to : null, p.y < this.H / 2 ? 0 : this.H);
  }
  /** Lift the corner a little when the mouse is near it. */
  peek(to, y) {
    const f = this.flip;
    if (f && !f.peeking) return;
    if (this.drag) return;
    if (to === null) { if (f && f.aim?.peek) { f.aim = { x: f.home, y: f.C.y }; f.v ||= { x: 0, y: 0 }; f.mode = 'spring'; this.run(); } return; }
    if (f && f.to === to && f.C.y === y) { if (f.aim.peek) return; }
    else { this.flip = null; if (!this.begin(to, y)) return; }
    const g = this.flip; g.peeking = true; g.commit = false; g.mode = 'spring'; g.v ||= { x: 0, y: 0 };
    g.aim = { x: g.home * (g.rigid ? 0.985 : 0.86), y: y + (y ? -1 : 1) * this.H * 0.045, peek: true };
    this.run();
  }

  wheel(e) {
    e.preventDefault();
    const p = this.at(e);
    if (e.ctrlKey || e.metaKey) return this.setZoom(this.zoom * Math.exp(-clamp(e.deltaY, -60, 60) * 0.01), p.sx, p.sy);
    if (this.zoom > 1.01) { this.pan.x -= e.deltaX * this.dpr; this.pan.y -= e.deltaY * this.dpr; this.clampPan(); this.draw(); return; }
    // One flick of a wheel or trackpad is one page.
    const now = performance.now(), d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, quiet = now - (this.wheelAt || 0) > 160;
    this.wheelAt = now;
    if (quiet) this.wheelUsed = false;
    if (!this.wheelUsed && Math.abs(d) > 3) { this.wheelUsed = true; this.turn(d > 0 ? 1 : -1); }
  }
  setZoom(z, sx = this.vw / 2, sy = this.cy) {
    z = clamp(z, 1, 4);
    if (z > 1 && this.flip?.peeking) this.flip = null;
    const k = z / this.zoom, cx = sx - this.vw / 2, cy = sy - this.cy;
    this.pan = { x: cx - (cx - this.pan.x) * k, y: cy - (cy - this.pan.y) * k };
    this.zoom = z; this.clampPan(); this.draw(); this.opts.onZoom?.(z);
    clearTimeout(this.sharpen); this.sharpen = setTimeout(() => this.ensure(), 180);
  }
  clampPan() {
    if (this.zoom <= 1) { this.pan = { x: 0, y: 0 }; return; }
    const w = this.W * (this.double ? 2 : 1) * this.zoom, h = this.H * this.zoom, m = 24 * this.dpr;
    const x = Math.max(0, (w - this.vw) / 2 + m), y = Math.max(0, h / 2 + m - Math.min(this.cy, this.vh - this.cy));
    this.pan = { x: clamp(this.pan.x, -x, x), y: clamp(this.pan.y, -y, y) };
  }

  // ---- drawing ----------------------------------------------------------------------------------------------
  setup() {
    const gl = this.gl;
    const build = (vs, fs) => {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
      for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
      return { p, u };
    };
    this.pageProgram = build(PAGE_VS, PAGE_FS); this.flatProgram = build(FLAT_VS, FLAT_FS);
    const NX = 110, NY = 70, v = [], idx = [];
    for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) v.push(x / NX, y / NY);
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = y * (NX + 1) + x, j = i + NX + 1; idx.push(i, i + 1, j, i + 1, j + 1, j); }
    const buffer = (type, data) => { const b = gl.createBuffer(); gl.bindBuffer(type, b); gl.bufferData(type, data, gl.STATIC_DRAW); return b; };
    this.mesh = { v: buffer(gl.ARRAY_BUFFER, new Float32Array(v)), i: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx)), n: idx.length };
    this.quad = buffer(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]));
    this.blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.blank);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([253, 252, 249]));
    gl.enableVertexAttribArray(0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  }
  /** Draw on the next frame. */
  draw() { if (!this.drawing && !this.dead) { this.drawing = requestAnimationFrame(() => { this.drawing = 0; this.paint(); }); } }

  paint() {
    if (this.dead || !this.W || this.lost) return;
    const { W, H, vw, vh, flip: f } = this;
    const q = f ? clamp((W - f.P.x) / (2 * W), 0, 1) : 0, w = f ? (f.rewind ? 1 - q : q) : 0; // w: how far from -> to
    const from = f ? f.from : this.t, to = f ? f.to : this.t, mix = (a, b) => a + (b - a) * w;
    // Smooth the slide of the whole book as its cover opens.
    const slide = this.shift(from) + (this.shift(to) - this.shift(from)) * (w * w * (3 - 2 * w));
    const s = { q, at: [vw / 2 + this.pan.x + slide * this.zoom, this.cy + this.pan.y - H / 2 * this.zoom], under: f ? f.under : this.pair(this.t) };
    const has = (t) => this.pair(t).map((p) => (p ? 1 : 0));
    const [fl, fr] = has(from), [tl, tr] = has(to);
    // A side of the book is there once its cover is past upright.
    const side = (v) => { const k = clamp(v * 2 - 1, 0, 1); return k * k * (3 - 2 * k); };
    s.left = side(mix(fl, tl)); s.right = side(mix(fr, tr));
    const thick = (n) => Math.min(9, n * 0.45) * this.dpr;
    s.stackL = this.double ? thick(mix(from, to)) * s.left : 0; s.stackR = thick(this.last - mix(from, to)) * s.right;
    if (this.gl) this.paintGl(s); else this.paint2d(s);
  }

  paintGl(s) {
    const { gl, W, H, vw, vh, zoom, dpr, flip: f } = this, focal = 3.4 * Math.max(vw, vh, W * zoom);
    gl.viewport(0, 0, vw, vh); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    const common = (g, side, lift) => { gl.useProgram(g.p); gl.uniform2f(g.u.uView, vw, vh); gl.uniform2f(g.u.uAt, ...s.at); gl.uniform1f(g.u.uZoom, zoom); gl.uniform1f(g.u.uSide, side); gl.uniform1f(g.u.uLift, lift); gl.uniform1f(g.u.uFocal, focal); gl.uniform3f(g.u.uTint, ...this.tint); gl.uniform2f(g.u.uPage, W, H); };
    const flat = (kind, side, lift, rect, box, soft, alpha, fold = [1, 0, 0, 1]) => {
      const g = this.flatProgram; common(g, side, lift);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1i(g.u.uKind, kind); gl.uniform4f(g.u.uRect, ...rect); gl.uniform4f(g.u.uBox, ...box); gl.uniform4f(g.u.uFold, ...fold); gl.uniform1f(g.u.uSoft, soft); gl.uniform1f(g.u.uAlpha, alpha);
      gl.depthMask(kind === 2); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
    };
    let busy = false;
    const bind = (unit, page) => {
      const x = page && this.tex.get(page); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x ? x.tex : this.blank);
      if (!x) return 0;
      const k = clamp((performance.now() - x.born) / 160, 0, 1); if (k < 1) busy = true; return k;
    };
    const sheet = (side, lift, front, back, { fold = [1, 0, W * 9, 1], rigid = -1, ghost = 0, fade = 0 } = {}) => {
      const g = this.pageProgram; common(g, side, lift);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.mesh.v); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.mesh.i);
      const a = bind(0, front), b = bind(1, back);
      gl.uniform1i(g.u.uFront, 0); gl.uniform1i(g.u.uBack, 1); gl.uniform2f(g.u.uHas, a, b); gl.uniform4f(g.u.uFold, ...fold);
      gl.uniform1f(g.u.uRigid, rigid); gl.uniform1f(g.u.uGhost, ghost); gl.uniform1f(g.u.uFade, fade); gl.uniform1f(g.u.uGutter, this.double ? 1 : 0.35);
      gl.drawElements(gl.TRIANGLES, this.mesh.n, gl.UNSIGNED_SHORT, 0);
    };

    // The table, the pages underneath, then the page in the air.
    const m = 60 * dpr, drop = 10 * dpr;
    const l = -s.left * (W + s.stackL), r = s.right * (W + s.stackR);
    if (r - l > 1) flat(0, 1, 0, [l - m, -m, r + m, H + m + drop], [l + 3 * dpr, drop, r - 3 * dpr, H + drop * 0.6], 24 * dpr, 0.36);
    for (const [side, th] of [[1, s.stackR], [-1, s.stackL]]) if (th > 0.5) flat(2, side, 0.05, [W - 1, 1.5 * dpr, W + th, H - 1.5 * dpr], [W, 0, W + th, H], 2.4 / dpr, 1);
    if (s.under[0]) sheet(-1, 0.1, s.under[0], 0);
    if (s.under[1]) sheet(1, 0.1, s.under[1], 0);
    if (f) {
      const { dir } = f, area = [-W * 1.25, -m, W * 1.25, H + m];
      if (f.rigid) {
        const phi = Math.acos(clamp(f.P.x / W, -1, 1)), c = Math.cos(phi), h = Math.sin(phi), reach = W * c + (c < 0 ? -1 : 1) * W * 0.1 * h;
        flat(0, dir, 0.2, area, [Math.min(0, reach), 0, Math.max(0, reach), H], (4 + 46 * h) * dpr, 0.3 * Math.min(1, h * 3));
        sheet(dir, 0.3, f.front, f.back, { rigid: phi });
      } else {
        const g = solveFold(f.C, f.P, W, H, W * 0.17), fold = [g.nx, g.ny, g.c, g.R];
        const near = Math.min(1, g.L / (W * 0.12)) * Math.min(1, g.R / (W * 0.05)), fade = this.double ? 0 : 1;
        sheet(dir, 0.3, f.front, f.back, { fold, ghost: this.double ? 0 : 1, fade });
        if (near > 0.01) flat(1, dir, 0.45, this.double ? area : [0, 0, W, H], [0, 0, W, H], g.R * 1.15 + 5 * dpr, 0.34 * near, fold);
      }
    }
    if (busy) this.draw();
  }

  /** Browsers without WebGL still get a book: the page swings over like a board. */
  paint2d(s) {
    const { ctx: c, W, H, vw, vh, zoom, flip: f } = this;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, vw, vh); c.setTransform(zoom, 0, 0, zoom, s.at[0], s.at[1]);
    const put = (page, right, k = 1) => {
      if (!page) return; const x = this.tex.get(page), w = W * k, left = right ? 0 : -w;
      c.fillStyle = '#fdfcf9'; c.fillRect(left, 0, w, H); if (x) c.drawImage(x.pic, left, 0, w, H);
      if (this.tint[2] < 1) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgb(${this.tint.map((v) => v * 255)})`; c.fillRect(left, 0, w, H); c.globalCompositeOperation = 'source-over'; }
      c.fillStyle = `rgba(0,0,0,${0.25 * (1 - k)})`; c.fillRect(left, 0, w, H);
    };
    put(s.under[0], false); put(s.under[1], true);
    if (f) { const k = f.P.x / W; if (k > 0) put(f.front, f.dir > 0, k); else if (this.double) put(f.back, f.dir < 0, -k); }
  }
}
