/* EP.057 · EU General Product Safety Regulation (GPSR) on Etsy
   Source (read 2026-12-13, stored copy 2026-12-08): help.etsy.com/hc/en-in/articles/28211364687383-What-is-the-General-Product-Safety-Regulation-GPSR
   (page shows no "last updated" date).
   - "certain sellers who sell, manufacture, import, or distribute items into the European Economic Area (EEA) and are 'traders'
     ... may fall under GPSR requirements, regardless of the seller's location." EEA = EU + Iceland, Liechtenstein, Norway; plus Northern Ireland.
   - "GPSR applies to all types of products, both physical and digital, unless they are covered by other safety regulations."
   - "products can't be placed on the EU market unless they have an EU-based economic operator"; non-EU manufacturers
     "may appoint a Responsible Person (such as an Authorised Representative)".
   - Steps: add an Economic Operator to your account and/or update the Manufacturers field; add info to the Product safety info field.
   - Trader status: Shop Manager › Sales channels › pencil › Seller details › Trader / Private individual. Etsy "is unable to advise".
   - Opt-out: Settings › Options › "Choose how you sell to GPSR states" → EEA/NI buyers can't purchase.
   - The page does not say what happens if sellers don't comply (said so in the video).
   · OUR TAKE (our judgement): EU is a door — either appoint a responsible person or close it; the worst is ignoring it.
     Chinese sellers most often assume "I'm in China and small, it doesn't apply". Few EU orders → opt out first; many → the cost is the ticket. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.057",
  source: "SOURCE · ETSY HELP CENTER · WHAT IS THE GPSR",
  tts: { id: "c97325a62e77", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03"],
  voice: [
    { dur: 2.774, cap: "卖欧洲|先得有个欧盟负责人", keys: ["欧盟负责人"],
      scene: { type: "hook", video: "6c0f3c1c694c", from: 1, kicker: "EU GPSR · 欧盟产品安全法规", scanTag: "GPSR",
               lines: ["卖欧洲"], marked: "先得有个负责人" } },
    { dur: 6.034, cap: "Etsy帮助中心写明|欧盟产品安全法规|不管卖家在哪，都可能适用", keys: ["不管卖家在哪"],
      scene: { type: "rows", kicker: "HELP CENTER · 帮助中心原文", title: ["不管你在哪", "都可能适用"],
               rows: [["warn", "卖家在哪都可能适用", "Regardless of location"], ["plain", "欧盟 冰岛 挪威 列支敦士登", "+ 北爱尔兰 Northern Ireland"], ["plain", "实物和数字商品都算", "Physical & digital"]],
               on: [0.3, 1.1, 2.1] } },
    { dur: 6.092, cap: "范围是欧盟、冰岛、挪威|列支敦士登，还有北爱尔兰", keys: ["北爱尔兰"] },
    { dur: 3.203, cap: "实物和数字商品都算", keys: ["都算"] },
    { dur: 5.555, cap: "第一，没有欧盟境内的经营者|产品就不能投放欧盟市场", keys: ["不能投放"],
      scene: { type: "figure", rule: 1, big: "在欧盟", sub: "EU-based economic operator · 经营者",
               rows: [["bad", "没有就不能投放欧盟市场"], ["ok", "境外制造商 · 指定欧盟负责人"]],
               on: [0.3, 1.1] } },
    { dur: 3.883, cap: "欧盟以外的制造商|可以指定一个欧盟负责人", keys: ["欧盟负责人"] },
    { dur: 4.757, cap: "第二，商品表单要填两栏|制造商，和产品安全信息", keys: ["产品安全信息"],
      scene: { type: "rows", rule: 2, kicker: "02 · LISTING FORM", title: ["商品表单", "填两栏"],
               rows: [["plain", "制造商 · 经营者", "Manufacturers"], ["plain", "产品安全信息", "Product safety info"], ["warn", "经营者加在账户里", "Economic Operator"]],
               on: [0.15, 0.5, 0.75] } },
    { dur: 4.254, cap: "第三，你算不算交易者|Etsy不替你判断|你要自己在后台选", keys: ["自己在后台选"],
      scene: { type: "split", rule: 3, h: 440, kicker: "03 · SELLER DETAILS", title: ["交易者", "自己选"],
               left: { name: "TRADER · 交易者", big: "Trader", sub: "可能受 GPSR 管",
                       items: [["warn", "Etsy 不替你判断"]] },
               right: { name: "PRIVATE · 个人", big: "Private", sub: "Private individual",
                        items: [["plain", "Seller details"]] },
               on: [0.1, 0.5] } },
    { dur: 4.449, cap: "不想做，可以在设置里|关掉对这些地区的销售|那边的买家就买不了", keys: ["买不了"],
      scene: { type: "rows", kicker: "OPT OUT · 不想做", title: ["关掉", "GPSR 地区"],
               rows: [["plain", "设置 › Options", "Choose how you sell to GPSR states"], ["bad", "那边的买家买不了", "Can't purchase"], ["warn", "不填会怎样 · 文章没写", "Not stated"]],
               on: [0.1, 0.55, 1.05] } },
    { dur: 2.284, cap: "帮助中心没写|不填会怎么处理", keys: ["没写"] },
    { dur: 6.423, cap: "我们的看法：欧盟这扇门|要么配负责人，要么关掉|最差的是装没看见", keys: ["装没看见"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["要么配人", "要么关门"],
               left: { name: "OPEN · 配负责人", big: "配人", sub: "欧盟单多",
                       items: [["ok", "负责人当门票"]] },
               right: { name: "CLOSE · 关欧盟", big: "关门", sub: "欧盟单少",
                        items: [["warn", "先关再说"]] },
               on: [0.2, 0.6] } },
    { dur: 5.83, cap: "我们判断，中国卖家最容易想错|以为人在国内、店又小|就不归欧盟管", keys: ["最容易想错"],
      scene: { type: "figure", big: "不归我管", sub: "OUR TAKE · 最容易想错",
               rows: [["bad", "人在国内 · 店又小"], ["warn", "原文：不管卖家在哪"]],
               on: [0.3, 0.7] } },
    { dur: 6.321, cap: "我们的建议：欧盟单少的店|先关欧盟；单多的|负责人这笔钱就是门票", keys: ["就是门票"],
      scene: { type: "figure", big: "门票", sub: "OUR TAKE · 我们的建议",
               rows: [["warn", "欧盟单少 · 先关欧盟"], ["ok", "欧盟单多 · 配负责人"]],
               on: [0.2, 0.55] } },
    { dur: 8.005, cap: "先做三件事：查欧盟订单占多少|选好交易者身份|决定配负责人还是关欧盟", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["查欧盟订单占多少", "选好交易者身份", "配负责人还是关欧盟"], at: [0.15, 0.45, 0.7] } },
    { dur: 5.789, cap: "要么配人，要么关门|关注我，每天一条Etsy政策速递", keys: ["关注我"],
      scene: { type: "cta", video: "f74e9482d8a2", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["要么配人", "要么关门"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
