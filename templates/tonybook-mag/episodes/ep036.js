/* NO.044 · A · 名字超过字数上限，我们怎么回（2026-12-02），tts ee7caabf08da（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店遇到名字超过字数上限时的处理——这一行先不出图；不自己删字母、不替客户缩写；
   这一行标「有问题」写清原因（超了几个字母）；交给老板回客户，缩写还是换短名字客户自己定；客户回了新名字逐字母照抄再出图。
   依据运营台定制说明通用规则 1（名字逐字照抄）/ 4（超过字数上限不要出图，改成有问题并写原因）和「联系客户先给人拍板」。
   无官方数字，不写具体字数上限（避开 ep012）、不报改单率；没碰 Etsy-Tony EP.026 定制选项；
   和 ep016（刺绣怎么排）、ep031（整体缩小）的区别是只讲超了上限这一行怎么停、怎么写原因、怎么回客户。
   配音：verify 无标记。
   素材（Pexels 免费商用，每章先切段再合成）：首页 34716349 激光切割机｜CH.01 31948465 手写笔记本｜CH.02 854192 钢笔写字特写｜
   CH.03 32082737 手写勾清单｜CH.04 9898442 手机打字发消息｜CH.05 32421244 竖屏书桌手写｜CH.06 7976535 手机打字。
   成片 output f3e57ffff0bc（46.4 秒）。封面：Codex IMG-20261202-001 做完配音和素材时还是待处理，没用封面。 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "036", date: "12.02",
  // cover: "assets/ep036-cover.png",
  topic: "名字超过字数上限，我们怎么回",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "ee7caabf08da", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 3.113, cap: "名字超了字数，我们不删字母|先停下来问客户", keys: ["不删字母"] },
    { dur: 1.84, cap: "每一款名字|都有字数上限", keys: ["字数上限"] },
    { dur: 2.392, cap: "超过上限|这一行先不出图", keys: ["先不出图"] },
    { dur: 2.392, cap: "我们不自己删字母|也不帮客户缩写", keys: ["不自己删字母"] },
    { dur: 2.701, cap: "少一个字母|客户收到的就是错的名字", keys: ["错的名字"] },
    { dur: 2.479, cap: "这一行改成有问题|写清原因", keys: ["有问题"] },
    { dur: 2.182, cap: "原因要写具体|超了几个字母", keys: ["超了几个字母"] },
    { dur: 1.757, cap: "然后交给老板|去回客户", keys: ["交给老板"] },
    { dur: 2.772, cap: "让客户自己选|是缩写，还是换个短名字", keys: ["客户自己选"] },
    { dur: 2.911, cap: "客户回了新名字|逐字母照抄，再出图", keys: ["逐字母照抄"] },
    { dur: 2.03, cap: "名字超长|先做三件事", keys: ["三件事"] },
    { dur: 2.318, cap: "第一|超了上限，先不出图", keys: ["先不出图"] },
    { dur: 2.842, cap: "第二，标有问题|写清超了几个字母", keys: ["标有问题"] },
    { dur: 3.073, cap: "第三，缩写还是换名字|客户自己定", keys: ["客户自己定"] },
    { dur: 3.126, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.953, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "名字超了**字数上限**|怎么回客户？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "不删字母", tone: "coral", sub: "先停下来问客户" },

    { at: 1, clear: true, chapter: "字数上限", kind: "text", text: "每一款名字都有**字数上限**", typing: 0.2 },
    { at: 2, kind: "big", kicker: "Answer", label: "超过上限", text: "先不出图", tone: "coral", sub: "这一行停下来" },

    { at: 3, clear: true, chapter: "不删字母", kind: "text", text: "不自己**删字母**，也不替客户**缩写**", typing: 0.2 },
    { at: 4, kind: "big", kicker: "Example", label: "少一个字母", text: "名字就错了", tone: "coral", sub: "客户收到的是别人的名字" },

    { at: 5, clear: true, chapter: "标有问题", kind: "text", text: "这一行改成**有问题**，写清原因", typing: 0.2 },
    { at: 6, kind: "big", kicker: "Answer", label: "原因写具体", text: "超了几个字母", tone: "coral", sub: "不只写「太长」" },

    { at: 7, clear: true, chapter: "回客户", kind: "text", text: "交给**老板**去回客户", typing: 0.2 },
    { at: 8, kind: "big", kicker: "Answer", label: "客户自己选", text: "缩写 / 换短名", tone: "coral", sub: "我们不替客户定" },
    { at: 9, kind: "text", text: "新名字回来，**逐字母照抄**再出图", typing: 0.2 },

    { at: 10, clear: true, chapter: "先做三件事", kind: "todo", title: "名字超长先做 3 件事",
      items: [{ at: 11, text: "超了上限，先不出图" }, { at: 12, text: "标有问题，写清超了几个字母" }, { at: 13, text: "缩写还是换名字，客户自己定" }] },
    { at: 13.6, kind: "note", text: "我们自己定制店的做法，不含改单率数据。" },

    { at: 14, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 14.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 15, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 15.5 },
  ],
};
