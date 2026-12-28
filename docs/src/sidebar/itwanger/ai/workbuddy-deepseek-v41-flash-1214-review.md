---
title: 绝，WorkBuddy 上线最新版 DeepSeek 1214，干活太猛了。
shortTitle: WorkBuddy + DeepSeek-V4.1-Flash-1214 实测
description: WorkBuddy 5.13.1 上线 DeepSeek-V4.1-Flash-1214，峰值速度冲上 1081 token/s。结合河谷镇 Blender 建模、街头赛车、Three.js 太空射击与写实 FPS 四个 Case，拆解 763B 参数背后的非对称架构、890 字节 KV Cache 压缩以及 WorkBuddy 5.13.1 客户端底层适配。
keywords:
  - WorkBuddy
  - DeepSeek-V4.1-Flash-1214
  - DeepSeek
  - KV Cache
  - 1M 上下文
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-16
---

大家好，我是二哥呀。

“天才就是 1% 的灵感加 99% 的 Token”，卡神分享的这句话可太对了。

随着 GPT-6.3 Astra 的发布，AI 再次被拉到了一个新的高度。

我们缺的是灵感吗？

可以说缺一点，但更缺的是 Token 啊，大部分人都没办法爽蹬，就连我，一个月没有 4000 块也蹬不下来。

![](https://cdn.paicoding.com/stutymore/sucai-20261216085237.png)

所以，我理解那些亟需 Token 的小伙伴，我也理解那些为了用上御三家穷尽脑汁的小伙伴，我也理解了，为什么 DeepSeek 就是国模之光。

![](https://cdn.paicoding.com/stutymore/sucai-20261216090347.png)

实际上，1214 确实进步非常大，看下面这个视频，是 AI 群里一位小伙伴【东周列国】直出的，感觉很顶级啊。

【DeepSeek-V4.1-Flash-1214 直出的视频】

他的反馈是，DeepSeek-V4.1-Flash-1214 速度非常快，脚底抹油，峰值能跑到 1000 token/s，WorkBuddy 第一时间也接入了 1214，大家可以爽蹬起来啊。

![](https://cdn.paicoding.com/stutymore/sucai-eb95a4b5dc3a5ee8cc84d6723c18566c.png)

我也在 WorkBuddy 中跑了一些 Case，来一睹为快。

## 01、Blender 构建河谷镇

最近重温了一遍《指环王》三部曲，感觉还是太典了，不知道 AI 什么时候能拍出这样的史诗级大片。

到那时候，感觉真的就颠覆了。

我随便放几张渲染图，大家感受一下。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-20261216104746.png)

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-20261216104910.png)

>提示词：在 Blender 中从零开始构建《指环王》中的河谷镇。让它看起来像是在实地拍摄的真实地点，远眺整座河谷时令人叹为观止，近看则细节极其丰富。让精灵建筑从悬崖中生长出来，瀑布在下方消失于雾气之中，从露台上就能看到数百年工艺与风化作用留下的痕迹。从远近两个尺度检查自己的渲染效果，并持续改进那些破坏真实感的地方。

![](https://cdn.paicoding.com/stutymore/sucai-20261216094706.png)

看完这几张图，我脑子里反复冒出来一个念头。画面里的每一块石砖、每一道拱廊、每一片挂在檐角上的树叶，都是 DeepSeek 靠代码一点点算出来的。

当年看《指环王》的时候，河谷镇只能隔着银幕仰望，脑子里虽然还有一些画面，但已经印象模糊了。

可这一次，WorkBuddy 交到我手里的是一套完整的 Blender 工程，想站在露台边看看石桥，想把机位拉远看看瀑布落进谷底，或者把天色从黄昏改到清晨，输入个提示词就行了。

生成一张图，和生成一个能让你自己走进去身临其境的三维世界，这两件事的含金量差得太远了。

以前总觉得，这种自己建模、自己渲染、自己看图返工的长任务，只敢指望最顶级的闭源模型。现在在 WorkBuddy 里配一个 1214，居然也能把脑海里的中土山谷一点点搬到眼前。

有点东西。

## 02、赛车游戏

@direkturcrypto 在 OpenCode 里用 1214 做了一个游戏，视频如下。

【视频：https://x.com/direkturcrypto/status/2132854931950571664?a=V2iRqdtQVDC1H2SyZ64&s=20】

让我想到了极品飞车，当年我最爱的一款单机游戏。

我认为只有 GPT-6.3 Astra 能做出来这种效果，没想到 DeepSeek-V4.1-Flash-1214 也能做到，真的太恐怖了。

我翻了一下原贴，作者这次把推理强度开到了 `xhigh`，原话的意思大概是，虽然还没 GPT-6.3 Astra 那么写实，但在自己看来已经相当不错了。

难怪评论区底下有人不信这是 DeepSeek-V4.1-Flash-1214 写出来的。车流在东南亚街头迎面扑来，氮气从车尾喷出火焰，超车时屏幕蹦出的提示，那种速度感和街景里的烟火气，第一眼很容易认为是 GPT-6.3 Astra 才能搞出来的东西。

甚至有网友质疑真假，作者给出的结论是代码在私有仓库，完成后会公开。

![](https://cdn.paicoding.com/stutymore/sucai-20261216092054.png)

从截图里的私有仓库 `game-burnot-car` 能看出来，这是一个正经的 Vite 加 TypeScript 项目，根目录放着 `opencode.json`，赛道素材目录里还躺着 Anthropic、Claude、DeepSeek 和 Gemini 几家的 Logo。

我会帮大家盯一下进度。

![震惊瘫坐脸](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-10-20261216120354-75a9ce06.png)

## 03、Three.js 太空游戏

@jayleaton 在两台 DGX Spark 上跑了 30 分钟，用 1214 做出了一个太空游戏，作者称一条提示词就能搞定。

【视频：https://x.com/jayleaton/status/2132830535789777040?a=D9fbUoG9ztFBlFh5jkc&s=20】

看这个 Case，最让我头皮发麻的，是它全程压根没连过云端。

视频里那架穿过紫色星云、迎战 Boss 的战机，全靠两台桌面级的 DGX Spark 算出来的。

以前聊起本地部署的开源模型，大家总觉得是极客折腾着玩的，真要干重活还得乖乖回云端烧 Token。作者自己跑完这轮都忍不住感慨，1214 很可能已经走到了那个节点，本地 AI 终于能接管自己 `80%` 的工作了。

这种本地就能干大事的感觉，以前想都不敢想。

## 04、写实 FPS 射击游戏

这个提示词比较长，我跑了 3 轮，大概一个小时。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-20261216111453.png)

效果还是相当顶的。

【视频】

没有安装任何游戏引擎，没有导入一张外部贴图，也没有配现成的音频素材，双击打开浏览器，一片笼罩在黄昏里的废弃工业街区就出现在了眼前。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-20261216111901.png)

远处高楼亮着零星灯火，路障和集装箱拦在十字路口，地上的积水映着天光。

一个单文件 HTML 能做出这种光影氛围和射击手感，谁还敢说开源 Flash 模型只能干干杂活？

## 05、WorkBuddy+DeepSeek

我不是 WorkBuddy 和 DeepSeek 的无脑吹。

因为御三家对于我来说，使用频率更高，但对于我身边不少用不上御三家的人来说，我仍然推荐他们使用 DeepSeek Harness、WorkBuddy、Pi Agent 等等。

虽然说我们离顶级模型和工具还有很大的差距，但这并不妨碍我们正在进步。

DeepSeek-V4.1-Flash-1214 在海外的口碑也是相当不错，不仅仅是因为它开源，更重要的是，它的实力确实在线。

### 为什么能跑出 1081 token/s

翻开 DeepSeek-V4.1-Flash 的技术报告和模型配置，就能看明白这事有多反常识。

大家先感受一下体量。1214 在 Hugging Face 上挂出来的总参数是 `763B`，七千多亿参数，还支持 `1M` 上下文。按以往的经验，这种块头的模型跑起来能稳在每秒几十个 Token 就不错了，可它在 WorkBuddy 里峰值能冲到 `1081 token/s`。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-16-20261216120358-129e8640.png)

这背后靠的是 DeepSeek 在算力受限的环境下，从模型底层结构里一点点抠出来的工程创新。大家不用觉得太技术，我按干活的过程分开讲，肯定能听明白。

先说 Agent 时代最耗算力的一步。我们用 WorkBuddy 完成任务的时候，模型大部分时间都在读代码库、读报错、读历史对话，输入动辄几十万 Token，自己输出的代码反而只占一小部分。

常规大模型不管读还是写，每算一个 Token 调动的参数量都一样。DeepSeek 把 40 层网络拆分成前 `20` 层编码和后 `20` 层解码，干脆做成了“读得轻、写得重”的非对称结构。

虽然模型总参数高达 `763B`（其中主干网络 `552B`），但读取输入阶段每个 Token 只激活 `8B` 参数，轮到自己生成内容时才激活 `16B` 参数。输入开销直接砍半，首字响应时间自然就快了。

算得快是一回事，更要命的是显存。大模型推理时会把前面算过的中间结果留在显存里备用，也就是常说的 `KV Cache`。到了 Agent 长任务里，对话动不动跑上几十万 Token，常规模型每一层都要各自存一份完整缓存，显存很快就会爆掉。

**怎么办？**

DeepSeek 的思路干脆又狠，直接跨层共享缓存。

40 层网络里，负责从头计算全局主缓存的只保留了 `4` 个关键层（第 `2`、`8`、`14`、`20` 层），其余层直接复用上游算好的缓存和稀疏索引，再加上 `FP4` 低精度压缩，把每个 Token 的全局缓存压到了 `890` 字节。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-17-20261216120359-c1e53cd9.png)

给个直观的对比，这个体积大概只有上一代 DeepSeek-V4-Flash 的四分之一，相比初代 DeepSeek-V1 压缩了约 `437` 倍，连需要持久化存到硬盘上的缓存都降到了上一代的八分之一。

显存腾出了空间，速度也就有了腾挪的余地。模型内部还配了 `DSpark` 投机解码，先一口气猜出一段草稿再按置信度批量验证，加上 1214 这一版强化的并行工具调用，云端吞吐才有了冲上 `1081 token/s` 的底气。

算力受限的情况下，工程创新都是逼出来的。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-18-20261216120401-ea6659e7.png)

### WorkBuddy 怎么适配 1214 的？

模型底子强还不够。

用过 Agent 工具的小伙伴都有体会，同一个模型放进不同的 Harness 里，干起长活来体感能差一大截。

这次我在 WorkBuddy 里跑河谷镇和 FPS 两个任务，全程没掉链子。好奇之下，我翻了翻本机 WorkBuddy 的底层运行逻辑，发现腾讯团队在 Harness 这一层，确实针对 1214 做了几处关键适配。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-19-20261216120405-ee771ae5.png)

对不支持原生视觉的模型，WorkBuddy 只能把图片存成临时文件，再让模型多调用一次读图工具去查，来回折腾。换成原生多模态的 1214 之后，WorkBuddy 直接开了原生直传，渲染图一出来就送进模型。

可问题紧跟着就来了。连续渲染十几轮，要是每一张高清大图都留在上下文里，再大的窗口也会被拖慢。

WorkBuddy 的处理很聪明。它在底层把历史图片做成引用，默认只把最近 `2` 轮对话里的图片和最多 `4` 张工具产出的图片重新带入上下文，发出去之前再顺手压缩一遍。

另一个大家深有体会的坑是，有些 Agent 干着干着突然就接不上之前的思路了。主要是因为有些 Harness 在多步调用工具的间隙，会把助手上一轮的思考过程直接扔掉，模型下一轮接不上自己的推理过程，就开始失忆了。

WorkBuddy 在适配层专门给 DeepSeek V4 和 V4.1 系列开了思考内容回传，每一步的推理过程都会原样带回上下文，思考强度档位也做了专属映射，长任务跑几十轮下来思路依然连贯。

![](https://cdn.paicoding.com/stutymore/workbuddy-deepseek-v41-flash-1214-review-20-20261216120410-653c2df8.png)

再往下看长上下文的隐形功夫。WorkBuddy 内置了四十多个工具加上各种 MCP 和技能，它没有一上来就把全部工具说明塞进提示词，而是用工具搜索加延迟执行按需加载。遇到要翻代码的活，直接交给内置的只读 `code-explorer` Sub-agent 去检索，查完只把路径和结论带回主会话，主上下文始终保持干净。

等到上下文真的涨到几十万 Token，WorkBuddy 内置通道会在发往云端前自动做一次 Gzip 压缩，把网络传输的耗时压下来；用量走到 `60%` 预警、`70%` 警戒、`90%` 紧急时，再自动触发压缩。

这恐怕也是为什么 WorkBuddy 有千万月活的主要原因。

## ending

说一下我这周的工作流。

真的，现在工作流都得按周记，因为 AI 的变化实在是太快了。

主力编码+视频都切到了 GPT-6.3 Astra；Gemini 4 Neon 降级为部分教程的初稿撰写，文本润色仍然是 Opus 5.5，但使用的频率已经极速下降。

![](https://cdn.paicoding.com/stutymore/sucai-20261216092343.png)

而 DeepSeek 承载起了部分 Computer Use 的功能，以及一些确定性工作，比如说导出视频，检查一些视频质量。

对于无法用上御三家的小伙伴来说，DeepSeek-V4.1-Flash-1214 就是我推荐的首选模型，原因很简单，便宜、速度、质量，都能得到保证。

我们下期见。
