/* EP.054 · Animal Products Policy — natural fur ban
   Source (read 2026-12-10): etsy.com/legal/policy/animal-products-policy-effective/1476192396849
   (canonical /legal/policy/animal-products-policy/239374829600), "This policy was updated on August 11, 2026",
   footer "Last updated on Aug 11, 2026".
   - "Etsy prohibits products made from or containing natural animal fur, regardless of age or origin."
   - "raw pelts, finished garments, accessories, and personal care items made with real fur"
     "from animals such as mink, fox, rabbit, badger, coyote, and raccoon dog."
   - "This does not include taxidermy, byproduct materials, such as leather, sheepskin, shearling, cowhide, wool, or mohair,"
     "or fur products from sellers registered with the Indian Arts and Crafts Board."
   - Threatened/endangered (US ESA, CITES Appendix I) prohibited; examples include Sharks, Seahorses, Crocodilians, Corals (Elkhorn, Staghorn)...
   - "We may remove animal products at our discretion based on an item's presentation" ...
     "It is each seller's responsibility to know and follow all applicable laws." No penalty beyond removal stated.
   · Faux fur is not mentioned in the policy; switching to faux fur and labelling it is OUR suggestion.
   · OUR TAKE (our judgement): the sellers most likely to trip are Chinese sellers with cheap rabbit-fur pom-pom accessories;
     removal is judged on presentation, so "real fur" in a title flags you yourself. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.054",
  source: "SOURCE · ETSY ANIMAL PRODUCTS POLICY · AUG 11, 2026",
  tts: { id: "3fe3dd11b5a8", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03"],
  voice: [
    { dur: 3.941, cap: "兔毛球挂件|在Etsy已经不能卖了", keys: ["不能卖了"],
      scene: { type: "hook", video: "eb0de20b9f09", from: 1, kicker: "ANIMAL PRODUCTS · 动物制品政策", scanTag: "REAL FUR",
               lines: ["兔毛球挂件"], marked: "已经不能卖了" } },
    { dur: 4.399, cap: "8月11日起，Etsy禁售|含天然动物毛皮的商品", keys: ["天然动物毛皮"],
      scene: { type: "date", kicker: "ANIMAL PRODUCTS POLICY · 已生效", big: ["08.11", "2026"], size: 190,
               tiles: [["禁售 · PROHIBITED", "天然毛皮", "warn", 54], ["新旧 · 产地", "一律算", "bad", 54]],
               lines: ["Etsy 动物制品政策更新"], must: "含真毛的商品都不能卖" } },
    { dur: 3.22, cap: "不管多老，不管产地|一律算", keys: ["一律算"] },
    { dur: 6.485, cap: "原文点名了貂、狐狸和兔子|还有獾、郊狼和貉子", keys: ["点名"],
      scene: { type: "chips", kicker: "NAMED IN POLICY · 原文点名", title: ["原文点名", "6 种"],
               chips: ["貂 · mink", "狐狸 · fox", ["bad", "兔子 · rabbit"], "獾 · badger", "郊狼 · coyote", "貉子 · raccoon dog"] } },
    { dur: 6.633, cap: "第一，禁的范围很宽：生皮、衣服、配饰|护理用品，只要用了真毛都算", keys: ["范围很宽"],
      scene: { type: "rows", rule: 1, kicker: "01 · 禁售范围", title: ["禁的", "范围很宽"],
               rows: [["bad", "生皮", "Raw pelts"], ["bad", "成衣 · 配饰", "Garments · accessories"], ["bad", "护理用品", "Personal care items"]],
               at: [0.1, 0.35, 0.6] } },
    { dur: 5.434, cap: "第二，皮革、羊皮、羊毛这些副产品|是例外，照常能卖", keys: ["是例外"],
      scene: { type: "split", rule: 2, h: 440, kicker: "02 · 例外", title: ["能卖", "不能卖"],
               left: { name: "ALLOWED · 例外", big: "照卖", sub: "Byproduct materials",
                       items: [["ok", "皮革 · 羊皮 · 牛皮"], ["ok", "羊剪绒 · 羊毛"], ["ok", "马海毛 · 标本"]] },
               right: { name: "PROHIBITED · 禁售", big: "真毛", sub: "Natural fur",
                        items: [["bad", "貂 · 狐 · 兔毛"], ["bad", "獾 · 郊狼 · 貉"]] },
               on: [0.1, 0.5] } },
    { dur: 6.181, cap: "第三，濒危动物另有一条|鲨鱼、海马、鳄鱼都在名单上", keys: ["濒危动物"],
      scene: { type: "rows", rule: 3, kicker: "03 · 濒危动物", title: ["濒危动物", "另有一条"],
               rows: [["bad", "鲨鱼", "Sharks"], ["bad", "海马", "Seahorses"], ["bad", "鳄鱼类", "Crocodilians"]],
               at: [0.15, 0.4, 0.62] } },
    { dur: 4.697, cap: "Etsy还写了，可以按商品的呈现方式|直接下架", keys: ["呈现方式"],
      scene: { type: "figure", rule: 3, big: "下架", sub: "Based on an item's presentation",
               rows: [["warn", "按商品呈现方式判断"], ["plain", "原文没写罚则 · 守法是卖家责任"]],
               on: [0.15, 1.3] } },
    { dur: 4.819, cap: "原文没写罚则，只写下架|守法是卖家自己的责任", keys: ["没写罚则"] },
    { dur: 5.431, cap: "我们的看法：这条最容易踩雷的|是中国卖家", keys: ["中国卖家"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["最容易踩雷", "中国卖家"],
               left: { name: "RISK · 我们判断", big: "兔毛", sub: "毛球 · 包挂",
                       items: [["bad", "便宜小配件"]] },
               right: { name: "FLAG · 呈现", big: "真毛", sub: "Real fur 写进标题",
                        items: [["bad", "等于自己举报"]] },
               on: [0.2, 1.4] } },
    { dur: 4.507, cap: "我们判断，最危险的是|兔毛毛球、包挂这类小配件", keys: ["小配件"] },
    { dur: 3.788, cap: "下架看呈现|标题写了真毛，等于自己举报", keys: ["自己举报"] },
    { dur: 9.525, cap: "我们的建议：皮革羊毛照做|毛球换成人造毛，并写清楚", keys: ["人造毛"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们的建议", title: ["换人造毛", "写清楚"],
               rows: [["ok", "皮革 · 羊毛照做", "政策例外"], ["warn", "毛球换人造毛", "我们的建议"], ["ok", "材质写清楚", "Faux fur"]],
               at: [0.1, 0.4, 0.68] } },
    { dur: 8.51, cap: "先做三件事：店里搜真毛关键词|问供应商要材质，人造毛写进描述", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["店里搜 fur · rabbit", "问供应商要材质", "人造毛写进描述"], at: [0.2, 0.45, 0.7] } },
    { dur: 2.412, cap: "兔毛再便宜，也别拿店去赌", keys: ["别拿店去赌"],
      scene: { type: "cta", video: "9d52544010eb", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["兔毛再便宜", "别拿店去赌"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
    { dur: 2.742, cap: "关注我，每天一条Etsy政策速递", keys: ["关注我"] },
  ],
};
