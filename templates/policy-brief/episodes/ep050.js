/* EP.050 · Prohibited Items Policy (Last updated Oct 6, 2026)
   Source (read 2026-12-06): etsy.com/legal/prohibited, "Last updated on Oct 6, 2026" (top note: Section 2 updated Aug 11, 2026). 8 sections.
   - §1 prohibits "any other item that claims to treat, prevent, mitigate, cure, or diagnose a disease or medical condition".
   - §3 hazardous materials incl. loose lithium-ion batteries, electric mobility devices and their batteries; certain
     high-powered magnets; recalled items ("recalled by governments or manufacturers"); items posing a health/safety
     hazard even without a recall (choking, electrocution, strangulation).
   - §5 concealed cameras / tracking devices prohibited; children's products, food, plants and seeds listed as regulated.
   - §6 cross-border: seller responsible for laws of the destination country and local laws.
   - "Violating this policy may result in the member's selling privileges being suspended and/or terminated";
     some violations "immediate account suspension or termination".
   · OUR TAKE (our judgement): China-based sellers rarely list banned goods on purpose; the trap is a health claim in the
     description and a battery / magnet inside the product. Advice: check description and components before category. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.050",
  source: "SOURCE · ETSY HOUSE RULES · PROHIBITED ITEMS POLICY",
  tts: { id: "8b87f0e926f9", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 4.621, cap: "一句「能治病」|就能让商品变成禁售品", keys: ["禁售品"],
      scene: { type: "hook", video: "a21489f9a94b", from: 1, kicker: "PROHIBITED ITEMS · 禁售商品", scanTag: "MEDICAL CLAIM",
               lines: ["一句「能治病」"], marked: "就成禁售品" } },
    { dur: 4.579, cap: "Etsy禁售商品政策10月6日刚更新|一共8大类", keys: ["8大类"],
      scene: { type: "index", label: "ETSY · OCT 6 2026 · 10 月 6 日更新", n: 8, title: ["禁售商品", "八大类"], sub: "Prohibited Items Policy",
               items: ["疗效声明", "锂电池 · 强力磁铁", "安全隐患 · 召回商品", "暗藏摄像头 · 定位器"] } },
    { dur: 6.623, cap: "第一，声称能治疗、预防|缓解或诊断疾病的商品，一律禁售", keys: ["一律禁售"],
      scene: { type: "rows", rule: 1, kicker: "01 · 疗效声明", title: ["写了疗效", "就算禁售"],
               rows: [["bad", "治疗 · 预防", "Treat · Prevent"], ["bad", "缓解 · 诊断", "Mitigate · Diagnose"], ["warn", "不是药品也算", "Any other item that claims"]],
               on: [0.3, 0.6, 1.1] } },
    { dur: 2.232, cap: "不是药品也算，写了疗效就算", keys: ["写了疗效"] },
    { dur: 5.578, cap: "第二，散装锂电池、电动代步设备|和电池，都算危险品", keys: ["危险品"],
      scene: { type: "rows", rule: 2, kicker: "02 · 危险品", title: ["电池", "和磁铁"],
               rows: [["bad", "散装锂电池", "Loose lithium-ion batteries"], ["bad", "电动代步设备和电池", "Electric mobility devices"], ["bad", "部分强力磁铁", "High-powered magnets"]],
               on: [0.2, 0.55, 1.05] } },
    { dur: 3.529, cap: "部分强力磁铁，也在禁售名单里", keys: ["强力磁铁"] },
    { dur: 4.242, cap: "第三，有窒息、触电、勒颈风险的商品|没召回也禁", keys: ["没召回也禁"],
      scene: { type: "split", rule: 3, h: 440, kicker: "03 · 安全隐患", title: ["没召回", "也禁"],
               left: { name: "HAZARD · 有安全隐患", big: "有风险", sub: "Choking · Electrocution",
                       items: [["bad", "窒息 · 触电 · 勒颈"]] },
               right: { name: "RECALLED · 已召回", big: "已召回", sub: "Governments or manufacturers",
                        items: [["bad", "更不能卖"]] },
               on: [0.15, 1.0] } },
    { dur: 2.673, cap: "被政府或厂家召回的，更不能卖", keys: ["召回"] },
    { dur: 4.141, cap: "第四，暗藏的摄像头和定位器|也不能卖", keys: ["定位器"],
      scene: { type: "rows", rule: 4, kicker: "04 · 也写进了政策", title: ["这些也", "要当心"],
               rows: [["bad", "暗藏摄像头 · 定位器", "Concealed cameras · Trackers"], ["warn", "儿童用品 · 受监管", "Children's products"], ["warn", "食品 · 植物种子", "Regulated items"]],
               on: [0.15, 1.1, 1.5] } },
    { dur: 5.898, cap: "儿童用品、食品和植物种子|都受监管", keys: ["受监管"] },
    { dur: 4.438, cap: "跨境卖货，目的地国家的法律|也要你自己守", keys: ["目的地国家"],
      scene: { type: "rows", kicker: "RISK · 违反会怎样", title: ["卖家", "自己负责"],
               rows: [["warn", "目的地国家的法律", "Country of destination"], ["bad", "暂停销售", "Selling privileges suspended"], ["bad", "直接封号", "Immediate termination"]],
               on: [0.2, 1.15, 1.6] } },
    { dur: 3.418, cap: "违反政策，可能被暂停销售|甚至直接封号", keys: ["直接封号"] },
    { dur: 4.532, cap: "我们的看法：中国卖家|很少故意卖违禁品", keys: ["很少故意"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["雷不在品类", "在描述和零件"],
               left: { name: "NOT THE TRAP · 很少踩", big: "违禁品", sub: "很少故意卖",
                       items: [["plain", "我们的看法"]] },
               right: { name: "THE TRAP · 真正的雷", big: "一句话", sub: "一颗电池 · 一块磁铁",
                        items: [["bad", "描述里的疗效"]] },
               on: [0.2, 1.1] } },
    { dur: 7.099, cap: "雷在描述里的一句疗效|和商品里的一颗电池、一块磁铁", keys: ["一句疗效"] },
    { dur: 4.437, cap: "我们的建议：先查描述和零件|再查品类", keys: ["描述和零件"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们的建议", title: ["先查", "描述和零件"],
               rows: [["ok", "先查描述", "疗效词"], ["ok", "再查零件", "电池 · 磁铁"], ["plain", "最后查品类", "我们的建议"]],
               on: [0.2, 0.45, 0.7] } },
    { dur: 6.978, cap: "先做三件事：搜疗效词|查电池磁铁|儿童用品查小零件", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["搜一遍描述里的疗效词", "查带电池和磁铁的款", "儿童用品查小零件"], at: [0.2, 0.45, 0.7] } },
    { dur: 7.369, cap: "禁售不只看卖什么，还看怎么写|关注我，每天一条Etsy政策速递", keys: ["怎么写"],
      scene: { type: "cta", video: "9d52544010eb", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["不只看卖什么", "还看怎么写"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
