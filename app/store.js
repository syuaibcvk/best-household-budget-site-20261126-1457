// store.js — household state: loading, saving, month switching, the
// figures every view reads, and the mutations behind each control.

import { CATEGORIES, INCOME_CATEGORY, STARTER_PLANS, buildSeedState } from './data.js';
import { addMonths, monthKeyOf, roundToCents } from './format.js';

const STORAGE_KEY = 'hearthledger-v1';

const memoryStorage = {
  value: null,
  getItem() { return this.value; },
  setItem(key, next) { this.value = next; },
};

function storage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch (error) {
    return memoryStorage;
  }
  return memoryStorage;
}

let state = loadState();
let idCounter = 0;

function isUsableState(candidate) {
  return Boolean(candidate)
    && candidate.version === 1
    && typeof candidate.month === 'string'
    && Array.isArray(candidate.transactions)
    && Array.isArray(candidate.bills)
    && Array.isArray(candidate.goals)
    && Array.isArray(candidate.checklist)
    && candidate.plans && typeof candidate.plans === 'object';
}

function loadState() {
  try {
    const raw = storage().getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isUsableState(parsed)) return parsed;
    }
  } catch (error) {
    // A damaged save falls back to the demo household below.
  }
  return buildSeedState();
}

function saveState() {
  try {
    storage().setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Storage can be unavailable (private mode); the page still works.
  }
}

export function getState() {
  return state;
}

export function resetDemo() {
  state = buildSeedState();
  saveState();
}

export function resetPlans() {
  state.plans = { ...STARTER_PLANS };
  saveState();
}

export function moveMonth(delta) {
  state.month = addMonths(state.month, delta);
  saveState();
}

export function categoryById(categoryId) {
  if (categoryId === INCOME_CATEGORY.id) return INCOME_CATEGORY;
  return CATEGORIES.find((category) => category.id === categoryId) || INCOME_CATEGORY;
}

export function monthTransactions(monthKey) {
  return state.transactions
    .filter((item) => monthKeyOf(item.date) === monthKey)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function totalsFor(monthKey) {
  let income = 0;
  let spent = 0;
  let saved = 0;
  for (const item of monthTransactions(monthKey)) {
    if (item.type === 'in') income += item.amount;
    else if (item.type === 'save') saved += item.amount;
    else spent += item.amount;
  }
  return { income, spent, saved, left: income - spent - saved };
}

export function spentByCategory(monthKey) {
  const totals = {};
  for (const category of CATEGORIES) totals[category.id] = 0;
  for (const item of monthTransactions(monthKey)) {
    if (item.type === 'in') continue;
    if (totals[item.categoryId] === undefined) totals[item.categoryId] = 0;
    totals[item.categoryId] += item.amount;
  }
  return totals;
}

export function plannedTotal() {
  return CATEGORIES.reduce((sum, category) => sum + (state.plans[category.id] || 0), 0);
}

export function kindTotals(monthKey) {
  const spent = spentByCategory(monthKey);
  const result = {
    need: { planned: 0, spent: 0 },
    want: { planned: 0, spent: 0 },
    save: { planned: 0, spent: 0 },
  };
  for (const category of CATEGORIES) {
    result[category.kind].planned += state.plans[category.id] || 0;
    result[category.kind].spent += spent[category.id] || 0;
  }
  return result;
}

export function billsForMonth(monthKey) {
  return state.bills
    .map((bill) => ({ ...bill, paid: bill.paidMonths.includes(monthKey) }))
    .sort((a, b) => a.dueDay - b.dueDay);
}

export function billsSummary(monthKey) {
  const bills = billsForMonth(monthKey);
  const paidTotal = bills.filter((bill) => bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  const dueTotal = bills.filter((bill) => !bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  return { bills, paidTotal, dueTotal, total: paidTotal + dueTotal };
}

export function recentMonths(count) {
  const months = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    months.push(addMonths(state.month, -offset));
  }
  return months;
}

function nextId(prefix) {
  idCounter += 1;
  return prefix + '-' + Date.now().toString(36) + '-' + idCounter;
}

export function addTransaction({ date, description, categoryId, amount, type }) {
  // Keep category and type in step so category breakdowns always sum
  // to the month totals: income entries carry the income category,
  // savings transfers the savings category.
  const normalizedCategory = type === 'in'
    ? INCOME_CATEGORY.id
    : type === 'save'
      ? 'savings'
      : (categoryId === INCOME_CATEGORY.id ? 'groceries' : categoryId);
  state.transactions.push({
    id: nextId('tx'),
    date,
    description,
    categoryId: normalizedCategory,
    amount: roundToCents(amount),
    type,
  });
  saveState();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((item) => item.id !== id);
  saveState();
}

export function setPlan(categoryId, amount) {
  state.plans[categoryId] = roundToCents(Math.max(0, amount));
  saveState();
}

export function toggleBillPaid(billId, monthKey) {
  const bill = state.bills.find((item) => item.id === billId);
  if (!bill) return;
  if (bill.paidMonths.includes(monthKey)) {
    bill.paidMonths = bill.paidMonths.filter((month) => month !== monthKey);
  } else {
    bill.paidMonths = [...bill.paidMonths, monthKey];
  }
  saveState();
}

export function addBill({ name, amount, dueDay, categoryId, autopay }) {
  state.bills.push({
    id: nextId('bill'),
    name,
    amount: roundToCents(amount),
    dueDay,
    categoryId,
    autopay,
    paidMonths: [],
  });
  saveState();
}

export function addGoal({ name, target, saved, targetDate, note }) {
  state.goals.push({
    id: nextId('goal'),
    name,
    target: roundToCents(target),
    saved: roundToCents(saved),
    targetDate,
    note,
  });
  saveState();
}

export function contributeToGoal(goalId, amount, date) {
  const goal = state.goals.find((item) => item.id === goalId);
  if (!goal) return;
  goal.saved = roundToCents(goal.saved + amount);
  state.transactions.push({
    id: nextId('tx'),
    date,
    description: 'Contribution — ' + goal.name,
    categoryId: 'savings',
    amount: roundToCents(amount),
    type: 'save',
  });
  saveState();
}

export function toggleChecklistItem(id) {
  const item = state.checklist.find((entry) => entry.id === id);
  if (!item) return;
  item.done = !item.done;
  saveState();
}
