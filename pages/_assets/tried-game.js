/* "What have you already tried?" as a game, 2026-12-10 (lab), on /system/ and /client-loop/ since 2026-12-13 (owner: "grab things on a table and draw it into the trash
   or into the money… and then send to us"; later "several buckets: didn't work at all, work a little bit, work
   excellent, I never tried" and "if they are moving and people need to fetch them and put them into the baskets").
   - The cards drift slowly round the table and bump into each other (only with motion allowed; otherwise they lie
     still). A card stops while the pointer is on it, while it is focused and while its choice is open.
   - Drag a card (finger or mouse) onto one of the four boxes. Dropped anywhere else, it goes back.
   - The cards answer the touch (owner, 2026-12-13: "when you touch on them, I want the elements to be interactive"):
     a touched card lifts and its neighbours are pushed aside; a touch on the bare table scatters the cards near it; a
     card let go over the table lands there and keeps the speed of the hand, so it can be thrown and knocks the others
     on. Everything slows back to the calm drift. Only with motion allowed.
   - A tap or a keypress on a card opens the same choice as four buttons, the way in without dragging.
   - After each card, the line under the table says what usually happens, with a figure where we have one.
   - When the table is clear, a pop-up shows what went where (no score) and asks them to send it ("Share it with
     us"; owner: "a new pop-up needs to appear… share and send it to us").
   - "Send it to us" (pop-up) and "Send to us" (under the table) open the form (lead.js) with the sorted table in the
     hidden "answers" field and in the message.
   - Meta pixel (custom events, for audiences and insight; ads are never optimised for these; owner: "can we have a
     pixel if people interact with it?"): TriedGameView (the table came into view, once), TriedGameStart {how} (the
     first touch of a card: drag, tap or key, once), TriedCardSorted {content_name, bucket}, TriedTableCleared
     {none, little, great, never}, TriedSendClick {sorted, total, from}. On
     localhost pixel.js makes fbq silent. Contentsquare page events only on a page with data-hotjar-steps.
   Nothing is stored; "Start again" puts every card back. Without JavaScript the cards are plain buttons. */
(() => {
  const play = document.querySelector('[data-tg]');
  if (!play) return;
  const root = play.closest('.tg');
  const table = play.querySelector('.tg-table');
  const KEYS = ['none', 'little', 'great', 'never'];
  const bins = Object.fromEntries(KEYS.map((k) => [k, play.querySelector(`[data-drop="${k}"]`)]));
  const said = root.querySelector('.tg-said');
  const bar = root.querySelector('.tg-bar');
  const pop = root.querySelector('.tg-pop');
  const slips = [...table.querySelectorAll('.tg-slip')];
  const D = play.dataset;
  const cap = (k) => k[0].toUpperCase() + k.slice(1);
  const label = (k) => D[`label${cap(k)}`];
  const result = new Map(); // slip -> one of KEYS
  const hover = new Set(); // slips under the mouse
  const tilt = { none: -30, little: 20, great: 30, never: -20 };
  let drag = null;
  root.querySelector('[data-total]').textContent = slips.length;
  const motion = () => document.documentElement.classList.contains('motion');
  const title = (slip) => slip.querySelector('.tg-card').textContent.trim();
  const count = (k) => [...result.values()].filter((v) => v === k).length;

  const track = (event, data, hjName) => {
    if (typeof window.fbq === 'function') window.fbq('trackCustom', event, data);
    if (hjName && document.body.hasAttribute('data-hotjar-steps')) (window._uxa = window._uxa || []).push(['trackPageEvent', hjName]);
  };
  // the first time a card is touched (grabbed, tapped or opened with a key), once a visit to the page
  let started = false;
  const touched = (how) => {
    if (started) return;
    started = true;
    track('TriedGameStart', { how }, 'Tried game: first touch');
  };

  /* The drifting table. The plain layout (flex) is measured once, then each card is placed with translate and moved a
     little every frame: a slow straight line, a bounce off the table's edge, a push apart when two cards meet. Only
     while the table is on screen. */
  const drift = (() => {
    const bodies = new Map(); // slip -> { x, y, w, h, vx, vy, sp (its calm speed), r0, ph, kick (deg), fly (s), held }
    const PAD = 12;
    const GAP = 8;
    let W = 0;
    let H = 0;
    let raf = 0;
    let last = 0;
    let seen = false;
    let on = false;
    // a thrown card isn't stopped by the mouse it has just left (fly)
    const held = (s) => (hover.has(s) && !(bodies.get(s)?.fly > 0)) || drag?.slip === s || s.classList.contains('is-picking') || s.classList.contains('is-away') || s.contains(document.activeElement);
    const place = (s, b, t) => {
      s.style.translate = `${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`;
      s.style.setProperty('--r', `${(b.r0 + Math.sin(t * 0.45 + b.ph) * 1.4 + b.kick).toFixed(2)}deg`);
    };
    const keepIn = (b) => {
      if (b.x < PAD) { b.x = PAD; b.vx = Math.abs(b.vx); }
      if (b.x > W - b.w - PAD) { b.x = Math.max(PAD, W - b.w - PAD); b.vx = -Math.abs(b.vx); }
      if (b.y < PAD) { b.y = PAD; b.vy = Math.abs(b.vy); }
      if (b.y > H - b.h - PAD) { b.y = Math.max(PAD, H - b.h - PAD); b.vy = -Math.abs(b.vy); }
    };
    // two cards meet: they part, and two free ones swap their speed along that line, so a thrown card knocks the
    // next one on; a hard knock turns both a little
    const bump = (a, c, axis, dir) => {
      const ma = Math.abs(a[axis]);
      const mc = Math.abs(c[axis]);
      if (!a.held && !c.held) {
        a[axis] = dir * mc;
        c[axis] = -dir * ma;
        if (Math.max(ma, mc) > 70) { a.kick = dir * 4; c.kick = -dir * 4; }
      } else {
        if (!a.held) a[axis] = dir * ma;
        if (!c.held) c[axis] = -dir * mc;
      }
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const step = (now) => {
      raf = 0;
      if (!on || !seen) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const live = [...bodies].filter(([s]) => !s.classList.contains('is-gone')).map(([s, b]) => { b.held = held(s); return [s, b]; });
      for (const [, b] of live) {
        if (b.held) continue;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        keepIn(b);
        // after a push or a throw, back to its own calm speed: faster cards slow down, stopped ones start again
        const v = Math.hypot(b.vx, b.vy);
        if (v > b.sp) { const f = Math.max(b.sp / v, Math.exp(-2.6 * dt)); b.vx *= f; b.vy *= f; }
        else if (v < 0.5) { const a = Math.random() * Math.PI * 2; b.vx = Math.cos(a) * b.sp * 0.3; b.vy = Math.sin(a) * b.sp * 0.3; }
        else if (v < b.sp * 0.98) { const f = Math.min(b.sp / v, 1 + 1.2 * dt); b.vx *= f; b.vy *= f; }
        b.kick *= Math.exp(-4 * dt);
        b.fly = Math.max(0, b.fly - dt);
      }
      for (let i = 0; i < live.length; i++) {
        for (let j = i + 1; j < live.length; j++) {
          const a = live[i][1];
          const c = live[j][1];
          if (a.held && c.held) continue;
          const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x) + GAP;
          const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y) + GAP;
          if (ox <= 0 || oy <= 0) continue;
          const ka = a.held ? 0 : c.held ? 1 : 0.5; // a's share of the push
          if (ox < oy) {
            const dir = a.x + a.w / 2 < c.x + c.w / 2 ? -1 : 1;
            a.x += dir * ox * ka;
            c.x -= dir * ox * (1 - ka);
            bump(a, c, 'vx', dir);
          } else {
            const dir = a.y + a.h / 2 < c.y + c.h / 2 ? -1 : 1;
            a.y += dir * oy * ka;
            c.y -= dir * oy * (1 - ka);
            bump(a, c, 'vy', dir);
          }
        }
      }
      const t = now / 1000;
      for (const [s, b] of live) {
        if (b.held) continue;
        keepIn(b);
        place(s, b, t);
      }
      raf = requestAnimationFrame(step);
    };
    const loop = () => { if (on && seen && !raf) { last = 0; raf = requestAnimationFrame(step); } };
    // back to the plain table, every card in its first place
    const flat = () => {
      stop();
      on = false;
      table.classList.remove('is-drifting');
      table.style.height = '';
      slips.forEach((s) => { s.style.translate = ''; s.style.width = ''; s.style.removeProperty('--r'); });
      bodies.clear();
    };
    const start = () => {
      flat();
      if (!motion() || play.hidden) return;
      const narrow = table.clientWidth < 700;
      W = table.clientWidth;
      H = table.clientHeight + (narrow ? Math.max(80, table.clientHeight * 0.15) : 90); // room to move
      slips.forEach((s, i) => {
        const speed = narrow ? 8 + Math.random() * 8 : 12 + Math.random() * 12; // px a second: slow enough to catch
        const a = Math.random() * Math.PI * 2;
        bodies.set(s, {
          // the width unrounded and a pixel over, so a one-line card stays on one line once it is placed by hand
          x: s.offsetLeft, y: s.offsetTop, w: Math.ceil(parseFloat(getComputedStyle(s).width)) + 1, h: s.offsetHeight,
          vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, sp: speed, kick: 0, fly: 0,
          r0: parseFloat(getComputedStyle(s).getPropertyValue('--r')) || 0, ph: i * 1.7, held: false,
        });
      });
      table.style.height = `${Math.ceil(H)}px`;
      table.classList.add('is-drifting');
      for (const [s, b] of bodies) { s.style.width = `${b.w}px`; place(s, b, 0); }
      on = true;
      loop();
    };
    let viewed = false;
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !viewed) { viewed = true; track('TriedGameView', {}); }
      if (seen) loop(); else stop();
    }, { threshold: 0.3 }).observe(table);
    // a push from a point on the table (a touch, a card picked up, a card landing): the cards near it are shoved away
    // and turn a little. x and y are measured from the table's corner.
    const shove = (cx, cy, except, power = 260, R = 230) => {
      if (!on) return;
      for (const [s, b] of bodies) {
        if (s === except || s.classList.contains('is-gone')) continue;
        const dx = b.x + b.w / 2 - cx;
        const dy = b.y + b.h / 2 - cy;
        const d = Math.hypot(dx, dy) || 1;
        if (d > R) continue;
        const k = power * (1 - d / R);
        b.vx += (dx / d) * k;
        b.vy += (dy / d) * k;
        b.kick = (dx < 0 ? -1 : 1) * 7 * (1 - d / R);
      }
    };
    // a card let go over the table lands there and keeps the speed of the hand (never faster than a throw can be followed)
    const toss = (s, x, y, vx, vy) => {
      const b = bodies.get(s);
      if (!on || !b) return false;
      const v = Math.hypot(vx, vy);
      const f = v > 900 ? 900 / v : 1;
      Object.assign(b, { x, y, vx: vx * f, vy: vy * f, kick: Math.max(-10, Math.min(10, vx * 0.02)), fly: v > 80 ? 0.9 : 0 });
      keepIn(b);
      place(s, b, performance.now() / 1000);
      shove(b.x + b.w / 2, b.y + b.h / 2, s, 150, 200);
      return true;
    };
    const centre = (s) => { const b = bodies.get(s); return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; };
    return { start, flat, isOn: () => on, shove, toss, centre };
  })();

  // start once the fonts are in (the cards are measured), and again when the motion setting or the width changes
  (document.fonts?.ready || Promise.resolve()).then(() => drift.start());
  new MutationObserver(() => { if (motion() !== drift.isOn() && !play.hidden) drift.start(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  let lastW = table.clientWidth;
  let resizeT = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (play.hidden || table.clientWidth === lastW) return;
      lastW = table.clientWidth;
      drift.start();
    }, 200);
  });
  // while the table and its boxes are on screen, the floating "Get in touch" button steps aside (on a phone it sat on
  // the last box)
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle('tg-on-screen', e.isIntersecting)).observe(play);
  table.addEventListener('pointerover', (e) => { const s = e.target.closest('.tg-slip'); if (s && e.pointerType === 'mouse') hover.add(s); });
  table.addEventListener('pointerout', (e) => { const s = e.target.closest('.tg-slip'); if (s && !s.contains(e.relatedTarget)) hover.delete(s); });

  const closePicks = (except) => slips.forEach((s) => {
    if (s === except) return;
    s.querySelector('.tg-pick').hidden = true;
    s.classList.remove('is-picking');
    s.querySelector('.tg-card').setAttribute('aria-expanded', 'false');
  });

  const update = () => {
    for (const k of KEYS) {
      const c = bins[k].querySelector('.tg-count');
      const n = count(k);
      c.textContent = n;
      c.dataset.n = n;
    }
    root.querySelector('[data-sorted]').textContent = result.size;
    bar.hidden = result.size === 0;
  };
  update();

  // the table is clear: the empty table folds away and the pop-up shows what went where, in four short lists (an empty
  // box shows no list). Closed, the page keeps the last reply and "Send to us" under it.
  const closePop = () => { if (pop.open) pop.close(); };
  // the result reads the boxes (Miguel, 2026-12-14: "the result reinforces our offer… if nothing worked… this offer is
  // for you, if all worked and want to focus on scale this is for them"): the fullest group decides the line; "a
  // little" and "excellently" count together as "works"; a tie is "mixed"
  const verdict = () => {
    const g = { works: count('great') + count('little'), none: count('none'), never: count('never') };
    const top = Math.max(g.works, g.none, g.never);
    const lead = Object.keys(g).filter((k) => g[k] === top);
    return lead.length === 1 ? lead[0] : 'mixed';
  };
  const resultLine = () => D[`result${cap(verdict())}`] || '';
  const popResult = pop.querySelector('.tg-pop-result');
  const finish = () => {
    if (popResult) { popResult.textContent = resultLine(); popResult.hidden = !popResult.textContent; }
    for (const k of KEYS) {
      const ul = pop.querySelector(`[data-list="${k}"]`);
      const items = slips.filter((s) => result.get(s) === k).map(title);
      ul.replaceChildren(...items.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
      ul.parentElement.hidden = items.length === 0;
    }
    drift.flat();
    play.hidden = true;
    const top = said.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * 0.6) said.scrollIntoView({ block: 'center' });
    track('TriedTableCleared', { ...Object.fromEntries(KEYS.map((k) => [k, count(k)])), result: verdict() }, 'Tried game: table cleared');
    // a moment to see the last card land, then the pop-up (never over the form's own pop-up)
    setTimeout(() => {
      if (result.size !== slips.length || document.querySelector('dialog[open]')) return;
      if (typeof pop.showModal === 'function') pop.showModal();
      else pop.setAttribute('open', '');
    }, motion() ? 650 : 0);
  };
  pop.querySelector('[data-tg-close]').addEventListener('click', closePop);
  pop.addEventListener('click', (e) => { if (e.target === pop) closePop(); }); // a click on the backdrop

  const sort = (slip, where) => {
    result.set(slip, where);
    slip.classList.add('is-gone');
    slip.classList.remove('is-away');
    hover.delete(slip);
    const b = document.createElement('b');
    b.textContent = `${title(slip)}: ${label(where)}`;
    const parts = [b, where === 'none' ? slip.querySelector('.tg-reply').textContent.trim() : D[`reply${cap(where)}`]];
    const fact = slip.querySelector('.tg-fact');
    if (fact) {
      const line = document.createElement('span');
      line.className = 'tg-fact-line';
      line.textContent = fact.textContent.trim();
      const source = slip.querySelector('.tg-source')?.textContent.trim();
      if (source) line.append(Object.assign(document.createElement('cite'), { textContent: source }));
      parts.push(line);
    }
    said.replaceChildren(...parts);
    said.dataset.bucket = where;
    update();
    const c = bins[where].querySelector('.tg-count');
    c.classList.remove('is-bump');
    void c.offsetWidth; // restart the bump
    c.classList.add('is-bump');
    track('TriedCardSorted', { content_name: title(slip), bucket: where });
    if (result.size === slips.length) finish();
  };

  // the card in the hand: a copy that follows the pointer (the card itself stays, faded and still, on the table)
  const lift = (card) => {
    const r = card.getBoundingClientRect();
    const x0 = r.left + r.width / 2 - card.offsetWidth / 2;
    const y0 = r.top + r.height / 2 - card.offsetHeight / 2;
    const g = card.cloneNode(true);
    g.classList.add('tg-ghost');
    g.removeAttribute('aria-expanded');
    g.setAttribute('aria-hidden', 'true');
    g.tabIndex = -1;
    g.style.width = `${card.offsetWidth}px`;
    g.style.transform = `translate(${x0}px, ${y0}px)`;
    document.body.append(g);
    card.closest('.tg-slip').classList.add('is-away');
    return { g, x0, y0 };
  };
  // wait for a flight to end (or for a moment, if no transition runs), then call back once
  const after = (g, cb) => {
    let ended = false;
    const end = () => { if (ended) return; ended = true; g.remove(); cb(); };
    if (!motion()) { end(); return; }
    g.addEventListener('transitionend', end, { once: true });
    setTimeout(end, 1200);
  };
  const flyTo = (g, where, cb) => {
    const b = bins[where].getBoundingClientRect();
    const w = g.offsetWidth;
    const h = g.offsetHeight;
    g.classList.add('is-flying');
    requestAnimationFrame(() => {
      g.style.transform = `translate(${b.left + b.width / 2 - w / 2}px, ${b.top + b.height / 2 - h / 2}px) scale(0.15) rotate(${tilt[where]}deg)`;
      g.style.opacity = '0';
    });
    after(g, cb);
  };
  const goBack = (d) => {
    d.g.classList.add('is-flying');
    requestAnimationFrame(() => { d.g.style.transform = `translate(${d.x0}px, ${d.y0}px)`; });
    after(d.g, () => d.slip.classList.remove('is-away'));
  };
  // the box under the pointer (the nearest, if two are close)
  const hit = (x, y) => {
    let best = null;
    let bestD = Infinity;
    for (const k of KEYS) {
      const r = bins[k].getBoundingClientRect();
      if (x < r.left - 10 || x > r.right + 10 || y < r.top - 16 || y > r.bottom + 16) continue;
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
      if (d < bestD) { bestD = d; best = k; }
    }
    return best;
  };

  // dragging
  let justDragged = false;
  table.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.tg-card');
    if (e.button !== 0) return;
    if (!card) {
      // a touch on the bare table: the cards near it scatter
      if (e.target.closest('.tg-pick')) return;
      const t = table.getBoundingClientRect();
      drift.shove(e.clientX - t.left - table.clientLeft, e.clientY - t.top - table.clientTop, null, 430, 270);
      return;
    }
    drag = { card, slip: card.closest('.tg-slip'), sx: e.clientX, sy: e.clientY, id: e.pointerId, moved: false, trail: [] };
    card.setPointerCapture(e.pointerId);
    // the touched card lifts (CSS) and its neighbours step aside
    drag.slip.classList.add('is-touched');
    const at = drift.centre(drag.slip);
    if (at) drift.shove(at[0], at[1], drag.slip, 130, 190);
  });
  table.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx;
    const dy = e.clientY - drag.sy;
    // the last moments of the hand's path, for the speed of a throw
    drag.trail.push({ t: performance.now(), x: e.clientX, y: e.clientY });
    while (drag.trail.length > 2 && drag.trail[0].t < drag.trail[drag.trail.length - 1].t - 90) drag.trail.shift();
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      touched('drag');
      closePicks();
      Object.assign(drag, lift(drag.card));
      document.documentElement.classList.add('tg-dragging');
    }
    drag.g.style.transform = `translate(${drag.x0 + dx}px, ${drag.y0 + dy}px) rotate(${Math.max(-8, Math.min(8, dx * 0.03))}deg)`;
    const over = hit(e.clientX, e.clientY);
    for (const k of KEYS) bins[k].classList.toggle('is-over', k === over);
    // near the top or bottom of the screen, the page scrolls, so the boxes can be reached on a phone
    const edge = 70;
    if (e.clientY > innerHeight - edge) scrollBy(0, 10);
    else if (e.clientY < edge) scrollBy(0, -10);
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    document.documentElement.classList.remove('tg-dragging');
    KEYS.forEach((k) => bins[k].classList.remove('is-over'));
    d.slip.classList.remove('is-touched');
    if (!d.moved) return; // a tap: the click below opens the choice
    justDragged = true;
    setTimeout(() => { justDragged = false; }, 0);
    const where = e.type === 'pointerup' ? hit(e.clientX, e.clientY) : null;
    if (where) { flyTo(d.g, where, () => sort(d.slip, where)); return; }
    // let go over the table: the card lands there and keeps the speed of the hand; anywhere else it goes back
    const t = table.getBoundingClientRect();
    const over = e.type === 'pointerup' && e.clientX > t.left && e.clientX < t.right && e.clientY > t.top && e.clientY < t.bottom;
    if (over) {
      const a = d.trail[0];
      const z = d.trail[d.trail.length - 1];
      const dt = a && z ? (z.t - a.t) / 1000 : 0;
      const stale = !z || performance.now() - z.t > 120; // the hand had stopped before letting go
      const vx = dt > 0.01 && !stale ? (z.x - a.x) / dt : 0;
      const vy = dt > 0.01 && !stale ? (z.y - a.y) / dt : 0;
      const x = d.x0 + (e.clientX - d.sx) - t.left - table.clientLeft;
      const y = d.y0 + (e.clientY - d.sy) - t.top - table.clientTop;
      if (drift.toss(d.slip, x, y, vx, vy)) {
        hover.delete(d.slip);
        d.card.blur(); // a focused card lies still (for the keyboard); a thrown one must move
        d.g.remove();
        d.slip.classList.remove('is-away');
        return;
      }
    }
    goBack(d);
  };
  table.addEventListener('pointerup', end);
  table.addEventListener('pointercancel', end);

  // the choice opens under the card, or over it near the bottom, and stays inside the table
  const placePick = (slip, pick) => {
    pick.classList.remove('is-up');
    pick.style.removeProperty('--dx');
    const t = table.getBoundingClientRect();
    const floor = Math.min(t.bottom, play.querySelector('.tg-bins').getBoundingClientRect().top - 6);
    let p = pick.getBoundingClientRect();
    if (p.bottom > floor && slip.getBoundingClientRect().top - p.height - 10 > Math.max(t.top, 0)) {
      pick.classList.add('is-up');
      p = pick.getBoundingClientRect();
    }
    const dx = p.left < t.left + 6 ? t.left + 6 - p.left : p.right > t.right - 6 ? t.right - 6 - p.right : 0;
    if (dx) pick.style.setProperty('--dx', `${dx.toFixed(1)}px`);
  };

  // tapping, or the keyboard: the choice under the card
  const nextCard = (slip) => {
    const open = slips.filter((s) => !result.has(s) && s !== slip);
    const later = open.find((s) => slips.indexOf(s) > slips.indexOf(slip));
    return (later || open[0])?.querySelector('.tg-card') || bar.querySelector('[data-tg-send]');
  };
  table.addEventListener('click', (e) => {
    if (justDragged) return;
    const pickBtn = e.target.closest('[data-pick]');
    if (pickBtn) {
      const slip = pickBtn.closest('.tg-slip');
      const where = pickBtn.dataset.pick;
      const byKey = e.detail === 0;
      const next = nextCard(slip);
      closePicks();
      const { g } = lift(slip.querySelector('.tg-card'));
      flyTo(g, where, () => { sort(slip, where); if (byKey) next?.focus({ preventScroll: true }); });
      return;
    }
    const card = e.target.closest('.tg-card');
    if (!card) return;
    touched(e.detail === 0 ? 'key' : 'tap');
    const slip = card.closest('.tg-slip');
    const pick = slip.querySelector('.tg-pick');
    const opening = pick.hidden;
    closePicks(slip);
    pick.hidden = !opening;
    slip.classList.toggle('is-picking', opening);
    card.setAttribute('aria-expanded', String(opening));
    if (opening) placePick(slip, pick);
    if (opening && e.detail === 0) pick.querySelector('button').focus(); // opened with the keyboard
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.tg-slip')) closePicks(); });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = slips.find((s) => !s.querySelector('.tg-pick').hidden);
    if (!open) return;
    closePicks();
    open.querySelector('.tg-card').focus();
  });

  root.querySelectorAll('[data-tg-again]').forEach((again) => again.addEventListener('click', () => {
    closePop();
    result.clear();
    slips.forEach((s) => s.classList.remove('is-gone', 'is-away'));
    said.replaceChildren();
    play.hidden = false;
    update();
    drift.start();
    play.scrollIntoView({ block: 'nearest', behavior: motion() ? 'smooth' : 'auto' });
  }));

  // "Send to us" / "Send it to us": the sorted table goes with the form (lead.js opens it right after this, on the same
  // click, once the game's pop-up is closed)
  let written = '';
  root.querySelectorAll('[data-tg-send]').forEach((send) => send.addEventListener('click', () => {
    const from = pop.contains(send) ? 'pop-up' : 'table';
    closePop();
    const lines = ['great', 'little', 'none', 'never'].map((k) => {
      const names = slips.filter((s) => result.get(s) === k).map(title).join('; ');
      return names && `${label(k)}: ${names}.`;
    }).filter(Boolean);
    // a cleared table opens with what it says, in the result line's first sentence ("Most of it works.")
    const says = result.size === slips.length ? resultLine().match(/^.*?[.!?](?=\s|$)/)?.[0] : '';
    if (says) lines.unshift(says);
    const text = lines.join('\n');
    track('TriedSendClick', { sorted: result.size, total: slips.length, from }, `Tried game: send clicked (${from})`);
    const form = document.querySelector('.lead-form');
    if (!form) return;
    if (form.elements.answers) form.elements.answers.value = text;
    const msg = form.elements.message;
    if (msg && (!msg.value.trim() || msg.value === written)) msg.value = text;
    written = text; // lead.js opens a note that already has words in it, so the table shows once the name is in
  }));
})();
