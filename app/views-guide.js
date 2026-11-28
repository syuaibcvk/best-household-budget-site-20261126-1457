// views-guide.js — practical household money guidance plus a working
// checklist the household ticks off as habits stick.

import { money, percent } from './format.js';
import { kindTotals, totalsFor } from './store.js';
import { esc, pageHead } from './ui.js';

function checklistCard(state) {
  const doneCount = state.checklist.filter((item) => item.done).length;
  const items = state.checklist.map((item) =>
    '<li><label><input type="checkbox" data-check-id="' + item.id + '"' + (item.done ? ' checked' : '') + '>'
    + '<span class="' + (item.done ? 'done' : '') + '">' + esc(item.text) + '</span></label></li>').join('');
  return '<section class="card"><h2>Household money checklist</h2>'
    + '<p><strong>' + doneCount + ' of ' + state.checklist.length + ' habits in place.</strong> Tick one off when it survives a full month, not a good week.</p>'
    + '<ul class="check-list">' + items + '</ul></section>';
}

function splitCard(state) {
  const totals = totalsFor(state.month);
  const kinds = kindTotals(state.month);
  return '<section class="card guide-card"><h2>The 50/30/20 split, in your numbers</h2><ul>'
    + '<li><strong>Needs near 50%:</strong> this household plans ' + money(kinds.need.planned) + ' (' + percent(kinds.need.planned, totals.income) + '% of income). Housing is the lever — everything else is small change beside rent.</li>'
    + '<li><strong>Wants near 30%:</strong> planned at ' + money(kinds.want.planned) + ' (' + percent(kinds.want.planned, totals.income) + '%). Wants are not the enemy; unplanned wants are.</li>'
    + '<li><strong>Savings near 20%:</strong> planned at ' + money(kinds.save.planned) + ' (' + percent(kinds.save.planned, totals.income) + '%). Below 20% is fine while the emergency fund is young — direction matters more than the exact split.</li>'
    + '<li>Revisit the split after any pay change, rent rise, or new regular bill. Five minutes on the Budget page.</li>'
    + '</ul></section>';
}

export function renderGuide(state) {
  return pageHead(state, 'Guide', 'Short, specific habits for a household budget that survives real life.', false)
    + '<div class="guide-grid">'
    + checklistCard(state)
    + splitCard(state)
    + '<section class="card guide-card"><h2>Groceries without the creep</h2><ul>'
    + '<li>One main shop a week with a list written from the meal plan. Top-ups are where budgets leak — this household caps them at one $40 run.</li>'
    + '<li>Set the weekly cap from your own last month, not from an internet average. The Reports page shows your real weekly figure.</li>'
    + '<li>Keep a “use it up” night before shopping day. It regularly saves a full basket of food from the bin.</li>'
    + '<li>Price the basket, not the item: swaps only count if the weekly total falls.</li>'
    + '</ul></section>'
    + '<section class="card guide-card"><h2>Bills on a calendar</h2><ul>'
    + '<li>List every regular bill with its due day — the Bills page does this. Cluster autopay dates just after payday where providers allow it.</li>'
    + '<li>Read every bill even when autopay handles it. A wrong meter reading caught in week one costs nothing; caught in month six it costs a phone queue.</li>'
    + '<li>Annual bills (insurance, car service) get a monthly slice in Savings & debt so they never ambush a single month.</li>'
    + '<li>Review subscriptions quarterly: streaming, apps, memberships. Cancel one per review, or consciously re-choose it.</li>'
    + '</ul></section>'
    + '<section class="card guide-card"><h2>Building the emergency fund</h2><ul>'
    + '<li>First milestone: $1,000. It turns most surprises into errands instead of debts.</li>'
    + '<li>Then one month of essentials, then three. This household is at ' + money(state.goals[0] ? state.goals[0].saved : 0) + ' and climbing.</li>'
    + '<li>Move the money on payday, automatically. Savings that wait for month-end rarely survive it.</li>'
    + '<li>Keep it boring and reachable: instant-access savings, not investments. Its job is calm, not growth.</li>'
    + '</ul></section>'
    + '<section class="card guide-card"><h2>When a month goes sideways</h2><ul>'
    + '<li>Pause wants first, in this order: dining out, shopping, then fun. Needs and the savings transfer stay until the picture is clear.</li>'
    + '<li>Use the cushion before the emergency fund. The cushion is for ordinary wobble; the fund is for job loss and broken boilers.</li>'
    + '<li>Call providers before missing a payment. A moved due date is common; a missed-payment mark lingers.</li>'
    + '<li>Write down what happened in the Ledger description. Next year’s you will want the story, not just the number.</li>'
    + '</ul></section>'
    + '</div>';
}
