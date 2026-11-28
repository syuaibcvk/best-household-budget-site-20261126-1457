// views-reports.js — the month in review: three-month bars, category
// changes against last month, and plain-language insights.

import { CATEGORIES } from './data.js';
import { monthlyBars } from './charts.js';
import { money, moneyExact, percent, signedMoney } from './format.js';
import { recentMonths, spentByCategory, totalsFor } from './store.js';
import { addMonths, monthLabel } from './format.js';
import { categoryName, esc, pageHead } from './ui.js';

function deltaCell(change, previous) {
  if (!change) return '<span>no change</span>';
  const pct = previous ? ' (' + (change > 0 ? '+' : '') + percent(change, previous) + '%)' : '';
  const tone = change > 0 ? 'delta-up' : 'delta-down';
  return '<span class="' + tone + '">' + signedMoney(change) + pct + '</span>';
}

function insights(state) {
  const current = spentByCategory(state.month);
  const previousMonth = addMonths(state.month, -1);
  const previous = spentByCategory(previousMonth);
  const totals = totalsFor(state.month);
  const previousTotals = totalsFor(previousMonth);
  const changes = CATEGORIES
    .filter((category) => category.kind !== 'save')
    .map((category) => ({ category, change: (current[category.id] || 0) - (previous[category.id] || 0) }))
    .sort((a, b) => Math.abs(b.change) - Math.abs(a.change));
  const biggest = changes[0];
  const overPlan = CATEGORIES.filter((category) => category.kind !== 'save' && current[category.id] > (state.plans[category.id] || 0));
  const items = [];
  if (biggest && biggest.change !== 0) {
    items.push(biggest.category.name + ' moved most: ' + signedMoney(biggest.change) + ' against ' + monthLabel(previousMonth) + '. One-off or a new habit? The Ledger knows.');
  }
  items.push('Savings rate: ' + percent(totals.saved, totals.income) + '% of income this month, against ' + percent(previousTotals.saved, previousTotals.income) + '% last month. The 50/30/20 guide asks for 20%.');
  if (overPlan.length) {
    items.push(overPlan.map((category) => category.name).join(' and ') + ' ran over plan. Either the plan is too tight or the month had a story — adjust one of them honestly.');
  } else {
    items.push('Every spending category stayed inside its plan. Rare month — bank the difference before it evaporates.');
  }
  const groceries = current.groceries || 0;
  items.push('Groceries came to ' + money(groceries) + ', about ' + money(groceries / 4.3) + ' a week for four people. A list and one weekly shop is what keeps it there.');
  items.push(totals.left >= 0
    ? money(totals.left) + ' is still unspent. Sweep it to a goal now, while the month still remembers why.'
    : 'The month is ' + money(-totals.left) + ' ahead of income. Cover it from the cushion, not the emergency fund, and trim one want next month.');
  return items.map((text) => '<li>' + esc(text) + '</li>').join('');
}

export function renderReports(state) {
  const months = recentMonths(3).map((key) => ({ key, ...totalsFor(key) }));
  const current = spentByCategory(state.month);
  const previousMonth = addMonths(state.month, -1);
  const previous = spentByCategory(previousMonth);
  const rows = CATEGORIES.map((category) => {
    const now = current[category.id] || 0;
    const before = previous[category.id] || 0;
    return '<tr><td>' + categoryName(category) + '</td>'
      + '<td class="num">' + moneyExact(now) + '</td>'
      + '<td class="num">' + moneyExact(before) + '</td>'
      + '<td class="num">' + deltaCell(now - before, before) + '</td></tr>';
  }).join('');
  return pageHead(state, 'Reports', 'Three months side by side, then what changed and what to do about it.', true)
    + '<div class="report-grid">'
    + '<section class="card"><h2>Income, spending, saving</h2>' + monthlyBars(months)
    + '<div class="chart-legend"><span><span class="dot" style="background:#17594a"></span>Income</span>'
    + '<span><span class="dot" style="background:#b3502e"></span>Spent</span>'
    + '<span><span class="dot" style="background:#b97e14"></span>Saved</span></div>'
    + '<p class="form-note">Saving happens on payday in this house, so the amber bar rarely collapses — even in coat-buying months.</p></section>'
    + '<section class="card"><h2>What stands out</h2><ul class="insight-list">' + insights(state) + '</ul></section>'
    + '</div>'
    + '<section class="card"><h2>Category changes — ' + esc(monthLabel(state.month)) + ' vs ' + esc(monthLabel(previousMonth)) + '</h2>'
    + '<table><thead><tr><th>Category</th><th class="num">This month</th><th class="num">Last month</th><th class="num">Change</th></tr></thead>'
    + '<tbody>' + rows + '</tbody></table>'
    + '<p class="form-note">Red means spending rose; for Savings & debt a rise is the good kind. Judge a change by its story in the Ledger, not by its colour alone.</p></section>';
}
