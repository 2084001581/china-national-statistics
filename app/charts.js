// Small hand-drawn SVG charts. No library and no network: each function returns an SVG string
// built from the numbers it is given, with axis labels and value labels drawn in.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function frame(width, height, padL, padB, padT) {
  return { width, height, padL, padB, padT, plotW: width - padL - 12, plotH: height - padT - padB };
}

function yScale(values, plotH) {
  const max = Math.max(...values) * 1.12;
  const min = Math.min(0, Math.min(...values) * 1.12);
  return { min, max, toY: (v, top, h) => top + h - ((v - min) / (max - min)) * h };
}

// Vertical bars with the value on top of each bar and the year under it.
export function barChart(years, values, color, fmt = (v) => v) {
  const { width, height, padL, padB, padT, plotW, plotH } = frame(720, 300, 8, 26, 22);
  const { toY } = yScale(values, plotH);
  const step = plotW / values.length;
  const bw = Math.min(46, step * 0.62);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  values.forEach((v, i) => {
    const x = padL + step * i + (step - bw) / 2;
    const y = toY(v, padT, plotH);
    const base = toY(0, padT, plotH);
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${(base - y).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="cv">${esc(fmt(v))}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" class="cx">${years[i]}</text>`;
  });
  s += `<line x1="${padL}" y1="${toY(0, padT, plotH)}" x2="${width - 6}" y2="${toY(0, padT, plotH)}" class="axis"/>`;
  return s + '</svg>';
}

// A line with dots and the value at each point.
export function lineChart(years, values, color, fmt = (v) => v) {
  const { width, height, padL, padB, padT, plotW, plotH } = frame(720, 300, 8, 26, 24);
  const { min, max } = yScale(values, plotH);
  const span = max - min || 1;
  const px = (i) => padL + (plotW * i) / (values.length - 1);
  const py = (v) => padT + plotH - ((v - min) / span) * plotH;
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
  values.forEach((v, i) => {
    s += `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4.5" fill="${color}"/>`;
    s += `<text x="${px(i).toFixed(1)}" y="${(py(v) - 11).toFixed(1)}" class="cv">${esc(fmt(v))}</text>`;
    s += `<text x="${px(i).toFixed(1)}" y="${height - 8}" class="cx">${years[i]}</text>`;
  });
  return s + '</svg>';
}

// Two series side by side, for exports against imports and births against deaths.
export function groupedBars(years, a, b, colorA, colorB, labelA, labelB, fmt = (v) => v) {
  const { width, height, padL, padB, padT, plotW, plotH } = frame(720, 310, 8, 26, 34);
  const { toY } = yScale([...a, ...b], plotH);
  const step = plotW / years.length;
  const bw = Math.min(24, step * 0.34);
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  s += `<rect x="${padL + 4}" y="4" width="12" height="12" fill="${colorA}"/><text x="${padL + 22}" y="15" class="cl">${esc(labelA)}</text>`;
  s += `<rect x="${padL + 150}" y="4" width="12" height="12" fill="${colorB}"/><text x="${padL + 168}" y="15" class="cl">${esc(labelB)}</text>`;
  years.forEach((y, i) => {
    const cx = padL + step * i + step / 2;
    const base = toY(0, padT, plotH);
    const ya = toY(a[i], padT, plotH);
    const yb = toY(b[i], padT, plotH);
    s += `<rect x="${(cx - bw - 2).toFixed(1)}" y="${ya.toFixed(1)}" width="${bw}" height="${(base - ya).toFixed(1)}" rx="3" fill="${colorA}"/>`;
    s += `<rect x="${(cx + 2).toFixed(1)}" y="${yb.toFixed(1)}" width="${bw}" height="${(base - yb).toFixed(1)}" rx="3" fill="${colorB}"/>`;
    s += `<text x="${(cx - bw / 2 - 2).toFixed(1)}" y="${(ya - 5).toFixed(1)}" class="cv">${esc(fmt(a[i]))}</text>`;
    s += `<text x="${(cx + bw / 2 + 2).toFixed(1)}" y="${(yb - 5).toFixed(1)}" class="cv">${esc(fmt(b[i]))}</text>`;
    s += `<text x="${cx.toFixed(1)}" y="${height - 8}" class="cx">${y}</text>`;
  });
  s += `<line x1="${padL}" y1="${toY(0, padT, plotH)}" x2="${width - 6}" y2="${toY(0, padT, plotH)}" class="axis"/>`;
  return s + '</svg>';
}

// A donut for shares that add to 100, drawn with stroke dashes on one circle.
export function donut(parts) {
  const r = 78;
  const c = 2 * Math.PI * r;
  let offset = 0;
  let s = `<svg viewBox="0 0 200 200" role="img" class="donut">`;
  for (const p of parts) {
    const len = (p.share / 100) * c;
    s += `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 100 100)"/>`;
    offset += len;
  }
  s += `<text x="100" y="96" class="donut-big">2024</text><text x="100" y="116" class="donut-small">shares of GDP</text>`;
  return s + '</svg>';
}

// Horizontal bars for a ranked list, the label on the left and the value at the end of the bar.
export function hBars(rows, color, fmt = (v) => v) {
  const rowH = 30;
  const height = rows.length * rowH + 8;
  const labelW = 108;
  const max = Math.max(...rows.map((r) => r.value));
  let s = `<svg viewBox="0 0 720 ${height}" role="img" class="chart">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const w = Math.max(4, ((720 - labelW - 86) * r.value) / max);
    s += `<text x="0" y="${y + 17}" class="hl">${esc(r.name)}</text>`;
    s += `<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="17" rx="3" fill="${color}"/>`;
    s += `<text x="${(labelW + w + 8).toFixed(1)}" y="${y + 17}" class="hv">${esc(fmt(r.value))}</text>`;
  });
  return s + '</svg>';
}
