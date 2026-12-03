/* NO.045 · A · 一款新品，物料清单我们先填哪几项（2026-12-03），tts f724c32b1abd（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店上新款时物料清单先填的五项——拆零件（包装袋也算一个零件）→ 每个零件走哪种工艺
   （激光切割 / 热转印 / 现货出库）→ 用什么物料、一件用几个（亚克力颜色先留空，看订单再读）→ 这个零件要客户填什么
   （名字 / 颜色 / 尺码落在哪个零件上）→ 按尺码填尺寸；五项没填完，生产文件先不出。
   依据运营台物料清单的字段（零件、工艺、物料、每件用量、客户输入、按尺码尺寸）和 P0002 镜面亚克力名字「物料 ACR-{颜色}」。
   无官方数字，不报成本、采购价、尺寸数值和供应商；没碰 Etsy-Tony 政策速递；
   和 ep032（尺寸没填为什么先不出图）的区别是讲物料清单整张怎么填、先填哪几项。
   配音：第一轮 verify 标出「五项没填齐」「逐个零件对上」，改写后整期重来。
   素材（Pexels 免费商用，每章先切段再合成）：首页 30409130 激光切割钢板｜CH.01 7287517 办公室打包递箱子｜CH.02 27936932 数控切割｜
   CH.03 5217314 木板纹理｜CH.04 4872898 笔记本电脑打字｜CH.05 7033925 卷尺特写｜CH.06 32082737 手写勾清单｜CH.07 7976535 手机打字。
   BGM：mixkit_dreaming_big.mp3 已不在服务器音乐库，改用 bgm_451e07dff2e5.mp3（0.1）
   成片 output 7b2a48e83d5e（51.8 秒）。封面：Codex IMG-20261203-001 做完配音和素材时还是待处理，没用封面 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "037", date: "12.03",
  // cover: "assets/ep037-cover.png",
  topic: "一款新品，物料清单我们先填哪几项",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "f724c32b1abd", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 3.819, cap: "新品上架前，物料清单我们先填五项|再出生产文件", keys: ["先填五项"] },
    { dur: 2.996, cap: "第一项|把这一款拆成零件，一样一行", keys: ["拆成零件"] },
    { dur: 2.11, cap: "包装袋也算一个零件|不能漏", keys: ["包装袋"] },
    { dur: 2.394, cap: "第二项|每个零件走哪种工艺", keys: ["工艺"] },
    { dur: 2.547, cap: "激光切割、热转印|还是现货出库", keys: ["现货出库"] },
    { dur: 2.95, cap: "第三项|用什么物料，一件用几个", keys: ["物料"] },
    { dur: 2.558, cap: "亚克力的颜色先留空|看订单再读", keys: ["先留空"] },
    { dur: 2.471, cap: "第四项|这个零件要客户填什么", keys: ["客户填什么"] },
    { dur: 2.974, cap: "名字、颜色、尺码|落在哪个零件上", keys: ["哪个零件"] },
    { dur: 2.173, cap: "第五项|按尺码填尺寸", keys: ["按尺码"] },
    { dur: 2.39, cap: "五项没有填完|生产文件先不出", keys: ["先不出"] },
    { dur: 2.295, cap: "新品物料清单|先做三件事", keys: ["三件事"] },
    { dur: 2.198, cap: "第一|拆零件，包装也算", keys: ["拆零件"] },
    { dur: 2.63, cap: "第二|每个零件写清工艺和物料", keys: ["工艺和物料"] },
    { dur: 3.475, cap: "第三，客户要填的和尺寸|每个零件都写上", keys: ["每个零件"] },
    { dur: 3.206, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.895, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "一款新品|**物料清单**先填啥？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "先填五项", tone: "coral", sub: "填齐再出生产文件" },

    { at: 1, clear: true, chapter: "拆零件", kind: "text", text: "把这一款拆成**零件**，一样一行", typing: 0.2 },
    { at: 2, kind: "big", kicker: "Example", label: "包装袋", text: "也算零件", tone: "coral", sub: "漏了就少发一样" },

    { at: 3, clear: true, chapter: "选工艺", kind: "text", text: "每个零件走哪种**工艺**", typing: 0.2 },
    { at: 4, kind: "big", kicker: "Answer", label: "按零件选", text: "切 / 印 / 现货", tone: "coral", sub: "激光切割、热转印、现货出库" },

    { at: 5, clear: true, chapter: "物料用量", kind: "text", text: "用什么**物料**，一件用**几个**", typing: 0.2 },
    { at: 6, kind: "big", kicker: "Example", label: "亚克力名字", text: "颜色留空", tone: "coral", sub: "看订单再读" },

    { at: 7, clear: true, chapter: "客户填什么", kind: "text", text: "这个零件要客户**填什么**", typing: 0.2 },
    { at: 8, kind: "big", kicker: "Answer", label: "名字 / 颜色 / 尺码", text: "落到零件", tone: "coral", sub: "哪个零件用，就写在哪个" },

    { at: 9, clear: true, chapter: "按尺码", kind: "text", text: "按**尺码**填尺寸", typing: 0.2 },
    { at: 10, kind: "big", kicker: "Threshold", label: "五项没填完", text: "先不出文件", tone: "coral", sub: "生产文件先不出" },

    { at: 11, clear: true, chapter: "先做三件事", kind: "todo", title: "新品物料清单先做 3 件事",
      items: [{ at: 12, text: "拆零件，包装也算" }, { at: 13, text: "每个零件写清工艺和物料" }, { at: 14, text: "客户要填的和尺寸，逐个零件写上" }] },
    { at: 14.6, kind: "note", text: "我们自己定制店的做法，不含成本和采购价。" },

    { at: 15, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 15.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 16, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 16.5 },
  ],
};
