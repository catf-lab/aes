// Auto-generated & cryptographically verified against zero-import FIPS-197 + NIST SP 800-38D.
// 18 self-verifying concrete-instance entries (39 verified hex witnesses total).
window.CATF_INSTANCES_V2 = {
  "C1": {
    "code": "C1",
    "primitive": "AES-256",
    "rounds": 14,
    "modeEn": "Davies–Meyer (DM) Free-Start Collision",
    "modeZh": "Davies–Meyer (DM) 自由起始碰撞",
    "formula": "H(P, K) = AES-256(K, P) ⊕ P   [14r, last_mc = false]",
    "noteEn": "To our knowledge, the first verified concrete full-round (14/14-round) classical free-start collision for AES-256-DM—independently verified against FIPS-197 and OpenSSL (also collides if last_mc = true since ΔS₁₃ = 0).",
    "noteZh": "据我们所知，这是标准 AES-256-DM 首个经过验证的全轮（14/14 轮）经典实算自由起始碰撞实例，已通过零导入 FIPS-197 与 OpenSSL 独立复验（因 ΔS₁₃ = 0，对末轮含 MixColumns 变体亦同时成立）。",
    "witnesses": [
      {
        "id": "C1-W1",
        "labelEn": "Full-Round Instance",
        "labelZh": "全轮碰撞实例",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "cd22540936a76ec264b259a8965fb0cf"
          },
          {
            "key": "K0",
            "labelEn": "K0 (256-bit)",
            "labelZh": "K0 (256-bit)",
            "hex": "006135b6117a93061c998e75f97f385ecb607bcac6b3f2b32f77579dbb2f43bf"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "24225409dfa76ec28db259a87f5fb0cf"
          },
          {
            "key": "K1",
            "labelEn": "K1 (256-bit)",
            "labelZh": "K1 (256-bit)",
            "hex": "cafda90932e60fb9d60512cadae3a4e14c1d064dc6b3f2b3a80a2a1abb2f43bf"
          },
          {
            "key": "C0",
            "labelEn": "E(K0, P0)",
            "labelZh": "E(K0, P0)",
            "hex": "b2c9b098a7412a7789e1f0e9136656dc"
          },
          {
            "key": "C1",
            "labelEn": "E(K1, P1)",
            "labelZh": "E(K1, P1)",
            "hex": "5bc9b0984e412a7760e1f0e9fa6656dc"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "7febe49191e644b5ed53a9418539e613",
            "accent": true
          }
        ],
        "raw": {
          "code": "C1",
          "id": "C1-W1",
          "primitive": "AES-256",
          "rounds": 14,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "cd22540936a76ec264b259a8965fb0cf",
          "K0": "006135b6117a93061c998e75f97f385ecb607bcac6b3f2b32f77579dbb2f43bf",
          "P1": "24225409dfa76ec28db259a87f5fb0cf",
          "K1": "cafda90932e60fb9d60512cadae3a4e14c1d064dc6b3f2b3a80a2a1abb2f43bf",
          "C0": "b2c9b098a7412a7789e1f0e9136656dc",
          "C1": "5bc9b0984e412a7760e1f0e9fa6656dc",
          "H": "7febe49191e644b5ed53a9418539e613"
        }
      }
    ]
  },
  "C9": {
    "code": "C9",
    "primitive": "AES-256",
    "rounds": 12,
    "modeEn": "Full-Key Truncated MP Free-Start Collision",
    "modeZh": "全密钥截断 MP 自由起始碰撞",
    "formula": "H(K, M) = AES-256(K, M) ⊕ M ⊕ Trunc128(K)   [12r, last_mc = false]",
    "noteEn": "2 concrete 12-round collisions independently verified against FIPS-197.",
    "noteZh": "2 组 12 轮实算碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C9-W1",
        "labelEn": "Instance #1",
        "labelZh": "实例 #1",
        "fields": [
          {
            "key": "K0",
            "labelEn": "K0 (256-bit)",
            "labelZh": "K0 (256-bit)",
            "hex": "ac7f74f621749c86d98c222ed4db4032b83da5d0fc0a21090c9a5d5542dd6c5e"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "93e012a81ef6f2cbd9d069a4d42ae9e9"
          },
          {
            "key": "K1",
            "labelEn": "K1 (256-bit)",
            "labelZh": "K1 (256-bit)",
            "hex": "92afd605cf749c86095c80ddd4db40326576ee0d21416ad40c9a5d5542dd6c5e"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "4330b05b1ef6f2cbe700cb573a2ae9e9"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "3a0dd75ed61a3439c98d3470f9dd4993",
            "accent": true
          }
        ],
        "raw": {
          "code": "C9",
          "id": "C9-W1",
          "primitive": "AES-256",
          "rounds": 12,
          "last_mc": false,
          "mode": "MP-Trunc128-FS",
          "K0": "ac7f74f621749c86d98c222ed4db4032b83da5d0fc0a21090c9a5d5542dd6c5e",
          "M0": "93e012a81ef6f2cbd9d069a4d42ae9e9",
          "K1": "92afd605cf749c86095c80ddd4db40326576ee0d21416ad40c9a5d5542dd6c5e",
          "M1": "4330b05b1ef6f2cbe700cb573a2ae9e9",
          "C0": "0592b100e9985a74c9d17ffaf92ce048",
          "C1": "eb92b10007985a7427d17ffa172ce048",
          "H": "3a0dd75ed61a3439c98d3470f9dd4993"
        }
      },
      {
        "id": "C9-W2",
        "labelEn": "Instance #2",
        "labelZh": "实例 #2",
        "fields": [
          {
            "key": "K0",
            "labelEn": "K0 (256-bit)",
            "labelZh": "K0 (256-bit)",
            "hex": "fa7af113443dc8adac2b4ee75c797292d8796e1cd77eb50b59f830997f080eb0"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "fa54c8df7b8f7d184266b5275c17ec50"
          },
          {
            "key": "K1",
            "labelEn": "K1 (256-bit)",
            "labelZh": "K1 (256-bit)",
            "hex": "c4aa53e0aa3dc8ad7cfbec145c797292053225c10a35fed659f830997f080eb0"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "2a846a2c7b8f7d187cb617d4b217ec50"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "dbf7614eeeb2012e60b5b2245cb72dbd",
            "accent": true
          }
        ],
        "raw": {
          "code": "C9",
          "id": "C9-W2",
          "primitive": "AES-256",
          "rounds": 12,
          "last_mc": false,
          "mode": "MP-Trunc128-FS",
          "K0": "fa7af113443dc8adac2b4ee75c797292d8796e1cd77eb50b59f830997f080eb0",
          "M0": "fa54c8df7b8f7d184266b5275c17ec50",
          "K1": "c4aa53e0aa3dc8ad7cfbec145c797292053225c10a35fed659f830997f080eb0",
          "M1": "2a846a2c7b8f7d187cb617d4b217ec50",
          "C0": "dbd95882d100b49b8ef849e45cd9b37f",
          "C1": "35d958823f00b49b60f849e4b2d9b37f",
          "H": "dbf7614eeeb2012e60b5b2245cb72dbd"
        }
      }
    ]
  },
  "C8": {
    "code": "C8",
    "primitive": "AES-256",
    "rounds": 9,
    "modeEn": "Zero-Padded MP Free-Start Collision",
    "modeZh": "零填充 MP 自由起始碰撞",
    "formula": "H(h, M) = AES-256(h || 0^128, M) ⊕ M ⊕ h   [9r, last_mc = false]",
    "noteEn": "3 concrete 9-round collisions independently verified against FIPS-197.",
    "noteZh": "3 组 9 轮实算碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C8-W1",
        "labelEn": "Instance #1",
        "labelZh": "实例 #1",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit CV, K0 = h0 || 0^128)",
            "labelZh": "h0 (128-bit CV，K0 = h0 || 0^128)",
            "hex": "31a361bd7829b1ce856d911974842209"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "3b52e73a51a1662970176207c2fd358a"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit CV, K1 = h1 || 0^128)",
            "labelZh": "h1 (128-bit CV，K1 = h1 || 0^128)",
            "hex": "f4a361bdbd29b1ce406d9119b1842209"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "fe52e73a94a16629b517620707fd358a"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "c37c5eafcf70500f8df27a58e98bc50a",
            "accent": true
          }
        ],
        "raw": {
          "code": "C8",
          "id": "C8-W1",
          "primitive": "AES-256",
          "rounds": 9,
          "last_mc": false,
          "mode": "MP-ZeroPad-FS",
          "h0": "31a361bd7829b1ce856d911974842209",
          "M0": "3b52e73a51a1662970176207c2fd358a",
          "h1": "f4a361bdbd29b1ce406d9119b1842209",
          "M1": "fe52e73a94a16629b517620707fd358a",
          "C0": "c98dd828e6f887e8788889465ff2d289",
          "C1": "c98dd828e6f887e8788889465ff2d289",
          "H": "c37c5eafcf70500f8df27a58e98bc50a"
        }
      },
      {
        "id": "C8-W2",
        "labelEn": "Instance #2",
        "labelZh": "实例 #2",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit CV, K0 = h0 || 0^128)",
            "labelZh": "h0 (128-bit CV，K0 = h0 || 0^128)",
            "hex": "1abec469eafad44eae7034cde6574789"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "3eacfcb32efc49ad7b657db657e98891"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit CV, K1 = h1 || 0^128)",
            "labelZh": "h1 (128-bit CV，K1 = h1 || 0^128)",
            "hex": "dfbec4692ffad44e6b7034cd23574789"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "fbacfcb3ebfc49adbe657db692e98891"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "e9a0986d22373376a9ce26a592465499",
            "accent": true
          }
        ],
        "raw": {
          "code": "C8",
          "id": "C8-W2",
          "primitive": "AES-256",
          "rounds": 9,
          "last_mc": false,
          "mode": "MP-ZeroPad-FS",
          "h0": "1abec469eafad44eae7034cde6574789",
          "M0": "3eacfcb32efc49ad7b657db657e98891",
          "h1": "dfbec4692ffad44e6b7034cd23574789",
          "M1": "fbacfcb3ebfc49adbe657db692e98891",
          "C0": "cdb2a0b7e631ae957cdb6fde23f89b81",
          "C1": "cdb2a0b7e631ae957cdb6fde23f89b81",
          "H": "e9a0986d22373376a9ce26a592465499"
        }
      },
      {
        "id": "C8-W3",
        "labelEn": "Instance #3",
        "labelZh": "实例 #3",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit CV, K0 = h0 || 0^128)",
            "labelZh": "h0 (128-bit CV，K0 = h0 || 0^128)",
            "hex": "bf3caccd70ca10e30bf25c697c678324"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "ddf804cb0f7e95ce4a2ebab613b6cb23"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit CV, K1 = h1 || 0^128)",
            "labelZh": "h1 (128-bit CV，K1 = h1 || 0^128)",
            "hex": "7a3caccdb5ca10e3cef25c69b9678324"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "18f804cbca7e95ce8f2ebab6d6b6cb23"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "88bf3f8499dbda26abad1af8de83bddd",
            "accent": true
          }
        ],
        "raw": {
          "code": "C8",
          "id": "C8-W3",
          "primitive": "AES-256",
          "rounds": 9,
          "last_mc": false,
          "mode": "MP-ZeroPad-FS",
          "h0": "bf3caccd70ca10e30bf25c697c678324",
          "M0": "ddf804cb0f7e95ce4a2ebab613b6cb23",
          "h1": "7a3caccdb5ca10e3cef25c69b9678324",
          "M1": "18f804cbca7e95ce8f2ebab6d6b6cb23",
          "C0": "ea7b9782e66f5f0bea71fc27b152f5da",
          "C1": "ea7b9782e66f5f0bea71fc27b152f5da",
          "H": "88bf3f8499dbda26abad1af8de83bddd"
        }
      }
    ]
  },
  "C3": {
    "code": "C3",
    "primitive": "AES-192",
    "rounds": 10,
    "modeEn": "Davies–Meyer (DM) Free-Start Collision",
    "modeZh": "Davies–Meyer (DM) 自由起始碰撞",
    "formula": "H(P, K) = AES-192(K, P) ⊕ P   [10r, last_mc = false]",
    "noteEn": "8 archived full hex instances shown below (+3 independent random-seed verification runs = 11 total collisions).",
    "noteZh": "展示已完整归档的 8 组十六进制实算实例（另含 3 次独立随机种子复现运行，共 11 组碰撞）。",
    "witnesses": [
      {
        "id": "C3-W1",
        "labelEn": "#1",
        "labelZh": "#1",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "7fbaf962a75825fe1f74e2231e99167e"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "cf4b363dc2a20aa4477fe6307be93fe2f8244e825762e2e7"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "c9e1a28f11037e13a92fb9cea8c24d93"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "79106dd074f951498724bdddcdb2640f8e244e825762e2e7"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "ff6112b81abe8c659216c71f169d8cff",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W1",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "7fbaf962a75825fe1f74e2231e99167e",
          "K0": "cf4b363dc2a20aa4477fe6307be93fe2f8244e825762e2e7",
          "P1": "c9e1a28f11037e13a92fb9cea8c24d93",
          "K1": "79106dd074f951498724bdddcdb2640f8e244e825762e2e7",
          "C0": "80dbebdabde6a99b8d62253c08049a81",
          "C1": "3680b0370bbdf2763b397ed1be5fc16c",
          "H": "ff6112b81abe8c659216c71f169d8cff"
        }
      },
      {
        "id": "C3-W2",
        "labelEn": "#2",
        "labelZh": "#2",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "2ea5113b5c0e9777abbad7532e1ceae1"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "3ef1b8f06f7d7cda85d3f014b22fc2fd23dc89ab582160f7"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "98fe4ad6ea55cc9a1de18cbe9847b10c"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "88aae31dd92627374588abf90474991055dc89ab582160f7"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "68024034fb97ce0ec980161fa48cb129",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W2",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "2ea5113b5c0e9777abbad7532e1ceae1",
          "K0": "3ef1b8f06f7d7cda85d3f014b22fc2fd23dc89ab582160f7",
          "P1": "98fe4ad6ea55cc9a1de18cbe9847b10c",
          "K1": "88aae31dd92627374588abf90474991055dc89ab582160f7",
          "C0": "46a7510fa7995979623ac14c8a905bc8",
          "C1": "f0fc0ae211c20294d4619aa13ccb0025",
          "H": "68024034fb97ce0ec980161fa48cb129"
        }
      },
      {
        "id": "C3-W3",
        "labelEn": "#3",
        "labelZh": "#3",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "b22887c41e3ba1bb2f7d52b0bc5aa32a"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "ecaa5fb07a44be93013563fb219853286d3d963e6afa1d18"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "0473dc29a860fa569926095d0a01f8c7"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "5af1045dcc1fe57ec16e381697c308c51b3d963e6afa1d18"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "f2c12f2781b85ef8f259fbc36ba952a0",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W3",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "b22887c41e3ba1bb2f7d52b0bc5aa32a",
          "K0": "ecaa5fb07a44be93013563fb219853286d3d963e6afa1d18",
          "P1": "0473dc29a860fa569926095d0a01f8c7",
          "K1": "5af1045dcc1fe57ec16e381697c308c51b3d963e6afa1d18",
          "C0": "40e9a8e39f83ff43dd24a973d7f3f18a",
          "C1": "f6b2f30e29d8a4ae6b7ff29e61a8aa67",
          "H": "f2c12f2781b85ef8f259fbc36ba952a0"
        }
      },
      {
        "id": "C3-W4",
        "labelEn": "#4",
        "labelZh": "#4",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "ead5f5f0caf92e9d0c2a9bfb9649cb21"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "757e6eadf2a0dc81225f0e60402fbbe411d99f224d8a02e0"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "5c8eae1d7ca27570ba71c016201290cc"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "c325354044fb876ce204558df674e00967d99f224d8a02e0"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "cdf225c53069bd4b6b1988f8305864dc",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W4",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "ead5f5f0caf92e9d0c2a9bfb9649cb21",
          "K0": "757e6eadf2a0dc81225f0e60402fbbe411d99f224d8a02e0",
          "P1": "5c8eae1d7ca27570ba71c016201290cc",
          "K1": "c325354044fb876ce204558df674e00967d99f224d8a02e0",
          "C0": "2727d035fa9093d667331303a611affd",
          "C1": "917c8bd84ccbc83bd16848ee104af410",
          "H": "cdf225c53069bd4b6b1988f8305864dc"
        }
      },
      {
        "id": "C3-W5",
        "labelEn": "#5",
        "labelZh": "#5",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "3397edb47d609b4b06a12e064ff5933c"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "5974b55b8b0b108f28981c239cda922a974fa4df0e21d321"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "85ccb659cb3bc0a6b0fa75ebf9aec8d1"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "ef2feeb63d504b62e8c347ce2a81c9c7e14fa4df0e21d321"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "d00821ee39bd877f6f36e48f8738c44b",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W5",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "3397edb47d609b4b06a12e064ff5933c",
          "K0": "5974b55b8b0b108f28981c239cda922a974fa4df0e21d321",
          "P1": "85ccb659cb3bc0a6b0fa75ebf9aec8d1",
          "K1": "ef2feeb63d504b62e8c347ce2a81c9c7e14fa4df0e21d321",
          "C0": "e39fcc5a44dd1c346997ca89c8cd5777",
          "C1": "55c497b7f28647d9dfcc91647e960c9a",
          "H": "d00821ee39bd877f6f36e48f8738c44b"
        }
      },
      {
        "id": "C3-W6",
        "labelEn": "#6",
        "labelZh": "#6",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "61160485e30c402f3c95d0590706e2e2"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "78e12f00205a8e1a4ac42acfa0d21467c1833182294cd78f"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "d74d5f6855571bc28ace8bb4b15db90f"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "ceba74ed9601d5f78a9f712216894f8ab7833182294cd78f"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "24c830f405862b5937fb341a51fc7b25",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W6",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "61160485e30c402f3c95d0590706e2e2",
          "K0": "78e12f00205a8e1a4ac42acfa0d21467c1833182294cd78f",
          "P1": "d74d5f6855571bc28ace8bb4b15db90f",
          "K1": "ceba74ed9601d5f78a9f712216894f8ab7833182294cd78f",
          "C0": "45de3471e68a6b760b6ee44356fa99c7",
          "C1": "f3856f9c50d1309bbd35bfaee0a1c22a",
          "H": "24c830f405862b5937fb341a51fc7b25"
        }
      },
      {
        "id": "C3-W7",
        "labelEn": "#7",
        "labelZh": "#7",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "ea32db358ae1caa86416e0831965ea1e"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "a1529e2ff2c55b4d3c7e4efdebd9dfea7c9c0ad6d4cb01bb"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "5c6980d83cba9145d24dbb6eaf3eb1f3"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "1709c5c2449e00a0fc2515105d8284070a9c0ad6d4cb01bb"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "7a15d80a4f44158a238eb1877ea7e7dd",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W7",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "ea32db358ae1caa86416e0831965ea1e",
          "K0": "a1529e2ff2c55b4d3c7e4efdebd9dfea7c9c0ad6d4cb01bb",
          "P1": "5c6980d83cba9145d24dbb6eaf3eb1f3",
          "K1": "1709c5c2449e00a0fc2515105d8284070a9c0ad6d4cb01bb",
          "C0": "9027033fc5a5df224798510467c20dc3",
          "C1": "267c58d273fe84cff1c30ae9d199562e",
          "H": "7a15d80a4f44158a238eb1877ea7e7dd"
        }
      },
      {
        "id": "C3-W8",
        "labelEn": "#8",
        "labelZh": "#8",
        "fields": [
          {
            "key": "P0",
            "labelEn": "P0 (128-bit)",
            "labelZh": "P0 (128-bit)",
            "hex": "2eb5eba4dcf340158a7d89771208d4d0"
          },
          {
            "key": "K0",
            "labelEn": "K0 (192-bit)",
            "labelZh": "K0 (192-bit)",
            "hex": "49d77f0ad48e25cf8afeb5fd3a07e35de5f49fcfec79e2c6"
          },
          {
            "key": "P1",
            "labelEn": "P1 (128-bit)",
            "labelZh": "P1 (128-bit)",
            "hex": "98eeb0496aa81bf83c26d29aa4538f3d"
          },
          {
            "key": "K1",
            "labelEn": "K1 (192-bit)",
            "labelZh": "K1 (192-bit)",
            "hex": "ff8c24e762d57e224aa5ee108c5cb8b093f49fcfec79e2c6"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, P) ⊕ P",
            "labelZh": "碰撞哈希 H = E(K, P) ⊕ P",
            "hex": "3f24961d67ebb4fd9149700bc5f09cad",
            "accent": true
          }
        ],
        "raw": {
          "code": "C3",
          "id": "C3-W8",
          "primitive": "AES-192",
          "rounds": 10,
          "last_mc": false,
          "mode": "DM-FS",
          "P0": "2eb5eba4dcf340158a7d89771208d4d0",
          "K0": "49d77f0ad48e25cf8afeb5fd3a07e35de5f49fcfec79e2c6",
          "P1": "98eeb0496aa81bf83c26d29aa4538f3d",
          "K1": "ff8c24e762d57e224aa5ee108c5cb8b093f49fcfec79e2c6",
          "C0": "11917db9bb18f4e81b34f97cd7f8487d",
          "C1": "a7ca26540d43af05ad6fa29161a31390",
          "H": "3f24961d67ebb4fd9149700bc5f09cad"
        }
      }
    ]
  },
  "C5": {
    "code": "C5",
    "primitive": "AES-128",
    "rounds": 7,
    "modeEn": "MMO / MP Free-Start Collision",
    "modeZh": "MMO / MP 自由起始碰撞",
    "formula": "MP: E(h, M) ⊕ M ⊕ h  |  MMO: E(h, M) ⊕ M   [AES-128, 7r, last_mc = false]",
    "noteEn": "2 concrete 7-round MP FS collisions and 1 concrete 7-round MMO FS collision, independently verified against FIPS-197.",
    "noteZh": "包含 2 组 7 轮 MP FS 与 1 组 7 轮 MMO FS 完整实算碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C5-MP-W1",
        "labelEn": "MP #1",
        "labelZh": "MP #1",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit key, MP)",
            "labelZh": "h0 (128-bit 密钥，MP)",
            "hex": "d23014bcdabbe428d3a5581e23cb9d04"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "b07a0d62dbda14604571041fbc6988ed"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit key, MP)",
            "labelZh": "h1 (128-bit 密钥，MP)",
            "hex": "ec09141dda82e489d39c581e23f29d04"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "8e430dc3dbe314c14548041fbcfc88ed"
          },
          {
            "key": "H",
            "labelEn": "Digest H (MP)",
            "labelZh": "碰撞哈希 H (MP)",
            "hex": "a18e67ac6592bcf1fc5d15bb259483a3",
            "accent": true
          }
        ],
        "raw": {
          "code": "C5",
          "id": "C5-MP-W1",
          "primitive": "AES-128",
          "rounds": 7,
          "last_mc": false,
          "mode": "MP-FS",
          "h0": "d23014bcdabbe428d3a5581e23cb9d04",
          "M0": "b07a0d62dbda14604571041fbc6988ed",
          "h1": "ec09141dda82e489d39c581e23f29d04",
          "M1": "8e430dc3dbe314c14548041fbcfc88ed",
          "C0": "c3c47e7264f34cb96a8949baba36964a",
          "C1": "c3c47e7264f34cb96a8949baba9a964a",
          "H": "a18e67ac6592bcf1fc5d15bb259483a3"
        }
      },
      {
        "id": "C5-MP-W2",
        "labelEn": "MP #2",
        "labelZh": "MP #2",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit key, MP)",
            "labelZh": "h0 (128-bit 密钥，MP)",
            "hex": "2df4f1bde8ae6d383a4f7a802047d1a4"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "c999ac0e9518c2e41cffb1e4525d9e7d"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit key, MP)",
            "labelZh": "h1 (128-bit 密钥，MP)",
            "hex": "696af137e8306db23ad17a8020d9d1a4"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "8d07ac849586c26e1c61b1e4528a9e7d"
          },
          {
            "key": "H",
            "labelEn": "Digest H (MP)",
            "labelZh": "碰撞哈希 H (MP)",
            "hex": "95894d54482713e551435e7cef7f0cd3",
            "accent": true
          }
        ],
        "raw": {
          "code": "C5",
          "id": "C5-MP-W2",
          "primitive": "AES-128",
          "rounds": 7,
          "last_mc": false,
          "mode": "MP-FS",
          "h0": "2df4f1bde8ae6d383a4f7a802047d1a4",
          "M0": "c999ac0e9518c2e41cffb1e4525d9e7d",
          "h1": "696af137e8306db23ad17a8020d9d1a4",
          "M1": "8d07ac849586c26e1c61b1e4528a9e7d",
          "C0": "71e410e73591bc3977f395189d65430a",
          "C1": "71e410e73591bc3977f395189d2c430a",
          "H": "95894d54482713e551435e7cef7f0cd3"
        }
      },
      {
        "id": "C5-MMO-W1",
        "labelEn": "MMO #1",
        "labelZh": "MMO #1",
        "fields": [
          {
            "key": "h0",
            "labelEn": "h0 (128-bit key, MMO)",
            "labelZh": "h0 (128-bit 密钥，MMO)",
            "hex": "660b21a465a661061f74dea9a7d1eb83"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "8f18b1c2ec8ee6e45ce5bb26c33ff491"
          },
          {
            "key": "h1",
            "labelEn": "h1 (128-bit key, MMO)",
            "labelZh": "h1 (128-bit 密钥，MMO)",
            "hex": "666521b565c861171f74deb8a7d1eb92"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "8f18b1d3ec8ee6f55ce5bb00c33ff491"
          },
          {
            "key": "H",
            "labelEn": "Digest H (MMO)",
            "labelZh": "碰撞哈希 H (MMO)",
            "hex": "4a7ab2e9e5c2873b8a9f8a0da937225a",
            "accent": true
          }
        ],
        "raw": {
          "code": "C5",
          "id": "C5-MMO-W1",
          "primitive": "AES-128",
          "rounds": 7,
          "last_mc": false,
          "mode": "MMO-FS",
          "h0": "660b21a465a661061f74dea9a7d1eb83",
          "M0": "8f18b1c2ec8ee6e45ce5bb26c33ff491",
          "h1": "666521b565c861171f74deb8a7d1eb92",
          "M1": "8f18b1d3ec8ee6f55ce5bb00c33ff491",
          "C0": "c562032b094c61dfd67a312b6a08d6cb",
          "C1": "c562033a094c61ced67a310d6a08d6cb",
          "H": "4a7ab2e9e5c2873b8a9f8a0da937225a"
        }
      }
    ]
  },
  "C12": {
    "code": "C12",
    "primitive": "AES-256",
    "rounds": 11,
    "modeEn": "2-Block Standard Fixed-IV Davies–Meyer Collision",
    "modeZh": "双块标准固定 IV Davies–Meyer 碰撞",
    "formula": "H1 = AES-256(M1, IV) ⊕ IV;  H2 = AES-256(M2, H1) ⊕ H1   [11r, last_mc = false]",
    "noteEn": "2 concrete 2-block Fixed-IV collisions (Zero-IV and Benchmark-Const-IV), verified against FIPS-197.",
    "noteZh": "包含全零 IV 与基准常量 IV 两组完整双块固定 IV 碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C12-W1",
        "labelEn": "Zero-IV",
        "labelZh": "全零 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "00000000000000000000000000000000"
          },
          {
            "key": "M1_0",
            "labelEn": "Block-1 M1 (256-bit)",
            "labelZh": "块 1 消息 M1 (256-bit)",
            "hex": "6cb4d9ec000a4000571904d1f2af911a2764d320e630587ef620bd7b34bdcd27"
          },
          {
            "key": "M1_1",
            "labelEn": "Block-1 M1' (256-bit)",
            "labelZh": "块 1 消息 M1' (256-bit)",
            "hex": "834e235ceff0bab0571904d1f2af911a6215f8a75a4173f9f620bd7b34bdcd27"
          },
          {
            "key": "H1_0",
            "labelEn": "Intermediate H1",
            "labelZh": "中间链接值 H1",
            "hex": "8b9ca14d859bcfe3e592a9bb89284839"
          },
          {
            "key": "H1_1",
            "labelEn": "Intermediate H1'",
            "labelZh": "中间链接值 H1'",
            "hex": "729ca14d7c9bcfe31c92a9bb70284839"
          },
          {
            "key": "M2_0",
            "labelEn": "Block-2 M2 (256-bit)",
            "labelZh": "块 2 消息 M2 (256-bit)",
            "hex": "054a25be1dd7ebe33a9d45a5570e3cd3006011ccded3268e9b330831bac272f5"
          },
          {
            "key": "M2_1",
            "labelEn": "Block-2 M2' (256-bit)",
            "labelZh": "块 2 消息 M2' (256-bit)",
            "hex": "eab0df94f22d11c93a9d45a5570e3cd37ff1064a584231089b330831bac272f5"
          },
          {
            "key": "H2",
            "labelEn": "Final Digest H2",
            "labelZh": "最终碰撞哈希 H2",
            "hex": "c96addaefcfb73d3c2dd562b60ba10df",
            "accent": true
          }
        ],
        "raw": {
          "code": "C12",
          "id": "C12-W1",
          "iv_label": "ZERO-IV",
          "primitive": "AES-256",
          "rounds": 11,
          "last_mc": false,
          "mode": "DM-2Blk-FixedIV",
          "IV": "00000000000000000000000000000000",
          "M1_0": "6cb4d9ec000a4000571904d1f2af911a2764d320e630587ef620bd7b34bdcd27",
          "M1_1": "834e235ceff0bab0571904d1f2af911a6215f8a75a4173f9f620bd7b34bdcd27",
          "H1_0": "8b9ca14d859bcfe3e592a9bb89284839",
          "H1_1": "729ca14d7c9bcfe31c92a9bb70284839",
          "M2_0": "054a25be1dd7ebe33a9d45a5570e3cd3006011ccded3268e9b330831bac272f5",
          "M2_1": "eab0df94f22d11c93a9d45a5570e3cd37ff1064a584231089b330831bac272f5",
          "H2": "c96addaefcfb73d3c2dd562b60ba10df"
        }
      },
      {
        "id": "C12-W2",
        "labelEn": "Const-IV",
        "labelZh": "基准常量 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "768f7c37160b25070bc0782d061a0313"
          },
          {
            "key": "M1_0",
            "labelEn": "Block-1 M1 (256-bit)",
            "labelZh": "块 1 消息 M1 (256-bit)",
            "hex": "1a3ba587f9fb9fb7c6eb91a0604fe2b8c365a0bcba9b0faf31534987583b33c9"
          },
          {
            "key": "M1_1",
            "labelEn": "Block-1 M1' (256-bit)",
            "labelZh": "块 1 消息 M1' (256-bit)",
            "hex": "f5c15f3716016507c6eb91a0604fe2b886148b3b06ea242831534987583b33c9"
          },
          {
            "key": "H1_0",
            "labelEn": "Intermediate H1",
            "labelZh": "中间链接值 H1",
            "hex": "8702024605363e7125adad610a7c1f49"
          },
          {
            "key": "H1_1",
            "labelEn": "Intermediate H1'",
            "labelZh": "中间链接值 H1'",
            "hex": "7e020246fc363e71dcadad61f37c1f49"
          },
          {
            "key": "M2_0",
            "labelEn": "Block-2 M2 (256-bit)",
            "labelZh": "块 2 消息 M2 (256-bit)",
            "hex": "1f2e7cb58b7ae071fa697ab12d7fea6b6a12c69a6832a06640417c6cd4c06ef1"
          },
          {
            "key": "M2_1",
            "labelEn": "Block-2 M2' (256-bit)",
            "labelZh": "块 2 消息 M2' (256-bit)",
            "hex": "f0d4869f64801a5bfa697ab12d7fea6b1583d11ceea3b7e040417c6cd4c06ef1"
          },
          {
            "key": "H2",
            "labelEn": "Final Digest H2",
            "labelZh": "最终碰撞哈希 H2",
            "hex": "0447f76b1bc1fac13ec3f0ce315edc31",
            "accent": true
          }
        ],
        "raw": {
          "code": "C12",
          "id": "C12-W2",
          "iv_label": "BENCHMARK-CONST-IV",
          "primitive": "AES-256",
          "rounds": 11,
          "last_mc": false,
          "mode": "DM-2Blk-FixedIV",
          "IV": "768f7c37160b25070bc0782d061a0313",
          "M1_0": "1a3ba587f9fb9fb7c6eb91a0604fe2b8c365a0bcba9b0faf31534987583b33c9",
          "M1_1": "f5c15f3716016507c6eb91a0604fe2b886148b3b06ea242831534987583b33c9",
          "H1_0": "8702024605363e7125adad610a7c1f49",
          "H1_1": "7e020246fc363e71dcadad61f37c1f49",
          "M2_0": "1f2e7cb58b7ae071fa697ab12d7fea6b6a12c69a6832a06640417c6cd4c06ef1",
          "M2_1": "f0d4869f64801a5bfa697ab12d7fea6b1583d11ceea3b7e040417c6cd4c06ef1",
          "H2": "0447f76b1bc1fac13ec3f0ce315edc31"
        }
      }
    ]
  },
  "C15": {
    "code": "C15",
    "primitive": "AES-256",
    "rounds": 7,
    "modeEn": "1-Block Standard Fixed-IV Davies–Meyer Collision",
    "modeZh": "单块标准固定 IV Davies–Meyer 碰撞",
    "formula": "H(IV, K) = AES-256(K, IV) ⊕ IV   [7r, last_mc = false]",
    "noteEn": "4 archived full hex instances shown below (+3 independent random-seed verification runs = 7 total collisions).",
    "noteZh": "展示已完整归档的 4 组十六进制实算实例（另含 3 次独立随机种子复现运行，共 7 组碰撞）。",
    "witnesses": [
      {
        "id": "C15-W1",
        "labelEn": "#1 (Std-IV)",
        "labelZh": "#1 (标准测试 IV)",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "0123456789abcdeffedcba9876543210"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (256-bit)",
            "labelZh": "消息 M0 / K0 (256-bit)",
            "hex": "b7e2e6301f0fbe2db753b447b991941ac994f4eeff8c1939400c7585c6d40515"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (256-bit)",
            "labelZh": "消息 M1 / K1 (256-bit)",
            "hex": "48e2e6301f0fbe2d4853b447b991941ac994f4eeff8c1939400c7585c6d40515"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "b3cc34773855d917c8c8789c85b44e1e",
            "accent": true
          }
        ],
        "raw": {
          "code": "C15",
          "id": "C15-W1",
          "iv_label": "STANDARD-TEST-IV",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "0123456789abcdeffedcba9876543210",
          "K0": "b7e2e6301f0fbe2db753b447b991941ac994f4eeff8c1939400c7585c6d40515",
          "K1": "48e2e6301f0fbe2d4853b447b991941ac994f4eeff8c1939400c7585c6d40515",
          "H": "b3cc34773855d917c8c8789c85b44e1e"
        }
      },
      {
        "id": "C15-W2",
        "labelEn": "#2 (Std-IV)",
        "labelZh": "#2 (标准测试 IV)",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "0123456789abcdeffedcba9876543210"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (256-bit)",
            "labelZh": "消息 M0 / K0 (256-bit)",
            "hex": "fe24bdae2a8553a8fea08b4e7aaf1fcd2be23430e8efeb989c6cc90e862149d2"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (256-bit)",
            "labelZh": "消息 M1 / K1 (256-bit)",
            "hex": "0124bdae2a8553a801a08b4e7aaf1fcd2be23430e8efeb989c6cc90e862149d2"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "9d5c4511ae8aec748148b797340aee81",
            "accent": true
          }
        ],
        "raw": {
          "code": "C15",
          "id": "C15-W2",
          "iv_label": "STANDARD-TEST-IV",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "0123456789abcdeffedcba9876543210",
          "K0": "fe24bdae2a8553a8fea08b4e7aaf1fcd2be23430e8efeb989c6cc90e862149d2",
          "K1": "0124bdae2a8553a801a08b4e7aaf1fcd2be23430e8efeb989c6cc90e862149d2",
          "H": "9d5c4511ae8aec748148b797340aee81"
        }
      },
      {
        "id": "C15-W3",
        "labelEn": "#3 (Zero-IV)",
        "labelZh": "#3 (全零 IV)",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "00000000000000000000000000000000"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (256-bit)",
            "labelZh": "消息 M0 / K0 (256-bit)",
            "hex": "494f65476438a19600d591372fd0797ad5fbad3d0465730c88538598bccd2600"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (256-bit)",
            "labelZh": "消息 M1 / K1 (256-bit)",
            "hex": "b64f65476438a196ffd591372fd0797ad5fbad3d0465730c88538598bccd2600"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "2e98a7410a0cbfc8ac1d5142419bd10e",
            "accent": true
          }
        ],
        "raw": {
          "code": "C15",
          "id": "C15-W3",
          "iv_label": "ZERO-IV",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "00000000000000000000000000000000",
          "K0": "494f65476438a19600d591372fd0797ad5fbad3d0465730c88538598bccd2600",
          "K1": "b64f65476438a196ffd591372fd0797ad5fbad3d0465730c88538598bccd2600",
          "H": "2e98a7410a0cbfc8ac1d5142419bd10e"
        }
      },
      {
        "id": "C15-W4",
        "labelEn": "#4 (Zero-IV)",
        "labelZh": "#4 (全零 IV)",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "00000000000000000000000000000000"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (256-bit)",
            "labelZh": "消息 M0 / K0 (256-bit)",
            "hex": "b65f044462555925ff044f8bffb518ebd259cde614921ce5a0ccbb3a62148ffd"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (256-bit)",
            "labelZh": "消息 M1 / K1 (256-bit)",
            "hex": "495f04446255592500044f8bffb518ebd259cde614921ce5a0ccbb3a62148ffd"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "d29105ebfe8e1dbe8c5a3eaf9a196a0e",
            "accent": true
          }
        ],
        "raw": {
          "code": "C15",
          "id": "C15-W4",
          "iv_label": "ZERO-IV",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "00000000000000000000000000000000",
          "K0": "b65f044462555925ff044f8bffb518ebd259cde614921ce5a0ccbb3a62148ffd",
          "K1": "495f04446255592500044f8bffb518ebd259cde614921ce5a0ccbb3a62148ffd",
          "H": "d29105ebfe8e1dbe8c5a3eaf9a196a0e"
        }
      }
    ]
  },
  "C18": {
    "code": "C18",
    "primitive": "AES-192",
    "rounds": 8,
    "modeEn": "2-Block Standard Fixed-IV Davies–Meyer Collision",
    "modeZh": "双块标准固定 IV Davies–Meyer 碰撞",
    "formula": "H1 = AES-192(M1, IV) ⊕ IV;  H2 = AES-192(M2, H1) ⊕ H1   [8r, last_mc = false]",
    "noteEn": "2 archived dual-IV full hex instances shown below (+3 independent random-IV seed runs = 5 total collisions).",
    "noteZh": "展示已完整归档的 2 组双固定 IV 十六进制实算实例（另含 3 次独立随机 IV 种子运行，共 5 组碰撞）。",
    "witnesses": [
      {
        "id": "C18-W1",
        "labelEn": "Zero-IV",
        "labelZh": "全零 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "00000000000000000000000000000000"
          },
          {
            "key": "M1_0",
            "labelEn": "Block-1 M1 (192-bit)",
            "labelZh": "块 1 消息 M1 (192-bit)",
            "hex": "97717ae0dfa9f368b3b8d564aa61235b290e5a412ad6eb41"
          },
          {
            "key": "M1_1",
            "labelEn": "Block-1 M1' (192-bit)",
            "labelZh": "块 1 消息 M1' (192-bit)",
            "hex": "97fe0157bd98c268fbb8d564aa61235b4b3f6b1248e7da12"
          },
          {
            "key": "H1_0",
            "labelEn": "Intermediate H1",
            "labelZh": "中间链接值 H1",
            "hex": "500712b7a90561a677b5d3ff34216735"
          },
          {
            "key": "H1_1",
            "labelEn": "Intermediate H1'",
            "labelZh": "中间链接值 H1'",
            "hex": "180712b7e10561a63fb5d3ff7c216735"
          },
          {
            "key": "M2_0",
            "labelEn": "Block-2 M2 (192-bit)",
            "labelZh": "块 2 消息 M2 (192-bit)",
            "hex": "94e7db50b65d93919228252789da13ab39fba667bab9000c"
          },
          {
            "key": "M2_1",
            "labelEn": "Block-2 M2' (192-bit)",
            "labelZh": "块 2 消息 M2' (192-bit)",
            "hex": "6472dbc5d46ca291da28252789da13ab5bca9734d888315f"
          },
          {
            "key": "H2",
            "labelEn": "Final Digest H2",
            "labelZh": "最终碰撞哈希 H2",
            "hex": "cd08ddb1e4f893c1695fa160c303424e",
            "accent": true
          }
        ],
        "raw": {
          "code": "C18",
          "id": "C18-W1",
          "iv_label": "ZERO-IV",
          "primitive": "AES-192",
          "rounds": 8,
          "last_mc": false,
          "mode": "DM-2Blk-FixedIV",
          "IV": "00000000000000000000000000000000",
          "M1_0": "97717ae0dfa9f368b3b8d564aa61235b290e5a412ad6eb41",
          "M1_1": "97fe0157bd98c268fbb8d564aa61235b4b3f6b1248e7da12",
          "H1_0": "500712b7a90561a677b5d3ff34216735",
          "H1_1": "180712b7e10561a63fb5d3ff7c216735",
          "M2_0": "94e7db50b65d93919228252789da13ab39fba667bab9000c",
          "M2_1": "6472dbc5d46ca291da28252789da13ab5bca9734d888315f",
          "H2": "cd08ddb1e4f893c1695fa160c303424e"
        }
      },
      {
        "id": "C18-W2",
        "labelEn": "Const-IV",
        "labelZh": "基准常量 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "a55e6135f9fc9af0fe0d9289f96192e5"
          },
          {
            "key": "M1_0",
            "labelEn": "Block-1 M1 (192-bit)",
            "labelZh": "块 1 消息 M1 (192-bit)",
            "hex": "807513fbbe557ac04d8039ea640ca3538085b6cac5d6e9cd"
          },
          {
            "key": "M1_1",
            "labelEn": "Block-1 M1' (192-bit)",
            "labelZh": "块 1 消息 M1' (192-bit)",
            "hex": "803b9401dc644bc0058039ea640ca353e2b48799a7e7d89e"
          },
          {
            "key": "H1_0",
            "labelEn": "Intermediate H1",
            "labelZh": "中间链接值 H1",
            "hex": "021c78ef543763473fa07e8aa41f95c2"
          },
          {
            "key": "H1_1",
            "labelEn": "Intermediate H1'",
            "labelZh": "中间链接值 H1'",
            "hex": "4a1c78ef1c37634777a07e8aec1f95c2"
          },
          {
            "key": "M2_0",
            "labelEn": "Block-2 M2 (192-bit)",
            "labelZh": "块 2 消息 M2 (192-bit)",
            "hex": "1b0cfda1ef8d80f878ff743939ec7db21a326a53c727ea0c"
          },
          {
            "key": "M2_1",
            "labelEn": "Block-2 M2' (192-bit)",
            "labelZh": "块 2 消息 M2' (192-bit)",
            "hex": "f203fd618dbcb1f830ff743939ec7db278035b00a516db5f"
          },
          {
            "key": "H2",
            "labelEn": "Final Digest H2",
            "labelZh": "最终碰撞哈希 H2",
            "hex": "b5f91f2fba9b56b0570ffe9fbe415754",
            "accent": true
          }
        ],
        "raw": {
          "code": "C18",
          "id": "C18-W2",
          "iv_label": "BENCHMARK-CONST-IV",
          "primitive": "AES-192",
          "rounds": 8,
          "last_mc": false,
          "mode": "DM-2Blk-FixedIV",
          "IV": "a55e6135f9fc9af0fe0d9289f96192e5",
          "M1_0": "807513fbbe557ac04d8039ea640ca3538085b6cac5d6e9cd",
          "M1_1": "803b9401dc644bc0058039ea640ca353e2b48799a7e7d89e",
          "H1_0": "021c78ef543763473fa07e8aa41f95c2",
          "H1_1": "4a1c78ef1c37634777a07e8aec1f95c2",
          "M2_0": "1b0cfda1ef8d80f878ff743939ec7db21a326a53c727ea0c",
          "M2_1": "f203fd618dbcb1f830ff743939ec7db278035b00a516db5f",
          "H2": "b5f91f2fba9b56b0570ffe9fbe415754"
        }
      }
    ]
  },
  "C16": {
    "code": "C16",
    "primitive": "AES-192",
    "rounds": 6,
    "modeEn": "1-Block Standard Fixed-IV Davies–Meyer Collision",
    "modeZh": "单块标准固定 IV Davies–Meyer 碰撞",
    "formula": "H(IV, K) = AES-192(K, IV) ⊕ IV   [6r, last_mc = false]",
    "noteEn": "2 concrete 1-block Fixed-IV collisions (Benchmark-Const-IV and Zero-IV), independently verified against FIPS-197.",
    "noteZh": "包含基准常量 IV 与全零 IV 两组完整单块固定 IV 碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C16-W1",
        "labelEn": "Const-IV",
        "labelZh": "基准常量 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "d1898d97be92fe620fdf7cf06acb7cc4"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (192-bit)",
            "labelZh": "消息 M0 / K0 (192-bit)",
            "hex": "ff1e8b6a24e4d33029f8932df6892f3febec253603b19512"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (192-bit)",
            "labelZh": "消息 M1 / K1 (192-bit)",
            "hex": "f8c28b6ad738d330da24932d05892f3febec2536036d9512"
          },
          {
            "key": "C",
            "labelEn": "Shared E(K, IV)",
            "labelZh": "共同密文 E(K, IV)",
            "hex": "7e174988272918741b850c8577d0e737"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "af9ec41f99bbe616145a70751d1b9bf3",
            "accent": true
          }
        ],
        "raw": {
          "code": "C16",
          "id": "C16-W1",
          "iv_label": "BENCHMARK-CONST-IV",
          "primitive": "AES-192",
          "rounds": 6,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "d1898d97be92fe620fdf7cf06acb7cc4",
          "K0": "ff1e8b6a24e4d33029f8932df6892f3febec253603b19512",
          "K1": "f8c28b6ad738d330da24932d05892f3febec2536036d9512",
          "C": "7e174988272918741b850c8577d0e737",
          "H": "af9ec41f99bbe616145a70751d1b9bf3"
        }
      },
      {
        "id": "C16-W2",
        "labelEn": "Zero-IV",
        "labelZh": "全零 IV",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Fixed IV (128-bit)",
            "labelZh": "固定 IV (128-bit)",
            "hex": "00000000000000000000000000000000"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (192-bit)",
            "labelZh": "消息 M0 / K0 (192-bit)",
            "hex": "d4951668696e24cd26276ac1c6cff6c8a8d4d9503d80dc93"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (192-bit)",
            "labelZh": "消息 M1 / K1 (192-bit)",
            "hex": "a04916689ab224cdd5fb6ac135cff6c8a8d4d9503d5cdc93"
          },
          {
            "key": "C",
            "labelEn": "Shared E(K, IV)",
            "labelZh": "共同密文 E(K, IV)",
            "hex": "31ca76662dfd3b3d0fd717d8478dd455"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "31ca76662dfd3b3d0fd717d8478dd455",
            "accent": true
          }
        ],
        "raw": {
          "code": "C16",
          "id": "C16-W2",
          "iv_label": "ZERO-IV",
          "primitive": "AES-192",
          "rounds": 6,
          "last_mc": false,
          "mode": "DM-1Blk-FixedIV",
          "IV": "00000000000000000000000000000000",
          "K0": "d4951668696e24cd26276ac1c6cff6c8a8d4d9503d80dc93",
          "K1": "a04916689ab224cdd5fb6ac135cff6c8a8d4d9503d5cdc93",
          "C": "31ca76662dfd3b3d0fd717d8478dd455",
          "H": "31ca76662dfd3b3d0fd717d8478dd455"
        }
      }
    ]
  },
  "C21": {
    "code": "C21",
    "primitive": "AES-256",
    "rounds": 12,
    "modeEn": "1-Block Davies–Meyer Semi-Free-Start Collision",
    "modeZh": "单块 Davies–Meyer 半自由起始碰撞",
    "formula": "H(IV, K) = AES-256(K, IV) ⊕ IV   [12r, shared IV, K0 ≠ K1, last_mc = false]",
    "noteEn": "1 concrete 12-round 1-block SFS collision independently verified against FIPS-197.",
    "noteZh": "1 组 12 轮单块半自由起始实算碰撞实例，已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C21-W1",
        "labelEn": "Instance #1",
        "labelZh": "实例 #1",
        "fields": [
          {
            "key": "IV",
            "labelEn": "Shared IV (128-bit)",
            "labelZh": "共享初始 IV (128-bit)",
            "hex": "9e9c776163536b37bd0f2d1edb7dad4b"
          },
          {
            "key": "K0",
            "labelEn": "M0 / K0 (256-bit)",
            "labelZh": "消息 M0 / K0 (256-bit)",
            "hex": "9e6374119e44f4ddbda86e0b01a02b83b8c57baf0e358374dd76f431b57a5835"
          },
          {
            "key": "K1",
            "labelEn": "M1 / K1 (256-bit)",
            "labelZh": "消息 M1 / K1 (256-bit)",
            "hex": "966374119e44f4ddb5a86e0b01a02b831e96285a0e3583747b25a7c4b57a5835"
          },
          {
            "key": "C",
            "labelEn": "Shared E(K, IV)",
            "labelZh": "共同密文 E(K, IV)",
            "hex": "58c8680e57b7be361a6a2241d6b05fa5"
          },
          {
            "key": "H",
            "labelEn": "Digest H = E(K, IV) ⊕ IV",
            "labelZh": "碰撞哈希 H = E(K, IV) ⊕ IV",
            "hex": "c6541f6f34e4d501a7650f5f0dcdf2ee",
            "accent": true
          }
        ],
        "raw": {
          "code": "C21",
          "id": "C21-W1",
          "primitive": "AES-256",
          "rounds": 12,
          "last_mc": false,
          "mode": "DM-1Blk-SFS",
          "IV": "9e9c776163536b37bd0f2d1edb7dad4b",
          "K0": "9e6374119e44f4ddbda86e0b01a02b83b8c57baf0e358374dd76f431b57a5835",
          "K1": "966374119e44f4ddb5a86e0b01a02b831e96285a0e3583747b25a7c4b57a5835",
          "C": "58c8680e57b7be361a6a2241d6b05fa5",
          "H": "c6541f6f34e4d501a7650f5f0dcdf2ee"
        }
      }
    ]
  },
  "C27": {
    "code": "C27",
    "primitive": "AES-256",
    "rounds": 7,
    "modeEn": "Zero-Padded MP Semi-Free-Start Collision",
    "modeZh": "零填充 MP 半自由起始碰撞",
    "formula": "H(h, M) = AES-256(h || 0^128, M) ⊕ M ⊕ h   [7r, shared h, M1 ≠ M2, last_mc = false]",
    "noteEn": "3 concrete 7-round zero-padded MP SFS collisions independently verified against FIPS-197.",
    "noteZh": "3 组 7 轮零填充 MP 半自由起始实算碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C27-W1",
        "labelEn": "Instance #1",
        "labelZh": "实例 #1",
        "fields": [
          {
            "key": "h0",
            "labelEn": "Shared h0 (128-bit CV, K = h0 || 0^128)",
            "labelZh": "共享 h0 (128-bit CV，K = h0 || 0^128)",
            "hex": "b92238f4e52ad6a3ff1eb32eea6e7629"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "84889a153f8dc1d79d58becf683c36ce"
          },
          {
            "key": "M2",
            "labelEn": "M2 (128-bit)",
            "labelZh": "M2 (128-bit)",
            "hex": "84889ada3f8dc1d79db7becf683c36ce"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "f804633a92bc9de2687d1081805a2963",
            "accent": true
          }
        ],
        "raw": {
          "code": "C27",
          "id": "C27-W1",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "MP-ZeroPad-SFS",
          "h0": "b92238f4e52ad6a3ff1eb32eea6e7629",
          "M1": "84889a153f8dc1d79d58becf683c36ce",
          "M2": "84889ada3f8dc1d79db7becf683c36ce",
          "H": "f804633a92bc9de2687d1081805a2963"
        }
      },
      {
        "id": "C27-W2",
        "labelEn": "Instance #2",
        "labelZh": "实例 #2",
        "fields": [
          {
            "key": "h0",
            "labelEn": "Shared h0 (128-bit CV, K = h0 || 0^128)",
            "labelZh": "共享 h0 (128-bit CV，K = h0 || 0^128)",
            "hex": "afb804b4ce22aa1bc78a2cfc8e291aba"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "01faea2bd5d21927e2cc48fd789ac899"
          },
          {
            "key": "M2",
            "labelEn": "M2 (128-bit)",
            "labelZh": "M2 (128-bit)",
            "hex": "01faea55d5d21927e24e48fd789ac899"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "c7359ac3895eb9318a009195760a345b",
            "accent": true
          }
        ],
        "raw": {
          "code": "C27",
          "id": "C27-W2",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "MP-ZeroPad-SFS",
          "h0": "afb804b4ce22aa1bc78a2cfc8e291aba",
          "M1": "01faea2bd5d21927e2cc48fd789ac899",
          "M2": "01faea55d5d21927e24e48fd789ac899",
          "H": "c7359ac3895eb9318a009195760a345b"
        }
      },
      {
        "id": "C27-W3",
        "labelEn": "Instance #3",
        "labelZh": "实例 #3",
        "fields": [
          {
            "key": "h0",
            "labelEn": "Shared h0 (128-bit CV, K = h0 || 0^128)",
            "labelZh": "共享 h0 (128-bit CV，K = h0 || 0^128)",
            "hex": "b0379106c4924e9288f57bf34d873f9d"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "a2c54a80cfc9f9c9db4ea88f552e9a06"
          },
          {
            "key": "M2",
            "labelEn": "M2 (128-bit)",
            "labelZh": "M2 (128-bit)",
            "hex": "a2c54ac7cfc9f9c9db81a88f552e9a06"
          },
          {
            "key": "H",
            "labelEn": "Digest H",
            "labelZh": "碰撞哈希 H",
            "hex": "963dfe2cd19eef089e7f0470504610fe",
            "accent": true
          }
        ],
        "raw": {
          "code": "C27",
          "id": "C27-W3",
          "primitive": "AES-256",
          "rounds": 7,
          "last_mc": false,
          "mode": "MP-ZeroPad-SFS",
          "h0": "b0379106c4924e9288f57bf34d873f9d",
          "M1": "a2c54a80cfc9f9c9db4ea88f552e9a06",
          "M2": "a2c54ac7cfc9f9c9db81a88f552e9a06",
          "H": "963dfe2cd19eef089e7f0470504610fe"
        }
      }
    ]
  },
  "C22": {
    "code": "C22",
    "primitive": "AES-192",
    "rounds": 8,
    "modeEn": "Same-Key MMO / MP Semi-Free-Start Collision",
    "modeZh": "同密钥 MMO / MP 半自由起始碰撞",
    "formula": "H_MMO(K, M) = AES-192(K, M) ⊕ M   [8r, shared 192-bit K, last_mc = false]",
    "noteEn": "2 concrete 8-round same-key SFS collisions independently verified against FIPS-197.",
    "noteZh": "2 组 8 轮同密钥半自由起始实算碰撞实例，均已通过零导入 FIPS-197 独立复验。",
    "witnesses": [
      {
        "id": "C22-W1",
        "labelEn": "Instance #1",
        "labelZh": "实例 #1",
        "fields": [
          {
            "key": "K",
            "labelEn": "Shared Key K (192-bit)",
            "labelZh": "共享密钥 K (192-bit)",
            "hex": "4c41c956fee833b3e448c6156be1c611446720fe3990f0c2"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "7ce1366421ab1580f1714d55248adc95"
          },
          {
            "key": "M2",
            "labelEn": "M2 (128-bit)",
            "labelZh": "M2 (128-bit)",
            "hex": "b0e1366421ab15e8f171cc5524addc95"
          },
          {
            "key": "H",
            "labelEn": "MMO Digest H = E(K, M) ⊕ M",
            "labelZh": "MMO 碰撞哈希 H = E(K, M) ⊕ M",
            "hex": "f8f73cd58d2942ba1331f8647201d6fe",
            "accent": true
          }
        ],
        "raw": {
          "code": "C22",
          "id": "C22-W1",
          "primitive": "AES-192",
          "rounds": 8,
          "last_mc": false,
          "mode": "MMO/MP-SameKey-SFS",
          "K": "4c41c956fee833b3e448c6156be1c611446720fe3990f0c2",
          "M1": "7ce1366421ab1580f1714d55248adc95",
          "M2": "b0e1366421ab15e8f171cc5524addc95",
          "H_MMO": "f8f73cd58d2942ba1331f8647201d6fe"
        }
      },
      {
        "id": "C22-W2",
        "labelEn": "Instance #2",
        "labelZh": "实例 #2",
        "fields": [
          {
            "key": "K",
            "labelEn": "Shared Key K (192-bit)",
            "labelZh": "共享密钥 K (192-bit)",
            "hex": "4d2398d4c21ded1a51c9354429271a1124d06e8d9716b6da"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "56b8d1d6756211fdb4efd85d794c90c1"
          },
          {
            "key": "M2",
            "labelEn": "M2 (128-bit)",
            "labelZh": "M2 (128-bit)",
            "hex": "09b8d1d67562115fb4efce5d796b90c1"
          },
          {
            "key": "H",
            "labelEn": "MMO Digest H = E(K, M) ⊕ M",
            "labelZh": "MMO 碰撞哈希 H = E(K, M) ⊕ M",
            "hex": "35b40d44ec3b2703224e1a3d543b79b7",
            "accent": true
          }
        ],
        "raw": {
          "code": "C22",
          "id": "C22-W2",
          "primitive": "AES-192",
          "rounds": 8,
          "last_mc": false,
          "mode": "MMO/MP-SameKey-SFS",
          "K": "4d2398d4c21ded1a51c9354429271a1124d06e8d9716b6da",
          "M1": "56b8d1d6756211fdb4efd85d794c90c1",
          "M2": "09b8d1d67562115fb4efce5d796b90c1",
          "H_MMO": "35b40d44ec3b2703224e1a3d543b79b7"
        }
      }
    ]
  },
  "C29": {
    "code": "C29",
    "primitive": "AES-128",
    "rounds": 7,
    "modeEn": "1-Block MMO / MP Semi-Free-Start Collision",
    "modeZh": "单块 MMO / MP 半自由起始碰撞",
    "formula": "H_MMO(h, M) = AES-128(h, M) ⊕ M  |  H_MP = H_MMO ⊕ h   [7r, shared h, last_mc = false]",
    "noteEn": "1 concrete 7-round SFS collision simultaneously valid for MMO and MP (+5 random-seed verification receipts).",
    "noteZh": "1 组同时满足 MMO 与 MP 模式的 7 轮单块半自由起始实算碰撞实例（另含 5 次独立随机种子校验回执）。",
    "witnesses": [
      {
        "id": "C29-W1",
        "labelEn": "Instance #1 (MMO & MP)",
        "labelZh": "实例 #1 (MMO & MP)",
        "fields": [
          {
            "key": "h0",
            "labelEn": "Shared h0 (128-bit key)",
            "labelZh": "共享 h0 (128-bit 密钥)",
            "hex": "e6a258951bcd97405498a29c1849b048"
          },
          {
            "key": "M0",
            "labelEn": "M0 (128-bit)",
            "labelZh": "M0 (128-bit)",
            "hex": "744f66bfab373c268caa48fd1392ec43"
          },
          {
            "key": "M1",
            "labelEn": "M1 (128-bit)",
            "labelZh": "M1 (128-bit)",
            "hex": "744f58bfab493c2679aa48fd1392ec85"
          },
          {
            "key": "H_MMO",
            "labelEn": "MMO Digest H_MMO",
            "labelZh": "MMO 碰撞哈希 H_MMO",
            "hex": "3d102489e576a25961134798d03b04b6",
            "accent": true
          },
          {
            "key": "H_MP",
            "labelEn": "MP Digest H_MP = H_MMO ⊕ h0",
            "labelZh": "MP 碰撞哈希 H_MP = H_MMO ⊕ h0",
            "hex": "dbb27c1cfebb3519358be504c872b4fe",
            "accent": true
          }
        ],
        "raw": {
          "code": "C29",
          "id": "C29-W1",
          "primitive": "AES-128",
          "rounds": 7,
          "last_mc": false,
          "mode": "MMO+MP-1Blk-SFS",
          "h0": "e6a258951bcd97405498a29c1849b048",
          "M0": "744f66bfab373c268caa48fd1392ec43",
          "M1": "744f58bfab493c2679aa48fd1392ec85",
          "H_MMO": "3d102489e576a25961134798d03b04b6",
          "H_MP": "dbb27c1cfebb3519358be504c872b4fe"
        }
      }
    ]
  },
  "G1": {
    "code": "G1",
    "primitive": "AES-128-GCM",
    "rounds": 7,
    "modeEn": "128-bit Zero-Padding Fix CMT-1/3/4 (N1 ≠ N2)",
    "modeZh": "128-bit 零填充修复 CMT-1/3/4（N1 ≠ N2）",
    "formula": "GCM(K1, N1, AAD, P1) = GCM(K2, N2, AAD, P2) = (C, T)   [AES-128, 7r, 0^128 prefix]",
    "noteEn": "1 concrete 7-round 2-block AES-128-GCM CMT-1/3/4 collision verified against FIPS-197 + NIST SP 800-38D.",
    "noteZh": "1 组 7 轮双块 AES-128-GCM CMT-1/3/4 实算碰撞实例，已通过零导入 FIPS-197 + NIST SP 800-38D 复验。",
    "witnesses": [
      {
        "id": "G1-W1",
        "labelEn": "GCM Collision Instance",
        "labelZh": "GCM 碰撞实例",
        "fields": [
          {
            "key": "K1",
            "labelEn": "Key K1 (128-bit)",
            "labelZh": "密钥 K1 (128-bit)",
            "hex": "8648eb0f79dad19c33c0170190098aba"
          },
          {
            "key": "K2",
            "labelEn": "Key K2 (128-bit)",
            "labelZh": "密钥 K2 (128-bit)",
            "hex": "4c422e0f3411149cea4d170190844fba"
          },
          {
            "key": "N1",
            "labelEn": "Nonce N1 (96-bit)",
            "labelZh": "Nonce N1 (96-bit)",
            "hex": "fe05aad1eea0ecabee61a884"
          },
          {
            "key": "N2",
            "labelEn": "Nonce N2 (96-bit)",
            "labelZh": "Nonce N2 (96-bit)",
            "hex": "945e2a33fe9e22aadb19de29"
          },
          {
            "key": "AAD",
            "labelEn": "AAD (empty)",
            "labelZh": "AAD（空）",
            "hex": "(empty)"
          },
          {
            "key": "P1",
            "labelEn": "Plaintext P1 (2 blocks, 0^128 prefix)",
            "labelZh": "明文 P1（2 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000570016c82b9cf23025afc7e5803f9fdf"
          },
          {
            "key": "P2",
            "labelEn": "Plaintext P2 (2 blocks, 0^128 prefix)",
            "labelZh": "明文 P2（2 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000e88ae57c4a33920f9407737526b30e3f"
          },
          {
            "key": "CT",
            "labelEn": "Shared Ciphertext C",
            "labelZh": "共同密文 C",
            "hex": "9e34897bb729e396aabb4c50cce0918ed5be4edc2b1b5ee7002b8528f4126d11",
            "accent": true
          },
          {
            "key": "TAG",
            "labelEn": "Shared Auth Tag T (128-bit)",
            "labelZh": "共同认证标签 TAG (128-bit)",
            "hex": "eb03cca894c3d250ae9f7f69fb54675d",
            "accent": true
          }
        ],
        "raw": {
          "code": "G1",
          "id": "G1-W1",
          "primitive": "AES-128-GCM",
          "rounds": 7,
          "last_mc": false,
          "K1": "8648eb0f79dad19c33c0170190098aba",
          "K2": "4c422e0f3411149cea4d170190844fba",
          "N1": "fe05aad1eea0ecabee61a884",
          "N2": "945e2a33fe9e22aadb19de29",
          "AAD": "",
          "P1": "00000000000000000000000000000000570016c82b9cf23025afc7e5803f9fdf",
          "P2": "00000000000000000000000000000000e88ae57c4a33920f9407737526b30e3f",
          "CT": "9e34897bb729e396aabb4c50cce0918ed5be4edc2b1b5ee7002b8528f4126d11",
          "TAG": "eb03cca894c3d250ae9f7f69fb54675d"
        }
      }
    ]
  },
  "G2": {
    "code": "G2",
    "primitive": "AES-128-GCM",
    "rounds": 6,
    "modeEn": "128-bit Zero-Padding Fix CMT-1/3/4 (N1 ≠ N2)",
    "modeZh": "128-bit 零填充修复 CMT-1/3/4（N1 ≠ N2）",
    "formula": "GCM(K1, N1, AAD, P1) = GCM(K2, N2, AAD, P2) = (C, T)   [AES-128, 6r, 0^128 prefix]",
    "noteEn": "1 concrete 6-round 2-block AES-128-GCM CMT-1/3/4 collision verified against FIPS-197 + NIST SP 800-38D.",
    "noteZh": "1 组 6 轮双块 AES-128-GCM CMT-1/3/4 实算碰撞实例，已通过零导入 FIPS-197 + NIST SP 800-38D 复验。",
    "witnesses": [
      {
        "id": "G2-W1",
        "labelEn": "GCM Collision Instance",
        "labelZh": "GCM 碰撞实例",
        "fields": [
          {
            "key": "K1",
            "labelEn": "Key K1 (128-bit)",
            "labelZh": "密钥 K1 (128-bit)",
            "hex": "dbf8740a04e19b49fcd157e3b6d69aec"
          },
          {
            "key": "K2",
            "labelEn": "Key K2 (128-bit)",
            "labelZh": "密钥 K2 (128-bit)",
            "hex": "ddf8b10a7ef89b49fc9d57e3b6cf5fec"
          },
          {
            "key": "N1",
            "labelEn": "Nonce N1 (96-bit)",
            "labelZh": "Nonce N1 (96-bit)",
            "hex": "da34b283a7aa2a862bcebcc3"
          },
          {
            "key": "N2",
            "labelEn": "Nonce N2 (96-bit)",
            "labelZh": "Nonce N2 (96-bit)",
            "hex": "e934da8dd4342ad53b1683c3"
          },
          {
            "key": "AAD",
            "labelEn": "AAD (empty)",
            "labelZh": "AAD（空）",
            "hex": "(empty)"
          },
          {
            "key": "P1",
            "labelEn": "Plaintext P1 (2 blocks, 0^128 prefix)",
            "labelZh": "明文 P1（2 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000e458d874d50ef3d102f94a52f88d79e7"
          },
          {
            "key": "P2",
            "labelEn": "Plaintext P2 (2 blocks, 0^128 prefix)",
            "labelZh": "明文 P2（2 块，含 0^128 零填充前缀）",
            "hex": "000000000000000000000000000000000c081729ffae37b5fef4d980596a4aef"
          },
          {
            "key": "CT",
            "labelEn": "Shared Ciphertext C",
            "labelZh": "共同密文 C",
            "hex": "7cd93c3d533f54c374da0268efb9742864d0913f8c1b5f31ed093a952cd393a7",
            "accent": true
          },
          {
            "key": "TAG",
            "labelEn": "Shared Auth Tag T (128-bit)",
            "labelZh": "共同认证标签 TAG (128-bit)",
            "hex": "9be32fdc469f8fc5391f7c70e7a29c67",
            "accent": true
          }
        ],
        "raw": {
          "code": "G2",
          "id": "G2-W1",
          "primitive": "AES-128-GCM",
          "rounds": 6,
          "last_mc": false,
          "K1": "dbf8740a04e19b49fcd157e3b6d69aec",
          "K2": "ddf8b10a7ef89b49fc9d57e3b6cf5fec",
          "N1": "da34b283a7aa2a862bcebcc3",
          "N2": "e934da8dd4342ad53b1683c3",
          "AAD": "",
          "P1": "00000000000000000000000000000000e458d874d50ef3d102f94a52f88d79e7",
          "P2": "000000000000000000000000000000000c081729ffae37b5fef4d980596a4aef",
          "CT": "7cd93c3d533f54c374da0268efb9742864d0913f8c1b5f31ed093a952cd393a7",
          "TAG": "9be32fdc469f8fc5391f7c70e7a29c67"
        }
      }
    ]
  },
  "G4": {
    "code": "G4",
    "primitive": "AES-256-GCM",
    "rounds": 7,
    "modeEn": "128-bit Zero-Padding Fix FROB + CMT (N1 = N2)",
    "modeZh": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
    "formula": "GCM(K1, N, AAD, P1) = GCM(K2, N, AAD, P2) = (C, T)   [AES-256, 7r, shared N, 0^128 prefix]",
    "noteEn": "1 concrete 7-round 3-block AES-256-GCM same-nonce FROB + CMT collision verified against FIPS-197 + NIST SP 800-38D.",
    "noteZh": "1 组 7 轮三块 AES-256-GCM 同 Nonce FROB + CMT 实算碰撞实例，已通过零导入 FIPS-197 + NIST SP 800-38D 复验。",
    "witnesses": [
      {
        "id": "G4-W1",
        "labelEn": "GCM Collision Instance",
        "labelZh": "GCM 碰撞实例",
        "fields": [
          {
            "key": "K1",
            "labelEn": "Key K1 (256-bit)",
            "labelZh": "密钥 K1 (256-bit)",
            "hex": "d23bdaf134beb1791fd9274ace06527fce8ea230bbb6e05d9e78192b4440e2c7"
          },
          {
            "key": "K2",
            "labelEn": "Key K2 (256-bit)",
            "labelZh": "密钥 K2 (256-bit)",
            "hex": "d2fe1ff1347bb1791fd9274ace06527fce8e6730bbb6e05d9e78dc2b4440e2c7"
          },
          {
            "key": "N",
            "labelEn": "Shared Nonce N (96-bit)",
            "labelZh": "共享 Nonce N (96-bit)",
            "hex": "ddfedab3eabe56ebf5cff313"
          },
          {
            "key": "AAD",
            "labelEn": "AAD (128-bit)",
            "labelZh": "AAD (128-bit)",
            "hex": "00000000000000000000000000000001"
          },
          {
            "key": "P1",
            "labelEn": "Plaintext P1 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P1（3 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000effef3165a61638cfc6e0164655f4a8b581381e3bf6498d08ecc964c4508ce37"
          },
          {
            "key": "P2",
            "labelEn": "Plaintext P2 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P2（3 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000d4f49d8a2c174aacebf083ff0f2aabb30123f419c8e0a3f347e936e659aa8400"
          },
          {
            "key": "CT",
            "labelEn": "Shared Ciphertext C",
            "labelZh": "共同密文 C",
            "hex": "4345c4d8ad1ebca28ceef7a6e9c22e984047ac9f629ba1e16d061ea081dcb34f00112233445566778899aabbccddeeff",
            "accent": true
          },
          {
            "key": "TAG",
            "labelEn": "Shared Auth Tag T (128-bit)",
            "labelZh": "共同认证标签 TAG (128-bit)",
            "hex": "3e59ba0a3803458a32cf5d18f40f21ed",
            "accent": true
          }
        ],
        "raw": {
          "code": "G4",
          "id": "G4-W1",
          "primitive": "AES-256-GCM",
          "rounds": 7,
          "last_mc": false,
          "K1": "d23bdaf134beb1791fd9274ace06527fce8ea230bbb6e05d9e78192b4440e2c7",
          "K2": "d2fe1ff1347bb1791fd9274ace06527fce8e6730bbb6e05d9e78dc2b4440e2c7",
          "N": "ddfedab3eabe56ebf5cff313",
          "AAD": "00000000000000000000000000000001",
          "P1": "00000000000000000000000000000000effef3165a61638cfc6e0164655f4a8b581381e3bf6498d08ecc964c4508ce37",
          "P2": "00000000000000000000000000000000d4f49d8a2c174aacebf083ff0f2aabb30123f419c8e0a3f347e936e659aa8400",
          "CT": "4345c4d8ad1ebca28ceef7a6e9c22e984047ac9f629ba1e16d061ea081dcb34f00112233445566778899aabbccddeeff",
          "TAG": "3e59ba0a3803458a32cf5d18f40f21ed"
        }
      }
    ]
  },
  "G5": {
    "code": "G5",
    "primitive": "AES-192-GCM",
    "rounds": 7,
    "modeEn": "128-bit Zero-Padding Fix FROB + CMT (N1 = N2)",
    "modeZh": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
    "formula": "GCM(K1, N, AAD, P1) = GCM(K2, N, AAD, P2) = (C, T)   [AES-192, 7r, shared N, 0^128 prefix]",
    "noteEn": "1 concrete 7-round 3-block AES-192-GCM same-nonce FROB + CMT collision verified against FIPS-197 + NIST SP 800-38D.",
    "noteZh": "1 组 7 轮三块 AES-192-GCM 同 Nonce FROB + CMT 实算碰撞实例，已通过零导入 FIPS-197 + NIST SP 800-38D 复验。",
    "witnesses": [
      {
        "id": "G5-W1",
        "labelEn": "GCM Collision Instance",
        "labelZh": "GCM 碰撞实例",
        "fields": [
          {
            "key": "K1",
            "labelEn": "Key K1 (192-bit)",
            "labelZh": "密钥 K1 (192-bit)",
            "hex": "6357777081fa5d799036864bb05cc2abf796ebe24f5fc570"
          },
          {
            "key": "K2",
            "labelEn": "Key K2 (192-bit)",
            "labelZh": "密钥 K2 (192-bit)",
            "hex": "6392777081fa98799036864bb05cc2abf796ebe24f5f0070"
          },
          {
            "key": "N",
            "labelEn": "Shared Nonce N (96-bit)",
            "labelZh": "共享 Nonce N (96-bit)",
            "hex": "1ba7e7577800ad2ca32ab1ba"
          },
          {
            "key": "AAD",
            "labelEn": "AAD (128-bit)",
            "labelZh": "AAD (128-bit)",
            "hex": "00000000000000000000000000000001"
          },
          {
            "key": "P1",
            "labelEn": "Plaintext P1 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P1（3 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000be40d8029e79bb19aa6569a55a4bd795e7885807e1092e589eb9fc2368218e74"
          },
          {
            "key": "P2",
            "labelEn": "Plaintext P2 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P2（3 块，含 0^128 零填充前缀）",
            "hex": "00000000000000000000000000000000c51534e25bdb846caa32b1912519c7a3de80936fec6b2bd0b325bd68ada118da"
          },
          {
            "key": "CT",
            "labelEn": "Shared Ciphertext C",
            "labelZh": "共同密文 C",
            "hex": "d2a60e495b0ace7c88aefc30470524bfa0618da3aabb3bd04fb54082c794b15900112233445566778899aabbccddeeff",
            "accent": true
          },
          {
            "key": "TAG",
            "labelEn": "Shared Auth Tag T (128-bit)",
            "labelZh": "共同认证标签 TAG (128-bit)",
            "hex": "aced12e7d2ad39bf79b6df92360d7bcd",
            "accent": true
          }
        ],
        "raw": {
          "code": "G5",
          "id": "G5-W1",
          "primitive": "AES-192-GCM",
          "rounds": 7,
          "last_mc": false,
          "K1": "6357777081fa5d799036864bb05cc2abf796ebe24f5fc570",
          "K2": "6392777081fa98799036864bb05cc2abf796ebe24f5f0070",
          "N": "1ba7e7577800ad2ca32ab1ba",
          "AAD": "00000000000000000000000000000001",
          "P1": "00000000000000000000000000000000be40d8029e79bb19aa6569a55a4bd795e7885807e1092e589eb9fc2368218e74",
          "P2": "00000000000000000000000000000000c51534e25bdb846caa32b1912519c7a3de80936fec6b2bd0b325bd68ada118da",
          "CT": "d2a60e495b0ace7c88aefc30470524bfa0618da3aabb3bd04fb54082c794b15900112233445566778899aabbccddeeff",
          "TAG": "aced12e7d2ad39bf79b6df92360d7bcd"
        }
      }
    ]
  },
  "G7": {
    "code": "G7",
    "primitive": "AES-128-GCM",
    "rounds": 5,
    "modeEn": "128-bit Zero-Padding Fix FROB + CMT (N1 = N2)",
    "modeZh": "128-bit 零填充修复 FROB + CMT（N1 = N2）",
    "formula": "GCM(K1, N, AAD, P1) = GCM(K2, N, AAD, P2) = (C, T)   [AES-128, 5r, shared N, 0^128 prefix]",
    "noteEn": "1 concrete 5-round 3-block AES-128-GCM same-nonce FROB + CMT collision verified against FIPS-197 + NIST SP 800-38D.",
    "noteZh": "1 组 5 轮三块 AES-128-GCM 同 Nonce FROB + CMT 实算碰撞实例，已通过零导入 FIPS-197 + NIST SP 800-38D 复验。",
    "witnesses": [
      {
        "id": "G7-W1",
        "labelEn": "GCM Collision Instance",
        "labelZh": "GCM 碰撞实例",
        "fields": [
          {
            "key": "K1",
            "labelEn": "Key K1 (128-bit)",
            "labelZh": "密钥 K1 (128-bit)",
            "hex": "f849198437e481df5e5dff42f5000d02"
          },
          {
            "key": "K2",
            "labelEn": "Key K2 (128-bit)",
            "labelZh": "密钥 K2 (128-bit)",
            "hex": "3d8cdc8437e444df5e5d3a42f5c50d02"
          },
          {
            "key": "N",
            "labelEn": "Shared Nonce N (96-bit)",
            "labelZh": "共享 Nonce N (96-bit)",
            "hex": "a28c75cdd231810b1a0ae294"
          },
          {
            "key": "AAD",
            "labelEn": "AAD (128-bit)",
            "labelZh": "AAD (128-bit)",
            "hex": "00000000000000000000000000000001"
          },
          {
            "key": "P1",
            "labelEn": "Plaintext P1 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P1（3 块，含 0^128 零填充前缀）",
            "hex": "0000000000000000000000000000000003c65ecdcdb855dcba8c235912cb564fb41af65cb4bb70485c48d77a3bef4135"
          },
          {
            "key": "P2",
            "labelEn": "Plaintext P2 (3 blocks, 0^128 prefix)",
            "labelZh": "明文 P2（3 块，含 0^128 零填充前缀）",
            "hex": "000000000000000000000000000000003f23bbe22438a3a7d621102b909c020ffa60ff42f654df452321070c7037ee5e"
          },
          {
            "key": "CT",
            "labelEn": "Shared Ciphertext C",
            "labelZh": "共同密文 C",
            "hex": "b517f06bbcca38ff392defb059344e1af52b809db0065a82a337b64fc1bdaba600112233445566778899aabbccddeeff",
            "accent": true
          },
          {
            "key": "TAG",
            "labelEn": "Shared Auth Tag T (128-bit)",
            "labelZh": "共同认证标签 TAG (128-bit)",
            "hex": "a7489b0a56ca792cf95fa413301b4c12",
            "accent": true
          }
        ],
        "raw": {
          "code": "G7",
          "id": "G7-W1",
          "primitive": "AES-128-GCM",
          "rounds": 5,
          "last_mc": false,
          "K1": "f849198437e481df5e5dff42f5000d02",
          "K2": "3d8cdc8437e444df5e5d3a42f5c50d02",
          "N": "a28c75cdd231810b1a0ae294",
          "AAD": "00000000000000000000000000000001",
          "P1": "0000000000000000000000000000000003c65ecdcdb855dcba8c235912cb564fb41af65cb4bb70485c48d77a3bef4135",
          "P2": "000000000000000000000000000000003f23bbe22438a3a7d621102b909c020ffa60ff42f654df452321070c7037ee5e",
          "CT": "b517f06bbcca38ff392defb059344e1af52b809db0065a82a337b64fc1bdaba600112233445566778899aabbccddeeff",
          "TAG": "a7489b0a56ca792cf95fa413301b4c12"
        }
      }
    ]
  }
};
