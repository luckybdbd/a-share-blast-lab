window.MARKET_TREND_DATA = {
  "dataDate": "2026-12-15",
  "generatedAt": "2026-12-15 10:04",
  "reportGeneratedAt": "2026-12-15 10:04",
  "isIntraday": true,
  "session": "intraday",
  "sourceReport": "多空阶段_2026-12-15.xlsx",
  "sourcePath": "C:\\Users\\jiach\\Desktop\\今日盘中\\多空趋势\\多空阶段_2026-12-15.xlsx",
  "sourceBrief": "",
  "summary": "  AI硬件 · 近 7 个交易日（12-07 ~ 12-15）：空明显变多（+264 只），记得减仓 —— 手上 MA5 刚拐头的先处理｜多 24→23 只、空 7→271 只、空转多 0→8、多转空 299→28｜半导体 最明显：多 13→19 只、空 4→98 只",
  "overview": {
    "groups": 23,
    "uniqueStocks": 987,
    "positiveGroups": 0,
    "negativeGroups": 23,
    "positiveTransitions": 34,
    "negativeTransitions": 415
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
      "date": "2026-12-15",
      "total": 68,
      "bull": 24,
      "turnBull": 20,
      "turnBear": 11,
      "bear": 13,
      "newBull": 0,
      "confirm": 5,
      "direct": 0,
      "positive": 5,
      "negative": 14,
      "bullPct": 35.29,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 23→24；空转多 43→20；多转空 0→11；空 2→13",
      "id": "robot",
      "code": "ROBOTICS",
      "score": -5.9,
      "fulfilled": 5,
      "netBias": 11,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "20",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 24/68，空头 13；空转多候选 20，今日转多确认 5，反向转空 11。多 23→24；空转多 43→20；多转空 0→11；空 2→13，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 2,
          "turnBull": 0,
          "turnBear": 56,
          "bear": 9,
          "bullPct": 2.99
        },
        {
          "date": "2026-12-08",
          "bull": 10,
          "turnBull": 1,
          "turnBear": 43,
          "bear": 13,
          "bullPct": 14.93
        },
        {
          "date": "2026-12-09",
          "bull": 14,
          "turnBull": 3,
          "turnBear": 44,
          "bear": 6,
          "bullPct": 20.9
        },
        {
          "date": "2026-12-10",
          "bull": 13,
          "turnBull": 14,
          "turnBear": 38,
          "bear": 2,
          "bullPct": 19.4
        },
        {
          "date": "2026-12-11",
          "bull": 17,
          "turnBull": 38,
          "turnBear": 5,
          "bear": 7,
          "bullPct": 25.37
        },
        {
          "date": "2026-12-14",
          "bull": 23,
          "turnBull": 42,
          "turnBear": 0,
          "bear": 2,
          "bullPct": 34.33
        },
        {
          "date": "2026-12-15",
          "total": 68,
          "bull": 24,
          "turnBull": 20,
          "turnBear": 11,
          "bear": 13,
          "bullPct": 35.29
        }
      ]
    },
    {
      "name": "互金证券",
      "date": "2026-12-15",
      "total": 60,
      "bull": 14,
      "turnBull": 9,
      "turnBear": 7,
      "bear": 30,
      "newBull": 0,
      "confirm": 9,
      "direct": 0,
      "positive": 9,
      "negative": 22,
      "bullPct": 23.33,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 8→14；空转多 39→9；多转空 2→7；空 11→30",
      "id": "fintech",
      "code": "FINTECH",
      "score": -6.7,
      "fulfilled": 9,
      "netBias": -16,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "9",
      "setupCaption": "空转多候选",
      "confirmValue": "9",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 14/60，空头 30；空转多候选 9，今日转多确认 9，反向转空 7。多 8→14；空转多 39→9；多转空 2→7；空 11→30，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 2,
          "turnBull": 0,
          "turnBear": 29,
          "bear": 29,
          "bullPct": 3.33
        },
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
          "total": 60,
          "bull": 14,
          "turnBull": 9,
          "turnBear": 7,
          "bear": 30,
          "bullPct": 23.33
        }
      ]
    },
    {
      "name": "固态锂电",
      "date": "2026-12-15",
      "total": 55,
      "bull": 17,
      "turnBull": 19,
      "turnBear": 3,
      "bear": 16,
      "newBull": 0,
      "confirm": 5,
      "direct": 0,
      "positive": 5,
      "negative": 16,
      "bullPct": 30.91,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→17；空转多 41→19；多转空 0→3；空 1→16",
      "id": "solid-state-battery",
      "code": "SOLID-STATE BATTERY",
      "score": -10.9,
      "fulfilled": 5,
      "netBias": 1,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "19",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 17/55，空头 16；空转多候选 19，今日转多确认 5，反向转空 3。多 13→17；空转多 41→19；多转空 0→3；空 1→16，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 50,
          "bear": 4,
          "bullPct": 1.82
        },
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
          "total": 55,
          "bull": 17,
          "turnBull": 19,
          "turnBear": 3,
          "bear": 16,
          "bullPct": 30.91
        }
      ]
    },
    {
      "name": "电力",
      "date": "2026-12-15",
      "total": 30,
      "bull": 15,
      "turnBull": 8,
      "turnBear": 7,
      "bear": 0,
      "newBull": 1,
      "confirm": 1,
      "direct": 0,
      "positive": 2,
      "negative": 7,
      "bullPct": 50.0,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 24→15；空转多 3→8；多转空 2→7；空 1→0",
      "id": "power",
      "code": "POWER",
      "score": -13.3,
      "fulfilled": 1,
      "netBias": 15,
      "phase": "结构承压",
      "badge": "等待止跌",
      "tone": "cyan",
      "setup": "8",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 15/30，空头 0；空转多候选 8，今日转多确认 1，反向转空 7。多 24→15；空转多 3→8；多转空 2→7；空 1→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 3,
          "turnBull": 2,
          "turnBear": 25,
          "bear": 0,
          "bullPct": 10.0
        },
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
          "total": 30,
          "bull": 15,
          "turnBull": 8,
          "turnBear": 7,
          "bear": 0,
          "bullPct": 50.0
        }
      ]
    },
    {
      "name": "半导体设备",
      "date": "2026-12-15",
      "total": 48,
      "bull": 8,
      "turnBull": 2,
      "turnBear": 8,
      "bear": 30,
      "newBull": 0,
      "confirm": 2,
      "direct": 0,
      "positive": 2,
      "negative": 14,
      "bullPct": 16.67,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 9→8；空转多 19→2；多转空 2→8；空 18→30",
      "id": "equipment",
      "code": "SEMI CAP",
      "score": -20.8,
      "fulfilled": 2,
      "netBias": -22,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/48，空头 30；空转多候选 2，今日转多确认 2，反向转空 8。多 9→8；空转多 19→2；多转空 2→8；空 18→30，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 9,
          "turnBull": 0,
          "turnBear": 38,
          "bear": 1,
          "bullPct": 18.75
        },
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
          "total": 48,
          "bull": 8,
          "turnBull": 2,
          "turnBear": 8,
          "bear": 30,
          "bullPct": 16.67
        }
      ]
    },
    {
      "name": "电网设备",
      "date": "2026-12-15",
      "total": 46,
      "bull": 26,
      "turnBull": 7,
      "turnBear": 6,
      "bear": 7,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 10,
      "bullPct": 56.52,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 30→26；空转多 15→7；多转空 0→6；空 1→7",
      "id": "grid-equipment",
      "code": "GRID EQUIPMENT",
      "score": -21.7,
      "fulfilled": 0,
      "netBias": 19,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "7",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 26/46，空头 7；空转多候选 7，今日转多确认 0，反向转空 6。多 30→26；空转多 15→7；多转空 0→6；空 1→7，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 5,
          "turnBull": 1,
          "turnBear": 38,
          "bear": 2,
          "bullPct": 10.87
        },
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
          "total": 46,
          "bull": 26,
          "turnBull": 7,
          "turnBear": 6,
          "bear": 7,
          "bullPct": 56.52
        }
      ]
    },
    {
      "name": "MLCC",
      "date": "2026-12-15",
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
          "date": "2026-12-07",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 10,
          "bear": 0,
          "bullPct": 23.08
        },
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
      "name": "药",
      "date": "2026-12-15",
      "total": 86,
      "bull": 29,
      "turnBull": 8,
      "turnBear": 22,
      "bear": 27,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 25,
      "bullPct": 33.72,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 32→29；空转多 42→8；多转空 4→22；空 8→27",
      "id": "pharma",
      "code": "PHARMA",
      "score": -26.7,
      "fulfilled": 1,
      "netBias": 2,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "8",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 29/86，空头 27；空转多候选 8，今日转多确认 1，反向转空 22。多 32→29；空转多 42→8；多转空 4→22；空 8→27，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 8,
          "turnBull": 3,
          "turnBear": 57,
          "bear": 18,
          "bullPct": 9.3
        },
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
          "total": 86,
          "bull": 29,
          "turnBull": 8,
          "turnBear": 22,
          "bear": 27,
          "bullPct": 33.72
        }
      ]
    },
    {
      "name": "AI应用",
      "date": "2026-12-15",
      "total": 59,
      "bull": 14,
      "turnBull": 5,
      "turnBear": 13,
      "bear": 27,
      "newBull": 0,
      "confirm": 5,
      "direct": 0,
      "positive": 5,
      "negative": 26,
      "bullPct": 23.73,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→14；空转多 40→5；多转空 1→13；空 5→27",
      "id": "ai-app",
      "code": "AI APPS",
      "score": -27.1,
      "fulfilled": 5,
      "netBias": -13,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "5",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 14/59，空头 27；空转多候选 5，今日转多确认 5，反向转空 13。多 13→14；空转多 40→5；多转空 1→13；空 5→27，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 5,
          "turnBull": 0,
          "turnBear": 33,
          "bear": 21,
          "bullPct": 8.47
        },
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
          "total": 59,
          "bull": 14,
          "turnBull": 5,
          "turnBear": 13,
          "bear": 27,
          "bullPct": 23.73
        }
      ]
    },
    {
      "name": "算力",
      "date": "2026-12-15",
      "total": 68,
      "bull": 7,
      "turnBull": 2,
      "turnBear": 11,
      "bear": 48,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 23,
      "bullPct": 10.29,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 11→7；空转多 16→2；多转空 12→11；空 29→48",
      "id": "compute",
      "code": "COMPUTE",
      "score": -33.8,
      "fulfilled": 0,
      "netBias": -41,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 7/68，空头 48；空转多候选 2，今日转多确认 0，反向转空 11。多 11→7；空转多 16→2；多转空 12→11；空 29→48，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 21,
          "turnBull": 0,
          "turnBear": 46,
          "bear": 1,
          "bullPct": 30.88
        },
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
          "total": 68,
          "bull": 7,
          "turnBull": 2,
          "turnBear": 11,
          "bear": 48,
          "bullPct": 10.29
        }
      ]
    },
    {
      "name": "半导体芯片",
      "date": "2026-12-15",
      "total": 44,
      "bull": 5,
      "turnBull": 2,
      "turnBear": 6,
      "bear": 31,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 15,
      "bullPct": 11.36,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 4→5；空转多 20→2；多转空 3→6；空 17→31",
      "id": "semiconductor",
      "code": "SEMICONDUCTOR",
      "score": -34.1,
      "fulfilled": 0,
      "netBias": -26,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/44，空头 31；空转多候选 2，今日转多确认 0，反向转空 6。多 4→5；空转多 20→2；多转空 3→6；空 17→31，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 39,
          "bear": 2,
          "bullPct": 6.82
        },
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
          "total": 44,
          "bull": 5,
          "turnBull": 2,
          "turnBear": 6,
          "bear": 31,
          "bullPct": 11.36
        }
      ]
    },
    {
      "name": "网络安全",
      "date": "2026-12-15",
      "total": 39,
      "bull": 10,
      "turnBull": 0,
      "turnBear": 23,
      "bear": 6,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 16,
      "bullPct": 25.64,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 21→10；空转多 3→0；多转空 15→23；空 0→6",
      "id": "网络安全",
      "code": "网络安全",
      "score": -41.0,
      "fulfilled": 0,
      "netBias": 4,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/39，空头 6；空转多候选 0，今日转多确认 0，反向转空 23。多 21→10；空转多 3→0；多转空 15→23；空 0→6，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 37,
          "turnBull": 0,
          "turnBear": 2,
          "bear": 0,
          "bullPct": 94.87
        },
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
          "total": 39,
          "bull": 10,
          "turnBull": 0,
          "turnBear": 23,
          "bear": 6,
          "bullPct": 25.64
        }
      ]
    },
    {
      "name": "半导体上游",
      "date": "2026-12-15",
      "total": 48,
      "bull": 6,
      "turnBull": 0,
      "turnBear": 5,
      "bear": 37,
      "newBull": 0,
      "confirm": 2,
      "direct": 0,
      "positive": 2,
      "negative": 25,
      "bullPct": 12.5,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→6；空转多 30→0；多转空 1→5；空 12→37",
      "id": "semiconductor-upstream",
      "code": "SEMI MATERIALS",
      "score": -43.8,
      "fulfilled": 2,
      "netBias": -31,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 6/48，空头 37；空转多候选 0，今日转多确认 2，反向转空 5。多 5→6；空转多 30→0；多转空 1→5；空 12→37，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 46,
          "bear": 1,
          "bullPct": 2.08
        },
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
          "total": 48,
          "bull": 6,
          "turnBull": 0,
          "turnBear": 5,
          "bear": 37,
          "bullPct": 12.5
        }
      ]
    },
    {
      "name": "军工",
      "date": "2026-12-15",
      "total": 29,
      "bull": 2,
      "turnBull": 4,
      "turnBear": 6,
      "bear": 17,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 15,
      "bullPct": 6.9,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 6→2；空转多 16→4；多转空 0→6；空 7→17",
      "id": "defense",
      "code": "DEFENSE",
      "score": -44.8,
      "fulfilled": 1,
      "netBias": -15,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "4",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/29，空头 17；空转多候选 4，今日转多确认 1，反向转空 6。多 6→2；空转多 16→4；多转空 0→6；空 7→17，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 28,
          "bear": 0,
          "bullPct": 3.45
        },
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
          "total": 29,
          "bull": 2,
          "turnBull": 4,
          "turnBear": 6,
          "bear": 17,
          "bullPct": 6.9
        }
      ]
    },
    {
      "name": "AIDC",
      "date": "2026-12-15",
      "total": 31,
      "bull": 3,
      "turnBull": 0,
      "turnBear": 4,
      "bear": 24,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 16,
      "bullPct": 9.68,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 4→3；空转多 17→0；多转空 0→4；空 10→24",
      "id": "aidc",
      "code": "AIDC",
      "score": -45.2,
      "fulfilled": 1,
      "netBias": -21,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 3/31，空头 24；空转多候选 0，今日转多确认 1，反向转空 4。多 4→3；空转多 17→0；多转空 0→4；空 10→24，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 30,
          "bear": 1,
          "bullPct": 0.0
        },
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
          "total": 31,
          "bull": 3,
          "turnBull": 0,
          "turnBear": 4,
          "bear": 24,
          "bullPct": 9.68
        }
      ]
    },
    {
      "name": "存储",
      "date": "2026-12-15",
      "total": 11,
      "bull": 0,
      "turnBull": 1,
      "turnBear": 4,
      "bear": 6,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 5,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 3→0；空转多 3→1；多转空 1→4；空 4→6",
      "id": "storage",
      "code": "MEMORY",
      "score": -45.5,
      "fulfilled": 0,
      "netBias": -6,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/11，空头 6；空转多候选 1，今日转多确认 0，反向转空 4。多 3→0；空转多 3→1；多转空 1→4；空 4→6，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 10,
          "bear": 0,
          "bullPct": 9.09
        },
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
          "total": 11,
          "bull": 0,
          "turnBull": 1,
          "turnBear": 4,
          "bear": 6,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "储能",
      "date": "2026-12-15",
      "total": 15,
      "bull": 0,
      "turnBull": 5,
      "turnBear": 1,
      "bear": 9,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 7,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 0→0；空转多 13→5；多转空 0→1；空 2→9",
      "id": "energy-storage",
      "code": "ENERGY STORAGE",
      "score": -46.7,
      "fulfilled": 0,
      "netBias": -9,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/15，空头 9；空转多候选 5，今日转多确认 0，反向转空 1。多 0→0；空转多 13→5；多转空 0→1；空 2→9，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 10,
          "bear": 5,
          "bullPct": 0.0
        },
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
          "total": 15,
          "bull": 0,
          "turnBull": 5,
          "turnBear": 1,
          "bear": 9,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "黄金白银",
      "date": "2026-12-15",
      "total": 22,
      "bull": 5,
      "turnBull": 0,
      "turnBear": 12,
      "bear": 5,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 13,
      "bullPct": 22.73,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→5；空转多 7→0；多转空 1→12；空 1→5",
      "id": "黄金白银",
      "code": "黄金白银",
      "score": -50.0,
      "fulfilled": 1,
      "netBias": 0,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/22，空头 5；空转多候选 0，今日转多确认 1，反向转空 12。多 13→5；空转多 7→0；多转空 1→12；空 1→5，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 5,
          "turnBull": 0,
          "turnBear": 16,
          "bear": 1,
          "bullPct": 22.73
        },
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
          "total": 22,
          "bull": 5,
          "turnBull": 0,
          "turnBear": 12,
          "bear": 5,
          "bullPct": 22.73
        }
      ]
    },
    {
      "name": "金属矿业",
      "date": "2026-12-15",
      "total": 39,
      "bull": 2,
      "turnBull": 4,
      "turnBear": 18,
      "bear": 15,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 23,
      "bullPct": 5.13,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 16→2；空转多 20→4；多转空 0→18；空 3→15",
      "id": "metal-mining",
      "code": "METAL MINING",
      "score": -50.0,
      "fulfilled": 0,
      "netBias": -13,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "4",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/39，空头 15；空转多候选 4，今日转多确认 0，反向转空 18。多 16→2；空转多 20→4；多转空 0→18；空 3→15，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 5,
          "turnBull": 1,
          "turnBear": 33,
          "bear": 0,
          "bullPct": 12.82
        },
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
          "total": 39,
          "bull": 2,
          "turnBull": 4,
          "turnBear": 18,
          "bear": 15,
          "bullPct": 5.13
        }
      ]
    },
    {
      "name": "商业航天",
      "date": "2026-12-15",
      "total": 44,
      "bull": 2,
      "turnBull": 1,
      "turnBear": 9,
      "bear": 32,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 34,
      "bullPct": 4.55,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 7→2；空转多 34→1；多转空 0→9；空 3→32",
      "id": "aerospace",
      "code": "AEROSPACE",
      "score": -50.0,
      "fulfilled": 0,
      "netBias": -30,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/44，空头 32；空转多候选 1，今日转多确认 0，反向转空 9。多 7→2；空转多 34→1；多转空 0→9；空 3→32，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 44,
          "bear": 0,
          "bullPct": 0.0
        },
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
          "total": 44,
          "bull": 2,
          "turnBull": 1,
          "turnBear": 9,
          "bear": 32,
          "bullPct": 4.55
        }
      ]
    },
    {
      "name": "PCB",
      "date": "2026-12-15",
      "total": 67,
      "bull": 1,
      "turnBull": 2,
      "turnBear": 0,
      "bear": 64,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 40,
      "bullPct": 1.49,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 1→1；空转多 42→2；多转空 0→0；空 24→64",
      "id": "pcb",
      "code": "PCB",
      "score": -50.0,
      "fulfilled": 0,
      "netBias": -63,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "2",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/67，空头 64；空转多候选 2，今日转多确认 0，反向转空 0。多 1→1；空转多 42→2；多转空 0→0；空 24→64，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 4,
          "turnBull": 0,
          "turnBear": 63,
          "bear": 0,
          "bullPct": 5.97
        },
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
          "total": 67,
          "bull": 1,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 64,
          "bullPct": 1.49
        }
      ]
    },
    {
      "name": "CPO",
      "date": "2026-12-15",
      "total": 45,
      "bull": 0,
      "turnBull": 0,
      "turnBear": 1,
      "bear": 44,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 31,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 1→0；空转多 28→0；多转空 2→1；空 14→44",
      "id": "cpo",
      "code": "CPO",
      "score": -50.0,
      "fulfilled": 0,
      "netBias": -44,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "0",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/45，空头 44；空转多候选 0，今日转多确认 0，反向转空 1。多 1→0；空转多 28→0；多转空 2→1；空 14→44，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 3,
          "turnBull": 0,
          "turnBear": 41,
          "bear": 1,
          "bullPct": 6.67
        },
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
          "total": 45,
          "bull": 0,
          "turnBull": 0,
          "turnBear": 1,
          "bear": 44,
          "bullPct": 0.0
        }
      ]
    },
    {
      "name": "光上游",
      "date": "2026-12-15",
      "total": 23,
      "bull": 0,
      "turnBull": 1,
      "turnBear": 0,
      "bear": 22,
      "newBull": 0,
      "confirm": 0,
      "direct": 0,
      "positive": 0,
      "negative": 15,
      "bullPct": 0.0,
      "state": "转空扩散",
      "action": "先处理跌破 MA5 / MA10 的标的",
      "change": "多 0→0；空转多 16→1；多转空 0→0；空 7→22",
      "id": "optics",
      "code": "OPTICS",
      "score": -50.0,
      "fulfilled": 0,
      "netBias": -22,
      "phase": "转空加速",
      "badge": "风险升高",
      "tone": "red",
      "setup": "1",
      "setupCaption": "空转多候选",
      "confirmValue": "0",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 0/23，空头 22；空转多候选 1，今日转多确认 0，反向转空 0。多 0→0；空转多 16→1；多转空 0→0；空 7→22，先处理跌破 MA5 / MA10 的标的。",
      "history": [
        {
          "date": "2026-12-07",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 22,
          "bear": 1,
          "bullPct": 0.0
        },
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
          "total": 23,
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 22,
          "bullPct": 0.0
        }
      ]
    }
  ],
  "transition": {
    "window": 3,
    "selection": "最近3个交易日空转多候选变化最大的改善组与承压组",
    "labels": [
      "12.11",
      "12.14",
      "12.15"
    ],
    "series": [
      {
        "id": "repair:defense",
        "kind": "repair",
        "name": "军工",
        "group_id": "defense",
        "color": "#bf2f45",
        "delta": 2,
        "values": [
          2,
          16,
          4
        ]
      },
      {
        "id": "pressure:pharma",
        "kind": "pressure",
        "name": "药",
        "group_id": "pharma",
        "color": "#187348",
        "delta": -35,
        "values": [
          43,
          42,
          8
        ]
      }
    ]
  }
};
