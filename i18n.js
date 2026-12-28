(function () {
  "use strict";

  const STORAGE_KEY = "catf_aes_lang";

  const SITE_CREDITS = { contributors: [] };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "en" || q === "zh") {
        try { localStorage.setItem(STORAGE_KEY, q); } catch (_) {}
        return q;
      }
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}
    return "zh";
  }

  const STRINGS = {
    zh: {
      docTitleIndex: "CATF · AES 对称密码分析结果基准",
      docTitleDetailPrefix: "CATF",
      docTitleDetailSuffix: "详情与路线",
      brandSubIndex: "对称密码分析结果基准",
      brandSubDetail: "对称密码分析结果基准 · AES 详情页",
      cutoffPill: "文献截止：2026-12-27",
      heroEyebrow: "CATF  ·  AES-128 / AES-192 / AES-256",
      pageTitle: "AES 家族分析结果与已知文献对照",
      heroLead:
        "面向标准 FIPS-197 AES 与 NIST SP 800-38D AES-GCM 的系统化密码分析基准。所有经典时间复杂度严格按整单位 1.0 次完整 AES 调用计费，每条结果均附逐轮 4×4 矢量路线与核算分解。",
      heroSpecs: [
        "标准 FIPS-197",
        "整单位 1.0 AES 记账",
        "Davies-Meyer (DM)",
        "文献截止：2026-12-27"
      ],
      metaBadge: "CATF · 双语版 v1.0",
      scopeFoldLead:
        "本页划分为 5 个互斥主版块，默认每个目标仅展示最高轮数前沿；点击任意行可原地查看技术方法，点击右侧按钮进入独立 4×4 矢量路线页。",
      scopeFoldToggle: "展开完整记账与模型口径 ▾",
      scopeNoteHtml:
        "本页按密码分析问题划分为 5 个互斥主版块，默认每个目标仅展示<strong>最高轮数前沿</strong>；若同目标在更低轮数仍有实算或复杂度改进，可通过各子表右上角<strong>展开低轮改进 / 实算</strong>查看。点击每行右侧<strong>详情与路线</strong>进入独立页面，<strong>已有完整实证条目将提供「完整路线 + 实证实例 + 验证 Code」，纯理论条目将提供「完整路线 + 验证与核算 Code」</strong>。所有先前工作按统一学术引用格式平等列示。",
      scope1Html:
        "<strong>文献截止日期声明：</strong>表中“先前已知最佳”仅代表本团队截至 <code>2026-12-27</code> 检索公开文献（IACR ePrint、密码学会议期刊及公开代码库）所知的最佳结果；该日期之后发表的新进展未纳入本表，欢迎同行补充与指正。",
      scope2Html:
        "<strong>整单位复杂度、内存与量子记账：</strong>经典时间统一采用严格整单位记账——任何局部轮函数、查表探测或部分 S-Box 计算均按 <code>1.0</code> 次完整 AES 调用计费，不按活跃 S-Box 比例折算。经典内存未带物理单位的 <code>M = 2^x</code> 一律指 128-bit 状态/分组（物理字节显式标 <code>KiB / MiB / GiB / B</code>，表项显式标「项」）。量子 0-qRAM 统一按含 <code>2×</code> 可逆反计算上界列示，QRAQM 统一带 <code>O~()</code> 并以 QRAQM 寄存器数为存储单位。",
      scope3Html:
        "<strong>标准模型与末轮口径：</strong>未特别注明的条目均为未修改标准 FIPS-197 AES（末轮无 MixColumns、真实轮常量、无弱密钥）或标准 NIST SP 800-38D AES-GCM（128-bit 零填充修复）。AES-192 / AES-256 哈希模式默认严格指 Davies-Meyer (DM)。",
      legendTitle: "矿物墨色标注：",
      legendLiveHtml: "<strong>石青</strong> — 已有完整实证实例",
      legendTheoryHtml: "<strong>花青</strong> — 理论分析结果",
      legendOchreHtml: "<strong>残金</strong> — 低轮改进 / 阶梯行",
      legendCinnabarHtml: "<strong>朱砂</strong> — 轮数推进破竹",
      legendNeutralHtml: "<strong>淡墨</strong> — 追平当前已有结果",
      keySizeLabel: "密钥长度",
      allAes: "ALL",
      liveOnly: "仅看已有实证实例",
      showLadder: "展开低轮改进 / 实算",
      searchPlaceholder: "检索编号、轮数、文献或方法…",
      allSectionsTab: "全部主版块 (1–5)",
      colTarget: "目标与破竹轮数",
      colPriorPrefix: "先前已知最佳（截至 ",
      colPriorSuffix: "）",
      colOurs: "我们的结果",
      colDelta: "对比与进展",
      colVerify: "详情与路线",
      btnTrail: "详情与路线 →",
      btnDetail: "查看详情 →",
      btnExpandLadder: (n) => `展开低轮改进 / 实算 (+${n})`,
      btnCollapseLadder: "收起低轮改进 / 实算",
      hiddenLadderHint: (n) =>
        `当前筛选条件下无置顶最高轮前沿；可点击右上角按钮展开本类的 ${n} 项低轮改进或实算记录。`,
      emptyFilter: "当前筛选或检索条件下没有匹配条目。",
      expMethod: "核心技术方法",
      expAssumptions: "模型边界与前提假设",
      expPlan: "详情页公开材料规划",
      contribCap: "Contributors · 研究工作",
      contribFootnoteHtml:
        "按姓氏字母序排列。<sup>†</sup> AI 自动搜索框架 · <sup>*</sup> 指导教师",
      ackCap: "Acknowledgment · 题跋",
      ackTextHtml:
        "本项研究与基准平台受到 <strong>Tianwen 框架</strong>（<code>Liu et al., ePrint 2026/2965</code>）的启发。",
      bambooFullPush: "破竹全轮",
      bambooPush: (d) => `+${d} 轮破竹`,
      bambooFull: "全轮",
      footerLeftIndex:
        "CATF · AES 中英双语静态基准页（全表 61 条均已接入 4×4 矢量路线与复杂度核算，实证实例与更多配套材料将于后续逐步添加）。",
      footerRightIndex: "行号前缀（C / G / K / P / Q）便于逐项评审与核验。",
      backToTable: "← 返回总表",
      backToTableLong: "← 返回 AES 基准总表",
      footerLeftDetail:
        "CATF · AES 独立详情与 4×4 矢量路线页（鼠标悬停任意字节方格可查看字节坐标与角色说明）。",
      footerRightDetail: "返回 AES 基准总表",
      notFoundPrefix: "未找到编号为 ",
      notFoundSuffix: " 的结果条目。",
      plannedArtifacts: "计划公开材料：",
      chipTrailReady: "完整路线（4×4 矢量图 · 已接入）",
      chipTrailPending: "完整路线（4×4 矢量图 · 待接入）",
      chipInstancePending: "实证实例（后续逐步补充）",
      chipCodeLive: "复现与验证 Code（后续逐步补充）",
      chipCodeTheory: "验证与核算 Code（后续逐步补充）",
      trailHeading: "逐轮 4×4 矢量路线图",
      trailKindExact: "核验结构路线",
      trailKindSchematic: "结构示意路线",
      toggleKeys: "显示轮密钥 RK",
      btnTikz: "导出 TikZ 源码",
      exportHeading: "导出内容",
      tikzTitleSuffix: " LaTeX TikZ 源码骨架",
      btnCopy: "复制",
      btnCopied: "已复制",
      btnClose: "关闭",
      notesSummary: (steps, blocks) =>
        `展开逐轮状态说明表（共 ${steps} 个状态节点${blocks > 1 ? `，${blocks} 个消息分组` : ""}）`,
      thState: "状态",
      thStage: "阶段",
      thActive: "活跃/着墨",
      thNote: "本轮结构说明",
      accountingHeading: "复杂度核算分解",
      accountingSub:
        "所有阶段按严格整单位记账核算，完整更多配套材料将于后续逐步添加。",
      accountingTableTitle: "复杂度核算分解（严格整单位记账）",
      thAccStage: "阶段 / 约束项",
      thAccCost: "时间 / 概率",
      thAccMem: "存储",
      thAccNote: "说明",
      methodSectionHeading: "技术方法、模型边界与公开检验计划",
      planBoxHeading: "公开检验材料计划",
      cellTip: (label, idx, r, c, role) => `${label}[${idx}] (行 ${r}, 列 ${c}) · ${role}`,
      noTrailMsg: "本条目路线数据待接入。"
    },
    en: {
      docTitleIndex: "CATF · AES Cryptanalysis Benchmark",
      docTitleDetailPrefix: "CATF",
      docTitleDetailSuffix: "Details & Trail",
      brandSubIndex: "Symmetric Cryptanalysis Benchmark",
      brandSubDetail: "Symmetric Cryptanalysis Benchmark · AES Detail View",
      cutoffPill: "Cutoff: 2026-12-27",
      heroEyebrow: "CATF  ·  AES-128 / AES-192 / AES-256",
      pageTitle: "AES Family Cryptanalysis & Literature Comparison",
      heroLead:
        "A structured cryptanalysis benchmark for unmodified FIPS-197 AES and NIST SP 800-38D AES-GCM. All classical time complexities follow strict whole-unit 1.0 AES call accounting, paired with round-by-round 4×4 vector trails.",
      heroSpecs: [
        "Standard FIPS-197",
        "Whole-Unit 1.0 AES",
        "Davies-Meyer (DM)",
        "Cutoff: 2026-12-27"
      ],
      metaBadge: "CATF · Bilingual v1.0",
      scopeFoldLead:
        "Partitioned into 5 mutually exclusive sections showing highest-round frontiers by default; click any row for inline technique & scope, or open its 4×4 vector trail page.",
      scopeFoldToggle: "Accounting & model conventions ▾",
      scopeNoteHtml:
        "This page partitions AES cryptanalysis results into 5 mutually exclusive sections, displaying only the <strong>highest-round frontier</strong> per target by default; lower-round practical instances or complexity improvements are available via <strong>Show Lower-Round / Practical</strong> in each subtable. Click <strong>Details &amp; Trail</strong> on any row to open its dedicated page: <strong>verified-instance entries will provide Full Trail + Concrete Instance + Verification Code, and theoretical entries will provide Full Trail + Verification &amp; Accounting Code</strong>. All prior works are cited uniformly in standard academic format.",
      scope1Html:
        "<strong>Literature Cutoff Notice:</strong> \"Best Known Prior\" reflects publicly available literature (IACR ePrint, peer-reviewed venues, and public repositories) identified by our team as of <code>2026-12-27</code>. Subsequent publications are not included; additions and corrections from the community are welcome.",
      scope2Html:
        "<strong>Whole-Unit Time, Memory &amp; Quantum Accounting:</strong> Classical time strictly follows whole-unit AES accounting—any partial round function, table probe, or partial S-box evaluation counts as <code>1.0</code> full AES call, with no fractional S-box ratio discounting. Unqualified classical memory <code>M = 2^x</code> denotes 128-bit states/blocks (physical bytes are explicitly labeled <code>KiB / MiB / GiB / B</code>; table items are labeled <code>entries</code>). Quantum 0-qRAM entries report the strict reversible upper bound including <code>2×</code> uncomputation, while QRAQM entries consistently use <code>O~()</code> and measure storage in QRAQM registers.",
      scope3Html:
        "<strong>Standard Models &amp; Last-Round Convention:</strong> Unless explicitly noted, all entries apply to unmodified FIPS-197 AES (no MixColumns in the final round, true round constants, zero weak keys) or standard NIST SP 800-38D AES-GCM (128-bit zero-padding fix). Hash modes on AES-192 / AES-256 strictly denote Davies-Meyer (DM).",
      legendTitle: "Mineral Ink Legend:",
      legendLiveHtml: "<strong>Malachite</strong> — Verified Instance",
      legendTheoryHtml: "<strong>Indigo</strong> — Theoretical Analysis",
      legendOchreHtml: "<strong>Ochre</strong> — Lower-Round / Ladder",
      legendCinnabarHtml: "<strong>Cinnabar</strong> — Round Frontier Push",
      legendNeutralHtml: "<strong>Ash Ink</strong> — Matches Prior",
      keySizeLabel: "Key Size",
      allAes: "ALL",
      liveOnly: "Verified Instances Only",
      showLadder: "Show Lower-Round / Practical",
      searchPlaceholder: "Search ID, rounds, citation, or method…",
      allSectionsTab: "All Sections (1–5)",
      colTarget: "Target & Bamboo Rounds",
      colPriorPrefix: "Best Known Prior (as of ",
      colPriorSuffix: ")",
      colOurs: "Our Result",
      colDelta: "Comparison & Progress",
      colVerify: "Details & Trail",
      btnTrail: "Details & Trail →",
      btnDetail: "View Details →",
      btnExpandLadder: (n) => `Show Lower-Round / Practical (+${n})`,
      btnCollapseLadder: "Hide Lower-Round / Practical",
      hiddenLadderHint: (n) =>
        `No top-frontier rows match the active filter; click the button above to expand ${n} lower-round improvement or practical entries.`,
      emptyFilter: "No entries match the current filter or search query.",
      expMethod: "Core Technique",
      expAssumptions: "Model Scope & Assumptions",
      expPlan: "Planned Public Artifacts",
      contribCap: "Contributors",
      contribFootnoteHtml:
        "Authors in alphabetical order. <sup>†</sup> AI-Driven Search Framework · <sup>*</sup> Advisor",
      ackCap: "Acknowledgment",
      ackTextHtml:
        "This research and benchmark platform is inspired by the <strong>Tianwen framework</strong> (<code>Liu et al., ePrint 2026/2965</code>).",
      bambooFullPush: "FULL BREAK",
      bambooPush: (d) => `+${d}r`,
      bambooFull: "FULL",
      footerLeftIndex:
        "CATF · Bilingual AES Benchmark (all 61 entries include 4×4 vector trails and complexity accounting; concrete instances and additional supporting materials will be added gradually).",
      footerRightIndex: "Row prefixes (C / G / K / P / Q) index entries for review and verification.",
      backToTable: "← Back to Table",
      backToTableLong: "← Back to AES Benchmark Table",
      footerLeftDetail:
        "CATF · AES Detail & 4×4 Vector Trail View (hover over any byte cell to inspect byte coordinates and role).",
      footerRightDetail: "Back to AES Benchmark Table",
      notFoundPrefix: "Entry ",
      notFoundSuffix: " was not found.",
      plannedArtifacts: "Planned Public Artifacts:",
      chipTrailReady: "Full Trail (4×4 Vector SVG · Included)",
      chipTrailPending: "Full Trail (4×4 Vector SVG · Pending)",
      chipInstancePending: "Concrete Instance (Added Gradually)",
      chipCodeLive: "Reproduction & Verification Code (Added Gradually)",
      chipCodeTheory: "Verification & Accounting Code (Added Gradually)",
      trailHeading: "Round-by-Round 4×4 Vector Trail",
      trailKindExact: "Verified Structural Trail",
      trailKindSchematic: "Family Schematic Trail",
      toggleKeys: "Show Round Keys (RK)",
      btnTikz: "Export TikZ Source",
      exportHeading: "Exported Source",
      tikzTitleSuffix: " LaTeX TikZ Skeleton",
      btnCopy: "Copy",
      btnCopied: "Copied",
      btnClose: "Close",
      notesSummary: (steps, blocks) =>
        `Expand Round-by-Round State Notes (${steps} state nodes${blocks > 1 ? `, ${blocks} message blocks` : ""})`,
      thState: "State",
      thStage: "Phase",
      thActive: "Active / Colored",
      thNote: "Round Structure Note",
      accountingHeading: "Complexity Accounting Breakdown",
      accountingSub:
        "All stages follow strict whole-unit AES call accounting; additional supporting materials will be added gradually.",
      accountingTableTitle: "Complexity Accounting (Strict Whole-Unit AES Calls)",
      thAccStage: "Stage / Constraint",
      thAccCost: "Time / Probability",
      thAccMem: "Memory",
      thAccNote: "Notes",
      methodSectionHeading: "Technique, Model Scope & Public Verification Plan",
      planBoxHeading: "Planned Public Artifacts",
      cellTip: (label, idx, r, c, role) => `${label}[${idx}] (Row ${r}, Col ${c}) · ${role}`,
      noTrailMsg: "Trail data pending."
    }
  };

  let currentLang = detectInitialLang();

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "zh") return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }

  function t(key) {
    return STRINGS[currentLang] && STRINGS[currentLang][key] !== undefined
      ? STRINGS[currentLang][key]
      : STRINGS.zh[key];
  }

  /* Hand-carved Cinnabar Chop Seal (朱砂方印) */
  function sealSvg(size, ch, inverted) {
    const col = "#B82E25";
    if (inverted) {
      return (
        `<svg class="cinnabar-seal-svg" width="${size}" height="${size}" viewBox="0 0 28 28" aria-hidden="true">` +
        `<rect x="2" y="2" width="24" height="24" rx="2" fill="${col}" opacity="0.94"/>` +
        `<rect x="3.8" y="3.8" width="20.4" height="20.4" rx="1" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="0.7" stroke-dasharray="11 1.5 7 1.5"/>` +
        `<text x="14" y="19" text-anchor="middle" font-size="13.5" font-family="Songti SC, STSong, Georgia, serif" font-weight="700" fill="#FAF9F6">${escapeHtml(ch)}</text>` +
        `</svg>`
      );
    }
    return (
      `<svg class="cinnabar-seal-svg" width="${size}" height="${size}" viewBox="0 0 28 28" aria-hidden="true">` +
      `<rect x="2.2" y="2.2" width="23.6" height="23.6" rx="1.8" fill="none" stroke="${col}" stroke-width="1.8" stroke-dasharray="16 1.2 14 0.8 18 1"/>` +
      `<text x="14" y="19" text-anchor="middle" font-size="13.5" font-family="Songti SC, STSong, Georgia, serif" font-weight="700" fill="${col}">${escapeHtml(ch)}</text>` +
      `</svg>`
    );
  }

  /* Extract exact round progress (ours, total, prior) for any of the 61 rows */
  function parseRoundInfo(row) {
    if (!row || !row.target) return null;
    // Mixed multi-round entry K14 (5r for AES-128, 7r for AES-192/256): skip single bar for honesty
    if (row.code === "K14") return null;

    let ours = null;
    let total = null;
    let openEnded = false;
    let customLabel = null;

    // Strictly match valid AES round fractions (denominator must be 10, 12, or 14)
    // so key-size lists like "AES-128 / 192 / 256" (K12) are never misparsed as rounds.
    const frac = String(row.target).match(/(?:^|[^\d])(\d{1,2})\s*\/\s*(10|12|14)(?:\s*(?:轮|rounds?|\b))/i);
    if (frac) {
      ours = parseInt(frac[1], 10);
      total = parseInt(frac[2], 10);
    } else {
      const single = String(row.target).match(/(\d{1,2})\s*(?:轮|rounds?|-round)/i);
      if (!single) return null;
      ours = parseInt(single[1], 10);
      if (row.aesSize === "AES-256") total = 14;
      else if (row.aesSize === "AES-192") total = 12;
      else if (row.aesSize === "AES-128") total = 10;
      else {
        // Multi-key-size entries (K12 / K17 / K18: AES-128/192/256) have 10/12/14 total rounds:
        // draw only the exact reached bamboo nodes + open-ended continuation dots (no misleading "/10" ghosts)
        total = ours;
        openEnded = true;
        customLabel = `${ours}r · 128/192/256`;
      }
    }

    if (!ours || !total || total > 14 || ours > total) return null;

    let prior = ours;
    const dm = String(row.deltaMain || "");
    const arrow = dm.match(/(\d+)\s*→\s*(\d+)\s*(?:轮|rounds?)/i);
    if (arrow) {
      const p = parseInt(arrow[1], 10);
      const o = parseInt(arrow[2], 10);
      if (o === ours && p >= 0 && p < ours) {
        prior = p;
      }
    } else {
      const plus = dm.match(/\+(\d+)\s*(?:轮|rounds?)/i);
      if (plus) {
        const delta = parseInt(plus[1], 10);
        if (delta > 0 && delta < ours) {
          prior = ours - delta;
        }
      }
    }

    return {
      ours,
      total,
      prior,
      push: Math.max(0, ours - prior),
      openEnded,
      label: customLabel || `${ours}/${total}r`
    };
  }

  /* Bamboo Culm Round Progress SVG (竹节 · 势如破竹) */
  function renderBambooHtml(row) {
    const info = parseRoundInfo(row);
    if (!info) return "";

    const tone = row.deltaTone || (row.isLive ? "live" : "theory");
    const mainCol =
      tone === "live" ? "#137462" : tone === "theory" ? "#215398" : "#596069";
    const pushCol = "#B82E25";
    const goldCol = "#C88A2E";
    const ghostCol = "rgba(20, 23, 27, 0.24)";
    const ghostFill = "rgba(20, 23, 27, 0.03)";

    const N = info.total;
    const segW = N >= 14 ? 7.0 : N >= 12 ? 7.8 : 8.6;
    const gap = N >= 14 ? 1.6 : N >= 12 ? 1.8 : 2.0;
    const tailW = info.openEnded ? 18 : 0;
    const w = Math.round((N * (segW + gap) + 4 + tailW) * 10) / 10;
    const h = 16;

    let svg = `<svg class="bamboo-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-label="${escapeHtml(info.label)}">`;
    for (let i = 1; i <= N; i++) {
      const x = +(1 + (i - 1) * (segW + gap)).toFixed(2);
      const isNewPush = info.push > 0 && i > info.prior && i <= info.ours;
      const isReached = i <= info.ours;
      const fill = isNewPush ? pushCol : isReached ? mainCol : ghostFill;
      const op =
        isReached && !isNewPush && info.push > 0 && i <= info.prior
          ? 0.48
          : isReached
          ? 0.90
          : 1;
      const stroke = isNewPush ? pushCol : isReached ? mainCol : ghostCol;
      const midX = +(x + segW / 2).toFixed(2);
      const endX = +(x + segW).toFixed(2);
      const d = `M${x},4.6 Q${midX},5.4 ${endX},4.6 L${endX},11.4 Q${midX},10.6 ${x},11.4 Z`;
      svg += `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="0.88"/>`;
      if (i < N) {
        const nx = +(endX + gap / 2).toFixed(2);
        svg += `<line x1="${nx}" y1="3.5" x2="${nx}" y2="12.5" stroke="${isReached ? stroke : ghostCol}" stroke-width="1.05" stroke-linecap="round"/>`;
      }
      if (isNewPush) {
        svg += `<line x1="${+(x + 1.4).toFixed(2)}" y1="13.2" x2="${+(endX - 1.1).toFixed(2)}" y2="2.4" stroke="${goldCol}" stroke-width="1.2" stroke-linecap="round"/>`;
      }
    }
    if (info.openEnded) {
      const tx = +(1 + N * (segW + gap) + 2).toFixed(2);
      svg += `<circle cx="${tx}" cy="8" r="1.15" fill="${ghostCol}"/>`;
      svg += `<circle cx="${+(tx + 4.8).toFixed(2)}" cy="8" r="1.15" fill="${ghostCol}"/>`;
      svg += `<circle cx="${+(tx + 9.6).toFixed(2)}" cy="8" r="1.15" fill="${ghostCol}"/>`;
    }
    svg += `</svg>`;

    let tagHtml = "";
    if (!info.openEnded) {
      if (info.push > 0) {
        const txt =
          info.ours === info.total ? t("bambooFullPush") : t("bambooPush")(info.push);
        tagHtml = `<span class="bamboo-poetic">${escapeHtml(txt)}</span>`;
      } else if (info.ours === info.total) {
        tagHtml = `<span class="bamboo-full">${escapeHtml(t("bambooFull"))}</span>`;
      }
    }

    const titleTip = info.openEnded
      ? `${info.ours} rounds across AES-128 (10r) / AES-192 (12r) / AES-256 (14r)`
      : info.push > 0
      ? `${info.ours}/${info.total} rounds (prior: ${info.prior}/${info.total}, +${info.push})`
      : `${info.ours}/${info.total} rounds`;

    return (
      `<div class="bamboo-wrap" title="${escapeHtml(titleTip)}">` +
      svg +
      `<span class="bamboo-num">${escapeHtml(info.label)}</span>` +
      tagHtml +
      `</div>`
    );
  }

  /* Bottom Woodblock Colophon Box: Alphabetical Contributors + Emails | Tianwen Ack | Hidden Designer Seal */
  function renderColophonHtml() {
    const isEn = currentLang === "en";
    const itemsHtml = SITE_CREDITS.contributors
      .map((person) => {
        const name = isEn ? person.en : person.zh;
        const sup =
          person.mark === "dagger"
            ? `<sup class="contrib-sup">†</sup>`
            : person.mark === "star"
            ? `<sup class="contrib-sup">*</sup>`
            : "";
        const emailHtml = person.email
          ? `<a class="contrib-email" href="mailto:${escapeHtml(person.email)}">${escapeHtml(person.email)}</a>`
          : "";
        return (
          `<div class="contrib-item">` +
          `<div class="contrib-name">${escapeHtml(name)}${sup}</div>` +
          emailHtml +
          `</div>`
        );
      })
      .join("");

    const groupName = isEn ? SITE_CREDITS.groupEn : SITE_CREDITS.groupZh;
    const designerCap = isEn ? SITE_CREDITS.designerCapEn : SITE_CREDITS.designerCapZh;
    const designerTxt = isEn ? SITE_CREDITS.designerEn : SITE_CREDITS.designerZh;

    return `
      <section class="yy-colophon" aria-label="Contributors and Acknowledgment">
        <span class="cb tl"></span><span class="cb tr"></span><span class="cb bl"></span><span class="cb br"></span>
        <div class="yy-col-grid">
          <div>
            <div class="yy-col-cap">${escapeHtml(t("contribCap"))} · ${escapeHtml(groupName)}</div>
            <div class="contrib-grid">${itemsHtml}</div>
            <div class="contrib-footnote">${t("contribFootnoteHtml")}</div>
          </div>
          <div class="yy-col-sep">
            <div class="yy-col-cap">${escapeHtml(t("ackCap"))}</div>
            <p class="yy-col-txt">${t("ackTextHtml")}</p>
          </div>
        </div>
        <div class="seal-easter-wrap" id="sealEaster">
          <div class="seal-slip" role="tooltip">
            <div class="seal-slip-title">${escapeHtml(designerCap)}</div>
            <div class="seal-slip-body">${escapeHtml(designerTxt)}</div>
          </div>
          <button type="button" class="seal-trigger" id="btnColophonSeal" aria-label="${escapeHtml(designerCap)}">
            ${sealSvg(30, "印", false)}
          </button>
        </div>
      </section>
    `;
  }

  function bindColophonEvents(container) {
    if (!container) return;
    const wrap = container.querySelector("#sealEaster");
    const btn = container.querySelector("#btnColophonSeal");
    if (wrap && btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        wrap.classList.toggle("open");
      });
      if (!window.__catfSealOutsideBound) {
        window.__catfSealOutsideBound = true;
        document.addEventListener("click", (e) => {
          const openWrap = document.querySelector("#sealEaster.open");
          if (openWrap && !openWrap.contains(e.target)) {
            openWrap.classList.remove("open");
          }
        });
      }
    }
  }

  window.CATF_I18N = {
    getLang: () => currentLang,
    setLang,
    t,
    getData: () =>
      currentLang === "en" && window.CATF_AES_DATA_EN
        ? window.CATF_AES_DATA_EN
        : window.CATF_AES_DATA,
    getTrails: () =>
      currentLang === "en" && window.CATF_AES_TRAILS_EN
        ? window.CATF_AES_TRAILS_EN
        : window.CATF_AES_TRAILS || {},
    withLangHref: (baseHref) => {
      const sep = baseHref.includes("?") ? "&" : "?";
      return `${baseHref}${sep}lang=${currentLang}`;
    },
    sealSvg,
    parseRoundInfo,
    renderBambooHtml,
    renderColophonHtml,
    bindColophonEvents
  };

  document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
})();
