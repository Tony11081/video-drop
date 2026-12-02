/* EP.046 · Why Etsy rejects IP infringement notices (reporting copycats)
   Source (read 2026-12-02):
   - Etsy Help Center 360062303094 "Why Was My Notice of Infringement Rejected?"
     (en-us titled URL; page shows no updated date). Notices go through the online reporting form and are
     reviewed by the Legal Response and Enforcement team. Six cases listed:
     1) missing required info — full name, complete physical address, telephone or email; insufficient detail of
        the claimed work; reporting shop names instead of listing URLs (etsy.com/listing/####);
     2) misidentified IP right / basis — separate paths for copyright, trademark, patent;
     3) trademark not valid/active/registered — pending applications may not be processed, resubmit once approved;
     4) Supplemental Register marks need extra info showing the term is distinctive / a source indicator;
     5) listings don't use the mark as a source indicator — Etsy may ask for evidence use isn't merely ornamental;
     6) patent jurisdiction inapplicable to the seller's location or delivery areas.
     Rejected: "you may provide additional documentation by replying to the rejection email".
   - "How to Report Intellectual Property Infringement" (360000344448) and etsy.com/legal/ip/report could not be
     read (PROVENANCE_REQUIRED); timelines, false-report penalties, counter notices not covered.
   · OUR TAKE: (our judgement) reporting is paperwork, not a fight; to protect a bestseller, register the brand
     trademark before you're copied and keep dated design files per design. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.046",
  source: "SOURCE · ETSY HELP CENTER · WHY WAS MY NOTICE OF INFRINGEMENT REJECTED",
  tts: { id: "236cc598c342", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "CASE", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 3.636, cap: "被抄了去举报|Etsy可能根本不受理", keys: ["不受理"],
      scene: { type: "hook", video: "3a879b7b6e87", from: 2, kicker: "IP REPORT · 侵权举报", scanTag: "REJECTED",
               lines: ["被抄了去举报"], marked: "可能不受理" } },
    { dur: 4.162, cap: "Etsy帮助中心列了|6种举报会被驳回的情况", keys: ["6种"],
      scene: { type: "index", label: "ETSY HELP · 官方列明", n: 6, title: ["举报被驳回", "六种情况"], sub: "法务团队按表单逐项审",
               items: ["信息不全 · 类型选错", "商标没注册 · 补充注册簿", "只当装饰 · 专利不在地域"] } },
    { dur: 5.945, cap: "第一，全名、完整地址|电话或邮箱，少一样都会驳回", keys: ["少一样"],
      scene: { type: "rows", rule: 1, kicker: "01 · 信息不全", title: ["信息", "少一样就驳回"],
               rows: [["ok", "全名", "Full name"], ["ok", "完整地址", "Physical address"], ["ok", "电话或邮箱", "Phone or email"]],
               on: [0.15, 0.35, 0.55] } },
    { dur: 3.666, cap: "只报店名不行|要逐条贴被抄的商品链接", keys: ["商品链接"],
      scene: { type: "split", rule: 1, h: 470, kicker: "01 · 报什么", title: ["报链接", "不报店名"],
               left: { name: "SHOP NAME · 店名", big: "不行", sub: "只报店名会被驳回",
                       items: [["bad", "一整家店"]] },
               right: { name: "LISTING URL · 商品链接", big: "逐条贴", sub: "etsy.com/listing/…",
                        items: [["ok", "每个被抄的商品"]] },
               on: [0.2, 0.55] } },
    { dur: 4.506, cap: "第二是类型选错|版权商标专利要分开举报", keys: ["分开举报"],
      scene: { type: "rows", rule: 2, kicker: "02 · 权利类型", title: ["三种权利", "分开举报"],
               rows: [["plain", "版权", "Copyright"], ["plain", "商标", "Trademark"], ["plain", "专利", "Patent"], ["bad", "选错类型", "驳回"]],
               on: [0.12, 0.22, 0.32, 0.6] } },
    { dur: 5.706, cap: "第三，商标必须已经注册|而且还有效", keys: ["已经注册"],
      scene: { type: "split", rule: 3, h: 470, kicker: "03 · 商标状态", title: ["商标", "要注册下来"],
               left: { name: "REGISTERED · 已注册", big: "受理", sub: "注册有效",
                       items: [["ok", "有效、在用"]] },
               right: { name: "PENDING · 申请中", big: "不一定", sub: "可能不处理 · 批下来再交",
                        items: [["warn", "失效的也不行"]] },
               on: [0.3, 1.05] } },
    { dur: 4.585, cap: "还在申请中的商标|Etsy可能不处理，批下来再交", keys: ["申请中"] },
    { dur: 5.377, cap: "第四，补充注册簿上的商标|要额外证明它是品牌", keys: ["补充注册簿"],
      scene: { type: "rows", rule: 3, kicker: "04–05 · 要补证明", title: ["证明", "它是品牌"],
               rows: [["warn", "补充注册簿", "Supplemental Register"], ["warn", "对方只当装饰用", "Ornamental · 可能要补证据"]],
               on: [0.15, 1.1] } },
    { dur: 4.424, cap: "第五，对方只是把图案当装饰用|Etsy可能要你补证据", keys: ["补证据"] },
    { dur: 6.181, cap: "第六是专利有地域|对方所在地和配送地区对不上|也会驳回", keys: ["专利有地域"],
      scene: { type: "rows", rule: 4, kicker: "06 · 专利", title: ["专利", "看地域"],
               rows: [["plain", "专利按地域生效", "Patent jurisdiction"], ["bad", "对方所在地", "对不上 · 驳回"], ["bad", "配送地区", "对不上 · 驳回"]],
               on: [0.1, 0.35, 0.55] } },
    { dur: 4.576, cap: "被驳回了|可以直接回复驳回邮件补材料", keys: ["回复驳回邮件"],
      scene: { type: "path", rule: 4, title: ["被驳回", "还能补"], crumbs: ["驳回邮件", "直接回复", "补材料"],
               foot: [["plain", "法务团队复核", "Legal Response team"]], footAt: [0.65] } },
    { dur: 4.106, cap: "我们的看法是|举报不是吵架，是交材料", keys: ["交材料"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["举报", "是交材料"],
               left: { name: "ARGUE · 吵架", big: "没用", sub: "不进审核",
                       items: [["bad", "情绪不算证据"]] },
               right: { name: "PAPERWORK · 材料", big: "受理", sub: "逐项填齐",
                        items: [["ok", "链接、身份、权利"]] },
               on: [0.2, 0.5] } },
    { dur: 6.671, cap: "我们判断，想靠举报护住爆款|商标要在被抄之前就注册下来", keys: ["被抄之前"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["商标", "抄之前注册"],
               rows: [["ok", "被抄之前注册", "到时直接举报"], ["bad", "被抄了才申请", "申请中可能不处理"], ["ok", "设计留原稿和日期", "当天就能交"]],
               on: [0.15, 0.5, 1.1] } },
    { dur: 4.76, cap: "每个设计留好原稿和日期|被抄当天就能交", keys: ["原稿和日期"] },
    { dur: 9.008, cap: "先做三件事：品牌词去注册商标|设计稿按款存档|举报时一条条贴商品链接", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 现在", title: ["先做", "三件事"],
               items: ["品牌词注册商标", "设计稿按款存档", "逐条贴商品链接"], at: [0.2, 0.45, 0.7] } },
    { dur: 6.148, cap: "防抄靠准备不靠吵架|关注我，每天一条Etsy政策速递", keys: ["靠准备"],
      scene: { type: "cta", video: "191a9232cad1", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["防抄", "靠准备"],
               word: "Shopwright", url: "openaigrowth.com", note: "不构成法律意见" } },
  ],
};
