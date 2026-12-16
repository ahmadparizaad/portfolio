(() => {
  const pre = document.querySelector('pre.asc');
  if (!pre) return;
  const btn = document.querySelector('.asc-toggle');
  const original = pre.textContent;
  const RAMP = ' .:-=+*#%@';
  const TICK = 90, BOOT_MS = 1200, BAND_MS = 4000, BAND_H = 3, BUMP = 2;
  const SHIMMER_P = 0.015, GLITCH_MS = 120;

  // The static HTML text is the source of truth; idle frames are derived from it.
  const grid = original.split('\n');
  const H = grid.length;
  const W = Math.max(...grid.map((row) => row.length));
  const rows = grid.map((row) => row.padEnd(W, ' '));
  const levels = rows.map((row) => Array.from(row, (ch) => RAMP.indexOf(ch)));

  let t = 0, nextGlitch = 2000, glitchUntil = 0, glitch = new Map();
  let timer = null, userPaused = false;

  const pickGlitch = () => {
    const m = new Map();
    const n = Math.random() < 0.5 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const shift = (1 + Math.floor(Math.random() * 3)) * (Math.random() < 0.5 ? -1 : 1);
      m.set(Math.floor(Math.random() * H), shift);
    }
    return m;
  };

  // Shift a row's cells horizontally, filling vacated columns with spaces.
  const shiftCells = (cells, s) => {
    if (s > 0) return ' '.repeat(s) + cells.slice(0, W - s).join('');
    if (s < 0) return cells.slice(-s).join('') + ' '.repeat(-s);
    return cells.join('');
  };

  const frame = () => {
    const revealed = Math.min(H, (H * t) / BOOT_MS);
    const lead = Math.floor(revealed);
    const bandTop = ((t % BAND_MS) / BAND_MS) * (H + BAND_H) - BAND_H;
    const out = [];
    for (let r = 0; r < H; r++) {
      if (r >= revealed) { out.push(' '.repeat(W)); continue; }
      const cells = [];
      for (let c = 0; c < W; c++) {
        const level = levels[r][c];
        if (level < 0) { cells.push(rows[r][c]); continue; } // unknown glyph: keep as-is
        if (level === 0) { cells.push(' '); continue; }      // background stays empty
        let v = level;
        if (r === lead && revealed < H) v = Math.min(9, v + BUMP); // bright leading row
        if (r >= bandTop && r < bandTop + BAND_H) v = Math.min(9, v + BUMP);
        if (Math.random() < SHIMMER_P) v = Math.min(9, Math.max(1, v + (Math.random() < 0.5 ? -1 : 1)));
        cells.push(RAMP[v]);
      }
      out.push(shiftCells(cells, glitch.get(r) || 0));
    }
    return out.join('\n');
  };

  const tick = () => {
    t += TICK;
    if (t >= nextGlitch) {
      glitch = pickGlitch();
      glitchUntil = t + GLITCH_MS;
      nextGlitch = t + 3000 + Math.random() * 2000;
    }
    if (t >= glitchUntil) glitch = new Map();
    pre.textContent = frame();
  };

  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => { if (!timer) timer = setInterval(tick, TICK); };

  const sync = () => {
    if (userPaused || document.hidden) stop(); else start();
    if (btn) {
      btn.textContent = userPaused ? 'PLAY' : 'PAUSE';
      btn.setAttribute('aria-pressed', String(userPaused));
      btn.setAttribute('aria-label', userPaused ? 'Play portrait animation' : 'Pause portrait animation');
    }
  };

  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const init = () => {
    if (mq.matches) {
      stop();
      pre.textContent = original;
      if (btn) btn.hidden = true;
      return;
    }
    if (btn) btn.hidden = false;
    pre.textContent = frame();
    sync();
  };

  if (btn) btn.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  document.addEventListener('visibilitychange', sync);
  mq.addEventListener('change', init);
  init();
})();
