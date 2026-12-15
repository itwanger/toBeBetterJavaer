---
title: Codex（6.3 Astra）最新焚诀，快快快快快快。
shortTitle: Codex（GPT-6.3 Astra）最新焚诀
description: 结合 OpenAI 官方最新提示词指南与首批重度测试者实战经验，整理 Codex 搭配 GPT-6.3 Astra 的核心用法，涵盖 Persistent 持久模式、版本与推理档位、AGENTS.md 精简、结果导向提示词、可验收的 goal、中途纠偏、原生音视频自检、设计与 3D、多 Sub-agent 方案对比，以及这代模型的真实短板。
keywords:
  - Codex
  - GPT-6.3 Astra
  - OpenAI
  - Persistent Mode
  - AGENTS.md
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-13
---

大家好，我是二哥呀。

很难相信，OpenAI 在短短 25 天内端出来这么一个模型——GPT-6.3 Astra，我把做视频，写代码，甚至部分写稿的任务都交给它了。

从我个人的使用体感来说，上一代的 6.2 最多只能给到 60 分，这一代模型至少要给到 98 分，差两分是文本上仍然和 Opus 5.5 有差距。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214094701.png)

这个可能短时间内很难改善，但已经开始说人话了。

这特么真的很神奇，。

所以又到了咱们升级 Codex 使用习惯的时候了，真的。

下面是我一句话做出的三国群英传 7，当年我最喜欢的一款单机游戏。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-02-20261215095449-0eb02e57.gif)

我估计，至少两个月内，OpenAI 很难再掏出一个超越 GPT-6.3 Astra 的模型。另外两家也很难再掏出这样一个模型，所以我把一百刀的订阅额度又提升到了 200 刀。

希望短时间内不要降智啊，也不要再更新模型了🤣。

要不，咱改名 GPT-7 Astra 好了！

突然这么一想，觉得好恐怖啊，如果 OpenAI 一直保持这个水准，真到了 GPT-7，那特么该有多强。

不封号，敞开用，这种感觉真的爽。

来吧，上焚诀，速度速度。

## 01、Persistent 模式

也就是持久模式，这是我最喜欢的。

比之前的 goal 模式可强太多了，这玩意是真能干事，以前的 goal 感觉就是个形式主义。

![](https://cdn.paicoding.com/stutymore/sucai-20261213080619.png)

我开了好几个持久任务，连续跑了超过 12 个小时。不仅把求职派搞定上线，词元派也快搞定了。等这俩项目做完后，源码我会开源到 GitHub 上。

可惜这个模式默认是关闭的，需要我们手动开启（强烈建议 Codex 下一次升级的时候默认开启啊）。

开启方法很简单，打开 Codex，找到【常规】，找到【持久模式】，开启它。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213081619.png)

然后，在开启新的线程时，点击模型选择器旁边的 `∞` 图标就可以进入持久模式了。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213081832.png)

打开持久模式后，模型可以围绕同一个目标反复试错、推翻假设并自己跑测试校验。

在 OpenAI 公布的 KernelGen 1P 测试中，GPT-6.3 Astra 开 max 档能拿到 `60.8` 分，切换到持久模式后涨到了 `76.5` 分。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-05-20261213091912-33fdf5ea.png)

相应的，持久模式会消耗更多的 Token，但据我的使用体验来看，收益非常非常非常大。

当你的订阅额度快要重置，或者有了新的重置卡的时候，必须打开【持久模式】狠狠蹬起来。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213083517.png)

但有一说一，3 倍的订阅额度，这次是真的用不完的感觉。

OpenAI 这次是真的用心了，可能上一代模型被 Gemini 4 Neon+Opus 5.5 吊打的感觉也不好受。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-08-20261215095506-1e5ac5cf.gif)

持久模式下做出来的暴力摩托，仅用了 28 分钟，感觉有点离谱。

## 02、只写目标，别教它怎么做

以前写提示词，我们习惯写成新手操作手册。先读哪个文件，再改哪一行，最后用哪个库。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214085805.png)

到了 6.3 Astra，怎么做它比你想得周全。我们该花心思的，是做成什么样、给谁用、什么红线不能碰，以及怎么证明做完了。

修 Bug 可以直接套这个骨架。

```text
目标：Safari 用户可以重新把报表导出为 PDF。
上下文：12 月 3 日发版后出的问题。复现路径是访问 /reports/42 点击导出。日志在 @logs/safari-export.txt，最后一个正常的提交是 a1f9c2e。
产物：修复代码、一条回归测试，外加三行更新日志。
边界：不要改对外公开的 API，不要碰 billing/ 目录。
验收：Playwright WebKit 下复现步骤通过，全量测试全绿。如果某一部分被卡住，先把其余能做的做完，再准确告诉我哪一步没做成、为什么。
```

Pavel Rabtsevich 一个人烧了 180 亿 Token 测试过，他说换到 6.3 后最大的变化，是提示词里不再指定工具和参数，**只描述想要的样子和感觉，让 Astra 自己挑工具，效果反而好很多**。

如果你不知道问题出在哪里，老老实实说一句“这里不对劲，我也不知道为什么，帮我一起查”，6.3 反而会去翻日志、追踪调用栈，认真做诊断。

以前的提示词可以写的很长很长，现在的提示词真的可以是【许愿式编程】了。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214090404.png)

我只说了【我以前特别喜欢一款竞速游戏，叫做暴力摩托，我希望你直接来帮我做一款，用 GPT-6.3 Astra 的能力】，就已经能出这种级别的素材了。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214090456.png)

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214090510.png)

真的，这让不会写提示词的小白也能做出顶级的东西出来了。

不可思议。

## 03、跑到一半，随时插嘴

6.3 Astra 专门强化了中途纠偏（Steer）。你把新要求插入正在跑的任务，它会把新约束立马插入到当前这一轮，原来的目标还不会丢。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214090726.png)

上一代模型这样干的话，我发现效果很差，我都经常等上一轮任务结束后才干放新的约束。

并且在持久模式下，插入的约束不再排队。

OpenAI 这次的发布视频，就是 Dominik Kundel 用这套办法导出来的，大部分时间都待在同一个开了持久模式的 Codex 线程里。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-14-20261214121237-86fa8622.png)

第一轮，6.3 用 18 分钟给了 14 个创意，接着剪出一版带音效的初稿，花了大约 3000 万 Token，算上调研是 4000 万。

睡前，Dominik Kundel 用 8 分钟连发了 5 条修改意见。最后一条给了截止时间，也放权让 GPT-6.3 Astra 把任务拆分：“可以用 Sub-agent 分而治之，所有事情加起来你有 6.5 小时的时间可以处理。”

躺下 45 分钟的时候，Dominik Kundel 又掏出手机补了一条纠偏，让机械臂那场戏先用 ImageGen 出一张参考图。

5.5 小时后，两版带全部修改的成片准时交付了。

我做这款暴力摩托的时候，也是随时插嘴。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214100930.png)

完全不影响最初的任务。

以前总怕影响最初目标，以后再也不用小心翼翼，放开拳脚狠狠蹬就完事了。

## 04、Codex 升级到最新版

如果模型列表里没有出现 GPT-6.3 Astra，大概率是因为你的 Codex 桌面端或者 CLI 没有升级到最新版。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213083839.png)

OpenAI 这次很大方，Plus、Pro、Business 三档套餐里，6.3 的可用量是 GPT-6.2 Astra 的 3 倍，我感觉 100 刀的额度比之前 500 刀的都耐用。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213083946.png)

希望 OpenAI 把 500刀取消吧，以后你就狠狠给量就行了。这年头，用户是没有一点忠诚度可言的，哪个模型好用，立马就切过去了，哈哈哈。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-09-20261213091914-88668c5b.png)

Terminal-Bench 4.1 上，6.3 的通过率是 `67.3`，每个任务平均花 `4.40` 刀；Claude Fable 5.2 是 `65.8`，每个任务要花 `49.98` 刀。

活干得差不多，价钱差了 11 倍。

另外，很多小伙伴一换新模型，就想把推理档位拉到 max 甚至更高，我觉得完全没必要，除非是订阅额度用不完。

OpenAI 的 Eric Lim 发布当晚还专门提醒过，从 medium 开始。官方给的数据是，medium 档在几个关键基准上同时拿到了最高分和最低的单任务成本。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-10-20261213091915-46b539de.png)

我觉得，需要做规划时再切 max，max 只留给那种没法用测试验证、只能靠它反复推演的任务。

希望 Codex 下一次也出一个 Antigravity 中的路由模式。但切换模型，会损失上下文，所以一般情况下，我也不切，就一直用 Gemini 4 Neon 或者 GPT-6.3 Astra，或者 Opus 5.5。

## 05、精简 AGENTS.md

这一步见效最快。

以前模型没有足够智能的时候，我们习惯在 `AGENTS.md` 里一条一条打补丁。

OpenAI 给 6.3 写的[提示词指南](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra#prompting-best-practices)里，一上来就建议我们把那些宽泛的格式、代码风格和前端设计规则，一条一条删掉试试。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-11-20261213091916-d1406d72.png)

说人话就是，以前的那套规则套在 GPT-6.3 Astra 身上，会把一个更聪明的模型降智成了一个垃圾模型。

最该先删的，是“每次回复结尾都写总结和下一步”、“用列表排版”这种，还有长篇大论的通用代码风格和几十行的前端审美规则。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261213085208.png)

删的时候直接让 Codex 读官方指南，自己审查规则，提示词可以用这个。

```text
请先阅读 https://learn.chatgpt.com/guides/best-practices 里关于 AGENTS.md 的建议。

然后对照指南，审查当前生效的全局和项目级 AGENTS.md。

请按文件与行号逐条标出以下内容：
1. 可以尝试删掉的宽泛格式、代码风格或前端设计规则，按对你的限制程度从高到低排序。
2. 已经过时、重复或者互相冲突的规则。
3. 只在特定任务里才需要，却要求每次都执行的规则。
4. 只适用于某个模块，可以挪到子目录的规则。

每一条请引用我原来的写法，说明理由，再给出最小化的修改建议。
安全规则和权限限制请单独列出，绝对不要改动。先给我看方案，暂时不要修改任何文件。
```

等它把方案列出来，你审查一遍后，就可以精简了。谨慎一点的做法是，拿同样的任务对比一下删改前后的效果。

我没这种耐心，哈哈，直接让 Codex 自己决定，它想删啥就删啥，别问我。反正删错了，说明它不够聪明。

我觉得 GPT-6.3 Astra 的脑袋瓜应该是比我聪明。😄

OpenAI 在指南里顺手公开了几句自家 Codex 的系统提示词，其中三条专治老毛病，比如说被用户一质疑就认怂，遇到一个难解决的就卡死，跑长任务时一声不吭、甚至失联。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-13-20261213091917-57129585.png)

看看你的 Codex 犯哪个毛病，就挑对应的那条补进 `AGENTS.md` 里试试。

```text
## 工作风格
- 当我质疑你的方案时，按事实和逻辑判断。如果原本的推理站得住，就据理力争；如果不确定，先去查证再回答；如果确实错了，直接指出具体错在哪里并修正。
- 如果当前做法遇到阻碍，在任务范围内换一条路线继续推进。只有遇到我明确的指令、合规的要求，或者绕不开的真实技术依赖时，才停下来。
- 跑长任务时，大约每 60 秒在自然的节点汇报一次简短进度，汇报完继续干。等结果的时候没有新进展，可以跳过。
```

这样一改，Codex 就顺手多了。

不会动不动讨好你，然后乱改代码，也不会半路干瞪眼等你推进。

## 06、原生支持视觉和听觉理解

这一条我最想多讲两句，因为做视频这件事，我现在又全部就交给 GPT-6.3 Astra 了。

之前还是 Gemini 4 Neon。

我滴妈，感觉自己就是个反复横跳的小丑，😄

6.3 之前，模型处理音视频都得靠外挂。音频先转文字，视频得先抽几张截图。6.3 是把声音和画面直接当 Token 吃进去，语气、背景音乐、动作连不连贯，它都能感知到。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214093650.png)

比如说我让它做完暴力摩托自己去玩。

用 Codex 做动效、小游戏或者 Remotion 视频，提示词末尾加上这段。

```text
每次渲染完，先带着声音把完整片段从头到尾看一遍，再向我汇报。
重点检查：帧与帧之间的运动是否顺滑，有没有抖动或帧率不匹配；接触点是否自然，比如脚有没有踩实、手指有没有落在琴键上；音效是否和画面上的动作对得上；屏幕上的文字是否清晰，并且停留 2 秒以上。
把发现的问题按时间戳列出来，修完再重新渲染。只有完整回看第二遍也没发现新问题，才算完成。
```

这样复刻一个视频变得非常简单，你把一个你想复刻的视频链接丢给 Codex，然后告诉它你的目标，它会自己去读取视频，然后学习视频的风格。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214091946.png)

很快就能帮你复刻一个，这下视频制作的门槛就更低了。

甚至不需要 Skill 了。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-25-20261215095516-1cf59c07.gif)

## 08、设计和 3D，更是无敌

3D 是 GPT-6.3 Astra 和其他模型拉开差距最大的地方。它能写 Blender 的 Python 脚本和 Three.js，能自己生成素材，还能自己玩自己做出来的游戏。

发布当晚播放量最高的演示，来自 OpenAI 训练这个模型的 Sharif Shameem。旧金山的 Sutro Baths 在 1966 年烧毁，几乎没留下任何影像。6.3 先去找了历史建筑图纸和几百张老照片，再用 Blender 把这座浴场复原了出来。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-26-20261214121438-cb28833f.gif)

做视频的话，别再弄提示词了，直接放手给 GPT-6.3 Astra，

```text
视频链接：我想做这样一个视频，不过我的家乡是洛阳
```

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-28-20261215095522-0f755f29.gif)

大家看看这个效果，我觉得简直无敌了，我的提示词简单到没有一点水平，GPT-6.3 Astra 仍然能做出来这种级别的视频。

做图能力我觉得更是魔幻。

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214093229.png)

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214093137.png)

![](https://cdn.paicoding.com/stutymore/codex-gpt-6-3-astra-tips-20261214093147.png)

没有多余的提示词，它自己能搞出来龙门石窟、牡丹、老君山这些洛阳特有的素材。

关键是放大每一个细节，都为之惊叹。

## ending

模型越来越强，我觉得 Harness 这块就要做减法。

提示词也要做减法。

就目前来说，主要分三部分人：

- 有 Token，有创意，就有无限的收入；
- 有一些 Token，但缺创意，不知道自己能利用 AI 做什么；
- 缺 Token，也缺创意，还没有很好的应用 AI。

我希望，大家都能做第一部分的人，也只有这样，你才会对未来充满希望，充满渴望，充满期许。

我们下期见。
