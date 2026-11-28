// ui.js — shared view pieces: page heads with the month switcher,
// progress bars, status tags, and text escaping for user-entered words.

import { KIND_LABELS } from './data.js';
import { clampPercent, monthLabel } from './format.js';

export function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function pageHead(state, title, lede, showMonthSwitch) {
  const monthSwitch = showMonthSwitch
    ? '<div class="month-switch">'
      + '<button type="button" class="btn btn-ghost btn-small icon-btn" data-action="month-prev" aria-label="Previous month">‹ Prev</button>'
      + '<span class="month-label">' + esc(monthLabel(state.month)) + '</span>'
      + '<button type="button" class="btn btn-ghost btn-small icon-btn" data-action="month-next" aria-label="Next month">Next ›</button>'
      + '</div>'
    : '';
  return '<div class="page-head"><div><h1>' + esc(title) + '</h1>'
    + '<p class="lede">' + esc(lede) + '</p></div>' + monthSwitch + '</div>';
}

export function progressBar(percentUsed) {
  const width = clampPercent(percentUsed);
  const tone = percentUsed > 100 ? ' over' : percentUsed >= 85 ? ' warn' : '';
  return '<div class="bar' + tone + '"><span style="width:' + width + '%"></span></div>';
}

export function goalBar(percentDone) {
  return '<div class="bar"><span style="width:' + clampPercent(percentDone) + '%"></span></div>';
}

export function statusTag(percentUsed) {
  if (percentUsed > 100) return '<span class="tag over">Over plan</span>';
  if (percentUsed >= 85) return '<span class="tag warn">Nearly there</span>';
  return '<span class="tag">On track</span>';
}

export function categoryName(category) {
  return '<span class="dot" style="background:' + category.color + '"></span>' + esc(category.name);
}

export function kindTag(category) {
  return '<span class="tag">' + esc(KIND_LABELS[category.kind]) + '</span>';
}
