// views-goals.js — savings goals with progress, one-tap contributions
// that also land in the ledger, and a form for new goals.

import { DEMO_TODAY } from './data.js';
import { defaultDateForMonth, money, moneyExact, percent, prettyDate } from './format.js';
import { esc, goalBar, pageHead } from './ui.js';

function goalCard(goal) {
  const done = percent(goal.saved, goal.target);
  const remaining = Math.max(0, goal.target - goal.saved);
  const status = remaining <= 0
    ? '<span class="tag">Reached</span>'
    : '<small>' + money(remaining) + ' to go · target ' + esc(prettyDate(goal.targetDate)) + ' ' + esc(goal.targetDate.slice(0, 4)) + '</small>';
  return '<section class="card goal-card"><div class="goal-top"><h2>' + esc(goal.name) + '</h2>'
    + '<span class="goal-pct">' + done + '%</span></div>'
    + goalBar(done)
    + '<p><strong>' + moneyExact(goal.saved) + '</strong> of ' + money(goal.target) + ' · ' + status + '</p>'
    + '<p>' + esc(goal.note) + '</p>'
    + '<form class="goal-form" data-form="contribute" data-goal="' + goal.id + '">'
    + '<input type="number" name="amount" min="1" step="1" placeholder="Add $" aria-label="Contribution to ' + esc(goal.name) + '" required>'
    + '<button type="submit" class="btn btn-small">Add</button></form>'
    + '<p class="form-note" data-note>Contributions also appear in the Ledger as savings.</p></section>';
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = state.goals.reduce((sum, goal) => sum + goal.target, 0);
  const cards = state.goals.map(goalCard).join('');
  const defaultDate = defaultDateForMonth(state.month, DEMO_TODAY);
  return pageHead(state, 'Savings goals', 'Named goals get funded; vague leftovers get spent. Total saved: ' + money(totalSaved) + ' of ' + money(totalTarget) + '.', false)
    + '<div class="goal-grid">' + cards + '</div>'
    + '<section class="card" style="margin-top:12px"><h2>Start a new goal</h2>'
    + '<form data-form="add-goal"><div class="form-row">'
    + '<label>Goal name<input type="text" name="name" placeholder="Winter tyres & service" required></label>'
    + '<label>Target $<input type="number" name="target" min="1" step="1" placeholder="450" required></label>'
    + '<label>Already saved $<input type="number" name="saved" min="0" step="1" value="0"></label>'
    + '<label>Target date<input type="date" name="targetDate" value="' + defaultDate + '"></label>'
    + '<label>Why it matters<input type="text" name="note" placeholder="One line you will still believe in March"></label>'
    + '</div><p class="form-note" data-note>Small, dated goals beat one giant vague one. Fund the emergency pot first.</p>'
    + '<button type="submit" class="btn">Add goal</button></form></section>';
}
