window.MARKET_TREND_DATA = {
  "dataDate": "2026-12-01",
  "generatedAt": "2026-12-01 15:00",
  "reportGeneratedAt": "2026-12-01 15:09",
  "isIntraday": false,
  "session": "postmarket",
  "sourceReport": "多空阶段_2026-12-01.xlsx",
  "sourcePath": "C:\\Users\\jiach\\多空趋势分析结果\\多空阶段_2026-12-01.xlsx",
  "sourceBrief": "assets/多空阶段简报_2026-12-01.pptx",
  "summary": "  AI硬件 · 近 7 个交易日（11-23 ~ 12-01）：多明显变多（+242 只）、空也在收（-235 只），可以慢慢介入｜多 25→267 只、空 236→1 只、空转多 57→62、多转空 12→0｜半导体 最明显：多 23→98 只、空 101→1 只",
  "overview": {
    "groups": 22,
    "uniqueStocks": 947,
    "positiveGroups": 20,
    "negativeGroups": 2,
    "positiveTransitions": 183,
    "negativeTransitions": 22
  },
  "phaseLegend": [
    {
      "phase": "空→多跳级",
      "description": "空头阶段直接进入多头，修复力度最强。",
      "tone": "lime"
    },
    {
      "phase": "转多兑现",
      "description": "空转多转成多头，净转多强度不低于 15。",
      "tone": "lime"
    },
    {
      "phase": "温和修复",
      "description": "净转多强度为正，但尚未达到转多兑现。",
      "tone": "amber"
    },
    {
      "phase": "结构分化",
      "description": "净转多强度为零，多空力量暂处平衡。",
      "tone": "amber"
    },
    {
      "phase": "结构承压",
      "description": "净转多强度为负，但尚未进入加速转空。",
      "tone": "cyan"
    },
    {
      "phase": "转空加速",
      "description": "净转多强度不高于 -15，风险集中释放。",
      "tone": "red"
    }
  ],
  "groups": [
    {
      "name": "MLCC",
      "date": "2026-12-01",
      "total": 14,
      "bull": 14,
      "turnBull": 0,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 9,
      "direct": 0,
      "positive": 9,
      "negative": 0,
      "bullPct": 100.0,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→14；空转多 9→0；多转空 0→0；空 0→0",
      "id": "mlcc",
      "code": "PASSIVE",
      "score": 80.0,
      "fulfilled": 9,
      "netBias": 14,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "9",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 14/14，空头 0；空转多候选 0，今日转多确认 9，反向转空 0。多 5→14；空转多 9→0；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 14,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 14,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 2,
          "turnBull": 12,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 14.29
        },
        {
          "date": "2026-11-30",
          "bull": 5,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 35.71
        },
        {
          "date": "2026-12-01",
          "total": 14,
          "bull": 14,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 100.0
        }
      ]
    },
    {
      "name": "存储",
      "date": "2026-12-01",
      "total": 11,
      "bull": 10,
      "turnBull": 1,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 8,
      "direct": 0,
      "positive": 8,
      "negative": 0,
      "bullPct": 90.91,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 2→10；空转多 9→1；多转空 0→0；空 0→0",
      "id": "storage",
      "code": "MEMORY",
      "score": 80.0,
      "fulfilled": 8,
      "netBias": 10,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "8",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/11，空头 0；空转多候选 1，今日转多确认 8，反向转空 0。多 2→10；空转多 9→1；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 10,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 0,
          "turnBull": 11,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-30",
          "bull": 2,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 18.18
        },
        {
          "date": "2026-12-01",
          "total": 11,
          "bull": 10,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 90.91
        }
      ]
    },
    {
      "name": "半导体上游",
      "date": "2026-12-01",
      "total": 49,
      "bull": 32,
      "turnBull": 17,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 19,
      "direct": 0,
      "positive": 19,
      "negative": 0,
      "bullPct": 65.31,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→32；空转多 36→17；多转空 0→0；空 0→0",
      "id": "semiconductor-upstream",
      "code": "SEMI MATERIALS",
      "score": 77.6,
      "fulfilled": 19,
      "netBias": 32,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "17",
      "setupCaption": "空转多候选",
      "confirmValue": "19",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 32/49，空头 0；空转多候选 17，今日转多确认 19，反向转空 0。多 13→32；空转多 36→17；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 6,
          "turnBull": 3,
          "turnBear": 2,
          "bear": 38,
          "bullPct": 12.24
        },
        {
          "date": "2026-11-24",
          "bull": 5,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 38,
          "bullPct": 10.2
        },
        {
          "date": "2026-11-25",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 4,
          "bear": 42,
          "bullPct": 6.12
        },
        {
          "date": "2026-11-26",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 2,
          "bear": 46,
          "bullPct": 2.04
        },
        {
          "date": "2026-11-27",
          "bull": 5,
          "turnBull": 42,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 10.2
        },
        {
          "date": "2026-11-30",
          "bull": 13,
          "turnBull": 36,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 26.53
        },
        {
          "date": "2026-12-01",
          "total": 49,
          "bull": 32,
          "turnBull": 17,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 65.31
        }
      ]
    },
    {
      "name": "光上游",
      "date": "2026-12-01",
      "total": 24,
      "bull": 19,
      "turnBull": 5,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 9,
      "direct": 0,
      "positive": 9,
      "negative": 0,
      "bullPct": 79.17,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 10→19；空转多 13→5；多转空 1→0；空 0→0",
      "id": "optics",
      "code": "OPTICS",
      "score": 75.0,
      "fulfilled": 9,
      "netBias": 19,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "9",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 19/24，空头 0；空转多候选 5，今日转多确认 9，反向转空 0。多 10→19；空转多 13→5；多转空 1→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 1,
          "bear": 20,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 18,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 1,
          "bear": 22,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 1,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 20,
          "bullPct": 4.17
        },
        {
          "date": "2026-11-27",
          "bull": 3,
          "turnBull": 20,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 12.5
        },
        {
          "date": "2026-11-30",
          "bull": 10,
          "turnBull": 13,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 41.67
        },
        {
          "date": "2026-12-01",
          "total": 24,
          "bull": 19,
          "turnBull": 5,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 79.17
        }
      ]
    },
    {
      "name": "半导体设备",
      "date": "2026-12-01",
      "total": 47,
      "bull": 32,
      "turnBull": 15,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 16,
      "direct": 0,
      "positive": 16,
      "negative": 0,
      "bullPct": 68.09,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 16→32；空转多 31→15；多转空 0→0；空 0→0",
      "id": "equipment",
      "code": "SEMI CAP",
      "score": 68.1,
      "fulfilled": 16,
      "netBias": 32,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "15",
      "setupCaption": "空转多候选",
      "confirmValue": "16",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 32/47，空头 0；空转多候选 15，今日转多确认 16，反向转空 0。多 16→32；空转多 31→15；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 9,
          "turnBull": 4,
          "turnBear": 4,
          "bear": 30,
          "bullPct": 19.15
        },
        {
          "date": "2026-11-24",
          "bull": 7,
          "turnBull": 3,
          "turnBear": 3,
          "bear": 34,
          "bullPct": 14.89
        },
        {
          "date": "2026-11-25",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 7,
          "bear": 39,
          "bullPct": 2.13
        },
        {
          "date": "2026-11-26",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 5,
          "bear": 41,
          "bullPct": 2.13
        },
        {
          "date": "2026-11-27",
          "bull": 6,
          "turnBull": 40,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 12.77
        },
        {
          "date": "2026-11-30",
          "bull": 16,
          "turnBull": 31,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 34.04
        },
        {
          "date": "2026-12-01",
          "total": 47,
          "bull": 32,
          "turnBull": 15,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 68.09
        }
      ]
    },
    {
      "name": "算力",
      "date": "2026-12-01",
      "total": 64,
      "bull": 45,
      "turnBull": 19,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 20,
      "direct": 0,
      "positive": 20,
      "negative": 0,
      "bullPct": 70.31,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 25→45；空转多 39→19；多转空 0→0；空 0→0",
      "id": "compute",
      "code": "COMPUTE",
      "score": 62.5,
      "fulfilled": 20,
      "netBias": 45,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "19",
      "setupCaption": "空转多候选",
      "confirmValue": "20",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 45/64，空头 0；空转多候选 19，今日转多确认 20，反向转空 0。多 25→45；空转多 39→19；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 9,
          "turnBull": 7,
          "turnBear": 4,
          "bear": 44,
          "bullPct": 14.06
        },
        {
          "date": "2026-11-24",
          "bull": 8,
          "turnBull": 9,
          "turnBear": 3,
          "bear": 44,
          "bullPct": 12.5
        },
        {
          "date": "2026-11-25",
          "bull": 6,
          "turnBull": 0,
          "turnBear": 6,
          "bear": 52,
          "bullPct": 9.38
        },
        {
          "date": "2026-11-26",
          "bull": 7,
          "turnBull": 3,
          "turnBear": 4,
          "bear": 50,
          "bullPct": 10.94
        },
        {
          "date": "2026-11-27",
          "bull": 13,
          "turnBull": 50,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 20.31
        },
        {
          "date": "2026-11-30",
          "bull": 25,
          "turnBull": 39,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 39.06
        },
        {
          "date": "2026-12-01",
          "total": 64,
          "bull": 45,
          "turnBull": 19,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 70.31
        }
      ]
    },
    {
      "name": "半导体芯片",
      "date": "2026-12-01",
      "total": 45,
      "bull": 34,
      "turnBull": 10,
      "turnBear": 0,
      "bear": 1,
      "newBull": 0,
      "confirm": 14,
      "direct": 0,
      "positive": 14,
      "negative": 0,
      "bullPct": 75.56,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 20→34；空转多 24→10；多转空 0→0；空 1→1",
      "id": "semiconductor",
      "code": "SEMICONDUCTOR",
      "score": 62.2,
      "fulfilled": 14,
      "netBias": 33,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "14",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 34/45，空头 1；空转多候选 10，今日转多确认 14，反向转空 0。多 20→34；空转多 24→10；多转空 0→0；空 1→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 8,
          "turnBull": 2,
          "turnBear": 2,
          "bear": 33,
          "bullPct": 17.78
        },
        {
          "date": "2026-11-24",
          "bull": 7,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 32,
          "bullPct": 15.56
        },
        {
          "date": "2026-11-25",
          "bull": 2,
          "turnBull": 1,
          "turnBear": 7,
          "bear": 35,
          "bullPct": 4.44
        },
        {
          "date": "2026-11-26",
          "bull": 2,
          "turnBull": 3,
          "turnBear": 3,
          "bear": 37,
          "bullPct": 4.44
        },
        {
          "date": "2026-11-27",
          "bull": 7,
          "turnBull": 38,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 15.56
        },
        {
          "date": "2026-11-30",
          "bull": 20,
          "turnBull": 24,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 44.44
        },
        {
          "date": "2026-12-01",
          "total": 45,
          "bull": 34,
          "turnBull": 10,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 75.56
        }
      ]
    },
    {
      "name": "金属矿业",
      "date": "2026-12-01",
      "total": 39,
      "bull": 10,
      "turnBull": 28,
      "turnBear": 0,
      "bear": 1,
      "newBull": 7,
      "confirm": 5,
      "direct": 0,
      "positive": 12,
      "negative": 1,
      "bullPct": 25.64,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→10；空转多 27→28；多转空 0→0；空 7→1",
      "id": "metal-mining",
      "code": "METAL MINING",
      "score": 41.0,
      "fulfilled": 5,
      "netBias": 9,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "28",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/39，空头 1；空转多候选 28，今日转多确认 5，反向转空 0。多 5→10；空转多 27→28；多转空 0→0；空 7→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 39,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 37,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 38,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 37,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 2,
          "turnBull": 31,
          "turnBear": 0,
          "bear": 6,
          "bullPct": 5.13
        },
        {
          "date": "2026-11-30",
          "bull": 5,
          "turnBull": 27,
          "turnBear": 0,
          "bear": 7,
          "bullPct": 12.82
        },
        {
          "date": "2026-12-01",
          "total": 39,
          "bull": 10,
          "turnBull": 28,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 25.64
        }
      ]
    },
    {
      "name": "商业航天",
      "date": "2026-12-01",
      "total": 46,
      "bull": 19,
      "turnBull": 27,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 9,
      "direct": 0,
      "positive": 9,
      "negative": 0,
      "bullPct": 41.3,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 10→19；空转多 36→27；多转空 0→0；空 0→0",
      "id": "aerospace",
      "code": "AEROSPACE",
      "score": 39.1,
      "fulfilled": 9,
      "netBias": 19,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "27",
      "setupCaption": "空转多候选",
      "confirmValue": "9",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 19/46，空头 0；空转多候选 27，今日转多确认 9，反向转空 0。多 10→19；空转多 36→27；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 45,
          "bullPct": 2.17
        },
        {
          "date": "2026-11-24",
          "bull": 1,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 44,
          "bullPct": 2.17
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 1,
          "bear": 44,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 40,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 1,
          "turnBull": 45,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 2.17
        },
        {
          "date": "2026-11-30",
          "bull": 10,
          "turnBull": 36,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 21.74
        },
        {
          "date": "2026-12-01",
          "total": 46,
          "bull": 19,
          "turnBull": 27,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 41.3
        }
      ]
    },
    {
      "name": "AIDC",
      "date": "2026-12-01",
      "total": 31,
      "bull": 21,
      "turnBull": 10,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 5,
      "direct": 0,
      "positive": 5,
      "negative": 0,
      "bullPct": 67.74,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 16→21；空转多 15→10；多转空 0→0；空 0→0",
      "id": "aidc",
      "code": "AIDC",
      "score": 32.3,
      "fulfilled": 5,
      "netBias": 21,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 21/31，空头 0；空转多候选 10，今日转多确认 5，反向转空 0。多 16→21；空转多 15→10；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 29,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 8,
          "turnBear": 0,
          "bear": 23,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 29,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 28,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 2,
          "turnBull": 28,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 6.45
        },
        {
          "date": "2026-11-30",
          "bull": 16,
          "turnBull": 15,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 51.61
        },
        {
          "date": "2026-12-01",
          "total": 31,
          "bull": 21,
          "turnBull": 10,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 67.74
        }
      ]
    },
    {
      "name": "PCB",
      "date": "2026-12-01",
      "total": 68,
      "bull": 63,
      "turnBull": 5,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 8,
      "direct": 0,
      "positive": 8,
      "negative": 0,
      "bullPct": 92.65,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 55→63；空转多 12→5；多转空 1→0；空 0→0",
      "id": "pcb",
      "code": "PCB",
      "score": 23.5,
      "fulfilled": 8,
      "netBias": 63,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "8",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 63/68，空头 0；空转多候选 5，今日转多确认 8，反向转空 0。多 55→63；空转多 12→5；多转空 1→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 2,
          "turnBull": 34,
          "turnBear": 2,
          "bear": 30,
          "bullPct": 2.94
        },
        {
          "date": "2026-11-24",
          "bull": 3,
          "turnBull": 38,
          "turnBear": 0,
          "bear": 27,
          "bullPct": 4.41
        },
        {
          "date": "2026-11-25",
          "bull": 3,
          "turnBull": 10,
          "turnBear": 5,
          "bear": 50,
          "bullPct": 4.41
        },
        {
          "date": "2026-11-26",
          "bull": 4,
          "turnBull": 17,
          "turnBear": 3,
          "bear": 44,
          "bullPct": 5.88
        },
        {
          "date": "2026-11-27",
          "bull": 27,
          "turnBull": 40,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 39.71
        },
        {
          "date": "2026-11-30",
          "bull": 55,
          "turnBull": 12,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 80.88
        },
        {
          "date": "2026-12-01",
          "total": 68,
          "bull": 63,
          "turnBull": 5,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 92.65
        }
      ]
    },
    {
      "name": "黄金白银",
      "date": "2026-12-01",
      "total": 22,
      "bull": 10,
      "turnBull": 10,
      "turnBear": 1,
      "bear": 1,
      "newBull": 0,
      "confirm": 3,
      "direct": 0,
      "positive": 3,
      "negative": 1,
      "bullPct": 45.45,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 9→10；空转多 12→10；多转空 0→1；空 1→1",
      "id": "黄金白银",
      "code": "黄金白银",
      "score": 22.7,
      "fulfilled": 3,
      "netBias": 9,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/22，空头 1；空转多候选 10，今日转多确认 3，反向转空 1。多 9→10；空转多 12→10；多转空 0→1；空 1→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 1,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 18,
          "bullPct": 4.55
        },
        {
          "date": "2026-11-24",
          "bull": 1,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 20,
          "bullPct": 4.55
        },
        {
          "date": "2026-11-25",
          "bull": 2,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 19,
          "bullPct": 9.09
        },
        {
          "date": "2026-11-26",
          "bull": 2,
          "turnBull": 5,
          "turnBear": 0,
          "bear": 15,
          "bullPct": 9.09
        },
        {
          "date": "2026-11-27",
          "bull": 5,
          "turnBull": 17,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 22.73
        },
        {
          "date": "2026-11-30",
          "bull": 9,
          "turnBull": 12,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 40.91
        },
        {
          "date": "2026-12-01",
          "total": 22,
          "bull": 10,
          "turnBull": 10,
          "turnBear": 1,
          "bear": 1,
          "bullPct": 45.45
        }
      ]
    },
    {
      "name": "固态锂电",
      "date": "2026-12-01",
      "total": 55,
      "bull": 2,
      "turnBull": 48,
      "turnBear": 0,
      "bear": 5,
      "newBull": 8,
      "confirm": 2,
      "direct": 0,
      "positive": 10,
      "negative": 0,
      "bullPct": 3.64,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 1→2；空转多 41→48；多转空 0→0；空 13→5",
      "id": "solid-state-battery",
      "code": "SOLID-STATE BATTERY",
      "score": 21.8,
      "fulfilled": 2,
      "netBias": -3,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "48",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/55，空头 5；空转多候选 48，今日转多确认 2，反向转空 0。多 1→2；空转多 41→48；多转空 0→0；空 13→5，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 1,
          "bear": 53,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 1,
          "bear": 54,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 55,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 55,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 0,
          "turnBull": 41,
          "turnBear": 0,
          "bear": 14,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-30",
          "bull": 1,
          "turnBull": 41,
          "turnBear": 0,
          "bear": 13,
          "bullPct": 1.82
        },
        {
          "date": "2026-12-01",
          "total": 55,
          "bull": 2,
          "turnBull": 48,
          "turnBear": 0,
          "bear": 5,
          "bullPct": 3.64
        }
      ]
    },
    {
      "name": "CPO",
      "date": "2026-12-01",
      "total": 47,
      "bull": 47,
      "turnBull": 0,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 5,
      "direct": 0,
      "positive": 5,
      "negative": 0,
      "bullPct": 100.0,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 42→47；空转多 5→0；多转空 0→0；空 0→0",
      "id": "cpo",
      "code": "CPO",
      "score": 21.3,
      "fulfilled": 5,
      "netBias": 47,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 47/47，空头 0；空转多候选 0，今日转多确认 5，反向转空 0。多 42→47；空转多 5→0；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 9,
          "turnBear": 1,
          "bear": 37,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 17,
          "turnBear": 0,
          "bear": 30,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 8,
          "turnBear": 0,
          "bear": 39,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 11,
          "turnBear": 0,
          "bear": 36,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 11,
          "turnBull": 36,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 23.4
        },
        {
          "date": "2026-11-30",
          "bull": 42,
          "turnBull": 5,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 89.36
        },
        {
          "date": "2026-12-01",
          "total": 47,
          "bull": 47,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 100.0
        }
      ]
    },
    {
      "name": "电力",
      "date": "2026-12-01",
      "total": 33,
      "bull": 8,
      "turnBull": 23,
      "turnBear": 0,
      "bear": 2,
      "newBull": 0,
      "confirm": 4,
      "direct": 0,
      "positive": 4,
      "negative": 1,
      "bullPct": 24.24,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 4→8；空转多 27→23；多转空 1→0；空 1→2",
      "id": "power",
      "code": "POWER",
      "score": 21.2,
      "fulfilled": 4,
      "netBias": 6,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "23",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/33，空头 2；空转多候选 23，今日转多确认 4，反向转空 0。多 4→8；空转多 27→23；多转空 1→0；空 1→2，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 1,
          "turnBull": 1,
          "turnBear": 2,
          "bear": 29,
          "bullPct": 3.03
        },
        {
          "date": "2026-11-24",
          "bull": 1,
          "turnBull": 3,
          "turnBear": 2,
          "bear": 27,
          "bullPct": 3.03
        },
        {
          "date": "2026-11-25",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 2,
          "bear": 30,
          "bullPct": 3.03
        },
        {
          "date": "2026-11-26",
          "bull": 1,
          "turnBull": 1,
          "turnBear": 2,
          "bear": 29,
          "bullPct": 3.03
        },
        {
          "date": "2026-11-27",
          "bull": 0,
          "turnBull": 26,
          "turnBear": 1,
          "bear": 6,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-30",
          "bull": 4,
          "turnBull": 27,
          "turnBear": 1,
          "bear": 1,
          "bullPct": 12.12
        },
        {
          "date": "2026-12-01",
          "total": 33,
          "bull": 8,
          "turnBull": 23,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 24.24
        }
      ]
    },
    {
      "name": "机器人",
      "date": "2026-12-01",
      "total": 58,
      "bull": 47,
      "turnBull": 6,
      "turnBear": 4,
      "bear": 1,
      "newBull": 0,
      "confirm": 8,
      "direct": 0,
      "positive": 8,
      "negative": 4,
      "bullPct": 81.03,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 42→47；空转多 16→6；多转空 0→4；空 0→1",
      "id": "robot",
      "code": "ROBOTICS",
      "score": 20.7,
      "fulfilled": 8,
      "netBias": 46,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "6",
      "setupCaption": "空转多候选",
      "confirmValue": "8",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 47/58，空头 1；空转多候选 6，今日转多确认 8，反向转空 4。多 42→47；空转多 16→6；多转空 0→4；空 0→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 49,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 2,
          "turnBull": 35,
          "turnBear": 0,
          "bear": 21,
          "bullPct": 3.45
        },
        {
          "date": "2026-11-25",
          "bull": 3,
          "turnBull": 20,
          "turnBear": 0,
          "bear": 35,
          "bullPct": 5.17
        },
        {
          "date": "2026-11-26",
          "bull": 5,
          "turnBull": 18,
          "turnBear": 2,
          "bear": 33,
          "bullPct": 8.62
        },
        {
          "date": "2026-11-27",
          "bull": 9,
          "turnBull": 49,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 15.52
        },
        {
          "date": "2026-11-30",
          "bull": 42,
          "turnBull": 16,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 72.41
        },
        {
          "date": "2026-12-01",
          "total": 58,
          "bull": 47,
          "turnBull": 6,
          "turnBear": 4,
          "bear": 1,
          "bullPct": 81.03
        }
      ]
    },
    {
      "name": "药",
      "date": "2026-12-01",
      "total": 99,
      "bull": 24,
      "turnBull": 61,
      "turnBear": 4,
      "bear": 10,
      "newBull": 9,
      "confirm": 4,
      "direct": 0,
      "positive": 13,
      "negative": 3,
      "bullPct": 24.24,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 24→24；空转多 58→61；多转空 0→4；空 17→10",
      "id": "pharma",
      "code": "PHARMA",
      "score": 14.1,
      "fulfilled": 4,
      "netBias": 14,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "61",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 24/99，空头 10；空转多候选 61，今日转多确认 4，反向转空 4。多 24→24；空转多 58→61；多转空 0→4；空 17→10，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 2,
          "turnBull": 7,
          "turnBear": 5,
          "bear": 85,
          "bullPct": 2.02
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 8,
          "turnBear": 6,
          "bear": 85,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 1,
          "turnBull": 11,
          "turnBear": 5,
          "bear": 82,
          "bullPct": 1.01
        },
        {
          "date": "2026-11-26",
          "bull": 3,
          "turnBull": 14,
          "turnBear": 3,
          "bear": 79,
          "bullPct": 3.03
        },
        {
          "date": "2026-11-27",
          "bull": 9,
          "turnBull": 75,
          "turnBear": 2,
          "bear": 13,
          "bullPct": 9.09
        },
        {
          "date": "2026-11-30",
          "bull": 24,
          "turnBull": 58,
          "turnBear": 0,
          "bear": 17,
          "bullPct": 24.24
        },
        {
          "date": "2026-12-01",
          "total": 99,
          "bull": 24,
          "turnBull": 61,
          "turnBear": 4,
          "bear": 10,
          "bullPct": 24.24
        }
      ]
    },
    {
      "name": "军工",
      "date": "2026-12-01",
      "total": 29,
      "bull": 7,
      "turnBull": 21,
      "turnBear": 1,
      "bear": 0,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 0,
      "bullPct": 24.14,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 7→7；空转多 22→21；多转空 0→1；空 0→0",
      "id": "defense",
      "code": "DEFENSE",
      "score": 6.9,
      "fulfilled": 1,
      "netBias": 7,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "21",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 7/29，空头 0；空转多候选 21，今日转多确认 1，反向转空 1。多 7→7；空转多 22→21；多转空 0→1；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 27,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 2,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 24,
          "bullPct": 6.9
        },
        {
          "date": "2026-11-25",
          "bull": 2,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 26,
          "bullPct": 6.9
        },
        {
          "date": "2026-11-26",
          "bull": 2,
          "turnBull": 1,
          "turnBear": 1,
          "bear": 25,
          "bullPct": 6.9
        },
        {
          "date": "2026-11-27",
          "bull": 3,
          "turnBull": 25,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 10.34
        },
        {
          "date": "2026-11-30",
          "bull": 7,
          "turnBull": 22,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 24.14
        },
        {
          "date": "2026-12-01",
          "total": 29,
          "bull": 7,
          "turnBull": 21,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 24.14
        }
      ]
    },
    {
      "name": "互金证券",
      "date": "2026-12-01",
      "total": 60,
      "bull": 11,
      "turnBull": 41,
      "turnBear": 2,
      "bear": 6,
      "newBull": 2,
      "confirm": 3,
      "direct": 0,
      "positive": 5,
      "negative": 4,
      "bullPct": 18.33,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 8→11；空转多 47→41；多转空 0→2；空 5→6",
      "id": "fintech",
      "code": "FINTECH",
      "score": 6.7,
      "fulfilled": 3,
      "netBias": 5,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "41",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 11/60，空头 6；空转多候选 41，今日转多确认 3，反向转空 2。多 8→11；空转多 47→41；多转空 0→2；空 5→6，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 2,
          "turnBull": 10,
          "turnBear": 1,
          "bear": 47,
          "bullPct": 3.33
        },
        {
          "date": "2026-11-24",
          "bull": 2,
          "turnBull": 4,
          "turnBear": 5,
          "bear": 49,
          "bullPct": 3.33
        },
        {
          "date": "2026-11-25",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 6,
          "bear": 53,
          "bullPct": 1.67
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 2,
          "bear": 57,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 6,
          "turnBull": 50,
          "turnBear": 1,
          "bear": 3,
          "bullPct": 10.0
        },
        {
          "date": "2026-11-30",
          "bull": 8,
          "turnBull": 47,
          "turnBear": 0,
          "bear": 5,
          "bullPct": 13.33
        },
        {
          "date": "2026-12-01",
          "total": 60,
          "bull": 11,
          "turnBull": 41,
          "turnBear": 2,
          "bear": 6,
          "bullPct": 18.33
        }
      ]
    },
    {
      "name": "AI应用",
      "date": "2026-12-01",
      "total": 62,
      "bull": 20,
      "turnBull": 33,
      "turnBear": 7,
      "bear": 2,
      "newBull": 0,
      "confirm": 4,
      "direct": 0,
      "positive": 4,
      "negative": 4,
      "bullPct": 32.26,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 18→20；空转多 44→33；多转空 0→7；空 0→2",
      "id": "ai-app",
      "code": "AI APPS",
      "score": 6.5,
      "fulfilled": 4,
      "netBias": 18,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "33",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 20/62，空头 2；空转多候选 33，今日转多确认 4，反向转空 7。多 18→20；空转多 44→33；多转空 0→7；空 0→2，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 1,
          "turnBull": 5,
          "turnBear": 3,
          "bear": 53,
          "bullPct": 1.61
        },
        {
          "date": "2026-11-24",
          "bull": 1,
          "turnBull": 8,
          "turnBear": 2,
          "bear": 51,
          "bullPct": 1.61
        },
        {
          "date": "2026-11-25",
          "bull": 2,
          "turnBull": 4,
          "turnBear": 0,
          "bear": 56,
          "bullPct": 3.23
        },
        {
          "date": "2026-11-26",
          "bull": 3,
          "turnBull": 10,
          "turnBear": 1,
          "bear": 48,
          "bullPct": 4.84
        },
        {
          "date": "2026-11-27",
          "bull": 5,
          "turnBull": 57,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 8.06
        },
        {
          "date": "2026-11-30",
          "bull": 18,
          "turnBull": 44,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 29.03
        },
        {
          "date": "2026-12-01",
          "total": 62,
          "bull": 20,
          "turnBull": 33,
          "turnBear": 7,
          "bear": 2,
          "bullPct": 32.26
        }
      ]
    },
    {
      "name": "电网设备",
      "date": "2026-12-01",
      "total": 46,
      "bull": 8,
      "turnBull": 34,
      "turnBear": 1,
      "bear": 3,
      "newBull": 1,
      "confirm": 0,
      "direct": 0,
      "positive": 1,
      "negative": 3,
      "bullPct": 17.39,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 9→8；空转多 34→34；多转空 1→1；空 2→3",
      "id": "grid-equipment",
      "code": "GRID EQUIPMENT",
      "score": -4.3,
      "fulfilled": 0,
      "netBias": 5,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "34",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/46，空头 3；空转多候选 34，今日转多确认 0，反向转空 1。多 9→8；空转多 34→34；多转空 1→1；空 2→3，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 3,
          "turnBull": 2,
          "turnBear": 1,
          "bear": 40,
          "bullPct": 6.52
        },
        {
          "date": "2026-11-24",
          "bull": 4,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 39,
          "bullPct": 8.7
        },
        {
          "date": "2026-11-25",
          "bull": 2,
          "turnBull": 0,
          "turnBear": 3,
          "bear": 41,
          "bullPct": 4.35
        },
        {
          "date": "2026-11-26",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 2,
          "bear": 41,
          "bullPct": 6.52
        },
        {
          "date": "2026-11-27",
          "bull": 3,
          "turnBull": 35,
          "turnBear": 1,
          "bear": 7,
          "bullPct": 6.52
        },
        {
          "date": "2026-11-30",
          "bull": 9,
          "turnBull": 34,
          "turnBear": 1,
          "bear": 2,
          "bullPct": 19.57
        },
        {
          "date": "2026-12-01",
          "total": 46,
          "bull": 8,
          "turnBull": 34,
          "turnBear": 1,
          "bear": 3,
          "bullPct": 17.39
        }
      ]
    },
    {
      "name": "储能",
      "date": "2026-12-01",
      "total": 9,
      "bull": 1,
      "turnBull": 5,
      "turnBear": 1,
      "bear": 2,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 1,
      "bullPct": 11.11,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 1→1；空转多 7→5；多转空 0→1；空 1→2",
      "id": "energy-storage",
      "code": "ENERGY STORAGE",
      "score": -11.1,
      "fulfilled": 0,
      "netBias": -1,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/9，空头 2；空转多候选 5，今日转多确认 0，反向转空 1。多 1→1；空转多 7→5；多转空 0→1；空 1→2，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-11-23",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 8,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-24",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 8,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-25",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 1,
          "bear": 8,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-26",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 8,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-27",
          "bull": 0,
          "turnBull": 8,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 0.0
        },
        {
          "date": "2026-11-30",
          "bull": 1,
          "turnBull": 7,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 11.11
        },
        {
          "date": "2026-12-01",
          "total": 9,
          "bull": 1,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 2,
          "bullPct": 11.11
        }
      ]
    }
  ],
  "transition": {
    "window": 3,
    "selection": "最近3个交易日空转多候选变化最大的改善组与承压组",
    "labels": [
      "11.27",
      "11.30",
      "12.01"
    ],
    "series": [
      {
        "id": "repair:solid-state-battery",
        "kind": "repair",
        "name": "固态锂电",
        "group_id": "solid-state-battery",
        "color": "#bf2f45",
        "delta": 7,
        "values": [
          41,
          41,
          48
        ]
      },
      {
        "id": "pressure:robot",
        "kind": "pressure",
        "name": "机器人",
        "group_id": "robot",
        "color": "#187348",
        "delta": -43,
        "values": [
          49,
          16,
          6
        ]
      }
    ]
  }
};
