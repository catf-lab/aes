(function () {
  "use strict";

  const I18N = window.CATF_I18N;
  const state = {
    activeTab: "all",
    aesSize: "ALL",
    liveOnly: false,
    showLadderGlobal: false,
    subtableLadderOpen: {},
    expandedRows: {},
    query: ""
  };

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

  function applyStaticChrome() {
    const lang = I18N.getLang();
    document.title = I18N.t("docTitleIndex");
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

    setHtml("brandSeal", I18N.sealSvg(19, "析", true));
    setText("brandSub", I18N.t("brandSubIndex"));
    setText("cutoffPill", I18N.t("cutoffPill"));
    setText("heroEyebrow", I18N.t("heroEyebrow"));
    setText("pageTitle", I18N.t("pageTitle"));
    setText("heroLead", I18N.t("heroLead"));

    const specs = I18N.t("heroSpecs") || [];
    setHtml(
      "heroSpecs",
      specs.map((s) => `<span class="yy-spec-chip">${escapeHtml(s)}</span>`).join("")
    );

    setText("scopeFoldLead", I18N.t("scopeFoldLead"));
    setText("scopeFoldToggle", I18N.t("scopeFoldToggle"));
    setHtml("scopeNote", I18N.t("scopeNoteHtml"));
    setHtml("scopeItem1", I18N.t("scope1Html"));
    setHtml("scopeItem2", I18N.t("scope2Html"));
    setHtml("scopeItem3", I18N.t("scope3Html"));

    setText("legendTitle", I18N.t("legendTitle"));
    setHtml("legendLive", I18N.t("legendLiveHtml"));
    setHtml("legendTheory", I18N.t("legendTheoryHtml"));
    setHtml("legendOchre", I18N.t("legendOchreHtml"));
    setHtml("legendCinnabar", I18N.t("legendCinnabarHtml"));
    setHtml("legendNeutral", I18N.t("legendNeutralHtml"));

    setText("keySizeLabel", I18N.t("keySizeLabel"));
    setText("btnAllAes", I18N.t("allAes"));
    setText("liveOnlyLabel", I18N.t("liveOnly"));
    setText("showLadderLabel", I18N.t("showLadder"));

    const colophonHost = document.getElementById("colophonRoot");
    if (colophonHost) {
      colophonHost.innerHTML = I18N.renderColophonHtml();
      I18N.bindColophonEvents(colophonHost);
    }

    setText("footerLeft", I18N.t("footerLeftIndex"));
    setText("footerRight", I18N.t("footerRightIndex"));

    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.placeholder = I18N.t("searchPlaceholder");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  function rowMatchesFilters(row, subtableId) {
    if (state.aesSize !== "ALL") {
      if (row.aesSize !== state.aesSize && row.aesSize !== "ALL") {
        return false;
      }
    }
    if (state.liveOnly && !row.isLive) {
      return false;
    }
    const q = state.query.trim().toLowerCase();
    if (q) {
      const hay = [
        row.code,
        row.key,
        row.target,
        row.setting,
        row.priorRef,
        row.priorMetrics,
        row.priorSubNote,
        row.priorNote,
        row.oursMetrics,
        row.oursNote,
        row.deltaMain,
        row.deltaSub,
        row.method,
        row.assumptions
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    const ladderVisible =
      state.showLadderGlobal || !!state.subtableLadderOpen[subtableId] || q.length > 0;
    if (row.isLadder && !ladderVisible) {
      return false;
    }
    return true;
  }

  function countSectionFrontier(section) {
    let n = 0;
    for (const st of section.subtables) {
      for (const r of st.rows) {
        if (!r.isLadder) n += 1;
      }
    }
    return n;
  }

  function countHiddenLadder(subtable) {
    const q = state.query.trim().toLowerCase();
    if (state.showLadderGlobal || q.length > 0) return 0;
    let hidden = 0;
    for (const r of subtable.rows) {
      if (!r.isLadder) continue;
      if (state.aesSize !== "ALL" && r.aesSize !== state.aesSize && r.aesSize !== "ALL") continue;
      if (state.liveOnly && !r.isLive) continue;
      hidden += 1;
    }
    return hidden;
  }

  function renderTabs() {
    const DATA = I18N.getData();
    const container = document.getElementById("sectionTabs");
    const mainSections = DATA.sections.filter((s) => !s.isAppendix);
    const totalMainFrontier = mainSections.reduce((acc, s) => acc + countSectionFrontier(s), 0);

    let html = `
      <button class="tab-btn ${state.activeTab === "all" ? "active" : ""}" data-tab="all">
        ${escapeHtml(I18N.t("allSectionsTab"))}
        <span class="tab-count">${totalMainFrontier}</span>
      </button>
    `;

    for (const sec of mainSections) {
      html += `
        <button class="tab-btn ${state.activeTab === sec.id ? "active" : ""}" data-tab="${sec.id}">
          ${escapeHtml(sec.navLabel)}
          <span class="tab-count">${countSectionFrontier(sec)}</span>
        </button>
      `;
    }

    container.innerHTML = html;
    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab");
        renderAll();
      });
    });
  }

  function renderSubtable(subtable) {
    const DATA = I18N.getData();
    const TRAILS = I18N.getTrails();
    const visibleRows = subtable.rows.filter((r) => rowMatchesFilters(r, subtable.id));
    const hiddenLadderCount = countHiddenLadder(subtable);
    const isSubLadderOpen = !!state.subtableLadderOpen[subtable.id];

    if (visibleRows.length === 0 && hiddenLadderCount === 0) {
      return "";
    }

    let ladderBtnHtml = "";
    if (!state.showLadderGlobal && !state.query.trim() && hiddenLadderCount > 0) {
      ladderBtnHtml = `
        <button class="ladder-inline-btn" data-subtable-ladder="${subtable.id}">
          ${isSubLadderOpen ? I18N.t("btnCollapseLadder") : I18N.t("btnExpandLadder")(hiddenLadderCount)}
        </button>
      `;
    }

    let rowsHtml = "";
    for (const row of visibleRows) {
      const isExpanded = !!state.expandedRows[row.key];
      const badgesHtml = (row.badges || [])
        .map((b) => `<span class="badge ${escapeHtml(b.type || "")}">${escapeHtml(b.text)}</span>`)
        .join("");
      const bambooHtml = I18N.renderBambooHtml(row);

      const deltaClass = row.deltaTone || (row.isLive ? "live" : "theory");
      const hasTrail = !!TRAILS[row.code];
      const isNoRec = /无.*公开记录|No public record/i.test(row.priorRef || "");
      const detailHref = I18N.withLangHref(`detail.html?id=${encodeURIComponent(row.code)}`);

      rowsHtml += `
        <tr class="data-row ${row.isLadder ? "ladder-row" : ""} ${isExpanded ? "expanded" : ""}" data-row-key="${escapeHtml(row.key)}">
          <td>
            <div class="target-top">
              <span class="row-caret" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M3 1.8 L7.4 5 L3 8.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              <span class="row-code">${escapeHtml(row.code)}</span>
              <span class="target-main">${escapeHtml(row.target)}</span>
            </div>
            <div class="target-sub">${escapeHtml(row.setting)}</div>
            <div class="badge-row">${badgesHtml}</div>
            ${bambooHtml}
          </td>
          <td>
            <div class="prior-ref ${isNoRec ? "no-record" : ""}">${escapeHtml(row.priorRef)}</div>
            ${row.priorMetrics ? `<div class="metric-text muted">${formatMath(row.priorMetrics)}</div>` : ""}
            ${row.priorSubNote ? `<div class="prior-subnote">${formatMath(row.priorSubNote)}</div>` : ""}
            ${row.priorNote ? `<div class="metric-note">${formatMath(row.priorNote)}</div>` : ""}
          </td>
          <td>
            <div class="ours-primary">${formatMath(row.oursMetrics)}</div>
            ${row.oursNote ? `<div class="metric-note">${formatMath(row.oursNote)}</div>` : ""}
          </td>
          <td>
            <div class="delta-main ${deltaClass}">${formatMath(row.deltaMain)}</div>
            ${row.deltaSub ? `<div class="delta-sub">${formatMath(row.deltaSub)}</div>` : ""}
          </td>
          <td>
            <div class="verify-cell">
              <a class="detail-link-btn ${hasTrail ? "has-trail" : ""}" href="${detailHref}">${hasTrail ? I18N.t("btnTrail") : I18N.t("btnDetail")}</a>
            </div>
          </td>
        </tr>
      `;

      if (isExpanded) {
        const planItems = (row.verifyPlan || [])
          .map((item) => `<li>${formatMath(item)}</li>`)
          .join("");
        rowsHtml += `
          <tr class="detail-row">
            <td colspan="5">
              <div class="detail-panel">
                <div class="detail-box">
                  <h4>${escapeHtml(I18N.t("expMethod"))}</h4>
                  <p>${formatMath(row.method)}</p>
                </div>
                <div class="detail-box">
                  <h4>${escapeHtml(I18N.t("expAssumptions"))}</h4>
                  <p>${formatMath(row.assumptions)}</p>
                </div>
                <div class="detail-box">
                  <h4>${escapeHtml(I18N.t("expPlan"))}</h4>
                  <div class="plan-box"><ul>${planItems}</ul></div>
                </div>
              </div>
            </td>
          </tr>
        `;
      }
    }

    if (visibleRows.length === 0 && hiddenLadderCount > 0) {
      rowsHtml = `
        <tr>
          <td colspan="5" style="padding: 16px; color: var(--ink-muted); font-size: 12.5px;">
            ${escapeHtml(I18N.t("hiddenLadderHint")(hiddenLadderCount))}
          </td>
        </tr>
      `;
    }

    const cutoff = DATA.meta.literatureCutoffDate;
    return `
      <div class="subtable-card">
        <div class="subtable-head">
          <div>
            <div class="subtable-title">${escapeHtml(subtable.title)}</div>
            <div class="subtable-note">${escapeHtml(subtable.note)}</div>
          </div>
          ${ladderBtnHtml}
        </div>
        <div class="table-wrap">
          <table class="bench-table">
            <thead>
              <tr>
                <th class="col-target">${escapeHtml(I18N.t("colTarget"))}</th>
                <th class="col-prior">${escapeHtml(I18N.t("colPriorPrefix") + cutoff + I18N.t("colPriorSuffix"))}</th>
                <th class="col-ours">${escapeHtml(I18N.t("colOurs"))}</th>
                <th class="col-delta">${escapeHtml(I18N.t("colDelta"))}</th>
                <th class="col-verify">${escapeHtml(I18N.t("colVerify"))}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderContent() {
    const DATA = I18N.getData();
    const main = document.getElementById("contentRoot");
    const targetSections =
      state.activeTab === "all"
        ? DATA.sections.filter((s) => !s.isAppendix)
        : DATA.sections.filter((s) => s.id === state.activeTab);

    let html = "";
    let shownCount = 0;

    for (const sec of targetSections) {
      const subHtmlList = sec.subtables.map((st) => renderSubtable(st)).filter(Boolean);
      if (subHtmlList.length === 0) continue;
      shownCount += subHtmlList.length;

      html += `
        <section class="section-block" id="sec-${sec.id}">
          <div class="section-head">
            <div>
              <h2 class="section-title">${escapeHtml(sec.title)}</h2>
              <p class="section-desc">${escapeHtml(sec.description)}</p>
            </div>
          </div>
          ${subHtmlList.join("")}
        </section>
      `;
    }

    if (shownCount === 0) {
      html = `<div class="empty-state">${escapeHtml(I18N.t("emptyFilter"))}</div>`;
    }

    main.innerHTML = html;

    main.querySelectorAll("tr.data-row").forEach((tr) => {
      tr.addEventListener("click", (e) => {
        if (e.target.closest("a.detail-link-btn")) return;
        const key = tr.getAttribute("data-row-key");
        state.expandedRows[key] = !state.expandedRows[key];
        renderContent();
      });
    });

    main.querySelectorAll("[data-subtable-ladder]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sid = btn.getAttribute("data-subtable-ladder");
        state.subtableLadderOpen[sid] = !state.subtableLadderOpen[sid];
        renderContent();
      });
    });
  }

  function renderAll() {
    applyStaticChrome();
    renderTabs();
    renderContent();
  }

  function bindControls() {
    document.querySelectorAll("[data-aes-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aesSize = btn.getAttribute("data-aes-size");
        document.querySelectorAll("[data-aes-size]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-aes-size") === state.aesSize);
        });
        renderContent();
      });
    });

    const liveCb = document.getElementById("liveOnlyToggle");
    if (liveCb) {
      liveCb.addEventListener("change", () => {
        state.liveOnly = liveCb.checked;
        renderContent();
      });
    }

    const ladderCb = document.getElementById("showLadderToggle");
    if (ladderCb) {
      ladderCb.addEventListener("change", () => {
        state.showLadderGlobal = ladderCb.checked;
        renderContent();
      });
    }

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderContent();
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        I18N.setLang(btn.getAttribute("data-lang"));
        renderAll();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindControls();
    renderAll();
  });
})();
