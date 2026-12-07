/* NO.048 · A · 名牌贴到袜子上，位置我们怎么定（2026-12-07），tts e4c966910615（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店把名牌贴到圣诞袜袜口时，位置怎么定——
   先找这一款的实拍主图、照主图上的位置 → 上胶前先摆上去和主图比高低、左右、正不正 → 对上再上胶
   → 贴好拍一张正面照交差、验收和主图放一起对 → 新款位置还没定先不贴、交老板定。
   依据运营台定制说明（P0001 木字母贴丝绒袜口、P0003 名牌贴翻折袜口、P0004 名牌胶贴袜口）和工序交差照片审核；
   P0001 组装（胶水和位置）Tony 还没定，片中不讲用什么胶、具体贴几厘米。
   无官方数字，不报材料价和返工数据；没碰 Etsy-Tony KP.005 产品图、EP.048 实拍图规则、EP.026 定制选项。
   配音：第一轮 verify 标 11「贴名牌」听成「天明牌」、13「先比」听成「先笔」，都是读音差异，没重来。
   素材（Pexels 免费商用，每章先切段再合成）：首页 6305999 壁炉圣诞袜｜CH.01 8034255 手上胶｜CH.02 37415429 平板翻图｜
   CH.03 8706291 桌上摆卡片｜CH.04 7793363 手机拍产品｜CH.05 6550131 写笔记｜CH.06 7597168 写待办｜CH.07 5765495 圣诞袜。
   BGM：mixkit_dreaming_big.mp3（0.1）。成片 output a04cd234ca91（48.3 秒）。
   封面：Codex IMG-20261207-001 做完配音和素材时还是待处理，没用封面 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "040", date: "12.07",
  // cover: "assets/ep040-cover.png",
  topic: "名牌贴到袜子上，位置我们怎么定",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "e4c966910615", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 3.102, cap: "名牌贴到袜子上|位置我们照实拍主图定", keys: ["实拍主图"] },
    { dur: 2.423, cap: "胶一上|贴歪了就很难再挪", keys: ["贴歪"] },
    { dur: 2.285, cap: "第一步|先找这一款的实拍主图", keys: ["实拍主图"] },
    { dur: 2.598, cap: "名牌贴在袜口哪里|就照主图上的位置", keys: ["主图"] },
    { dur: 2.391, cap: "不凭感觉|也不按自己觉得好看的来", keys: ["不凭感觉"] },
    { dur: 3.028, cap: "第二步，上胶之前|先把名牌摆上去比一比", keys: ["比一比"] },
    { dur: 2.841, cap: "和主图对一下|高低、左右、正不正", keys: ["正不正"] },
    { dur: 1.248, cap: "对上了，再上胶", keys: ["再上胶"] },
    { dur: 2.712, cap: "第三步|贴好拍一张正面照交差", keys: ["正面照"] },
    { dur: 2.777, cap: "验收拿这张照片|和主图放在一起对", keys: ["主图"] },
    { dur: 2.418, cap: "新款位置还没定|先不贴，交老板定", keys: ["先不贴"] },
    { dur: 1.757, cap: "贴名牌|先做三件事", keys: ["三件事"] },
    { dur: 2.234, cap: "第一|照实拍主图找位置", keys: ["找位置"] },
    { dur: 1.985, cap: "第二|先比，再上胶", keys: ["先比"] },
    { dur: 2.743, cap: "第三|正面拍照，对着主图验收", keys: ["验收"] },
    { dur: 3.133, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.879, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "名牌贴袜子|**位置**怎么定？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "照实拍主图", tone: "coral", sub: "不凭感觉 · 先比再贴" },

    { at: 1, clear: true, chapter: "贴歪难挪", kind: "text", text: "胶一上，**贴歪了**就很难再挪", typing: 0.2 },

    { at: 2, clear: true, chapter: "找主图", kind: "text", text: "第一步，先找这一款的**实拍主图**", typing: 0.2 },
    { at: 3, kind: "big", kicker: "Answer", label: "名牌贴在袜口哪里", text: "照主图位置", tone: "coral", sub: "不按自己觉得好看的来" },

    { at: 5, clear: true, chapter: "先比一比", kind: "text", text: "上胶之前，先**摆上去比一比**", typing: 0.2 },
    { at: 6, kind: "big", kicker: "Example", label: "和主图对一下：高低、左右", text: "正不正", tone: "coral", sub: "对上了，再上胶" },

    { at: 8, clear: true, chapter: "拍照交差", kind: "text", text: "第三步，贴好拍一张**正面照**交差", typing: 0.2 },
    { at: 9, kind: "big", kicker: "Answer", label: "验收怎么看", text: "对着主图看", tone: "coral", sub: "一张正面照" },

    { at: 10, clear: true, chapter: "新款先停", kind: "big", kicker: "Threshold", label: "新款位置还没定", text: "先不贴", tone: "coral", sub: "交老板定" },

    { at: 11, clear: true, chapter: "先做三件事", kind: "todo", title: "贴名牌先做 3 件事",
      items: [{ at: 12, text: "照实拍主图找位置" }, { at: 13, text: "先摆上去比，再上胶" }, { at: 14, text: "正面拍照，对着主图验收" }] },
    { at: 14.6, kind: "note", text: "我们自己定制店的做法，不含材料价和返工数据。" },

    { at: 15, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 15.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 16, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 16.5 },
  ],
};
