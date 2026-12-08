/* EP.052 · Running multiple Etsy shops (second shop rules)
   Sources (read 2026-12-08):
   - help.etsy.com/hc/en-us/articles/360017604474-How-to-Open-a-Second-Shop-on-Etsy (no date shown):
     "You're welcome to run multiple shops at once on Etsy." Needs "A separate Etsy account for each shop" and
     "A separate email address on file with each account"; "each Etsy account can only have one shop and one email address at a time";
     "you must list all the shops you run in the Public Profile section of each account"; each account must comply with Seller Policy;
     same credit card / same bank account allowed; "You must use the same taxpayer ID and address when applicable";
     no way to move shop info between accounts or combine shops.
   - etsy.com/legal/sellers ("Last updated on Oct 5, 2026"): §1c(7) not create duplicate shops ... for shilling, manipulating search
     or circumventing Etsy's policies; §3d may suspend or terminate your account "(and any accounts Etsy determines are related to your account)";
     §1b outstanding fees still payable after suspension.
   · OUR TAKE (our judgement): a second shop is for a separate brand line, not insurance for the first shop. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.052",
  source: "SOURCE · ETSY HELP CENTER · SECOND SHOP + SELLER POLICY",
  tts: { id: "80e8583e6fd4", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03"],
  voice: [
    { dur: 2.519, cap: "第二家Etsy店，救不了第一家", keys: ["救不了"],
      scene: { type: "hook", video: "f74e9482d8a2", from: 1, kicker: "MULTIPLE SHOPS · 多开店", scanTag: "RELATED ACCOUNTS",
               lines: ["第二家 Etsy 店"], marked: "救不了第一家" } },
    { dur: 5.621, cap: "Etsy帮助中心写明|卖家可以同时开多家店", keys: ["多家店"],
      scene: { type: "index", label: "ETSY HELP CENTER · SECOND SHOP", n: 3, title: ["多开店", "三条线"], sub: "How to Open a Second Shop",
               items: ["哪些能共用 · 哪些必须一样", "店铺信息不能搬", "重复店铺 · 关联封号"] } },
    { dur: 3.874, cap: "但每家店都要|单独的账户和邮箱", keys: ["单独的账户"],
      scene: { type: "rows", kicker: "BASICS · 开店门槛", title: ["一店", "一账户"],
               rows: [["ok", "单独的 Etsy 账户", "Separate account"], ["ok", "单独的邮箱", "Separate email"], ["warn", "公开资料列出所有店", "Public Profile"]],
               on: [0.2, 0.55, 1.1] } },
    { dur: 4.284, cap: "每个账户的公开资料里|必须列出你开的所有店", keys: ["所有店"] },
    { dur: 4.23, cap: "第一，同一张信用卡、同一个银行账户|可以共用", keys: ["可以共用"],
      scene: { type: "split", rule: 1, h: 440, kicker: "01 · 共用和一致", title: ["能共用的", "要一致的"],
               left: { name: "CAN SHARE · 可共用", big: "可共用", sub: "Same card · Same bank",
                       items: [["ok", "同一张信用卡"], ["ok", "同一个银行账户"]] },
               right: { name: "MUST MATCH · 必须一致", big: "要一致", sub: "When applicable",
                        items: [["warn", "税号"], ["warn", "地址"]] },
               on: [0.1, 1.0] } },
    { dur: 3.648, cap: "但要填税号和地址时|必须用同一套", keys: ["同一套"] },
    { dur: 3.334, cap: "第二，店铺信息不能在账户之间搬|也不能合并", keys: ["不能合并"],
      scene: { type: "rows", rule: 2, kicker: "02 · 账户各管各", title: ["不能搬", "不能合并"],
               rows: [["plain", "一个账户 = 一店一邮箱", "One shop per account"], ["bad", "店铺信息不能搬", "No moving shop info"], ["bad", "不能合并到一个账户", "No combining"]],
               on: [0.05, 0.3, 0.6] } },
    { dur: 6.558, cap: "第三，卖家政策禁止开重复店铺|来刷单、操纵搜索或者规避政策", keys: ["重复店铺"],
      scene: { type: "rows", rule: 3, kicker: "03 · 卖家政策 §1c", title: ["重复店铺", "明确禁止"],
               rows: [["bad", "刷单", "Shilling"], ["bad", "操纵搜索", "Manipulating search"], ["bad", "规避政策", "Circumventing policies"]],
               on: [0.2, 0.55, 0.8] } },
    { dur: 3.686, cap: "违规时，Etsy可以|连关联账户一起封号", keys: ["关联账户"],
      scene: { type: "rows", kicker: "RISK · 卖家政策 §3d", title: ["一家违规", "可能连坐"],
               rows: [["warn", "暂停或封号", "Suspend · Terminate"], ["bad", "关联账户一起封", "Related accounts"], ["plain", "欠费照样要交", "Outstanding fees"]],
               at: [0.1, 0.35, 0.6] } },
    { dur: 6.808, cap: "我们的看法是|多开店只为分品牌线|不是给老店买保险", keys: ["分品牌线"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["分品牌线", "不是买保险"],
               left: { name: "BACKUP · 当备胎", big: "保险", sub: "同税号 · 同地址",
                       items: [["bad", "一眼连起来"]] },
               right: { name: "BRAND LINE · 分品牌线", big: "新品线", sub: "风格完全不同",
                        items: [["ok", "我们的看法"]] },
               on: [0.2, 0.6] } },
    { dur: 5.252, cap: "同一套税号地址，还要公开互相列出|Etsy一眼就能连起来", keys: ["连起来"] },
    { dur: 7.084, cap: "我们的建议：第二家店|只放风格完全不同的新品线|商品别和老店重复", keys: ["新品线"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们的建议", title: ["第二家店", "放什么"],
               rows: [["ok", "风格完全不同的新品线", "我们的建议"], ["bad", "商品别和老店重复", "No duplicates"], ["plain", "两家店都守卖家政策", "Seller Policy"]],
               at: [0.15, 0.45, 0.7] } },
    { dur: 7.281, cap: "先做三件事：公开资料列全店铺|每家店换独立邮箱|删掉重复商品", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["公开资料列全店铺", "每家店换独立邮箱", "删掉重复商品"], at: [0.2, 0.45, 0.7] } },
    { dur: 5.519, cap: "多开店不是备胎|关注我，每天一条Etsy政策速递", keys: ["不是备胎"],
      scene: { type: "cta", video: "6c0f3c1c694c", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["多开店", "不是备胎"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
