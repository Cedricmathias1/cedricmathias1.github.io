/* Playable reusable-cup journey for the home page hero.
   One state object, one render function. Nothing is stored or sent. */
(() => {
  'use strict';
  const root = document.getElementById('cup-demo');
  if (!root) return;

  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const CUP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M3 9h14v1h1.5a3.5 3.5 0 0 1 0 7h-2A5 5 0 0 1 12 20H8a5 5 0 0 1-5-5zm14 3v3h1.5a1.5 1.5 0 0 0 0-3zM7 3h1.6v4H7zm4.2 0h1.6v4h-1.6z"/></svg>';
  const start = () => ({ step: 'morning', ownCup: false, stamps: [] });
  let state = start();
  let reminder = true;

  // What the visitor sees beside the phone: the reason behind each screen.
  const notes = {
    morning: ['Remember the cup', 'People already owned a reusable cup. They forgot to bring it, so the prompt arrives before they leave.'],
    forgot: ['The moment we designed for', 'No reminder, so the cup is still at home. By the time you reach the till, it is too late to choose.'],
    till: ['Scan at the till', 'One scan, like any loyalty card. We kept it to one step so it should not slow the queue.'],
    stamped: ['See what it earned', 'The stamp lands straight away, so the reward is tied to the habit you just repeated.'],
    done: ['Six coffees, one free', 'Turn the reminder off and play it again to see the problem we started from.']
  };

  function view() {
    const day = DAYS[Math.min(state.stamps.length, 5)];
    const today = DAYS[Math.max(state.stamps.length - 1, 0)];
    const own = state.stamps.filter(Boolean).length;
    switch (state.step) {
      case 'morning': return {
        time: '8:00', day, note: 'morning', title: 'Coffee this morning?', text: 'Your cup is by the door. Bring it along.',
        actions: [['Bring my cup', () => go('till', true)], ['Not today', () => go('till', false)]] };
      case 'till': return {
        time: '8:30', day, note: !state.ownCup && !reminder ? 'forgot' : 'till',
        title: state.ownCup ? 'You brought your cup' : 'Paper cup today', text: 'Show this at the till.', barcode: true,
        actions: [['Scan', scan]] };
      case 'stamped': return {
        time: '8:31', day: today, note: 'stamped', title: state.ownCup ? 'Stamp earned with your cup' : 'Stamp earned',
        text: `${6 - state.stamps.length} more until a free coffee.`, actions: [['Next day', nextDay]] };
      default: return {
        time: '8:31', day: today, note: 'done', title: 'Your next coffee is free',
        text: `You brought your own cup ${own} ${own === 1 ? 'time' : 'times'} out of 6.`, actions: [['Play again', restart]] };
    }
  }

  function go(step, ownCup) { state.step = step; state.ownCup = ownCup; render(true); }
  function scan() {
    state.stamps.push(state.ownCup);
    state.step = state.stamps.length === 6 ? 'done' : 'stamped';
    render(true);
  }
  // With no reminder there is no morning prompt: the day starts at the till.
  function nextDay() { go(reminder ? 'morning' : 'till', false); }
  function restart() { state = start(); nextDay(); }

  root.innerHTML = `
    <div class="demo-note" aria-live="polite"><strong></strong><p></p></div>
    <div class="demo-phone">
      <div class="demo-status"><span data-time></span><span data-day></span></div>
      <div class="demo-screen"><h3></h3><p></p><div class="demo-barcode" aria-hidden="true"></div><div class="demo-actions"></div></div>
      <ol class="demo-stamps" aria-label="Coffee stamps"></ol>
      <label class="demo-reminder"><span>Morning reminder</span><input type="checkbox" role="switch" checked></label>
    </div>`;
  const $ = selector => root.querySelector(selector);

  function render(moveFocus) {
    const v = view();
    const [heading, reason] = notes[v.note];
    $('.demo-note strong').textContent = heading;
    $('.demo-note p').textContent = reason;
    $('[data-time]').textContent = v.time;
    $('[data-day]').textContent = v.day;
    $('.demo-screen h3').textContent = v.title;
    $('.demo-screen p').textContent = v.text;
    $('.demo-barcode').hidden = !v.barcode;
    $('.demo-actions').replaceChildren(...v.actions.map(([label, action]) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = label;
      button.addEventListener('click', action);
      return button;
    }));
    const justScanned = state.step === 'stamped' || state.step === 'done';
    $('.demo-stamps').replaceChildren(...DAYS.map((_, i) => {
      const li = document.createElement('li');
      const stamp = state.stamps[i];
      const label = stamp === undefined ? 'empty' : stamp ? 'own cup' : 'paper cup';
      if (stamp !== undefined) li.className = stamp ? 'own' : 'paper';
      if (justScanned && i === state.stamps.length - 1) li.classList.add('new');
      li.innerHTML = `${CUP}<span class="sr-only">Stamp ${i + 1}: ${label}</span>`;
      return li;
    }));
    if (moveFocus) $('.demo-actions button').focus({ preventScroll: true });
  }

  $('input').addEventListener('change', event => {
    reminder = event.target.checked;
    if (state.step === 'morning' && !reminder) state.step = 'till', state.ownCup = false;
    else if (state.step === 'till' && reminder && !state.ownCup) state.step = 'morning';
    render(false);
  });
  render(false);
})();
