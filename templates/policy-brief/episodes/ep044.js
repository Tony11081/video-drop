/* EP.044 · Stable listing URLs: edit the title, the link stays — old links are assets
   Sources (read 2026-11-30, help pages show no updated date):
   - Help Center "How to Create a Listing" (115015628707, en-us titled URL):
     "Your listing's unique URL is based on the title you enter when you first publish the listing. Once you've
     published the listing, the URL won't change again, even if you edit the title later."
     "If you make major changes to your listing, consider creating a new listing so the URL better reflects what's being sold."
     title up to 140 characters, "Consider using less than 15 words"; "You can edit all parts of a listing at any time.
     There's no cost to edit a listing."; "If you delete a listing, it is permanently deleted.";
     new listing "may take up to 48 hours" to appear in search results and categories.
   - Help Center "Newly Crafted: Etsy Updates for Your Shop" (10603291042967), March 2026 section, "Stable listing URLs":
     URLs stay fixed after a listing is first published; redirects happen only when a listing is permanently retired.
   · OUR TAKE: (our judgement) Etsy wants shared links to keep working; an old listing's URL is an asset —
     optimise titles in place, don't delete-and-relist to change a title; only a different product deserves a new
     listing; get the first-publish title right because it stays in the URL.
   tts a37347622881 (Bo, round 2 of 3; round 1 had 0.8/1.2 s pauses in the last two lines and an extra syllable in line 12) */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.044",
  source: "SOURCE · ETSY HELP CENTER · HOW TO CREATE A LISTING · NEWLY CRAFTED",
  tts: { id: "a37347622881", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "POINT", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 2.8, cap: "改标题|商品链接再也不会变了", keys: ["再也不会变了"],
      scene: { type: "hook", video: "b3217e58269c", from: 1, kicker: "LISTING URL · 商品链接", scanTag: "URL",
               lines: ["改标题"], marked: "链接不变了" } },
    { dur: 4.859, cap: "Etsy帮助中心写明，商品链接|按你第一次发布时的标题生成", keys: ["第一次发布"],
      scene: { type: "split", rule: 1, h: 470, kicker: "URL · 链接怎么来", title: ["链接", "定在第一次"],
               left: { name: "FIRST · 第一次发布", big: "生成", sub: "按当时的标题",
                       items: [["ok", "链接从此固定"]] },
               right: { name: "EDIT · 以后改标题", big: "不变", sub: "链接不跟着变",
                        items: [["ok", "标题随便优化"]] },
               on: [0.3, 1.4] } },
    { dur: 4.576, cap: "发布以后，就算再改标题|链接也不会跟着变", keys: ["不会跟着变"] },
    { dur: 2.919, cap: "只有商品永久下架|链接才会跳转", keys: ["永久下架"],
      scene: { type: "rows", rule: 2, kicker: "REDIRECT · 什么时候跳转", title: ["只有下架", "才跳转"],
               rows: [["ok", "改标题", "链接不变"], ["warn", "永久下架", "链接才会跳转"]],
               on: [0.1, 0.45] } },
    { dur: 4.864, cap: "标题最多140个字符|Etsy建议少于15个词", keys: ["140个字符"],
      scene: { type: "figure", rule: 2, big: "140", sub: "标题最多字符数",
               rows: [["plain", "Etsy 建议 · 少于 15 个词"]], on: [0.55] } },
    { dur: 3.626, cap: "商品的任何部分都能随时改|改商品不花钱", keys: ["不花钱"],
      scene: { type: "rows", rule: 3, kicker: "EDIT vs DELETE · 改和删", title: ["能改", "别删"],
               rows: [["ok", "改商品", "随时改 · 不花钱"], ["bad", "删除", "永久删除"], ["warn", "新发商品", "最多 48 小时进搜索"]],
               on: [0.1, 1.05, 1.55] } },
    { dur: 4.917, cap: "但删除是永久的|新发的商品最多要48小时才进搜索", keys: ["48小时"] },
    { dur: 5.079, cap: "Etsy也提醒，商品要是大改|可以考虑新建一个", keys: ["大改"],
      scene: { type: "rows", rule: 4, kicker: "ETSY SAYS · 官方提醒", title: ["大改", "才新建"],
               rows: [["ok", "小改 · 改标题", "直接编辑"], ["warn", "大改", "可以考虑新建商品"]],
               on: [0.1, 0.45] } },
    { dur: 5.346, cap: "我们判断，Etsy这么做|是想让分享出去的链接一直有效", keys: ["一直有效"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["老链接", "是资产"],
               left: { name: "ETSY · 我们判断", big: "不失效", sub: "分享出去的链接",
                       items: [["ok", "一直打得开"]] },
               right: { name: "你 · FOR YOU", big: "资产", sub: "老商品攒下的链接",
                        items: [["warn", "别亲手扔掉"]] },
               on: [0.3, 1.2] } },
    { dur: 2.996, cap: "所以老商品的链接|就是你攒下的资产", keys: ["资产"] },
    { dur: 3.957, cap: "标题想优化就直接改|别为了改标题删了重发", keys: ["删了重发"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["直接改", "别删重发"],
               rows: [["ok", "直接改标题", "链接还在"], ["bad", "删了重发", "换新链接"], ["bad", "重新上架", "重等进搜索"]],
               on: [0.1, 0.6, 1.3] } },
    { dur: 4.661, cap: "删了重发，换了新链接|还得重新等着进搜索", keys: ["新链接"] },
    { dur: 6.068, cap: "我们的建议是，只有换成|另一款产品，才值得新建商品", keys: ["另一款产品"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们的建议", title: ["换产品", "才新建"],
               rows: [["ok", "换成另一款产品", "才新建商品"], ["warn", "第一次发布前", "标题先写准"]],
               on: [0.1, 1.0] } },
    { dur: 4.466, cap: "还有，第一次发布前把标题写准|它会一直留在链接里", keys: ["标题写准"] },
    { dur: 6.824, cap: "先做三件事：老商品直接改标题|不删不重发，换产品才新建", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["今天", "先做三件事"],
               items: ["老商品直接改标题", "不删不重发", "换产品才新建"], at: [0.25, 0.45, 0.65] } },
    { dur: 5.096, cap: "链接是资产，别删了重来|关注我，每天一条Etsy政策速递", keys: ["别删了重来"],
      scene: { type: "cta", video: "a1639e33f391", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["链接", "是资产"],
               word: "Shopwright", url: "openaigrowth.com", note: "以 Etsy 帮助中心为准" } },
  ],
};
