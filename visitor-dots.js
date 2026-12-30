/* Draws 1,000 landing-page visitors as dots and marks the ones who left their details. */
(() => {
  'use strict';
  const root = document.getElementById('visitor-dots');
  if (!root) return;
  const COLUMNS = 50, TOTAL = 1000;
  const counts = { before: 2, after: 50 }; // 0.2% and 5% of 1,000
  // A fixed pseudo-random order, so the scatter is the same on every visit.
  const leads = [];
  for (let seed = 41; leads.length < counts.after;) {
    seed = (seed * 48271) % 2147483647;
    const position = Math.floor(seed / 2147483647 * TOTAL);
    if (!leads.includes(position)) leads.push(position);
  }
  const dot = i => `<circle cx="${(i % COLUMNS) * 10 + 5}" cy="${Math.floor(i / COLUMNS) * 10 + 5}" r="3"`;
  root.innerHTML = `
    <svg viewBox="0 0 500 200" role="img" aria-label="1,000 visitors shown as dots. 2 left their details before the redesign, 50 after.">
      ${Array.from({ length: TOTAL }, (_, i) => leads.includes(i) ? '' : `${dot(i)}/>`).join('')}
      ${leads.map((position, i) => `${dot(position)} class="lead${i < counts.before ? ' early' : ''}"/>`).join('')}
    </svg>
    <div class="dots-bar"><p aria-live="polite"></p><div role="group" aria-label="Compare the landing page">
      <button type="button" data-when="before">Before</button><button type="button" data-when="after">After</button></div></div>`;
  function show(when) {
    root.dataset.when = when;
    root.querySelector('p').innerHTML = `<strong>${counts[when]}</strong> leads per 1,000 visitors`;
    root.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.when === when)));
  }
  root.addEventListener('click', event => { if (event.target.dataset.when) show(event.target.dataset.when); });
  show('after');
})();
