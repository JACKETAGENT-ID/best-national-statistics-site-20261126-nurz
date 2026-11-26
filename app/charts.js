// Nusantara Data Atlas — charts drawn as inline SVG from the data, no
// library and no network. Both builders return an SVG string; the caller
// drops it into the page. Numbers are formatted with a comma decimal, as
// Indonesian readers expect.

const INK = '#17352c';
const TEAL = '#0f766e';
const AMBER = '#c2700a';
const GRID = '#d9ddd6';
const MUTED = '#5d6b62';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(value, decimals = 1) {
  return value.toFixed(decimals).replace('.', ',');
}

// Horizontal bar chart: rows sorted by the caller, largest first.
// items: [{label, value}], maxValue: scale top, unit: shown after values.
export function barChart(items, { maxValue, unit = '', width = 640, rowHeight = 30, accent = TEAL } = {}) {
  const top = maxValue || Math.max(...items.map((i) => i.value), 1);
  const labelWidth = 150;
  const valueWidth = 64;
  const plotWidth = width - labelWidth - valueWidth;
  const height = items.length * rowHeight + 8;
  const rows = items
    .map((item, i) => {
      const y = 8 + i * rowHeight;
      const barWidth = Math.max(2, (item.value / top) * plotWidth);
      return (
        `<text x="0" y="${y + 15}" class="chart-label">${esc(item.label)}</text>` +
        `<rect x="${labelWidth}" y="${y + 2}" width="${barWidth.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : accent}"/>` +
        `<text x="${labelWidth + barWidth + 8}" y="${y + 15}" class="chart-value">${fmt(item.value)}${unit}</text>`
      );
    })
    .join('');
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" ` +
    `aria-label="Grafik batang ${esc(items.length)} baris">` +
    `<style>.chart-label{font:12px system-ui,sans-serif;fill:${INK}}` +
    `.chart-value{font:600 12px system-ui,sans-serif;fill:${INK}}</style>${rows}</svg>`
  );
}

// Line chart over a year series, with gridlines, point dots and year labels.
// series: {years: [...], values: [...]}, yLabel: axis unit text.
export function lineChart(series, { width = 680, height = 300, yLabel = '', accent = TEAL } = {}) {
  const { years, values } = series;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (lo === hi) {
    lo -= 1;
    hi += 1;
  }
  const span = hi - lo;
  lo -= span * 0.12;
  hi += span * 0.12;
  const x = (i) => padL + (i / (years.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * plotH;
  const ticks = 4;
  const grid = [];
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const gy = y(v);
    grid.push(
      `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="${GRID}"/>` +
        `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="chart-axis">${fmt(v)}</text>`,
    );
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values
    .map(
      (v, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="#fff" stroke="${accent}" stroke-width="2">` +
        `<title>${years[i]}: ${fmt(v)}</title></circle>`,
    )
    .join('');
  const yearLabels = years
    .map((yr, i) => `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-axis">${yr}</text>`)
    .join('');
  const last = values[values.length - 1];
  return (
    `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" ` +
    `aria-label="Grafik garis ${esc(series.label || '')} ${years[0]} sampai ${years[years.length - 1]}">` +
    `<style>.chart-axis{font:11px system-ui,sans-serif;fill:${MUTED}}` +
    `.chart-unit{font:600 12px system-ui,sans-serif;fill:${MUTED}}</style>` +
    `<text x="${padL}" y="12" class="chart-unit">${esc(yLabel)}</text>` +
    grid.join('') +
    `<polyline points="${points}" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>` +
    dots +
    yearLabels +
    `<text x="${x(years.length - 1).toFixed(1)}" y="${(y(last) - 10).toFixed(1)}" text-anchor="end" ` +
    `class="chart-value" font-weight="700" fill="${accent}">${fmt(last)}</text></svg>`
  );
}
