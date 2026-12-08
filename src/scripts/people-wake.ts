// Shared by the clusters and slanted People layouts (PeopleComb.astro,
// PeopleSlant.astro). The rosette has its own lattice version of the same idea.
//
// wake(): when the section scrolls into view, the leftmost and the rightmost
// person show first and the rest fade in after them, each one later the farther
// it is from the nearer of those two, as though the people are waking up in a
// wave. Titles never hide. Runs once. Without JS, or with reduced motion,
// everyone is simply there.
//
// tapOpen(): touch screens have no hover, so the first tap on a person shows
// their details and a second tap follows their link.

const STEP = 340; // ms per step of distance (one cell, or one row)

export function wake(sec: HTMLElement | null) {
  if (!sec || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const people = Array.from(sec.querySelectorAll<HTMLElement>('.wk'));
  if (!people.length) return;
  const mid = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const pts = people.map(mid);
  const xs = pts.map((p) => p[0]);
  const lo = Math.min(...xs), hi = Math.max(...xs);
  const seeds = pts.filter((p) => p[0] === lo || p[0] === hi);
  // One step is the usual gap between a person and the one nearest them.
  const nearest = pts.map((p, i) => Math.min(...pts.filter((_, j) => j !== i).map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
  nearest.sort((a, b) => a - b);
  const unit = nearest[Math.floor(nearest.length / 2)] || 1;
  pts.forEach((p, i) => {
    const d = Math.min(...seeds.map((s) => Math.hypot(p[0] - s[0], p[1] - s[1]))) / unit;
    people[i].style.setProperty('--d', `${Math.round(d * STEP)}ms`);
  });
  sec.classList.add('wakes', 'asleep');
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    requestAnimationFrame(() => sec.classList.add('awake'));
  }, { threshold: 0.3 });
  io.observe(sec);
}

export function tapOpen(sec: HTMLElement | null) {
  if (!sec || !matchMedia('(hover: none)').matches) return;
  sec.querySelectorAll<HTMLElement>('.wk:not(.empty)').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.classList.contains('open')) return;
      e.preventDefault();
      sec.querySelectorAll('.wk.open').forEach((o) => o.classList.remove('open'));
      el.classList.add('open');
    });
  });
}
