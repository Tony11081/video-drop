/* NO.042 · A · 名字图交上去，我们审哪几样再放行（2026-12-01），tts 1d0833a47493（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店名字图出完、上机切割前审哪四样——名字逐字母对订单（大小写、重音、空格照原样）、
   黑字白底（颜色不进图，靠材料）、一张图一个名字、文件名对上订单号和行号；有一样不对就打回，写清哪一样、改成什么，
   状态改回进行中，改好再审。
   依据运营台定制说明通用规则 1 / 2 / 3 / 4 / 5 和工序交差验收规则（打回写原因、状态改回进行中）。
   无官方数字，不讲人数和返工数据；没碰 Etsy-Tony EP.026 定制选项；和 ep023 验收照片的区别是只讲名字图这一步。
   配音：verify 无标记（「逐字母/足字母、竹字母」「画进图/化进土」「审/省」属听写同音差异，未重出）。
   素材（Pexels 免费商用，每章先切段再合成）：首页 30456102 数控切割机车间｜CH.01 8293317 男士核对文件｜CH.02 7342771 蘸水笔写字母表｜
   CH.03 9305780 竖屏看纸质图表｜CH.04 7610988 笔记本电脑修图｜CH.05 7581380 办公桌前核文件｜CH.06 32082737 手写勾清单｜CH.07 10527947 手机看消息。
   成片 output 8d1fc629cec4（51.0 秒）。封面：Codex IMG-20261201-001 做完配音和素材时还是待处理，没用封面。 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "035", date: "12.01",
  // cover: "assets/ep035-cover.png",
  topic: "名字图交上去，我们审哪几样再放行",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "1d0833a47493", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 2.858, cap: "名字图出完，我们先审四样|再放行切割", keys: ["审四样"] },
    { dur: 2.504, cap: "第一样|对着订单逐字母核名字", keys: ["逐字母"] },
    { dur: 3.104, cap: "大小写、重音和空格|都要和客户写的一样", keys: ["大小写"] },
    { dur: 2.079, cap: "第二样|看是不是黑字白底", keys: ["黑字白底"] },
    { dur: 2.43, cap: "颜色不画进图里|颜色靠材料", keys: ["靠材料"] },
    { dur: 2.351, cap: "第三样|一张图只放一个名字", keys: ["一个名字"] },
    { dur: 2.436, cap: "两个名字挤在一张图里|直接打回", keys: ["直接打回"] },
    { dur: 2.765, cap: "第四样|文件名对上订单号和行号", keys: ["订单号和行号"] },
    { dur: 2.04, cap: "对不上号|切出来就会串单", keys: ["串单"] },
    { dur: 1.454, cap: "有一样不对|就打回", keys: ["打回"] },
    { dur: 2.541, cap: "打回要写清是哪一样|要改成什么", keys: ["改成什么"] },
    { dur: 2.426, cap: "状态改回进行中|改好再审一遍", keys: ["进行中"] },
    { dur: 1.938, cap: "审名字图|先做三件事", keys: ["三件事"] },
    { dur: 2.174, cap: "第一|名字逐字母对订单", keys: ["逐字母"] },
    { dur: 2.896, cap: "第二，黑字白底|一张图一个名字", keys: ["一张图一个名字"] },
    { dur: 2.988, cap: "第三，文件名对上单号|不对就打回", keys: ["不对就打回"] },
    { dur: 3.218, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.903, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "名字图出完|先审**哪几样**？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "审 4 样再切", tone: "coral", sub: "有一样不对就打回" },

    { at: 1, clear: true, chapter: "逐字母", kind: "text", text: "第一样：对着订单**逐字母**核名字", typing: 0.2 },
    { at: 2, kind: "big", kicker: "Answer", label: "大小写、重音、空格", text: "照原样", tone: "coral", sub: "和客户写的一样，不纠正拼写" },

    { at: 3, clear: true, chapter: "黑字白底", kind: "text", text: "第二样：是不是**黑字白底**", typing: 0.2 },
    { at: 4, kind: "big", kicker: "Answer", label: "颜色", text: "不画进图里", tone: "coral", sub: "颜色靠材料" },

    { at: 5, clear: true, chapter: "一图一名", kind: "text", text: "第三样：一张图只放**一个名字**", typing: 0.2 },
    { at: 6, kind: "big", kicker: "Answer", label: "两个名字挤一张", text: "直接打回", tone: "coral", sub: "一个名字一张图" },

    { at: 7, clear: true, chapter: "对上单号", kind: "text", text: "第四样：文件名对上**单号 + 行号**", typing: 0.2 },
    { at: 8, kind: "big", kicker: "Answer", label: "对不上号", text: "切出来串单", tone: "coral", sub: "先改名再放行" },

    { at: 9, clear: true, chapter: "打回", kind: "text", text: "有一样不对，**就打回**", typing: 0.2 },
    { at: 10, kind: "text", text: "写清**哪一样**、要**改成什么**", typing: 0.2 },
    { at: 11, kind: "big", kicker: "Answer", label: "状态", text: "改回进行中", tone: "coral", sub: "改好再审一遍" },

    { at: 12, clear: true, chapter: "先做三件事", kind: "todo", title: "审名字图先做 3 件事",
      items: [{ at: 13, text: "名字逐字母对订单" }, { at: 14, text: "黑字白底，一张图一个名字" }, { at: 15, text: "文件名对上单号，不对就打回" }] },
    { at: 15.6, kind: "note", text: "我们自己定制店的做法，不含人数和返工数据。" },

    { at: 16, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 16.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 17, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 17.5 },
  ],
};
