/* NO.047 · A · 一张单两样东西（袜子 + 电子图），我们怎么拆成两条线（2026-12-06），tts d0b67b98ea07（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店一张订单里同时有实物袜子和「Design digital file」电子图时，按订单行拆成两条线——
   每行先看买的是什么 → 实物行走出图、切割、贴名牌、打包 → 电子图行只出一张效果图（照主图字体和颜色、名牌在袜口），不出切割文件
   → 两行名字都逐字母照抄 → 一行一张图、文件名 ORD-订单号-行号 → 各自交差各自验收。
   依据运营台定制说明 P0005 数字设计文件和通用规则 1 / 2 例外条 / 5。
   无官方数字，不报单量和价格；没碰 Etsy-Tony KP.013 数字商品上架规矩、EP.036 数字转实物；和 ep034 的区别是讲同一张单两行怎么拆。
   配音：第一轮 verify 无标记。
   素材（Pexels 免费商用，每章先切段再合成）：首页 5765495 圣诞袜｜CH.01 6170316 货架纸箱｜CH.02 7308090 包礼盒｜
   CH.03 34716349 激光切割机｜CH.04 7204567 设计师用笔记本｜CH.05 7989707 数位板｜CH.06 6186805 手写 To Do｜CH.07 6305999 壁炉圣诞袜。
   BGM：bgm_451e07dff2e5.mp3（0.1）。成片 output 2987873e3be1（52.8 秒）。
   封面：Codex IMG-20261205-001 做完配音和素材时还是待处理，没用封面 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "039", date: "12.06",
  // cover: "assets/ep039-cover.png",
  topic: "一张单两样东西（袜子 + 电子图），我们怎么拆成两条线",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "d0b67b98ea07", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 3.479, cap: "一张单两样东西|我们按订单行拆成两条线", keys: ["两条线"] },
    { dur: 3.397, cap: "混在一起做，容易漏一样|或者把电子图拿去切", keys: ["漏一样"] },
    { dur: 2.057, cap: "第一步|看每一行买的是什么", keys: ["每一行"] },
    { dur: 2.726, cap: "写着电子设计文件的那一行|不发实物", keys: ["不发实物"] },
    { dur: 3.567, cap: "实物那一行|走出图、切割、贴名牌、打包", keys: ["切割"] },
    { dur: 3.337, cap: "电子图那一行，只出一张效果图|不出切割文件", keys: ["效果图"] },
    { dur: 3.773, cap: "效果图照主图的字体和颜色|名牌贴在袜口上", keys: ["主图"] },
    { dur: 2.704, cap: "两行的名字|都逐个字母照抄订单", keys: ["照抄"] },
    { dur: 3.283, cap: "每行一张图|文件名用订单号加行号", keys: ["行号"] },
    { dur: 2.277, cap: "两条线各自交差|各自验收", keys: ["各自验收"] },
    { dur: 1.53, cap: "拆单|先做三件事", keys: ["三件事"] },
    { dur: 3.005, cap: "第一|按行看清是实物还是电子图", keys: ["按行"] },
    { dur: 3.358, cap: "第二，实物走生产|电子图只出效果图", keys: ["效果图"] },
    { dur: 2.76, cap: "第三|文件名带行号，各自交差", keys: ["行号"] },
    { dur: 3.108, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.865, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "一张单**两样东西**|怎么做？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "按行拆开", tone: "coral", sub: "实物一条线 · 电子图一条线" },

    { at: 1, clear: true, chapter: "混着做", kind: "text", text: "两样**混在一起**做", typing: 0.2 },
    { at: 1.5, kind: "big", kicker: "Threshold", label: "容易漏一样", text: "电子图被切", tone: "coral", sub: "或者漏做其中一样" },

    { at: 2, clear: true, chapter: "看每一行", kind: "text", text: "第一步，看**每一行**买的是什么", typing: 0.2 },
    { at: 3, kind: "big", kicker: "Example", label: "电子设计文件那一行", text: "不发实物", tone: "coral", sub: "只交一张图" },

    { at: 4, clear: true, chapter: "实物线", kind: "text", text: "**实物**那一行", typing: 0.2 },
    { at: 4.3, kind: "big", kicker: "Answer", label: "走生产", text: "出图到打包", tone: "coral", sub: "出图 · 切割 · 贴名牌 · 打包" },

    { at: 5, clear: true, chapter: "电子图线", kind: "text", text: "**电子图**那一行", typing: 0.2 },
    { at: 5.3, kind: "big", kicker: "Answer", label: "只出效果图", text: "不出切割文件", tone: "coral", sub: "不做实物" },
    { at: 6, kind: "text", text: "照**主图**的字体和颜色，名牌贴在袜口", typing: 0.2 },

    { at: 7, clear: true, chapter: "行号交差", kind: "text", text: "两行名字都**逐字母照抄**", typing: 0.2 },
    { at: 8, kind: "big", kicker: "Example", label: "一行一张图", text: "订单号-行号", tone: "coral", sub: "文件名带行号，不串行" },
    { at: 9, kind: "text", text: "两条线**各自交差**，各自验收", typing: 0.2 },

    { at: 10, clear: true, chapter: "先做三件事", kind: "todo", title: "拆单先做 3 件事",
      items: [{ at: 11, text: "按行看清：实物还是电子图" }, { at: 12, text: "实物走生产，电子图只出效果图" }, { at: 13, text: "文件名带行号，各自交差" }] },
    { at: 13.6, kind: "note", text: "我们自己定制店的做法，不含单量和价格。" },

    { at: 14, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 14.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 15, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 15.5 },
  ],
};
