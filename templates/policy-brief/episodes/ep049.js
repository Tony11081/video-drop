/* EP.049 · Off-Platform Transactions policy (updated Oct 5, 2026)
   Source (read 2026-12-05): etsy.com/legal/policy/off-platform-transactions/1254654515806, "Last updated on Oct 5, 2026".
   - Etsy Payments, Purchase Protection Program and Case System "aren't available for transactions that take place off
     of Etsy"; off-platform navigation "may increase the risk of fraud or scam exposure".
   - "taking communications and transactions off-platform is not allowed", e.g. "Making offers to buy or sell outside
     Etsy", "Encouraging buyers to purchase an item in your Etsy shop through another venue", "Using a QR code to direct
     users off of the Etsy platform".
   - "A transaction initiated on Etsy may not be completed off of Etsy" incl. "requesting additional payment after
     checkout for shipping, returns, import duties, taxes, customs" or any other fees not in the original transaction;
     sellers "must not take any action that results in a third party, including a carrier, collecting such fees from the
     buyer after purchase."
   - Listing price must be accurate; no altering price after a sale to avoid transaction fees; no misrepresenting item
     location; no using another user's account without permission.
   - Page read has no penalty section → said "政策页没写怎么罚".
   · OUR TAKE (our judgement): Etsy isn't policing whether you have your own website, it's policing any money collected
     off Etsy after the order; the two traps for China-based sellers are QR codes on package inserts and duties collected
     from the buyer on delivery. Advice: build duties/customs into price or use prepaid (DDP) shipping. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.049",
  source: "SOURCE · ETSY HOUSE RULES · OFF-PLATFORM TRANSACTIONS",
  tts: { id: "488b592bbb1c", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 4.764, cap: "用二维码把买家引出站|Etsy点名不行", keys: ["点名不行"],
      scene: { type: "hook", video: "aa5740a9e22c", from: 1, kicker: "OFF-PLATFORM · 站外交易", scanTag: "QR CODE",
               lines: ["二维码引流出站"], marked: "Etsy 点名不行" } },
    { dur: 4.56, cap: "Etsy 10月5日更新站外交易政策|点名三种做法", keys: ["三种做法"],
      scene: { type: "index", label: "ETSY · OCT 5 2026 · 10 月 5 日更新", n: 3, title: ["站外交易", "点名三种"], sub: "Off-Platform Transactions Policy",
               items: ["站外报价买卖", "引导去别处买", "二维码带离 Etsy"] } },
    { dur: 3.172, cap: "第一，在Etsy以外报价买卖", keys: ["报价买卖"],
      scene: { type: "rows", rule: 1, kicker: "01 · 站外报价", title: ["站外", "报价买卖"],
               rows: [["bad", "在 Etsy 以外报价", "Offers outside Etsy"], ["bad", "绕开 Etsy 成交", "Buy or sell outside"]],
               on: [0.15, 0.5] } },
    { dur: 4.439, cap: "第二，引导买家|去别处买你店里的商品", keys: ["去别处买"],
      scene: { type: "split", rule: 2, h: 440, kicker: "02 · 引导出站", title: ["引导买家", "去别处买"],
               left: { name: "ETSY SHOP · 你的店", big: "Etsy 店", sub: "买家在这里看到",
                       items: [["ok", "在这里下单"]] },
               right: { name: "ANOTHER VENUE · 别处", big: "别处买", sub: "Another venue",
                        items: [["bad", "引导过去不行"]] },
               on: [0.15, 0.45] } },
    { dur: 2.604, cap: "第三，用二维码把人带离Etsy", keys: ["二维码"],
      scene: { type: "figure", rule: 3, big: "QR 码", sub: "Using a QR code to direct users off Etsy",
               rows: [["bad", "二维码把人带出 Etsy"]],
               on: [0.45] } },
    { dur: 4.871, cap: "更要紧的一条：在Etsy开始的交易|不能在站外完成", keys: ["不能在站外完成"],
      scene: { type: "rows", rule: 4, kicker: "04 · 站内开始站内结束", title: ["站内开始", "站内结束"],
               rows: [["bad", "运费 · 退货费", "Shipping · Returns"], ["bad", "关税 · 税费 · 清关费", "Duties · Taxes · Customs"], ["bad", "快递事后向买家收", "A carrier collecting fees"]],
               on: [1.05, 1.45, 2.1] } },
    { dur: 6.747, cap: "结账后再要运费、退货费、关税|税费或清关费，都不行", keys: ["都不行"] },
    { dur: 4.72, cap: "让快递公司事后向买家收这些钱|也不行", keys: ["快递公司"] },
    { dur: 7.855, cap: "成交后改价躲交易费、谎报商品所在地|未经许可用别人账号，也写进了政策", keys: ["改价躲交易费"],
      scene: { type: "chips", kicker: "ALSO · 也写进了政策", title: ["这几样", "也不行"],
               chips: [["bad", "成交后改价躲交易费"], ["bad", "谎报商品所在地"], ["bad", "未经许可用别人账号"]],
               on: [0.1, 0.4, 0.65] } },
    { dur: 5.824, cap: "Etsy说，站外交易没有Etsy支付|购买保障和纠纷系统的保护", keys: ["购买保障"],
      scene: { type: "rows", kicker: "WHY · Etsy 的理由", title: ["站外", "没有保护"],
               rows: [["bad", "Etsy 支付", "Etsy Payments"], ["bad", "购买保障", "Purchase Protection"], ["bad", "纠纷系统", "Case System"], ["warn", "罚则", "政策页没写 · 我们不建议去试"]],
               on: [0.3, 0.55, 0.8, 1.05] } },
    { dur: 3.416, cap: "政策页没写怎么罚|我们不建议去试", keys: ["不建议去试"] },
    { dur: 3.384, cap: "我们的看法：Etsy管的|不是你有没有独立站", keys: ["独立站"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["不管独立站", "管下单后的钱"],
               left: { name: "NOT THE POINT · 不是重点", big: "独立站", sub: "有没有不是重点",
                       items: [["plain", "我们的看法"]] },
               right: { name: "THE POINT · 管的是", big: "下单后", sub: "站外收的每一分钱",
                        items: [["bad", "一分都不行"]] },
               on: [0.2, 1.1] } },
    { dur: 4.539, cap: "管的是买家下单以后|你还想在站外收的每一分钱", keys: ["每一分钱"] },
    { dur: 7.113, cap: "我们判断，中国卖家最容易踩两个雷|包裹卡二维码，和关税让买家到付", keys: ["两个雷"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["中国卖家", "两个雷"],
               rows: [["bad", "包裹卡二维码", "引流出站"], ["bad", "关税让买家到付", "快递事后收钱"], ["ok", "算进标价 · 预付物流", "我们的建议"]],
               on: [0.45, 0.75, 1.15] } },
    { dur: 4.85, cap: "我们的建议：关税和清关费算进标价|或者换能预付的物流", keys: ["算进标价"] },
    { dur: 8.12, cap: "先做三件事：删掉包裹卡二维码|查物流会不会向买家收费|私信别报站外价", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["删掉包裹卡二维码", "查物流会不会向买家收费", "私信别报站外价"], at: [0.2, 0.45, 0.7] } },
    { dur: 7.533, cap: "下单以后，一分钱都别在站外收|关注我，每天一条Etsy政策速递", keys: ["一分钱"],
      scene: { type: "cta", video: "22f85e242bff", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["下单以后", "一分钱不在站外收"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
