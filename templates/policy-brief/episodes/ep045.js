/* EP.045 · Search visibility page: Etsy search looks at shop, customer service and listing quality
   Sources (read 2026-12-01):
   - Etsy Community announcement "Updated 8/22 - Etsy search visibility page: More insights than ever before"
     (topic 22363; page shows "Posted 2 years ago · Edited 1 year ago", no absolute date):
     page at etsy.com/your/shops/me/search-visibility, also in the Etsy Seller app;
     "Etsy search currently takes into account your shop, customer service, and listing quality."
     (plus keyword relevance and buyer search filters); shop example: "your shop should have a shop icon";
     customer service: "a shop's average review rating, message response rate, and case rate from the past three months";
     "Shops that consistently meet our customer service standards are prioritized in search.";
     listings: "multiple high quality photos and a return policy"; insights for active listings;
     "The Etsy search visibility page only looks at your first listing photo." — not too dark / overly bright,
     avoid glare/overexposure, avoid a collage as the first photo (fine for secondary photos);
     "we'll be factoring US domestic shipping prices into search for US listings" — "certain categories and items
     shipped from outside the US" are excluded; "Changes can take up to one day to reflect in search."
   - Help Center 25869947521175 (How to Use the Etsy Search Visibility Page) could not be read (PROVENANCE_REQUIRED).
   · OUR TAKE: (our judgement) keywords only get you in; first photo and customer service decide the order.
     Shops shipping from China are outside the US-shipping-price criterion, so don't cut shipping or move to a US
     warehouse just for this. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.045",
  source: "SOURCE · ETSY COMMUNITY · SEARCH VISIBILITY PAGE ANNOUNCEMENT",
  tts: { id: "1ae53e51b7e1", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "POINT", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 3.566, cap: "搜不到你|可能不是关键词的问题", keys: ["不是关键词"],
      scene: { type: "hook", video: "a963cba33289", from: 0, kicker: "SEARCH VISIBILITY · 搜索可见度", scanTag: "SEARCH",
               lines: ["搜不到你"], marked: "不怪关键词" } },
    { dur: 5.241, cap: "Etsy后台有个搜索可见度页面|后台和卖家App都能看", keys: ["搜索可见度"],
      scene: { type: "path", rule: 1, title: ["搜索可见度"], crumbs: ["Shop Manager", "Search visibility", "卖家 App 也能看"],
               foot: [["plain", "看的是在售商品", "Active listings"]], footAt: [0.6] } },
    { dur: 5.808, cap: "Etsy官方写明，搜索现在看三样|店铺、客服、商品质量", keys: ["看三样"],
      scene: { type: "index", label: "ETSY SEARCH · 官方写明", n: 3, title: ["搜索", "看三样"], sub: "另外还看关键词相关度、买家筛选",
               items: ["店铺 · Your shop", "客服 · Customer service", "商品质量 · Listing quality"] } },
    { dur: 3.902, cap: "店铺看买家信不信你|比如有没有店铺头像", keys: ["店铺头像"],
      scene: { type: "rows", rule: 2, kicker: "YOUR SHOP · 店铺", title: ["买家", "信不信你"],
               rows: [["ok", "店铺头像", "Shop icon · 官方举例"], ["plain", "看的是", "买家对店铺的信任"]],
               on: [0.15, 0.5] } },
    { dur: 5.698, cap: "客服看最近3个月的平均评分|私信回复率和纠纷率", keys: ["3个月"],
      scene: { type: "figure", rule: 2, big: "3", sub: "个月 · 客服只看最近三个月",
               rows: [["plain", "评分 · 回复率 · 纠纷率"], ["ok", "持续达标 · 搜索优先展示"]], on: [0.4, 1.1] } },
    { dur: 6.366, cap: "Etsy原话：持续达标的店铺|在搜索里优先展示", keys: ["优先展示"] },
    { dur: 4.803, cap: "商品要有多张高质量照片|还要设好退货政策", keys: ["退货政策"],
      scene: { type: "rows", rule: 3, kicker: "YOUR LISTINGS · 商品", title: ["页面", "只看首图"],
               rows: [["ok", "多张高质量照片", "Multiple photos"], ["ok", "设好退货政策", "Return policy"], ["warn", "照片这一项", "只看第一张图"]],
               on: [0.1, 0.5, 1.1] } },
    { dur: 3.145, cap: "照片这一项|页面只看你的第一张图", keys: ["第一张图"] },
    { dur: 4.475, cap: "首图别太暗、别过曝|也别用拼图", keys: ["拼图"],
      scene: { type: "rows", rule: 3, kicker: "FIRST PHOTO · 首图", title: ["首图", "三不要"],
               rows: [["bad", "太暗", "Too dark"], ["bad", "过曝 · 反光", "Overexposed"], ["bad", "拼图做首图", "放后面几张可以"]],
               on: [0.1, 0.3, 0.55] } },
    { dur: 4.29, cap: "美国境内运费|会算进美国商品的搜索", keys: ["美国境内运费"],
      scene: { type: "split", rule: 4, h: 470, kicker: "SHIPPING · 运费进搜索", title: ["运费", "算不算"],
               left: { name: "US · 美国发货", big: "算", sub: "境内运费进搜索",
                       items: [["warn", "美国商品"]] },
               right: { name: "OUTSIDE US · 海外发货", big: "不算", sub: "这一项不计",
                        items: [["ok", "部分类目也不计"]] },
               on: [0.3, 1.1] } },
    { dur: 3.595, cap: "但从美国以外发货的商品|这一项不算", keys: ["不算"] },
    { dur: 3.232, cap: "改完以后|最多1天才会反映到搜索里", keys: ["1天"],
      scene: { type: "figure", rule: 4, big: "1", sub: "天 · 改完最多一天反映到搜索",
               rows: [["plain", "官方原文 · up to one day"]], on: [0.5] } },
    { dur: 6.169, cap: "我们的看法：关键词只是让你进场|排前排后看首图和客服", keys: ["首图和客服"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["词是门票", "店定排名"],
               left: { name: "KEYWORDS · 关键词", big: "进场", sub: "只是门票",
                       items: [["plain", "让你被搜到"]] },
               right: { name: "首图 + 客服", big: "排名", sub: "排前排后",
                        items: [["ok", "先修这两样"]] },
               on: [0.2, 0.55] } },
    { dur: 5.306, cap: "国内直发的店，我们判断|不用为这一条压运费、搬美国仓", keys: ["搬美国仓"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["国内直发", "别乱搬仓"],
               rows: [["ok", "国内直发", "运费这一项不计"], ["bad", "为排名压运费", "不必"], ["bad", "为排名搬美国仓", "不必"]],
               on: [0.1, 0.45, 0.7] } },
    { dur: 10.713, cap: "先做三件事：打开这页看提示|换掉拼图首图|盯住3个月的回复率和纠纷率", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["今天", "先做三件事"],
               items: ["打开搜索可见度页", "换掉拼图首图", "盯住回复率和纠纷率"], at: [0.2, 0.45, 0.7] } },
    { dur: 5.883, cap: "排名先修首图和客服|关注我，每天一条Etsy政策速递", keys: ["首图和客服"],
      scene: { type: "cta", video: "daefc3e464cc", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["先修首图", "和客服"],
               word: "Shopwright", url: "openaigrowth.com", note: "以 Etsy 官方公告为准" } },
  ],
};
