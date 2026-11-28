// views-ledger.js — every money movement for the month: add entries,
// filter by search, category, and type, and delete mistakes.

import { CATEGORIES, DEMO_TODAY, INCOME_CATEGORY } from './data.js';
import { defaultDateForMonth, moneyExact, prettyDate } from './format.js';
import { categoryById, monthTransactions } from './store.js';
import { categoryName, esc, pageHead } from './ui.js';

export const ledgerFilters = { query: '', categoryId: 'all', type: 'all' };

function categoryOptions(selected) {
  const all = [INCOME_CATEGORY, ...CATEGORIES];
  return all.map((category) =>
    '<option value="' + category.id + '"' + (category.id === selected ? ' selected' : '') + '>' + esc(category.name) + '</option>').join('');
}

function filteredEntries(state) {
  const query = ledgerFilters.query.trim().toLowerCase();
  return monthTransactions(state.month).filter((item) => {
    if (ledgerFilters.categoryId !== 'all' && item.categoryId !== ledgerFilters.categoryId) return false;
    if (ledgerFilters.type !== 'all' && item.type !== ledgerFilters.type) return false;
    if (query && !item.description.toLowerCase().includes(query)) return false;
    return true;
  });
}

function amountCell(item) {
  if (item.type === 'in') return '<span class="amount-in">+' + moneyExact(item.amount) + '</span>';
  if (item.type === 'save') return '<span class="amount-save">→ ' + moneyExact(item.amount) + '</span>';
  return '<span class="amount-out">-' + moneyExact(item.amount) + '</span>';
}

export function ledgerResults(state) {
  const entries = filteredEntries(state);
  const inTotal = entries.filter((item) => item.type === 'in').reduce((sum, item) => sum + item.amount, 0);
  const outTotal = entries.filter((item) => item.type === 'out').reduce((sum, item) => sum + item.amount, 0);
  const saveTotal = entries.filter((item) => item.type === 'save').reduce((sum, item) => sum + item.amount, 0);
  const summary = '<p class="form-note">' + entries.length + ' entries shown · in ' + moneyExact(inTotal)
    + ' · out ' + moneyExact(outTotal) + ' · to savings ' + moneyExact(saveTotal) + '</p>';
  if (!entries.length) {
    return summary + '<p class="empty-note">Nothing matches. Clear the search or pick another category — or add the entry on the left.</p>';
  }
  const rows = entries.map((item) => {
    const category = categoryById(item.categoryId);
    return '<tr><td class="hide-phone">' + esc(prettyDate(item.date)) + '</td>'
      + '<td><span class="tx-desc">' + esc(item.description) + '</span><br><span class="tx-meta">' + categoryName(category) + '</span></td>'
      + '<td class="num">' + amountCell(item) + '</td>'
      + '<td class="num"><button type="button" class="btn btn-danger btn-small" data-action="del-tx" data-id="' + item.id + '" aria-label="Delete ' + esc(item.description) + '">Delete</button></td></tr>';
  }).join('');
  return summary + '<table><thead><tr><th class="hide-phone">Date</th><th>Entry</th><th class="num">Amount</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>';
}

export function renderLedger(state) {
  const defaultDate = defaultDateForMonth(state.month, DEMO_TODAY);
  return pageHead(state, 'Ledger', 'Add what actually happened; the budget bars and reports update themselves.', true)
    + '<div class="ledger-layout">'
    + '<section class="card"><h2>Add an entry</h2>'
    + '<form data-form="add-transaction"><div class="form-grid">'
    + '<label>Date<input type="date" name="date" value="' + defaultDate + '" required></label>'
    + '<label>Amount $<input type="number" name="amount" min="0.01" step="0.01" placeholder="42.50" required></label>'
    + '<label class="wide">Description<input type="text" name="description" placeholder="Market Basket — weekly shop" required></label>'
    + '<label>Category<select name="categoryId">' + categoryOptions('groceries') + '</select></label>'
    + '<label>Type<select name="type"><option value="out">Money out</option><option value="in">Money in</option><option value="save">To savings</option></select></label>'
    + '</div><p class="form-note" data-note>Tip: record savings transfers as “To savings” so the savings rate stays honest.</p>'
    + '<button type="submit" class="btn">Add entry</button></form></section>'
    + '<section class="card"><h2>This month’s entries</h2>'
    + '<div class="filter-row">'
    + '<label>Search<input type="search" id="ledger-search" placeholder="rent, fuel, café…" value="' + esc(ledgerFilters.query) + '"></label>'
    + '<label>Category<select id="ledger-category"><option value="all">All categories</option>' + categoryOptions(ledgerFilters.categoryId) + '</select></label>'
    + '<label>Type<select id="ledger-type"><option value="all"' + (ledgerFilters.type === 'all' ? ' selected' : '') + '>All types</option>'
    + '<option value="out"' + (ledgerFilters.type === 'out' ? ' selected' : '') + '>Money out</option>'
    + '<option value="in"' + (ledgerFilters.type === 'in' ? ' selected' : '') + '>Money in</option>'
    + '<option value="save"' + (ledgerFilters.type === 'save' ? ' selected' : '') + '>To savings</option></select></label>'
    + '</div><div id="ledger-results">' + ledgerResults(state) + '</div></section>'
    + '</div>';
}
