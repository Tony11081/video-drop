/* NO.041 · A · 买「电子图」不发货的单，我们交什么（2026-11-30），tts d537148499b8（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店里「电子图」单怎么做——客户买的是一张带名字的袜子效果图，不发货、不出切割文件；
   名字做成名牌贴在袜口上，字体照这款主图上名牌的连笔字，袜子和名牌颜色照主图；名字逐字母照抄；不用实物切割尺寸；
   写了两个名字或看不懂先不出图，标有问题写原因，问清楚再出。
   依据运营台定制说明 P0005（数字设计文件：只出效果图 PNG、不做实物不出切割文件、字体照 listing 主图名牌连笔字、颜色用主图、不用实物切割尺寸）
   和通用规则 1 / 2（例外条）/ 4。无官方数字，不报价格和单量；不讲 Etsy 数字商品上架规则（避开 Etsy-Tony KP.013、EP.036）。
   配音：verify 无标记（「照/教」「逐字母/竹子母」「实物/食物」属听写同音差异，未重出）。
   素材（Pexels 免费商用，每章先切段再合成）：首页 6305999 壁炉挂圣诞袜｜CH.01 853794 手机翻收件箱｜CH.02 5765495 红色圣诞袜｜
   CH.03 6099409 深色圣诞球平铺｜CH.04 10527947 手机看消息｜CH.05 7610988 笔记本电脑修图｜CH.06 853796 手机滑动。
   成片 output 32cb1a79ca70（48.5 秒）。封面：Codex IMG-20261130-001 做完配音和素材时还是待处理，没用封面。 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "034", date: "11.30",
  // cover: "assets/ep034-cover.png",
  topic: "买电子图不发货的单，我们交什么",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "d537148499b8", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 2.625, cap: "客户买的是电子图|我们只交一张效果图", keys: ["效果图"] },
    { dur: 2.961, cap: "有的单买的不是袜子|是一张带名字的图", keys: ["带名字的图"] },
    { dur: 2.118, cap: "这种单不发货|也不出切割文件", keys: ["不出切割文件"] },
    { dur: 3.584, cap: "我们做的是袜子效果图|名字做成名牌贴在袜口上", keys: ["袜口"] },
    { dur: 2.392, cap: "字体照这款主图上|名牌的连笔字", keys: ["主图"] },
    { dur: 2.318, cap: "袜子和名牌的颜色|也照主图来", keys: ["照主图"] },
    { dur: 2.741, cap: "名字还是逐字母照抄|大小写都不改", keys: ["逐字母照抄"] },
    { dur: 2.664, cap: "它不切材料|所以不用实物的切割尺寸", keys: ["切割尺寸"] },
    { dur: 2.533, cap: "写了两个名字或者看不懂|先不出图", keys: ["先不出图"] },
    { dur: 3.026, cap: "标成有问题，写清原因|问清楚再出", keys: ["有问题"] },
    { dur: 2.139, cap: "电子图的单|先做三件事", keys: ["三件事"] },
    { dur: 2.939, cap: "第一，看清买的是电子图|不排进切割", keys: ["不排进切割"] },
    { dur: 2.417, cap: "第二，字体和颜色|都照主图", keys: ["都照主图"] },
    { dur: 2.467, cap: "第三，名字照抄|看不懂先问", keys: ["先问"] },
    { dur: 3.15, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.903, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "客户买的是**电子图**|我们交什么？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "一张效果图", tone: "coral", sub: "不发货，不出切割文件" },

    { at: 1, clear: true, chapter: "不发货", kind: "text", text: "买的不是袜子，是**带名字的图**", typing: 0.2 },
    { at: 2, kind: "big", kicker: "Answer", label: "这种单", text: "不排进切割", tone: "coral", sub: "不发货，也不出切割文件" },

    { at: 3, clear: true, chapter: "照主图", kind: "text", text: "名字做成**名牌**，贴在**袜口**", typing: 0.2 },
    { at: 4, kind: "text", text: "字体：主图上名牌的**连笔字**", typing: 0.2 },
    { at: 5, kind: "big", kicker: "Answer", label: "袜子和名牌颜色", text: "照主图", tone: "coral", sub: "不另挑颜色" },

    { at: 6, clear: true, chapter: "不切材料", kind: "big", kicker: "Answer", label: "名字", text: "逐字母照抄", tone: "coral", sub: "大小写都不改" },
    { at: 7, kind: "text", text: "不切材料，**不用实物切割尺寸**", typing: 0.2 },

    { at: 8, clear: true, chapter: "先问", kind: "text", text: "写了**两个名字**，或者看不懂？", typing: 0.2 },
    { at: 8.6, kind: "big", kicker: "Answer", label: "我们的做法", text: "先不出图", tone: "coral", sub: "不猜" },
    { at: 9, kind: "text", text: "标**有问题**，问清楚再出", typing: 0.2 },

    { at: 10, clear: true, chapter: "先做三件事", kind: "todo", title: "电子图单先做 3 件事",
      items: [{ at: 11, text: "看清买的是电子图，不排进切割" }, { at: 12, text: "字体和颜色都照主图" }, { at: 13, text: "名字照抄，看不懂先问" }] },
    { at: 13.6, kind: "note", text: "我们自己定制店的做法，不含价格和单量。" },

    { at: 14, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 14.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 15, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 15.5 },
  ],
};
