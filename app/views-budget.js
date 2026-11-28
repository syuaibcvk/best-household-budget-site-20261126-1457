// views-budget.js — the monthly plan: 50/30/20 split cards and an
// editable planned amount for every category, with spent-so-far bars.

import { CATEGORIES, KIND_LABELS, KIND_TARGETS } from './data.js';
import { money, moneyExact, percent } from './format.js';
import { kindTotals, plannedTotal, spentByCategory, totalsFor } from './store.js';
import { categoryName, esc, kindTag, pageHead, progressBar, statusTag } from './ui.js';

const KIND_NOTES = {
  need: 'Rent, food at home, bills, transport, health, the kids.',
  want: 'Eating out, shopping, fun, looking after yourselves.',
  save: 'Emergency fund first, then goals and extra debt payments.',
};

function splitCard(kind, figures, income) {
  const share = percent(figures.planned, income);
  const target = KIND_TARGETS[kind];
  const verdict = kind === 'save'
    ? (share >= target ? 'At or above the 20% guide — strong.' : 'Below the 20% guide — nudge it up when a want frees money.')
    : (share <= target ? 'Inside the ' + target + '% guide.' : 'Above the ' + target + '% guide — housing usually explains this.');
  return '<section class="card split-card"><h2>' + esc(KIND_LABELS[kind]) + ' <span class="tag">guide ' + target + '%</span></h2>'
    + '<div class="big">' + money(figures.planned) + ' <small>planned · ' + share + '% of income</small></div>'
    + '<p>' + esc(KIND_NOTES[kind]) + '</p>'
    + '<p><strong>' + money(figures.spent) + '</strong> ' + (kind === 'save' ? 'moved so far' : 'spent so far')
    + ' · ' + esc(verdict) + '</p></section>';
}

function budgetRow(category, plan, spent) {
  const used = plan > 0 ? percent(spent, plan) : (spent > 0 ? 101 : 0);
  const usedLabel = plan > 0 ? used + '%' : (spent > 0 ? 'no plan' : '0%');
  const left = plan - spent;
  return '<tr><td>' + categoryName(category) + ' ' + kindTag(category) + '</td>'
    + '<td class="num"><input class="plan-input" type="number" min="0" step="10" value="' + plan
    + '" data-plan-cat="' + category.id + '" aria-label="Planned amount for ' + esc(category.name) + '"></td>'
    + '<td class="num">' + moneyExact(spent) + '</td>'
    + '<td class="num">' + (left >= 0 ? moneyExact(left) : '<span class="amount-out">' + moneyExact(left) + '</span>') + '</td>'
    + '<td>' + progressBar(used) + '</td>'
    + '<td class="hide-phone">' + statusTag(used) + ' <small>' + usedLabel + '</small></td></tr>';
}

export function renderBudget(state) {
  const totals = totalsFor(state.month);
  const kinds = kindTotals(state.month);
  const spent = spentByCategory(state.month);
  const planned = plannedTotal();
  const cushion = totals.income - planned;
  const rows = CATEGORIES.map((category) => budgetRow(category, state.plans[category.id] || 0, spent[category.id] || 0)).join('');
  return pageHead(state, 'Budget', 'Plan each category once; the bars fill as the month’s entries land.', true)
    + '<div class="split-grid">'
    + splitCard('need', kinds.need, totals.income)
    + splitCard('want', kinds.want, totals.income)
    + splitCard('save', kinds.save, totals.income)
    + '</div>'
    + '<section class="card"><h2>Category plan <button type="button" class="btn btn-ghost btn-small" data-action="reset-plans">Restore starter plan</button></h2>'
    + '<table class="budget-table"><thead><tr><th>Category</th><th class="num">Planned $</th><th class="num">Spent</th><th class="num">Left</th><th>Progress</th><th class="hide-phone">Status</th></tr></thead>'
    + '<tbody>' + rows + '</tbody>'
    + '<tfoot><tr><td><strong>All categories</strong></td><td class="num"><strong>' + money(planned) + '</strong></td>'
    + '<td class="num"><strong>' + money(totals.spent + totals.saved) + '</strong></td>'
    + '<td class="num"><strong>' + money(planned - totals.spent - totals.saved) + '</strong></td><td colspan="2"></td></tr></tfoot></table>'
    + '<p class="form-note">Type a new planned amount and press Enter or click away — it saves at once and every bar, card, and report follows. '
    + 'Income this month is ' + money(totals.income) + ', so the plan leaves a ' + money(cushion) + ' cushion unassigned. '
    + 'Keep a cushion: it absorbs the month’s small surprises without touching savings.</p></section>';
}
