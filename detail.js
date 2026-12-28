(function () {
  "use strict";

  const I18N = window.CATF_I18N;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMath(str) {
    const safe = escapeHtml(str);
    return safe
      .replace(/2\^\{([^}]+)\}/g, "2<sup>$1</sup>")
      .replace(/2\^(-?[0-9]+(?:\.[0-9]+)?(?:[a-zA-Z0-9.+/-]*)?)/g, "2<sup>$1</sup>")
      .replace(/10\^(-?[0-9]+)/g, "10<sup>$1</sup>")
      .replace(/0\^([0-9]+)/g, "0<sup>$1</sup>")
      .replace(/x\^-1/g, "x<sup>-1</sup>");
  }

  function buildFlatRows(DATA) {
    const list = [];
    for (const sec of DATA.sections) {
      for (const st of sec.subtables) {
        for (const r of st.rows) {
          list.push({ section: sec, subtable: st, row: r });
        }
      }
    }
    return list;
  }

  function findRowByCode(DATA, code) {
    const flat = buildFlatRows(DATA);
    if (!code) return { found: null, idx: -1, flat };
    const upper = code.trim().toUpperCase();
    for (let i = 0; i < flat.length; i++) {
      const r = flat[i].row;
      if (r.code.toUpperCase() === upper || r.key.toUpperCase() === upper) {
        return { found: flat[i], idx: i, flat };
      }
    }
    return { found: null, idx: -1, flat };
  }

  function normalizeBlocks(trail) {
    if (Array.isArray(trail.blocks) && trail.blocks.length > 0) {
      return trail.blocks;
    }
    return [
      {
        title: null,
        chainNote: null,
        phases: trail.phases || [],
        steps: trail.steps || []
      }
    ];
  }

  function estLabelPx(text, cjkPx, asciiPx) {
    let w = 0;
    for (const ch of String(text || "")) {
      w += ch.charCodeAt(0) > 127 ? cjkPx : asciiPx;
    }
    return w;
  }

  function renderBlockSvg(block, legend, showKeys) {
    const colorMap = {};
    for (const lg of legend || []) {
      colorMap[lg.code] = lg;
    }

    const steps = block.steps || [];
    const phases = block.phases || [];
    const cell = 19;
    const gridW = cell * 4;
    const padX = 24;

    // Compute per-transition gap dynamically so labels like "ARK(RK0)" or "R6 (无MC)"
    // NEVER collide with adjacent 4x4 state borders.
    const gaps = [];
    for (let i = 0; i < Math.max(0, steps.length - 1); i++) {
      const trLbl = steps[i].transition || "";
      const needed = Math.ceil(estLabelPx(trLbl, 9.6, 5.7) + 20);
      gaps.push(Math.max(46, Math.min(96, needed)));
    }
    const stepX = [];
    let curX = padX;
    for (let i = 0; i < steps.length; i++) {
      stepX.push(curX);
      if (i < gaps.length) curX += gridW + gaps[i];
    }

    const hasPhases = phases.length > 0;
    const phaseBandY = 12;
    const stateTopY = hasPhases ? 58 : 30;
    const keyTopY = stateTopY + gridW + 54;
    const hasAnyKey = showKeys && steps.some((s) => Array.isArray(s.key));
    const totalW = Math.max(
      260,
      steps.length > 0 ? stepX[steps.length - 1] + gridW + padX : 260
    );
    const totalH = hasAnyKey ? keyTopY + gridW + 36 : stateTopY + gridW + 44;

    const phaseColors = {
      blue:   { bg: "#eef4fc", stroke: "#b7cfee", text: "#215398" },
      teal:   { bg: "#edf8f5", stroke: "#9dd8ca", text: "#137462" },
      amber:  { bg: "#faf4ea", stroke: "#e4c997", text: "#915f16" },
      rose:   { bg: "#fcedec", stroke: "#e8b3af", text: "#a82820" },
      purple: { bg: "#f4f0fb", stroke: "#cbb9ec", text: "#5c3991" },
      slate:  { bg: "#f2f4f6", stroke: "#cbd2da", text: "#363c44" }
    };

    let svg = `<svg class="trail-svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" xmlns="http://www.w3.org/2000/svg">`;

    // Precompute phase pill geometry so narrow single-step phases expand gracefully
    // into adjacent half-gaps without ever overlapping sibling phase pills or overflowing text.
    const sortedPhases = phases
      .map((ph) => {
        const fromIdx = Math.max(0, Math.min(steps.length - 1, ph.from));
        const toIdx = Math.max(fromIdx, Math.min(steps.length - 1, ph.to));
        return { ph, fromIdx, toIdx };
      })
      .sort((a, b) => a.fromIdx - b.fromIdx);

    sortedPhases.forEach((item, pIdx) => {
      const { ph, fromIdx, toIdx } = item;
      let x1 = stepX[fromIdx];
      let x2 = stepX[toIdx] + gridW;
      const baseW = x2 - x1;
      const neededW = Math.ceil(estLabelPx(ph.label, 10.6, 6.0) + 18);

      if (neededW > baseW) {
        const prevEnd = pIdx > 0 ? stepX[sortedPhases[pIdx - 1].toIdx] + gridW + 6 : 6;
        const nextStart =
          pIdx < sortedPhases.length - 1
            ? stepX[sortedPhases[pIdx + 1].fromIdx] - 6
            : totalW - 6;
        const deficit = neededW - baseW;
        const maxLeft = Math.max(0, x1 - prevEnd);
        const maxRight = Math.max(0, nextStart - x2);
        const addL = Math.min(maxLeft, deficit / 2);
        const addR = Math.min(maxRight, deficit - addL);
        const remL = Math.min(maxLeft - addL, Math.max(0, deficit - addL - addR));
        x1 -= addL + remL;
        x2 += addR;
      }

      const boxW = Math.max(40, x2 - x1);
      const estAt11 = estLabelPx(ph.label, 10.6, 6.0) + 12;
      const fontSize = estAt11 <= boxW ? 11 : Math.max(8.5, +(11 * ((boxW - 10) / Math.max(1, estAt11 - 12))).toFixed(1));
      const tone = phaseColors[ph.tone] || phaseColors.blue;
      svg += `
        <g>
          <title>${escapeHtml(ph.label)}</title>
          <rect x="${x1.toFixed(1)}" y="${phaseBandY}" width="${boxW.toFixed(1)}" height="22" rx="3" fill="${tone.bg}" stroke="${tone.stroke}" stroke-width="1" />
          <text x="${((x1 + x2) / 2).toFixed(1)}" y="${phaseBandY + 14.5}" text-anchor="middle" font-size="${fontSize}" font-weight="600" fill="${tone.text}">${escapeHtml(ph.label)}</text>
        </g>
      `;
    });

    steps.forEach((step, idx) => {
      const gx = stepX[idx];
      const stArr = step.state || [];
      const activeCnt = stArr.filter((c) => c !== "zero" && c !== "const" && c !== "unk" && c !== "white").length;

      svg += `
        <text x="${gx + gridW / 2}" y="${stateTopY - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#14171b">${escapeHtml(step.label)}</text>
        <text x="${gx + gridW / 2}" y="${stateTopY - 2}" text-anchor="middle" font-size="9.5" fill="#646c76">${escapeHtml(step.sub || "")}</text>
      `;

      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          const byteIdx = 4 * c + r;
          const code = stArr[byteIdx] || "zero";
          const sty = colorMap[code] || { fill: "#ffffff", stroke: "#cbd5e1", text: "#646c76" };
          const bx = gx + c * cell;
          const by = stateTopY + r * cell;
          const tip = I18N.t("cellTip")(step.label, byteIdx, r, c, sty.label || code);
          svg += `
            <g class="svg-cell">
              <title>${escapeHtml(tip)}</title>
              <rect x="${bx}" y="${by}" width="${cell}" height="${cell}" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="1" />
              <text x="${bx + cell / 2}" y="${by + cell / 2 + 3.5}" text-anchor="middle" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" fill="${sty.text}">${byteIdx}</text>
            </g>
          `;
        }
      }

      svg += `<rect x="${gx}" y="${stateTopY}" width="${gridW}" height="${gridW}" fill="none" stroke="#1c2026" stroke-width="1.2" />`;

      const cntLabel = step.badgeText ? step.badgeText : activeCnt === 0 ? "Δ = 0" : `${activeCnt} B`;
      const cntColor = activeCnt === 0 && !step.badgeText ? "#137462" : "#596069";
      svg += `<text x="${gx + gridW / 2}" y="${stateTopY + gridW + 15}" text-anchor="middle" font-size="10.5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="${activeCnt === 0 ? "700" : "500"}" fill="${cntColor}">${escapeHtml(cntLabel)}</text>`;

      if (idx < steps.length - 1) {
        const curGap = gaps[idx];
        const ax1 = gx + gridW + 5;
        const ax2 = gx + gridW + curGap - 6;
        const ay = stateTopY + gridW / 2;
        svg += `
          <line x1="${ax1}" y1="${ay}" x2="${ax2 - 4}" y2="${ay}" stroke="#9ca3af" stroke-width="1.35" />
          <polygon points="${ax2},${ay} ${ax2 - 6},${ay - 3.5} ${ax2 - 6},${ay + 3.5}" fill="#646c76" />
          <text x="${(ax1 + ax2) / 2}" y="${ay - 6}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#363c44">${escapeHtml(step.transition || "")}</text>
        `;
      }

      if (hasAnyKey && Array.isArray(step.key)) {
        const kArr = step.key;
        const kAct = kArr.filter((c) => c !== "zero" && c !== "const" && c !== "unk" && c !== "white").length;
        svg += `
          <line x1="${gx + gridW / 2}" y1="${stateTopY + gridW + 22}" x2="${gx + gridW / 2}" y2="${keyTopY - 14}" stroke="#cbd2da" stroke-width="1" stroke-dasharray="2,2" />
          <text x="${gx + gridW / 2}" y="${keyTopY - 4}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#915f16">${escapeHtml(step.keyLabel || "RK")}</text>
        `;
        for (let c = 0; c < 4; c++) {
          for (let r = 0; r < 4; r++) {
            const byteIdx = 4 * c + r;
            const kcode = kArr[byteIdx] || "zero";
            const sty = colorMap[kcode] || { fill: "#ffffff", stroke: "#cbd5e1", text: "#9ca3af" };
            const bx = gx + c * cell;
            const by = keyTopY + r * cell;
            const tip = I18N.t("cellTip")(step.keyLabel || "RK", byteIdx, r, c, sty.label || kcode);
            svg += `
              <g class="svg-cell">
                <title>${escapeHtml(tip)}</title>
                <rect x="${bx}" y="${by}" width="${cell}" height="${cell}" fill="${sty.fill}" stroke="${sty.stroke}" stroke-width="1" />
                <text x="${bx + cell / 2}" y="${by + cell / 2 + 3.5}" text-anchor="middle" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" fill="${sty.text}">${byteIdx}</text>
              </g>
            `;
          }
        }
        svg += `<rect x="${gx}" y="${keyTopY}" width="${gridW}" height="${gridW}" fill="none" stroke="#ae7420" stroke-width="1" />`;
        svg += `<text x="${gx + gridW / 2}" y="${keyTopY + gridW + 14}" text-anchor="middle" font-size="9.5" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" fill="#915f16">${kAct === 0 ? "ΔRK = 0" : `${kAct} B`}</text>`;
      }
    });

    svg += `</svg>`;
    return svg;
  }

  function generateTikzSkeleton(trail) {
    const blocks = normalizeBlocks(trail);
    const lines = [
      `% CATF AES 4x4 State Trail TikZ Export — ${trail.code}: ${trail.title}`,
      `% Requires: \\usepackage{tikz}`,
      `\\begin{tikzpicture}[scale=0.45, every node/.style={font=\\tiny\\ttfamily}]`
    ];
    let yOff = 0;
    blocks.forEach((blk, bIdx) => {
      if (blk.title) {
        lines.push(`  % === Block ${bIdx + 1}: ${blk.title} ===`);
        lines.push(`  \\node[anchor=west,font=\\scriptsize\\bfseries] at (0, ${yOff + 5.6}) {${blk.title}};`);
      }
      (blk.steps || []).forEach((st, idx) => {
        const xOff = idx * 6.0;
        lines.push(`  % Step ${idx}: ${st.label} (${st.sub || ""})`);
        lines.push(`  \\node[above] at (${xOff + 2}, ${yOff + 4.2}) {\\textbf{${st.label}}};`);
        for (let c = 0; c < 4; c++) {
          for (let r = 0; r < 4; r++) {
            const bi = 4 * c + r;
            const code = (st.state || [])[bi] || "zero";
            const fill =
              code === "zero" || code === "const" || code === "unk" || code === "white"
                ? "white"
                : code === "blue" || code === "match"
                ? "blue!55"
                : code === "red"
                ? "red!55"
                : code === "gray"
                ? "gray!55"
                : code === "purple"
                ? "violet!55"
                : code === "key"
                ? "orange!65"
                : "teal!65";
            lines.push(`  \\filldraw[fill=${fill},draw=black!50] (${xOff + c},${yOff + (3 - r)}) rectangle ++(1,1);`);
          }
        }
        lines.push(`  \\draw[thick] (${xOff},${yOff}) rectangle ++(4,4);`);
        if (idx < blk.steps.length - 1) {
          lines.push(`  \\draw[->,thick] (${xOff + 4.3},${yOff + 2}) -- node[above]{\\tiny ${st.transition || ""}} (${xOff + 5.7},${yOff + 2});`);
        }
      });
      yOff -= 7.2;
    });
    lines.push(`\\end{tikzpicture}`);
    return lines.join("\n");
  }

  function applyStaticDetailChrome() {
    const lang = I18N.getLang();
    const homeHref = I18N.withLangHref("index.html");
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

    setHtml("brandSealDetail", I18N.sealSvg(19, "析", true));
    setText("brandSubDetail", I18N.t("brandSubDetail"));
    setText("footerLeftDetail", I18N.t("footerLeftDetail"));

    const colHost = document.getElementById("colophonRootDetail");
    if (colHost) {
      colHost.innerHTML = I18N.renderColophonHtml();
      I18N.bindColophonEvents(colHost);
    }

    const homeLink = document.getElementById("brandHomeLink");
    if (homeLink) homeLink.setAttribute("href", homeHref);
    const footBack = document.getElementById("footerBackLink");
    if (footBack) {
      footBack.setAttribute("href", homeHref);
      footBack.textContent = I18N.t("footerRightDetail");
    }
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  function renderPage() {
    applyStaticDetailChrome();
    const DATA = I18N.getData();
    const TRAILS = I18N.getTrails();
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "C1";
    const { found, idx, flat } = findRowByCode(DATA, id);
    const root = document.getElementById("detailRoot");
    const topNav = document.getElementById("detailTopNav");
    const homeHref = I18N.withLangHref("index.html");

    if (!found) {
      root.innerHTML = `
        <div class="empty-state">
          ${escapeHtml(I18N.t("notFoundPrefix"))}<code>${escapeHtml(id)}</code>${escapeHtml(I18N.t("notFoundSuffix"))}
          <a href="${homeHref}">${escapeHtml(I18N.t("footerRightDetail"))}</a>
        </div>
      `;
      return;
    }

    const { section, subtable, row } = found;
    document.title = `${I18N.t("docTitleDetailPrefix")} · ${row.code} ${row.target} — ${I18N.t("docTitleDetailSuffix")}`;

    if (topNav) {
      const prevItem = idx > 0 ? flat[idx - 1] : null;
      const nextItem = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;
      const navParts = [];
      if (prevItem) {
        navParts.push(`<a class="sample-link" href="${I18N.withLangHref(`detail.html?id=${encodeURIComponent(prevItem.row.code)}`)}">← ${escapeHtml(prevItem.row.code)}</a>`);
      }
      navParts.push(`<span class="cutoff-pill">${escapeHtml(row.code)} · ${idx + 1} / ${flat.length}</span>`);
      if (nextItem) {
        navParts.push(`<a class="sample-link" href="${I18N.withLangHref(`detail.html?id=${encodeURIComponent(nextItem.row.code)}`)}">${escapeHtml(nextItem.row.code)} →</a>`);
      }
      navParts.push(`<a class="sample-link back" href="${homeHref}">${escapeHtml(I18N.t("backToTable"))}</a>`);
      topNav.innerHTML = navParts.join("");
    }

    const trail = TRAILS[row.code];
    const badgesHtml = (row.badges || [])
      .map((b) => `<span class="badge ${escapeHtml(b.type || "")}">${escapeHtml(b.text)}</span>`)
      .join("");
    const bambooHtml = I18N.renderBambooHtml(row);
    const deltaClass = row.deltaTone || (row.isLive ? "live" : "theory");
    const isNoRec = /无.*公开记录|No public record/i.test(row.priorRef || "");

    const artifactChips = [
      `<span class="art-pill trail">${escapeHtml(trail ? I18N.t("chipTrailReady") : I18N.t("chipTrailPending"))}</span>`
    ];
    if (row.isLive) {
      artifactChips.push(`<span class="art-pill instance">${escapeHtml(I18N.t("chipInstancePending"))}</span>`);
      artifactChips.push(`<span class="art-pill code">${escapeHtml(I18N.t("chipCodeLive"))}</span>`);
    } else {
      artifactChips.push(`<span class="art-pill code">${escapeHtml(I18N.t("chipCodeTheory"))}</span>`);
    }

    const planHtml = (row.verifyPlan || []).map((x) => `<li>${formatMath(x)}</li>`).join("");

    let trailSectionHtml = "";
    if (trail) {
      const blocks = normalizeBlocks(trail);
      const legendHtml = (trail.legend || [])
        .map(
          (lg) =>
            `<span class="legend-item"><span class="swatch-box" style="background:${lg.fill};border-color:${lg.stroke};"></span>${escapeHtml(lg.label)}</span>`
        )
        .join("");

      const hasKeyTrack = blocks.some((b) => (b.steps || []).some((s) => Array.isArray(s.key)));

      const notesRows = [];
      blocks.forEach((blk) => {
        if (blocks.length > 1 && blk.title) {
          notesRows.push(`
            <tr class="block-sep-row">
              <td colspan="4">${escapeHtml(blk.title)}</td>
            </tr>
          `);
        }
        for (const st of blk.steps || []) {
          const stArr = st.state || [];
          const actCnt = stArr.filter((c) => c !== "zero" && c !== "const" && c !== "unk" && c !== "white").length;
          notesRows.push(`
            <tr>
              <td class="mono-strong">${escapeHtml(st.label)}</td>
              <td>${escapeHtml(st.sub || "—")}</td>
              <td class="mono-muted">${actCnt} / 16</td>
              <td>${formatMath(st.note || "")}</td>
            </tr>
          `);
        }
      });

      const totalSteps = blocks.reduce((acc, b) => acc + (b.steps || []).length, 0);

      const walkthroughHtml = (trail.walkthrough || [])
        .map(
          (w) => `
            <div class="walk-card">
              <h4>${formatMath(w.title)}</h4>
              <p>${formatMath(w.body)}</p>
            </div>
          `
        )
        .join("");

      const kindTag =
        trail.kind === "schematic"
          ? `<span class="badge">${escapeHtml(I18N.t("trailKindSchematic"))}</span>`
          : `<span class="badge live">${escapeHtml(I18N.t("trailKindExact"))}</span>`;

      trailSectionHtml = `
        <section class="detail-card">
          <div class="detail-card-head">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h2>${escapeHtml(I18N.t("trailHeading"))}</h2>
                ${kindTag}
              </div>
              <p>${formatMath(trail.subtitle || "")}</p>
            </div>
            <div class="trail-tools">
              ${
                hasKeyTrack
                  ? `<label class="toggle-chip"><input type="checkbox" id="toggleKeysCb" checked /> ${escapeHtml(I18N.t("toggleKeys"))}</label>`
                  : ""
              }
              <button class="ladder-inline-btn" id="btnShowTikz">${escapeHtml(I18N.t("btnTikz"))}</button>
            </div>
          </div>

          <div class="trail-legend">${legendHtml}</div>
          <div id="svgBlocksHolder"></div>
          <div class="export-drawer" id="exportDrawer" hidden>
            <div class="export-head">
              <span id="exportTitle">${escapeHtml(I18N.t("exportHeading"))}</span>
              <div style="display:flex;gap:6px;">
                <button class="ladder-inline-btn" id="btnCopyExport">${escapeHtml(I18N.t("btnCopy"))}</button>
                <button class="ladder-inline-btn" id="btnCloseExport">${escapeHtml(I18N.t("btnClose"))}</button>
              </div>
            </div>
            <pre class="export-pre" id="exportPre"></pre>
          </div>

          ${walkthroughHtml ? `<div class="walk-grid">${walkthroughHtml}</div>` : ""}

          <details class="round-notes-details">
            <summary>${escapeHtml(I18N.t("notesSummary")(totalSteps, blocks.length))}</summary>
            <div class="table-wrap" style="margin-top:10px;">
              <table class="notes-table">
                <thead>
                  <tr>
                    <th style="width:96px;">${escapeHtml(I18N.t("thState"))}</th>
                    <th style="width:140px;">${escapeHtml(I18N.t("thStage"))}</th>
                    <th style="width:96px;">${escapeHtml(I18N.t("thActive"))}</th>
                    <th>${escapeHtml(I18N.t("thNote"))}</th>
                  </tr>
                </thead>
                <tbody>${notesRows.join("")}</tbody>
              </table>
            </div>
          </details>
        </section>
      `;
    } else {
      trailSectionHtml = `
        <section class="detail-card">
          <div class="detail-card-head">
            <div>
              <h2>${escapeHtml(I18N.t("trailHeading"))}</h2>
              <p>${escapeHtml(I18N.t("noTrailMsg"))}</p>
            </div>
          </div>
        </section>
      `;
    }

    let accountingHtml = "";
    if (trail && Array.isArray(trail.complexityBreakdown) && trail.complexityBreakdown.length > 0) {
      const bRows = trail.complexityBreakdown
        .map(
          (item) => `
            <tr>
              <td style="font-weight:600;">${formatMath(item.stage || "")}</td>
              <td class="mono-strong">${formatMath(item.cost || "—")}</td>
              <td class="mono-muted">${formatMath(item.memory || "—")}</td>
              <td>${formatMath(item.note || "")}</td>
            </tr>
          `
        )
        .join("");
      accountingHtml = `
        <section class="detail-card">
          <div class="detail-card-head">
            <div>
              <h2>${escapeHtml(I18N.t("accountingHeading"))}</h2>
              <p>${escapeHtml(I18N.t("accountingSub"))}</p>
            </div>
          </div>
          <div class="subpanel-block">
            <div class="subpanel-head">
              <h3>${escapeHtml(I18N.t("accountingTableTitle"))}</h3>
            </div>
            <div class="table-wrap">
              <table class="notes-table">
                <thead>
                  <tr>
                    <th style="width:24%;">${escapeHtml(I18N.t("thAccStage"))}</th>
                    <th style="width:20%;">${escapeHtml(I18N.t("thAccCost"))}</th>
                    <th style="width:16%;">${escapeHtml(I18N.t("thAccMem"))}</th>
                    <th>${escapeHtml(I18N.t("thAccNote"))}</th>
                  </tr>
                </thead>
                <tbody>${bRows}</tbody>
              </table>
            </div>
          </div>
        </section>
      `;
    }

    const priorHeader = I18N.t("colPriorPrefix") + DATA.meta.literatureCutoffDate + I18N.t("colPriorSuffix");

    root.innerHTML = `
      <div class="breadcrumb">
        <a href="${homeHref}">${escapeHtml(I18N.t("backToTableLong"))}</a>
        <span class="sep">/</span>
        <span>${escapeHtml(section.navLabel)}</span>
        <span class="sep">/</span>
        <span>${escapeHtml(subtable.title)}</span>
      </div>

      <section class="detail-hero">
        <div class="detail-hero-top">
          <div class="target-top">
            <span class="row-code">${escapeHtml(row.code)}</span>
            <h1 class="detail-title">${escapeHtml(row.target)} · ${escapeHtml(row.setting)}</h1>
          </div>
          <div class="badge-row">${badgesHtml}</div>
        </div>
        ${bambooHtml ? `<div class="detail-bamboo-bar">${bambooHtml}</div>` : ""}

        <div class="compare-grid">
          <div class="compare-box">
            <div class="compare-label">${escapeHtml(priorHeader)}</div>
            <div class="prior-ref ${isNoRec ? "no-record" : ""}">${escapeHtml(row.priorRef)}</div>
            ${row.priorMetrics ? `<div class="metric-text muted">${formatMath(row.priorMetrics)}</div>` : ""}
            ${row.priorSubNote ? `<div class="prior-subnote">${formatMath(row.priorSubNote)}</div>` : ""}
            ${row.priorNote ? `<div class="metric-note">${formatMath(row.priorNote)}</div>` : ""}
          </div>
          <div class="compare-box ours">
            <div class="compare-label">${escapeHtml(I18N.t("colOurs"))}</div>
            <div class="ours-primary">${formatMath(row.oursMetrics)}</div>
            ${row.oursNote ? `<div class="metric-note">${formatMath(row.oursNote)}</div>` : ""}
            <div class="delta-banner ${deltaClass}">
              <strong>${formatMath(row.deltaMain)}</strong>
              ${row.deltaSub ? `<span> · ${formatMath(row.deltaSub)}</span>` : ""}
            </div>
          </div>
        </div>

        <div class="detail-meta-strip">
          <span class="filter-label">${escapeHtml(I18N.t("plannedArtifacts"))}</span>
          ${artifactChips.join("")}
        </div>
      </section>

      ${trailSectionHtml}

      ${accountingHtml}

      <section class="detail-card">
        <div class="detail-card-head">
          <div>
            <h2>${escapeHtml(I18N.t("methodSectionHeading"))}</h2>
          </div>
        </div>
        <div class="detail-panel" style="border-top:none;padding-top:4px;">
          <div class="detail-box">
            <h4>${escapeHtml(I18N.t("expMethod"))}</h4>
            <p>${formatMath(row.method)}</p>
          </div>
          <div class="detail-box">
            <h4>${escapeHtml(I18N.t("expAssumptions"))}</h4>
            <p>${formatMath(row.assumptions)}</p>
          </div>
          <div class="detail-box">
            <h4>${escapeHtml(I18N.t("planBoxHeading"))}</h4>
            <div class="plan-box"><ul>${planHtml}</ul></div>
          </div>
        </div>
      </section>
    `;

    if (trail) {
      const blocks = normalizeBlocks(trail);
      const holder = document.getElementById("svgBlocksHolder");
      const toggleKeysCb = document.getElementById("toggleKeysCb");

      const draw = () => {
        const showKeys = toggleKeysCb ? toggleKeysCb.checked : false;
        let html = "";
        blocks.forEach((blk, idxB) => {
          if (idxB > 0 && blk.chainNote) {
            html += `<div class="block-chain-bridge">↓ ${formatMath(blk.chainNote)}</div>`;
          }
          if (blk.title) {
            html += `<div class="block-title-bar">${escapeHtml(blk.title)}</div>`;
          }
          html += `<div class="svg-scroll">${renderBlockSvg(blk, trail.legend, showKeys)}</div>`;
        });
        holder.innerHTML = html;
      };
      draw();
      if (toggleKeysCb) toggleKeysCb.addEventListener("change", draw);

      const drawer = document.getElementById("exportDrawer");
      const expTitle = document.getElementById("exportTitle");
      const expPre = document.getElementById("exportPre");

      document.getElementById("btnShowTikz").addEventListener("click", () => {
        expTitle.textContent = `${trail.code}${I18N.t("tikzTitleSuffix")}`;
        expPre.textContent = generateTikzSkeleton(trail);
        drawer.hidden = false;
      });

      document.getElementById("btnCloseExport").addEventListener("click", () => {
        drawer.hidden = true;
      });

      document.getElementById("btnCopyExport").addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(expPre.textContent).then(() => {
            const b = document.getElementById("btnCopyExport");
            b.textContent = I18N.t("btnCopied");
            setTimeout(() => (b.textContent = I18N.t("btnCopy")), 1200);
          });
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        I18N.setLang(btn.getAttribute("data-lang"));
        renderPage();
      });
    });
    renderPage();
  });
})();
