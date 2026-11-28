// Shared by the game (index.html) and the brag card (share.html).
window.GTE = {
  REGION_ORDER: ['europe', 'middle-east-central-asia', 'east-asia', 'southeast-asia', 'africa', 'americas'],
  REGION_SHORT: { 'europe': 'Europe', 'middle-east-central-asia': 'Mid East &\nC. Asia', 'east-asia': 'East Asia',
                  'southeast-asia': 'SE Asia', 'africa': 'Africa', 'americas': 'Americas' },

  tier(acc) {
    if (acc >= 92) return 'Face Oracle';
    if (acc >= 75) return 'Sharp Eye';
    if (acc >= 58) return 'Street Scout';
    if (acc >= 40) return 'Lucky Tourist';
    return 'Fresh Off the Plane';
  },

  // values: six numbers 0..1 in REGION_ORDER; size: radius in viewBox units
  drawRadar(svg, values, R = 100) {
    const n = values.length, labels = this.REGION_ORDER.map(r => this.REGION_SHORT[r]);
    const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.cos(a) * R * v, Math.sin(a) * R * v]; };
    let s = '';
    for (const v of [.25, .5, .75, 1]) s += `<polygon class="ring" points="${values.map((_, i) => pt(i, v).join(',')).join(' ')}"/>`;
    values.forEach((_, i) => { const [x, y] = pt(i, 1); s += `<line class="axis" x1="0" y1="0" x2="${x}" y2="${y}"/>`; });
    const pts = values.map((v, i) => pt(i, Math.max(v, .03)));
    s += `<polygon class="area" points="${pts.map(p => p.join(',')).join(' ')}"/>`;
    pts.forEach(([x, y]) => s += `<circle class="dot" cx="${x}" cy="${y}" r="4"/>`);
    values.forEach((v, i) => {
      const [x, y] = pt(i, 1.24), anchor = Math.abs(x) < 8 ? 'middle' : x > 0 ? 'start' : 'end';
      const words = labels[i].split('\n');
      s += `<text x="${x}" y="${y - (words.length - 1) * 7}" text-anchor="${anchor}">` +
        words.map((w, k) => `<tspan x="${x}" dy="${k ? 13 : 0}">${w}</tspan>`).join('') +
        `<tspan class="pct" x="${x}" dy="14">${Math.round(v * 100)}%</tspan></text>`;
    });
    svg.innerHTML = s;
  },

  // compact result <-> URL query
  encode(r) { return new URLSearchParams({ s: r.score, h: r.hits, n: r.total, k: r.best, r: r.byRegion.map(v => Math.round(v * 100)).join('-') }).toString(); },
  decode(q) {
    const p = new URLSearchParams(q), num = k => Math.max(0, parseInt(p.get(k), 10) || 0);
    const by = (p.get('r') || '').split('-').map(x => Math.min(100, Math.max(0, parseInt(x, 10) || 0)) / 100);
    if (!p.get('s') || by.length !== 6) return null;
    const total = Math.max(1, Math.min(50, num('n'))), hits = Math.min(num('h'), total);
    return { score: Math.min(num('s'), 99999), hits, total, best: Math.min(num('k'), total), byRegion: by };
  },
};
