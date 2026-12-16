window.MARKET_TREND_DATA = {
  "dataDate": "2026-12-16",
  "generatedAt": "2026-12-16 09:39",
  "reportGeneratedAt": "2026-12-16 09:39",
  "isIntraday": true,
  "session": "intraday",
  "sourceReport": "多空阶段_2026-12-16.xlsx",
  "sourcePath": "C:\\Users\\jiach\\Desktop\\今日盘中\\多空趋势\\多空阶段_2026-12-16.xlsx",
  "sourceBrief": "",
  "summary": "  AI硬件 · 近 7 个交易日（12-08 ~ 12-16）：空明显变多（+157 只），记得减仓 —— 手上 MA5 刚拐头的先处理｜多 62→30 只、空 13→170 只、空转多 0→113、多转空 255→17｜光上游 最明显：多 0→0 只、空 0→8 只",
  "overview": {
    "groups": 23,
    "uniqueStocks": 987,
    "positiveGroups": 14,
    "negativeGroups": 7,
    "positiveTransitions": 97,
    "negativeTransitions": 60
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
      "name": "机器人",
      "date": "2026-12-16",
      "total": 68,
      "bull": 45,
      "turnBull": 17,
      "turnBear": 4,
      "bear": 2,
      "newBull": 3,
      "confirm": 11,
      "direct": 1,
      "positive": 15,
      "negative": 0,
      "bullPct": 66.18,
      "state": "空→多跳级",
      "action": "跳级修复，优先确认持续性",
      "change": "多 32→45；空转多 26→17；多转空 3→4；空 7→2",
      "id": "robot",
      "code": "ROBOTICS",
      "score": 41.2,
      "fulfilled": 11,
      "netBias": 43,
      "phase": "空→多跳级",
      "badge": "修复加速",
      "tone": "lime",
      "setup": "17",
      "setupCaption": "空转多候选",
      "confirmValue": "11",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 45/68，空头 2；空转多候选 17，今日转多确认 11，反向转空 4。多 32→45；空转多 26→17；多转空 3→4；空 7→2，跳级修复，优先确认持续性。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 10,
          "turnBull": 1,
          "turnBear": 43,
          "bear": 14,
          "bullPct": 14.71
        },
        {
          "date": "2026-12-09",
          "bull": 14,
          "turnBull": 3,
          "turnBear": 45,
          "bear": 6,
          "bullPct": 20.59
        },
        {
          "date": "2026-12-10",
          "bull": 13,
          "turnBull": 14,
          "turnBear": 39,
          "bear": 2,
          "bullPct": 19.12
        },
        {
          "date": "2026-12-11",
          "bull": 17,
          "turnBull": 39,
          "turnBear": 5,
          "bear": 7,
          "bullPct": 25.0
        },
        {
          "date": "2026-12-14",
          "bull": 23,
          "turnBull": 43,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 33.82
        },
        {
          "date": "2026-12-15",
          "bull": 32,
          "turnBull": 26,
          "turnBear": 3,
          "bear": 7,
          "bullPct": 47.06
        },
        {
          "date": "2026-12-16",
          "total": 68,
          "bull": 45,
          "turnBull": 17,
          "turnBear": 4,
          "bear": 2,
          "bullPct": 66.18
        }
      ]
    },
    {
      "name": "固态锂电",
      "date": "2026-12-16",
      "total": 55,
      "bull": 22,
      "turnBull": 30,
      "turnBear": 1,
      "bear": 2,
      "newBull": 3,
      "confirm": 5,
      "direct": 0,
      "positive": 8,
      "negative": 0,
      "bullPct": 40.0,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 22→22；空转多 28→30；多转空 0→1；空 5→2",
      "id": "solid-state-battery",
      "code": "SOLID-STATE BATTERY",
      "score": 23.6,
      "fulfilled": 5,
      "netBias": 20,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "30",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 22/55，空头 2；空转多候选 30，今日转多确认 5，反向转空 1。多 22→22；空转多 28→30；多转空 0→1；空 5→2，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 9,
          "turnBull": 0,
          "turnBear": 37,
          "bear": 9,
          "bullPct": 16.36
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 51,
          "bear": 4,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 51,
          "bear": 3,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 5,
          "turnBull": 43,
          "turnBear": 0,
          "bear": 7,
          "bullPct": 9.09
        },
        {
          "date": "2026-12-14",
          "bull": 13,
          "turnBull": 41,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 23.64
        },
        {
          "date": "2026-12-15",
          "bull": 22,
          "turnBull": 28,
          "turnBear": 0,
          "bear": 5,
          "bullPct": 40.0
        },
        {
          "date": "2026-12-16",
          "total": 55,
          "bull": 22,
          "turnBull": 30,
          "turnBear": 1,
          "bear": 2,
          "bullPct": 40.0
        }
      ]
    },
    {
      "name": "半导体上游",
      "date": "2026-12-16",
      "total": 48,
      "bull": 8,
      "turnBull": 19,
      "turnBear": 2,
      "bear": 19,
      "newBull": 10,
      "confirm": 0,
      "direct": 0,
      "positive": 10,
      "negative": 0,
      "bullPct": 16.67,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 9→8；空转多 8→19；多转空 2→2；空 29→19",
      "id": "semiconductor-upstream",
      "code": "SEMI MATERIALS",
      "score": 20.8,
      "fulfilled": 0,
      "netBias": -11,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "19",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/48，空头 19；空转多候选 19，今日转多确认 0，反向转空 2。多 9→8；空转多 8→19；多转空 2→2；空 29→19，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 9,
          "turnBull": 0,
          "turnBear": 38,
          "bear": 1,
          "bullPct": 18.75
        },
        {
          "date": "2026-12-09",
          "bull": 7,
          "turnBull": 0,
          "turnBear": 40,
          "bear": 1,
          "bullPct": 14.58
        },
        {
          "date": "2026-12-10",
          "bull": 6,
          "turnBull": 3,
          "turnBear": 38,
          "bear": 1,
          "bullPct": 12.5
        },
        {
          "date": "2026-12-11",
          "bull": 6,
          "turnBull": 15,
          "turnBear": 12,
          "bear": 15,
          "bullPct": 12.5
        },
        {
          "date": "2026-12-14",
          "bull": 5,
          "turnBull": 30,
          "turnBear": 1,
          "bear": 12,
          "bullPct": 10.42
        },
        {
          "date": "2026-12-15",
          "bull": 9,
          "turnBull": 8,
          "turnBear": 2,
          "bear": 29,
          "bullPct": 18.75
        },
        {
          "date": "2026-12-16",
          "total": 48,
          "bull": 8,
          "turnBull": 19,
          "turnBear": 2,
          "bear": 19,
          "bullPct": 16.67
        }
      ]
    },
    {
      "name": "MLCC",
      "date": "2026-12-16",
      "total": 13,
      "bull": 0,
      "turnBull": 2,
      "turnBear": 0,
      "bear": 11,
      "newBull": 2,
      "confirm": 0,
      "direct": 0,
      "positive": 2,
      "negative": 0,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 0→0；空转多 0→2；多转空 0→0；空 13→11",
      "id": "mlcc",
      "code": "PASSIVE",
      "score": 15.4,
      "fulfilled": 0,
      "netBias": -11,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/13，空头 11；空转多候选 2，今日转多确认 0，反向转空 0。多 0→0；空转多 0→2；多转空 0→0；空 13→11，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 13,
          "bear": 0,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 13,
          "bear": 0,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 13,
          "bear": 0,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 10,
          "bear": 3,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-14",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 10,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-15",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 13,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-16",
          "total": 13,
          "bull": 0,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "PCB",
      "date": "2026-12-16",
      "total": 67,
      "bull": 1,
      "turnBull": 29,
      "turnBear": 1,
      "bear": 36,
      "newBull": 12,
      "confirm": 0,
      "direct": 0,
      "positive": 12,
      "negative": 2,
      "bullPct": 1.49,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 3→1；空转多 16→29；多转空 1→1；空 47→36",
      "id": "pcb",
      "code": "PCB",
      "score": 14.9,
      "fulfilled": 0,
      "netBias": -35,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "29",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/67，空头 36；空转多候选 29，今日转多确认 0，反向转空 1。多 3→1；空转多 16→29；多转空 1→1；空 47→36，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 60,
          "bear": 4,
          "bullPct": 4.48
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 61,
          "bear": 6,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 60,
          "bear": 7,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 0,
          "turnBull": 12,
          "turnBear": 14,
          "bear": 41,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-14",
          "bull": 1,
          "turnBull": 42,
          "turnBear": 0,
          "bear": 24,
          "bullPct": 1.49
        },
        {
          "date": "2026-12-15",
          "bull": 3,
          "turnBull": 16,
          "turnBear": 1,
          "bear": 47,
          "bullPct": 4.48
        },
        {
          "date": "2026-12-16",
          "total": 67,
          "bull": 1,
          "turnBull": 29,
          "turnBear": 1,
          "bear": 36,
          "bullPct": 1.49
        }
      ]
    },
    {
      "name": "光上游",
      "date": "2026-12-16",
      "total": 23,
      "bull": 0,
      "turnBull": 14,
      "turnBear": 1,
      "bear": 8,
      "newBull": 3,
      "confirm": 0,
      "direct": 0,
      "positive": 3,
      "negative": 0,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 0→0；空转多 12→14；多转空 0→1；空 11→8",
      "id": "optics",
      "code": "OPTICS",
      "score": 13.0,
      "fulfilled": 0,
      "netBias": -8,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "14",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/23，空头 8；空转多候选 14，今日转多确认 0，反向转空 1。多 0→0；空转多 12→14；多转空 0→1；空 11→8，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 23,
          "bear": 0,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 22,
          "bear": 1,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 21,
          "bear": 2,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 0,
          "turnBull": 10,
          "turnBear": 6,
          "bear": 7,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-14",
          "bull": 0,
          "turnBull": 16,
          "turnBear": 0,
          "bear": 7,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-15",
          "bull": 0,
          "turnBull": 12,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-16",
          "total": 23,
          "bull": 0,
          "turnBull": 14,
          "turnBear": 1,
          "bear": 8,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "半导体芯片",
      "date": "2026-12-16",
      "total": 44,
      "bull": 5,
      "turnBull": 10,
      "turnBear": 4,
      "bear": 25,
      "newBull": 8,
      "confirm": 2,
      "direct": 0,
      "positive": 10,
      "negative": 7,
      "bullPct": 11.36,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→5；空转多 5→10；多转空 6→4；空 28→25",
      "id": "semiconductor",
      "code": "SEMICONDUCTOR",
      "score": 11.4,
      "fulfilled": 2,
      "netBias": -20,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/44，空头 25；空转多候选 10，今日转多确认 2，反向转空 4。多 5→5；空转多 5→10；多转空 6→4；空 28→25，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 13,
          "turnBull": 0,
          "turnBear": 28,
          "bear": 3,
          "bullPct": 29.55
        },
        {
          "date": "2026-12-09",
          "bull": 6,
          "turnBull": 1,
          "turnBear": 36,
          "bear": 1,
          "bullPct": 13.64
        },
        {
          "date": "2026-12-10",
          "bull": 7,
          "turnBull": 2,
          "turnBear": 33,
          "bear": 2,
          "bullPct": 15.91
        },
        {
          "date": "2026-12-11",
          "bull": 10,
          "turnBull": 6,
          "turnBear": 4,
          "bear": 24,
          "bullPct": 22.73
        },
        {
          "date": "2026-12-14",
          "bull": 4,
          "turnBull": 20,
          "turnBear": 3,
          "bear": 17,
          "bullPct": 9.09
        },
        {
          "date": "2026-12-15",
          "bull": 5,
          "turnBull": 5,
          "turnBear": 6,
          "bear": 28,
          "bullPct": 11.36
        },
        {
          "date": "2026-12-16",
          "total": 44,
          "bull": 5,
          "turnBull": 10,
          "turnBear": 4,
          "bear": 25,
          "bullPct": 11.36
        }
      ]
    },
    {
      "name": "军工",
      "date": "2026-12-16",
      "total": 29,
      "bull": 3,
      "turnBull": 8,
      "turnBear": 4,
      "bear": 14,
      "newBull": 4,
      "confirm": 1,
      "direct": 0,
      "positive": 5,
      "negative": 3,
      "bullPct": 10.34,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→3；空转多 4→8；多转空 6→4；空 16→14",
      "id": "defense",
      "code": "DEFENSE",
      "score": 10.3,
      "fulfilled": 1,
      "netBias": -11,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "8",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/29，空头 14；空转多候选 8，今日转多确认 1，反向转空 4。多 3→3；空转多 4→8；多转空 6→4；空 16→14，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 12,
          "turnBull": 0,
          "turnBear": 15,
          "bear": 2,
          "bullPct": 41.38
        },
        {
          "date": "2026-12-09",
          "bull": 6,
          "turnBull": 0,
          "turnBear": 19,
          "bear": 4,
          "bullPct": 20.69
        },
        {
          "date": "2026-12-10",
          "bull": 4,
          "turnBull": 0,
          "turnBear": 21,
          "bear": 4,
          "bullPct": 13.79
        },
        {
          "date": "2026-12-11",
          "bull": 2,
          "turnBull": 2,
          "turnBear": 5,
          "bear": 20,
          "bullPct": 6.9
        },
        {
          "date": "2026-12-14",
          "bull": 6,
          "turnBull": 16,
          "turnBear": 0,
          "bear": 7,
          "bullPct": 20.69
        },
        {
          "date": "2026-12-15",
          "bull": 2,
          "turnBull": 5,
          "turnBear": 6,
          "bear": 16,
          "bullPct": 6.9
        },
        {
          "date": "2026-12-16",
          "total": 29,
          "bull": 3,
          "turnBull": 8,
          "turnBear": 4,
          "bear": 14,
          "bullPct": 10.34
        }
      ]
    },
    {
      "name": "互金证券",
      "date": "2026-12-16",
      "total": 60,
      "bull": 14,
      "turnBull": 16,
      "turnBear": 7,
      "bear": 23,
      "newBull": 5,
      "confirm": 1,
      "direct": 0,
      "positive": 6,
      "negative": 1,
      "bullPct": 23.33,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 16→14；空转多 9→16；多转空 6→7；空 29→23",
      "id": "fintech",
      "code": "FINTECH",
      "score": 10.0,
      "fulfilled": 1,
      "netBias": -9,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "16",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 14/60，空头 23；空转多候选 16，今日转多确认 1，反向转空 7。多 16→14；空转多 9→16；多转空 6→7；空 29→23，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 10,
          "turnBull": 3,
          "turnBear": 30,
          "bear": 17,
          "bullPct": 16.67
        },
        {
          "date": "2026-12-09",
          "bull": 6,
          "turnBull": 5,
          "turnBear": 38,
          "bear": 11,
          "bullPct": 10.0
        },
        {
          "date": "2026-12-10",
          "bull": 4,
          "turnBull": 11,
          "turnBear": 44,
          "bear": 1,
          "bullPct": 6.67
        },
        {
          "date": "2026-12-11",
          "bull": 6,
          "turnBull": 34,
          "turnBear": 3,
          "bear": 17,
          "bullPct": 10.0
        },
        {
          "date": "2026-12-14",
          "bull": 8,
          "turnBull": 39,
          "turnBear": 2,
          "bear": 11,
          "bullPct": 13.33
        },
        {
          "date": "2026-12-15",
          "bull": 16,
          "turnBull": 9,
          "turnBear": 6,
          "bear": 29,
          "bullPct": 26.67
        },
        {
          "date": "2026-12-16",
          "total": 60,
          "bull": 14,
          "turnBull": 16,
          "turnBear": 7,
          "bear": 23,
          "bullPct": 23.33
        }
      ]
    },
    {
      "name": "金属矿业",
      "date": "2026-12-16",
      "total": 39,
      "bull": 10,
      "turnBull": 13,
      "turnBear": 9,
      "bear": 7,
      "newBull": 1,
      "confirm": 2,
      "direct": 0,
      "positive": 3,
      "negative": 2,
      "bullPct": 25.64,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 8→10；空转多 9→13；多转空 15→9；空 7→7",
      "id": "metal-mining",
      "code": "METAL MINING",
      "score": 7.7,
      "fulfilled": 2,
      "netBias": 3,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "13",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/39，空头 7；空转多候选 13，今日转多确认 2，反向转空 9。多 8→10；空转多 9→13；多转空 15→9；空 7→7，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 19,
          "turnBull": 0,
          "turnBear": 20,
          "bear": 0,
          "bullPct": 48.72
        },
        {
          "date": "2026-12-09",
          "bull": 9,
          "turnBull": 1,
          "turnBear": 29,
          "bear": 0,
          "bullPct": 23.08
        },
        {
          "date": "2026-12-10",
          "bull": 6,
          "turnBull": 8,
          "turnBear": 25,
          "bear": 0,
          "bullPct": 15.38
        },
        {
          "date": "2026-12-11",
          "bull": 8,
          "turnBull": 24,
          "turnBear": 3,
          "bear": 4,
          "bullPct": 20.51
        },
        {
          "date": "2026-12-14",
          "bull": 16,
          "turnBull": 20,
          "turnBear": 0,
          "bear": 3,
          "bullPct": 41.03
        },
        {
          "date": "2026-12-15",
          "bull": 8,
          "turnBull": 9,
          "turnBear": 15,
          "bear": 7,
          "bullPct": 20.51
        },
        {
          "date": "2026-12-16",
          "total": 39,
          "bull": 10,
          "turnBull": 13,
          "turnBear": 9,
          "bear": 7,
          "bullPct": 25.64
        }
      ]
    },
    {
      "name": "储能",
      "date": "2026-12-16",
      "total": 15,
      "bull": 0,
      "turnBull": 12,
      "turnBear": 0,
      "bear": 3,
      "newBull": 1,
      "confirm": 0,
      "direct": 0,
      "positive": 1,
      "negative": 0,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 0→0；空转多 11→12；多转空 0→0；空 4→3",
      "id": "energy-storage",
      "code": "ENERGY STORAGE",
      "score": 6.7,
      "fulfilled": 0,
      "netBias": -3,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "12",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/15，空头 3；空转多候选 12，今日转多确认 0，反向转空 0。多 0→0；空转多 11→12；多转空 0→0；空 4→3，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 8,
          "bear": 7,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 10,
          "bear": 5,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 11,
          "bear": 4,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 0,
          "turnBull": 10,
          "turnBear": 0,
          "bear": 5,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-14",
          "bull": 0,
          "turnBull": 13,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-15",
          "bull": 0,
          "turnBull": 11,
          "turnBear": 0,
          "bear": 4,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-16",
          "total": 15,
          "bull": 0,
          "turnBull": 12,
          "turnBear": 0,
          "bear": 3,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "药",
      "date": "2026-12-16",
      "total": 86,
      "bull": 33,
      "turnBull": 22,
      "turnBear": 11,
      "bear": 20,
      "newBull": 3,
      "confirm": 2,
      "direct": 0,
      "positive": 5,
      "negative": 2,
      "bullPct": 38.37,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 30→33；空转多 9→22；多转空 25→11；空 22→20",
      "id": "pharma",
      "code": "PHARMA",
      "score": 5.8,
      "fulfilled": 2,
      "netBias": 13,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "22",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 33/86，空头 20；空转多候选 22，今日转多确认 2，反向转空 11。多 30→33；空转多 9→22；多转空 25→11；空 22→20，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 42,
          "turnBull": 8,
          "turnBear": 28,
          "bear": 8,
          "bullPct": 48.84
        },
        {
          "date": "2026-12-09",
          "bull": 22,
          "turnBull": 5,
          "turnBear": 48,
          "bear": 11,
          "bullPct": 25.58
        },
        {
          "date": "2026-12-10",
          "bull": 21,
          "turnBull": 20,
          "turnBear": 39,
          "bear": 6,
          "bullPct": 24.42
        },
        {
          "date": "2026-12-11",
          "bull": 30,
          "turnBull": 43,
          "turnBear": 2,
          "bear": 11,
          "bullPct": 34.88
        },
        {
          "date": "2026-12-14",
          "bull": 32,
          "turnBull": 42,
          "turnBear": 4,
          "bear": 8,
          "bullPct": 37.21
        },
        {
          "date": "2026-12-15",
          "bull": 29,
          "turnBull": 9,
          "turnBear": 26,
          "bear": 22,
          "bullPct": 33.72
        },
        {
          "date": "2026-12-16",
          "total": 86,
          "bull": 33,
          "turnBull": 22,
          "turnBear": 11,
          "bear": 20,
          "bullPct": 38.37
        }
      ]
    },
    {
      "name": "半导体设备",
      "date": "2026-12-16",
      "total": 48,
      "bull": 14,
      "turnBull": 13,
      "turnBear": 2,
      "bear": 19,
      "newBull": 2,
      "confirm": 1,
      "direct": 0,
      "positive": 3,
      "negative": 2,
      "bullPct": 29.17,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 15→14；空转多 9→13；多转空 5→2；空 19→19",
      "id": "equipment",
      "code": "SEMI CAP",
      "score": 4.2,
      "fulfilled": 1,
      "netBias": -5,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "13",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 14/48，空头 19；空转多候选 13，今日转多确认 1，反向转空 2。多 15→14；空转多 9→13；多转空 5→2；空 19→19，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 14,
          "turnBull": 0,
          "turnBear": 33,
          "bear": 1,
          "bullPct": 29.17
        },
        {
          "date": "2026-12-09",
          "bull": 13,
          "turnBull": 0,
          "turnBear": 34,
          "bear": 1,
          "bullPct": 27.08
        },
        {
          "date": "2026-12-10",
          "bull": 12,
          "turnBull": 8,
          "turnBear": 28,
          "bear": 0,
          "bullPct": 25.0
        },
        {
          "date": "2026-12-11",
          "bull": 9,
          "turnBull": 5,
          "turnBear": 22,
          "bear": 11,
          "bullPct": 19.15
        },
        {
          "date": "2026-12-14",
          "bull": 8,
          "turnBull": 19,
          "turnBear": 2,
          "bear": 18,
          "bullPct": 17.02
        },
        {
          "date": "2026-12-15",
          "bull": 14,
          "turnBull": 9,
          "turnBear": 5,
          "bear": 19,
          "bullPct": 29.79
        },
        {
          "date": "2026-12-16",
          "total": 48,
          "bull": 14,
          "turnBull": 13,
          "turnBear": 2,
          "bear": 19,
          "bullPct": 29.17
        }
      ]
    },
    {
      "name": "商业航天",
      "date": "2026-12-16",
      "total": 44,
      "bull": 2,
      "turnBull": 8,
      "turnBear": 7,
      "bear": 27,
      "newBull": 2,
      "confirm": 0,
      "direct": 0,
      "positive": 2,
      "negative": 1,
      "bullPct": 4.55,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 3→2；空转多 2→8；多转空 10→7；空 29→27",
      "id": "aerospace",
      "code": "AEROSPACE",
      "score": 2.3,
      "fulfilled": 0,
      "netBias": -25,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "8",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/44，空头 27；空转多候选 8，今日转多确认 0，反向转空 7。多 3→2；空转多 2→8；多转空 10→7；空 29→27，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 30,
          "turnBull": 0,
          "turnBear": 14,
          "bear": 0,
          "bullPct": 68.18
        },
        {
          "date": "2026-12-09",
          "bull": 4,
          "turnBull": 0,
          "turnBear": 38,
          "bear": 2,
          "bullPct": 9.09
        },
        {
          "date": "2026-12-10",
          "bull": 3,
          "turnBull": 1,
          "turnBear": 38,
          "bear": 2,
          "bullPct": 6.82
        },
        {
          "date": "2026-12-11",
          "bull": 4,
          "turnBull": 17,
          "turnBear": 9,
          "bear": 14,
          "bullPct": 9.09
        },
        {
          "date": "2026-12-14",
          "bull": 7,
          "turnBull": 34,
          "turnBear": 0,
          "bear": 3,
          "bullPct": 15.91
        },
        {
          "date": "2026-12-15",
          "bull": 3,
          "turnBull": 2,
          "turnBear": 10,
          "bear": 29,
          "bullPct": 6.82
        },
        {
          "date": "2026-12-16",
          "total": 44,
          "bull": 2,
          "turnBull": 8,
          "turnBear": 7,
          "bear": 27,
          "bullPct": 4.55
        }
      ]
    },
    {
      "name": "黄金白银",
      "date": "2026-12-16",
      "total": 22,
      "bull": 5,
      "turnBull": 4,
      "turnBear": 10,
      "bear": 3,
      "newBull": 2,
      "confirm": 0,
      "direct": 0,
      "positive": 2,
      "negative": 2,
      "bullPct": 22.73,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 6→5；空转多 0→4；多转空 12→10；空 4→3",
      "id": "黄金白银",
      "code": "黄金白银",
      "score": 0.0,
      "fulfilled": 0,
      "netBias": 2,
      "phase": "结构分化",
      "badge": "临界观察",
      "tone": "amber",
      "setup": "4",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/22，空头 3；空转多候选 4，今日转多确认 0，反向转空 10。多 6→5；空转多 0→4；多转空 12→10；空 4→3，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 21,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 95.45
        },
        {
          "date": "2026-12-09",
          "bull": 14,
          "turnBull": 0,
          "turnBear": 7,
          "bear": 1,
          "bullPct": 63.64
        },
        {
          "date": "2026-12-10",
          "bull": 11,
          "turnBull": 1,
          "turnBear": 8,
          "bear": 2,
          "bullPct": 50.0
        },
        {
          "date": "2026-12-11",
          "bull": 11,
          "turnBull": 10,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 50.0
        },
        {
          "date": "2026-12-14",
          "bull": 13,
          "turnBull": 7,
          "turnBear": 1,
          "bear": 1,
          "bullPct": 59.09
        },
        {
          "date": "2026-12-15",
          "bull": 6,
          "turnBull": 0,
          "turnBear": 12,
          "bear": 4,
          "bullPct": 27.27
        },
        {
          "date": "2026-12-16",
          "total": 22,
          "bull": 5,
          "turnBull": 4,
          "turnBear": 10,
          "bear": 3,
          "bullPct": 22.73
        }
      ]
    },
    {
      "name": "CPO",
      "date": "2026-12-16",
      "total": 45,
      "bull": 0,
      "turnBull": 12,
      "turnBear": 3,
      "bear": 30,
      "newBull": 5,
      "confirm": 0,
      "direct": 0,
      "positive": 5,
      "negative": 5,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 1→0；空转多 10→12；多转空 3→3；空 31→30",
      "id": "cpo",
      "code": "CPO",
      "score": 0.0,
      "fulfilled": 0,
      "netBias": -30,
      "phase": "结构分化",
      "badge": "临界观察",
      "tone": "amber",
      "setup": "12",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/45，空头 30；空转多候选 12，今日转多确认 0，反向转空 3。多 1→0；空转多 10→12；多转空 3→3；空 31→30，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 8,
          "turnBull": 0,
          "turnBear": 35,
          "bear": 2,
          "bullPct": 17.78
        },
        {
          "date": "2026-12-09",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 41,
          "bear": 3,
          "bullPct": 2.22
        },
        {
          "date": "2026-12-10",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 41,
          "bear": 3,
          "bullPct": 2.22
        },
        {
          "date": "2026-12-11",
          "bull": 0,
          "turnBull": 3,
          "turnBear": 19,
          "bear": 23,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-14",
          "bull": 1,
          "turnBull": 28,
          "turnBear": 2,
          "bear": 14,
          "bullPct": 2.22
        },
        {
          "date": "2026-12-15",
          "bull": 1,
          "turnBull": 10,
          "turnBear": 3,
          "bear": 31,
          "bullPct": 2.22
        },
        {
          "date": "2026-12-16",
          "total": 45,
          "bull": 0,
          "turnBull": 12,
          "turnBear": 3,
          "bear": 30,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "电网设备",
      "date": "2026-12-16",
      "total": 46,
      "bull": 27,
      "turnBull": 13,
      "turnBear": 4,
      "bear": 2,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 1,
      "bullPct": 58.7,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 31→27；空转多 10→13；多转空 3→4；空 2→2",
      "id": "grid-equipment",
      "code": "GRID EQUIPMENT",
      "score": -2.2,
      "fulfilled": 0,
      "netBias": 25,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "13",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 27/46，空头 2；空转多候选 13，今日转多确认 0，反向转空 4。多 31→27；空转多 10→13；多转空 3→4；空 2→2，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 14,
          "turnBull": 1,
          "turnBear": 26,
          "bear": 5,
          "bullPct": 30.43
        },
        {
          "date": "2026-12-09",
          "bull": 9,
          "turnBull": 2,
          "turnBear": 32,
          "bear": 3,
          "bullPct": 19.57
        },
        {
          "date": "2026-12-10",
          "bull": 11,
          "turnBull": 9,
          "turnBear": 26,
          "bear": 0,
          "bullPct": 23.91
        },
        {
          "date": "2026-12-11",
          "bull": 18,
          "turnBull": 19,
          "turnBear": 4,
          "bear": 5,
          "bullPct": 39.13
        },
        {
          "date": "2026-12-14",
          "bull": 30,
          "turnBull": 15,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 65.22
        },
        {
          "date": "2026-12-15",
          "bull": 31,
          "turnBull": 10,
          "turnBear": 3,
          "bear": 2,
          "bullPct": 67.39
        },
        {
          "date": "2026-12-16",
          "total": 46,
          "bull": 27,
          "turnBull": 13,
          "turnBear": 4,
          "bear": 2,
          "bullPct": 58.7
        }
      ]
    },
    {
      "name": "AIDC",
      "date": "2026-12-16",
      "total": 31,
      "bull": 2,
      "turnBull": 13,
      "turnBear": 1,
      "bear": 15,
      "newBull": 2,
      "confirm": 0,
      "direct": 0,
      "positive": 2,
      "negative": 3,
      "bullPct": 6.45,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 6→2；空转多 8→13；多转空 2→1；空 15→15",
      "id": "aidc",
      "code": "AIDC",
      "score": -3.2,
      "fulfilled": 0,
      "netBias": -13,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "13",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/31，空头 15；空转多候选 13，今日转多确认 0，反向转空 1。多 6→2；空转多 8→13；多转空 2→1；空 15→15，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 11,
          "turnBull": 0,
          "turnBear": 18,
          "bear": 2,
          "bullPct": 35.48
        },
        {
          "date": "2026-12-09",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 30,
          "bear": 1,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-10",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 28,
          "bear": 1,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-11",
          "bull": 2,
          "turnBull": 9,
          "turnBear": 10,
          "bear": 10,
          "bullPct": 6.45
        },
        {
          "date": "2026-12-14",
          "bull": 4,
          "turnBull": 17,
          "turnBear": 0,
          "bear": 10,
          "bullPct": 12.9
        },
        {
          "date": "2026-12-15",
          "bull": 6,
          "turnBull": 8,
          "turnBear": 2,
          "bear": 15,
          "bullPct": 19.35
        },
        {
          "date": "2026-12-16",
          "total": 31,
          "bull": 2,
          "turnBull": 13,
          "turnBear": 1,
          "bear": 15,
          "bullPct": 6.45
        }
      ]
    },
    {
      "name": "电力",
      "date": "2026-12-16",
      "total": 30,
      "bull": 9,
      "turnBull": 14,
      "turnBear": 6,
      "bear": 1,
      "newBull": 2,
      "confirm": 0,
      "direct": 0,
      "positive": 2,
      "negative": 3,
      "bullPct": 30.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 17→9；空转多 5→14；多转空 6→6；空 2→1",
      "id": "power",
      "code": "POWER",
      "score": -3.3,
      "fulfilled": 0,
      "netBias": 8,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "14",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 9/30，空头 1；空转多候选 14，今日转多确认 0，反向转空 6。多 17→9；空转多 5→14；多转空 6→6；空 2→1，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 12,
          "turnBull": 1,
          "turnBear": 15,
          "bear": 2,
          "bullPct": 40.0
        },
        {
          "date": "2026-12-09",
          "bull": 8,
          "turnBull": 0,
          "turnBear": 21,
          "bear": 1,
          "bullPct": 26.67
        },
        {
          "date": "2026-12-10",
          "bull": 6,
          "turnBull": 3,
          "turnBear": 20,
          "bear": 1,
          "bullPct": 20.0
        },
        {
          "date": "2026-12-11",
          "bull": 10,
          "turnBull": 16,
          "turnBear": 2,
          "bear": 2,
          "bullPct": 33.33
        },
        {
          "date": "2026-12-14",
          "bull": 24,
          "turnBull": 3,
          "turnBear": 2,
          "bear": 1,
          "bullPct": 80.0
        },
        {
          "date": "2026-12-15",
          "bull": 17,
          "turnBull": 5,
          "turnBear": 6,
          "bear": 2,
          "bullPct": 56.67
        },
        {
          "date": "2026-12-16",
          "total": 30,
          "bull": 9,
          "turnBull": 14,
          "turnBear": 6,
          "bear": 1,
          "bullPct": 30.0
        }
      ]
    },
    {
      "name": "AI应用",
      "date": "2026-12-16",
      "total": 59,
      "bull": 7,
      "turnBull": 20,
      "turnBear": 8,
      "bear": 24,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 3,
      "bullPct": 11.86,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 14→7；空转多 9→20；多转空 14→8；空 22→24",
      "id": "ai-app",
      "code": "AI APPS",
      "score": -5.1,
      "fulfilled": 0,
      "netBias": -17,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "20",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 7/59，空头 24；空转多候选 20，今日转多确认 0，反向转空 8。多 14→7；空转多 9→20；多转空 14→8；空 22→24，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 20,
          "turnBull": 3,
          "turnBear": 14,
          "bear": 22,
          "bullPct": 33.9
        },
        {
          "date": "2026-12-09",
          "bull": 9,
          "turnBull": 1,
          "turnBear": 35,
          "bear": 14,
          "bullPct": 15.25
        },
        {
          "date": "2026-12-10",
          "bull": 9,
          "turnBull": 4,
          "turnBear": 36,
          "bear": 10,
          "bullPct": 15.25
        },
        {
          "date": "2026-12-11",
          "bull": 9,
          "turnBull": 36,
          "turnBear": 2,
          "bear": 12,
          "bullPct": 15.25
        },
        {
          "date": "2026-12-14",
          "bull": 13,
          "turnBull": 40,
          "turnBear": 1,
          "bear": 5,
          "bullPct": 22.03
        },
        {
          "date": "2026-12-15",
          "bull": 14,
          "turnBull": 9,
          "turnBear": 14,
          "bear": 22,
          "bullPct": 23.73
        },
        {
          "date": "2026-12-16",
          "total": 59,
          "bull": 7,
          "turnBull": 20,
          "turnBear": 8,
          "bear": 24,
          "bullPct": 11.86
        }
      ]
    },
    {
      "name": "算力",
      "date": "2026-12-16",
      "total": 68,
      "bull": 3,
      "turnBull": 6,
      "turnBear": 7,
      "bear": 52,
      "newBull": 1,
      "confirm": 0,
      "direct": 0,
      "positive": 1,
      "negative": 13,
      "bullPct": 4.41,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 8→3；空转多 3→6；多转空 12→7；空 45→52",
      "id": "compute",
      "code": "COMPUTE",
      "score": -17.6,
      "fulfilled": 0,
      "netBias": -49,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "6",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/68，空头 52；空转多候选 6，今日转多确认 0，反向转空 7。多 8→3；空转多 3→6；多转空 12→7；空 45→52，候选回升，等待 5破10 推进。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 45,
          "turnBull": 0,
          "turnBear": 22,
          "bear": 1,
          "bullPct": 66.18
        },
        {
          "date": "2026-12-09",
          "bull": 16,
          "turnBull": 0,
          "turnBear": 49,
          "bear": 3,
          "bullPct": 23.53
        },
        {
          "date": "2026-12-10",
          "bull": 21,
          "turnBull": 0,
          "turnBear": 42,
          "bear": 5,
          "bullPct": 30.88
        },
        {
          "date": "2026-12-11",
          "bull": 13,
          "turnBull": 9,
          "turnBear": 24,
          "bear": 22,
          "bullPct": 19.12
        },
        {
          "date": "2026-12-14",
          "bull": 11,
          "turnBull": 16,
          "turnBear": 12,
          "bear": 29,
          "bullPct": 16.18
        },
        {
          "date": "2026-12-15",
          "bull": 8,
          "turnBull": 3,
          "turnBear": 12,
          "bear": 45,
          "bullPct": 11.76
        },
        {
          "date": "2026-12-16",
          "total": 68,
          "bull": 3,
          "turnBull": 6,
          "turnBear": 7,
          "bear": 52,
          "bullPct": 4.41
        }
      ]
    },
    {
      "name": "网络安全",
      "date": "2026-12-16",
      "total": 39,
      "bull": 10,
      "turnBull": 0,
      "turnBear": 16,
      "bear": 13,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 7,
      "bullPct": 25.64,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 10→10；空转多 0→0；多转空 23→16；空 6→13",
      "id": "网络安全",
      "code": "网络安全",
      "score": -17.9,
      "fulfilled": 0,
      "netBias": -3,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/39，空头 13；空转多候选 0，今日转多确认 0，反向转空 16。多 10→10；空转多 0→0；多转空 23→16；空 6→13，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 39,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 100.0
        },
        {
          "date": "2026-12-09",
          "bull": 32,
          "turnBull": 0,
          "turnBear": 7,
          "bear": 0,
          "bullPct": 82.05
        },
        {
          "date": "2026-12-10",
          "bull": 18,
          "turnBull": 0,
          "turnBear": 21,
          "bear": 0,
          "bullPct": 46.15
        },
        {
          "date": "2026-12-11",
          "bull": 24,
          "turnBull": 3,
          "turnBear": 12,
          "bear": 0,
          "bullPct": 61.54
        },
        {
          "date": "2026-12-14",
          "bull": 21,
          "turnBull": 3,
          "turnBear": 15,
          "bear": 0,
          "bullPct": 53.85
        },
        {
          "date": "2026-12-15",
          "bull": 10,
          "turnBull": 0,
          "turnBear": 23,
          "bear": 6,
          "bullPct": 25.64
        },
        {
          "date": "2026-12-16",
          "total": 39,
          "bull": 10,
          "turnBull": 0,
          "turnBear": 16,
          "bear": 13,
          "bullPct": 25.64
        }
      ]
    },
    {
      "name": "存储",
      "date": "2026-12-16",
      "total": 11,
      "bull": 0,
      "turnBull": 1,
      "turnBear": 3,
      "bear": 7,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 3,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 2→0；空转多 1→1；多转空 2→3；空 6→7",
      "id": "storage",
      "code": "MEMORY",
      "score": -27.3,
      "fulfilled": 0,
      "netBias": -7,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/11，空头 7；空转多候选 1，今日转多确认 0，反向转空 3。多 2→0；空转多 1→1；多转空 2→3；空 6→7，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-08",
          "bull": 4,
          "turnBull": 0,
          "turnBear": 7,
          "bear": 0,
          "bullPct": 36.36
        },
        {
          "date": "2026-12-09",
          "bull": 4,
          "turnBull": 0,
          "turnBear": 7,
          "bear": 0,
          "bullPct": 36.36
        },
        {
          "date": "2026-12-10",
          "bull": 4,
          "turnBull": 1,
          "turnBear": 6,
          "bear": 0,
          "bullPct": 36.36
        },
        {
          "date": "2026-12-11",
          "bull": 4,
          "turnBull": 2,
          "turnBear": 2,
          "bear": 3,
          "bullPct": 36.36
        },
        {
          "date": "2026-12-14",
          "bull": 3,
          "turnBull": 3,
          "turnBear": 1,
          "bear": 4,
          "bullPct": 27.27
        },
        {
          "date": "2026-12-15",
          "bull": 2,
          "turnBull": 1,
          "turnBear": 2,
          "bear": 6,
          "bullPct": 18.18
        },
        {
          "date": "2026-12-16",
          "total": 11,
          "bull": 0,
          "turnBull": 1,
          "turnBear": 3,
          "bear": 7,
          "bullPct": 0.0
        }
      ]
    }
  ],
  "transition": {
    "window": 3,
    "selection": "最近3个交易日空转多候选变化最大的改善组与承压组",
    "labels": [
      "12.14",
      "12.15",
      "12.16"
    ],
    "series": [
      {
        "id": "repair:power",
        "kind": "repair",
        "name": "电力",
        "group_id": "power",
        "color": "#bf2f45",
        "delta": 11,
        "values": [
          3,
          5,
          14
        ]
      },
      {
        "id": "pressure:aerospace",
        "kind": "pressure",
        "name": "商业航天",
        "group_id": "aerospace",
        "color": "#187348",
        "delta": -26,
        "values": [
          34,
          2,
          8
        ]
      }
    ]
  }
};
