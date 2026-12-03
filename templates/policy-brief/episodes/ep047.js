/* EP.047 · Processing times by variation (processing profiles)
   Source (read 2026-12-03):
   - Etsy Seller Handbook 1365440340257 "Two New Ways to Step Up Your Shipping Strategy" (2025-09-29, Etsy Staff).
     Sellers can set a unique processing time for each listing variation "so buyers see the most accurate delivery
     dates"; processing profiles set and reuse a processing time across multiple listings (like shipping profiles);
     ship-by dates refresh right away when a profile is updated; Etsy already created processing profiles from current
     listing details and asks sellers to review them; processing times moved out of shipping profiles (shipping profiles
     now hold carrier, origin zip code, shipping prices); bulk editing across listings only on Etsy.com, not the Seller
     app; Etsy may use shipping history to give estimated delivery dates, which can differ slightly from processing
     times; example: charm bracelet, silver ready to ship 3–4 days, gold made to order est. 7–10 days.
     Article does not state eligible countries. Order earnings breakdown (same article) overlaps EP.007, not covered;
     "US domestic shipping under $6 prioritized" overlaps EP.045, not covered.
   · OUR TAKE: (our judgement) custom shops gain most — the ready-to-ship tier can finally look fast; Etsy wants
     accurate delivery dates, not short ones; write the real days for the custom tier. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.047",
  source: "SOURCE · ETSY SELLER HANDBOOK · TWO NEW WAYS TO STEP UP YOUR SHIPPING STRATEGY",
  tts: { id: "a252e0ebcd07", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "POINT", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 3.297, cap: "现货和定制共用处理时间|快的也被拖慢", keys: ["被拖慢"],
      scene: { type: "hook", video: "a7b8cbcd1168", from: 2, kicker: "PROCESSING · 处理时间", scanTag: "SLOWED",
               lines: ["现货定制共用一档"], marked: "快的也被拖慢" } },
    { dur: 4.333, cap: "Etsy现在能给每个变体|单独设处理时间", keys: ["每个变体"],
      scene: { type: "index", label: "ETSY HANDBOOK · 卖家手册", n: 3, title: ["处理时间", "按变体设"], sub: "买家看到的送达日期更准",
               items: ["每个变体单独设", "处理时间模板", "运费模板只管运费"] } },
    { dur: 6.192, cap: "新工具叫处理时间模板|像运费模板一样|一套能用在多个商品上", keys: ["处理时间模板"],
      scene: { type: "rows", rule: 1, kicker: "01 · 新工具", title: ["处理时间", "模板"],
               rows: [["ok", "设一次处理时间", "Processing profile"], ["ok", "套到多个商品", "像运费模板一样"], ["ok", "变体可挂不同模板", "现货 / 定制分开"]],
               on: [0.15, 0.4, 0.65] } },
    { dur: 4.392, cap: "处理时间已经|从运费模板里搬出来了", keys: ["搬出来了"],
      scene: { type: "split", rule: 2, h: 470, kicker: "02 · 拆开了", title: ["运费模板", "不管时间了"],
               left: { name: "BEFORE · 以前", big: "混着管", sub: "运费模板里含处理时间",
                       items: [["warn", "改运费连着改时间"]] },
               right: { name: "NOW · 现在", big: "各管各", sub: "承运商 · 发货邮编 · 运费",
                        items: [["ok", "时间归处理模板"]] },
               on: [0.2, 1.05] } },
    { dur: 4.402, cap: "运费模板现在只管|承运商、发货邮编和运费", keys: ["只管"] },
    { dur: 4.342, cap: "Etsy已经按你现有的商品|自动建好了处理模板", keys: ["自动建好"],
      scene: { type: "rows", rule: 3, kicker: "03 · 已经替你建了", title: ["自动建好", "要你检查"],
               rows: [["ok", "按现有商品自动建", "Created for you"], ["warn", "官方请你检查一遍", "Review"], ["ok", "改了模板", "发货截止日马上刷新"]],
               on: [0.15, 1.1, 2.1] } },
    { dur: 2.311, cap: "官方请卖家|自己检查一遍", keys: ["检查一遍"] },
    { dur: 3.355, cap: "改了模板|发货截止日马上刷新", keys: ["马上刷新"] },
    { dur: 3.581, cap: "批量改只能在电脑网页上做|卖家App不行", keys: ["电脑网页"],
      scene: { type: "path", rule: 3, title: ["批量改", "只在电脑"], crumbs: ["Etsy.com", "Listings", "批量改"],
               foot: [["bad", "卖家 App", "不能批量改"]], footAt: [0.6] } },
    { dur: 5.225, cap: "官方例子是银色现货3到4天|金色定制7到10天", keys: ["3到4天", "7到10天"],
      scene: { type: "split", rule: 4, h: 470, kicker: "04 · 官方例子", title: ["同一条手链", "两档时间"],
               left: { name: "SILVER · 现货", big: "3–4 天", sub: "Ready to ship",
                       items: [["ok", "现货发得快"]] },
               right: { name: "GOLD · 定制", big: "7–10 天", sub: "Made to order · 预计",
                        items: [["plain", "定制写真实天数"]] },
               on: [0.15, 0.5] } },
    { dur: 4.493, cap: "Etsy还可能用你的发货记录|给买家估送达日期", keys: ["发货记录"],
      scene: { type: "rows", rule: 4, kicker: "04 · 送达日期", title: ["送达日期", "看发货记录"],
               rows: [["warn", "可能用你的发货记录估", "Shipping history"], ["plain", "和你填的处理时间", "可能略有不同"]],
               on: [0.15, 0.5] } },
    { dur: 6.615, cap: "我们的看法：定制小店最占便宜|现货那一档终于能显得快", keys: ["最占便宜"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["定制小店", "最占便宜"],
               left: { name: "ONE TIER · 一档", big: "被拖慢", sub: "现货跟着定制等",
                       items: [["bad", "快的显不出来"]] },
               right: { name: "TWO TIERS · 两档", big: "显得快", sub: "现货写短 · 定制写真",
                        items: [["ok", "各报各的天数"]] },
               on: [0.2, 0.5] } },
    { dur: 4.316, cap: "我们判断，Etsy要的是|送达日期准，不是你填得短", keys: ["送达日期准"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["要准", "不要短"],
               rows: [["ok", "送达日期准", "平台要的"], ["bad", "处理时间填得短", "和真实发货对不上"], ["ok", "定制写真实天数", "别往短里压"]],
               on: [0.15, 0.5, 1.1] } },
    { dur: 7.269, cap: "我们的建议：定制那档写真实天数|别为了好看往短里压", keys: ["真实天数"] },
    { dur: 6.787, cap: "先做三件事：查自动建的模板|现货定制拆两档|电脑上批量改", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["查自动建的模板", "现货定制拆两档", "电脑上批量改"], at: [0.2, 0.45, 0.7] } },
    { dur: 6.101, cap: "处理时间分开写，快的才显得快|关注我，每天一条Etsy政策速递", keys: ["快的才显得快"],
      scene: { type: "cta", video: "8de727beceb6", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["分开写", "快的才快"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
