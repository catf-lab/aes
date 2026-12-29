(function () {
  "use strict";

  const I18N = window.CATF_I18N;
  if (!I18N) return;

  /* Default to English on first visit when no ?lang= or saved preference exists */
  (function ensureDefaultEnglish() {
    try {
      const q = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
      const saved = (localStorage.getItem("catf_aes_lang") || "").toLowerCase();
      if (q !== "zh" && q !== "en" && saved !== "zh" && saved !== "en" && I18N.getLang() !== "en") {
        const origHref = window.location.href;
        I18N.setLang("en");
        try {
          if (window.location.href !== origHref) {
            window.history.replaceState({}, "", origHref);
          }
        } catch (_) {}
      }
    } catch (_) {
      if (I18N.getLang() !== "en") I18N.setLang("en");
    }
  })();

  const V2_STRINGS = {
    zh: {
      docTitleIndex: "CATF · AES 密码分析结果与文献对照",
      docTitleDetailSuffix: "分析详情",
      brandSubIndex: "对称密码分析基准",
      brandSubDetail: "对称密码分析基准 · AES 详情页",
      pageTitle: "AES 密码分析结果与文献对照",
      heroHighlightHtml: () =>
        `据我们所知，我们给出了标准 AES-256-DM <strong>首个经过验证的全轮经典实算自由起始碰撞</strong>（针对特定哈希模式，标准 AES 加密安全性不受影响）。 <a class="yy-highlight-link" href="${I18N.withLangHref("detail.html?id=C1")}">查看 C1 实例 →</a>`,
      heroLead:
        "面向标准 AES（FIPS-197）与 NIST SP 800-38D AES-GCM 的系统化基准：所有经典时间复杂度均按完整 AES 加密次数计（不按活跃 S-box 比例折算）。",
      heroSpecs: [
        "标准 FIPS-197",
        "完整 AES 加密计量",
        "文献截止：2026-12-27"
      ],
      scopeFoldLead:
        "本页分为 5 个版块，默认每个目标仅展示最高轮数前沿；点击任意行可展开查看技术方法，点击右侧按钮进入详情页。",
      scopeFoldToggle: "展开复杂度与模型口径 ▾",
      scopeFoldToggleOpen: "收起复杂度与模型口径 ▴",
      scopeNoteHtml:
        "本页按密码分析问题分为 5 个版块，默认每个目标仅展示<strong>最高轮数前沿</strong>；同目标在更低轮数的实算验证或复杂度改进可通过各子表右上角<strong>展开低轮结果</strong>查看。点击每行右侧<strong>分析详情</strong>进入独立页面，可查看逐轮 4×4 状态演化图、复杂度分解与已收录的实算验证实例；更多配套材料将于后续逐步添加。",
      scope1Html:
        "<strong>文献截止日期：</strong>表中“此前最佳”反映截至 <code>2026-12-27</code> 公开文献（IACR ePrint、会议期刊及公开代码库）中的已知最佳结果；该日期之后发表的新进展未纳入本表，欢迎同行补充与指正。",
      scope2Html:
        "<strong>复杂度、存储与量子口径：</strong>经典时间复杂度统一按<strong>完整 AES 加密次数</strong>计——任何局部轮函数、查表探测或部分 S-box 计算均按 <code>1.0</code> 次完整 AES 加密计，不按活跃 S-box 比例折算。经典存储未带物理单位的 <code>M = 2^x</code> 均表示 128-bit 状态/分组数（物理字节统一标 <code>KiB / MiB / GiB</code>，表项显式标「项」）。量子无 qRAM（<code>0-qRAM</code>）统一按含 <code>2×</code> 可逆反计算上界列示，QRAQM 统一带 <code>O~()</code> 并以 QRAQM 寄存器数为存储单位。",
      scope3Html:
        "<strong>标准模型与末轮口径：</strong>未特别注明的条目均适用于标准 AES（FIPS-197，末轮无 MixColumns、真实轮常量、无弱密钥假设）或标准 NIST SP 800-38D AES-GCM（采用 128-bit 零填充修复）。AES-192 / AES-256 哈希模式默认指 Davies–Meyer (DM)。",
      legendTitle: "颜色标注：",
      legendLiveHtml: "<strong>绿色</strong> — 实算验证",
      legendTheoryHtml: "<strong>蓝色</strong> — 理论分析",
      legendCinnabarHtml: "<strong>红色</strong> — 轮数推进",
      legendNeutralHtml: "<strong>灰色</strong> — 追平此前结果",
      liveOnly: "仅看实算验证",
      showLadder: "展开低轮结果",
      allSectionsTab: "全部 (1–5)",
      colTarget: "目标与轮数",
      colPriorPrefix: "此前最佳（截至 ",
      colPriorSuffix: "）",
      colOurs: "本文结果",
      colDelta: "改进对比",
      colVerify: "分析详情",
      btnTrail: "分析详情 →",
      btnDetail: "分析详情 →",
      btnExpandLadder: (n) => `展开低轮结果 (+${n})`,
      btnCollapseLadder: "收起低轮结果",
      hiddenLadderHint: (n) =>
        `当前筛选条件下无置顶最高轮前沿；可点击右上角按钮展开本类的 ${n} 项低轮结果。`,
      expMethod: "核心技术方法",
      expAssumptions: "模型边界与前提假设",
      moreMaterialsNote: "更多配套材料将于后续逐步添加。",
      ackCap: "Acknowledgment · 致谢",
      ackTextHtml:
        '本项研究采用的 AI 驱动自动搜索框架基于 <strong>Tianwen 框架</strong>（Liu et al., <a class="yy-col-link" href="https://eprint.iacr.org/2026/2965" target="_blank" rel="noopener noreferrer">ePrint 2026/2965</a> · <a class="yy-col-link" href="https://dayancryptolab.github.io/WishfulCryptanalysis/" target="_blank" rel="noopener noreferrer">官网 ↗</a> · <a class="yy-col-link" href="https://github.com/DayanCryptoLab/WishfulCryptanalysis" target="_blank" rel="noopener noreferrer">GitHub ↗</a>）构建。',
      bambooFullPush: "全轮",
      bambooPush: (d) => `+${d} 轮`,
      bambooFull: "全轮",
      footerLeftIndex:
        "CATF · AES 密码分析基准 · 更多配套材料将于后续逐步添加。",
      footerRightIndex: "",
      footerLeftDetail:
        "CATF · AES 分析详情与逐轮 4×4 状态演化图",
      trailHeading: "逐轮 4×4 状态演化图",
      trailKindExact: "核验结构图",
      trailKindSchematic: "结构示意图",
      accountingHeading: "复杂度分解",
      accountingSub:
        "所有阶段均按完整 AES 加密次数计（不按活跃 S-box 比例折算）。",
      accountingTableTitle: "复杂度分解（按完整 AES 加密次数计）",
      methodSectionHeading: "技术方法与模型边界",
      instHeading: "实算验证实例",
      instBadgeAes: "FIPS-197 核验",
      instBadgeAesOpenSsl: "FIPS-197 + OpenSSL 核验",
      instBadgeGcm: "FIPS-197 + SP 800-38D 核验",
      instFormulaLabel: "验证公式",
      instBtnCopyJson: "复制 JSON",
      instBtnCopyAll: "复制全部 JSON",
      instBtnCopied: "已复制",
      gcmFootnoteHtml:
        "<strong>注：</strong>本表仅收录 <strong>FROB（<i>N</i><sub>1</sub> = <i>N</i><sub>2</sub>）</strong>口径下的密钥承诺结果（对应显式 nonce <i>N</i> &#x2016; <i>C</i> &#x2016; <i>T</i>，通用界 2<sup>64</sup>）。此前非显式 nonce（<i>N</i><sub>1</sub> &ne; <i>N</i><sub>2</sub>）口径下的条目已下架，因该口径下 128-bit 零填充存在与轮数无关的 ~2<sup>33</sup> 通用逆向攻击。",
      quantumGcmFootnoteHtml:
        "<strong>注：</strong>本表中 AES-GCM 条目仅收录 <strong>FROB（<i>N</i><sub>1</sub> = <i>N</i><sub>2</sub>）</strong>口径；此前非显式 nonce（<i>N</i><sub>1</sub> &ne; <i>N</i><sub>2</sub>）口径下的条目已下架（详见第 2 版块表注）。",
      filterCount: (shown, hidden) =>
        hidden > 0
          ? `当前显示 ${shown} 条（另有 ${hidden} 条低轮结果折叠）`
          : `当前显示 ${shown} 条`
    },
    en: {
      docTitleIndex: "CATF · Cryptanalysis of Reduced- and Full-Round AES",
      docTitleDetailSuffix: "Analysis Details",
      brandSubIndex: "Symmetric Cryptanalysis Benchmark",
      brandSubDetail: "Symmetric Cryptanalysis Benchmark · AES Details",
      pageTitle: "Cryptanalysis of Reduced- and Full-Round AES",
      heroHighlightHtml: () =>
        `To our knowledge, we provide the <strong>first verified concrete full-round classical free-start collision for AES-256-DM</strong> (a specific hash-mode result; standard AES encryption remains unbroken). <a class="yy-highlight-link" href="${I18N.withLangHref("detail.html?id=C1")}">Inspect C1 witness →</a>`,
      heroLead:
        "Benchmark for Standard AES (FIPS-197) and NIST SP 800-38D AES-GCM: all classical time complexities are counted in full AES encryptions without active S-box discounting.",
      heroSpecs: [
        "Standard FIPS-197",
        "Full AES Encryptions",
        "Cutoff: 2026-12-27"
      ],
      scopeFoldLead:
        "Organized into 5 sections showing highest-round frontiers by default; click any row for inline technique and scope, or open its details page.",
      scopeFoldToggle: "Complexity & model conventions ▾",
      scopeFoldToggleOpen: "Hide complexity & model conventions ▴",
      scopeNoteHtml:
        "Results are organized into 5 sections, showing only the <strong>highest-round frontier</strong> per target by default; lower-round concrete instances and complexity improvements are available via <strong>Show Lower-Round Results</strong> in each subtable. Click <strong>Details</strong> on any row to view its 4×4 state diagram, complexity breakdown, and included concrete collision or GCM instances; additional supporting materials will be added gradually.",
      scope1Html:
        "<strong>Literature Cutoff:</strong> \"Best Known\" reflects publicly available literature (IACR ePrint, peer-reviewed venues, and public repositories) identified as of <code>2026-12-27</code>. Subsequent publications are not included; additions and corrections from the community are welcome.",
      scope2Html:
        "<strong>Complexity, Memory &amp; Quantum Conventions:</strong> Classical time is measured in <strong>full AES encryptions</strong>—any partial round evaluation, table probe, or partial S-box computation counts as <code>1.0</code> full AES call, without partial-round or active S-box discounting. Unqualified classical memory <code>M = 2^x</code> denotes 128-bit states/blocks (physical bytes use IEC binary units <code>KiB / MiB / GiB</code>; table items are labeled <code>entries</code>). Quantum qRAM-free (<code>0-qRAM</code>) entries report the strict reversible upper bound including <code>2×</code> uncomputation, while QRAQM entries use <code>O~()</code> and measure storage in QRAQM registers.",
      scope3Html:
        "<strong>Standard Models &amp; Final-Round Convention:</strong> Unless explicitly noted, all entries apply to Standard AES (FIPS-197, without final-round MixColumns, with true round constants, and without weak-key assumptions) or standard NIST SP 800-38D AES-GCM with the 128-bit zero-padding fix. Hash modes on AES-192 / AES-256 denote Davies–Meyer (DM).",
      legendTitle: "Color Legend:",
      legendLiveHtml: "<strong>Green</strong> — Concrete Instance",
      legendTheoryHtml: "<strong>Blue</strong> — Theoretical",
      legendCinnabarHtml: "<strong>Red</strong> — Round Improvement",
      legendNeutralHtml: "<strong>Gray</strong> — Matches Prior",
      liveOnly: "Concrete Instances Only",
      showLadder: "Show Lower-Round Results",
      allSectionsTab: "All (1–5)",
      colTarget: "Target & Rounds",
      colPriorPrefix: "Best Known (as of ",
      colPriorSuffix: ")",
      colOurs: "This Work",
      colDelta: "Improvement",
      colVerify: "Analysis",
      btnTrail: "Details →",
      btnDetail: "Details →",
      btnExpandLadder: (n) => `Show Lower-Round (+${n})`,
      btnCollapseLadder: "Hide Lower-Round",
      hiddenLadderHint: (n) =>
        `No top-frontier rows match the active filter; click the button above to show ${n} lower-round results.`,
      expMethod: "Core Technique",
      expAssumptions: "Model Scope & Assumptions",
      moreMaterialsNote: "Additional supporting materials will be added gradually.",
      ackCap: "Acknowledgment",
      ackTextHtml:
        'Our AI-driven automated search framework is built upon <strong>Tianwen\'s framework</strong> (Liu et al., <a class="yy-col-link" href="https://eprint.iacr.org/2026/2965" target="_blank" rel="noopener noreferrer">ePrint 2026/2965</a> · <a class="yy-col-link" href="https://dayancryptolab.github.io/WishfulCryptanalysis/" target="_blank" rel="noopener noreferrer">Website ↗</a> · <a class="yy-col-link" href="https://github.com/DayanCryptoLab/WishfulCryptanalysis" target="_blank" rel="noopener noreferrer">GitHub ↗</a>).',
      bambooFullPush: "Full-round",
      bambooPush: (d) => `+${d}r`,
      bambooFull: "Full-round",
      footerLeftIndex:
        "CATF · AES Cryptanalysis Benchmark · Additional supporting materials will be added gradually.",
      footerRightIndex: "",
      footerLeftDetail:
        "CATF · AES Analysis Details & 4×4 State Diagram",
      trailHeading: "Round-by-Round 4×4 State Diagram",
      trailKindExact: "Verified Attack Structure",
      trailKindSchematic: "Family Schematic",
      accountingHeading: "Complexity Breakdown",
      accountingSub:
        "All stages are measured in full AES encryptions without active S-box discounting.",
      accountingTableTitle: "Complexity Breakdown (Full AES Encryptions)",
      methodSectionHeading: "Technique & Model Scope",
      instHeading: "Concrete Instance(s)",
      instBadgeAes: "FIPS-197 Verified",
      instBadgeAesOpenSsl: "FIPS-197 + OpenSSL Verified",
      instBadgeGcm: "FIPS-197 + SP 800-38D Verified",
      instFormulaLabel: "Verification",
      instBtnCopyJson: "Copy JSON",
      instBtnCopyAll: "Copy All JSON",
      instBtnCopied: "Copied",
      gcmFootnoteHtml:
        "<strong>Note:</strong> This table strictly tracks <strong>FROB (<i>N</i><sub>1</sub> = <i>N</i><sub>2</sub>)</strong> key-commitment (explicit-nonce <i>N</i> &#x2016; <i>C</i> &#x2016; <i>T</i>, 2<sup>64</sup> generic bound). Earlier reduced-round entries under the relaxed nonce-external <i>N</i><sub>1</sub> &ne; <i>N</i><sub>2</sub> setting were retired, as plain 128-bit zero-prefix padding admits a round-independent ~2<sup>33</sup> <i>E</i><sub><i>K</i></sub><sup>&minus;1</sup> inversion attack when <i>N</i><sub>1</sub> &ne; <i>N</i><sub>2</sub>.",
      quantumGcmFootnoteHtml:
        "<strong>Note:</strong> AES-GCM entries strictly follow the <strong>FROB (<i>N</i><sub>1</sub> = <i>N</i><sub>2</sub>)</strong> model; earlier relaxed <i>N</i><sub>1</sub> &ne; <i>N</i><sub>2</sub> entries were retired (see Section 2 note).",
      filterCount: (shown, hidden) =>
        hidden > 0
          ? `Showing ${shown} (${hidden} lower-round hidden)`
          : `Showing ${shown}`
    }
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatFormulaHtml(str) {
    return escapeHtml(str)
      .replace(/0\^128/g, "0<sup>128</sup>")
      .replace(/Trunc128/g, "Trunc<sub>128</sub>")
      .replace(/H_MMO/g, "H<sub>MMO</sub>")
      .replace(/H_MP/g, "H<sub>MP</sub>");
  }

  const origT = I18N.t;
  I18N.t = function (key) {
    const lang = I18N.getLang();
    if (key === "scopeFoldToggle") {
      const sf = document.getElementById("scopeFold");
      if (sf && sf.open && V2_STRINGS[lang] && V2_STRINGS[lang].scopeFoldToggleOpen) {
        return V2_STRINGS[lang].scopeFoldToggleOpen;
      }
    }
    if (V2_STRINGS[lang] && V2_STRINGS[lang][key] !== undefined) {
      return V2_STRINGS[lang][key];
    }
    return origT(key);
  };

  /* Release build uses standard index.html <-> detail.html paths directly */

  /* Replace poetic/hype bamboo text labels with crisp academic labels */
  const origRenderBamboo = I18N.renderBambooHtml;
  I18N.renderBambooHtml = function (row) {
    const html = origRenderBamboo(row);
    if (!html) return "";
    const info = I18N.parseRoundInfo(row);
    if (!info || info.openEnded) return html;
    return html
      .replace(/<span class="bamboo-poetic">[^<]*<\/span>/, () => {
        const txt =
          info.ours === info.total
            ? I18N.t("bambooFullPush")
            : I18N.t("bambooPush")(info.push);
        return `<span class="bamboo-poetic">${escapeHtml(txt)}</span>`;
      })
      .replace(
        /<span class="bamboo-full">[^<]*<\/span>/,
        () => `<span class="bamboo-full">${escapeHtml(I18N.t("bambooFull"))}</span>`
      );
  };

  /* Single-block woodblock Acknowledgment colophon */
  I18N.renderColophonHtml = function () {
    return `
      <section class="yy-colophon ack-only" aria-label="Acknowledgment">
        <span class="cb tl"></span><span class="cb tr"></span><span class="cb bl"></span><span class="cb br"></span>
        <div class="yy-col-cap">${escapeHtml(I18N.t("ackCap"))}</div>
        <p class="yy-col-txt">${I18N.t("ackTextHtml")}</p>
      </section>
    `;
  };

  I18N.bindColophonEvents = function () {};

  /* =========================================================================
     Helper: Replace 3rd .detail-box (.plan-box) with clean 2-col + single note
     ========================================================================= */
  function stripPlanBoxes(container) {
    if (!container) return;
    const noteText = I18N.t("moreMaterialsNote");
    container.querySelectorAll(".detail-panel").forEach((panel) => {
      panel.querySelectorAll(".detail-box").forEach((box) => {
        if (box.querySelector(".plan-box")) {
          box.remove();
        }
      });
      const existingNote = panel.nextElementSibling;
      if (existingNote && existingNote.classList.contains("v2-more-materials-note")) {
        existingNote.textContent = noteText;
      } else {
        const p = document.createElement("p");
        p.className = "v2-more-materials-note";
        p.textContent = noteText;
        panel.insertAdjacentElement("afterend", p);
      }
    });
  }

  /* =========================================================================
     Helper: Sanitize TikZ export so Unicode/special chars compile in LaTeX
     ========================================================================= */
  function sanitizeLatexLabel(txt) {
    const supMap = {
      "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
      "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-"
    };
    const subMap = {
      "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
      "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9"
    };
    let out = txt
      .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (_, m) => "$^{" + Array.from(m).map((c) => supMap[c] || c).join("") + "}$")
      .replace(/([₀₁₂₃₄₅₆₇₈₉]+)/g, (_, m) => "$_{" + Array.from(m).map((c) => subMap[c] || c).join("") + "}$")
      .replace(/→/g, "$\\to$")
      .replace(/←/g, "$\\leftarrow$")
      .replace(/↔/g, "$\\leftrightarrow$")
      .replace(/⊕/g, "$\\oplus$")
      .replace(/Δ/g, "$\\Delta$")
      .replace(/τ/g, "$\\tau$")
      .replace(/λ/g, "$\\lambda$")
      .replace(/α/g, "$\\alpha$")
      .replace(/β/g, "$\\beta$")
      .replace(/γ/g, "$\\gamma$")
      .replace(/δ/g, "$\\delta$")
      .replace(/≠/g, "$\\neq$")
      .replace(/≤/g, "$\\le$")
      .replace(/≥/g, "$\\ge$")
      .replace(/×/g, "$\\times$")
      .replace(/·/g, "$\\cdot$")
      .replace(/≈/g, "$\\approx$")
      .replace(/−/g, "-")
      .replace(/–/g, "--")
      .replace(/—/g, "---")
      .replace(/([_%&#])/g, "\\$1");
    return out;
  }

  function sanitizeTikzSource(src) {
    const hasCjk = /[\u4e00-\u9fff]/.test(src);
    const lines = src.split("\n").map((line) => {
      if (line.trim().startsWith("%")) return line;
      // Only sanitize text inside \textbf{...}, \tiny ...}, and top-level block title \node ... {TITLE};
      return line
        .replace(/(\\textbf\{)([^}]*)(\})/g, (_, a, b, c) => a + sanitizeLatexLabel(b) + c)
        .replace(/(\{\\tiny\s+)([^}]*)(\})/g, (_, a, b, c) => a + sanitizeLatexLabel(b) + c)
        .replace(/(at\s*\([^)]+\)\s*\{)([^}]*)(\};)/g, (m, a, b, c) => {
          if (b.includes("\\textbf")) return m;
          return a + sanitizeLatexLabel(b) + c;
        });
    });
    if (hasCjk) {
      lines.splice(
        2,
        0,
        "% Note: contains CJK labels (compile with XeLaTeX/LuaLaTeX, or switch page to EN for pure pdflatex ASCII)."
      );
    }
    return lines.join("\n");
  }

  /* =========================================================================
     Helper: Resolve active detail code (matches code or key)
     ========================================================================= */
  function resolveActiveCode() {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("id") || "C1").trim().toUpperCase();
    const DATA = I18N.getData();
    if (!DATA || !Array.isArray(DATA.sections)) return raw;
    for (const sec of DATA.sections) {
      for (const st of sec.subtables || []) {
        for (const r of st.rows || []) {
          if (r.code.toUpperCase() === raw || r.key.toUpperCase() === raw) {
            return r.code.toUpperCase();
          }
        }
      }
    }
    return raw;
  }

  function copyTextToClipboard(text, btn, defaultLabel) {
    const done = () => {
      btn.textContent = I18N.t("instBtnCopied");
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (_) {}
      ta.remove();
    }
  }

  /* =========================================================================
     Detail Page Enhancer: Concrete Instance Card + Strip Plan Box + TikZ Fix
     ========================================================================= */
  function buildConcreteInstanceSection(inst) {
    const lang = I18N.getLang();
    const isEn = lang === "en";
    const isGcm = inst.code.startsWith("G");
    const badgeText = isGcm
      ? I18N.t("instBadgeGcm")
      : inst.code === "C1"
      ? I18N.t("instBadgeAesOpenSsl")
      : I18N.t("instBadgeAes");
    const noteText = isEn ? inst.noteEn : inst.noteZh;
    const wits = inst.witnesses || [];

    const sec = document.createElement("section");
    sec.className = "detail-card v2-instance-card";
    sec.id = "concreteInstanceCard";

    const tabsHtml =
      wits.length > 1
        ? `<div class="v2-wit-tabs" role="tablist" aria-label="Witness selector">${wits
            .map(
              (w, i) =>
                `<button type="button" class="v2-wit-tab${i === 0 ? " active" : ""}" data-wit-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">${escapeHtml(
                  isEn ? w.labelEn : w.labelZh
                )}</button>`
            )
            .join("")}</div>`
        : "";

    const copyAllHtml =
      wits.length > 1
        ? `<button type="button" class="ladder-inline-btn" id="btnCopyAllInst">${escapeHtml(
            I18N.t("instBtnCopyAll")
          )}</button>`
        : "";

    sec.innerHTML = `
      <div class="detail-card-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h2>${escapeHtml(I18N.t("instHeading"))}</h2>
            <span class="badge live">${escapeHtml(badgeText)}</span>
          </div>
          <p>${escapeHtml(noteText)}</p>
        </div>
        <div class="trail-tools">
          <button type="button" class="ladder-inline-btn" id="btnCopyOneInst">${escapeHtml(
            I18N.t("instBtnCopyJson")
          )}</button>
          ${copyAllHtml}
        </div>
      </div>
      <div class="v2-formula-bar">
        <span class="v2-formula-tag">${escapeHtml(I18N.t("instFormulaLabel"))}</span>
        <code class="v2-formula-code">${formatFormulaHtml(inst.formula)}</code>
      </div>
      ${tabsHtml}
      <div class="v2-hex-table-wrap">
        <table class="v2-hex-table">
          <tbody id="v2WitTbody"></tbody>
        </table>
      </div>
    `;

    let activeIdx = 0;
    const tbody = sec.querySelector("#v2WitTbody");

    const renderWitness = (idx) => {
      activeIdx = idx;
      const w = wits[idx];
      if (!w || !tbody) return;
      tbody.innerHTML = (w.fields || [])
        .map((f) => {
          const lbl = isEn ? f.labelEn : f.labelZh;
          const isEmpty = f.hex === "(empty)";
          return `
            <tr class="${f.accent ? "v2-hex-accent" : ""}">
              <th scope="row">${formatFormulaHtml(lbl)}</th>
              <td class="v2-hex-val">${
                isEmpty
                  ? `<span class="v2-hex-empty">${isEn ? "(empty)" : "（空）"}</span>`
                  : `<code>${escapeHtml(f.hex)}</code>`
              }</td>
            </tr>
          `;
        })
        .join("");
      sec.querySelectorAll(".v2-wit-tab").forEach((btn, i) => {
        const act = i === idx;
        btn.classList.toggle("active", act);
        btn.setAttribute("aria-selected", act ? "true" : "false");
      });
    };

    renderWitness(0);

    sec.querySelectorAll(".v2-wit-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-wit-idx") || "0");
        renderWitness(i);
      });
    });

    const btnOne = sec.querySelector("#btnCopyOneInst");
    if (btnOne) {
      btnOne.addEventListener("click", () => {
        const w = wits[activeIdx];
        if (!w) return;
        copyTextToClipboard(
          JSON.stringify(w.raw, null, 2),
          btnOne,
          I18N.t("instBtnCopyJson")
        );
      });
    }

    const btnAll = sec.querySelector("#btnCopyAllInst");
    if (btnAll) {
      btnAll.addEventListener("click", () => {
        const payload = {
          code: inst.code,
          primitive: inst.primitive,
          rounds: inst.rounds,
          formula: inst.formula,
          witnesses: wits.map((w) => w.raw)
        };
        copyTextToClipboard(
          JSON.stringify(payload, null, 2),
          btnAll,
          I18N.t("instBtnCopyAll")
        );
      });
    }

    return sec;
  }

  let detailObs = null;
  function enhanceDetailRoot() {
    const root = document.getElementById("detailRoot");
    if (!root) return;
    if (detailObs) detailObs.disconnect();
    try {
      // 1. Remove Hero .detail-meta-strip artifact chip bar
      root.querySelectorAll(".detail-meta-strip").forEach((el) => el.remove());

      // 2. Replace bottom .plan-box with crisp 2-col + concise Option B note
      stripPlanBoxes(root);

      // 3. Inject Concrete Instance card right after .detail-hero for the 16 verified entries
      const existingCard = root.querySelector("#concreteInstanceCard");
      if (existingCard) existingCard.remove();
      const hero = root.querySelector(".detail-hero");
      const code = resolveActiveCode();
      const instMap = window.CATF_INSTANCES_V2 || {};
      if (hero && instMap[code]) {
        const instSec = buildConcreteInstanceSection(instMap[code]);
        hero.insertAdjacentElement("afterend", instSec);
      }

      // 4. Hook TikZ export button for LaTeX-clean output
      const btnTikz = root.querySelector("#btnShowTikz");
      const expPre = root.querySelector("#exportPre");
      if (btnTikz && expPre && !btnTikz.dataset.v2TikzHooked) {
        btnTikz.dataset.v2TikzHooked = "1";
        btnTikz.addEventListener("click", () => {
          expPre.textContent = sanitizeTikzSource(expPre.textContent || "");
        });
      }
    } finally {
      if (detailObs) detailObs.observe(root, { childList: true });
    }
  }

  function injectTableFootnotes(contentRoot) {
    if (!contentRoot) return;
    const attach = (card, html) => {
      if (!card || !html) return;
      let el = card.querySelector(".v2-table-footnote");
      if (!el) {
        el = document.createElement("div");
        el.className = "v2-table-footnote";
        card.appendChild(el);
      }
      el.innerHTML = html;
    };
    const gcmCard = contentRoot.querySelector("#sec-gcm .subtable-card");
    if (gcmCard) attach(gcmCard, I18N.t("gcmFootnoteHtml"));

    contentRoot.querySelectorAll("#sec-quantum .subtable-card").forEach((card) => {
      const title = card.querySelector(".subtable-title")?.textContent || "";
      if (title.trim().startsWith("5.1")) {
        attach(card, I18N.t("quantumGcmFootnoteHtml"));
      }
    });
  }

  /* =========================================================================
     Index Page Enhancer: Strip Plan Box + Table Footnotes + Live Filter Counter
     ========================================================================= */
  let indexObs = null;
  function enhanceIndexContent() {
    const contentRoot = document.getElementById("contentRoot");
    if (!contentRoot) return;
    if (indexObs) indexObs.disconnect();
    try {
      const hl = document.getElementById("heroHighlight");
      const hlFn = I18N.t("heroHighlightHtml");
      if (hl && typeof hlFn === "function") {
        hl.innerHTML = hlFn();
      }
      stripPlanBoxes(contentRoot);
      injectTableFootnotes(contentRoot);

      const counterEl = document.getElementById("v2FilterCount");
      if (counterEl) {
        const shown = contentRoot.querySelectorAll("tr.data-row").length;
        let hidden = 0;
        contentRoot.querySelectorAll("button.ladder-inline-btn").forEach((btn) => {
          const m = (btn.textContent || "").match(/\(\+(\d+)\)/);
          if (m) hidden += parseInt(m[1], 10);
        });
        counterEl.textContent = I18N.t("filterCount")(shown, hidden);
      }
    } finally {
      if (indexObs) indexObs.observe(contentRoot, { childList: true });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const sf = document.getElementById("scopeFold");
    const toggleEl = document.getElementById("scopeFoldToggle");
    if (sf && toggleEl) {
      const syncToggleLabel = () => {
        toggleEl.textContent = I18N.t("scopeFoldToggle");
      };
      sf.addEventListener("toggle", syncToggleLabel);
      syncToggleLabel();
    }

    const detailRoot = document.getElementById("detailRoot");
    if (detailRoot) {
      detailObs = new MutationObserver(() => enhanceDetailRoot());
      detailObs.observe(detailRoot, { childList: true });
      enhanceDetailRoot();
    }

    const contentRoot = document.getElementById("contentRoot");
    if (contentRoot) {
      indexObs = new MutationObserver(() => enhanceIndexContent());
      indexObs.observe(contentRoot, { childList: true });
      enhanceIndexContent();
    }
  });
})();
