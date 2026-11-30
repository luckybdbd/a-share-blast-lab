window.MARKET_TREND_DATA = {
  "dataDate": "2026-11-30",
  "generatedAt": "2026-11-30 15:00",
  "reportGeneratedAt": "2026-11-30 15:08",
  "isIntraday": false,
  "session": "postmarket",
  "sourceReport": "多空阶段_2026-11-30.xlsx",
  "sourcePath": "C:\\Users\\jiach\\多空趋势分析结果\\多空阶段_2026-11-30.xlsx",
  "sourceBrief": "assets/多空阶段简报_2026-11-30.pptx",
  "summary": "  AI硬件 · 近 7 个交易日（11-20 ~ 11-30）：多明显变多（+160 只）、空也在收（-286 只），可以慢慢介入｜多 15→175 只、空 287→1 只、空转多 11→153、多转空 17→1｜PCB 最明显：多 1→55 只、空 58→0 只",
  "overview": {
    "groups": 22,
    "uniqueStocks": 947,
    "positiveGroups": 22,
    "negativeGroups": 0,
    "positiveTransitions": 253,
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
      "name": "CPO",
      "date": "2026-11-30",
      "total": 47,
      "bull": 42,
      "turnBull": 5,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 31,
      "direct": 0,
      "positive": 31,
      "negative": 0,
      "bullPct": 89.36,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 11→42；空转多 36→5；多转空 0→0；空 0→0",
      "id": "cpo",
      "code": "CPO",
      "score": 80.0,
      "fulfilled": 31,
      "netBias": 42,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "5",
      "setupCaption": "空转多候选",
      "confirmValue": "31",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 42/47，空头 0；空转多候选 5，今日转多确认 31，反向转空 0。多 11→42；空转多 36→5；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 1,
          "bear": 46,
          "bullPct": 0.0
        },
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
          "total": 47,
          "bull": 42,
          "turnBull": 5,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 89.36
        }
      ]
    },
    {
      "name": "PCB",
      "date": "2026-11-30",
      "total": 68,
      "bull": 55,
      "turnBull": 12,
      "turnBear": 1,
      "bear": 0,
      "newBull": 0,
      "confirm": 28,
      "direct": 0,
      "positive": 28,
      "negative": 0,
      "bullPct": 80.88,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 27→55；空转多 40→12；多转空 1→1；空 0→0",
      "id": "pcb",
      "code": "PCB",
      "score": 80.0,
      "fulfilled": 28,
      "netBias": 55,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "12",
      "setupCaption": "空转多候选",
      "confirmValue": "28",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 55/68，空头 0；空转多候选 12，今日转多确认 28，反向转空 1。多 27→55；空转多 40→12；多转空 1→1；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 1,
          "turnBull": 3,
          "turnBear": 6,
          "bear": 58,
          "bullPct": 1.47
        },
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
          "total": 68,
          "bull": 55,
          "turnBull": 12,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 80.88
        }
      ]
    },
    {
      "name": "机器人",
      "date": "2026-11-30",
      "total": 58,
      "bull": 42,
      "turnBull": 16,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 33,
      "direct": 0,
      "positive": 33,
      "negative": 0,
      "bullPct": 72.41,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 9→42；空转多 49→16；多转空 0→0；空 0→0",
      "id": "robot",
      "code": "ROBOTICS",
      "score": 80.0,
      "fulfilled": 33,
      "netBias": 42,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "16",
      "setupCaption": "空转多候选",
      "confirmValue": "33",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 42/58，空头 0；空转多候选 16，今日转多确认 33，反向转空 0。多 9→42；空转多 49→16；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 2,
          "bear": 56,
          "bullPct": 0.0
        },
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
          "total": 58,
          "bull": 42,
          "turnBull": 16,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 72.41
        }
      ]
    },
    {
      "name": "AIDC",
      "date": "2026-11-30",
      "total": 31,
      "bull": 16,
      "turnBull": 15,
      "turnBear": 0,
      "bear": 0,
      "newBull": 1,
      "confirm": 14,
      "direct": 0,
      "positive": 15,
      "negative": 0,
      "bullPct": 51.61,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 2→16；空转多 28→15；多转空 0→0；空 1→0",
      "id": "aidc",
      "code": "AIDC",
      "score": 80.0,
      "fulfilled": 14,
      "netBias": 16,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "15",
      "setupCaption": "空转多候选",
      "confirmValue": "14",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 16/31，空头 0；空转多候选 15，今日转多确认 14，反向转空 0。多 2→16；空转多 28→15；多转空 0→0；空 1→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 31,
          "bullPct": 0.0
        },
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
          "total": 31,
          "bull": 16,
          "turnBull": 15,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 51.61
        }
      ]
    },
    {
      "name": "光上游",
      "date": "2026-11-30",
      "total": 24,
      "bull": 10,
      "turnBull": 13,
      "turnBear": 1,
      "bear": 0,
      "newBull": 0,
      "confirm": 7,
      "direct": 0,
      "positive": 7,
      "negative": 0,
      "bullPct": 41.67,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→10；空转多 20→13；多转空 1→1；空 0→0",
      "id": "optics",
      "code": "OPTICS",
      "score": 58.3,
      "fulfilled": 7,
      "netBias": 10,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "13",
      "setupCaption": "空转多候选",
      "confirmValue": "7",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/24，空头 0；空转多候选 13，今日转多确认 7，反向转空 1。多 3→10；空转多 20→13；多转空 1→1；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 23,
          "bullPct": 0.0
        },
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
          "total": 24,
          "bull": 10,
          "turnBull": 13,
          "turnBear": 1,
          "bear": 0,
          "bullPct": 41.67
        }
      ]
    },
    {
      "name": "半导体芯片",
      "date": "2026-11-30",
      "total": 45,
      "bull": 20,
      "turnBull": 24,
      "turnBear": 0,
      "bear": 1,
      "newBull": 0,
      "confirm": 13,
      "direct": 0,
      "positive": 13,
      "negative": 1,
      "bullPct": 44.44,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 7→20；空转多 38→24；多转空 0→0；空 0→1",
      "id": "semiconductor",
      "code": "SEMICONDUCTOR",
      "score": 55.6,
      "fulfilled": 13,
      "netBias": 19,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "24",
      "setupCaption": "空转多候选",
      "confirmValue": "13",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 20/45，空头 1；空转多候选 24，今日转多确认 13，反向转空 0。多 7→20；空转多 38→24；多转空 0→0；空 0→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 5,
          "turnBull": 3,
          "turnBear": 2,
          "bear": 35,
          "bullPct": 11.11
        },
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
          "total": 45,
          "bull": 20,
          "turnBull": 24,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 44.44
        }
      ]
    },
    {
      "name": "半导体设备",
      "date": "2026-11-30",
      "total": 47,
      "bull": 16,
      "turnBull": 31,
      "turnBear": 0,
      "bear": 0,
      "newBull": 1,
      "confirm": 10,
      "direct": 0,
      "positive": 11,
      "negative": 0,
      "bullPct": 34.04,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 6→16；空转多 40→31；多转空 0→0；空 1→0",
      "id": "equipment",
      "code": "SEMI CAP",
      "score": 44.7,
      "fulfilled": 10,
      "netBias": 16,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "31",
      "setupCaption": "空转多候选",
      "confirmValue": "10",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 16/47，空头 0；空转多候选 31，今日转多确认 10，反向转空 0。多 6→16；空转多 40→31；多转空 0→0；空 1→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 6,
          "turnBull": 1,
          "turnBear": 5,
          "bear": 35,
          "bullPct": 12.77
        },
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
          "total": 47,
          "bull": 16,
          "turnBull": 31,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 34.04
        }
      ]
    },
    {
      "name": "MLCC",
      "date": "2026-11-30",
      "total": 14,
      "bull": 5,
      "turnBull": 9,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 3,
      "direct": 0,
      "positive": 3,
      "negative": 0,
      "bullPct": 35.71,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 2→5；空转多 12→9；多转空 0→0；空 0→0",
      "id": "mlcc",
      "code": "PASSIVE",
      "score": 42.9,
      "fulfilled": 3,
      "netBias": 5,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "9",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/14，空头 0；空转多候选 9，今日转多确认 3，反向转空 0。多 2→5；空转多 12→9；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 14,
          "bullPct": 0.0
        },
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
          "total": 14,
          "bull": 5,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 35.71
        }
      ]
    },
    {
      "name": "AI应用",
      "date": "2026-11-30",
      "total": 62,
      "bull": 18,
      "turnBull": 44,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 13,
      "direct": 0,
      "positive": 13,
      "negative": 0,
      "bullPct": 29.03,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→18；空转多 57→44；多转空 0→0；空 0→0",
      "id": "ai-app",
      "code": "AI APPS",
      "score": 41.9,
      "fulfilled": 13,
      "netBias": 18,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "44",
      "setupCaption": "空转多候选",
      "confirmValue": "13",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 18/62，空头 0；空转多候选 44，今日转多确认 13，反向转空 0。多 5→18；空转多 57→44；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 2,
          "turnBear": 3,
          "bear": 57,
          "bullPct": 0.0
        },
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
          "total": 62,
          "bull": 18,
          "turnBull": 44,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 29.03
        }
      ]
    },
    {
      "name": "电力",
      "date": "2026-11-30",
      "total": 33,
      "bull": 4,
      "turnBull": 27,
      "turnBear": 1,
      "bear": 1,
      "newBull": 5,
      "confirm": 4,
      "direct": 0,
      "positive": 9,
      "negative": 0,
      "bullPct": 12.12,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 0→4；空转多 26→27；多转空 1→1；空 6→1",
      "id": "power",
      "code": "POWER",
      "score": 39.4,
      "fulfilled": 4,
      "netBias": 3,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "27",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 4/33，空头 1；空转多候选 27，今日转多确认 4，反向转空 1。多 0→4；空转多 26→27；多转空 1→1；空 6→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 3,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 29,
          "bullPct": 9.09
        },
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
          "total": 33,
          "bull": 4,
          "turnBull": 27,
          "turnBear": 1,
          "bear": 1,
          "bullPct": 12.12
        }
      ]
    },
    {
      "name": "商业航天",
      "date": "2026-11-30",
      "total": 46,
      "bull": 10,
      "turnBull": 36,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 9,
      "direct": 0,
      "positive": 9,
      "negative": 0,
      "bullPct": 21.74,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 1→10；空转多 45→36；多转空 0→0；空 0→0",
      "id": "aerospace",
      "code": "AEROSPACE",
      "score": 39.1,
      "fulfilled": 9,
      "netBias": 10,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "36",
      "setupCaption": "空转多候选",
      "confirmValue": "9",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 10/46，空头 0；空转多候选 36，今日转多确认 9，反向转空 0。多 1→10；空转多 45→36；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 45,
          "bullPct": 0.0
        },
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
          "total": 46,
          "bull": 10,
          "turnBull": 36,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 21.74
        }
      ]
    },
    {
      "name": "算力",
      "date": "2026-11-30",
      "total": 64,
      "bull": 25,
      "turnBull": 39,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 12,
      "direct": 0,
      "positive": 12,
      "negative": 0,
      "bullPct": 39.06,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 13→25；空转多 50→39；多转空 1→0；空 0→0",
      "id": "compute",
      "code": "COMPUTE",
      "score": 37.5,
      "fulfilled": 12,
      "netBias": 25,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "39",
      "setupCaption": "空转多候选",
      "confirmValue": "12",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 25/64，空头 0；空转多候选 39，今日转多确认 12，反向转空 0。多 13→25；空转多 50→39；多转空 1→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 4,
          "turnBull": 5,
          "turnBear": 9,
          "bear": 46,
          "bullPct": 6.25
        },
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
          "total": 64,
          "bull": 25,
          "turnBull": 39,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 39.06
        }
      ]
    },
    {
      "name": "电网设备",
      "date": "2026-11-30",
      "total": 46,
      "bull": 9,
      "turnBull": 34,
      "turnBear": 1,
      "bear": 2,
      "newBull": 5,
      "confirm": 6,
      "direct": 0,
      "positive": 11,
      "negative": 0,
      "bullPct": 19.57,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→9；空转多 35→34；多转空 1→1；空 7→2",
      "id": "grid-equipment",
      "code": "GRID EQUIPMENT",
      "score": 37.0,
      "fulfilled": 6,
      "netBias": 7,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "34",
      "setupCaption": "空转多候选",
      "confirmValue": "6",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 9/46，空头 2；空转多候选 34，今日转多确认 6，反向转空 1。多 3→9；空转多 35→34；多转空 1→1；空 7→2，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 4,
          "turnBull": 2,
          "turnBear": 0,
          "bear": 40,
          "bullPct": 8.7
        },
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
          "total": 46,
          "bull": 9,
          "turnBull": 34,
          "turnBear": 1,
          "bear": 2,
          "bullPct": 19.57
        }
      ]
    },
    {
      "name": "半导体上游",
      "date": "2026-11-30",
      "total": 49,
      "bull": 13,
      "turnBull": 36,
      "turnBear": 0,
      "bear": 0,
      "newBull": 2,
      "confirm": 8,
      "direct": 0,
      "positive": 10,
      "negative": 0,
      "bullPct": 26.53,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→13；空转多 42→36；多转空 0→0；空 2→0",
      "id": "semiconductor-upstream",
      "code": "SEMI MATERIALS",
      "score": 36.7,
      "fulfilled": 8,
      "netBias": 13,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "36",
      "setupCaption": "空转多候选",
      "confirmValue": "8",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 13/49，空头 0；空转多候选 36，今日转多确认 8，反向转空 0。多 5→13；空转多 42→36；多转空 0→0；空 2→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 3,
          "turnBull": 3,
          "turnBear": 3,
          "bear": 40,
          "bullPct": 6.12
        },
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
          "total": 49,
          "bull": 13,
          "turnBull": 36,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 26.53
        }
      ]
    },
    {
      "name": "存储",
      "date": "2026-11-30",
      "total": 11,
      "bull": 2,
      "turnBull": 9,
      "turnBear": 0,
      "bear": 0,
      "newBull": 0,
      "confirm": 2,
      "direct": 0,
      "positive": 2,
      "negative": 0,
      "bullPct": 18.18,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 0→2；空转多 11→9；多转空 0→0；空 0→0",
      "id": "storage",
      "code": "MEMORY",
      "score": 36.4,
      "fulfilled": 2,
      "netBias": 2,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "9",
      "setupCaption": "空转多候选",
      "confirmValue": "2",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 2/11，空头 0；空转多候选 9，今日转多确认 2，反向转空 0。多 0→2；空转多 11→9；多转空 0→0；空 0→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 11,
          "bullPct": 0.0
        },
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
          "total": 11,
          "bull": 2,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 18.18
        }
      ]
    },
    {
      "name": "黄金白银",
      "date": "2026-11-30",
      "total": 22,
      "bull": 9,
      "turnBull": 12,
      "turnBear": 0,
      "bear": 1,
      "newBull": 0,
      "confirm": 4,
      "direct": 0,
      "positive": 4,
      "negative": 1,
      "bullPct": 40.91,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 5→9；空转多 17→12；多转空 0→0；空 0→1",
      "id": "黄金白银",
      "code": "黄金白银",
      "score": 31.8,
      "fulfilled": 4,
      "netBias": 8,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "12",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 9/22，空头 1；空转多候选 12，今日转多确认 4，反向转空 0。多 5→9；空转多 17→12；多转空 0→0；空 0→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 0,
          "turnBear": 0,
          "bear": 22,
          "bullPct": 0.0
        },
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
          "total": 22,
          "bull": 9,
          "turnBull": 12,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 40.91
        }
      ]
    },
    {
      "name": "军工",
      "date": "2026-11-30",
      "total": 29,
      "bull": 7,
      "turnBull": 22,
      "turnBear": 0,
      "bear": 0,
      "newBull": 1,
      "confirm": 4,
      "direct": 0,
      "positive": 5,
      "negative": 0,
      "bullPct": 24.14,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 3→7；空转多 25→22；多转空 0→0；空 1→0",
      "id": "defense",
      "code": "DEFENSE",
      "score": 31.0,
      "fulfilled": 4,
      "netBias": 7,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "22",
      "setupCaption": "空转多候选",
      "confirmValue": "4",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 7/29，空头 0；空转多候选 22，今日转多确认 4，反向转空 0。多 3→7；空转多 25→22；多转空 0→0；空 1→0，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 28,
          "bullPct": 0.0
        },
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
          "total": 29,
          "bull": 7,
          "turnBull": 22,
          "turnBear": 0,
          "bear": 0,
          "bullPct": 24.14
        }
      ]
    },
    {
      "name": "药",
      "date": "2026-11-30",
      "total": 99,
      "bull": 24,
      "turnBull": 58,
      "turnBear": 0,
      "bear": 17,
      "newBull": 4,
      "confirm": 15,
      "direct": 0,
      "positive": 19,
      "negative": 8,
      "bullPct": 24.24,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 9→24；空转多 75→58；多转空 2→0；空 13→17",
      "id": "pharma",
      "code": "PHARMA",
      "score": 26.3,
      "fulfilled": 15,
      "netBias": 7,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "58",
      "setupCaption": "空转多候选",
      "confirmValue": "15",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 24/99，空头 17；空转多候选 58，今日转多确认 15，反向转空 0。多 9→24；空转多 75→58；多转空 2→0；空 13→17，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 3,
          "turnBull": 3,
          "turnBear": 2,
          "bear": 91,
          "bullPct": 3.03
        },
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
          "total": 99,
          "bull": 24,
          "turnBull": 58,
          "turnBear": 0,
          "bear": 17,
          "bullPct": 24.24
        }
      ]
    },
    {
      "name": "储能",
      "date": "2026-11-30",
      "total": 9,
      "bull": 1,
      "turnBull": 7,
      "turnBear": 0,
      "bear": 1,
      "newBull": 0,
      "confirm": 1,
      "direct": 0,
      "positive": 1,
      "negative": 0,
      "bullPct": 11.11,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 0→1；空转多 8→7；多转空 0→0；空 1→1",
      "id": "energy-storage",
      "code": "ENERGY STORAGE",
      "score": 22.2,
      "fulfilled": 1,
      "netBias": 0,
      "phase": "转多兑现",
      "badge": "扩散确认",
      "tone": "lime",
      "setup": "7",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/9，空头 1；空转多候选 7，今日转多确认 1，反向转空 0。多 0→1；空转多 8→7；多转空 0→0；空 1→1，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 8,
          "bullPct": 0.0
        },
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
          "total": 9,
          "bull": 1,
          "turnBull": 7,
          "turnBear": 0,
          "bear": 1,
          "bullPct": 11.11
        }
      ]
    },
    {
      "name": "金属矿业",
      "date": "2026-11-30",
      "total": 39,
      "bull": 5,
      "turnBull": 27,
      "turnBear": 0,
      "bear": 7,
      "newBull": 3,
      "confirm": 3,
      "direct": 0,
      "positive": 6,
      "negative": 4,
      "bullPct": 12.82,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 2→5；空转多 31→27；多转空 0→0；空 6→7",
      "id": "metal-mining",
      "code": "METAL MINING",
      "score": 12.8,
      "fulfilled": 3,
      "netBias": -2,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "27",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 5/39，空头 7；空转多候选 27，今日转多确认 3，反向转空 0。多 2→5；空转多 31→27；多转空 0→0；空 6→7，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 0,
          "turnBull": 1,
          "turnBear": 0,
          "bear": 38,
          "bullPct": 0.0
        },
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
          "total": 39,
          "bull": 5,
          "turnBull": 27,
          "turnBear": 0,
          "bear": 7,
          "bullPct": 12.82
        }
      ]
    },
    {
      "name": "互金证券",
      "date": "2026-11-30",
      "total": 60,
      "bull": 8,
      "turnBull": 47,
      "turnBear": 0,
      "bear": 5,
      "newBull": 2,
      "confirm": 3,
      "direct": 0,
      "positive": 5,
      "negative": 4,
      "bullPct": 13.33,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 6→8；空转多 50→47；多转空 1→0；空 3→5",
      "id": "fintech",
      "code": "FINTECH",
      "score": 6.7,
      "fulfilled": 3,
      "netBias": 3,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "47",
      "setupCaption": "空转多候选",
      "confirmValue": "3",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 8/60，空头 5；空转多候选 47，今日转多确认 3，反向转空 0。多 6→8；空转多 50→47；多转空 1→0；空 3→5，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 1,
          "turnBull": 9,
          "turnBear": 0,
          "bear": 50,
          "bullPct": 1.67
        },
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
          "total": 60,
          "bull": 8,
          "turnBull": 47,
          "turnBear": 0,
          "bear": 5,
          "bullPct": 13.33
        }
      ]
    },
    {
      "name": "固态锂电",
      "date": "2026-11-30",
      "total": 55,
      "bull": 1,
      "turnBull": 41,
      "turnBear": 0,
      "bear": 13,
      "newBull": 5,
      "confirm": 1,
      "direct": 0,
      "positive": 6,
      "negative": 4,
      "bullPct": 1.82,
      "state": "转多确认",
      "action": "修复进入确认，观察扩散",
      "change": "多 0→1；空转多 41→41；多转空 0→0；空 14→13",
      "id": "solid-state-battery",
      "code": "SOLID-STATE BATTERY",
      "score": 5.5,
      "fulfilled": 1,
      "netBias": -12,
      "phase": "温和修复",
      "badge": "边际改善",
      "tone": "amber",
      "setup": "41",
      "setupCaption": "空转多候选",
      "confirmValue": "1",
      "confirmCaption": "今日转多确认",
      "thesis": "多头 1/55，空头 13；空转多候选 41，今日转多确认 1，反向转空 0。多 0→1；空转多 41→41；多转空 0→0；空 14→13，修复进入确认，观察扩散。",
      "history": [
        {
          "date": "2026-11-20",
          "bull": 1,
          "turnBull": 0,
          "turnBear": 1,
          "bear": 53,
          "bullPct": 1.82
        },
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
          "total": 55,
          "bull": 1,
          "turnBull": 41,
          "turnBear": 0,
          "bear": 13,
          "bullPct": 1.82
        }
      ]
    }
  ],
  "transition": {
    "window": 3,
    "selection": "最近3个交易日空转多候选变化最大的改善组与承压组",
    "labels": [
      "11.26",
      "11.27",
      "11.30"
    ],
    "series": [
      {
        "id": "repair:fintech",
        "kind": "repair",
        "name": "互金证券",
        "group_id": "fintech",
        "color": "#bf2f45",
        "delta": 46,
        "values": [
          1,
          50,
          47
        ]
      },
      {
        "id": "pressure:cpo",
        "kind": "pressure",
        "name": "CPO",
        "group_id": "cpo",
        "color": "#187348",
        "delta": -6,
        "values": [
          11,
          36,
          5
        ]
      }
    ]
  }
};
