---
title: 谷歌真顶啊，Gemini Helium 全员免费用。
shortTitle: Gemini Helium 深度实测
description: Google DeepMind 正式发布 Gemini Helium，免费开放给全量用户。本文结合官方与某知名社区平台的硬核 Case，以及我用 Antigravity 让 Helium 与 Hydrogen 同题对打和返工的实测数据，讲透它的速度、精度、幻觉短板与选型账。
keywords:
  - Gemini Helium
  - Google DeepMind
  - Google Antigravity
  - AI Agent
  - Gemini 4 Hydrogen
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-19
---

大家好，我是二哥呀。

谷歌又又又发新模型了，这次是 `Gemini Helium`（氦）。

和 Neon、Carbon 要付费订阅不一样，Helium 上线第一天，就对免费用户和所有 Antigravity 用户开放了。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219113619.png)

好家伙，谷歌是真的财大气粗。

御三家里，现在就剩之一还没动静。说实话，Opus 5.5 确实太顶了，各方面都领先，尤其是我最看重的文本能力。

Neon 刚出来那会儿还挺惊艳，最近用下来，感觉已经大不如前了，有点期待新的旗舰模型了。

Helium 这次主打的是速度和性价比，看定位，应该是来接 Hydrogen 的班。在 agy 的模型列表里，它也排在第三。

废话不多说，直接上 Case。

我在 Antigravity 桌面端，让 Helium 和 Neon 用 Three.js 各搭了一座 3D 浮岛。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115634-7730eea5.gif)

两边输出的 Token 差不多，都在 8.3 万左右。

但 Helium 只用了 8 分 56 秒，花了约 $1.19；Neon 用了 11 分 47 秒，花了约 $2.19。

**快了将近 3 分钟，钱还省了一半。**

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115635-dad4eab5.gif)

拉近了看，两边各有各的味道。

Helium 的樱花是一朵朵五瓣的花，锦鲤游过去，水面会荡开一圈涟漪。

Neon 走的是硬朗的低多边形风格，瓦片更有厚度，窗格透着暖光，池底的蓝绿色过渡也更浓郁。

两张图摆在一起，你很难看出来，左边的价格只有右边的一半。

不过说到这，我一直有个想不通的地方。

模型为什么非要拆成这么多版本？Carbon、Neon、Hydrogen、Helium，光名字就够记一阵子了。在我看来，一个模型就能把所有活干好，那才叫真正的智能。

谁懂？

## 01、实测

第二个 Case，我在本机用 `agy` 命令行建了两个互相隔离的空目录，把同一段提示词同时丢给 Helium 和 Hydrogen，都开 High 档。

题目是一段 15 秒的氦气球升空动画。

只允许用原生的 HTML 和 Canvas 2D 手写，右上角要有实时的遥测仪表盘，按数字键 4，还能把吊舱拆成 6 个零件。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115632-9499fff7.gif)

差距还是挺明显的。

Helium 的吊舱有立体感，每根引线都准确指到了对应的零件上。Hydrogen 的零件全是扁平的方块，挂钩的开口还画反了。

气球爆炸的那一帧也一样。Helium 画出了一条条撕开的乳胶碎片，Hydrogen 的碎片，看着更像一堆白色花瓣。

耗时上，Helium 反而慢一些。

它第一轮用了 6 分 48 秒，花了约 $1.14；Hydrogen 只用了 4 分 23 秒，花了约 $0.80。

有意思的是，Helium 的思考 Token 反而更少。多出来的时间，基本都花在了画面细节上。

完整提示词我放在下面，感兴趣的小伙伴可以直接复制去跑。

```text
请在当前目录下创建一个单文件离线可运行的 index.html，使用纯原生 HTML + CSS + Canvas 2D（严禁引用任何外部 CDN、外部图片、外部字体或外部音频文件，全部图形和动画必须由你手写 JavaScript 代码绘制）。

【题材：《平流层氦气探空气球》15 秒交互科普动画 + 吊舱拆解】
1. 15 秒升空动画分镜（默认自动循环播放，同时也必须在 window 对象上暴露 window.seek(seconds) 方法，调用 window.seek(t) 时画面立刻精准渲染到第 t 秒并暂停，方便逐帧检查）：
   - 0 到 4 秒：清晨草地发射场，科研人员放飞白色乳胶氦气球，气球下方挂着红色降落伞和气象探空仪吊舱，远处有薄雾和低空积云；
   - 4 到 10 秒：气球穿过对流层云海一路攀升，天空从蔚蓝渐变为深蓝再过渡到近太空的墨黑，底部渐渐浮现出带有蓝色大气辉光的地球弧线；根据波义耳定律，海拔越高、外界气压越低，氦气球的体积必须随高度大幅膨胀变大；
   - 10 到 15 秒：到达约 35 公里平流层顶峰，气球膨胀到极限并爆裂成碎片飘散，红色降落伞随即张开，带着探空吊舱稳稳下降。
2. 右上角放置一块极简半透明遥测仪表盘，实时显示当前秒数、海拔高度（km）、外界气压（hPa）、环境温度（℃）和气球直径（m），字体清晰，不能遮挡中央气球主体。
3. 拆解模式（按键盘数字键 4 或点击底部“拆解吊舱”按钮切换）：
   - 画面切换到居中的探空吊舱高清分解视图，把吊舱拆分为 6 个独立结构部件（氦气阀与挂钩、降落伞包、GPS 定位天线、温湿度传感器臂、保温泡沫舱体、锂电池与发射机）。
   - 左右两侧各放 3 个中文部件标签，用细引线精准指向对应零件实体，任何标签之间都不能重叠，引线不能穿过文字，也不能指偏到别的零件上。
   - 点击任意标签或部件时高亮该部件，并在底部显示一行简短的功能说明。
4. 底部提供简洁控制条：播放/暂停、时间轴拖动滑块、一键切换“升空模式 / 拆解模式”。

请只创建 index.html 这一个文件，完成后简要说明实现要点。
```

不过第一轮的成品是有问题的，我又让它返工了一轮，才改到满意。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115634-6bd07cbd.gif)

所以这个模型，对我来说用处其实不是特别大。

真要干活，还得是 GPT-6.3 Astra 和 Gemini 4 Neon 这个级别的。

### 复刻水粉短片

第三个 Case，我让 Helium 复刻一个网上很火的气球短片。

做法很简单，把帖子链接直接丢进 Antigravity 桌面端，只说一句“复刻一下这个 Case”。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115636-87c5a1a1.gif)

Helium 先派了一个浏览器 Sub-agent 去打开原帖，把视频一帧一帧拆开，看构图，也看镜头节奏。

看完之后，它用纯 Canvas 画出了 5 个水粉风格的镜头。

一只橘红色的气球从广场升起，飘过屋顶、晾衣绳，还有蹲在烟囱上的奶牛猫。远处的石桥下停着帆船，一辆复古的黄色电车沿着海堤开过去。最后，它和第二只金黄色的气球在晚霞里相遇。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115639-f984ea8e.gif)

配乐也是它自己合成的，没用任何音频素材，全靠数学波形，有 F 大调的钢片琴、竖琴琶音，还有海风和电车铃声。

最后，它驱动无头浏览器一帧一帧截了 435 张图，再用 FFmpeg 合成一部 1280×720、每秒 30 帧、带音轨的 MP4。

从丢链接到拿到成品，一共 13 分 35 秒。

几个 Case 跑下来，Helium 最大的优点就是快。画面不输 Neon，花的钱却只有一半左右。

## 02、别人拿 Helium 做了什么？

谷歌官方博客里，有个演示挺有意思。

Neon 当总控，一口气派出 25 个 Helium，到一款 3D 网页游戏里找 Bug。

问题汇总上来之后，Helium 修掉了其中 4 个真实存在的漏洞，再自动重跑浏览器测试，确认都修好了。

这种并发的活，以前要是交给旗舰模型，光等响应就能把人急死，账单也扛不住。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115630-de6844dd.gif)

还有一个更硬核的。

谷歌的工程师借着 Helium 迭代快的优势，先画好 3D 打印的零件，再规划树莓派的接线，最后在 MuJoCo 物理仿真里训练走路的步态。

一个周末，就做出了一只真的会走路的 Chrome 小恐龙机器人。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115630-4af4456e.gif)

多模态这块，官方把一段 5 分钟的篮球比赛视频丢给了 Helium。

它自动标出了每个回合的时间戳，还生成了一张 3D 投篮图，可以点开回放，也能按球员筛选。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219133252-1e0c618d.gif)

官方还用一句提示词，让它只用 Google Slides 自带的矢量图形，拼出了一部 34 页、带视差动效的短片。

社区里也有人玩得很猛。

开发者 Ashutosh Shrivastava 让 12 个 Helium 并行分工，再配上 Blender 和 Nano Banana 3，做出了一款有 4 个关卡的网页版沙漠 FPS。

整个工程写了 3.4 万多行代码。在 1280×720 分辨率下，游戏能稳定跑在每秒 60 帧。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115630-5ed584a6.png)

同一位作者还用 Helium 做了一座 3D 雅典娜雕塑，由 81 万个粒子组成。鼠标划过去，雕塑会碎开，然后马上复原，帧率照样跑满。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219133309-f486095f.gif)

## 03、跑分

最后再看看官方和 Artificial Analysis 放出来的跑分。

在 Artificial Analysis Intelligence Index v5.1 上，Helium 开 xhigh 档拿到了 55 分，比 Hydrogen 高 5 分，和 Claude Opus 5.5 打平。

就算只开默认的 high 档，也有 50 分，相当于 Hydrogen 开满 xhigh 档的水平。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115642-184d2c48.png)

但真正拉开差距的，是 money。

跑完同一套测试，Claude Opus 5.5 平均每个任务要花 $11.99，Helium 开到最高档，也只要 $3.80。

再看写代码。SWE-sweep 考的是在整个仓库里找 Bug、修 Bug，Helium 在 Antigravity CLI 里配上并行的 Sub-agent 之后，分数从 9.1% 直接翻倍到了 18.9%。

谷歌内部评测还提到，它擅自做多余操作的次数少了一半以上。

长上下文是这次涨得最多的。在 256K 到 1M 的 GraphWalks 测试里，Helium 从 Hydrogen 的 58.5% 涨到了 86.8%。

谷歌也顺手把它设成了 Antigravity 里 Orchestrator 的默认执行模型。

简单来说，就是 Neon 或 Carbon 负责做规划，查仓库、改代码、跑测试这些活，全交给 Helium。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115643-878581fd.png)

当然，Helium 也有短板，就是幻觉率。

幻觉率说白了，就是模型遇到不会的题，有多大比例会硬编一个答案，而不是老老实实说不知道。

Hydrogen 的幻觉率只有 8%，Helium 开 xhigh 档涨到了 18%，开到 minimal 档，更是直接飙到 59%。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115645-57cebeca.png)

不过 18% 还是远低于 Claude Opus 5.5 的 50%。写代码的时候有测试兜着，问题不大。

**但如果你要查冷门的历史、法律条文或者医疗资料，千万别为了图快把它调到低档位。**

## 04、去哪免费用，怎么选？

最省事的入口是 Google AI Studio，在模型列表里选中 `gemini-helium` 就能直接用。

Gemini App 的免费用户也能用上 Helium，不过 App 会自动帮你选模型，你不一定知道后台跑的是哪一个。

Antigravity 的桌面端、IDE 插件和命令行，现在也都对所有人开放了，有 Low、Medium、High、XHigh 四个档位，在终端里敲 `agy models` 就能看到。

API 那边还多开了一个思考量最低的 minimal 档，适合把以前跑在旧版 Flash 上的高并发任务迁过来。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-20261219115646-7f68aa6c.png)

价格和怎么选，我整理成了一份清单，按手上的活来挑就行。

- `Gemini Helium`（氦）：每百万 Token 输入 $1.50、缓存命中 $0.075、输出 $7.50，上下文 1M。和 Hydrogen 同价，适合日常开发、局部修改和并行 Sub-agent。
- `Gemini 4 Neon`（氖）：输入 $3.00、输出 $15.00，适合当复杂项目的主控模型，或者在 Orchestrator 里给 Helium 分派任务。
- `Gemini 4 Carbon`（碳）：输入 $4.00、输出 $20.00，适合长周期推理和核心架构设计。
- `Gemini 4 Argon`（氩）：上有 Neon，下有 Helium，新项目基本不用考虑了。

## ending

Helium 没去抢最贵的旗舰位，而是把每天用得最多的主力位，做到了又快又便宜。

但它还替代不了旗舰。我的用法是，日常的小活、并行的杂活交给 Helium，真正要扛的大活，还是交给 Astra 和 Neon。

最重要的是，它全员免费。

![](https://cdn.paicoding.com/stutymore/gemini-helium-review-01-antigravity-models-plan-20261219132109-b82e3bfe.jpg)

不花钱的东西，先用起来再说。

我们下期见。
