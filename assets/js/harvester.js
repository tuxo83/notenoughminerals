/* A small easter egg: click the home crystal seven times, quickly, and a harvester
   floats in, strikes the crystal with its claws, takes a shard and leaves; the crystal
   fades, then grows back. Our own creature (images in static/easter/, made for this blog).
   Off for readers who asked for less motion. */
(() => {
  const hero = document.querySelector('.home-info .nem-hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const NEED = 7, WINDOW_MS = 2500, BASE = hero.src.replace(/[^/]*$/, 'easter/');
  let clicks = [], busy = false;
  hero.style.cursor = 'pointer';
  hero.addEventListener('click', () => {
    const now = Date.now();
    clicks = clicks.filter((t) => now - t < WINDOW_MS).concat(now);
    hero.animate([{ transform: 'scale(1)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 140 });
    if (clicks.length >= NEED && !busy) { clicks = []; harvest(); }
  });

  const img = (name, css) => { const i = new Image(); i.src = BASE + name + '.webp'; i.alt = ''; i.draggable = false; Object.assign(i.style, { position: 'absolute', ...css }); return i; };

  function build(w) {
    const k = w / 130; // sizes below are for a 130 px wide creature
    const px = (v) => `${Math.round(v * k)}px`;
    const bug = document.createElement('div');
    Object.assign(bug.style, { position: 'absolute', left: '0', top: '0', width: px(130), height: px(110), zIndex: 50, pointerEvents: 'none', willChange: 'transform' });
    const shadow = document.createElement('div');
    Object.assign(shadow.style, { position: 'absolute', left: px(26), top: px(96), width: px(84), height: px(10), borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,.45), transparent)' });
    const flyer = document.createElement('div');
    Object.assign(flyer.style, { position: 'absolute', inset: '0' });
    /* Three layers of one drawing, the same size: the hooks turn round their joints (a pincer). */
    const layer = (name, origin) => img(name, { left: '0', top: '0', width: px(130), transformOrigin: origin || '50% 50%' });
    const body = layer('x-body');
    const far = layer('x-hookL', '64.8% 71.6%');
    const near = layer('x-hookR', '83.4% 65%');
    const shard = img('shard', { left: px(88), top: px(80), width: px(16), opacity: '0', filter: 'drop-shadow(0 0 6px #2ad6ff)' });
    flyer.append(body, far, near, shard);
    bug.append(shadow, flyer);
    return { bug, flyer, far, near, shard, shadow, k };
  }

  function harvest() {
    busy = true;
    const vw = document.documentElement.clientWidth;
    const w = vw < 600 ? 78 : 96;
    const parts = build(w), { bug, flyer, far, near, shard, k } = parts;
    const r = hero.getBoundingClientRect();
    const top = r.top + window.scrollY + r.height * 0.62 - 78 * k;
    const startX = -150 * k, stopX = r.left + window.scrollX - 112 * k + r.width * 0.12;
    bug.style.top = `${top}px`;
    document.body.appendChild(bug);
    const bob = flyer.animate([{ transform: 'translateY(0) rotate(0deg)' }, { transform: `translateY(${-4 * k}px) rotate(-1.5deg)` }, { transform: 'translateY(0) rotate(0deg)' }], { duration: 1500, iterations: Infinity, easing: 'ease-in-out' });
    const move = (from, to, ms, flip = 1) => bug.animate([{ transform: `translateX(${from}px) scaleX(${flip})` }, { transform: `translateX(${to}px) scaleX(${flip})` }], { duration: ms, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' }).finished;

    move(startX, stopX, 3400)
      .then(() => strike(far, near, r, 5))
      .then(() => {
        shard.style.opacity = '1';
        shard.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 250 });
        hold(far, near);
        hero.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(.45) saturate(.6)' }], { duration: 300, fill: 'forwards' });
        return bug.animate([{ transform: `translateX(${stopX}px) scaleX(1)` }, { transform: `translateX(${stopX}px) scaleX(-1)` }], { duration: 450, easing: 'ease-in-out', fill: 'forwards' }).finished; // turns round, smoothly
      })
      .then(() => move(stopX, -170 * k, 4200, -1))
      .then(() => {
        bob.cancel(); bug.remove();
        hero.animate([{ filter: 'brightness(.45) saturate(.6)' }, { filter: 'brightness(1.25)' }, { filter: 'brightness(1)' }], { duration: 2200, fill: 'forwards' });
        busy = false;
      });
  }

  /* The two hooks open, then close on each other (a pincer) on the crystal, n times;
     sparks at each bite. The left hook turns its tip rightwards, the right one leftwards. */
  function strike(far, near, r, n) {
    const bite = (hook, open, shut) => hook.animate([
      { transform: 'rotate(0deg)' }, { transform: `rotate(${open}deg)`, offset: .5 }, { transform: `rotate(${shut}deg)`, offset: .75 }, { transform: 'rotate(0deg)' },
    ], { duration: 520, iterations: n, easing: 'ease-in-out' }).finished;
    for (let i = 0; i < n; i++) setTimeout(() => sparks(r), 390 + i * 520);
    return Promise.all([bite(far, 16, -14), bite(near, -16, 14)]);
  }
  function hold(far, near) {
    far.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-8deg)' }], { duration: 200, fill: 'forwards' });
    near.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(8deg)' }], { duration: 200, fill: 'forwards' });
  }

  function sparks(r) {
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('span');
      const x = r.left + window.scrollX + r.width * (0.14 + Math.random() * 0.12), y = r.top + window.scrollY + r.height * (0.6 + Math.random() * 0.2);
      Object.assign(s.style, { position: 'absolute', left: `${x}px`, top: `${y}px`, width: '4px', height: '4px', borderRadius: '50%', background: '#9ff4ff', boxShadow: '0 0 6px #2ad6ff', pointerEvents: 'none', zIndex: 51 });
      document.body.appendChild(s);
      const dx = (Math.random() - 0.3) * 50, dy = -8 - Math.random() * 28;
      s.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${dx}px,${dy}px)`, opacity: 0 }], { duration: 450, easing: 'ease-out', fill: 'forwards' }).finished.then(() => s.remove());
    }
  }
})();
