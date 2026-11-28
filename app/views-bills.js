// views-bills.js — recurring bills: tick each one off as it is paid,
// see what is still due, and add new regular bills.

import { CATEGORIES } from './data.js';
import { dueDateLabel, money, moneyExact, monthShortLabel } from './format.js';
import { billsSummary, categoryById } from './store.js';
import { esc, pageHead } from './ui.js';

function billRow(state, bill) {
  const category = categoryById(bill.categoryId);
  const due = bill.paid
    ? 'paid for ' + esc(monthShortLabel(state.month))
    : 'due <span class="due-soon">' + esc(dueDateLabel(state.month, bill.dueDay)) + '</span>';
  return '<div class="bill-row' + (bill.paid ? ' paid' : '') + '">'
    + '<input type="checkbox" data-bill-id="' + bill.id + '"' + (bill.paid ? ' checked' : '')
    + ' aria-label="Mark ' + esc(bill.name) + ' paid">'
    + '<span><span class="bill-name">' + esc(bill.name) + '</span><br><small>' + due + ' · ' + esc(category.name)
    + (bill.autopay ? ' · autopay' : ' · pay by hand') + '</small></span>'
    + '<span class="bill-amt">' + moneyExact(bill.amount) + '</span></div>';
}

export function renderBills(state) {
  const summary = billsSummary(state.month);
  const rows = summary.bills.map((bill) => billRow(state, bill)).join('');
  const categoryOptions = CATEGORIES.map((category) =>
    '<option value="' + category.id + '">' + esc(category.name) + '</option>').join('');
  return pageHead(state, 'Bills', 'The regulars, in due-date order. Tick one off and it stays ticked for this month.', true)
    + '<div class="two-col">'
    + '<section class="card"><h2>Regular bills</h2>' + rows
    + '<p class="form-note">Paid so far: <strong>' + money(summary.paidTotal) + '</strong> of ' + money(summary.total)
    + '. Still due: <strong>' + money(summary.dueTotal) + '</strong>. '
    + 'Autopay bills still deserve a glance — amounts drift, and a failed debit is cheaper to catch early.</p></section>'
    + '<section class="card"><h2>Add a regular bill</h2>'
    + '<form data-form="add-bill"><div class="form-grid">'
    + '<label class="wide">Name<input type="text" name="name" placeholder="Water" required></label>'
    + '<label>Amount $<input type="number" name="amount" min="0.01" step="0.01" placeholder="54.00" required></label>'
    + '<label>Due day<input type="number" name="dueDay" min="1" max="31" value="15" required></label>'
    + '<label>Category<select name="categoryId">' + categoryOptions + '</select></label>'
    + '<label>Autopay<select name="autopay"><option value="no">Pay by hand</option><option value="yes">Autopay</option></select></label>'
    + '</div><p class="form-note" data-note>New bills appear every month from now on; tick each month separately.</p>'
    + '<button type="submit" class="btn">Add bill</button></form></section>'
    + '</div>';
}
