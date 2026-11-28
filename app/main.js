// main.js — hash routing and event wiring: renders the current view,
// keeps the nav in step, and connects every button, form, and checkbox
// to the store.

import { DEMO_TODAY } from './data.js';
import { defaultDateForMonth } from './format.js';
import {
  addBill,
  addGoal,
  addTransaction,
  contributeToGoal,
  deleteTransaction,
  getState,
  moveMonth,
  resetDemo,
  resetPlans,
  setPlan,
  toggleBillPaid,
  toggleChecklistItem,
} from './store.js';
import { renderDashboard } from './views-dashboard.js';
import { renderBudget } from './views-budget.js';
import { ledgerFilters, ledgerResults, renderLedger } from './views-ledger.js';
import { renderBills } from './views-bills.js';
import { renderGoals } from './views-goals.js';
import { renderReports } from './views-reports.js';
import { renderGuide } from './views-guide.js';

const ROUTES = {
  '': renderDashboard,
  dashboard: renderDashboard,
  budget: renderBudget,
  ledger: renderLedger,
  bills: renderBills,
  goals: renderGoals,
  reports: renderReports,
  guide: renderGuide,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const state = getState();
  document.getElementById('app').innerHTML = ROUTES[route](state);
  document.querySelectorAll('.main-nav a').forEach((link) => {
    const linkRoute = link.getAttribute('data-route');
    const isActive = (route === '' && linkRoute === 'dashboard') || route === linkRoute;
    link.classList.toggle('active', isActive);
  });
}

function renderAndKeepScroll() {
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
}

function noteIn(form, message) {
  const scope = form.closest('section') || form;
  const note = scope.querySelector('[data-note]');
  if (note) note.textContent = message;
}

function readAmount(form, field) {
  const value = Number(form.elements[field].value);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function handleFormSubmit(event) {
  const form = event.target;
  const kind = form.getAttribute('data-form');
  if (!kind) return;
  event.preventDefault();
  const state = getState();

  if (kind === 'add-transaction') {
    const amount = readAmount(form, 'amount');
    const description = form.elements.description.value.trim();
    if (!amount || !description || !form.elements.date.value) {
      noteIn(form, 'Give the entry a date, a description, and an amount above zero.');
      return;
    }
    addTransaction({
      date: form.elements.date.value,
      description,
      categoryId: form.elements.categoryId.value,
      amount,
      type: form.elements.type.value,
    });
    renderAndKeepScroll();
    return;
  }

  if (kind === 'add-bill') {
    const amount = readAmount(form, 'amount');
    const name = form.elements.name.value.trim();
    const dueDay = Number(form.elements.dueDay.value);
    if (!amount || !name || !(dueDay >= 1 && dueDay <= 31)) {
      noteIn(form, 'A bill needs a name, an amount above zero, and a due day from 1 to 31.');
      return;
    }
    addBill({
      name,
      amount,
      dueDay,
      categoryId: form.elements.categoryId.value,
      autopay: form.elements.autopay.value === 'yes',
    });
    renderAndKeepScroll();
    return;
  }

  if (kind === 'add-goal') {
    const target = readAmount(form, 'target');
    const name = form.elements.name.value.trim();
    const saved = Number(form.elements.saved.value) || 0;
    if (!target || !name) {
      noteIn(form, 'A goal needs a name and a target above zero.');
      return;
    }
    addGoal({
      name,
      target,
      saved: Math.max(0, saved),
      targetDate: form.elements.targetDate.value || defaultDateForMonth(state.month, DEMO_TODAY),
      note: form.elements.note.value.trim() || 'A new goal for the household.',
    });
    renderAndKeepScroll();
    return;
  }

  if (kind === 'contribute') {
    const amount = readAmount(form, 'amount');
    if (!amount) {
      noteIn(form, 'Enter an amount above zero to add to this goal.');
      return;
    }
    contributeToGoal(form.getAttribute('data-goal'), amount, defaultDateForMonth(state.month, DEMO_TODAY));
    renderAndKeepScroll();
  }
}

function handleClick(event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.getAttribute('data-action');
  if (action === 'month-prev') {
    moveMonth(-1);
    renderAndKeepScroll();
  } else if (action === 'month-next') {
    moveMonth(1);
    renderAndKeepScroll();
  } else if (action === 'del-tx') {
    deleteTransaction(button.getAttribute('data-id'));
    renderAndKeepScroll();
  } else if (action === 'reset-plans') {
    resetPlans();
    renderAndKeepScroll();
  } else if (action === 'reset-demo') {
    resetDemo();
    ledgerFilters.query = '';
    ledgerFilters.categoryId = 'all';
    ledgerFilters.type = 'all';
    render();
  }
}

function handleChange(event) {
  const target = event.target;
  const state = getState();
  if (target.hasAttribute('data-plan-cat')) {
    if (target.value.trim() === '') {
      renderAndKeepScroll();
      return;
    }
    const amount = Number(target.value);
    if (Number.isFinite(amount) && amount >= 0) {
      setPlan(target.getAttribute('data-plan-cat'), amount);
      renderAndKeepScroll();
    }
    return;
  }
  if (target.hasAttribute('data-bill-id')) {
    toggleBillPaid(target.getAttribute('data-bill-id'), state.month);
    renderAndKeepScroll();
    return;
  }
  if (target.hasAttribute('data-check-id')) {
    toggleChecklistItem(target.getAttribute('data-check-id'));
    renderAndKeepScroll();
    return;
  }
  if (target.id === 'ledger-category') {
    ledgerFilters.categoryId = target.value;
    document.getElementById('ledger-results').innerHTML = ledgerResults(state);
  } else if (target.id === 'ledger-type') {
    ledgerFilters.type = target.value;
    document.getElementById('ledger-results').innerHTML = ledgerResults(state);
  }
}

function handleInput(event) {
  if (event.target.id !== 'ledger-search') return;
  ledgerFilters.query = event.target.value;
  document.getElementById('ledger-results').innerHTML = ledgerResults(getState());
}

if (typeof document !== 'undefined') {
  document.addEventListener('submit', handleFormSubmit);
  document.addEventListener('click', handleClick);
  document.addEventListener('change', handleChange);
  document.addEventListener('input', handleInput);
  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
  });
  render();
}
