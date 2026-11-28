// views-dashboard.js — the home view: month KPIs, a spending donut,
// categories to watch, bills still due, goals, and recent entries.

import { CATEGORIES, DEMO_TODAY, HOUSEHOLD_NAME } from './data.js';
import { donutChart } from './charts.js';
import { dueDateLabel, money, moneyExact, percent, prettyDate, signedMoney } from './format.js';
import { billsSummary, categoryById, monthTransactions, spentByCategory, totalsFor } from './store.js';
import { addMonths } from './format.js';
import { categoryName, esc, goalBar, pageHead, progressBar, statusTag } from './ui.js';

function kpiCard(label, value, note, tone) {
  return '<div class="card kpi' + (tone ? ' ' + tone : '') + '">'
    + '<div class="kpi-label">' + esc(label) + '</div>'
    + '<div class="kpi-value">' + esc(value) + '</div>'
    + '<div class="kpi-note">' + esc(note) + '</div></div>';
}

function deltaNote(current, previous, lowerIsBetter) {
  const change = current - previous;
  if (!change) return 'same as last month';
  const good = lowerIsBetter ? change < 0 : change > 0;
  return signedMoney(change) + ' vs last month' + (good ? ' — good direction' : ' — worth a look');
}

function insightText(state) {
  const spent = spentByCategory(state.month);
  const totals = totalsFor(state.month);
  const bills = billsSummary(state.month);
  const over = CATEGORIES
    .filter((category) => category.kind !== 'save' && spent[category.id] > (state.plans[category.id] || 0))
    .map((category) => category.name + ' ' + money(spent[category.id] - state.plans[category.id]) + ' over plan');
  const savingsRate = percent(totals.saved, totals.income);
  const parts = [];
  if (over.length) parts.push(over.join(' and ') + '.');
  if (bills.dueTotal) parts.push(money(bills.dueTotal) + ' of bills still due this month.');
  parts.push('Savings rate so far: ' + savingsRate + '% of income.');
  if (totals.left >= 0) parts.push(money(totals.left) + ' still unspent.');
  else parts.push('Spending is ' + money(-totals.left) + ' ahead of income — trim a want before month-end.');
  return parts.join(' ');
}

function donutSlices(state) {
  const spent = spentByCategory(state.month);
  const ranked = CATEGORIES
    .filter((category) => category.kind !== 'save')
    .map((category) => ({ label: category.name, value: spent[category.id] || 0, color: category.color }))
    .filter((slice) => slice.value > 0)
    .sort((a, b) => b.value - a.value);
  const top = ranked.slice(0, 5);
  const rest = ranked.slice(5).reduce((sum, slice) => sum + slice.value, 0);
  if (rest > 0) top.push({ label: 'Everything else', value: rest, color: '#c9bda6' });
  return top;
}

function watchRows(state) {
  const spent = spentByCategory(state.month);
  return CATEGORIES
    .filter((category) => category.kind !== 'save')
    .map((category) => {
      const plan = state.plans[category.id] || 0;
      const used = plan > 0 ? percent(spent[category.id] || 0, plan) : ((spent[category.id] || 0) > 0 ? 101 : 0);
      return { category, plan, spent: spent[category.id] || 0, used };
    })
    .sort((a, b) => b.used - a.used)
    .slice(0, 5)
    .map((row) => '<li><div class="watch-top"><span class="name">' + categoryName(row.category) + '</span>'
      + '<span>' + money(row.spent) + ' of ' + money(row.plan) + ' ' + statusTag(row.used) + '</span></div>'
      + progressBar(row.used) + '</li>')
    .join('');
}

function upcomingBills(state) {
  const { bills } = billsSummary(state.month);
  const unpaid = bills.filter((bill) => !bill.paid);
  if (!unpaid.length) return '<p class="empty-note">Every bill for this month is paid. Nothing looming.</p>';
  return '<ul class="plain-list">' + unpaid.map((bill) =>
    '<li><span><strong>' + esc(bill.name) + '</strong><br><small>due <span class="due-soon">'
    + esc(dueDateLabel(state.month, bill.dueDay)) + '</span>' + (bill.autopay ? ' · autopay' : '') + '</small></span>'
    + '<span>' + moneyExact(bill.amount) + '</span></li>').join('') + '</ul>';
}

function goalsSnapshot(state) {
  const open = state.goals.filter((goal) => goal.saved < goal.target).slice(0, 3);
  if (!open.length) return '<p class="empty-note">All goals reached — add the next one on the Goals page.</p>';
  return '<ul class="watch-list">' + open.map((goal) => {
    const done = percent(goal.saved, goal.target);
    return '<li><div class="watch-top"><span class="name">' + esc(goal.name) + '</span>'
      + '<span>' + money(goal.saved) + ' of ' + money(goal.target) + '</span></div>' + goalBar(done) + '</li>';
  }).join('') + '</ul>';
}

function recentEntries(state) {
  const recent = monthTransactions(state.month).slice(0, 5);
  if (!recent.length) return '<p class="empty-note">No entries this month yet — add the first one in the Ledger.</p>';
  return '<ul class="plain-list">' + recent.map((item) => {
    const category = categoryById(item.categoryId);
    const tone = item.type === 'in' ? 'amount-in' : item.type === 'save' ? 'amount-save' : 'amount-out';
    const sign = item.type === 'in' ? '+' : item.type === 'save' ? '→ ' : '-';
    return '<li><span><strong>' + esc(item.description) + '</strong><br><small>' + esc(prettyDate(item.date))
      + ' · ' + esc(category.name) + '</small></span><span class="' + tone + '">' + sign + moneyExact(item.amount) + '</span></li>';
  }).join('') + '</ul>';
}

export function renderDashboard(state) {
  const totals = totalsFor(state.month);
  const previous = totalsFor(addMonths(state.month, -1));
  const slices = donutSlices(state);
  const legend = slices.map((slice) =>
    '<li><span class="dot" style="background:' + slice.color + '"></span>' + esc(slice.label)
    + '<span class="amt">' + money(slice.value) + '</span></li>').join('');
  const lede = HOUSEHOLD_NAME + ' · two incomes, two kids, one plan. Figures as of ' + prettyDate(DEMO_TODAY) + '.';
  return pageHead(state, 'Dashboard', lede, true)
    + '<div class="kpi-row">'
    + kpiCard('Income', money(totals.income), deltaNote(totals.income, previous.income, false), '')
    + kpiCard('Spent', money(totals.spent), deltaNote(totals.spent, previous.spent, true), 'terra')
    + kpiCard('Saved', money(totals.saved), percent(totals.saved, totals.income) + '% of income', 'amber')
    + kpiCard('Left this month', money(totals.left), totals.left >= 0 ? 'after spending and saving' : 'ahead of income — see Budget', '')
    + '</div>'
    + '<div class="insight-strip"><strong>This month at a glance:</strong> ' + esc(insightText(state)) + '</div>'
    + '<div class="dash-grid">'
    + '<section class="card"><h2>Where the money went <a class="card-link" href="#/reports">Reports →</a></h2>'
    + '<div class="donut-wrap">' + donutChart(slices, money(totals.spent), 'spent')
    + '<ul class="legend">' + legend + '</ul></div></section>'
    + '<section class="card"><h2>Categories to watch <a class="card-link" href="#/budget">Budget →</a></h2>'
    + '<ul class="watch-list">' + watchRows(state) + '</ul></section>'
    + '</div>'
    + '<div class="dash-row2">'
    + '<section class="card"><h2>Bills still due <a class="card-link" href="#/bills">Bills →</a></h2>' + upcomingBills(state) + '</section>'
    + '<section class="card"><h2>Savings goals <a class="card-link" href="#/goals">Goals →</a></h2>' + goalsSnapshot(state) + '</section>'
    + '<section class="card"><h2>Recent entries <a class="card-link" href="#/ledger">Ledger →</a></h2>' + recentEntries(state) + '</section>'
    + '</div>';
}
