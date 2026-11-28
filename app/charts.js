// charts.js — small inline SVG charts: a spending donut and grouped
// monthly bars. Both return markup strings; no drawing library needed.

import { money, monthShortLabel } from './format.js';

function escapeText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function donutChart(slices, centerTop, centerBottom) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  if (!total) {
    return '<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="No spending yet">'
      + '<circle cx="70" cy="70" r="' + radius + '" fill="none" stroke="#eee4d2" stroke-width="18"></circle>'
      + '<text x="70" y="76" text-anchor="middle" font-size="13" fill="#5d6f66">No spending</text></svg>';
  }
  let offset = circumference * 0.25;
  let segments = '';
  for (const slice of slices) {
    const length = (slice.value / total) * circumference;
    segments += '<circle cx="70" cy="70" r="' + radius + '" fill="none" stroke="' + slice.color
      + '" stroke-width="18" stroke-dasharray="' + length.toFixed(2) + ' ' + (circumference - length).toFixed(2)
      + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>';
    offset -= length;
  }
  return '<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Spending by category">'
    + segments
    + '<text x="70" y="68" text-anchor="middle" font-size="17" font-weight="700" fill="#20302a">' + escapeText(centerTop) + '</text>'
    + '<text x="70" y="86" text-anchor="middle" font-size="11" fill="#5d6f66">' + escapeText(centerBottom) + '</text></svg>';
}

export function monthlyBars(months) {
  const width = 560;
  const height = 250;
  const baseY = 212;
  const topY = 18;
  const maxValue = Math.max(...months.flatMap((month) => [month.income, month.spent, month.saved]), 1);
  const scale = (baseY - topY) / maxValue;
  const groupWidth = width / months.length;
  const barWidth = Math.min(34, groupWidth / 4);
  const series = [
    { key: 'income', color: '#17594a', label: 'Income' },
    { key: 'spent', color: '#b3502e', label: 'Spent' },
    { key: 'saved', color: '#b97e14', label: 'Saved' },
  ];
  let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" role="img" aria-label="Income, spending and saving by month">';
  for (const fraction of [0.25, 0.5, 0.75, 1]) {
    const y = baseY - fraction * (baseY - topY);
    svg += '<line x1="8" x2="' + (width - 8) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#e3d9c8" stroke-width="1"></line>'
      + '<text x="8" y="' + (y - 4).toFixed(1) + '" font-size="10" fill="#5d6f66">' + escapeText(money(maxValue * fraction)) + '</text>';
  }
  months.forEach((month, index) => {
    const groupX = index * groupWidth + groupWidth / 2;
    series.forEach((item, seriesIndex) => {
      const value = month[item.key];
      const barHeight = Math.max(2, value * scale);
      const x = groupX + (seriesIndex - 1) * (barWidth + 4) - barWidth / 2;
      svg += '<rect x="' + x.toFixed(1) + '" y="' + (baseY - barHeight).toFixed(1) + '" width="' + barWidth
        + '" height="' + barHeight.toFixed(1) + '" rx="3" fill="' + item.color + '"><title>'
        + escapeText(item.label + ' ' + monthShortLabel(month.key) + ': ' + money(value)) + '</title></rect>';
    });
    svg += '<text x="' + groupX.toFixed(1) + '" y="' + (baseY + 20) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#20302a">'
      + escapeText(monthShortLabel(month.key)) + '</text>';
  });
  svg += '<line x1="8" x2="' + (width - 8) + '" y1="' + baseY + '" y2="' + baseY + '" stroke="#c9bda6" stroke-width="1.5"></line></svg>';
  return svg;
}
