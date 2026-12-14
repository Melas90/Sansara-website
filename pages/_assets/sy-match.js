/* "Four things match" on the System pages: the bars follow the scroll (Miguel, 2026-12-14: "when people scroll down, the
   bars move, so it's a bit dynamic"). Before, each bar moved once from --from to --to when the section came into view.
   Now --p on the list runs from 0 to 1 while the list travels up the screen, and back when she scrolls up; system.css
   turns it into each bar's length (.sy-match-rows.is-scrub). Under reduced motion (no html.motion) the bars rest at
   their end lengths, and without this script they move once, as before. */
(() => {
  const rows = document.querySelector('.sy-match-rows');
  if (!rows) return;
  let queued = false;
  const update = () => {
    queued = false;
    const r = rows.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    // 0 while the list's middle is still low on the screen (88 % down), 1 once it has risen to 42 %
    const from = innerHeight * 0.88, to = innerHeight * 0.42;
    const p = Math.min(1, Math.max(0, (from - mid) / (from - to)));
    rows.style.setProperty('--p', p.toFixed(3));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  rows.classList.add('is-scrub');
  update();
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
})();
