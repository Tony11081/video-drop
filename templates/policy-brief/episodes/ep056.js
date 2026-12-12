/* EP.056 · Etsy Payments Policy — holds, related accounts, card on file
   Source (read 2026-12-12): etsy.com/legal/etsy-payments (page shows "Last updated: July 31, 2026").
   - §6 "Each seller appoints Etsy as its agent for the purpose of receiving, holding, and settling payments to seller";
     buyer payment to Etsy "satisfies the buyer's obligations ... regardless of whether Etsy actually settles";
     seller "will have recourse only against Etsy and not the buyer".
   - §7B hold "for the shorter of: (a) 180 days after the estimated delivery date, or (b) completion of any investigation";
     may extend to "any accounts Etsy determines are related to your account";
     Etsy "is not obligated to refund any fees or reimburse any expenses due to holds or delayed deposits".
   - §5B card on file charged where Available Funds don't cover; "remain liable for any amounts owed to Etsy even after your withdrawal".
   - §5C chargebacks: "provide any requested information to us within five calendar days of the request".
   · OUR TAKE (our judgement): the balance is working capital parked on the platform, not savings;
     multi-shop sellers hurt most (related-account holds); plan cash flow for a half-year hold. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.056",
  source: "SOURCE · ETSY PAYMENTS POLICY §5–7 · ETSY.COM/LEGAL",
  tts: { id: "5e146d2b4b97", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "RULE", rail: ["01", "02", "03"],
  voice: [
    { dur: 2.118, cap: "Etsy余额|还不算你的钱", keys: ["不算你的钱"],
      scene: { type: "hook", video: "d47d6aa10792", from: 1, kicker: "PAYMENTS POLICY · 付款政策", scanTag: "§7 HOLDS",
               lines: ["Etsy 余额"], marked: "还不算你的钱" } },
    { dur: 3.607, cap: "Etsy付款政策写明|Etsy是你的收款代理", keys: ["收款代理"],
      scene: { type: "rows", kicker: "§6 · ETSY 是收款代理", title: ["Etsy 是你的", "收款代理"],
               rows: [["plain", "买家付给 Etsy", "就算付给了你"], ["warn", "Etsy 没结给你", "只能找 Etsy"], ["bad", "不能再找买家", "Recourse only against Etsy"]],
               on: [0.2, 1.1, 2.3] } },
    { dur: 3.23, cap: "买家把钱付给Etsy|就算付给了你", keys: ["付给了你"] },
    { dur: 4.246, cap: "Etsy没把钱结给你|你只能找Etsy，不能找买家", keys: ["不能找买家"] },
    { dur: 3.761, cap: "第一，Etsy可以扣住打款|最长180天", keys: ["180天"],
      scene: { type: "figure", rule: 1, big: "180 天", sub: "Hold · 扣住打款",
               rows: [["ok", "调查结束就放"], ["bad", "最晚 · 预计送达后 180 天"]],
               on: [0.3, 1.2] } },
    { dur: 3.955, cap: "调查结束就放|最晚是预计送达后180天", keys: ["预计送达后180天"] },
    { dur: 3.343, cap: "第二，冻结可以连到|Etsy认定的关联账户", keys: ["关联账户"],
      scene: { type: "split", rule: 2, h: 440, kicker: "02 · RELATED ACCOUNTS", title: ["一个冻结", "连到关联账户"],
               left: { name: "YOUR SHOP · 你的店", big: "冻结", sub: "Hold",
                       items: [["bad", "打款扣住"]] },
               right: { name: "RELATED · Etsy 认定", big: "连带", sub: "Related accounts",
                        items: [["bad", "也可一起冻结"]] },
               on: [0.1, 0.5] } },
    { dur: 3.512, cap: "第三，余额不够|Etsy直接扣你绑的卡", keys: ["绑的卡"],
      scene: { type: "rows", rule: 3, kicker: "03 · CARD ON FILE", title: ["余额不够", "扣你的卡"],
               rows: [["warn", "余额不够扣", "Available funds"], ["bad", "直接扣绑定的卡", "Card on file"], ["bad", "关店后欠款照样要还", "Remain liable"]],
               on: [0.1, 0.45, 1.1] } },
    { dur: 2.661, cap: "关店以后|欠的钱照样要还", keys: ["照样要还"] },
    { dur: 4.155, cap: "遇到拒付，Etsy要材料|你得5天之内交", keys: ["5天之内"],
      scene: { type: "figure", big: "5 天", sub: "Chargeback · 拒付材料",
               rows: [["warn", "5 个自然日内交材料"], ["bad", "冻结、延迟打款 · 费用不退"]],
               on: [0.2, 1.1] } },
    { dur: 5.031, cap: "而且冻结或者延迟打款|Etsy不退任何费用", keys: ["不退任何费用"] },
    { dur: 5.752, cap: "我们的看法：Etsy余额|是押在平台上的周转金，不是存款", keys: ["周转金"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["余额", "不是存款"],
               left: { name: "DEPOSIT · 存款", big: "存款", sub: "想取就取",
                       items: [["bad", "Etsy 余额不是"]] },
               right: { name: "WORKING CAPITAL · 我们判断", big: "周转金", sub: "押在平台上",
                        items: [["warn", "可扣、可压、可连带"]] },
               on: [0.2, 1.0] } },
    { dur: 8.056, cap: "我们判断，最吃亏的是|一人开好几家店的卖家|一家出事，几家一起压款", keys: ["几家一起压款"] },
    { dur: 4.486, cap: "我们的建议：现金流按压款半年来算|别靠余额进货", keys: ["压款半年"],
      scene: { type: "figure", big: "半年", sub: "OUR TAKE · 现金流按压款算",
               rows: [["bad", "别靠余额进货"], ["ok", "周转金按 180 天备"]],
               on: [0.15, 0.6] } },
    { dur: 8.66, cap: "先做三件事：查绑的卡能不能扣|拒付邮件5天内回|最弱的那家店先管好", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 今天", title: ["先做", "三件事"],
               items: ["查绑定的卡能不能扣", "拒付邮件 5 天内回", "最弱的那家店先管好"], at: [0.15, 0.45, 0.7] } },
    { dur: 4.256, cap: "余额不是存款|关注我，每天一条Etsy政策速递", keys: ["关注我"],
      scene: { type: "cta", video: "eadc86e5a923", from: 1, kicker: "OUR TAKE · Shopwright 观点", title: ["余额不是存款", "先备好周转金"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
