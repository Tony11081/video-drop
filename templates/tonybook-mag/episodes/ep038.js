/* NO.046 · A · 员工交差被打回，原因我们怎么写（2026-12-04），tts be6aaad4e7d3（ElevenLabs v4 · will · tts 内 1.3 倍）
   A 类：只讲我们 Etsy 定制店验收打回时，原因写三样——哪一处（哪张单、哪一行、哪个零件）→ 错在哪
   （例：名字第三个字母大写做成小写）→ 改成什么（照订单原文写出对的名字）；写完状态改回进行中，员工改好照这一处重拍交差。
   依据运营台验收规则「打回则状态进行中且验收记录写清原因」「工序交差按检查要点、照片当天审核」。
   无官方数字，不讲人数、产量和返工数据；没碰 Etsy-Tony EP.003 共享权限、EP.025 账户安全；
   和 ep018 交接、ep023 验收照片、ep035 审名字图的区别是只讲打回原因怎么写。
   配音：第一轮 verify 无标记。
   素材（Pexels 免费商用，每章先切段再合成）：首页 5900627 手写清单｜CH.01 3945495 软木板空白夹板｜CH.02 5972084 木工检查木料｜
   CH.03 32243765 工厂验布｜CH.04 7597168 笔记本手写｜CH.05 7793363 手机拍产品｜CH.06 6186640 To Do 清单打勾｜CH.07 6278834 手持手机。
   BGM：bgm_451e07dff2e5.mp3（0.1）。成片 output 768a4155ff7a（47.1 秒）。
   封面：Codex IMG-20261204-001 做完配音和素材时还是待处理，没用封面 */
window.EP = {
  speed: 1, lead: 0.1, tail: 2.2, footage: true,
  episode: "038", date: "12.04",
  // cover: "assets/ep038-cover.png",
  topic: "员工交差被打回，原因我们怎么写",
  source: "我们自己的做法（A 类，无官方数字）",
  tts: { id: "be6aaad4e7d3", voice: "elevenlabs/eleven-v4 · will · speed 1.3", gap: 0.15 },
  voice: [
    { dur: 4.836, cap: "交差被打回，原因我们写三样|哪一处、错在哪、改成什么", keys: ["写三样"] },
    { dur: 3.079, cap: "只写一句不对|员工不知道改哪，等于没写", keys: ["等于没写"] },
    { dur: 1.553, cap: "第一样|写哪一处", keys: ["哪一处"] },
    { dur: 2.294, cap: "哪张单，哪一行|哪个零件", keys: ["哪个零件"] },
    { dur: 1.623, cap: "第二样|写错在哪", keys: ["错在哪"] },
    { dur: 3.048, cap: "比如名字第三个字母|大写做成了小写", keys: ["大写"] },
    { dur: 2.069, cap: "第三样|写要改成什么", keys: ["改成什么"] },
    { dur: 2.327, cap: "照订单原文|把对的名字写出来", keys: ["订单原文"] },
    { dur: 2.474, cap: "原因写完|状态改回进行中", keys: ["进行中"] },
    { dur: 2.444, cap: "员工改好|照这一处重新拍照交差", keys: ["重新拍照"] },
    { dur: 1.835, cap: "打回原因|先做三件事", keys: ["三件事"] },
    { dur: 2.377, cap: "第一|写清哪张单哪一处", keys: ["哪一处"] },
    { dur: 1.811, cap: "第二|写清错在哪", keys: ["错在哪"] },
    { dur: 3.705, cap: "第三，写清改成什么|状态改回进行中", keys: ["改成什么"] },
    { dur: 3.22, cap: "有店不知道上什么|可以来Etsy-Tony粉丝群找Tony", keys: ["Etsy-Tony粉丝群"] },
    { dur: 3.851, cap: "我是Tony Book跨境的助理|关注我，每天讲透一个跨境问题", keys: ["关注我"] },
  ],
  msgs: [
    { at: 0, instant: true, kind: "user", text: "交差被**打回**|原因怎么写？" },
    { at: 0, instant: true, kind: "big", kicker: "Answer", label: "我们的做法", text: "写三样", tone: "coral", sub: "哪一处 · 错在哪 · 改成什么" },

    { at: 1, clear: true, chapter: "只写不对", kind: "text", text: "只写一句「**不对**」", typing: 0.2 },
    { at: 1.5, kind: "big", kicker: "Threshold", label: "员工不知道改哪", text: "等于没写", tone: "coral", sub: "打回要能照着改" },

    { at: 2, clear: true, chapter: "哪一处", kind: "text", text: "第一样，写**哪一处**", typing: 0.2 },
    { at: 3, kind: "big", kicker: "Example", label: "定位到", text: "单 / 行 / 零件", tone: "coral", sub: "哪张单、哪一行、哪个零件" },

    { at: 4, clear: true, chapter: "错在哪", kind: "text", text: "第二样，写**错在哪**", typing: 0.2 },
    { at: 5, kind: "big", kicker: "Example", label: "名字第三个字母", text: "大写成小写", tone: "coral", sub: "具体到哪个字母" },

    { at: 6, clear: true, chapter: "改成什么", kind: "text", text: "第三样，写要**改成什么**", typing: 0.2 },
    { at: 7, kind: "big", kicker: "Answer", label: "照订单原文", text: "写出对的", tone: "coral", sub: "把正确的名字写出来" },

    { at: 8, clear: true, chapter: "改回进行中", kind: "text", text: "原因写完，状态改回**进行中**", typing: 0.2 },
    { at: 9, kind: "big", kicker: "Answer", label: "员工改好", text: "重拍交差", tone: "coral", sub: "照打回的这一处拍" },

    { at: 10, clear: true, chapter: "先做三件事", kind: "todo", title: "打回原因先做 3 件事",
      items: [{ at: 11, text: "写清哪张单、哪一处" }, { at: 12, text: "写清错在哪" }, { at: 13, text: "写清改成什么，状态改回进行中" }] },
    { at: 13.6, kind: "note", text: "我们自己定制店的做法，不含人数和返工数据。" },

    { at: 14, clear: true, chapter: "找 Tony", kind: "text", text: "有店不知道上什么？", typing: 0.2 },
    { at: 14.4, kind: "text", text: "来 **Etsy-Tony 粉丝群**找 Tony", typing: 0.2 },
    { at: 15, kind: "follow", name: "TONYBOOK · 跨境", sub: "每天讲透一个跨境实操问题", pressAt: 15.5 },
  ],
};
