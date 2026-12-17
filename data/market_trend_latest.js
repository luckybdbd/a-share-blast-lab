window.MARKET_TREND_DATA = {
  "dataDate": "2026-12-17",
  "generatedAt": "2026-12-17 09:20",
  "reportGeneratedAt": "2026-12-17 09:20",
  "isIntraday": true,
  "session": "intraday",
  "sourceReport": "多空阶段_2026-12-17.xlsx",
  "sourcePath": "C:\\Users\\jiach\\Desktop\\今日盘中\\多空趋势\\多空阶段_2026-12-17.xlsx",
  "sourceBrief": "",
  "summary": "  AI硬件 · 近 7 个交易日（12-09 ~ 12-17）：空明显变多（+118 只），记得减仓 —— 手上 MA5 刚拐头的先处理｜多 31→24 只、空 14→132 只、空转多 1→119、多转空 284→55｜光上游 最明显：多 0→1 只、空 1→5 只",
  "overview": {
    "groups": 23,
    "uniqueStocks": 986,
    "positiveGroups": 5,
    "negativeGroups": 15,
    "positiveTransitions": 29,
    "negativeTransitions": 122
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
      "date": "2026-12-17",
      "total": 67,
      "bull": 54,
      "turnBull": 9,
      "turnBear": 2,
      "bear": 2,
      "newBull": 0,
      "confirm": 8,
      "direct": 0,
      "positive": 8,
      "negative": 1,
      "bullPct": 80.6,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 45→54；空转多 17→9；多转空 4→2；空 1→2",
      "id": "robot",
      "code": "ROBOTICS",
      "score": 22.4,
      "fulfilled": 8,
      "netBias": 52,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "9",
      "setupCaption": "空转多候选",
      "confirmValue": "8",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 54/67，空头 2；空转多候选 9，今日转多确认 8，反向转空 2。多 45→54；空转多 17→9；多转空 4→2；空 1→2，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-09",
          "bull": 13,
          "turnBull": 3,
          "turnBear": 45,
          "bear": 6,
          "bullPct": 19.4
        },
        {
          "date": "2026-12-10",
          "bull": 12,
          "turnBull": 14,
          "turnBear": 39,
          "bear": 2,
          "bullPct": 17.91
        },
        {
          "date": "2026-12-11",
          "bull": 16,
          "turnBull": 39,
          "turnBear": 5,
          "bear": 7,
          "bullPct": 23.88
        },
        {
          "date": "2026-12-14",
          "bull": 22,
          "turnBull": 43,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 32.84
        },
        {
          "date": "2026-12-15",
          "bull": 31,
          "turnBull": 26,
          "turnBear": 3,
          "bear": 7,
          "bullPct": 46.27
        },
        {
          "date": "2026-12-16",
          "bull": 45,
          "turnBull": 17,
          "turnBear": 4,
          "bear": 1,
          "bullPct": 67.16
        },
        {
          "date": "2026-12-17",
          "total": 67,
          "bull": 54,
          "turnBull": 9,
          "turnBear": 2,
          "bear": 2,
          "bullPct": 80.6
        }
      ]
    },
    {
      "name": "储能",
      "date": "2026-12-17",
      "total": 15,
      "bull": 1,
      "turnBull": 10,
      "turnBear": 2,
      "bear": 2,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 0,
      "bullPct": 6.67,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 0→1；空转多 13→10；多转空 0→2；空 2→2",
      "id": "energy-storage",
      "code": "ENERGY STORAGE",
      "score": 13.3,
      "fulfilled": 1,
      "netBias": -1,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/15，空头 2；空转多候选 10，今日转多确认 1，反向转空 2。多 0→1；空转多 13→10；多转空 0→2；空 2→2，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 0,
          "turnBull": 13,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-17",
          "total": 15,
          "bull": 1,
          "turnBull": 10,
          "turnBear": 2,
          "bear": 2,
          "bullPct": 6.67
        }
      ]
    },
    {
      "name": "半导体芯片",
      "date": "2026-12-17",
      "total": 44,
      "bull": 6,
      "turnBull": 10,
      "turnBear": 6,
      "bear": 22,
      "newBull": 2,
      "confirm": 3,
      "direct": 0,
      "positive": 5,
      "negative": 3,
      "bullPct": 13.64,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→6；空转多 15→10；多转空 5→6；空 21→22",
      "id": "semiconductor",
      "code": "SEMICONDUCTOR",
      "score": 11.4,
      "fulfilled": 3,
      "netBias": -16,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 6/44，空头 22；空转多候选 10，今日转多确认 3，反向转空 6。多 3→6；空转多 15→10；多转空 5→6；空 21→22，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 3,
          "turnBull": 15,
          "turnBear": 5,
          "bear": 21,
          "bullPct": 6.82
        },
        {
          "date": "2026-12-17",
          "total": 44,
          "bull": 6,
          "turnBull": 10,
          "turnBear": 6,
          "bear": 22,
          "bullPct": 13.64
        }
      ]
    },
    {
      "name": "存储",
      "date": "2026-12-17",
      "total": 11,
      "bull": 0,
      "turnBull": 2,
      "turnBear": 5,
      "bear": 4,
      "newBull": 1,
      "confirm": 0,
      "direct": 0,
      "positive": 1,
      "negative": 0,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 0→0；空转多 2→2；多转空 4→5；空 5→4",
      "id": "storage",
      "code": "MEMORY",
      "score": 9.1,
      "fulfilled": 0,
      "netBias": -4,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/11，空头 4；空转多候选 2，今日转多确认 0，反向转空 5。多 0→0；空转多 2→2；多转空 4→5；空 5→4，候选回升，等待 5破10 推进。",
      "history": [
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
          "bull": 0,
          "turnBull": 2,
          "turnBear": 4,
          "bear": 5,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-17",
          "total": 11,
          "bull": 0,
          "turnBull": 2,
          "turnBear": 5,
          "bear": 4,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "商业航天",
      "date": "2026-12-17",
      "total": 44,
      "bull": 4,
      "turnBull": 8,
      "turnBear": 9,
      "bear": 23,
      "newBull": 2,
      "confirm": 1,
      "direct": 0,
      "positive": 3,
      "negative": 2,
      "bullPct": 9.09,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→4；空转多 9→8；多转空 7→9；空 25→23",
      "id": "aerospace",
      "code": "AEROSPACE",
      "score": 4.5,
      "fulfilled": 1,
      "netBias": -19,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "8",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 4/44，空头 23；空转多候选 8，今日转多确认 1，反向转空 9。多 3→4；空转多 9→8；多转空 7→9；空 25→23，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 3,
          "turnBull": 9,
          "turnBear": 7,
          "bear": 25,
          "bullPct": 6.82
        },
        {
          "date": "2026-12-17",
          "total": 44,
          "bull": 4,
          "turnBull": 8,
          "turnBear": 9,
          "bear": 23,
          "bullPct": 9.09
        }
      ]
    },
    {
      "name": "电力",
      "date": "2026-12-17",
      "total": 30,
      "bull": 8,
      "turnBull": 7,
      "turnBear": 14,
      "bear": 1,
      "newBull": 1,
      "confirm": 1,
      "direct": 0,
      "positive": 2,
      "negative": 3,
      "bullPct": 26.67,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 11→8；空转多 11→7；多转空 6→14；空 2→1",
      "id": "power",
      "code": "POWER",
      "score": 0.0,
      "fulfilled": 1,
      "netBias": 7,
      "phase": "结构分化",
      "badge": "临界观察",
      "tone": "amber",
      "setup": "7",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/30，空头 1；空转多候选 7，今日转多确认 1，反向转空 14。多 11→8；空转多 11→7；多转空 6→14；空 2→1，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 11,
          "turnBull": 11,
          "turnBear": 6,
          "bear": 2,
          "bullPct": 36.67
        },
        {
          "date": "2026-12-17",
          "total": 30,
          "bull": 8,
          "turnBull": 7,
          "turnBear": 14,
          "bear": 1,
          "bullPct": 26.67
        }
      ]
    },
    {
      "name": "AIDC",
      "date": "2026-12-17",
      "total": 31,
      "bull": 1,
      "turnBull": 16,
      "turnBear": 3,
      "bear": 11,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 0,
      "bullPct": 3.23,
      "state": "结构分化",
      "action": "等下一次候选池方向变化",
      "change": "多 2→1；空转多 17→16；多转空 1→3；空 11→11",
      "id": "aidc",
      "code": "AIDC",
      "score": 0.0,
      "fulfilled": 0,
      "netBias": -10,
      "phase": "结构分化",
      "badge": "临界观察",
      "tone": "amber",
      "setup": "16",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/31，空头 11；空转多候选 16，今日转多确认 0，反向转空 3。多 2→1；空转多 17→16；多转空 1→3；空 11→11，等下一次候选池方向变化。",
      "history": [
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
          "bull": 2,
          "turnBull": 17,
          "turnBear": 1,
          "bear": 11,
          "bullPct": 6.45
        },
        {
          "date": "2026-12-17",
          "total": 31,
          "bull": 1,
          "turnBull": 16,
          "turnBear": 3,
          "bear": 11,
          "bullPct": 3.23
        }
      ]
    },
    {
      "name": "CPO",
      "date": "2026-12-17",
      "total": 45,
      "bull": 0,
      "turnBull": 35,
      "turnBear": 4,
      "bear": 6,
      "newBull": 1,
      "confirm": 0,
      "direct": 0,
      "positive": 1,
      "negative": 1,
      "bullPct": 0.0,
      "state": "空转多试探",
      "action": "候选回升，等待 5破10 推进",
      "change": "多 0→0；空转多 36→35；多转空 2→4；空 7→6",
      "id": "cpo",
      "code": "CPO",
      "score": 0.0,
      "fulfilled": 0,
      "netBias": -6,
      "phase": "结构分化",
      "badge": "临界观察",
      "tone": "amber",
      "setup": "35",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/45，空头 6；空转多候选 35，今日转多确认 0，反向转空 4。多 0→0；空转多 36→35；多转空 2→4；空 7→6，候选回升，等待 5破10 推进。",
      "history": [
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
          "bull": 0,
          "turnBull": 36,
          "turnBear": 2,
          "bear": 7,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-17",
          "total": 45,
          "bull": 0,
          "turnBull": 35,
          "turnBear": 4,
          "bear": 6,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "固态锂电",
      "date": "2026-12-17",
      "total": 55,
      "bull": 20,
      "turnBull": 33,
      "turnBear": 1,
      "bear": 1,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 2,
      "bullPct": 36.36,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 30→20；空转多 25→33；多转空 0→1；空 0→1",
      "id": "solid-state-battery",
      "code": "SOLID-STATE BATTERY",
      "score": -3.6,
      "fulfilled": 0,
      "netBias": 19,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "33",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 20/55，空头 1；空转多候选 33，今日转多确认 0，反向转空 1。多 30→20；空转多 25→33；多转空 0→1；空 0→1，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 30,
          "turnBull": 25,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 54.55
        },
        {
          "date": "2026-12-17",
          "total": 55,
          "bull": 20,
          "turnBull": 33,
          "turnBear": 1,
          "bear": 1,
          "bullPct": 36.36
        }
      ]
    },
    {
      "name": "光上游",
      "date": "2026-12-17",
      "total": 23,
      "bull": 1,
      "turnBull": 14,
      "turnBear": 3,
      "bear": 5,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 2,
      "bullPct": 4.35,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 1→1；空转多 17→14；多转空 1→3；空 4→5",
      "id": "optics",
      "code": "OPTICS",
      "score": -8.7,
      "fulfilled": 0,
      "netBias": -4,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "14",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/23，空头 5；空转多候选 14，今日转多确认 0，反向转空 3。多 1→1；空转多 17→14；多转空 1→3；空 4→5，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 1,
          "turnBull": 17,
          "turnBear": 1,
          "bear": 4,
          "bullPct": 4.35
        },
        {
          "date": "2026-12-17",
          "total": 23,
          "bull": 1,
          "turnBull": 14,
          "turnBear": 3,
          "bear": 5,
          "bullPct": 4.35
        }
      ]
    },
    {
      "name": "算力",
      "date": "2026-12-17",
      "total": 68,
      "bull": 3,
      "turnBull": 5,
      "turnBear": 7,
      "bear": 53,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 6,
      "bullPct": 4.41,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 4→3；空转多 10→5；多转空 5→7；空 49→53",
      "id": "compute",
      "code": "COMPUTE",
      "score": -8.8,
      "fulfilled": 0,
      "netBias": -50,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/68，空头 53；空转多候选 5，今日转多确认 0，反向转空 7。多 4→3；空转多 10→5；多转空 5→7；空 49→53，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 4,
          "turnBull": 10,
          "turnBear": 5,
          "bear": 49,
          "bullPct": 5.88
        },
        {
          "date": "2026-12-17",
          "total": 68,
          "bull": 3,
          "turnBull": 5,
          "turnBear": 7,
          "bear": 53,
          "bullPct": 4.41
        }
      ]
    },
    {
      "name": "金属矿业",
      "date": "2026-12-17",
      "total": 39,
      "bull": 12,
      "turnBull": 5,
      "turnBear": 13,
      "bear": 9,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 6,
      "bullPct": 30.77,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 15→12；空转多 7→5；多转空 9→13；空 8→9",
      "id": "metal-mining",
      "code": "METAL MINING",
      "score": -10.3,
      "fulfilled": 1,
      "netBias": 3,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 12/39，空头 9；空转多候选 5，今日转多确认 1，反向转空 13。多 15→12；空转多 7→5；多转空 9→13；空 8→9，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 15,
          "turnBull": 7,
          "turnBear": 9,
          "bear": 8,
          "bullPct": 38.46
        },
        {
          "date": "2026-12-17",
          "total": 39,
          "bull": 12,
          "turnBull": 5,
          "turnBear": 13,
          "bear": 9,
          "bullPct": 30.77
        }
      ]
    },
    {
      "name": "药",
      "date": "2026-12-17",
      "total": 86,
      "bull": 18,
      "turnBull": 17,
      "turnBear": 32,
      "bear": 19,
      "newBull": 0,
      "confirm": 2,
      "direct": 0,
      "positive": 2,
      "negative": 14,
      "bullPct": 20.93,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 29→18；空转多 28→17；多转空 16→32；空 13→19",
      "id": "pharma",
      "code": "PHARMA",
      "score": -11.6,
      "fulfilled": 2,
      "netBias": -1,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "17",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 18/86，空头 19；空转多候选 17，今日转多确认 2，反向转空 32。多 29→18；空转多 28→17；多转空 16→32；空 13→19，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 29,
          "turnBull": 28,
          "turnBear": 16,
          "bear": 13,
          "bullPct": 33.72
        },
        {
          "date": "2026-12-17",
          "total": 86,
          "bull": 18,
          "turnBull": 17,
          "turnBear": 32,
          "bear": 19,
          "bullPct": 20.93
        }
      ]
    },
    {
      "name": "互金证券",
      "date": "2026-12-17",
      "total": 60,
      "bull": 12,
      "turnBull": 7,
      "turnBear": 19,
      "bear": 22,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 7,
      "bullPct": 20.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 16→12；空转多 17→7；多转空 6→19；空 21→22",
      "id": "fintech",
      "code": "FINTECH",
      "score": -11.7,
      "fulfilled": 0,
      "netBias": -10,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "7",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 12/60，空头 22；空转多候选 7，今日转多确认 0，反向转空 19。多 16→12；空转多 17→7；多转空 6→19；空 21→22，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 16,
          "turnBull": 17,
          "turnBear": 6,
          "bear": 21,
          "bullPct": 26.67
        },
        {
          "date": "2026-12-17",
          "total": 60,
          "bull": 12,
          "turnBull": 7,
          "turnBear": 19,
          "bear": 22,
          "bullPct": 20.0
        }
      ]
    },
    {
      "name": "PCB",
      "date": "2026-12-17",
      "total": 67,
      "bull": 1,
      "turnBull": 34,
      "turnBear": 8,
      "bear": 24,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 8,
      "bullPct": 1.49,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 1→1；空转多 49→34；多转空 0→8；空 17→24",
      "id": "pcb",
      "code": "PCB",
      "score": -11.9,
      "fulfilled": 0,
      "netBias": -23,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "34",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/67，空头 24；空转多候选 34，今日转多确认 0，反向转空 8。多 1→1；空转多 49→34；多转空 0→8；空 17→24，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 1,
          "turnBull": 49,
          "turnBear": 0,
          "bear": 17,
          "bullPct": 1.49
        },
        {
          "date": "2026-12-17",
          "total": 67,
          "bull": 1,
          "turnBull": 34,
          "turnBear": 8,
          "bear": 24,
          "bullPct": 1.49
        }
      ]
    },
    {
      "name": "AI应用",
      "date": "2026-12-17",
      "total": 59,
      "bull": 8,
      "turnBull": 11,
      "turnBear": 22,
      "bear": 18,
      "newBull": 1,
      "confirm": 1,
      "direct": 0,
      "positive": 2,
      "negative": 11,
      "bullPct": 13.56,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 9→8；空转多 30→11；多转空 9→22；空 11→18",
      "id": "ai-app",
      "code": "AI APPS",
      "score": -13.6,
      "fulfilled": 1,
      "netBias": -10,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "11",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/59，空头 18；空转多候选 11，今日转多确认 1，反向转空 22。多 9→8；空转多 30→11；多转空 9→22；空 11→18，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 9,
          "turnBull": 30,
          "turnBear": 9,
          "bear": 11,
          "bullPct": 15.25
        },
        {
          "date": "2026-12-17",
          "total": 59,
          "bull": 8,
          "turnBull": 11,
          "turnBear": 22,
          "bear": 18,
          "bullPct": 13.56
        }
      ]
    },
    {
      "name": "军工",
      "date": "2026-12-17",
      "total": 29,
      "bull": 0,
      "turnBull": 6,
      "turnBear": 6,
      "bear": 17,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 4,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 3→0；空转多 7→6；多转空 4→6；空 15→17",
      "id": "defense",
      "code": "DEFENSE",
      "score": -13.8,
      "fulfilled": 0,
      "netBias": -17,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "6",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/29，空头 17；空转多候选 6，今日转多确认 0，反向转空 6。多 3→0；空转多 7→6；多转空 4→6；空 15→17，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 2,
          "turnBull": 8,
          "turnBear": 4,
          "bear": 15,
          "bullPct": 6.9
        },
        {
          "date": "2026-12-17",
          "total": 29,
          "bull": 0,
          "turnBull": 6,
          "turnBear": 6,
          "bear": 17,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "半导体设备",
      "date": "2026-12-17",
      "total": 48,
      "bull": 10,
      "turnBull": 4,
      "turnBear": 10,
      "bear": 24,
      "newBull": 1,
      "confirm": 1,
      "direct": 0,
      "positive": 2,
      "negative": 10,
      "bullPct": 20.83,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→10；空转多 12→4；多转空 4→10；空 19→24",
      "id": "equipment",
      "code": "SEMI CAP",
      "score": -14.6,
      "fulfilled": 1,
      "netBias": -14,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "4",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/48，空头 24；空转多候选 4，今日转多确认 1，反向转空 10。多 13→10；空转多 12→4；多转空 4→10；空 19→24，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 12,
          "turnBull": 12,
          "turnBear": 4,
          "bear": 19,
          "bullPct": 25.53
        },
        {
          "date": "2026-12-17",
          "total": 48,
          "bull": 10,
          "turnBull": 4,
          "turnBear": 10,
          "bear": 24,
          "bullPct": 20.83
        }
      ]
    },
    {
      "name": "电网设备",
      "date": "2026-12-17",
      "total": 46,
      "bull": 18,
      "turnBull": 10,
      "turnBear": 16,
      "bear": 2,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 11,
      "bullPct": 39.13,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 30→18；空转多 12→10；多转空 2→16；空 2→2",
      "id": "grid-equipment",
      "code": "GRID EQUIPMENT",
      "score": -19.6,
      "fulfilled": 1,
      "netBias": 16,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "10",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 18/46，空头 2；空转多候选 10，今日转多确认 1，反向转空 16。多 30→18；空转多 12→10；多转空 2→16；空 2→2，修复进入确认，观察扩散。",
      "history": [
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
          "bull": 30,
          "turnBull": 12,
          "turnBear": 2,
          "bear": 2,
          "bullPct": 65.22
        },
        {
          "date": "2026-12-17",
          "total": 46,
          "bull": 18,
          "turnBull": 10,
          "turnBear": 16,
          "bear": 2,
          "bullPct": 39.13
        }
      ]
    },
    {
      "name": "半导体上游",
      "date": "2026-12-17",
      "total": 48,
      "bull": 5,
      "turnBull": 4,
      "turnBear": 16,
      "bear": 23,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 10,
      "bullPct": 10.42,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 7→5；空转多 22→4；多转空 3→16；空 16→23",
      "id": "semiconductor-upstream",
      "code": "SEMI MATERIALS",
      "score": -20.8,
      "fulfilled": 0,
      "netBias": -18,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "4",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/48，空头 23；空转多候选 4，今日转多确认 0，反向转空 16。多 7→5；空转多 22→4；多转空 3→16；空 16→23，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 7,
          "turnBull": 22,
          "turnBear": 3,
          "bear": 16,
          "bullPct": 14.58
        },
        {
          "date": "2026-12-17",
          "total": 48,
          "bull": 5,
          "turnBull": 4,
          "turnBear": 16,
          "bear": 23,
          "bullPct": 10.42
        }
      ]
    },
    {
      "name": "黄金白银",
      "date": "2026-12-17",
      "total": 22,
      "bull": 3,
      "turnBull": 0,
      "turnBear": 13,
      "bear": 6,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 5,
      "bullPct": 13.64,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 6→3；空转多 2→0；多转空 11→13；空 3→6",
      "id": "黄金白银",
      "code": "黄金白银",
      "score": -22.7,
      "fulfilled": 0,
      "netBias": -3,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/22，空头 6；空转多候选 0，今日转多确认 0，反向转空 13。多 6→3；空转多 2→0；多转空 11→13；空 3→6，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 6,
          "turnBull": 2,
          "turnBear": 11,
          "bear": 3,
          "bullPct": 27.27
        },
        {
          "date": "2026-12-17",
          "total": 22,
          "bull": 3,
          "turnBull": 0,
          "turnBear": 13,
          "bear": 6,
          "bullPct": 13.64
        }
      ]
    },
    {
      "name": "MLCC",
      "date": "2026-12-17",
      "total": 13,
      "bull": 0,
      "turnBull": 0,
      "turnBear": 0,
      "bear": 13,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 3,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 0→0；空转多 3→0；多转空 0→0；空 10→13",
      "id": "mlcc",
      "code": "PASSIVE",
      "score": -23.1,
      "fulfilled": 0,
      "netBias": -13,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/13，空头 13；空转多候选 0，今日转多确认 0，反向转空 0。多 0→0；空转多 3→0；多转空 0→0；空 10→13，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 0,
          "turnBull": 3,
          "turnBear": 0,
          "bear": 10,
          "bullPct": 0.0
        },
        {
          "date": "2026-12-17",
          "total": 13,
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 13,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "网络安全",
      "date": "2026-12-17",
      "total": 39,
      "bull": 3,
      "turnBull": 1,
      "turnBear": 14,
      "bear": 21,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 13,
      "bullPct": 7.69,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 6→3；空转多 1→1；多转空 19→14；空 13→21",
      "id": "网络安全",
      "code": "网络安全",
      "score": -33.3,
      "fulfilled": 0,
      "netBias": -18,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/39，空头 21；空转多候选 1，今日转多确认 0，反向转空 14。多 6→3；空转多 1→1；多转空 19→14；空 13→21，先处理跌破 MA5 / MA10 的标的。",
      "history": [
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
          "bull": 6,
          "turnBull": 1,
          "turnBear": 19,
          "bear": 13,
          "bullPct": 15.38
        },
        {
          "date": "2026-12-17",
          "total": 39,
          "bull": 3,
          "turnBull": 1,
          "turnBear": 14,
          "bear": 21,
          "bullPct": 7.69
        }
      ]
    }
  ],
  "transition": {
    "window": 3,
    "selection": "最近3个交易日空转多候选变化最大的改善组与承压组",
    "labels": [
      "12.15",
      "12.16",
      "12.17"
    ],
    "series": [
      {
        "id": "repair:cpo",
        "kind": "repair",
        "name": "CPO",
        "group_id": "cpo",
        "color": "#bf2f45",
        "delta": 25,
        "values": [
          10,
          36,
          35
        ]
      },
      {
        "id": "pressure:robot",
        "kind": "pressure",
        "name": "机器人",
        "group_id": "robot",
        "color": "#187348",
        "delta": -17,
        "values": [
          26,
          17,
          9
        ]
      }
    ]
  }
};
