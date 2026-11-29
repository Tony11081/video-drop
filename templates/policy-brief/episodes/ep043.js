/* EP.043 · New-shop identity verification: three names, one real person
   Sources (read 2026-11-29, help pages show no updated date):
   - Help Center "How to Verify Your Identity on Etsy" (22481159004567, en-us titled URL):
     "Etsy partners with Persona, a third-party provider, to verify new sellers' identities."; Persona compares ID photo
     to selfie; ID must be easy to read, show name + date of birth, not expired, name matches the bank account shared;
     ID types vary by country (driver's license, state ID, passport, permanent resident card);
     "the name on your ID and your taxpayer address must match"; selfie: remove glasses / hats, face not blurry,
     stand still or move face slowly left and right; failing multiple times "may result in you being unable to onboard".
   - Help Center "Identity Verification with Persona on Etsy" (22504854625815): ID + selfie kept "no longer than 6 years
     after your shop is closed"; biometric data no longer than one year; EEA/UK may choose manual review (slower).
   - Community announcement "Updated 6/24: Strengthening New-Shop Onboarding": applies only to newly created shops,
     existing sellers opening a new shop may be subject too (also mentions a nonrefundable set-up fee, amount not given → not in video).
   · OUR TAKE: Etsy wants three names (ID, bank, tax) to point to one real person — borrowing an identity / having
     someone open the shop for you is the riskiest path; open in the owner's own name, give the agency shared access.
   tts 116b93237bfb (Bo, round 2 of 3; round 1 had a 2.7 字/秒 line + 89 s; round 3 slower, two lines < 3.2 字/秒) */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.043",
  source: "SOURCE · ETSY HELP CENTER · IDENTITY VERIFICATION · PERSONA",
  tts: { id: "116b93237bfb", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "POINT", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 3.652, cap: "借别人身份开Etsy店|这条路走不通了", keys: ["走不通了"],
      scene: { type: "hook", video: "f472e5b186a3", from: 0, kicker: "IDENTITY · 新店身份验证", scanTag: "VERIFY",
               lines: ["借身份开店"], marked: "走不通了" } },
    { dur: 4.29, cap: "Etsy联合第三方公司Persona|验证新卖家的身份", keys: ["验证新卖家的身份"],
      scene: { type: "rows", rule: 1, kicker: "WHO · 谁来验", title: ["新店", "先验身份"],
               rows: [["plain", "谁来验", "Etsy 联合第三方 Persona"], ["warn", "验谁", "新开的店"], ["warn", "老卖家", "再开新店也一样"]],
               on: [0.15, 0.6, 1.4] } },
    { dur: 4.729, cap: "这只针对新开的店|老卖家再开新店也一样要验", keys: ["老卖家再开新店"] },
    { dur: 3.24, cap: "你要上传一张证件照片|再拍一张自拍", keys: ["证件照片"],
      scene: { type: "split", rule: 2, h: 470, kicker: "WHAT · 要交什么", title: ["证件", "加自拍"],
               left: { name: "ID · 证件", items: [["ok", "驾照 / 护照"], ["plain", "种类看国家"]] },
               right: { name: "SELFIE · 自拍", items: [["ok", "Persona 对比"], ["warn", "是不是同一人"]] },
               on: [0.2, 1.1] } },
    { dur: 3.461, cap: "Persona会对比两张照片|看是不是同一个人", keys: ["同一个人"] },
    { dur: 3.695, cap: "证件不能过期|名字和出生日期要清楚", keys: ["不能过期"],
      scene: { type: "rows", rule: 3, kicker: "ID RULES · 证件要求", title: ["名字", "要对上"],
               rows: [["ok", "证件", "没过期 · 名字和生日清楚"], ["warn", "收款银行账户", "名字和证件一致"], ["warn", "纳税信息", "名字和证件一致"]],
               on: [0.1, 1.15, 2.1] } },
    { dur: 5.221, cap: "最关键的是，证件上的名字|要和收款银行账户对得上", keys: ["收款银行账户"] },
    { dur: 3.899, cap: "纳税信息里的名字|也要和证件一致", keys: ["纳税信息"] },
    { dur: 4.11, cap: "自拍要摘掉眼镜帽子|脸别拍糊", keys: ["脸别拍糊"],
      scene: { type: "chips", rule: 3, kicker: "SELFIE · 自拍要求", title: ["自拍", "别拍糊"],
               chips: ["摘掉眼镜", "摘掉帽子", "脸别拍糊", "可慢慢左右转脸"], on: [0.15, 0.3, 0.5, 0.7] } },
    { dur: 4.778, cap: "验证失败太多次|可能暂时没法在Etsy开店", keys: ["没法在Etsy开店"],
      scene: { type: "rows", rule: 4, kicker: "FAIL · 验证没过", title: ["失败太多次", "开不了店"],
               rows: [["warn", "没对上", "可能要换张自拍重交"], ["bad", "多次失败", "可能暂时没法开店"]],
               on: [0.15, 0.55] } },
    { dur: 3.454, cap: "证件和自拍，店铺关掉后|最多还会保存6年", keys: ["6年"],
      scene: { type: "figure", rule: 4, big: "6 年", sub: "关店后 · 证件和自拍最多保存",
               rows: [["plain", "生物识别数据 · 最多 1 年"]], on: [0.6] } },
    { dur: 4.39, cap: "我们的看法：Etsy要的是三个名字|对上同一个真人", keys: ["同一个真人"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["三个名字", "一个真人"],
               left: { name: "对上 · MATCH", big: "3 个", sub: "名字 · 证件 / 银行 / 税务",
                       items: [["ok", "同一个真人"]] },
               right: { name: "对不上 · MISMATCH", big: "卡住", sub: "我们判断：一个不对都不行",
                        items: [["bad", "开店卡在验证"]] },
               on: [0.3, 1.2] } },
    { dur: 4.312, cap: "证件、银行、税务|有一个对不上都不行", keys: ["对不上都不行"] },
    { dur: 5.201, cap: "所以借身份、找人代开店|我们判断是风险最大的做法", keys: ["风险最大"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["借身份", "风险最大"],
               rows: [["bad", "借身份 · 代开店", "名字对不上 · 风险最大"], ["ok", "老板本人开店", "三个名字同一个人"], ["ok", "代运营", "用共享权限帮忙"]],
               on: [0.15, 1.15, 1.6] } },
    { dur: 8.184, cap: "我们的建议是：店用老板本人开|代运营用共享权限进来帮忙", keys: ["共享权限"] },
    { dur: 8.182, cap: "开新店前先做三件事：证件别过期|银行账户要同名，自拍找光线好的地方", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 开店前", title: ["开店前", "先做三件事"],
               items: ["证件别过期", "银行账户同名", "自拍光线要好"], at: [0.25, 0.45, 0.65] } },
    { dur: 5.959, cap: "店要开在自己名下|关注我，每天一条Etsy政策速递", keys: ["自己名下"],
      scene: { type: "cta", video: "66547b9075c6", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["店开在", "自己名下"],
               word: "Shopwright", url: "openaigrowth.com", note: "以 Etsy 帮助中心为准" } },
  ],
};
