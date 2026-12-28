window.CATF_AES_DATA = {
  "meta": {
    "brand": "CATF",
    "version": "0.7",
    "literatureCutoffDate": "2026-12-27",
    "primitive": "AES",
    "title": "CATF · AES 对称密码分析结果基准（Demo v0.7）"
  },
  "sections": [
    {
      "id": "collision",
      "navLabel": "1. 哈希碰撞",
      "title": "1. AES 哈希模式碰撞",
      "description": "覆盖自由起始（FS）、标准固定 IV（单块 / 双块）、半自由起始（SFS）、选择前缀（CPC）与牧群攻击（Herding）。",
      "isAppendix": false,
      "subtables": [
        {
          "id": "coll-fs",
          "title": "1.1 自由起始碰撞（Free-Start Collision, FS）",
          "note": "允许自由选取初始链接值与消息输入，输出标准 128-bit 完整碰撞。",
          "rows": [
            {
              "code": "C1",
              "key": "AES256_14R_FS_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 14/14 轮（全轮）",
              "setting": "Davies–Meyer (DM) 自由起始碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., ToSC 2026 (ePrint 2026/2959)",
              "priorMetrics": "14/14 轮理论：T = 2^60，M = 2^24",
              "priorNote": "",
              "oursMetrics": "理论 T = 2^54，M = 2^32；已获全轮实算碰撞实例",
              "oursNote": "约 2^53.74 次匹配命中完整碰撞（A40 + 2×A100）",
              "deltaMain": "全轮时间加快 2^6×；首个 14 轮实算实例（+1 轮）",
              "deltaSub": "完整 14 轮标准 AES（FIPS-197）碰撞",
              "isLive": true,
              "isLadder": false,
              "method": "基于 Rebound 攻击框架，利用入站阶段 10 处桥接变量的线性关系划分并压缩解空间，同时在第 7、9、11、13 轮构造四处零状态差分（含第 13 轮末 ΔX13 = 0），将全轮自由起始碰撞搜索复杂度降至可实算区间。",
              "assumptions": "标准 AES-256（FIPS-197）全 14 轮（末轮无 MixColumns）；Davies–Meyer 压缩函数 H(h, m) = AES256_Enc(m, h) ⊕ h。因第 13 轮末状态差分为零，该碰撞实例对末轮含 MixColumns 的变体同样成立。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高实例：Liu et al., ePrint 2026/2965 (Tianwen)（13/14 轮，8 GPU，18.26 min，约 2^48）"
            },
            {
              "code": "C9",
              "key": "AES256_12R_MP_FS_TRUNC128",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 轮（全密钥截断变体）",
              "setting": "MP 变体（允许全 256-bit 自由密钥输入）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "放宽密钥模型",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "12/14 轮全密钥 256-bit MMO 自由起始实例（4 GPU，645.9 s）",
              "priorNote": "非严格 128-bit 链接值扩展（全 256-bit 自由密钥输入变体）",
              "oursMetrics": "T = 2^30.0，M = 2^16（16 核约 7.6 min）",
              "oursNote": "同类 AES-192：9 轮实算实例 2^30 / 10 轮理论 2^48.03",
              "deltaMain": "纯 CPU 16 核实算验证（T = 2^30.0，7.6 min，M = 2^16）",
              "deltaSub": "须与标准 DM 及零填充 MP 严格区分",
              "isLive": true,
              "isLadder": true,
              "method": "采用 Rebound 攻击，利用完整 256-bit 密钥自由度在入站阶段求解 5 轮可分离代数约束，并在出站阶段通过四处零状态差分与 5 个 DDT=4 活跃 S 盒构造 128-bit 截断输出碰撞。",
              "assumptions": "模型限定：压缩函数为 H(K, M) = AES-256(K, M) ⊕ M ⊕ Trunc_128(K)，允许完整 256-bit 密钥自由变化（非严格 128-bit 链接值填充函数）；对比项为同放宽 256-bit 自由密钥下的 MMO 变体。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": ""
            },
            {
              "code": "C8",
              "key": "AES256_9R_MP_FS_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 轮（零填充 MP 变体）",
              "setting": "MP 自由起始（密钥扩展 g(h) = h || 0¹²⁸）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "零填充密钥",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "9/14 轮零填充 MP 自由起始实例（32 线程，0.576 s）",
              "priorNote": "",
              "oursMetrics": "T = 2^27.73，M < 4 MiB",
              "oursNote": "约 2.9 s 命中（已获 3 组实算实例）",
              "deltaMain": "同轮独立实算实例（T = 2^27.73，M < 4 MiB）",
              "deltaSub": "内存低于 4 MiB",
              "isLive": true,
              "isLadder": true,
              "method": "在严格高 128-bit 零填充密钥约束下，利用奇数轮密钥差分为零的特性简化 4 轮 Rebound 入站求解，并以低内存树式遍历完成出站过滤。",
              "assumptions": "模型限定：AES-256 不存在无填充标准 MP；本条目显式定义密钥扩展函数 g(h) = h || 0^128。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C2",
              "key": "AES192_11R_FS_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 11/12 轮",
              "setting": "Davies–Meyer (DM) 自由起始碰撞",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "11/12 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^56.0，M ≤ 2^16",
              "oursNote": "",
              "deltaMain": "+1 轮推进（10 → 11 轮）",
              "deltaSub": "M ≤ 2^16",
              "isLive": false,
              "isLadder": false,
              "method": "基于 Rebound 攻击，在入站阶段结合解耦的 Super-Sbox 预计算与分片查表约束求解，在低内存条件下通过出站 9 个 DDT=4 活跃 S 盒与末轮零状态抵消构造 11/12 轮自由起始碰撞。",
              "assumptions": "标准 AES-192（FIPS-197）前 11 轮（末轮无 MixColumns、真实轮常量），Davies–Meyer 压缩模式。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（10/12 轮）：Liu et al., ePrint 2026/2965 (Tianwen)（T = 2^34.48，18 核 6.3 min）；学术论文最高 8/12 轮（2^60）"
            },
            {
              "code": "C3",
              "key": "AES192_10R_FS_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 10/12 轮",
              "setting": "Davies–Meyer (DM) 自由起始碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "10/12 轮实例：T = 2^34.48（18 核 6.3 min）",
              "priorNote": "",
              "oursMetrics": "T = 2^30.0，M < 3 MiB",
              "oursNote": "实机等效 2^31.33；40 核纯 CPU 约 4.3 s/碰撞（已产出 11 组独立实例）",
              "deltaMain": "同轮时间加快 2^4.48×",
              "deltaSub": "内存低于 3 MiB，秒级稳定复现",
              "isLive": true,
              "isLadder": true,
              "method": "基于 Rebound 攻击，利用 Super-Sbox 入站预计算结合分片查表与有序连接调度，在 3 MiB 内存（L2 缓存级）内批量生成 10 轮自由起始碰撞。",
              "assumptions": "标准 AES-192（FIPS-197）前 10 轮，Davies–Meyer 压缩模式。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序学术论文最高 8/12 轮（2^60）"
            },
            {
              "code": "C4",
              "key": "AES128_8R_FS_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 轮",
              "setting": "MMO / MP 自由起始碰撞",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^60.91，M = 2^45.3",
              "oursNote": "",
              "deltaMain": "首个经典 < 2^64（+1 轮，7 → 8 轮）",
              "deltaSub": "",
              "isLive": false,
              "isLadder": false,
              "method": "结合 Chen 等人（ASIACRYPT 2025）的单色初始结构（SCIS）与截断域 van Oorschot–Wiener 并行碰撞搜索（vOW / PCS），将 8 轮内层解映射至低内存碰撞搜索空间。",
              "assumptions": "标准 AES-128（FIPS-197）8 轮，标准 128-bit MMO / MP 模式（密钥与分组同为 128-bit，无需填充），按完整 AES 加密次数计。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（7/10 轮）：Liu et al., ePrint 2026/2965 (Tianwen)（T = 2^43.01，728 核 9,485.5 s）；量子对照：Dong et al., EUROCRYPT 2022"
            },
            {
              "code": "C5",
              "key": "AES128_7R_FS_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮 (FS)",
              "setting": "MMO / MP 自由起始碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/10 轮 DM/MMO FS 实例：T = 2^43.01（728 核，9,485.5 s）",
              "priorNote": "",
              "oursMetrics": "MP FS：T = 2^32.98；MMO FS：T = 2^40.96（M = 64 KiB）",
              "oursNote": "7r MP FS（2 组）与 7r MMO FS（1 组）均已获纯 CPU 完整碰撞实例",
              "deltaMain": "MMO FS 时间加快 2^2.05×，MP 与 MMO 均获实算实例",
              "deltaSub": "同轮 7 轮 SFS 见 1.3 节 C29",
              "isLive": true,
              "isLadder": true,
              "method": "在 Rebound 入站阶段对密钥编排实施线性化并按列对齐中间状态，结合对称性去重消除重复无序对，在 64 KiB 栈空间内完成 7 轮实算碰撞搜索。",
              "assumptions": "标准 AES-128（FIPS-197）7 轮，标准 128-bit MMO / MP 模式。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": ""
            }
          ]
        },
        {
          "id": "coll-fixediv",
          "title": "1.2 标准固定 IV 碰撞（1-Block 与 2-Block）",
          "note": "固定公开标准初始向量（对全零 IV 与公开基准常量 IV 均成立，不依赖特定弱 IV）。",
          "rows": [
            {
              "code": "C11",
              "key": "AES256_12R_FIXEDIV_2BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 轮（2-Block）",
              "setting": "Davies–Meyer (DM) 标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "12/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.34，M = 5.11 MiB",
              "oursNote": "对标准全零 IV 及基准常量 IV 均成立",
              "deltaMain": "+1 轮推进（11 → 12 轮）",
              "deltaSub": "仅需 5.11 MiB 内存",
              "isLive": false,
              "isLadder": false,
              "method": "在双块 Rebound 攻击中利用 AES S 盒仿射对称性缩减入站搜索空间，结合按列解耦的 DDT=4 差分过滤与四处零状态差分，在 5.11 MiB 内存内完成 12 轮双块固定 IV 连接。",
              "assumptions": "标准 AES-256（FIPS-197）12 轮，双块 Davies–Meyer 固定 IV，不依赖特殊 IV。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（11/14 轮）：Liu et al., ePrint 2026/2965 (Tianwen)（双 IV 实例 8.1 / 20.3 min）；Dong et al., EUROCRYPT 2023（理论 T = 2^50.32）"
            },
            {
              "code": "C12",
              "key": "AES256_11R_FIXEDIV_2BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 轮 (2-Block)",
              "setting": "Davies–Meyer (DM) 标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "11/14 轮双 IV 实例（8.1 min / 20.3 min）",
              "priorNote": "",
              "oursMetrics": "T = 2^40.17，每核内存 ≤ 2.53 MiB",
              "oursNote": "纯 CPU 命中：全零 IV 约 95 s，基准常量 IV 约 820 s",
              "deltaMain": "同轮双 IV 实算实例（T = 2^40.17，95 s / 820 s 纯 CPU）",
              "deltaSub": "较 EUROCRYPT 2023 加快约 2^10×，每核内存 ≤ 2.53 MiB",
              "isLive": true,
              "isLadder": true,
              "method": "在双块 Rebound 攻击中利用线性核消元与按列解耦策略简化入站求解，配合低内存叶节点遍历降低每核存储与单对评估开销。",
              "assumptions": "标准 AES-256（FIPS-197）11 轮，双块 Davies–Meyer，标准固定 IV（全零 IV 与基准常量 IV 均已实算验证）。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "同轮论文：Dong et al., EUROCRYPT 2023（理论 T = 2^50.32）"
            },
            {
              "code": "C15",
              "key": "AES256_7R_FIXEDIV_1BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 轮 (1-Block)",
              "setting": "Davies–Meyer (DM) 单块标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/14 轮双 IV 实例（H20：58.1 s / 257.7 s）",
              "priorNote": "",
              "oursMetrics": "T = 2^30.0，M ≈ 2 MiB",
              "oursNote": "已命中 7 组完整单块碰撞",
              "deltaMain": "同轮独立实算实例（T = 2^30.0，M ≈ 2 MiB）",
              "deltaSub": "较 6 轮论文推进 +1 轮",
              "isLive": true,
              "isLadder": false,
              "method": "在 Rebound 入站阶段采用不固定第 1–2 轮 Super-Sbox 的预计算方案，结合分片查表与对称性去重消除重复无序对，在约 2 MiB 内存内完成 7 轮单块固定 IV 碰撞。",
              "assumptions": "标准 AES-256（FIPS-197）7 轮，单块 Davies–Meyer 固定 IV。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "前序论文：Taiyama et al., ASIACRYPT 2024 (ePrint 2024/1508)（6/14 轮实例）"
            },
            {
              "code": "C20",
              "key": "AES256_7R_MP_FIXEDIV_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 轮（零填充 MP 2-Block）",
              "setting": "MP 双块固定 IV（g(h) = h || 0¹²⁸）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "零填充密钥",
                  "type": ""
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "7/14 轮：T = 2^60，M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^61.3，M = 16 MiB",
              "oursNote": "16 MiB vOW 并行碰撞搜索，内存由 2^60 降至 16 MiB",
              "deltaMain": "同轮内存压至 16 MiB（较前序实例 +1 轮）",
              "deltaSub": "适用于标准固定 IV",
              "isLive": false,
              "isLadder": true,
              "method": "在严格零填充密钥扩展下，首块采用 16 MiB 低内存截断域 van Oorschot–Wiener 并行碰撞搜索（vOW / PCS），次块结合 4 轮独立 Super-Sbox Rebound 完成固定 IV 碰撞。",
              "assumptions": "模型限定：显式指定密钥扩展函数 g(h) = h || 0^128。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序实例：Liu et al., ePrint 2026/2965 (Tianwen)（6/14 轮）"
            },
            {
              "code": "C13",
              "key": "AES192_9R_FIXEDIV_2BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 9/12 轮（2-Block）",
              "setting": "Davies–Meyer (DM) 标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "9/12 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.01，M = 6.48 MiB",
              "oursNote": "支持任意标准固定 IV",
              "deltaMain": "+1 轮推进（8 → 9 轮）",
              "deltaSub": "内存仅需 6.48 MiB",
              "isLive": false,
              "isLadder": false,
              "method": "在双块 Rebound 攻击中保留 12 字节未固定入站自由度，结合提前剪枝过滤与静态连接树将双块固定 IV 碰撞内存控制在 6.48 MiB。",
              "assumptions": "标准 AES-192（FIPS-197）9 轮，双块 Davies–Meyer 固定 IV。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（8/12 轮）：Liu et al., ePrint 2026/2965 (Tianwen)（双 IV 实例 140.2 s / 331.8 s）"
            },
            {
              "code": "C18",
              "key": "AES192_8R_FIXEDIV_2BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 轮 (2-Block)",
              "setting": "Davies–Meyer (DM) 双块标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "前序轮数",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "8/12 轮双 IV 实例（18 核，140.2 s / 331.8 s）",
              "priorNote": "",
              "oursMetrics": "T = 2^31.58，M = 2^20（5 组碰撞实例）",
              "oursNote": "9 轮理论前沿已推进 +1 轮（见 C13）",
              "deltaMain": "同轮独立实算实例（T = 2^31.58，5 组碰撞）",
              "deltaSub": "验证 9 轮理论路线方法",
              "isLive": true,
              "isLadder": true,
              "method": "在双块 Rebound 攻击中采用稀疏入站求解与有序查表连接，配合 5 个 DDT=4 出站 S 盒与第 7 轮零状态差分完成 5 组标准 IV 碰撞。",
              "assumptions": "标准 AES-192（FIPS-197）8 轮，双块 Davies–Meyer 固定 IV。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C16",
              "key": "AES192_6R_FIXEDIV_1BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 6/12 轮（1-Block）",
              "setting": "Davies–Meyer (DM) 单块标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "6/12 轮双 IV 实例（T = 2^39.19）",
              "priorNote": "",
              "oursMetrics": "T = 2^45.94，M = 1 MiB",
              "oursNote": "16 核纯 CPU 命中（常量 IV 56.6 min / 2^39.26 对；全零 IV 5.1 h）",
              "deltaMain": "同轮独立实算实例（T = 2^45.94，M = 1 MiB）",
              "deltaSub": "较 Kölbl et al.（2^48.40，43 GB）时间加快 2^2.46×，内存降低约 2^15.4×",
              "isLive": true,
              "isLadder": false,
              "method": "在 Rebound 入站阶段对密钥编排进行分段线性化并采用无大哈希表的规范无重复枚举，将 6 轮单块固定 IV 碰撞内存压至 1 MiB。",
              "assumptions": "标准 AES-192（FIPS-197）6 轮，单块 Davies–Meyer 标准固定 IV。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "同轮论文：Kölbl et al., ePrint 2026/3009（ZERO-IV：T = 2^48.40，43 GB 内存）"
            },
            {
              "code": "C17",
              "key": "AES128_7R_FIXEDIV_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（1-Block）",
              "setting": "MMO / MP 标准固定 IV 碰撞",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准固定 IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2025 (ePrint 2025/792)",
              "priorMetrics": "7/10 轮：T = 2^60，M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^60.74，M = 2^44.0",
              "oursNote": "",
              "deltaMain": "内存降低 2^16×",
              "deltaSub": "内存由 2^60 降至 2^44",
              "isLive": false,
              "isLadder": false,
              "method": "结合 Chen 等人（ASIACRYPT 2025）的单色初始结构（SCIS）与截断域 van Oorschot–Wiener 并行碰撞搜索（vOW / PCS），将 7 轮单块固定 IV 碰撞存储由 2^60 降至 2^44。",
              "assumptions": "标准 AES-128（FIPS-197）7 轮，标准 128-bit MMO / MP 模式，任意固定 IV。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": ""
            }
          ]
        },
        {
          "id": "coll-sfs-cpc",
          "title": "1.3 半自由起始（SFS）、选择前缀（CPC）与牧群攻击（Herding）",
          "note": "SFS 要求两条消息共享同一自由选取的初始链接值；CPC 给定任意双前缀；Herding 通过菱形结构（diamond structure）为目标摘要构造连接树。",
          "rows": [
            {
              "code": "C21",
              "key": "AES256_12R_SFS_1BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 轮（1-Block SFS）",
              "setting": "Davies–Meyer (DM) 单块半自由起始碰撞",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "12/14 轮单块 SFS 实例（6 min 31.9 s）",
              "priorNote": "",
              "oursMetrics": "T = 2^46.00，M = 27.34 GiB（48.3 min）",
              "oursNote": "实机等效 2^45.98；48 核纯 CPU 48.3 min 命中首例（均值 7.14 h）",
              "deltaMain": "同轮独立实算实例",
              "deltaSub": "较 9 轮论文推进 +3 轮；与 Tianwen 同达 12 轮",
              "isLive": true,
              "isLadder": false,
              "method": "采用前 6 轮三零状态出站过滤与后 6 轮平衡分片入站求解的 Rebound 攻击，配合位切片（bitsliced）批量连接，将 12 轮单块 SFS 复杂度压入 2^46 以内。",
              "assumptions": "标准 AES-256（FIPS-197）12 轮（末轮无 MixColumns），单块 Davies–Meyer，共享同一初始链接值。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "前序论文：Taiyama et al., ASIACRYPT 2024 (ePrint 2024/1508)（9/14 轮实例，12 h）"
            },
            {
              "code": "C27",
              "key": "AES256_7R_MP_SFS_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 轮（零填充 MP SFS）",
              "setting": "MP 半自由起始（g(h) = h || 0¹²⁸，M1 ≠ M2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "零填充密钥",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/14 轮零填充 MP SFS 实例（10.4 s）",
              "priorNote": "",
              "oursMetrics": "T = 2^32.0，M = 66 MiB（约 15.7 s/碰撞）",
              "oursNote": "已获 3 组实算实例",
              "deltaMain": "同轮独立实算实例（T = 2^32.0，15.7 s）",
              "deltaSub": "3 组独立碰撞实例",
              "isLive": true,
              "isLadder": true,
              "method": "在严格高 128-bit 零填充与共享密钥（ΔRK = 0）约束下，利用入站线性消元与环绕兼容差分轮廓搜索 7 轮 MP 半自由起始碰撞。",
              "assumptions": "模型限定：显式指定密钥扩展函数 g(h) = h || 0^128。",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C22",
              "key": "AES192_8R_SFS_SAMEKEY_MMO",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 轮（同密钥 MMO/MP SFS）",
              "setting": "同密钥半自由起始（固定 192-bit 密钥 K1 = K2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "同密钥 K1 = K2",
                  "type": ""
                }
              ],
              "priorRef": "8/12 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^38.0，M ≈ 16 GiB",
              "oursNote": "32 核纯 CPU 11–21 min 命中（已产出 2 组实算实例）",
              "deltaMain": "+1 轮推进（7 → 8 轮）",
              "deltaSub": "2 组独立 128-bit 碰撞实例",
              "isLive": true,
              "isLadder": false,
              "method": "利用 AES-192 密钥编排列对齐特性，在 5 轮入站 F_2 线性化基础上实施分片双表中间相遇求解，在共享同一 192-bit 密钥（ΔRK = 0）条件下找到 8 轮双消息碰撞。",
              "assumptions": "模型说明：AES-192 本身无标准 128-bit MMO；因半自由起始要求双消息共享初值（K1 = K2），只要该密钥属于 g(h) 的像集，本碰撞同时适用于 MMO 与 MP 压缩函数。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（7/12 轮）：Liu et al., ePrint 2026/2965 (Tianwen)（7/12 轮实例，52.6 s）"
            },
            {
              "code": "C29",
              "key": "AES128_7R_MMO_MP_SFS_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（MMO / MP SFS）",
              "setting": "单块半自由起始碰撞（1-Block SFS）",
              "isLive": true,
              "isLadder": false,
              "deltaTone": "neutral",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "MMO / MP",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/10 轮 MMO SFS 实例：T = 2^31.97，M = 2^16（9.17 s）",
              "priorSubNote": "",
              "priorNote": "",
              "oursMetrics": "T = 2^31.98，M = 64 KiB",
              "oursNote": "独立产出 MMO 与 MP 7 轮半自由起始碰撞实例",
              "deltaMain": "同轮独立实算实例（复杂度持平）",
              "deltaSub": "T = 2^31.98 vs 2^31.97，内存 64 KiB",
              "method": "基于 5 轮入站差分固定与活跃 S 盒 F_2 仿射子空间线性化，采用 64 KiB 流式双表中间相遇求解完成 7 轮 MMO / MP 半自由起始碰撞。",
              "assumptions": "标准 AES-128（FIPS-197）缩减 7 轮（末轮无 MixColumns），半自由起始（共享自由选定 IV，M1 ≠ M2）。",
              "verifyPlan": []
            },
            {
              "code": "C23",
              "key": "AES128_7R_CPC_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（选择前缀 CPC）",
              "setting": "MMO / MP 选择前缀碰撞（CPC）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "7/10 轮：T = 2^60，M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^61.44，M = 2^45.8",
              "oursNote": "",
              "deltaMain": "内存降低 2^14.2×（2^60 → 2^45.8）",
              "deltaSub": "维持近同等时间复杂度",
              "isLive": false,
              "isLadder": false,
              "method": "将基于单色初始结构（SCIS）的低内存截断域 van Oorschot–Wiener 并行碰撞搜索（vOW / PCS）推广至任意双前缀交替连接，将 7 轮选择前缀碰撞存储由 2^60 降至 2^45.8。",
              "assumptions": "标准 AES-128（FIPS-197）7 轮，标准 128-bit MMO / MP，任意给定双前缀。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": ""
            },
            {
              "code": "C24",
              "key": "AES128_7R_HERDING_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（Herding）",
              "setting": "MMO / MP 牧群攻击（Herding）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "[BSU12] 界：T = 2^83.67，M = 2^81",
              "priorNote": "",
              "oursMetrics": "T = 2^80.93，M = 2^78.81",
              "oursNote": "",
              "deltaMain": "时间加快 2^2.74×，内存降低 2^2.19×",
              "deltaSub": "改进 [BSU12] 菱形结构牧群攻击复杂度界",
              "isLive": false,
              "isLadder": false,
              "method": "在离线阶段采用带区分点的 van Oorschot–Wiener 并行碰撞搜索（vOW / PCS）构造 Kelsey–Kohno 菱形结构（diamond structure），在线阶段利用前馈不变性的 7 轮固定密钥 MITM 完成任意前缀链接。",
              "assumptions": "标准 AES-128（FIPS-197）7 轮，标准 128-bit MMO / MP。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": ""
            }
          ]
        }
      ]
    },
    {
      "id": "gcm",
      "navLabel": "2. AES-GCM",
      "title": "2. AES-GCM 密钥承诺（NIST SP 800-38D · 128-bit 零填充修复）",
      "description": "严格区分允许不同 Nonce 的 CMT-1/3/4 模型（N1 ≠ N2）与要求相同 Nonce 的更强 FROB + CMT 模型（N1 = N2）。",
      "isAppendix": false,
      "subtables": [
        {
          "id": "gcm-cmt",
          "title": "2.1 CMT-1/3/4 模型（允许不同 Nonce：N1 ≠ N2）",
          "note": "寻找不同密钥与不同 Nonce 下的双块密文与认证标签碰撞（不满足同 Nonce 的 FROB 条件）。",
          "rows": [
            {
              "code": "G1",
              "key": "AES128_7R_GCM_CMT",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 7/10 轮",
              "setting": "128-bit 零填充修复 CMT-1/3/4（N1 ≠ N2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "不同 Nonce (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "7/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^50.82，M < 4 KiB",
              "oursNote": "单卡 A100 累计 1,581.65T 对（1.405×2^50）命中双块 GHASH 完整实例",
              "deltaMain": "+4 轮推进（3 → 7 轮）",
              "deltaSub": "较 G2（6 轮）再推 +1 轮，栈内存 < 4 KiB",
              "isLive": true,
              "isLadder": false,
              "method": "在自由 Nonce 条件下前置双零状态差分并合并第 4 轮密钥编排关系，使末轮输出满足确定性零字节约束，配合三阶段 CUDA 栈式深度优先搜索完成双块 GHASH 碰撞。",
              "assumptions": "NIST SP 800-38D 7/10 轮 AES-128-GCM（采用 128-bit 零填充修复，Albertini 等人，USENIX Security 2022），严格限定 CMT-1/3/4 模型（允许 N1 ≠ N2，非 FROB）。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（3/10 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 T = 2^36）"
            },
            {
              "code": "G2",
              "key": "AES128_6R_GCM_CMT_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 6/10 轮",
              "setting": "128-bit 零填充修复 CMT-1/3/4（N1 ≠ N2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "不同 Nonce (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "6/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^37.85，M = 64 MiB/核",
              "oursNote": "48 核纯 CPU 约 587 s 命中完整双块实例",
              "deltaMain": "+3 轮推进（3 → 6 轮）",
              "deltaSub": "已通过标准 OpenSSL 独立复验",
              "isLive": true,
              "isLadder": true,
              "method": "联合线性化 Nonce 与密钥差分，结合第 4 轮密钥编排关系合并与有序查表中间相遇搜索完成 6 轮双块密文与认证标签碰撞。",
              "assumptions": "NIST SP 800-38D 6/10 轮 AES-128-GCM（128-bit 零填充修复），严格限定 CMT-1/3/4 模型（N1 ≠ N2）。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（3/10 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 T = 2^36）"
            }
          ]
        },
        {
          "id": "gcm-frob",
          "title": "2.2 FROB + CMT 强模型（相同 Nonce：N1 = N2）",
          "note": "在严格相同 Nonce（N1 = N2）条件下同时攻破 FROB 与 CMT-1/3/4 密钥承诺安全性。",
          "rows": [
            {
              "code": "G3",
              "key": "AES256_11R_GCM_FROB",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 11/14 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "11/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.00，M = 576 KiB",
              "oursNote": "同结构可导出 0-qRAM 量子 2^38.65",
              "deltaMain": "经典 +5 轮（6 → 11 轮）",
              "deltaSub": "内存仅 576 KiB",
              "isLive": false,
              "isLadder": false,
              "method": "在同 Nonce Rebound 攻击中利用跨两轮 MixColumns 的线性抵消与逆 DDT 预计算表，在 576 KiB 内存内于入站阶段吸收 43 个活跃 S 盒，完成 11 轮同 Nonce 约束求解。",
              "assumptions": "NIST SP 800-38D 11/14 轮 AES-256-GCM（128-bit 零填充修复），严格相同 Nonce（N1 = N2）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（6/14 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 2^21；量子 8/14 轮 2^50.2，需 2^44 qRAM）"
            },
            {
              "code": "G4",
              "key": "AES256_7R_GCM_FROB_LIVE",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 7/14 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "7/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^22.48，M < 1 MiB",
              "oursNote": "16 核纯 CPU 约 0.028 s 命中完整实例",
              "deltaMain": "经典 +1 轮（6 → 7 轮，无需 2^60 qRAM）",
              "deltaSub": "毫秒级纯 CPU 复现",
              "isLive": true,
              "isLadder": true,
              "method": "利用稀疏密钥编排与 Nonce-密钥联合 F_2 线性化，结合首轮密钥关系合并，在线性空间内直接求解 7 轮同 Nonce 约束并提升为三块 GHASH 碰撞。",
              "assumptions": "标准 128-bit 零填充修复 AES-256-GCM，7/14 轮，严格 N1 = N2。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（6/14 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 2^21；7 轮量子 2^36.7 + 2^60 qRAM）"
            },
            {
              "code": "G5",
              "key": "AES192_7R_GCM_FROB_LIVE",
              "aesSize": "AES-192",
              "target": "AES-192-GCM · 7/12 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "7/12 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^30.69，M < 1 MiB",
              "oursNote": "32 核纯 CPU 约 12.6 s 命中完整实例",
              "deltaMain": "经典 +2 轮（5 → 7 轮）",
              "deltaSub": "12.6 s 纯 CPU 命中",
              "isLive": true,
              "isLadder": false,
              "method": "结合稀疏 AES-192 密钥编排、Nonce-密钥联合 F_2 线性化与末轮单字节抵消，在 1 MiB 以内内存完成 7 轮同 Nonce 三块 GHASH 碰撞。",
              "assumptions": "标准 128-bit 零填充修复 AES-192-GCM，7/12 轮，严格 N1 = N2。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（5/12 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 2^21；量子 6/12 轮 2^38.7，需 2^44 qRAM）"
            },
            {
              "code": "G6",
              "key": "AES128_6R_GCM_FROB",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 6/10 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "6/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^59.55（期望 2^59.40），M ≤ 32 MiB",
              "oursNote": "静态预编译连接树（零在线动态规划）；候选对池 2^47.55（E[H]=187.1，Pr ≥ 1 - 3.09×10^-55）",
              "deltaMain": "经典 +3 轮（3 → 6 轮，低于 2^64 界 2^4.45×）",
              "deltaSub": "流式内存 ≤ 32 MiB，63.2% 分位 2^59.18（+2SE 2^59.32）",
              "isLive": false,
              "isLadder": false,
              "method": "利用密钥编排中特定零字差分将首轮活跃字节降至 5 字节、外层过滤压至 40 bit，并采用预编译静态连接树在 ≤ 32 MiB 内存内完成 6 轮同 Nonce 碰撞求解。",
              "assumptions": "标准 AES-128（FIPS-197）6/10 轮（末轮无 MixColumns）与 NIST SP 800-38D 128-bit 零填充修复 AES-GCM，严格同 Nonce FROB（N1 = N2），按完整 AES 加密次数计。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（3/10 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 T = 2^36）"
            },
            {
              "code": "G7",
              "key": "AES128_5R_GCM_FROB_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 5/10 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "5/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^25.00，M < 1 MiB",
              "oursNote": "16 核纯 CPU 约 2.2 s 命中完整实例",
              "deltaMain": "+2 轮推进（3 → 5 轮），时间加快 2^11×",
              "deltaSub": "2.2 s 纯 CPU 完整复现",
              "isLive": true,
              "isLadder": true,
              "method": "采用 Nonce-密钥联合 F_2 线性化与首轮密钥关系合并，在 1 MiB 以内内存无回溯求解 5 轮同 Nonce 三块 GHASH 碰撞。",
              "assumptions": "标准 128-bit 零填充修复 AES-128-GCM，5/10 轮，严格 N1 = N2。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "前序最高（3/10 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（经典 T = 2^36）"
            }
          ]
        }
      ]
    },
    {
      "id": "sk",
      "navLabel": "3. 单密钥分析",
      "title": "3. AES 经典单密钥恢复与区分器",
      "description": "全部条目按完整 AES 加密次数计（不按活跃 S-box 比例折算）。除显式标注「独立轮密钥」或「末轮含 MixColumns」外，均适用于标准 AES（FIPS-197，末轮无 MixColumns、真实轮常量、无弱密钥假设）。",
      "isAppendix": false,
      "subtables": [
        {
          "id": "sk-standard",
          "title": "3.1 标准高数据单密钥恢复",
          "note": "在标准选择明文/选择密文单密钥模型下改进按完整 AES 加密次数计的时间与存储复杂度。",
          "rows": [
            {
              "code": "K1",
              "key": "AES256_10R_SK_DR2",
              "aesSize": "AES-256",
              "target": "AES-256 · 10/14 轮",
              "setting": "单密钥中间相遇恢复（二维中性参数）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Li & Jin, DCC 2016；Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "Li & Jin：D=2^111, T=2^253.0, M=2^211.2；Qin & Dong：T ≈ 2^248.0",
              "priorNote": "前人预处理与存储开销高",
              "oursMetrics": "D = 2^112.0 CC，T = 2^241.25，M = 2^206.04",
              "oursNote": "离线预计算仅需 2^16（64 KiB 查找表），无弱密钥假设",
              "deltaMain": "较 Li & Jin 加快 2^11.75×（较 Qin & Dong 加快 2^6.75×）",
              "deltaSub": "离线预计算存储降至 64 KiB",
              "isLive": false,
              "isLadder": false,
              "method": "基于单密钥中间相遇（MITM）攻击，引入二维中性参数与全密钥空间列固定约束，配合 64 KiB 离线预计算表与紧凑无溢出索引完成 10 轮在线恢复。",
              "assumptions": "标准 AES-256（FIPS-197）10/14 轮（末轮无 MixColumns、真实轮常量、100% 全密钥空间无弱密钥假设）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K2",
              "key": "AES256_9R_SK_DSMITM",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 轮",
              "setting": "单密钥恢复（有序差分 DS-MITM）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez et al., EUROCRYPT 2013 (ePrint 2012/477)",
              "priorMetrics": "D = 2^120 CP，T = 2^209.32，M = 2^203",
              "priorNote": "保持 13 年的 9 轮经典纪录",
              "oursMetrics": "D = 2^127.0 CP，T = 2^202.66，M = 2^191.59",
              "oursNote": "标准末轮无 MC，无弱密钥假设假设",
              "deltaMain": "时间加快 2^6.66×，内存降低 2^11.41×",
              "deltaSub": "标准末轮无 MixColumns，无弱密钥假设",
              "isLive": false,
              "isLadder": true,
              "method": "改进型 Demirci–Selçuk MITM（DS-MITM）攻击，利用三对角结构上的有序差分序列、两阶段在线/离线表翻转以及紧凑无损商过滤器存储，同时降低时间与内存复杂度。",
              "assumptions": "标准 AES-256（FIPS-197）9/14 轮（末轮无 MixColumns、100% 全密钥空间无弱密钥假设）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K3",
              "key": "AES192_9R_SK_DSMITM",
              "aesSize": "AES-192",
              "target": "AES-192 · 9/12 轮",
              "setting": "单密钥恢复（双向密钥编排 DS-MITM）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Li et al., FSE 2014；Lu & Zhou, CT-RSA 2024",
              "priorMetrics": "D = 2^121 CP，T = 2^190.5，M = 2^185（末轮含 MC）",
              "priorNote": "保持 12 年的 9 轮经典纪录",
              "oursMetrics": "D = 2^127.0 CP，T = 2^183.28，M = 2^174.12",
              "oursNote": "在等数据 D = 2^121.0 下达 T = 2^187.63，M = 2^175.12",
              "deltaMain": "时间加快 2^7.22×，内存降低 2^10.88×",
              "deltaSub": "适用于标准末轮无 MixColumns",
              "isLive": false,
              "isLadder": false,
              "method": "改进型 Demirci–Selçuk MITM（DS-MITM）攻击，协同利用中层与外层双向密钥编排关系（离线密钥相关筛与在线 24-bit 加法中间相遇）并配合紧凑无损商过滤器存储。",
              "assumptions": "标准 AES-192（FIPS-197）9/12 轮（同时适用于标准末轮无 MixColumns 及末轮含 MixColumns 变体）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K4",
              "key": "AES128_7R_SK_HIDATA",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（计算最优）",
              "setting": "单密钥恢复（高数据 DS-MITM）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Anthropic Mythos (Jul 2026 公开报告)；Derbez et al., EUROCRYPT 2013",
              "priorMetrics": "Mythos：D=2^105, T=2^97.79, M=2^90；Derbez et al.：T=2^104.0",
              "priorNote": "同数据量 D = 2^105 下按完整 AES 加密次数对照",
              "oursMetrics": "D = 2^105 CP，T = 2^86.55，M = 2^72.27",
              "oursNote": "同步提供低数据权衡点（见 K5）；无弱密钥假设",
              "deltaMain": "时间加快 2^11.24×，内存降低 2^17.73×",
              "deltaSub": "同数据量 D = 2^105 全面改进",
              "isLive": false,
              "isLadder": false,
              "method": "改进型 Demirci–Selçuk MITM（DS-MITM）攻击，通过反斜线规范索引消除对称歧义，并结合自适应状态固定与两阶段内联早停过滤降低在线计算与存储。",
              "assumptions": "标准 AES-128（FIPS-197）7/10 轮（末轮无 MixColumns、无弱密钥假设）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K5",
              "key": "AES128_7R_SK_LOWDATA",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮（低数据权衡）",
              "setting": "单密钥恢复（低数据 DS-MITM）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ASIACRYPT 2026 (ePrint 2026/1549)",
              "priorMetrics": "D = 2^97.00 CP（7 轮低数据基准）",
              "priorNote": "与 K4 构成高低数据双体制",
              "oursMetrics": "D = 2^96.12 CP，T = 2^99.57，M = 2^91.53",
              "oursNote": "7 轮单密钥极低数据构造",
              "deltaMain": "数据减少 2^0.88×（降至 < 2^97 CP）",
              "deltaSub": "突破 2^97 CP 数据壁垒",
              "isLive": false,
              "isLadder": true,
              "method": "与 K4 共享反斜线规范索引与自适应状态固定框架的低数据 DS-MITM 权衡点。",
              "assumptions": "标准 AES-128（FIPS-197）7/10 轮，按保守逐文本完整 AES 加密次数计。",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "sk-lowdata",
          "title": "3.2 实用数据与极低数据单密钥恢复（D ≤ 2⁴⁸ · 24 文本 · 16 明文 · 4 明文 · FAEST）",
          "note": "面向实用数据预算（≤ 2⁴⁸）与极少明密文对（1–24 文本）的单密钥恢复攻击。",
          "rows": [
            {
              "code": "K6",
              "key": "AES256_9R_PRAC_DATA",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 轮（实用数据）",
              "setting": "D = 2⁴⁸ CP 单密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^48 CP，T = 2^244.91，M = 2^241.46（末轮含 MC）",
              "priorNote": "原工作未覆盖标准末轮无 MC",
              "oursMetrics": "D = 2^48 CP，T = 2^237.17，M = 2^233.25",
              "oursNote": "标准 FIPS-197 末轮无 MixColumns",
              "deltaMain": "时间加快 2^7.74×，内存降低 2^8.21×",
              "deltaSub": "修正原公式并升级至标准末轮（无 MC）",
              "isLive": false,
              "isLadder": false,
              "method": "面向标准末轮无 MixColumns 的实用数据 DS-MITM 攻击，对末轮子密钥实施三角分解并结合无载荷紧凑查表表示与三分支离线预计算。",
              "assumptions": "标准 AES-256（FIPS-197）9/14 轮（末轮无 MixColumns）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K8",
              "key": "AES256_8R_PRAC_DATA",
              "aesSize": "AES-256",
              "target": "AES-256 · 8/14 轮（实用数据）",
              "setting": "D = 2⁴⁸ CP 单密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez et al., EUROCRYPT 2013 (ePrint 2012/477)",
              "priorMetrics": "D = 2^107 CP，T = 2^196，M = 2^96",
              "priorNote": "高数据 8 轮纪录对比",
              "oursMetrics": "D = 2^48 CP，T = 2^192.00，M = 2^152.86",
              "oursNote": "实用数据量下时间仍低于前人高数据纪录",
              "deltaMain": "数据减少 2^59×，时间加快 2^4×",
              "deltaSub": "实用数据 8 轮时间前沿",
              "isLive": false,
              "isLadder": true,
              "method": "面向实用数据预算（D = 2^48 CP）的 DS-MITM 攻击，结合可分离离线预计算与密钥编排消元构造。",
              "assumptions": "标准 AES-256（FIPS-197）8/14 轮。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K9",
              "key": "AES256_8R_ULTRALOW",
              "aesSize": "AES-256",
              "target": "AES-256 · 8/14 轮（超低数据）",
              "setting": "D < 2³² CP 矩形子空间密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Demirci & Selçuk, FSE 2008；Derbez & Fouque, FSE 2013 (ePrint 2015/259)",
              "priorMetrics": "既有 8 轮 AES-256 恢复均需 D ≥ 2^32 CP",
              "priorNote": "首次将 8 轮数据门槛压低至 2^32 以下",
              "oursMetrics": "D = 2^20.70 CP，T = 2^248.00，M = 2^176.64",
              "oursNote": "恢复成功率 100%",
              "deltaMain": "数据减少 2^11.30×（降至 D = 2^20.70 CP）",
              "deltaSub": "约 170 万选择明文即可恢复 8 轮密钥",
              "isLive": false,
              "isLadder": false,
              "method": "超低数据 DS-MITM 攻击，利用结构化矩形明文子空间进行差分过滤，并结合密钥空间分区与级联中间相遇恢复全密钥。",
              "assumptions": "标准 AES-256（FIPS-197）8/14 轮。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K10",
              "key": "AES256_7R_24CC",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 轮（仅 24 密文）",
              "setting": "极低数据单密钥恢复（24 选择密文）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Zhao et al., CRYPTO 2025 (ePrint 2026/598)；Derbez & Fouque, ePrint 2015/259",
              "priorMetrics": "Zhao et al.：2 KP, 2^248；Derbez & Fouque：256 CP（末轮含 MC）",
              "priorNote": "极低数据 7 轮对照",
              "oursMetrics": "D = 24 CC，T = 2^193.24，M = 2^160.54",
              "oursNote": "成功率 100%，标准末轮无 MC",
              "deltaMain": "较 Zhao et al. 加快 2^54.76×；较 256 CP 数据减少 2^3.42×",
              "deltaSub": "标准末轮无 MixColumns",
              "isLive": false,
              "isLadder": false,
              "method": "极低数据 DS-MITM 攻击，利用双侧加性分离与 24 字节内部子密钥推导消除二次在线猜测，配合紧凑无溢出索引仅用 24 密文恢复全密钥。",
              "assumptions": "标准 AES-256（FIPS-197）7/14 轮（末轮无 MixColumns）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K7",
              "key": "AES192_8R_PRAC_DATA",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 轮（实用数据）",
              "setting": "D = 2⁴⁸ CP 单密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^40 CP，T = 2^180.81，M = 2^160.81（末轮含 MC）",
              "priorNote": "原工作依赖末轮含 MC",
              "oursMetrics": "D = 2^48 CP，T = 2^172.70，M = 2^152.70",
              "oursNote": "同步覆盖 D = 2^40 与 2^32 数据档",
              "deltaMain": "时间加快 2^8.11×，内存降低 2^8.11×",
              "deltaSub": "首次标准 FIPS-197 末轮无 MixColumns",
              "isLive": false,
              "isLadder": false,
              "method": "面向标准末轮无 MixColumns 的实用数据 DS-MITM 攻击，结合末轮子密钥三角分解、免猜测等价字节消元与基于 Sidon 集合移位的明文集提取。",
              "assumptions": "标准 AES-192（FIPS-197）8/12 轮（末轮无 MixColumns）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K11",
              "key": "AES192_7R_24CP",
              "aesSize": "AES-192",
              "target": "AES-192 · 7/12 轮（仅 24/25 明文）",
              "setting": "极低数据单密钥恢复（24/25 选择明文）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez & Fouque, FSE 2013 (ePrint 2015/259)；Kara, ePrint 2024/483",
              "priorMetrics": "Derbez & Fouque：256 CP（末轮含 MC）；Kara：2^16 CP (2^171)",
              "priorNote": "极低数据 7 轮 AES-192 对照",
              "oursMetrics": "D = 24 / 25 CP，T = 2^162.30 / 2^161.84，M = 2^160.54",
              "oursNote": "成功率 100%，标准末轮无 MC",
              "deltaMain": "较 256 CP 数据减少 2^3.42×，升级至标准末轮",
              "deltaSub": "紧凑无溢出索引，100% 成功率",
              "isLive": false,
              "isLadder": false,
              "method": "极低数据 DS-MITM 攻击，采用双侧加性分离与轻量级二阶段密钥编排级联，配合紧凑无溢出索引仅用 24/25 选择明文恢复全密钥。",
              "assumptions": "标准 AES-192（FIPS-197）7/12 轮（末轮无 MixColumns）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K15",
              "key": "AES128_7R_PRAC_MC_TRUE",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮实用数据（末轮含 MC）",
              "setting": "D = 2³⁶ CP 单密钥恢复（同模型对照）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "末轮含 MixColumns",
                  "type": ""
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^44 CP（末轮含 MixColumns）",
              "priorNote": "同模型直接对照 CiC 2(4):38 Sec.5",
              "oursMetrics": "D = 2^36 CP，T = 2^121.21，M = 2^116.75",
              "oursNote": "明确限定末轮保留 MixColumns",
              "deltaMain": "数据减少 2^8×",
              "deltaSub": "与原文献采用相同末轮含 MC 口径对照",
              "isLive": false,
              "isLadder": true,
              "method": "基于 Sidon 集合移位提取与低数据 DS-MITM 差分枚举，在末轮保留 MixColumns 口径下将数据复杂度降至 2^36 CP。",
              "assumptions": "模型限定：末轮保留 MixColumns，仅用于与采用该设定的原文献进行同口径直接对照。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K13",
              "key": "AES128_4R_4CP_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128 · 4/10 轮（仅 4 明文）",
              "setting": "4-CP 多面体单密钥恢复",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "4/10 轮极低数据实例：5–6 CP，T = 2^32（6.5–9.3 s）",
              "priorNote": "",
              "oursMetrics": "D = 4 CP，T = 2^34.0，M = 720 MiB",
              "oursNote": "8 核纯 CPU 约 100.6 s/密钥（3 组盲选 128-bit 密钥 100% 恢复）",
              "deltaMain": "4 明文端到端实算恢复（T = 2^34.0，M = 720 MiB）",
              "deltaSub": "约 100 s 完整恢复 128-bit 主密钥",
              "isLive": true,
              "isLadder": false,
              "method": "采用 4 选择明文多面体密码分析（polytopic cryptanalysis）与 720 MiB 预计算表，结合 4 条独立逆对角线筛实现端到端密钥恢复。",
              "assumptions": "标准 AES-128（FIPS-197）4 轮，严格仅输入 4 对选择明密文。",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "同轮论文：Kölbl, ePrint 2026/1865（4-CP 多面体筛理论 T = 2^34）"
            },
            {
              "code": "K12",
              "key": "AES_6R_16CP",
              "aesSize": "ALL",
              "target": "AES-128 / 192 / 256 · 6 轮（仅 16 明文）",
              "setting": "16-CP 多面体单密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Kara, ePrint 2024/483；Bar-On et al., JoC 2020",
              "priorMetrics": "Kara (2024) 猜想 6 轮 AES-128 在 16 CP 下不可达；16 CP 下 AES-192：T = 2^146, M = 2^149；AES-256：T = 2^163, M = 2^165",
              "priorNote": "16 选择明文极低数据门槛",
              "oursMetrics": "16 CP：AES-128 T = 2^122.32 (< 2^128), M = 2^81.13；192b T = 2^128.02；256b T = 2^144.00",
              "oursNote": "AES-128 严格低于穷举界 2^128",
              "deltaMain": "否定 Kara (2024) 6 轮 16-CP 不可达猜想（AES-128 T = 2^122.32）",
              "deltaSub": "AES-192/256 加快 2^18× / 2^19×，内存降低 2^67.5× / 2^83.5×",
              "isLive": false,
              "isLadder": false,
              "method": "基于 16 选择明文多面体密码分析（polytopic cryptanalysis），结合双侧四分支后向分解、40-bit 前缀 3-1 剖分（dissection）与级联筛选。",
              "assumptions": "标准 AES-128/192/256（FIPS-197）前 6 轮，RAM 模型。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K14",
              "key": "AES_FAEST_1KP_2KP",
              "aesSize": "ALL",
              "target": "AES-128 (5r 1KP) · AES-192/256 (7r 2KP)",
              "setting": "FAEST 场景（1–2 已知明文）低内存密钥恢复",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Zhao et al., CRYPTO 2025 (ePrint 2026/598)；Chen et al., ASIACRYPT 2025 (ePrint 2025/792)",
              "priorMetrics": "5r-128：2^120 @ M=2^48；7r-192：2^184 @ M=2^72；7r-256：2^248 @ M=2^72",
              "priorNote": "对应 1KP / 2KP 后量子签名场景",
              "oursMetrics": "5r-128：2^121.58 @ 32 GiB；7r-192：2^185.58 @ 2^64 项；7r-256：2^249.58 @ 2^56 项",
              "oursNote": "全线保留真实轮常量 RCON",
              "deltaMain": "内存降低 2^8× 至 2^16×",
              "deltaSub": "5 轮 AES-128 压缩至单机 32 GiB",
              "isLive": false,
              "isLadder": false,
              "method": "面向 FAEST 场景（1–2 已知明文）的低内存 MITM 密钥恢复，利用成对密钥编排抵消与自动化消元序优化压缩存储需求（保留真实轮常量）。",
              "assumptions": "标准 FIPS-197 真实轮常量，1 已知明文（AES-128）或 2 已知明文（AES-192/256）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "sk-dist",
          "title": "3.3 代数与结构区分器（Distinguishers）",
          "note": "显式标明是否采用独立轮密钥假设，以及是否利用 AES S-box 的逆元代数性质。",
          "rows": [
            {
              "code": "K17",
              "key": "AES_7R_DIST_INDEP",
              "aesSize": "ALL",
              "target": "AES · 7 轮密钥无关区分器",
              "setting": "独立轮密钥（1024-bit）代数区分器",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "独立轮密钥",
                  "type": ""
                },
                {
                  "text": "利用 AES S-box",
                  "type": ""
                }
              ],
              "priorRef": "Shin et al., ePrint 2026/980；Yan et al., ePrint 2026/1039",
              "priorMetrics": "D = 2^125.6–2^127.4，T = 2^125.2–2^129.6，M = 2^126.2–2^129.4",
              "priorNote": "前人为 S-box 无关通用区分器",
              "oursMetrics": "D = 2^112.74 CP，T = 2^113.74，M = 2^97.29",
              "oursNote": "检出率 89.93%，误报率 5.4×10^-11（末轮有无 MC 均成立）",
              "deltaMain": "数据减少 2^12.9×–2^14.7×，时间加快 2^11.5×–2^15.9×，内存降低 2^28.9×–2^32.1×",
              "deltaSub": "利用 AES x^-1 S 盒双线性性质获得 2^32× 信号增益",
              "isLive": false,
              "isLadder": false,
              "method": "基于联合广义零差分性质（Shin 等人，ePrint 2026/980），结合第 5 轮部分反斜线截断（仅约束两条非活跃逆对角线）、AES 逆元 S 盒的密钥无关双线性多碰撞与非对称笛卡尔网格排序提升区分信噪比。",
              "assumptions": "模型限定：适用于 1024-bit 独立轮密钥设定（含标准 AES 密钥编排作为特例），且显式利用 AES 逆元 S 盒代数性质（非 S-box 无关）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K18",
              "key": "AES_4R_DIST_LIVE",
              "aesSize": "ALL",
              "target": "AES · 4 轮密钥无关区分器",
              "setting": "单四元组实算区分器",
              "badges": [
                {
                  "text": "实算验证",
                  "type": "live"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ASIACRYPT 2026 (ePrint 2026/1549)",
              "priorMetrics": "D = 2^14.0 CP，T = 2^26.2，M = 2^14",
              "priorNote": "4 轮实算区分器对照",
              "oursMetrics": "D = 2^12.85 CP，T = 2^23.66（四元组检验），M = 2^12.85（0.25 s/次）",
              "oursNote": "实测 43/50 检出 vs 0/50 随机置换误报",
              "deltaMain": "时间加快 2^2.5×，0/50 误报实算验证",
              "deltaSub": "完全密钥无关，0.25 s 单次运行",
              "isLive": true,
              "isLadder": false,
              "method": "结合 1 轮字节关联差分与 AES 逆元 S-box 的 64-bit 密钥无关 InvMC 零化子（Proposition 3），在单对角二维明文网格上对单四元组执行统计检验，无需任何密钥猜测即可直接区分 4 轮标准 AES。",
              "assumptions": "标准 AES（FIPS-197）4 轮（适用于 AES-128/192/256，独立轮密钥同样成立）。",
              "verifyPlan": [],
              "deltaTone": "live"
            }
          ]
        }
      ]
    },
    {
      "id": "preimage",
      "navLabel": "4. 经典原像",
      "title": "4. AES 经典哈希模式原像",
      "description": "覆盖标准 AES（FIPS-197）在哈希压缩模式下的单块压缩函数原像（伪原像）时间复杂度 T₁（经标准 Merkle–Damgård 转换对应双块固定 IV 第一原像 T₂ ≈ 2·√(2¹²⁸·T₁)），均按完整 AES 加密次数计。AES-256 与 AES-192 指 Davies–Meyer (DM) 模式，AES-128 覆盖 DM / MMO。",
      "isAppendix": false,
      "subtables": [
        {
          "id": "pre-classical",
          "title": "4.1 经典原像前沿",
          "note": "置顶展示各密钥长度最高轮数与最优界；中低轮改进与存储权衡默认收于折叠区。",
          "rows": [
            {
              "code": "P1",
              "key": "AES256_11R_PRE_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 轮",
              "setting": "Davies–Meyer (DM) 经典压缩函数原像（伪原像）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "11/14 轮：T = 2^120，M = 2^64",
              "priorNote": "前人需 2^64 级内存",
              "oursMetrics": "T = 2^121.58，M = 2^16 项（64 KiB）",
              "oursNote": "同步导出 11 轮 QRAQM 量子原像（见版块 5.2）",
              "deltaMain": "内存降低 2^48×（降至 64 KiB）",
              "deltaSub": "存储由 2^64 降至 64 KiB",
              "isLive": false,
              "isLadder": false,
              "method": "拼接-截断（splice-and-cut）MITM 原像攻击：结合 3 轮初始结构、等价子密钥、跨轮线性相关性与离线猜测-确定（GD，沿用 [BDF11] 框架）无冲突求值序列，将存储压缩至 64 KiB。",
              "assumptions": "标准 AES-256（FIPS-197）11/14 轮，Davies–Meyer 模式，真实密钥编排。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P2",
              "key": "AES256_10R_PRE_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 10/14 轮",
              "setting": "Davies–Meyer (DM) 经典压缩函数原像（伪原像）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Dong et al., CRYPTO 2021 (ePrint 2021/427)；Zhao et al., CRYPTO 2025；Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "10/14 轮：T = 2^120",
              "priorNote": "多篇文献长期停留在 2^120",
              "oursMetrics": "T = 2^113.58，M = 2^32 项（32 GiB）",
              "oursNote": "单机 32 GiB 内存，按完整 AES 加密次数计",
              "deltaMain": "时间加快 2^6.42×（内存 32 GiB）",
              "deltaSub": "仅需单机 32 GiB 内存",
              "isLive": false,
              "isLadder": true,
              "method": "拼接-截断 MITM 原像攻击：结合 3 轮初始结构、2 字节中性变量、自动化消元序搜索与直接 16-bit 摘要匹配，在单机 32 GiB 内存内显著降低 10 轮时间复杂度。",
              "assumptions": "标准 AES-256（FIPS-197）10/14 轮，Davies–Meyer 模式。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P3",
              "key": "AES192_10R_PRE_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 10/12 轮",
              "setting": "Davies–Meyer (DM) 经典压缩函数原像（伪原像）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., EUROCRYPT 2024 (ePrint 2024/300)",
              "priorMetrics": "10/12 轮：T = 2^124，M = 2^124",
              "priorNote": "时间与存储均接近穷举界",
              "oursMetrics": "T = 2^121.58，M = 2^96 项",
              "oursNote": "时间加快 2^2.42×，内存降低 2^28×",
              "deltaMain": "时间加快 2^2.42×，内存降低 2^28×",
              "deltaSub": "10 轮 AES-192 经典原像前沿",
              "isLive": false,
              "isLadder": false,
              "method": "拼接-截断 MITM 原像攻击：结合 2.5 轮初始结构、前馈密钥和辅助变量与离线猜测-确定（GD，沿用 [BDF11] 框架）求解序列，构造 10 轮低存储原像配置。",
              "assumptions": "标准 AES-192（FIPS-197）10/12 轮，Davies–Meyer 模式。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P4",
              "key": "AES128_8R_PRE_DM_MMO",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 轮",
              "setting": "DM / MMO 经典压缩函数原像（伪原像）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., EUROCRYPT 2021 (ePrint 2020/467)；Degré et al., IACR CiC 2025 (ePrint 2025/2213)",
              "priorMetrics": "8/10 轮：T = 2^120，M = 2^48",
              "priorNote": "前人需 2^48 存储",
              "oursMetrics": "T = 2^121.58，M = 2^24 项（16 MiB）",
              "oursNote": "同步导出 8 轮 QRAQM 量子原像（见版块 5.2）",
              "deltaMain": "内存降低 2^24×（降至 16 MiB）",
              "deltaSub": "8 轮低内存前沿",
              "isLive": false,
              "isLadder": false,
              "method": "拼接-截断 MITM 原像攻击：利用 2 轮初始结构、跨轮线性相关性与离线猜测-确定（GD，沿用 [BDF11] 框架）求解序列，将 8 轮原像存储降至 16 MiB。",
              "assumptions": "标准 AES-128（FIPS-197）8/10 轮，标准 128-bit DM / MMO 模式。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P5",
              "key": "AES128_7R_PRE_DM_MMO",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 轮",
              "setting": "DM / MMO 经典压缩函数原像（伪原像）",
              "badges": [
                {
                  "text": "理论分析",
                  "type": "theory"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ToSC 2019 (ePrint 2019/607)",
              "priorMetrics": "7/10 轮：T = 2^104",
              "priorNote": "7 轮 AES-128 原像基线",
              "oursMetrics": "T = 2^97.58，M = 2^48 项",
              "oursNote": "真实密钥编排下无线性化损失",
              "deltaMain": "时间加快 2^6.42×",
              "deltaSub": "",
              "isLive": false,
              "isLadder": true,
              "method": "拼接-截断 MITM 原像攻击：结合 2 轮初始结构、整列 4 字节中性变量与自动化消元序搜索，在真实密钥编排下实现无线性化损耗的 32-bit 匹配。",
              "assumptions": "标准 AES-128（FIPS-197）7/10 轮，DM / MMO 模式。",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        }
      ]
    },
    {
      "id": "quantum",
      "navLabel": "5. 量子分析",
      "title": "5. AES 量子密码分析（无 qRAM 与 QRAQM）",
      "description": "均为量子计算模型下的理论界限，严格区分无需 qRAM 的常数空间模型（0-qRAM）与允许量子随机访问量子存储器的 QRAQM 模型。",
      "isAppendix": false,
      "subtables": [
        {
          "id": "q-0qram",
          "title": "5.1 无 qRAM（0-qRAM）量子碰撞与 AES-GCM 密钥承诺",
          "note": "仅需 O(1) 常数空间量子电路，不依赖 qRAM 假设；其中 Q2–Q4 同时满足零 qRAM 与 O(1) 经典/量子总空间（相对 2⁶⁴ 常数空间 / 经典生日界，区别于需 2²⁵·⁶ 经典存储的 CNS 界 2⁵¹·²）。",
          "rows": [
            {
              "code": "Q1",
              "key": "AES256_14R_3BLK_Q0",
              "aesSize": "AES-256",
              "target": "AES-256 · 14/14 轮（全轮 3-Block）",
              "setting": "Davies–Meyer (DM) 固定 IV 碰撞（0-qRAM）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., CRYPTO 2026 (ePrint 2026/1050)",
              "priorMetrics": "14/14 轮 3-Block：T_Q = 2^50.42",
              "priorNote": "CRYPTO 2026 全轮量子碰撞基准",
              "oursMetrics": "T_Q = 2^42.13（BBHT 上界 < 2^43.54），无 qRAM",
              "oursNote": "常数空间量子电路",
              "deltaMain": "复杂度降低 2^8.29×",
              "deltaSub": "全轮 14 轮无 qRAM 前沿",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）三块量子 Rebound 攻击，利用非固定首轮代数 DDT=2 求解与 Long 精确量子搜索（振幅放大）消除自由度缺口，将嵌套放大折叠为两段单层搜索。",
              "assumptions": "标准 AES-256（FIPS-197）全 14 轮，3-Block Davies–Meyer 固定 IV，无 qRAM（0-qRAM）量子电路模型。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "Q2",
              "key": "AES256_14R_GCM_CMT_Q0",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 14/14 轮（全轮）",
              "setting": "128-bit 零填充修复 CMT-1/3/4（0-qRAM，N1 ≠ N2）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "不同 Nonce (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "14/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^58.18，无 qRAM / O(1) 空间",
              "oursNote": "全轮标准 AES-256-GCM，无 qRAM",
              "deltaMain": "推进至全轮 14/14 轮（+6 轮，无需 qRAM）",
              "deltaSub": "O(1) 常数空间量子电路",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）量子 Rebound 攻击：前置 2 轮自由 Nonce 零状态差分，并以零冲突可逆入站电路替代 qRAM 查表，在常数空间内完成全轮量子振幅放大。",
              "assumptions": "NIST SP 800-38D 全 14 轮 AES-256-GCM（128-bit 零填充修复），CMT-1/3/4 模型（N1 ≠ N2），无 qRAM（0-qRAM），且同时满足 O(1) 经典与量子总空间（相对 2^64 常数空间 / 经典生日界，区别于需 2^25.6 经典存储的 CNS 界 2^51.2）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（8/14 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（T_Q = 2^50.2，需 2^44 qRAM）"
            },
            {
              "code": "Q3",
              "key": "AES256_12R_GCM_FROB_Q0",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 12/14 轮",
              "setting": "128-bit 零填充修复 FROB + CMT（0-qRAM，N1 = N2）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "同 Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "12/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^55.17，无 qRAM / O(1) 空间",
              "oursNote": "常数空间零冲突可逆电路",
              "deltaMain": "+4 轮（8 → 12 轮），无需 2^44 qRAM",
              "deltaSub": "强 FROB 模型下无 qRAM 前沿",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）同 Nonce 量子 Rebound 攻击，利用可吸收 40 个活跃 S 盒的零冲突可逆入站电路结合量子振幅放大。",
              "assumptions": "标准 128-bit 零填充修复 AES-256-GCM，12/14 轮，严格 N1 = N2，无 qRAM（0-qRAM），且同时满足 O(1) 经典与量子总空间（相对 2^64 常数空间 / 经典生日界，区别于需 2^25.6 经典存储的 CNS 界 2^51.2）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（8/14 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（T_Q = 2^50.2，需 2^44 qRAM）"
            },
            {
              "code": "Q4",
              "key": "AES256_9R_1BLK_Q0",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 轮（1-Block）",
              "setting": "Davies–Meyer (DM) 单块固定 IV 碰撞（0-qRAM）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "9/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^63.17，无 qRAM",
              "oursNote": "常数空间 O(1)",
              "deltaMain": "+1 轮，且无需 2^44 qRAM",
              "deltaSub": "首个 9 轮单块固定 IV 无 qRAM 量子界",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）单块量子 Rebound 攻击，利用覆盖 11 个活跃 S 盒的零冲突可逆入站电路与量子振幅放大。",
              "assumptions": "标准 AES-256（FIPS-197）9/14 轮，单块 Davies–Meyer 固定 IV，无 qRAM（0-qRAM），且同时满足 O(1) 经典与量子总空间（相对 2^64 常数空间 / 经典生日界，区别于需 2^25.6 经典存储的 CNS 界 2^51.2）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（8/14 轮）：Qin et al., JoC 2026 (ePrint 2024/1751)（T_Q = 2^50.2，需 2^44 qRAM）"
            },
            {
              "code": "Q5",
              "key": "AES192_8R_3BLK_Q0",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 轮（3-Block）",
              "setting": "Davies–Meyer (DM) 固定 IV 碰撞（0-qRAM）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/12 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^41.39（BBHT 上界 < 2^42.61），无 qRAM（约 2,368 量子比特）",
              "oursNote": "无需外部量子存储器",
              "deltaMain": "+1 轮（vs Tang et al. 7 轮）",
              "deltaSub": "无 qRAM 常数空间量子电路",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）三块固定 IV 量子 Rebound 攻击，采用多路径可逆态制备消除第 3 块自由度缺口，以两段单层量子振幅放大完成碰撞搜索。",
              "assumptions": "标准 AES-192（FIPS-197）8/12 轮，3-Block Davies–Meyer 固定 IV，无 qRAM（0-qRAM）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（7/12 轮）：Tang et al., CRYPTO 2026 (ePrint 2026/1050)（3-Block）；Qin et al., JoC 2026（6/12 轮 1-Block，2^38.7）"
            },
            {
              "code": "Q6",
              "key": "AES128_5R_2BLK_Q0",
              "aesSize": "AES-128",
              "target": "AES-128 · 5/10 轮（2-Block）",
              "setting": "Davies–Meyer (DM) 固定 IV 碰撞（0-qRAM）",
              "badges": [
                {
                  "text": "无 qRAM (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., CRYPTO 2026 (ePrint 2026/1050)",
              "priorMetrics": "5/10 轮：T_Q = 2^55.04",
              "priorNote": "CRYPTO 2026 5 轮 AES-128 量子基准",
              "oursMetrics": "T_Q = 2^46.59，无 qRAM（15 路多路选择器）",
              "oursNote": "无需 qRAM",
              "deltaMain": "复杂度降低 2^8.45×",
              "deltaSub": "5 轮无 qRAM 固定多路选择器电路",
              "isLive": false,
              "isLadder": false,
              "method": "无 qRAM（0-qRAM）双块量子 Rebound 攻击，利用固定宽度多路选择器与无冲突猜测-确定（GD）入站序列结合 Long 精确量子振幅放大。",
              "assumptions": "标准 AES-128（FIPS-197）5/10 轮，2-Block Davies–Meyer 固定 IV，无 qRAM（0-qRAM）。",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "q-qraqm",
          "title": "5.2 QRAQM 量子原像（DM / MMO 与固定密钥 AES-EM-128）",
          "note": "在量子随机访问量子存储器（QRAQM）模型下推进压缩函数原像（伪原像）与固定密钥置换原像的轮数及复杂度界。",
          "rows": [
            {
              "code": "Q8",
              "key": "AES256_11R_PRE_QRAQM",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 轮",
              "setting": "Davies–Meyer (DM) 量子原像（QRAQM）",
              "badges": [
                {
                  "text": "量子 QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "11/14 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^62.67)，M_Q = 2^10.67 QRAQM（嵌套 MNRS 量子游走）",
              "oursNote": "对应 11 轮经典原像结构",
              "deltaMain": "+2 轮推进（至 11/14 轮）",
              "deltaSub": "低于 Grover 2^64 通用界",
              "isLive": false,
              "isLadder": false,
              "method": "QRAQM 模型下的量子 MITM 原像攻击：将 11 轮低存储经典 MITM 猜测-确定结构编译为嵌套 MNRS 量子游走原像算法。",
              "assumptions": "标准 AES-256（FIPS-197）11/14 轮，Davies–Meyer 模式，QRAQM 模型。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（9/14 轮）：Degré et al., IACR CiC 2025 (ePrint 2025/2213)（T_Q = 2^60，M_Q = 2^8 QRAQM）"
            },
            {
              "code": "Q10",
              "key": "AES256_9R_PRE_QRAQM",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 轮",
              "setting": "Davies–Meyer (DM) 量子原像（QRAQM）",
              "badges": [
                {
                  "text": "量子 QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Degré et al., IACR CiC 2025 (ePrint 2025/2213)",
              "priorMetrics": "9/14 轮：T_Q = 2^60，M_Q = 2^8 QRAQM",
              "priorNote": "9 轮量子原像基线",
              "oursMetrics": "T_Q = O~(2^58.0)，M_Q = 2^12 QRAQM",
              "oursNote": "低 QRAQM 存储下时间再降",
              "deltaMain": "时间加快 2^2×",
              "deltaSub": "仅需 2^12 QRAQM",
              "isLive": false,
              "isLadder": true,
              "method": "QRAQM 模型下的量子 MITM 原像攻击：将 9 轮低存储经典 MITM 结构编译为嵌套振幅放大与可逆排序 QRAQM 查表搜索。",
              "assumptions": "标准 AES-256（FIPS-197）9/14 轮，Davies–Meyer 模式，QRAQM 模型。",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "Q11",
              "key": "AES192_8R_PRE_QRAQM",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 轮",
              "setting": "Davies–Meyer (DM) 量子原像（QRAQM）",
              "badges": [
                {
                  "text": "量子 QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ToSC 2019 (ePrint 2019/607)",
              "priorMetrics": "8/12 轮量子提升：T_Q ≈ 2^60",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^58.0)，M_Q = 2^12 QRAQM",
              "oursNote": "仅需 2^12 QRAQM",
              "deltaMain": "低存储 8 轮界 T_Q = O~(2^58.0)",
              "deltaSub": "同步覆盖 7r-192 (2^54) 与 8r-256 (2^52)",
              "isLive": false,
              "isLadder": false,
              "method": "QRAQM 模型下的量子 MITM 原像攻击：利用自动化搜索得到的 8 轮低存储 MITM 结构配合嵌套振幅放大与可逆排序 QRAQM 表。",
              "assumptions": "标准 AES-192（FIPS-197）8/12 轮，Davies–Meyer 模式，QRAQM 模型。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "9/12 轮参照：Degré et al., IACR CiC 2025 (ePrint 2025/2213)（T_Q = 2^60，M_Q = 2^24 QRAQM）"
            },
            {
              "code": "Q9",
              "key": "AES128_8R_PRE_QRAQM",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 轮",
              "setting": "DM / MMO 量子原像（QRAQM）",
              "badges": [
                {
                  "text": "量子 QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "标准 FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/10 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^62.67)，M_Q = 2^18.67 QRAQM（嵌套 MNRS 量子游走）",
              "oursNote": "低于 Grover 2^64 通用界",
              "deltaMain": "+1 轮推进（至 8/10 轮）",
              "deltaSub": "首个 8 轮 AES-128 量子原像",
              "isLive": false,
              "isLadder": false,
              "method": "QRAQM 模型下的量子 MITM 原像攻击：将 8 轮经典 MITM 猜测-确定结构编译为嵌套 MNRS 量子游走原像算法。",
              "assumptions": "标准 AES-128（FIPS-197）8/10 轮，DM / MMO 模式，QRAQM 模型。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "前序最高（7/10 轮）：Degré et al., IACR CiC 2025 (ePrint 2025/2213)；Bao et al., EUROCRYPT 2021"
            },
            {
              "code": "Q12",
              "key": "AES128_7R_EM_QRAQM",
              "aesSize": "AES-128",
              "target": "AES-EM-128 · 7 轮（Even-Mansour）",
              "setting": "固定已知密钥单置换原像（QRAQM）",
              "badges": [
                {
                  "text": "量子 QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Even-Mansour 固定密钥",
                  "type": ""
                }
              ],
              "priorRef": "7 轮：暂无已知结果",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^60.0)，M_Q = 2^8 QRAQM (2^12 B)",
              "oursNote": "同系列 6 轮达 O~(2^52.0) @ 2^24 QRAQM (2^28 B)",
              "deltaMain": "触及 7 轮经典边界（较 Grover 加快 2^4×）",
              "deltaSub": "M_Q = 2^8 QRAQM (2^12 B)",
              "isLive": false,
              "isLadder": false,
              "method": "面向固定已知密钥 AES-128 置换的 QRAQM 量子 MITM 原像攻击，采用非对称前/后向自由度分配与可逆排序 256 项 QRAQM 查表。",
              "assumptions": "模型限定：给定固定公开密钥 AES-128 置换 P，求 H(x) = P(x) ⊕ x 的原像（等价于单已知明文 Even–Mansour 密钥恢复 P(x ⊕ k) ⊕ k = y，即 FAEST-EM 场景；区别于标准未知密钥 AES）。",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Grover 通用界 T_Q = 2^64；经典对照：Degré et al., IACR CiC 2025 (ePrint 2025/2213)；Zhao et al., CRYPTO 2025 (ePrint 2026/598)（T = 2^112，M = 2^32）"
            }
          ]
        }
      ]
    }
  ]
};
