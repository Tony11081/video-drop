/* NO.040 · A · 客户选了字体，我们怎么照样图出（2026-11-29），tts 6e037bb3ddcf（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店有字体选项时怎么出名字图——有字体选项的店先备字体样图表、每个字体名对上一张样图；
   出图时打开客户选的那一张，照样图字形出，不换成看着差不多的字体；名字照旧逐字母照抄；
   字体颜色另外读，对应切哪种材料，名字图还是黑字白底；样图表里找不到所选字体就先不出图、不挑像的顶上，补上样图再出。
   依据运营台定制说明「店铺字体样图表：有字体选项的行须照所选样图生成黑白名字图；缺样图或颜色映射先处理，不能猜」和通用规则 1 / 2 / 3。
   无官方数字，不报店铺、字体数量、成本；不讲 Etsy 定制选项规则（避开 Etsy-Tony EP.026）；和 ep027 颜色从哪读的区别是只讲字体怎么照样图。
   配音：verify 标了第 6 句（听写只出前半句加一串逗号），按时长 2.69 秒对照同字数句子判断为完整念出、属听写截断，未重出。
   素材（Pexels 免费商用，每章先切段再合成）：首页 3826741 牛皮纸上写花体字｜CH.01 7204567 笔记本电脑做设计（ep031 用在 CH.02）｜CH.02 7342771 蘸水笔写字母表｜
   CH.03 4973185 手翻色卡（ep027 用在 CH.02）｜CH.04 6918039 钢笔在纸上写｜CH.05 7345055 蘸水笔和火漆印俯拍｜CH.06 12692039 笔记本电脑打字（ep032 用在 CH.01）。
   成片 output 4640f3e3016f（51.0 秒）。封面：Codex IMG-20261129-001 做完配音和素材时还是待处理，没用封面。 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "033", date: "11.29",
  // cover: "assets/ep033-cover.png",
  topic: "客户选了字体，我们怎么照样图出",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "6e037bb3ddcf", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 2.805, cap: "客户选了3号字体|我们就照3号的样图出", keys: ["样图"] },
    { dur: 2.952, cap: "有字体选项的店|我们先备一张字体样图表", keys: ["字体样图表"] },
    { dur: 2.277, cap: "店里每个字体名|都对上一张样图", keys: ["一张样图"] },
    { dur: 2.459, cap: "出名字图的时候|打开客户选的那一张", keys: ["客户选的"] },
    { dur: 3.112, cap: "照样图的字形出|不换成看着差不多的字体", keys: ["差不多"] },
    { dur: 2.691, cap: "名字还是逐字母照抄|大小写都不改", keys: ["逐字母照抄"] },
    { dur: 2.016, cap: "字体定了|颜色另外读", keys: ["另外读"] },
    { dur: 2.823, cap: "客户选的字体颜色|对应的是切哪种材料", keys: ["材料"] },
    { dur: 2.107, cap: "所以名字图|还是黑字白底", keys: ["黑字白底"] },
    { dur: 2.42, cap: "要是样图表里|找不到客户选的字体", keys: ["找不到"] },
    { dur: 2.109, cap: "我们先不出图|不挑一个像的顶上", keys: ["先不出图"] },
    { dur: 1.859, cap: "先把样图补上|再出这一单", keys: ["补上"] },
    { dur: 2.178, cap: "照字体出图|先做三件事", keys: ["三件事"] },
    { dur: 2.456, cap: "第一，每个字体名|对上一张样图", keys: ["对上"] },
    { dur: 2.424, cap: "第二，照所选样图|出黑白图", keys: ["黑白图"] },
    { dur: 2.425, cap: "第三，缺样图先补上|不猜", keys: ["不猜"] },
    { dur: 3.1, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.886, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "客户选了 Font 3|照**什么**出？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "照样图出", tone: "coral", sub: "选几号，就打开几号的样图" },

    { at: 1, clear: true, chapter: "样图表", kind: "text", text: "先备一张**字体样图表**", typing: 0.2 },
    { at: 2, kind: "text", text: "每个字体名，对上**一张样图**", typing: 0.2 },
    { at: 3, kind: "big", kicker: "Example", label: "客户选 Font 3", text: "打开 Font 3", tone: "coral", sub: "出图前先看这一张" },

    { at: 4, clear: true, chapter: "照字形", kind: "text", text: "照样图的**字形**出", typing: 0.2 },
    { at: 4.6, kind: "text", text: "不换成**看着差不多**的字体", typing: 0.2 },
    { at: 5, kind: "big", kicker: "Answer", label: "名字", text: "逐字母照抄", tone: "coral", sub: "大小写都不改" },

    { at: 6, clear: true, chapter: "颜色另读", kind: "text", text: "字体定了，**颜色另外读**", typing: 0.2 },
    { at: 7, kind: "text", text: "字体颜色 = 切**哪种材料**", typing: 0.2 },
    { at: 8, kind: "big", kicker: "Answer", label: "名字图", text: "黑字白底", tone: "coral", sub: "颜色不画进图里" },

    { at: 9, clear: true, chapter: "缺样图", kind: "text", text: "样图表里**找不到**所选字体？", typing: 0.2 },
    { at: 10, kind: "big", kicker: "Answer", label: "我们的做法", text: "先不出图", tone: "coral", sub: "不挑一个像的顶上" },
    { at: 11, kind: "text", text: "先把**样图补上**，再出这一单", typing: 0.2 },

    { at: 12, clear: true, chapter: "先做三件事", kind: "todo", title: "照字体出图先做 3 件事",
      items: [{ at: 13, text: "每个字体名对上一张样图" }, { at: 14, text: "照所选样图出黑白图" }, { at: 15, text: "缺样图先补上，不猜" }] },
    { at: 15.6, kind: "note", text: "我们自己定制店的做法，不含成本。" },

    { at: 16, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 16.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 17, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 17.5 },
  ],
};
