// Shared by the game (index.html) and the brag card (share.html).
window.GTE = {
  REGION_ORDER: ['europe', 'middle-east-central-asia', 'east-asia', 'southeast-asia', 'africa', 'americas'],

  tierKey(acc) { return acc >= 92 ? 'oracle' : acc >= 75 ? 'sharp' : acc >= 58 ? 'scout' : acc >= 40 ? 'tourist' : 'fresh'; },

  radarPoints(values, R) {
    const n = values.length;
    return (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.cos(a) * R * v, Math.sin(a) * R * v]; };
  },

  // values: six numbers 0..1 in REGION_ORDER; labels: six strings ("\n" splits a line)
  drawRadar(svg, values, labels, R = 100) {
    const pt = this.radarPoints(values, R);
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

  encode(r, lang) { return new URLSearchParams({ s: r.score, h: r.hits, n: r.total, k: r.best, r: r.byRegion.map(v => Math.round(v * 100)).join('-'), l: lang }).toString(); },
  decode(q) {
    const p = new URLSearchParams(q), num = k => Math.max(0, parseInt(p.get(k), 10) || 0);
    const by = (p.get('r') || '').split('-').map(x => Math.min(100, Math.max(0, parseInt(x, 10) || 0)) / 100);
    if (!p.get('s') || by.length !== 6) return null;
    const total = Math.max(1, Math.min(50, num('n'))), hits = Math.min(num('h'), total);
    return { score: Math.min(num('s'), 99999), hits, total, best: Math.min(num('k'), total), byRegion: by };
  },

  // A 1080x1350 brag image (portrait, fits Instagram / WeChat moments) drawn on canvas.
  async renderCard(r, T) {
    await document.fonts.ready;
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'), acc = Math.round(r.hits / r.total * 100);
    const bg = g.createLinearGradient(0, 0, 0, H);
    [[0, '#e3d3cb'], [.28, '#e2b8ae'], [.42, '#d8a9a3'], [.66, '#c6d5d9'], [1, '#a9bcc3']].forEach(([o, col]) => bg.addColorStop(o, col));
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(251,243,238,.8)'; g.beginPath(); g.arc(880, 110, 46, 0, Math.PI * 2); g.fill();
    const text = (t, x, y, font, color, align = 'center') => { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(t, x, y); };
    const display = '"Fredoka", "Nunito", sans-serif', body = '"Nunito", sans-serif';
    text(T.kicker.toUpperCase(), W / 2, 110, `800 30px ${body}`, '#8a706b');
    text(T.ranks[this.tierKey(acc)], W / 2, 210, `700 92px ${display}`, '#b0675f');
    g.fillStyle = 'rgba(255,250,247,.85)'; text(String(r.score), W / 2, 395, `700 210px ${display}`, '#4b3734');
    text(T.points, W / 2, 445, `700 32px ${body}`, '#8a706b');
    // panel
    const px = 70, py = 490, pw = W - 140, ph = 740;
    g.fillStyle = 'rgba(255,249,246,.74)'; g.beginPath(); g.roundRect(px, py, pw, ph, 48); g.fill();
    const chips = [T.bingos(r.hits, r.total), acc + '%', T.streakChip(r.best)];
    g.font = `800 32px ${body}`;
    const cw = chips.map(t => g.measureText(t).width + 56), total = cw.reduce((a, b) => a + b, 0) + 24 * (chips.length - 1);
    let x = W / 2 - total / 2;
    chips.forEach((t, i) => { g.fillStyle = '#fffaf7'; g.beginPath(); g.roundRect(x, py + 40, cw[i], 64, 32); g.fill();
      text(t, x + cw[i] / 2, py + 83, `800 32px ${body}`, '#4b3734'); x += cw[i] + 24; });
    // radar
    const cx = W / 2, cy = 860, R = 165, pt = this.radarPoints(r.byRegion, R);
    const poly = (pts, fill, stroke, lw = 3) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(cx + a, cy + b) : g.moveTo(cx + a, cy + b)); g.closePath();
      if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };
    [.25, .5, .75, 1].forEach(v => poly(r.byRegion.map((_, i) => pt(i, v)), v === 1 ? 'rgba(255,250,247,.5)' : null, 'rgba(181,143,135,.35)', 2));
    const vals = r.byRegion.map((v, i) => pt(i, Math.max(v, .03)));
    poly(vals, 'rgba(216,184,173,.6)', '#b0675f', 5);
    vals.forEach(([a, b]) => { g.fillStyle = '#b0675f'; g.beginPath(); g.arc(cx + a, cy + b, 9, 0, Math.PI * 2); g.fill(); });
    this.REGION_ORDER.forEach((reg, i) => {
      const [a, b] = pt(i, 1.28), align = Math.abs(a) < 10 ? 'center' : a > 0 ? 'left' : 'right';
      const lines = T.regionsShort[reg].split('\n');
      lines.forEach((l, k) => text(l, cx + a, cy + b - (lines.length - 1) * 16 + k * 32 - 4, `800 28px ${body}`, '#4b3734', align));
      text(Math.round(r.byRegion[i] * 100) + '%', cx + a, cy + b + (lines.length - 1) * 16 + 30, `700 26px ${body}`, '#8a706b', align);
    });
    const best = this.REGION_ORDER[r.byRegion.indexOf(Math.max(...r.byRegion))];
    text(T.strongest(T.regions[best]), W / 2, py + ph - 40, `700 34px ${body}`, '#8a706b');
    text(location.host + location.pathname.replace(/[^/]*$/, ''), W / 2, H - 70, `700 28px ${body}`, '#4b3734');
    text(T.fine, W / 2, H - 30, `600 22px ${body}`, 'rgba(75,55,52,.7)');
    return c;
  },

  // Share the image through the phone's share sheet when possible, otherwise download it.
  async saveCard(r, T) {
    const c = await this.renderCard(r, T);
    const blob = await new Promise(res => c.toBlob(res, 'image/png'));
    const file = new File([blob], 'guess-the-ethnicity.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: T.titlePlain }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'cancelled'; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return 'downloaded';
  },
};
