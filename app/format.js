// format.js — money, percent, and date formatting helpers.

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function money(amount) {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  return sign + '$' + Math.abs(rounded).toLocaleString('en-US');
}

export function moneyExact(amount) {
  const sign = amount < 0 ? '-' : '';
  const fixed = Math.abs(amount).toFixed(2);
  const [whole, cents] = fixed.split('.');
  return sign + '$' + Number(whole).toLocaleString('en-US') + '.' + cents;
}

export function signedMoney(amount) {
  if (amount > 0) return '+' + money(amount);
  if (amount < 0) return '-' + money(-amount);
  return money(0);
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

// Month keys look like "2026-11". Dates look like "2026-11-28".
export function monthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return MONTH_NAMES[month - 1] + ' ' + year;
}

export function monthShortLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return MONTH_SHORT[month - 1] + ' ' + String(year).slice(2);
}

export function addMonths(monthKey, delta) {
  const [year, month] = monthKey.split('-').map(Number);
  const index = year * 12 + (month - 1) + delta;
  const nextYear = Math.floor(index / 12);
  const nextMonth = (index % 12) + 1;
  return nextYear + '-' + String(nextMonth).padStart(2, '0');
}

export function monthKeyOf(dateString) {
  return dateString.slice(0, 7);
}

export function prettyDate(dateString) {
  const [, month, day] = dateString.split('-').map(Number);
  return day + ' ' + MONTH_SHORT[month - 1];
}

export function dueDateLabel(monthKey, day) {
  const [year, month] = monthKey.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Math.min(day, lastDay) + ' ' + MONTH_SHORT[month - 1];
}

export function defaultDateForMonth(monthKey, demoToday) {
  if (monthKeyOf(demoToday) === monthKey) return demoToday;
  return monthKey + '-15';
}

export function roundToCents(amount) {
  return Math.round(amount * 100) / 100;
}
