window.CATF_AES_DATA_EN = {
  "meta": {
    "brand": "CATF",
    "version": "0.7",
    "literatureCutoffDate": "2026-12-27",
    "primitive": "AES",
    "title": "CATF · AES Symmetric Cryptanalysis Benchmark (Demo v0.7)"
  },
  "sections": [
    {
      "id": "collision",
      "navLabel": "1. Collisions",
      "title": "1. AES Hash-Mode Collisions",
      "description": "Covers free-start (FS), standard fixed-IV (1-block / 2-block), semi-free-start (SFS), chosen-prefix (CPC), and herding attacks.",
      "isAppendix": false,
      "subtables": [
        {
          "id": "coll-fs",
          "title": "1.1 Free-Start Collision (FS)",
          "note": "Allows free selection of both the initial chaining value and message blocks to produce a full 128-bit collision.",
          "rows": [
            {
              "code": "C1",
              "key": "AES256_14R_FS_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 14/14 rounds (Full-Round)",
              "setting": "Davies–Meyer (DM) Free-Start Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., ToSC 2026 (ePrint 2026/2959)",
              "priorMetrics": "14/14 rounds theoretical: T = 2^60, M = 2^24",
              "priorNote": "",
              "oursMetrics": "Theoretical T = 2^54, M = 2^32; full-round concrete collision obtained",
              "oursNote": "Full collision found in ~2^53.74 match evaluations (A40 + 2×A100)",
              "deltaMain": "2^6× faster at full rounds; first 14-round concrete instance (+1 round)",
              "deltaSub": "Full 14-round Standard AES (FIPS-197) collision",
              "isLive": true,
              "isLadder": false,
              "method": "Uses a rebound attack that partitions the inbound solution space via linear relations across 10 bridged variables and enforces four intermediate zero-difference states (including ΔX13 = 0 at the end of Round 13), bringing full-round free-start collision search into the practical range.",
              "assumptions": "Standard FIPS-197 full 14-round AES-256 (without final-round MixColumns); Davies–Meyer compression function H(h, m) = AES256_Enc(m, h) ⊕ h. Because the state difference vanishes at the end of Round 13, this collision also holds with final-round MixColumns.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest instance: Liu et al., ePrint 2026/2965 (Tianwen) (13/14 rounds, 8 GPUs, 18.26 min, ~2^48)"
            },
            {
              "code": "C9",
              "key": "AES256_12R_MP_FS_TRUNC128",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 rounds (Full-Key Truncated Variant)",
              "setting": "MP Variant (Full 256-Bit Free Key Input)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Relaxed Key Model",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "12/14-round full-key 256-bit MMO free-start instance (4 GPUs, 645.9 s)",
              "priorNote": "Not a strict 128-bit chaining-value expansion (full 256-bit free key input variant)",
              "oursMetrics": "T = 2^30.0, M = 2^16 (~7.6 min on 16 cores)",
              "oursNote": "Analogous AES-192: 9-round instance 2^30 / 10-round theoretical 2^48.03",
              "deltaMain": "16-core CPU concrete instance (T = 2^30.0, 7.6 min, M = 2^16)",
              "deltaSub": "Distinct from standard DM and zero-padded MP",
              "isLive": true,
              "isLadder": true,
              "method": "Rebound attack using the full 256-bit key degrees of freedom in a separable 5-round inbound phase, followed by four zero-difference states and five DDT=4 outbound S-boxes to produce a 128-bit truncated-output collision.",
              "assumptions": "Model scope: compression function H(K, M) = AES-256(K, M) ⊕ M ⊕ Trunc_128(K), permitting full 256-bit free key variation rather than a strict 128-bit chaining-value padding function; compared against the analogous full-key 256-bit MMO variant.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": ""
            },
            {
              "code": "C8",
              "key": "AES256_9R_MP_FS_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 rounds (Zero-Padded MP Variant)",
              "setting": "MP Free-Start (Key Padding g(h) = h || 0¹²⁸)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Zero-Padded Key",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "9/14-round zero-padded MP free-start instance (32 threads, 0.576 s)",
              "priorNote": "",
              "oursMetrics": "T = 2^27.73, M < 4 MiB",
              "oursNote": "Found in ~2.9 s (3 concrete instances obtained)",
              "deltaMain": "Same-round independent instance (T = 2^27.73, M < 4 MiB)",
              "deltaSub": "Memory below 4 MiB",
              "isLive": true,
              "isLadder": true,
              "method": "Under the strict upper-128-bit zero-padded key constraint, exploits zero odd-round subkey differences to simplify the 4-round rebound inbound phase and filter outbound candidates within 4 MiB.",
              "assumptions": "Model scope: AES-256 has no unpadded standard MP mode; this entry explicitly defines the key padding function g(h) = h || 0^128.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C2",
              "key": "AES192_11R_FS_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 11/12 rounds",
              "setting": "Davies–Meyer (DM) Free-Start Collision",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "11/12 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^56.0, M ≤ 2^16",
              "oursNote": "",
              "deltaMain": "+1 round (10 → 11 rounds)",
              "deltaSub": "M ≤ 2^16",
              "isLive": false,
              "isLadder": false,
              "method": "Rebound attack combining a decoupled Super-Sbox inbound phase with partitioned lookup tables and constraint-ordered table joins, passing nine DDT=4 outbound S-boxes and final-round cancellation with low memory.",
              "assumptions": "Standard FIPS-197 first 11 rounds of AES-192 (without final-round MixColumns, true round constants), Davies–Meyer compression mode.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (10/12 rounds): Liu et al., ePrint 2026/2965 (Tianwen) (T = 2^34.48, 18 cores, 6.3 min); prior academic paper: 8/12 rounds (2^60)"
            },
            {
              "code": "C3",
              "key": "AES192_10R_FS_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 10/12 rounds",
              "setting": "Davies–Meyer (DM) Free-Start Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "10/12-round instance: T = 2^34.48 (18 cores, 6.3 min)",
              "priorNote": "",
              "oursMetrics": "T = 2^30.0, M < 3 MiB",
              "oursNote": "Hardware-equiv. 2^31.33; ~4.3 s/collision on 40 CPU cores (11 independent instances)",
              "deltaMain": "2^4.48× faster at the same round count",
              "deltaSub": "Memory below 3 MiB; reproducible in seconds",
              "isLive": true,
              "isLadder": true,
              "method": "Rebound attack using Super-Sbox inbound precomputation with partitioned lookup tables and ordered table joins, generating 10-round free-start collisions in batch within 3 MiB (L2-cache resident).",
              "assumptions": "Standard FIPS-197 first 10 rounds of AES-192, Davies–Meyer compression mode.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest academic paper: 8/12 rounds (2^60)"
            },
            {
              "code": "C4",
              "key": "AES128_8R_FS_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 rounds",
              "setting": "MMO / MP Free-Start Collision",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^60.91, M = 2^45.3",
              "oursNote": "",
              "deltaMain": "First classical < 2^64 (+1 round, 7 → 8 rounds)",
              "deltaSub": "",
              "isLive": false,
              "isLadder": false,
              "method": "Combines the single-color initial structure (SCIS) of Chen et al. (ASIACRYPT 2025) with truncated-domain van Oorschot–Wiener (vOW) parallel collision search (PCS) to map 8-round inbound solutions into a low-memory collision search space.",
              "assumptions": "Standard FIPS-197 8-round AES-128 in standard 128-bit MMO / MP mode (equal 128-bit key and block sizes, no padding required), measured in full AES encryptions.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (7/10 rounds): Liu et al., ePrint 2026/2965 (Tianwen) (T = 2^43.01, 728 cores, 9,485.5 s); quantum comparison: Dong et al., EUROCRYPT 2022"
            },
            {
              "code": "C5",
              "key": "AES128_7R_FS_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (FS)",
              "setting": "MMO / MP Free-Start Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/10-round DM/MMO FS instance: T = 2^43.01 (728 cores, 9,485.5 s)",
              "priorNote": "",
              "oursMetrics": "MP FS: T = 2^32.98; MMO FS: T = 2^40.96 (M = 64 KiB)",
              "oursNote": "Concrete CPU-only full collisions for both 7r MP FS (2 instances) and 7r MMO FS (1 instance)",
              "deltaMain": "2^2.05× faster for MMO FS, with concrete MP & MMO instances",
              "deltaSub": "See Section 1.3 C29 for 7-round SFS",
              "isLive": true,
              "isLadder": true,
              "method": "Rebound attack using key-schedule linearization and column-aligned inbound states, combined with symmetry deduplication (eliminating duplicate unordered pairs) for 64 KiB stack-based practical search.",
              "assumptions": "Standard FIPS-197 7-round AES-128 in standard 128-bit MMO / MP mode.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": ""
            }
          ]
        },
        {
          "id": "coll-fixediv",
          "title": "1.2 Standard Fixed-IV Collision (1-Block & 2-Block)",
          "note": "Uses standard public initial vectors (holds for both the all-zero IV and standard benchmark constant IVs; relies on no weak IVs).",
          "rows": [
            {
              "code": "C11",
              "key": "AES256_12R_FIXEDIV_2BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 rounds (2-Block)",
              "setting": "Davies–Meyer (DM) Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "12/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.34, M = 5.11 MiB",
              "oursNote": "Holds for both standard all-zero IV and benchmark constant IVs",
              "deltaMain": "+1 round (11 → 12 rounds)",
              "deltaSub": "Requires only 5.11 MiB memory",
              "isLive": false,
              "isLadder": false,
              "method": "Two-block rebound attack exploiting AES S-box affine symmetries to factor the inbound search, combined with decoupled column-wise filtering of DDT=4 transitions and four intermediate zero-difference states within 5.11 MiB.",
              "assumptions": "Standard FIPS-197 12-round AES-256, 2-block Davies–Meyer fixed-IV setting; holds for arbitrary standard IVs.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (11/14 rounds): Liu et al., ePrint 2026/2965 (Tianwen) (dual-IV instances 8.1 / 20.3 min); Dong et al., EUROCRYPT 2023 (theoretical T = 2^50.32)"
            },
            {
              "code": "C12",
              "key": "AES256_11R_FIXEDIV_2BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 rounds (2-Block)",
              "setting": "Davies–Meyer (DM) Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "11/14-round dual-IV instances (8.1 min / 20.3 min)",
              "priorNote": "",
              "oursMetrics": "T = 2^40.17, M ≤ 2.53 MiB/core",
              "oursNote": "CPU-only hits: ~95 s for all-zero IV, ~820 s for benchmark constant IV",
              "deltaMain": "Same-round dual-IV instances (T = 2^40.17, 95 s / 820 s CPU)",
              "deltaSub": "~2^10× faster than EUROCRYPT 2023; memory ≤ 2.53 MiB/core",
              "isLive": true,
              "isLadder": true,
              "method": "Two-block rebound attack using linear-kernel elimination and column-wise decoupling in the inbound phase, paired with compact leaf traversal to keep per-core memory within 2.53 MiB.",
              "assumptions": "Standard FIPS-197 11-round AES-256, 2-block Davies–Meyer, standard fixed IV (verified for both all-zero IV and benchmark constant IV).",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Same-round paper: Dong et al., EUROCRYPT 2023 (theoretical T = 2^50.32)"
            },
            {
              "code": "C15",
              "key": "AES256_7R_FIXEDIV_1BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 rounds (1-Block)",
              "setting": "Davies–Meyer (DM) Single-Block Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/14-round dual-IV instances (H20: 58.1 s / 257.7 s)",
              "priorNote": "",
              "oursMetrics": "T = 2^30.0, M ≈ 2 MiB",
              "oursNote": "7 complete single-block collision instances obtained",
              "deltaMain": "Same-round independent instance (T = 2^30.0, M ≈ 2 MiB)",
              "deltaSub": "+1 round over 6-round paper",
              "isLive": true,
              "isLadder": false,
              "method": "Rebound attack using unfixed Round 1–2 Super-Sbox precomputation, partitioned lookup tables, and symmetry deduplication (eliminating duplicate unordered pairs) within ~2 MiB of memory.",
              "assumptions": "Standard FIPS-197 7-round AES-256, 1-block Davies–Meyer fixed IV.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "Prior paper: Taiyama et al., ASIACRYPT 2024 (ePrint 2024/1508) (6/14-round instance)"
            },
            {
              "code": "C20",
              "key": "AES256_7R_MP_FIXEDIV_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 rounds (Zero-Padded MP 2-Block)",
              "setting": "MP 2-Block Fixed-IV (g(h) = h || 0¹²⁸)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Zero-Padded Key",
                  "type": ""
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "7/14 rounds: T = 2^60, M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^61.3, M = 16 MiB",
              "oursNote": "16 MiB vOW parallel collision search; memory reduced from 2^60 to 16 MiB",
              "deltaMain": "Memory reduced to 16 MiB at 7 rounds (+1 round over prior instance)",
              "deltaSub": "Applies to standard fixed IV",
              "isLive": false,
              "isLadder": true,
              "method": "Under strict zero-padded key expansion, combines 16 MiB truncated-domain van Oorschot–Wiener (vOW) parallel collision search (PCS) in Block 1 with a 4-round independent Super-Sbox rebound attack in Block 2.",
              "assumptions": "Model scope: explicitly specifies the key padding function g(h) = h || 0^128.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior instance: Liu et al., ePrint 2026/2965 (Tianwen) (6/14 rounds)"
            },
            {
              "code": "C13",
              "key": "AES192_9R_FIXEDIV_2BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 9/12 rounds (2-Block)",
              "setting": "Davies–Meyer (DM) Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "9/12 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.01, M = 6.48 MiB",
              "oursNote": "Supports any standard fixed IV",
              "deltaMain": "+1 round (8 → 9 rounds)",
              "deltaSub": "Requires only 6.48 MiB memory",
              "isLive": false,
              "isLadder": false,
              "method": "Two-block rebound attack retaining 12 bytes of unfixed inbound degrees of freedom, paired with early-pruning filters and a static join tree to cap memory at 6.48 MiB.",
              "assumptions": "Standard FIPS-197 9-round AES-192, 2-block Davies–Meyer fixed IV.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (8/12 rounds): Liu et al., ePrint 2026/2965 (Tianwen) (dual-IV instances 140.2 s / 331.8 s)"
            },
            {
              "code": "C18",
              "key": "AES192_8R_FIXEDIV_2BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 rounds (2-Block)",
              "setting": "Davies–Meyer (DM) 2-Block Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Prior Round Count",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "8/12-round dual-IV instances (18 cores, 140.2 s / 331.8 s)",
              "priorNote": "",
              "oursMetrics": "T = 2^31.58, M = 2^20 (5 collision instances)",
              "oursNote": "9-round theoretical frontier advanced by +1 round (see C13)",
              "deltaMain": "Same-round independent instances (T = 2^31.58, 5 collisions)",
              "deltaSub": "Validates the 9-round theoretical methodology",
              "isLive": true,
              "isLadder": true,
              "method": "Two-block rebound attack combining sparse inbound solving with ordered table joins, five DDT=4 outbound S-boxes, and a Round-7 zero-difference state to produce five standard-IV collisions.",
              "assumptions": "Standard FIPS-197 8-round AES-192, 2-block Davies–Meyer fixed IV.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C16",
              "key": "AES192_6R_FIXEDIV_1BLK",
              "aesSize": "AES-192",
              "target": "AES-192 · 6/12 rounds (1-Block)",
              "setting": "Davies–Meyer (DM) Single-Block Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "6/12-round dual-IV instances (T = 2^39.19)",
              "priorNote": "",
              "oursMetrics": "T = 2^45.94, M = 1 MiB",
              "oursNote": "CPU-only 16-core hits (56.6 min / 2^39.26 pairs for constant IV; 5.1 h for all-zero IV)",
              "deltaMain": "Same-round independent instance (T = 2^45.94, M = 1 MiB)",
              "deltaSub": "2^2.46× faster and ~2^15.4× less memory than Kölbl et al. (2^48.40, 43 GB)",
              "isLive": true,
              "isLadder": false,
              "method": "Rebound attack using piecewise key-schedule linearization and canonical duplicate-free enumeration without large hash tables, keeping memory at 1 MiB.",
              "assumptions": "Standard FIPS-197 6-round AES-192, 1-block Davies–Meyer standard fixed IV.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "Same-round paper: Kölbl et al., ePrint 2026/3009 (ZERO-IV: T = 2^48.40, 43 GB memory)"
            },
            {
              "code": "C17",
              "key": "AES128_7R_FIXEDIV_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (1-Block)",
              "setting": "MMO / MP Standard Fixed-IV Collision",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard Fixed-IV",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2025 (ePrint 2025/792)",
              "priorMetrics": "7/10 rounds: T = 2^60, M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^60.74, M = 2^44.0",
              "oursNote": "",
              "deltaMain": "2^16× less memory",
              "deltaSub": "Memory reduced from 2^60 to 2^44",
              "isLive": false,
              "isLadder": false,
              "method": "Combines the single-color initial structure (SCIS) of Chen et al. (ASIACRYPT 2025) with truncated-domain van Oorschot–Wiener (vOW) parallel collision search (PCS), lowering 7-round 1-block fixed-IV memory from 2^60 to 2^44.",
              "assumptions": "Standard FIPS-197 7-round AES-128 in standard 128-bit MMO / MP mode for any fixed IV.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": ""
            }
          ]
        },
        {
          "id": "coll-sfs-cpc",
          "title": "1.3 Semi-Free-Start (SFS), Chosen-Prefix (CPC) & Herding",
          "note": "SFS requires two messages to share a freely chosen chaining value; CPC links two arbitrary given prefixes; Herding builds a diamond structure targeting a committed digest.",
          "rows": [
            {
              "code": "C21",
              "key": "AES256_12R_SFS_1BLK",
              "aesSize": "AES-256",
              "target": "AES-256 · 12/14 rounds (1-Block SFS)",
              "setting": "Davies–Meyer (DM) Single-Block Semi-Free-Start Collision",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "12/14-round 1-block SFS instance (6 min 31.9 s)",
              "priorNote": "",
              "oursMetrics": "T = 2^46.00, M = 27.34 GiB (48.3 min)",
              "oursNote": "Hardware-equiv. 2^45.98; first instance found in 48.3 min on 48 CPU cores (mean 7.14 h)",
              "deltaMain": "Same-round independent instance",
              "deltaSub": "+3 rounds over 9-round paper; matches Tianwen at 12 rounds",
              "isLive": true,
              "isLadder": false,
              "method": "Rebound attack pairing a leading 6-round triple-zero-state outbound filter with a balanced 6-round inbound partition and bitsliced table merging, bringing 12-round 1-block SFS complexity below 2^46.",
              "assumptions": "Standard FIPS-197 12-round AES-256 (without final-round MixColumns), 1-block Davies–Meyer, shared initial chaining value.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": "Prior paper: Taiyama et al., ASIACRYPT 2024 (ePrint 2024/1508) (9/14-round instance, 12 h)"
            },
            {
              "code": "C27",
              "key": "AES256_7R_MP_SFS_ZP",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 rounds (Zero-Padded MP SFS)",
              "setting": "MP Semi-Free-Start (g(h) = h || 0¹²⁸, M1 ≠ M2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Zero-Padded Key",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/14-round zero-padded MP SFS instance (10.4 s)",
              "priorNote": "",
              "oursMetrics": "T = 2^32.0, M = 66 MiB (~15.7 s/collision)",
              "oursNote": "3 concrete instances obtained",
              "deltaMain": "Same-round independent instance (T = 2^32.0, 15.7 s)",
              "deltaSub": "3 independent collision instances",
              "isLive": true,
              "isLadder": true,
              "method": "Under strict upper-128-bit zero padding and a shared key (ΔRK = 0), uses inbound linear elimination with a wraparound-compatible differential trail to find 7-round MP SFS collisions.",
              "assumptions": "Model scope: explicitly specifies the key padding function g(h) = h || 0^128.",
              "verifyPlan": [],
              "deltaTone": "neutral",
              "priorSubNote": ""
            },
            {
              "code": "C22",
              "key": "AES192_8R_SFS_SAMEKEY_MMO",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 rounds (Same-Key MMO/MP SFS)",
              "setting": "Same-Key Semi-Free-Start (fixed 192-bit key K1 = K2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Same Key (K1 = K2)",
                  "type": ""
                }
              ],
              "priorRef": "8/12 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^38.0, M ≈ 16 GiB",
              "oursNote": "Found in 11–21 min on 32 CPU cores (2 concrete instances)",
              "deltaMain": "+1 round (7 → 8 rounds)",
              "deltaSub": "2 independent 128-bit collision instances",
              "isLive": true,
              "isLadder": false,
              "method": "Exploits column alignment in the AES-192 key schedule with 5-round inbound F_2 linearization and sliced two-table MITM solving to find 8-round collisions sharing a single 192-bit key (ΔRK = 0).",
              "assumptions": "Model note: AES-192 has no standard 128-bit MMO mode; because SFS requires both messages to share the initial value (K1 = K2), this collision applies to both MMO and MP compression functions whenever the key lies in the image of g(h).",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (7/12 rounds): Liu et al., ePrint 2026/2965 (Tianwen) (7/12-round instance, 52.6 s)"
            },
            {
              "code": "C29",
              "key": "AES128_7R_MMO_MP_SFS_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (MMO / MP SFS)",
              "setting": "Single-Block Semi-Free-Start Collision (1-Block SFS)",
              "isLive": true,
              "isLadder": false,
              "deltaTone": "neutral",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "MMO / MP",
                  "type": ""
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "7/10-round MMO SFS instance: T = 2^31.97, M = 2^16 (9.17 s)",
              "priorSubNote": "",
              "priorNote": "",
              "oursMetrics": "T = 2^31.98, M = 64 KiB",
              "oursNote": "Independent 7-round MMO and MP semi-free-start collision instances",
              "deltaMain": "Same-round independent instance (matching complexity)",
              "deltaSub": "T = 2^31.98 vs 2^31.97, memory 64 KiB",
              "method": "Streaming two-table MITM rebound solver combining a fixed 5-round inbound differential with F_2 affine-subspace linearization of active S-boxes within 64 KiB of memory.",
              "assumptions": "Standard FIPS-197 7-round AES-128 (without final-round MixColumns), semi-free-start setting (shared freely chosen IV, M1 ≠ M2).",
              "verifyPlan": []
            },
            {
              "code": "C23",
              "key": "AES128_7R_CPC_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (Chosen-Prefix CPC)",
              "setting": "MMO / MP Chosen-Prefix Collision (CPC)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "7/10 rounds: T = 2^60, M = 2^60",
              "priorNote": "",
              "oursMetrics": "T = 2^61.44, M = 2^45.8",
              "oursNote": "",
              "deltaMain": "2^14.2× less memory (2^60 → 2^45.8)",
              "deltaSub": "Maintains nearly identical time complexity",
              "isLive": false,
              "isLadder": false,
              "method": "Extends low-memory truncated-domain van Oorschot–Wiener (vOW) parallel collision search (PCS) with the single-color initial structure (SCIS) to arbitrary dual-prefix linking.",
              "assumptions": "Standard FIPS-197 7-round AES-128, standard 128-bit MMO / MP mode, arbitrary chosen prefix pair.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": ""
            },
            {
              "code": "C24",
              "key": "AES128_7R_HERDING_MMO_MP",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (Herding)",
              "setting": "MMO / MP Herding Attack",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., ASIACRYPT 2026 (ePrint 2026/1999)",
              "priorMetrics": "[BSU12] bound: T = 2^83.67, M = 2^81",
              "priorNote": "",
              "oursMetrics": "T = 2^80.93, M = 2^78.81",
              "oursNote": "",
              "deltaMain": "2^2.74× faster, 2^2.19× less memory",
              "deltaSub": "Improves the [BSU12] diamond-structure herding bound",
              "isLive": false,
              "isLadder": false,
              "method": "Constructs the Kelsey–Kohno diamond structure offline via distinguished-point van Oorschot–Wiener (vOW) parallel collision search (PCS), paired with an online 7-round fixed-key MITM link exploiting feedforward invariance.",
              "assumptions": "Standard FIPS-197 7-round AES-128, standard 128-bit MMO / MP mode.",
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
      "title": "2. AES-GCM Key Commitment (NIST SP 800-38D · 128-Bit Zero-Padding Fix)",
      "description": "Distinguishes CMT-1/3/4 (distinct nonces allowed, N1 ≠ N2) from the stronger FROB + CMT model (identical nonce, N1 = N2).",
      "isAppendix": false,
      "subtables": [
        {
          "id": "gcm-cmt",
          "title": "2.1 CMT-1/3/4 Model (Distinct Nonces: N1 ≠ N2)",
          "note": "Finds a two-block ciphertext and authentication-tag collision under distinct keys and distinct nonces (does not satisfy the same-nonce FROB condition).",
          "rows": [
            {
              "code": "G1",
              "key": "AES128_7R_GCM_CMT",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 7/10 rounds",
              "setting": "128-Bit Padding-Fix CMT-1/3/4 (N1 ≠ N2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Distinct Nonces (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "7/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^50.82, M < 4 KiB",
              "oursNote": "Full 2-block GHASH collision found on a single A100 after 1,581.65T pairs (1.405×2^50)",
              "deltaMain": "+4 rounds (3 → 7 rounds)",
              "deltaSub": "+1 round over G2 (6r); stack memory < 4 KiB",
              "isLive": true,
              "isLadder": false,
              "method": "Prepends a two-zero-state differential structure under free nonces and merges Round-4 key-schedule relations so that the final round satisfies deterministic zero-byte constraints, solved with a three-stage CUDA stack-based depth-first search.",
              "assumptions": "NIST SP 800-38D 7/10-round AES-128-GCM with the 128-bit zero-padding fix (Albertini et al., USENIX Security 2022), strictly in the CMT-1/3/4 model (N1 ≠ N2 allowed, non-FROB).",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (3/10 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical T = 2^36)"
            },
            {
              "code": "G2",
              "key": "AES128_6R_GCM_CMT_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 6/10 rounds",
              "setting": "128-Bit Padding-Fix CMT-1/3/4 (N1 ≠ N2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Distinct Nonces (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "6/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^37.85, M = 64 MiB/core",
              "oursNote": "Complete two-block instance found in ~587 s on 48 CPU cores",
              "deltaMain": "+3 rounds (3 → 6 rounds)",
              "deltaSub": "Independently verified against standard OpenSSL",
              "isLive": true,
              "isLadder": true,
              "method": "Jointly linearizes nonce and key differences, combined with Round-4 key-schedule merging and ordered table-lookup MITM search to produce a 6-round two-block ciphertext and authentication-tag collision.",
              "assumptions": "NIST SP 800-38D 6/10-round AES-128-GCM (128-bit zero-padding fix), strictly in the CMT-1/3/4 model (N1 ≠ N2).",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (3/10 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical T = 2^36)"
            }
          ]
        },
        {
          "id": "gcm-frob",
          "title": "2.2 Strong FROB + CMT Model (Identical Nonce: N1 = N2)",
          "note": "Simultaneously breaks FROB and CMT-1/3/4 key commitment under a strictly identical nonce (N1 = N2).",
          "rows": [
            {
              "code": "G3",
              "key": "AES256_11R_GCM_FROB",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 11/14 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (N1 = N2)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "11/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^62.00, M = 576 KiB",
              "oursNote": "Same structure yields 0-qRAM quantum 2^38.65",
              "deltaMain": "Classical +5 rounds (6 → 11 rounds)",
              "deltaSub": "Requires only 576 KiB memory",
              "isLive": false,
              "isLadder": false,
              "method": "Same-nonce rebound attack exploiting linear cancellations across two MixColumns layers and precomputed inverse-DDT tables to absorb 43 active S-boxes in the inbound phase within 576 KiB of memory.",
              "assumptions": "NIST SP 800-38D 11/14-round AES-256-GCM (128-bit zero-padding fix), strictly identical nonce (N1 = N2).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (6/14 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical 2^21; quantum 8/14 rounds 2^50.2 with 2^44 qRAM)"
            },
            {
              "code": "G4",
              "key": "AES256_7R_GCM_FROB_LIVE",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 7/14 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (N1 = N2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "7/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^22.48, M < 1 MiB",
              "oursNote": "Complete instance found in ~0.028 s on 16 CPU cores",
              "deltaMain": "Classical +1 round (6 → 7 rounds, removes 2^60 qRAM)",
              "deltaSub": "Millisecond-scale CPU-only reproduction",
              "isLive": true,
              "isLadder": true,
              "method": "Exploits a sparse key schedule with joint nonce–key F_2 linearization and Round-1 key merging to solve the 7-round same-nonce constraints directly in a linear space and lift to a 3-block GHASH collision.",
              "assumptions": "Standard 128-bit zero-padding-fix AES-256-GCM, 7/14 rounds, strictly N1 = N2.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (6/14 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical 2^21; 7-round quantum 2^36.7 + 2^60 qRAM)"
            },
            {
              "code": "G5",
              "key": "AES192_7R_GCM_FROB_LIVE",
              "aesSize": "AES-192",
              "target": "AES-192-GCM · 7/12 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (N1 = N2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "7/12 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^30.69, M < 1 MiB",
              "oursNote": "Complete instance found in ~12.6 s on 32 CPU cores",
              "deltaMain": "Classical +2 rounds (5 → 7 rounds)",
              "deltaSub": "12.6 s CPU-only hit",
              "isLive": true,
              "isLadder": false,
              "method": "Combines a sparse AES-192 key schedule, joint nonce–key F_2 linearization, and single-byte final-round cancellation to find a 7-round same-nonce 3-block GHASH collision within 1 MiB.",
              "assumptions": "Standard 128-bit zero-padding-fix AES-192-GCM, 7/12 rounds, strictly N1 = N2.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (5/12 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical 2^21; quantum 6/12 rounds 2^38.7 with 2^44 qRAM)"
            },
            {
              "code": "G6",
              "key": "AES128_6R_GCM_FROB",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 6/10 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (N1 = N2)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "6/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^59.55 (mean 2^59.40), M ≤ 32 MiB",
              "oursNote": "Precompiled static join trees (zero online DP); pool 2^47.55 pairs (E[H]=187.1, Pr ≥ 1 - 3.09×10^-55)",
              "deltaMain": "Classical +3 rounds (3 → 6 rounds, 2^4.45× below 2^64)",
              "deltaSub": "Streaming RAM ≤ 32 MiB; 63.2% quantile 2^59.18 (+2SE 2^59.32)",
              "isLive": false,
              "isLadder": false,
              "method": "Exploits a key-schedule difference with a zero intermediate word to reduce Round-0 activity to 5 bytes and the outer filter to 40 bits, solved using precompiled static join trees within 32 MiB RAM.",
              "assumptions": "Standard FIPS-197 6/10-round AES-128 (without final-round MixColumns) and NIST SP 800-38D 128-bit zero-padding-fix AES-GCM, strictly same-nonce FROB (N1 = N2), measured in full AES encryptions.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (3/10 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical T = 2^36)"
            },
            {
              "code": "G7",
              "key": "AES128_5R_GCM_FROB_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128-GCM · 5/10 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (N1 = N2)",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "5/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T = 2^25.00, M < 1 MiB",
              "oursNote": "Complete instance found in ~2.2 s on 16 CPU cores",
              "deltaMain": "+2 rounds (3 → 5 rounds), 2^11× faster",
              "deltaSub": "2.2 s CPU-only full reproduction",
              "isLive": true,
              "isLadder": true,
              "method": "Joint nonce–key F_2 linearization with Round-1 key-schedule merging, solved without backtracking within 1 MiB for a 5-round same-nonce 3-block GHASH collision.",
              "assumptions": "Standard 128-bit zero-padding-fix AES-128-GCM, 5/10 rounds, strictly N1 = N2.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Prior highest (3/10 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (classical T = 2^36)"
            }
          ]
        }
      ]
    },
    {
      "id": "sk",
      "navLabel": "3. Single-Key",
      "title": "3. AES Classical Single-Key Recovery & Distinguishers",
      "description": "All entries are measured in full AES encryptions without active S-box discounting. Unless explicitly marked \"Independent Round Keys\" or \"With Final-Round MC\", all results apply to Standard AES (FIPS-197, without final-round MixColumns, with true round constants, and without weak-key assumptions).",
      "isAppendix": false,
      "subtables": [
        {
          "id": "sk-standard",
          "title": "3.1 Standard High-Data Single-Key Recovery",
          "note": "Improves full-AES time and memory complexities in the standard chosen-plaintext/chosen-ciphertext single-key model.",
          "rows": [
            {
              "code": "K1",
              "key": "AES256_10R_SK_DR2",
              "aesSize": "AES-256",
              "target": "AES-256 · 10/14 rounds",
              "setting": "Single-Key MITM Recovery (2-Byte Neutral Parameter)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Li & Jin, DCC 2016; Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "Li & Jin: D=2^111, T=2^253.0, M=2^211.2; Qin & Dong: T ≈ 2^248.0",
              "priorNote": "Prior works incur high precomputation and storage overhead",
              "oursMetrics": "D = 2^112.0 CC, T = 2^241.25, M = 2^206.04",
              "oursNote": "Offline precomputation requires only 2^16 (64 KiB lookup table), without weak-key assumptions",
              "deltaMain": "2^11.75× faster than Li & Jin (2^6.75× faster than Qin & Dong)",
              "deltaSub": "Offline precomputation storage reduced to 64 KiB",
              "isLive": false,
              "isLadder": false,
              "method": "Single-key MITM recovery using a 2-byte neutral parameter and column-wise state fixing (eliminating weak-key restrictions), paired with a 64 KiB precomputed root table and compact overflow-free indexing.",
              "assumptions": "Standard FIPS-197 10/14-round AES-256 (without final-round MixColumns, true round constants, 100% full key space without weak-key assumptions).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K2",
              "key": "AES256_9R_SK_DSMITM",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 rounds",
              "setting": "Single-Key Recovery (Ordered-Differential DS-MITM)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez et al., EUROCRYPT 2013 (ePrint 2012/477)",
              "priorMetrics": "D = 2^120 CP, T = 2^209.32, M = 2^203",
              "priorNote": "Classical 9-round baseline standing for 13 years",
              "oursMetrics": "D = 2^127.0 CP, T = 2^202.66, M = 2^191.59",
              "oursNote": "Standard last round (no MC), without weak-key assumptions",
              "deltaMain": "2^6.66× faster, 2^11.41× less memory",
              "deltaSub": "Standard final round (no MC), without weak-key assumptions",
              "isLive": false,
              "isLadder": true,
              "method": "Demirci–Selçuk MITM (DS-MITM) attack using ordered differential sequences on 3-diagonal structures, two-stage online/offline table swapping, and compact lossless quotient-filter storage.",
              "assumptions": "Standard FIPS-197 9/14-round AES-256 (without final-round MixColumns, 100% full key space without weak-key assumptions).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K3",
              "key": "AES192_9R_SK_DSMITM",
              "aesSize": "AES-192",
              "target": "AES-192 · 9/12 rounds",
              "setting": "Single-Key Recovery (Bidirectional Key-Schedule DS-MITM)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Li et al., FSE 2014; Lu & Zhou, CT-RSA 2024",
              "priorMetrics": "D = 2^121 CP, T = 2^190.5, M = 2^185 (with last MC)",
              "priorNote": "Classical 9-round baseline standing for 12 years",
              "oursMetrics": "D = 2^127.0 CP, T = 2^183.28, M = 2^174.12",
              "oursNote": "At equal data D = 2^121.0: T = 2^187.63, M = 2^175.12",
              "deltaMain": "2^7.22× faster, 2^10.88× less memory",
              "deltaSub": "Applies to standard final round (without MC)",
              "isLive": false,
              "isLadder": false,
              "method": "Demirci–Selçuk MITM (DS-MITM) attack exploiting key-schedule relations across both directions (an offline key-dependent sieve and an online 24-bit additive MITM) with compact lossless quotient-filter storage.",
              "assumptions": "Standard FIPS-197 9/12-round AES-192 (applies both without final-round MixColumns and with final-round MixColumns).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K4",
              "key": "AES128_7R_SK_HIDATA",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (Time-Optimal)",
              "setting": "Single-Key Recovery (High-Data DS-MITM)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Anthropic Mythos (Jul 2026 public report); Derbez et al., EUROCRYPT 2013",
              "priorMetrics": "Mythos: D=2^105, T=2^97.79, M=2^90; Derbez et al.: T=2^104.0",
              "priorNote": "Full-AES-encryption comparison at equal data D = 2^105",
              "oursMetrics": "D = 2^105 CP, T = 2^86.55, M = 2^72.27",
              "oursNote": "Low-data tradeoff also provided (see K5); without weak-key assumptions",
              "deltaMain": "2^11.24× faster, 2^17.73× less memory",
              "deltaSub": "Improves both time and memory at equal data D = 2^105",
              "isLive": false,
              "isLadder": false,
              "method": "Demirci–Selçuk MITM (DS-MITM) attack with canonical anti-diagonal indexing (eliminating symmetry ambiguities), adaptive state fixing, and two-stage inline early-abort filtering.",
              "assumptions": "Standard FIPS-197 7/10-round AES-128 (without final-round MixColumns, without weak-key assumptions).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K5",
              "key": "AES128_7R_SK_LOWDATA",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds (Low-Data Tradeoff)",
              "setting": "Single-Key Recovery (Low-Data DS-MITM)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ASIACRYPT 2026 (ePrint 2026/1549)",
              "priorMetrics": "D = 2^97.00 CP (7-round low-data baseline)",
              "priorNote": "Forms high-/low-data pair with K4",
              "oursMetrics": "D = 2^96.12 CP, T = 2^99.57, M = 2^91.53",
              "oursNote": "7-round single-key ultra-low-data construction",
              "deltaMain": "2^0.88× less data (< 2^97 CP)",
              "deltaSub": "Breaks the 2^97 CP data barrier",
              "isLive": false,
              "isLadder": true,
              "method": "Low-data DS-MITM operating point sharing the canonical anti-diagonal indexing and adaptive state-fixing framework of K4.",
              "assumptions": "Standard FIPS-197 7/10-round AES-128, measured conservatively per text in full AES encryptions.",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "sk-lowdata",
          "title": "3.2 Practical-Data & Ultra-Low-Data Single-Key Recovery (D ≤ 2⁴⁸ · 24 Texts · 16 CP · 4 CP · FAEST)",
          "note": "Single-key recovery targeting practical data budgets (≤ 2⁴⁸) and ultra-low data (1–24 texts).",
          "rows": [
            {
              "code": "K6",
              "key": "AES256_9R_PRAC_DATA",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 rounds (Practical Data)",
              "setting": "D = 2⁴⁸ CP Single-Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^48 CP, T = 2^244.91, M = 2^241.46 (with last MC)",
              "priorNote": "Prior work did not cover standard last round without MC",
              "oursMetrics": "D = 2^48 CP, T = 2^237.17, M = 2^233.25",
              "oursNote": "Standard FIPS-197 final round (without MC)",
              "deltaMain": "2^7.74× faster, 2^8.21× less memory",
              "deltaSub": "Corrects prior formula and extends to standard final round",
              "isLive": false,
              "isLadder": false,
              "method": "Practical-data DS-MITM for Standard AES (without final-round MixColumns) using triangular subkey splitting, compact payload-free table encoding, and three-branch offline precomputation.",
              "assumptions": "Standard FIPS-197 9/14-round AES-256 (without final-round MixColumns).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K8",
              "key": "AES256_8R_PRAC_DATA",
              "aesSize": "AES-256",
              "target": "AES-256 · 8/14 rounds (Practical Data)",
              "setting": "D = 2⁴⁸ CP Single-Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez et al., EUROCRYPT 2013 (ePrint 2012/477)",
              "priorMetrics": "D = 2^107 CP, T = 2^196, M = 2^96",
              "priorNote": "Comparison against high-data 8-round baseline",
              "oursMetrics": "D = 2^48 CP, T = 2^192.00, M = 2^152.86",
              "oursNote": "Lower time complexity at practical data than prior high-data baseline",
              "deltaMain": "2^59× less data, 2^4× faster",
              "deltaSub": "Practical-data 8-round time frontier",
              "isLive": false,
              "isLadder": true,
              "method": "Practical-data DS-MITM attack (D = 2^48 CP) combining separable offline precomputation with key-schedule elimination.",
              "assumptions": "Standard FIPS-197 8/14-round AES-256.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K9",
              "key": "AES256_8R_ULTRALOW",
              "aesSize": "AES-256",
              "target": "AES-256 · 8/14 rounds (Ultra-Low Data)",
              "setting": "D < 2³² CP Rectangular-Subspace Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Demirci & Selçuk, FSE 2008; Derbez & Fouque, FSE 2013 (ePrint 2015/259)",
              "priorMetrics": "Prior 8-round AES-256 recoveries all require D ≥ 2^32 CP",
              "priorNote": "First to bring the 8-round data threshold below 2^32",
              "oursMetrics": "D = 2^20.70 CP, T = 2^248.00, M = 2^176.64",
              "oursNote": "100% recovery success rate",
              "deltaMain": "2^11.30× less data (D = 2^20.70 CP)",
              "deltaSub": "1.7M chosen plaintexts suffice for 8-round recovery",
              "isLive": false,
              "isLadder": false,
              "method": "Ultra-low-data DS-MITM attack combining a structured rectangular plaintext subspace for differential filtering with key-space partition sieving and cascaded MITM matching.",
              "assumptions": "Standard FIPS-197 8/14-round AES-256.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K10",
              "key": "AES256_7R_24CC",
              "aesSize": "AES-256",
              "target": "AES-256 · 7/14 rounds (24 CC Only)",
              "setting": "Ultra-Low-Data Single-Key Recovery (24 Chosen Ciphertexts)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Zhao et al., CRYPTO 2025 (ePrint 2026/598); Derbez & Fouque, ePrint 2015/259",
              "priorMetrics": "Zhao et al.: 2 KP, 2^248; Derbez & Fouque: 256 CP (with last MC)",
              "priorNote": "Ultra-low-data 7-round comparison",
              "oursMetrics": "D = 24 CC, T = 2^193.24, M = 2^160.54",
              "oursNote": "100% success rate, standard last round (no MC)",
              "deltaMain": "2^54.76× faster than Zhao et al.; 2^3.42× less data than 256 CP",
              "deltaSub": "Standard final round (without MC)",
              "isLive": false,
              "isLadder": false,
              "method": "Ultra-low-data DS-MITM attack using two-sided additive separation and 24-byte internal subkey derivation to eliminate secondary online guessing, paired with compact overflow-free indexing for 24-ciphertext recovery.",
              "assumptions": "Standard FIPS-197 7/14-round AES-256 (without final-round MixColumns).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K7",
              "key": "AES192_8R_PRAC_DATA",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 rounds (Practical Data)",
              "setting": "D = 2⁴⁸ CP Single-Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^40 CP, T = 2^180.81, M = 2^160.81 (with last MC)",
              "priorNote": "Prior work relies on MixColumns in the final round",
              "oursMetrics": "D = 2^48 CP, T = 2^172.70, M = 2^152.70",
              "oursNote": "Also covers D = 2^40 and 2^32 data regimes",
              "deltaMain": "2^8.11× faster, 2^8.11× less memory",
              "deltaSub": "First for Standard FIPS-197 final round (without MC)",
              "isLive": false,
              "isLadder": false,
              "method": "Practical-data DS-MITM for Standard AES (without final-round MixColumns) combining triangular subkey splitting, guess-free equivalent-byte elimination, and Sidon-set shift extraction.",
              "assumptions": "Standard FIPS-197 8/12-round AES-192 (without final-round MixColumns).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K11",
              "key": "AES192_7R_24CP",
              "aesSize": "AES-192",
              "target": "AES-192 · 7/12 rounds (24/25 CP Only)",
              "setting": "Ultra-Low-Data Single-Key Recovery (24/25 Chosen Plaintexts)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Derbez & Fouque, FSE 2013 (ePrint 2015/259); Kara, ePrint 2024/483",
              "priorMetrics": "Derbez & Fouque: 256 CP (with last MC); Kara: 2^16 CP (2^171)",
              "priorNote": "Ultra-low-data 7-round AES-192 comparison",
              "oursMetrics": "D = 24 / 25 CP, T = 2^162.30 / 2^161.84, M = 2^160.54",
              "oursNote": "100% success rate, standard last round (no MC)",
              "deltaMain": "2^3.42× less data (vs 256 CP); upgraded to standard final round",
              "deltaSub": "Compact overflow-free index, 100% success rate",
              "isLive": false,
              "isLadder": false,
              "method": "Ultra-low-data DS-MITM attack using two-sided additive separation with a lightweight two-stage key-schedule cascade and compact overflow-free indexing for 24/25-plaintext recovery.",
              "assumptions": "Standard FIPS-197 7/12-round AES-192 (without final-round MixColumns).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K15",
              "key": "AES128_7R_PRAC_MC_TRUE",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds Practical Data (With Final-Round MC)",
              "setting": "D = 2³⁶ CP Single-Key Recovery (Same-Model Comparison)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "With Final-Round MC",
                  "type": ""
                }
              ],
              "priorRef": "Bao et al., IACR CiC 2026 (Vol. 2, Issue 4)",
              "priorMetrics": "D = 2^44 CP (with last MixColumns)",
              "priorNote": "Direct same-model comparison to CiC 2(4):38 Sec.5",
              "oursMetrics": "D = 2^36 CP, T = 2^121.21, M = 2^116.75",
              "oursNote": "Explicitly restricted to MixColumns retained in the final round",
              "deltaMain": "2^8× less data",
              "deltaSub": "Direct comparison under the prior paper's final-round MC model",
              "isLive": false,
              "isLadder": true,
              "method": "Sidon-set shift extraction combined with low-data DS-MITM differential enumeration, lowering data complexity to 2^36 CP when final-round MixColumns is retained.",
              "assumptions": "Model scope: retains MixColumns in the final round, strictly for direct comparison with literature adopting that convention.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K13",
              "key": "AES128_4R_4CP_LIVE",
              "aesSize": "AES-128",
              "target": "AES-128 · 4/10 rounds (4 CP Only)",
              "setting": "4-CP Polytopic Single-Key Recovery",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Liu et al., ePrint 2026/2965 (Tianwen)",
              "priorMetrics": "4/10-round ultra-low-data instances: 5–6 CP, T = 2^32 (6.5–9.3 s)",
              "priorNote": "",
              "oursMetrics": "D = 4 CP, T = 2^34.0, M = 720 MiB",
              "oursNote": "~100.6 s/key on 8 CPU cores (3 blind 128-bit keys recovered at 100%)",
              "deltaMain": "End-to-end 4-CP concrete recovery (T = 2^34.0, M = 720 MiB)",
              "deltaSub": "Full 128-bit key recovered in ~100 s",
              "isLive": true,
              "isLadder": false,
              "method": "4-chosen-plaintext polytopic cryptanalysis paired with 720 MiB of key-independent precomputed tables and four independent anti-diagonal sieves for end-to-end key recovery.",
              "assumptions": "Standard FIPS-197 4-round AES-128, strictly given only 4 chosen plaintext-ciphertext pairs.",
              "verifyPlan": [],
              "deltaTone": "live",
              "priorSubNote": "Same-round paper: Kölbl, ePrint 2026/1865 (4-CP polytopic sieve theoretical T = 2^34)"
            },
            {
              "code": "K12",
              "key": "AES_6R_16CP",
              "aesSize": "ALL",
              "target": "AES-128 / 192 / 256 · 6 rounds (16 CP Only)",
              "setting": "16-CP Polytopic Single-Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Kara, ePrint 2024/483; Bar-On et al., JoC 2020",
              "priorMetrics": "Kara (2024) conjectured 6-round AES-128 is unreachable with 16 CP; at 16 CP, AES-192: T = 2^146, M = 2^149; AES-256: T = 2^163, M = 2^165",
              "priorNote": "Ultra-low 16-chosen-plaintext data threshold",
              "oursMetrics": "16 CP: AES-128 T = 2^122.32 (< 2^128), M = 2^81.13; 192b T = 2^128.02; 256b T = 2^144.00",
              "oursNote": "AES-128 strictly below the 2^128 exhaustive search bound",
              "deltaMain": "Refutes Kara (2024)'s 6-round 16-CP impossibility conjecture (AES-128 T = 2^122.32)",
              "deltaSub": "AES-192 / 256: 2^18× / 2^19× faster, 2^67.5× / 2^83.5× less memory",
              "isLive": false,
              "isLadder": false,
              "method": "16-chosen-plaintext polytopic cryptanalysis using two-sided 4-branch backward factorization, 40-bit-prefix 3-1 dissection (Dinur et al., CRYPTO 2012), and cascaded sieving.",
              "assumptions": "Standard FIPS-197 first 6 rounds of AES-128/192/256, RAM model.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K14",
              "key": "AES_FAEST_1KP_2KP",
              "aesSize": "ALL",
              "target": "AES-128 (5r 1KP) · AES-192/256 (7r 2KP)",
              "setting": "FAEST Setting (1–2 Known Plaintexts) Low-Memory Key Recovery",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Zhao et al., CRYPTO 2025 (ePrint 2026/598); Chen et al., ASIACRYPT 2025 (ePrint 2025/792)",
              "priorMetrics": "5r-128: 2^120 @ M=2^48; 7r-192: 2^184 @ M=2^72; 7r-256: 2^248 @ M=2^72",
              "priorNote": "Corresponds to 1KP / 2KP post-quantum signature settings",
              "oursMetrics": "5r-128: 2^121.58 @ 32 GiB; 7r-192: 2^185.58 @ 2^64 entries; 7r-256: 2^249.58 @ 2^56 entries",
              "oursNote": "Preserves true round constants (RCON) throughout",
              "deltaMain": "2^8× to 2^16× less memory",
              "deltaSub": "5-round AES-128 fits in a single-machine 32 GiB RAM",
              "isLive": false,
              "isLadder": false,
              "method": "Low-memory MITM key recovery in the FAEST setting (1–2 known plaintexts) using pairwise key-schedule cancellation and automated constraint-order optimization while preserving true round constants.",
              "assumptions": "Standard FIPS-197 with true round constants, 1 known plaintext (AES-128) or 2 known plaintexts (AES-192/256).",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "sk-dist",
          "title": "3.3 Algebraic & Structural Distinguishers",
          "note": "Explicitly indicates whether independent round keys are assumed and whether algebraic properties of the AES inverse S-box are exploited.",
          "rows": [
            {
              "code": "K17",
              "key": "AES_7R_DIST_INDEP",
              "aesSize": "ALL",
              "target": "AES · 7-Round Key-Independent Distinguisher",
              "setting": "Independent Round Keys (1024-bit) Algebraic Distinguisher",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Independent Round Keys",
                  "type": ""
                },
                {
                  "text": "AES S-box Specific",
                  "type": ""
                }
              ],
              "priorRef": "Shin et al., ePrint 2026/980; Yan et al., ePrint 2026/1039",
              "priorMetrics": "D = 2^125.6–2^127.4, T = 2^125.2–2^129.6, M = 2^126.2–2^129.4",
              "priorNote": "Prior works are S-box-independent generic distinguishers",
              "oursMetrics": "D = 2^112.74 CP, T = 2^113.74, M = 2^97.29",
              "oursNote": "Detection rate 89.93%, false-positive rate 5.4×10^-11 (holds with or without last MC)",
              "deltaMain": "2^12.9×–2^14.7× less data, 2^11.5×–2^15.9× faster, 2^28.9×–2^32.1× less memory",
              "deltaSub": "Exploits AES x^-1 S-box bilinearity for a 2^32× signal gain",
              "isLive": false,
              "isLadder": false,
              "method": "Key-independent secret-key distinguisher building on the joint generalized zero-difference property (Shin et al., ePrint 2026/980), combined with partial Round-5 anti-diagonal truncation, key-independent bilinear multicollisions of the AES inverse S-box, and asymmetric Cartesian grid sorting.",
              "assumptions": "Model scope: applies under 1024-bit independent round keys (including the standard AES key schedule as a special case) and explicitly exploits algebraic properties of the AES inverse S-box (not S-box-independent).",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "K18",
              "key": "AES_4R_DIST_LIVE",
              "aesSize": "ALL",
              "target": "AES · 4-Round Key-Independent Distinguisher",
              "setting": "Single-Quartet Concrete Distinguisher",
              "badges": [
                {
                  "text": "Concrete Instance",
                  "type": "live"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ASIACRYPT 2026 (ePrint 2026/1549)",
              "priorMetrics": "D = 2^14.0 CP, T = 2^26.2, M = 2^14",
              "priorNote": "4-round practical distinguisher comparison",
              "oursMetrics": "D = 2^12.85 CP, T = 2^23.66 quartets, M = 2^12.85 (0.25 s/run)",
              "oursNote": "Empirical 43/50 detections vs 0/50 random-permutation false positives",
              "deltaMain": "2^2.5× faster, 0/50 empirical false positives",
              "deltaSub": "Completely key-independent, 0.25 s per run",
              "isLive": true,
              "isLadder": false,
              "method": "Single-quartet statistical distinguisher combining 1-round byte-related differentials with the 64-bit key-independent InvMC annihilator of the AES inverse S-box (Proposition 3) over a single-diagonal 2D plaintext grid, distinguishing 4-round Standard AES with zero key guesses.",
              "assumptions": "Standard FIPS-197 4-round AES (applies to AES-128/192/256 and independent round keys alike).",
              "verifyPlan": [],
              "deltaTone": "live"
            }
          ]
        }
      ]
    },
    {
      "id": "preimage",
      "navLabel": "4. Preimage",
      "title": "4. AES Classical Hash-Mode Preimage",
      "description": "Covers classical single-block compression-function preimage (pseudo-preimage) complexities T₁ for Standard AES (FIPS-197) in hash compression modes (converting via standard Merkle–Damgård balancing to a 2-block fixed-IV first preimage in T₂ ≈ 2·√(2¹²⁸·T₁)), measured in full AES encryptions. AES-256 and AES-192 use Davies–Meyer (DM) mode; AES-128 covers DM / MMO.",
      "isAppendix": false,
      "subtables": [
        {
          "id": "pre-classical",
          "title": "4.1 Classical Preimage Frontier",
          "note": "Shows the highest round count and optimal bound per key size at the top; lower-round results and memory tradeoffs are collapsed by default.",
          "rows": [
            {
              "code": "P1",
              "key": "AES256_11R_PRE_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 rounds",
              "setting": "Davies–Meyer (DM) Classical Compression-Function Preimage (Pseudo-Preimage)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "11/14 rounds: T = 2^120, M = 2^64",
              "priorNote": "Prior work requires ~2^64 memory",
              "oursMetrics": "T = 2^121.58, M = 2^16 entries (64 KiB)",
              "oursNote": "Also yields an 11-round QRAQM quantum preimage (see Section 5.2)",
              "deltaMain": "2^48× less memory (down to 64 KiB)",
              "deltaSub": "Storage reduced from 2^64 to 64 KiB",
              "isLive": false,
              "isLadder": false,
              "method": "Splice-and-cut MITM preimage attack using a 3-round initial structure, equivalent subkeys, cross-round linear dependencies, and a conflict-free offline guess-and-determine (GD) schedule (following [BDF11]), compressing storage to 64 KiB.",
              "assumptions": "Standard FIPS-197 11/14-round AES-256, Davies–Meyer mode, true key schedule.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P2",
              "key": "AES256_10R_PRE_DM",
              "aesSize": "AES-256",
              "target": "AES-256 · 10/14 rounds",
              "setting": "Davies–Meyer (DM) Classical Compression-Function Preimage (Pseudo-Preimage)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Dong et al., CRYPTO 2021 (ePrint 2021/427); Zhao et al., CRYPTO 2025; Qin & Dong, ePrint 2026/3425",
              "priorMetrics": "10/14 rounds: T = 2^120",
              "priorNote": "Multiple prior works remained at 2^120",
              "oursMetrics": "T = 2^113.58, M = 2^32 entries (32 GiB)",
              "oursNote": "Fits in 32 GiB RAM, measured in full AES encryptions",
              "deltaMain": "2^6.42× faster (32 GiB RAM)",
              "deltaSub": "Fits in single-machine 32 GiB RAM",
              "isLive": false,
              "isLadder": true,
              "method": "Splice-and-cut MITM preimage attack combining a 3-round initial structure, a 2-byte neutral variable, automated elimination-order search, and direct 16-bit digest matching within 32 GiB RAM.",
              "assumptions": "Standard FIPS-197 10/14-round AES-256, Davies–Meyer mode.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P3",
              "key": "AES192_10R_PRE_DM",
              "aesSize": "AES-192",
              "target": "AES-192 · 10/12 rounds",
              "setting": "Davies–Meyer (DM) Classical Compression-Function Preimage (Pseudo-Preimage)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Chen et al., EUROCRYPT 2024 (ePrint 2024/300)",
              "priorMetrics": "10/12 rounds: T = 2^124, M = 2^124",
              "priorNote": "Both time and storage were close to the generic bound",
              "oursMetrics": "T = 2^121.58, M = 2^96 entries",
              "oursNote": "2^2.42× faster, 2^28× less memory",
              "deltaMain": "2^2.42× faster, 2^28× less memory",
              "deltaSub": "10-round AES-192 classical preimage frontier",
              "isLive": false,
              "isLadder": false,
              "method": "Splice-and-cut MITM preimage attack using a 2.5-round initial structure, feedforward key-sum auxiliary variables, and an offline guess-and-determine (GD) schedule (following [BDF11]) to lower memory.",
              "assumptions": "Standard FIPS-197 10/12-round AES-192, Davies–Meyer mode.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P4",
              "key": "AES128_8R_PRE_DM_MMO",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 rounds",
              "setting": "DM / MMO Classical Compression-Function Preimage (Pseudo-Preimage)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., EUROCRYPT 2021 (ePrint 2020/467); Degré et al., IACR CiC 2025 (ePrint 2025/2213)",
              "priorMetrics": "8/10 rounds: T = 2^120, M = 2^48",
              "priorNote": "Prior work requires 2^48 storage",
              "oursMetrics": "T = 2^121.58, M = 2^24 entries (16 MiB)",
              "oursNote": "Also yields an 8-round QRAQM quantum preimage (see Section 5.2)",
              "deltaMain": "2^24× less memory (down to 16 MiB)",
              "deltaSub": "8-round low-memory frontier",
              "isLive": false,
              "isLadder": false,
              "method": "Splice-and-cut MITM preimage attack combining a 2-round initial structure, cross-round linear dependencies, and an offline guess-and-determine (GD) schedule (following [BDF11]) to lower memory to 16 MiB.",
              "assumptions": "Standard FIPS-197 8/10-round AES-128, standard 128-bit DM / MMO mode.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "P5",
              "key": "AES128_7R_PRE_DM_MMO",
              "aesSize": "AES-128",
              "target": "AES-128 · 7/10 rounds",
              "setting": "DM / MMO Classical Compression-Function Preimage (Pseudo-Preimage)",
              "badges": [
                {
                  "text": "Theoretical",
                  "type": "theory"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ToSC 2019 (ePrint 2019/607)",
              "priorMetrics": "7/10 rounds: T = 2^104",
              "priorNote": "7-round AES-128 preimage baseline",
              "oursMetrics": "T = 2^97.58, M = 2^48 entries",
              "oursNote": "Zero linearization loss under the true key schedule",
              "deltaMain": "2^6.42× faster",
              "deltaSub": "",
              "isLive": false,
              "isLadder": true,
              "method": "Splice-and-cut MITM preimage attack combining a 2-round initial structure, a full-column 4-byte neutral variable, and automated elimination-order search with zero linearization loss under the true key schedule.",
              "assumptions": "Standard FIPS-197 7/10-round AES-128, DM / MMO mode.",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        }
      ]
    },
    {
      "id": "quantum",
      "navLabel": "5. Quantum",
      "title": "5. AES Quantum Cryptanalysis (qRAM-Free & QRAQM)",
      "description": "All entries are theoretical bounds in quantum computation models, strictly distinguishing constant-space qRAM-free circuits (0-qRAM) from the Quantum Memory with Quantum Random Access (QRAQM) model.",
      "isAppendix": false,
      "subtables": [
        {
          "id": "q-0qram",
          "title": "5.1 qRAM-Free (0-qRAM) Quantum Collisions & AES-GCM Key Commitment",
          "note": "Requires only O(1) constant-space quantum circuits without relying on qRAM; Q2–Q4 further require O(1) total classical and quantum memory (evaluated against the 2⁶⁴ constant-space / classical birthday bound, distinct from CNS 2⁵¹·² which requires 2²⁵·⁶ classical memory).",
          "rows": [
            {
              "code": "Q1",
              "key": "AES256_14R_3BLK_Q0",
              "aesSize": "AES-256",
              "target": "AES-256 · 14/14 rounds (Full-Round 3-Block)",
              "setting": "Davies–Meyer (DM) Fixed-IV Collision (0-qRAM)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., CRYPTO 2026 (ePrint 2026/1050)",
              "priorMetrics": "14/14 rounds 3-Block: T_Q = 2^50.42",
              "priorNote": "CRYPTO 2026 full-round quantum collision baseline",
              "oursMetrics": "T_Q = 2^42.13 (BBHT upper bound < 2^43.54), 0-qRAM",
              "oursNote": "Constant-space quantum circuit",
              "deltaMain": "2^8.29× faster",
              "deltaSub": "Full 14-round qRAM-free frontier",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) 3-block quantum rebound attack combining an unfixed first-round algebraic DDT=2 solver with Long's exact quantum search (amplitude amplification), collapsing nested amplification into two sequential single-layer searches.",
              "assumptions": "Standard FIPS-197 full 14-round AES-256, 3-block Davies–Meyer fixed IV, qRAM-free (0-qRAM) quantum circuit model.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "Q2",
              "key": "AES256_14R_GCM_CMT_Q0",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 14/14 rounds (Full-Round)",
              "setting": "128-Bit Padding-Fix CMT-1/3/4 (0-qRAM, N1 ≠ N2)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Distinct Nonces (N1 ≠ N2)",
                  "type": ""
                }
              ],
              "priorRef": "14/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^58.18, 0-qRAM / O(1) memory",
              "oursNote": "Full-round standard AES-256-GCM, 0-qRAM",
              "deltaMain": "Reaches full 14/14 rounds (+6 rounds, removes qRAM)",
              "deltaSub": "O(1) constant-space quantum circuit",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) quantum rebound attack prepending a 2-round free-nonce zero-state difference and replacing qRAM tables with a conflict-free reversible inbound circuit for full-round amplitude amplification.",
              "assumptions": "NIST SP 800-38D full 14-round AES-256-GCM (128-bit zero-padding fix), CMT-1/3/4 model (N1 ≠ N2), qRAM-free (0-qRAM); requires O(1) total classical and quantum memory (evaluated against the 2^64 constant-space / classical birthday bound, distinct from CNS 2^51.2 requiring 2^25.6 classical memory).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (8/14 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (T_Q = 2^50.2, requires 2^44 qRAM)"
            },
            {
              "code": "Q3",
              "key": "AES256_12R_GCM_FROB_Q0",
              "aesSize": "AES-256",
              "target": "AES-256-GCM · 12/14 rounds",
              "setting": "128-Bit Padding-Fix FROB + CMT (0-qRAM, N1 = N2)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Same Nonce (N1 = N2)",
                  "type": "slate"
                }
              ],
              "priorRef": "12/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^55.17, 0-qRAM / O(1) memory",
              "oursNote": "Constant-space conflict-free reversible circuit",
              "deltaMain": "+4 rounds (8 → 12 rounds), removes 2^44 qRAM",
              "deltaSub": "qRAM-free frontier under the strong FROB model",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) same-nonce quantum rebound attack using a conflict-free reversible inbound circuit absorbing 40 active S-boxes together with quantum amplitude amplification.",
              "assumptions": "Standard 128-bit zero-padding-fix AES-256-GCM, 12/14 rounds, strictly N1 = N2, qRAM-free (0-qRAM); requires O(1) total classical and quantum memory (evaluated against the 2^64 constant-space / classical birthday bound, distinct from CNS 2^51.2 requiring 2^25.6 classical memory).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (8/14 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (T_Q = 2^50.2, requires 2^44 qRAM)"
            },
            {
              "code": "Q4",
              "key": "AES256_9R_1BLK_Q0",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 rounds (1-Block)",
              "setting": "Davies–Meyer (DM) Single-Block Fixed-IV Collision (0-qRAM)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "9/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^63.17, 0-qRAM",
              "oursNote": "Constant space O(1)",
              "deltaMain": "+1 round, and removes 2^44 qRAM",
              "deltaSub": "First 9-round 1-block fixed-IV qRAM-free bound",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) single-block quantum rebound attack using a conflict-free reversible inbound circuit covering 11 active S-boxes with quantum amplitude amplification.",
              "assumptions": "Standard FIPS-197 9/14-round AES-256, 1-block Davies–Meyer fixed IV, qRAM-free (0-qRAM); requires O(1) total classical and quantum memory (evaluated against the 2^64 constant-space / classical birthday bound, distinct from CNS 2^51.2 requiring 2^25.6 classical memory).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (8/14 rounds): Qin et al., JoC 2026 (ePrint 2024/1751) (T_Q = 2^50.2, requires 2^44 qRAM)"
            },
            {
              "code": "Q5",
              "key": "AES192_8R_3BLK_Q0",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 rounds (3-Block)",
              "setting": "Davies–Meyer (DM) Fixed-IV Collision (0-qRAM)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/12 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = 2^41.39 (BBHT upper bound < 2^42.61), 0-qRAM (~2,368 qubits)",
              "oursNote": "Requires no external quantum memory",
              "deltaMain": "+1 round (vs Tang et al. 7 rounds)",
              "deltaSub": "qRAM-free constant-space quantum circuit",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) 3-block fixed-IV quantum rebound attack using multi-path reversible state preparation to eliminate the Block-3 degrees-of-freedom deficit with two sequential single-layer searches.",
              "assumptions": "Standard FIPS-197 8/12-round AES-192, 3-block Davies–Meyer fixed IV, qRAM-free (0-qRAM).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (7/12 rounds): Tang et al., CRYPTO 2026 (ePrint 2026/1050) (3-Block); Qin et al., JoC 2026 (6/12-round 1-Block, 2^38.7)"
            },
            {
              "code": "Q6",
              "key": "AES128_5R_2BLK_Q0",
              "aesSize": "AES-128",
              "target": "AES-128 · 5/10 rounds (2-Block)",
              "setting": "Davies–Meyer (DM) Fixed-IV Collision (0-qRAM)",
              "badges": [
                {
                  "text": "qRAM-Free (0-qRAM)",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Tang et al., CRYPTO 2026 (ePrint 2026/1050)",
              "priorMetrics": "5/10 rounds: T_Q = 2^55.04",
              "priorNote": "CRYPTO 2026 5-round AES-128 quantum baseline",
              "oursMetrics": "T_Q = 2^46.59, 0-qRAM (15-way multiplexer)",
              "oursNote": "Requires no qRAM",
              "deltaMain": "2^8.45× faster",
              "deltaSub": "5-round qRAM-free 15-way multiplexer circuit",
              "isLive": false,
              "isLadder": false,
              "method": "qRAM-free (0-qRAM) 2-block quantum rebound attack using constant-width multiplexers and a conflict-free guess-and-determine (GD) inbound schedule with Long's exact quantum amplitude amplification.",
              "assumptions": "Standard FIPS-197 5/10-round AES-128, 2-block Davies–Meyer fixed IV, qRAM-free (0-qRAM).",
              "verifyPlan": [],
              "deltaTone": "theory"
            }
          ]
        },
        {
          "id": "q-qraqm",
          "title": "5.2 QRAQM Quantum Preimage (DM / MMO & Fixed-Key AES-EM-128)",
          "note": "Advances round counts and complexity bounds for compression-function preimage (pseudo-preimage) and fixed-key permutation preimage in the Quantum Memory with Quantum Random Access (QRAQM) model.",
          "rows": [
            {
              "code": "Q8",
              "key": "AES256_11R_PRE_QRAQM",
              "aesSize": "AES-256",
              "target": "AES-256 · 11/14 rounds",
              "setting": "Davies–Meyer (DM) Quantum Preimage (QRAQM)",
              "badges": [
                {
                  "text": "Quantum QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "11/14 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^62.67), M_Q = 2^10.67 QRAQM (nested MNRS quantum walk)",
              "oursNote": "Corresponds to the 11-round classical preimage structure",
              "deltaMain": "+2 rounds (to 11/14 rounds)",
              "deltaSub": "Below Grover's generic 2^64 bound",
              "isLive": false,
              "isLadder": false,
              "method": "Quantum MITM preimage attack in the QRAQM model, compiling the 11-round low-memory classical MITM guess-and-determine structure into a nested MNRS quantum walk.",
              "assumptions": "Standard FIPS-197 11/14-round AES-256, Davies–Meyer mode, QRAQM model.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (9/14 rounds): Degré et al., IACR CiC 2025 (ePrint 2025/2213) (T_Q = 2^60, M_Q = 2^8 QRAQM)"
            },
            {
              "code": "Q10",
              "key": "AES256_9R_PRE_QRAQM",
              "aesSize": "AES-256",
              "target": "AES-256 · 9/14 rounds",
              "setting": "Davies–Meyer (DM) Quantum Preimage (QRAQM)",
              "badges": [
                {
                  "text": "Quantum QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Degré et al., IACR CiC 2025 (ePrint 2025/2213)",
              "priorMetrics": "9/14 rounds: T_Q = 2^60, M_Q = 2^8 QRAQM",
              "priorNote": "9-round quantum preimage baseline",
              "oursMetrics": "T_Q = O~(2^58.0), M_Q = 2^12 QRAQM",
              "oursNote": "Lower time complexity under small QRAQM storage",
              "deltaMain": "2^2× faster",
              "deltaSub": "Requires only 2^12 QRAQM",
              "isLive": false,
              "isLadder": true,
              "method": "Quantum MITM preimage attack in the QRAQM model, compiling the 9-round low-memory classical MITM structure into nested amplitude amplification with a reversibly sorted QRAQM table.",
              "assumptions": "Standard FIPS-197 9/14-round AES-256, Davies–Meyer mode, QRAQM model.",
              "verifyPlan": [],
              "deltaTone": "theory"
            },
            {
              "code": "Q11",
              "key": "AES192_8R_PRE_QRAQM",
              "aesSize": "AES-192",
              "target": "AES-192 · 8/12 rounds",
              "setting": "Davies–Meyer (DM) Quantum Preimage (QRAQM)",
              "badges": [
                {
                  "text": "Quantum QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "Bao et al., ToSC 2019 (ePrint 2019/607)",
              "priorMetrics": "8/12-round quantum lift: T_Q ≈ 2^60",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^58.0), M_Q = 2^12 QRAQM",
              "oursNote": "Requires only 2^12 QRAQM",
              "deltaMain": "Low-memory 8-round bound T_Q = O~(2^58.0)",
              "deltaSub": "Also covers 7r-192 (2^54) and 8r-256 (2^52)",
              "isLive": false,
              "isLadder": false,
              "method": "Quantum MITM preimage attack in the QRAQM model pairing an automatically discovered 8-round low-memory MITM structure with nested amplitude amplification and a reversibly sorted QRAQM table.",
              "assumptions": "Standard FIPS-197 8/12-round AES-192, Davies–Meyer mode, QRAQM model.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "9/12-round reference: Degré et al., IACR CiC 2025 (ePrint 2025/2213) (T_Q = 2^60, M_Q = 2^24 QRAQM)"
            },
            {
              "code": "Q9",
              "key": "AES128_8R_PRE_QRAQM",
              "aesSize": "AES-128",
              "target": "AES-128 · 8/10 rounds",
              "setting": "DM / MMO Quantum Preimage (QRAQM)",
              "badges": [
                {
                  "text": "Quantum QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Standard FIPS-197",
                  "type": "slate"
                }
              ],
              "priorRef": "8/10 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^62.67), M_Q = 2^18.67 QRAQM (nested MNRS quantum walk)",
              "oursNote": "Below Grover's generic 2^64 bound",
              "deltaMain": "+1 round (to 8/10 rounds)",
              "deltaSub": "First 8-round AES-128 quantum preimage",
              "isLive": false,
              "isLadder": false,
              "method": "Quantum MITM preimage attack in the QRAQM model, compiling the 8-round classical MITM guess-and-determine structure into a nested MNRS quantum walk.",
              "assumptions": "Standard FIPS-197 8/10-round AES-128, DM / MMO mode, QRAQM model.",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Prior highest (7/10 rounds): Degré et al., IACR CiC 2025 (ePrint 2025/2213); Bao et al., EUROCRYPT 2021"
            },
            {
              "code": "Q12",
              "key": "AES128_7R_EM_QRAQM",
              "aesSize": "AES-128",
              "target": "AES-EM-128 · 7 rounds (Even-Mansour)",
              "setting": "Fixed Known-Key Single-Permutation Preimage (QRAQM)",
              "badges": [
                {
                  "text": "Quantum QRAQM",
                  "type": "quantum"
                },
                {
                  "text": "Fixed-Key Even-Mansour",
                  "type": ""
                }
              ],
              "priorRef": "7 rounds: No prior result",
              "priorMetrics": "",
              "priorNote": "",
              "oursMetrics": "T_Q = O~(2^60.0), M_Q = 2^8 QRAQM (2^12 B)",
              "oursNote": "Same family reaches O~(2^52.0) @ 2^24 QRAQM (2^28 B) for 6 rounds",
              "deltaMain": "Reaches the 7-round classical boundary (2^4× faster than Grover)",
              "deltaSub": "M_Q = 2^8 QRAQM (2^12 B)",
              "isLive": false,
              "isLadder": false,
              "method": "QRAQM quantum MITM preimage attack tailored to the fixed known-key AES-128 permutation, using asymmetric forward/backward degrees-of-freedom allocation and a 256-entry reversibly sorted QRAQM table.",
              "assumptions": "Model scope: given a fixed public-key AES-128 permutation P, finds a preimage of H(x) = P(x) ⊕ x (equivalently 1-KP Even–Mansour key recovery P(x ⊕ k) ⊕ k = y, i.e., the FAEST-EM setting; distinct from standard unknown-key AES).",
              "verifyPlan": [],
              "deltaTone": "theory",
              "priorSubNote": "Grover generic bound T_Q = 2^64; classical reference: Degré et al., IACR CiC 2025 (ePrint 2025/2213); Zhao et al., CRYPTO 2025 (ePrint 2026/598) (T = 2^112, M = 2^32)"
            }
          ]
        }
      ]
    }
  ]
};
