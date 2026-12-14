/* EP.058 · Customs info for international shipments (DDP carriers, HTS codes, declared value)
   Source (read 2026-12-14, stored copy 2026-12-12): help.etsy.com/hc/en-us/articles/360001987487-Information-for-Managing-International-Shipments
   (page shows no "last updated" date).
   - "DDP is required for orders shipped to buyers in the US to qualify for Etsy Purchase Protection."
   - Carrier table: China — "SF Express, Yanwen, YunExpress, 4PX"; Hong Kong — "Yanwen, YunExpress, 4PX".
   - "Tariff numbers are required on any package entering the European Union (EU) and the US."
     "Shipments to the US require a 10-digit HTS code." "Etsy Support cannot assist with determining the right code for your item."
   - Declared value: filled automatically "based on the order total including any discounts"; "We do not include shipping or tax charges".
   - Customs description: for single-item orders the listing title is used if "fewer than 50 characters in length".
   - "You're solely responsible for the accuracy of all information you provide on customs forms and to customs authorities."
   · OUR TAKE (our judgement): Chinese sellers don't lack DDP channels — the 4 named are carriers they already use;
     what's missing is a correct code table. Under DDP the duty is prepaid by you, so a careless code costs you either way.
     Fix a 10-digit code per product once, keep it in the SKU sheet, don't let the forwarder guess. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.058",
  source: "SOURCE · ETSY HELP CENTER · MANAGING INTERNATIONAL SHIPMENTS",
  tts: { id: "b1b62cd79bec", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03"],
  voice: [
    { dur: 2.941, cap: "报关单上每个字|都算你的责任", keys: ["你的责任"],
      scene: { type: "hook", video: "310b6f21eb77", from: 1, kicker: "CUSTOMS · 国际发货报关", scanTag: "DDP",
               lines: ["报关单上每个字"], marked: "都算你的" } },
    { dur: 5.651, cap: "Etsy帮助中心写明|发往美国的订单|用DDP才有购买保障", keys: ["购买保障"],
      scene: { type: "rows", kicker: "HELP CENTER · 帮助中心原文", title: ["发美国", "要走 DDP"],
               rows: [["warn", "美国单 DDP 才有购买保障", "Purchase Protection"], ["plain", "中国 · 顺丰 燕文", "SF Express · Yanwen"], ["plain", "云途 · 4PX", "YunExpress · 4PX"]],
               on: [0.3, 1.2, 2.2] } },
    { dur: 3.624, cap: "中国卖家的DDP承运商|Etsy点名了4家", keys: ["4家"] },
    { dur: 3.307, cap: "顺丰、燕文、云途|还有4PX", keys: ["4PX"] },
    { dur: 5.262, cap: "第一，进美国和欧盟的包裹|必须有税则编码", keys: ["税则编码"],
      scene: { type: "figure", rule: 1, big: "10 位", sub: "HTS CODE · 发美国的税则编码",
               rows: [["warn", "进美国和欧盟都要编码"], ["bad", "Etsy 客服不帮你选"]],
               on: [0.2, 1.4] } },
    { dur: 5.429, cap: "发美国，要10位的HTS编码|而且Etsy客服不帮你选", keys: ["不帮你选"] },
    { dur: 6.402, cap: "第二，申报价值由Etsy自动填|按订单商品金额算，含折扣", keys: ["含折扣"],
      scene: { type: "rows", rule: 2, kicker: "02 · DECLARED VALUE", title: ["申报价值", "自动填"],
               rows: [["ok", "商品价格 × 数量", "Items' price & quantity"], ["plain", "含折扣", "Including discounts"], ["bad", "运费和税不算", "No shipping or tax"]],
               on: [0.15, 0.4, 0.8] } },
    { dur: 1.667, cap: "运费和税都不算进去", keys: ["不算进去"] },
    { dur: 5.504, cap: "第三，单件订单的标题|少于50个字符|才会直接当报关品名", keys: ["报关品名"],
      scene: { type: "figure", rule: 3, big: "< 50", sub: "CHARACTERS · 标题当报关品名",
               rows: [["plain", "单件订单 · 标题短于 50 字符"], ["warn", "报关信息 · 卖家全责"]],
               on: [0.25, 0.6] } },
    { dur: 4.773, cap: "原文写明，报关信息准不准|责任全在卖家", keys: ["责任全在卖家"] },
    { dur: 6.52, cap: "我们的看法：中国卖家|不缺DDP渠道|这4家都是老熟人", keys: ["老熟人"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["不缺渠道", "缺编码表"],
               left: { name: "HAVE · 不缺", big: "渠道", sub: "4 家都是老熟人",
                       items: [["ok", "顺丰 燕文 云途 4PX"]] },
               right: { name: "MISSING · 缺", big: "编码表", sub: "每个款 10 位",
                        items: [["warn", "货代随手填"]] },
               on: [0.25, 0.75] } },
    { dur: 2.121, cap: "缺的是一张对的编码表", keys: ["编码表"] },
    { dur: 6.348, cap: "我们判断，DDP的关税是你预付的|编码随手填|多付少付都算你的", keys: ["都算你的"],
      scene: { type: "figure", big: "你预付", sub: "OUR TAKE · 我们判断",
               rows: [["warn", "DDP · 关税卖家先付"], ["bad", "编码随手填 · 算你的"]],
               on: [0.2, 0.55] } },
    { dur: 7.848, cap: "我们的建议：每个款定一次10位编码|写进SKU表|别让货代随手填", keys: ["写进SKU表"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们的建议", title: ["编码", "跟着款走"],
               rows: [["ok", "每个款定一次 10 位编码", "One code per product"], ["plain", "写进 SKU 表", "Keep it in your SKU sheet"], ["bad", "别让货代随手填", "Don't let it be guessed"]],
               on: [0.15, 0.45, 0.7] } },
    { dur: 8.436, cap: "先做三件事：给在售的款定好编码|核对标题和申报价|美国单全走DDP", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["在售的款定好编码", "核对标题和申报价", "美国单全走 DDP"], at: [0.15, 0.45, 0.7] } },
    { dur: 6.094, cap: "报关单是你的，编码自己定|关注我，每天一条Etsy政策速递", keys: ["关注我"],
      scene: { type: "cta", video: "0ccf1fb64eed", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["编码", "自己定"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
