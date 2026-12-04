/* EP.048 · Listing image requirements loosened (update to EP.001)
   Sources (read 2026-12-04 via server browser recording):
   - Etsy Help Center 44297885802647 "How Do Etsy's Listing Image Requirements Apply to My Listings?" (no date shown).
     Unedited photo = actual item against a real background (light box / white backdrop ok), not edited or changed;
     "You can crop or resize the photo, add a watermark, or change its file format. You only need one unedited photo
     per listing, even if your listing has multiple variations." "Your first listing image does not need to be the
     unedited photo". Other photos: AI may adjust lighting/colour, crop, change backgrounds if item doesn't appear
     different; don't use AI to hide damage. Unedited photo: no lighting changes. Videos don't count. Customized /
     made-to-order: photos of real finished items made in the past, at least one unedited; "If you don't have an
     unedited photo, you'll need to photograph an example". POD stock mockup (authorized); digital without visual may use
     representative imagery incl. AI. Glaze/Nightshade ok. Reports "won't result in immediate enforcement action".
   - Community announcement 190573 "UPDATED NOV 6: Important updates to AI on Etsy" (James Ossman, VP Customer
     Operations) + pinned comment: cropping now allowed; watermark/format/resize allowed; "make sure you're not using
     AI-powered tools. Otherwise, our systems may flag your photo as AI-edited."; buyers say AI uncertainty "has become a
     top-three barrier to shopping more often on Etsy"; materially-different case → "you may be responsible for
     refunding them if your listing doesn't meet our updated image requirements"; "we plan to begin proactively
     enforcing these requirements in early 2027. We'll provide advance notice".
   - Policy page etsy.com/legal/policy/listing-image-requirements blocked (bot check); "Nov" month from post title.
   · OUR TAKE: (our judgement) what loosened is how you shoot, not whether you shoot; shops listing from AI images with
     no physical item hit the wall in early 2027. */
window.EP = {
  speed: 1.3, lead: 0.30, tail: 3.0,
  episode: "EP.048",
  source: "SOURCE · ETSY HELP CENTER · LISTING IMAGE REQUIREMENTS",
  tts: { id: "fa77651a5bc1", voice: "zh-CN-Bo:MAI-Voice-2.1", gap: 0.3 },
  follow: "关注 · 每天一条 Etsy 政策速递",
  unit: "POINT", rail: ["01", "02", "03", "04"],
  voice: [
    { dur: 3.662, cap: "实拍图规则松了|但真图一张不能少", keys: ["一张不能少"],
      scene: { type: "hook", video: "32ca5ff374de", from: 2, kicker: "LISTING PHOTOS · 商品图", scanTag: "UNEDITED",
               lines: ["实拍图规则松了"], marked: "真图一张不能少" } },
    { dur: 3.81, cap: "Etsy十一月更新了商品图规则|松了四处", keys: ["松了四处"],
      scene: { type: "index", label: "ETSY · NOV UPDATE · 11 月更新", n: 4, title: ["实拍图", "松了四处"], sub: "EP.001 的更新 · 原图要求还在",
               items: ["首图不用是原图", "原图能裁剪加水印", "一个商品一张就够", "定制款拍真成品"] } },
    { dur: 4.689, cap: "第一，首图不用是那张原图|照样可以放精修图", keys: ["首图不用是"],
      scene: { type: "split", rule: 1, h: 470, kicker: "01 · 首图", title: ["首图", "不用是原图"],
               left: { name: "FIRST · 首图", big: "精修图", sub: "最清楚、最接近实物",
                       items: [["ok", "可以修图"]] },
               right: { name: "ANY SLOT · 任意位置", big: "原图", sub: "Unedited photo",
                        items: [["ok", "放第几张都行"]] },
               on: [0.15, 0.5] } },
    { dur: 4.703, cap: "第二，原图允许裁剪、缩放|加水印、换格式", keys: ["裁剪"],
      scene: { type: "rows", rule: 2, kicker: "02 · 原图能动的", title: ["原图", "能动四样"],
               rows: [["ok", "裁剪 · 缩放", "Crop · Resize"], ["ok", "加水印 · 换格式", "Watermark · Format"], ["bad", "用 AI 工具做这几步", "可能被标成 AI 修过"]],
               on: [0.15, 0.5, 1.05] } },
    { dur: 4.734, cap: "但这几步不能用AI工具做|否则系统可能标成AI修过", keys: ["不能用AI工具"] },
    { dur: 5.695, cap: "第三，一个商品只要一张原图|有多个变体也够", keys: ["一张原图"],
      scene: { type: "figure", rule: 3, big: "1 张", sub: "每个商品 · 原图最少要求",
               rows: [["ok", "多个变体也只要这一张"], ["bad", "原图不能调光"], ["bad", "视频不能顶替"]],
               on: [0.35, 1.05, 1.5] } },
    { dur: 3.064, cap: "原图还是不能调光|视频也不能顶替", keys: ["不能调光"] },
    { dur: 5.512, cap: "第四，定制款要拍以前做好的真实成品|没有就先做一件拍", keys: ["先做一件拍"],
      scene: { type: "rows", rule: 4, kicker: "04 · 定制款", title: ["定制款", "拍真成品"],
               rows: [["ok", "拍以前做好的成品", "Real finished items"], ["warn", "没有原图", "先做一件拍"], ["plain", "按需印刷 · 授权样机图可用", "Print-on-demand"]],
               on: [0.15, 0.5, 0.8] } },
    { dur: 8.222, cap: "买家收到的和商品页差太多开纠纷|图又不达标，退款可能由你来出", keys: ["退款可能由你来出"],
      scene: { type: "date", kicker: "ENFORCEMENT · 怎么管", big: ["2027", "年初"], size: 170,
               tiles: [["现在 · NOW", "纠纷退款你出", "warn", 50], ["2027 年初 · EARLY", "主动检查", "plain", 50]],
               lines: ["Proactively enforcing"], must: "开查前会提前通知" } },
    { dur: 5.588, cap: "Etsy计划2027年初开始主动检查|会提前通知", keys: ["2027年初"] },
    { dur: 5.505, cap: "我们的看法：放宽的是怎么拍|不是拍不拍", keys: ["不是拍不拍"],
      scene: { type: "split", h: 440, kicker: "OUR TAKE · Shopwright 观点", title: ["松的是怎么拍", "不是拍不拍"],
               left: { name: "LOOSENED · 放宽", big: "怎么拍", sub: "首图随意 · 原图能裁",
                       items: [["ok", "修图空间变大"]] },
               right: { name: "UNCHANGED · 没变", big: "必须拍", sub: "每个商品一张真图",
                        items: [["bad", "没实物就过不去"]] },
               on: [0.2, 0.5] } },
    { dur: 6.339, cap: "Etsy说，分不清哪些是AI图|已是买家少买的前三大障碍", keys: ["前三大障碍"],
      scene: { type: "rows", kicker: "OUR TAKE · 我们判断", title: ["真图", "买回信任"],
               rows: [["warn", "分不清是不是 AI 图", "买家少买的前三大障碍"], ["bad", "只靠 AI 图上架", "手里没实物"], ["warn", "2027 年初", "我们判断就到头了"]],
               on: [0.15, 1.1, 1.8] } },
    { dur: 5.824, cap: "我们判断，只靠AI图上架、手里没实物的店|明年初就到头了", keys: ["到头了"] },
    { dur: 8.496, cap: "先做三件事：每个商品补一张原图|定制款先做样品拍|原图只用普通工具裁剪", keys: ["三件事"],
      scene: { type: "checklist", kicker: "TODO · 开查前", title: ["先做", "三件事"],
               items: ["每个商品补一张原图", "定制款先做样品拍", "原图只用普通工具裁"], at: [0.2, 0.45, 0.7] } },
    { dur: 6.798, cap: "首图随你修，真图必须有|关注我，每天一条Etsy政策速递", keys: ["真图必须有"],
      scene: { type: "cta", video: "f0faccd5eb13", from: 0, kicker: "OUR TAKE · Shopwright 观点", title: ["首图随你修", "真图必须有"],
               word: "Shopwright", url: "openaigrowth.com", note: "Etsy 政策速递" } },
  ],
};
