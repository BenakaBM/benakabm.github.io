'use strict';

/* Reusable render functions. Each takes data from config.js and returns HTML. */

(function () {
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const validUrl = (u) => /^https?:\/\/[^\s]+\.[^\s]+/i.test(u || '');
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

  const INK = '#20212B', BLUE = '#536DFE', LAV = '#B8A8FF', MINT = '#B7E4D8', PAPER = '#FAFAF8', PALE = '#DCE2FF', DEEP = '#2E3A8C';

  /* Corner brackets, the "detection box" used across the site */
  const corners = (x, y, w, h, l, color, width = 3) =>
    `<path d="M${x} ${y + l}V${y}h${l}M${x + w - l} ${y}h${l}v${l}M${x + w} ${y + h - l}v${l}h-${l}M${x + l} ${y + h}h-${l}v-${l}" fill="none" stroke="${color}" stroke-width="${width}"/>`;

  const icon = (name) => window.ICONS[name]
    ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${window.ICONS[name]}"/></svg>` : '';

  const svg = (w, h, body, fit = 'meet') => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" preserveAspectRatio="xMidYMid ${fit}">${body}</svg>`;

  /* ---------- project thumbnails ---------- */
  const projectVisuals = {

    /* A landscape in patches; one region has been tampered with and does not line up */
    truthlens() {
      const s = 40, cols = 24, rows = 14;
      const colour = (cx, cy) => {
        const x = cx / 24, y = cy / 14;
        if (Math.hypot(cx - 6, cy - 4) < 2.3) return PAPER;
        if (y > .8 - .22 * Math.sin(x * 4.2 + .3)) return y > .98 - .2 * Math.sin(x * 5 + 2) ? DEEP : BLUE;
        if (y > .66 - .24 * Math.sin(x * 5.6 + 1.7)) return '#8C93FF';
        return y < .22 ? '#C9BDFF' : y < .45 ? '#D9D0FF' : '#E6E0FF';
      };
      let base = '', fake = '';
      for (const r of range(rows)) for (const c of range(cols)) {
        const inside = c >= 11 && c <= 16 && r >= 2 && r <= 7;
        if (!inside) base += rect(c * s, r * s, s - 1, s - 1, colour(c, r));
        else {
          base += rect(c * s, r * s, s - 1, s - 1, INK);
          const k = (c * 7 + r * 5) % 9;
          fake += rect(c * s, r * s, s - 1, s - 1, k > 6 ? MINT : colour(c - 7 + (r % 3), r + (c % 2)), `class="patch" style="--dx:${((r * 3 + c) % 5 - 2) * 5}px;--dy:${((c * 3 + r) % 5 - 2) * 5}px"`);
        }
      }
      return svg(960, 560, base + fake + corners(422, 62, 275, 275, 44, INK, 6), 'slice');
    },

    /* Pages, with the passages that answer the question lifted out */
    smartdocs() {
      const page = (x, y, fill, marks) => rect(x, y, 220, 290, fill) + range(11).map((i) =>
        rect(x + 24, y + 30 + i * 22, [170, 150, 172, 120, 164, 172, 140, 168, 110, 172, 90][i], 8, marks.includes(i) ? BLUE : '#C6CBEA', marks.includes(i) ? 'class="mark"' : '')).join('');
      return svg(560, 460,
        rect(0, 0, 560, 460, MINT) +
        `<g class="page-back">${page(46, 40, '#E9F6F1', [])}</g><g class="page-mid">${page(76, 64, '#F4FBF8', [])}</g>${page(106, 88, PAPER, [2, 3, 7])}` +
        `<path class="flow" d="M302 140H372V214H400M298 250H372V214" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="7 7"/>` +
        `<path d="M400 150h130v128h-84l-24 26v-26h-22z" fill="${INK}"/>` +
        [92, 74, 92, 48].map((w, i) => rect(418, 174 + i * 21, w, 8, i === 3 ? MINT : PAPER)).join(''));
    },

    /* Tickets split between cooperating agents and come back resolved */
    helpdesk() {
      const agent = (x, y, c) => rect(x, y, 84, 84, c) + rect(x + 20, y + 30, 14, 14, INK) + rect(x + 50, y + 30, 14, 14, INK) + rect(x + 26, y + 58, 32, 5, INK);
      const ticket = (x, y, done) => `<path d="M${x} ${y}h120v24a12 12 0 0 0 0 24v24h-120v-24a12 12 0 0 0 0-24z" fill="${done ? MINT : PAPER}"/>` +
        (done ? `<path d="M${x + 42} ${y + 36}l14 14 26-28" fill="none" stroke="${INK}" stroke-width="6"/>` : rect(x + 26, y + 24, 68, 7, INK) + rect(x + 26, y + 41, 44, 7, '#A9AFCB'));
      const wire = (d) => `<path class="flow" d="${d}" fill="none" stroke="${PAPER}" stroke-width="3" stroke-dasharray="7 7"/>`;
      return svg(800, 440, rect(0, 0, 800, 440, BLUE) +
        wire('M170 96H250V220H300M170 220H300M170 344H250V220') +
        wire('M384 220H440V96H480M384 220H480M384 220H440V344H480') +
        wire('M564 96H610V158H640M564 220H610V158M564 344H610V282H640') +
        ticket(50, 60) + ticket(50, 184) + ticket(50, 308) +
        agent(300, 178, LAV) + agent(480, 54, PALE) + agent(480, 178, PALE) + agent(480, 302, PALE) +
        ticket(640, 122, true) + ticket(640, 246, true));
    },

    /* A table becomes a chart because someone asked */
    chatbot() {
      const bars = [90, 150, 118, 205, 172, 250, 226];
      return svg(960, 480, rect(0, 0, 960, 480, LAV) +
        rect(56, 60, 330, 360, PAPER) + rect(56, 60, 330, 44, INK) +
        range(7).map((r) => range(3).map((c) => rect(76 + c * 104, 126 + r * 41, [70, 48, 60][(c + r) % 3], 9, c === 1 ? BLUE : '#C6CBEA') + (c === 0 ? rect(56, 148 + r * 41, 330, 1, '#E3E5F2') : '')).join('')).join('') +
        `<path d="M330 34h250v76H374l-22 24v-24h-22z" fill="${BLUE}"/>` + rect(352, 56, 190, 9, PAPER) + rect(352, 78, 120, 9, PAPER) +
        `<g transform="translate(470 420)">` + rect(-10, 0, 440, 3, INK) +
        bars.map((h, i) => rect(i * 60, -h, 46, h, i === 5 ? INK : i % 2 ? BLUE : PAPER, `class="bar" style="--i:${i}"`)).join('') + '</g>');
    }
  };

  /* ---------- research tiles ---------- */
  const researchVisuals = {
    detect: () => svg(520, 240, rect(0, 0, 520, 240, PALE) +
      `<path d="M0 240V170l90-60 70 50 100-90 110 100 60-40 90 60v50z" fill="#A9B6FF"/><path d="M0 240v-30l140-30 180 30 200-24v54z" fill="${BLUE}"/>` +
      `<path d="M392 200v-60M368 144l24-60 24 60z" stroke="${INK}" stroke-width="7" fill="${INK}"/><circle cx="112" cy="60" r="24" fill="${PAPER}"/>` +
      `<g class="scan">${corners(76, 24, 72, 72, 16, INK, 4)}</g>${corners(352, 70, 80, 140, 20, INK, 4)}`, 'slice'),
    histogram: () => svg(260, 240, rect(0, 0, 260, 240, PAPER) + [18, 30, 52, 84, 120, 142, 128, 96, 110, 150, 176, 138, 80, 44, 22].map((h, i) =>
      rect(18 + i * 15, 214 - h, 13, h, `hsl(231 ${90 - i * 2}% ${28 + i * 4.4}%)`, `class="grow" style="--i:${i}"`)).join('')),
    layers: () => {
      const L = [[40, 4], [100, 6], [160, 5], [220, 2]], y = (n, i) => 120 + (i - (n - 1) / 2) * 36;
      let e = '', d = '';
      L.forEach(([x, n], k) => range(n).forEach((i) => {
        d += rect(x - 8, y(n, i) - 8, 16, 16, (i * 3 + k) % 4 ? INK : PAPER);
        if (L[k + 1]) range(L[k + 1][1]).forEach((j) => { e += `<path d="M${x} ${y(n, i)}L${L[k + 1][0]} ${y(L[k + 1][1], j)}" stroke="${INK}" stroke-opacity="${(i + j * 2) % 4 ? .16 : .75}"/>`; });
      }));
      return svg(260, 240, rect(0, 0, 260, 240, LAV) + e + d);
    },
    denoise: () => svg(260, 240, rect(0, 0, 260, 240, DEEP) + range(12).map((r) => range(13).map((c) => {
      const inside = Math.hypot(c - 6, r - 5.5) < 4.3, noise = ((c * 73 + r * 151 + c * r * 37) % 17) / 17, t = c / 12;
      const v = noise * (1 - t) + (inside ? 1 : 0) * t;
      return v > .42 ? rect(c * 20 + 1, r * 20 + 1, 18, 18, inside ? MINT : '#7E8CFF', `fill-opacity="${Math.min(1, v + .15).toFixed(2)}"`) : '';
    }).join('')).join('')),
    tokens: () => svg(260, 240, rect(0, 0, 260, 240, MINT) +
      [[24, 60], [90, 38], [134, 84]].map(([x, w]) => rect(x, 34, w, 26, INK)).join('') + rect(224, 34, 4, 26, BLUE, 'class="caret"') +
      [168, 112, 70, 34].map((w, i) => rect(24, 98 + i * 30, w, 18, i ? PAPER : BLUE, `class="stretch" style="--i:${i}"`)).join('')),
    multimodal: () => svg(260, 240, rect(0, 0, 260, 240, PAPER) + rect(26, 34, 130, 130, LAV) +
      `<path d="M26 164v-34l42-40 34 30 26-20 28 26v38z" fill="${BLUE}"/>` + rect(104, 84, 130, 122, MINT, 'fill-opacity=".86"') +
      [94, 74, 94, 50].map((w, i) => rect(122, 108 + i * 22, w, 8, INK)).join('')),
    agents: () => {
      const bot = (x, y, s, c) => rect(x, y, s, s, c) + rect(x + s * .2, y + s * .32, s * .18, s * .18, INK) + rect(x + s * .62, y + s * .32, s * .18, s * .18, INK) + rect(x + s * .3, y + s * .68, s * .4, s * .07, INK);
      return svg(260, 240, rect(0, 0, 260, 240, BLUE) +
        `<path class="flow" d="M130 120L48 56M130 120L212 56M130 120L48 184M130 120L212 184" fill="none" stroke="${PAPER}" stroke-width="3" stroke-dasharray="7 7"/>` +
        bot(96, 86, 68, LAV) + bot(26, 34, 44, PALE) + bot(190, 34, 44, MINT) + bot(26, 162, 44, MINT) + bot(190, 162, 44, PALE));
    },
    loop: () => svg(260, 240, rect(0, 0, 260, 240, PALE) + `<path class="flow" d="M60 70H200V170H60Z" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/>` +
      rect(38, 48, 44, 44, BLUE) + rect(178, 48, 44, 44, PAPER) + rect(178, 148, 44, 44, INK) + rect(38, 148, 44, 44, LAV) +
      `<path d="M190 169l8 9 14-16" fill="none" stroke="${PAPER}" stroke-width="4"/>`)
  };

  /* ---------- components ---------- */
  const ProjectCard = (p) => {
    const repo = validUrl(p.github), demo = validUrl(p.demo), main = repo ? p.github : demo ? p.demo : '';
    const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${text}<span class="sr-only"> for ${esc(p.name)}, opens in a new tab</span></a>`;
    return `<article class="project${main ? ' is-linked' : ''}">
      <div class="project-visual visual-${esc(p.visual)}">${(projectVisuals[p.visual] || (() => ''))()}</div>
      <div class="project-body">
        <h3>${main ? `<a class="project-cover" href="${esc(main)}" target="_blank" rel="noopener">${esc(p.name)}</a>` : esc(p.name)}</h3>
        <p>${esc(p.description)}</p>
        <h4>Built with</h4>
        <ul class="stack">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <div class="project-links">
          ${repo ? link(p.github, icon('GitHub') + 'GitHub repository') : `<span class="link-pending">${icon('GitHub')}Repository link coming soon</span>`}
          ${demo ? link(p.demo, 'Live demo') : ''}
        </div>
      </div>
    </article>`;
  };

  const SkillCluster = (g) => `<section class="cluster cluster-${esc(g.id)}" aria-label="${esc(g.title)}">
      <h3>${esc(g.title)}</h3>
      <ul>${g.items.map((s) => `<li class="skill">${icon(s)}${esc(s)}</li>`).join('')}</ul>
    </section>`;

  const ResearchTile = (r) => `<li class="tile"><div class="tile-visual visual-${esc(r.visual)}">${researchVisuals[r.visual]()}</div><h3>${esc(r.title)}</h3><p>${esc(r.note)}</p></li>`;

  const ExploreItem = (t) => `<li><button type="button">${esc(t)}</button></li>`;

  window.UI = { icon, validUrl, ProjectCard, SkillCluster, ResearchTile, ExploreItem };
})();
