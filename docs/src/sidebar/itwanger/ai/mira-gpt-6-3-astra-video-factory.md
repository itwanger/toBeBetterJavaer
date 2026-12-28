---
title: 用 GPT-6.3 Astra 指挥 Mira 搭建 Agent 工厂，太顶了（保姆级教程，建议收藏）
shortTitle: 用 GPT-6.3 Astra 指挥 Mira 搭视频工厂
description: 我在 Mira 里拉了 7 位助手，让 GPT-6.3 Astra 当总调度，拿中山大学开源的 SLIM-ARC 当选题，从全网抓选题、写稿改稿、做封面配图到出片完整跑了一期，顺手搭了排期看板，也聊聊从 Orca 切到 Mira 的感受。
keywords:
  - Mira
  - GPT-6.3 Astra
  - Agent视频工厂
  - Gemini Neon
  - Opus 5.5
  - Space Apps
  - 多Agent协作
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-27
---

大家好，我是二哥呀。

做视频有三个月了，也做出了不少爆款，最高的一条冲到 50万+播放。对于一个不露脸的博主来说，这份认可真让人开心啊（感谢各位啦）。

![](https://cdn.paicoding.com/stutymore/sucai-20261227171335.png)

这期间，我的视频工厂也迭代了很多轮。

之前用过 Orca 的 Bot 群组，效果不错。最近切到了 Mira，发现整个工作流更加自动化了（今天的视频已定时发布）。

接下来就手把手把整个工作流分享给大家，毫无保留。如果你也想用 AI 做视频，完全可以按照我这个工作流，零负担，零上手基础。

下面是新的视频工厂做出来的一支视频。

【视频：】

是不是观感很不错？

我只需要在 Mira 里把选题交给主 Bot（配置的是 GPT-6.3 Astra，总指挥），它就会指挥视频工厂，把初稿、润色、封面、截图占位符替换、视频制作和出片这一整套流程全跑完，把成片交给我。

![](https://cdn.paicoding.com/stutymore/sucai-20261227173743.png)

来，我们走起。

PS：内容超级详细，建议收藏，逐帧学习，哈哈

## 01、搭建 Agent 工厂

我相信大部分小伙伴使用 Agent 都步入到了第二个阶段，就是能够按照不同模型、不同 Harness 的能力去分工。

比如说我们这期视频的 Agent 工厂就用到了下面这些模型和 Harness。

![](https://cdn.paicoding.com/stutymore/sucai-20261227173859.png)

每位助手只负责自己最专业的那一块。

**为什么不从头到尾用一个 Agent？**

术业有专攻。

写稿的只管写稿，做视频的只管做视频，各自只挂自己用得上的 Skill，只看自己那部分上下文。

比如说我就发现，Gemini Neon 写初稿，GPT-6.3 Astra 或者 Opus 5.5 润色效果就会好很多，反之就很差劲。

为了方便大家参考，我整理成了下面这份清单，想照着搭视频工厂的小伙伴可以直接抄作业：

```text
1. Mira Bot（幕僚长，总调度） -> Codex · GPT-6.3 Astra · xhigh
   职责：接收选题，把任务分派给合适的助手并跟进进度

2. 脚本撰写 -> Antigravity · Gemini Neon · high
   职责：核查一手开源资料、规划标题和大纲、撰写口播稿初稿

3. 脚本润色 -> Claude Code · Opus 5.5 · high
   职责：逐段打磨口播节奏和用词，列出改前改后对比并执行校验

4. 截图占位符替换 -> Codex · GPT-6.3 Astra · xhigh
   职责：按稿件里的截图占位符制作像素风图解或官方素材 GIF，上传图床后回填链接

5. 封面制作 -> Codex · GPT-6.3 Astra · xhigh
   职责：按定稿标题生成 16:9、4:3 和 3:4 三种比例的像素风封面

6. 制作视频 -> Codex · GPT-6.3 Astra · xhigh
   职责：合成配音，用 Remotion 制作 1080p 横版动画，逐章提交预览

7. 出片 -> DSH（DeepSeek Harness）· DeepSeek V4.1 Flash · high
   职责：接手确认后的视频工程和音轨，完成最终渲染和导出
```

省流版：初稿交给 Antigravity 跑 Gemini Neon，它翻资料快，文风也不错。口播润色交给 Claude Code 跑 Opus 5.5，能把 Neon 的一些 AI 味清理掉。总调度、像素风配图、封面和 Remotion 视频都交给 Codex 跑 GPT-6.3 Astra，量大管饱。最后的出片步骤固定，就交给 DeepSeek Harness 跑 DeepSeek V4.1 Flash，便宜又快。

总之，就是让每款模型只干自己最擅长的活，最大程度发挥各自的实力。

Mira Bot 是一个默认助手，相当于总管，我在设置面板里给它配的是 Codex 驱动的 GPT-6.3 Astra，推理强度拉到了 xhigh。你也可以按自己的喜好换成 Neon 等其他模型。

![](https://cdn.paicoding.com/stutymore/sucai-20261227174017.png)

额度可以直接用 Mira 自带的，也可以把你电脑上已经登录好的 Agent 账号接进来，看你需要。不过已有订阅能不能接要看当下实际支持的账号和会话范围，个人订阅只能自己会话用，多人共享会话得走团队 Key 或者空间额度。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220253-828a8dda.png)

如果你担心某个助手的额度不够用，影响自动化流程，可以给助手挂一个备用模型，真碰上额度用完或者短时间的 429 限流，Mira 会自动切到备用模型再跑一次。

![](https://cdn.paicoding.com/stutymore/sucai-20261226111425.png)

助手都配好之后，我把它们拉进了一个叫“视频工厂”的频道。

相当于把不同的 Agent 和模型拉进同一个群组。大家共用这个频道的上下文，随时可以 @ 对方交接，再也不用来回复制粘贴，帮 Agent 们传话。

![](https://cdn.paicoding.com/stutymore/sucai-20261227174402.png)

接下来，还可以给工厂绑定工作目录和 Skill。

如果你不知道怎么配置，可以直接问 Mira Bot，它会弹出交互卡片，自动识别你本机现成的 Skill。勾选好 Skill，再填上项目路径，所有助手就能读写同一个目录下的文件了。

![](https://cdn.paicoding.com/stutymore/sucai-20261226113323.png)

工厂搭好之后，助手们就可以同时开工了。Mira “同时运行的会话”默认是不限制个数的，几十个 Agent 同时干活完全没问题。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220249-19608a8f.png)

## 02、工厂开工

工厂搭好之后，接下来就是把选题交给视频工厂。

先说说我平时是从哪儿找选题的。我所有的口播稿都会同步到《王二讲 Agent》这个开源知识库，有这些积累，AI 就很容易知道我平常喜欢什么选题。

![](https://cdn.paicoding.com/stutymore/sucai-20261227174826.png)

往往给的都非常准确。

如果你自己不知道怎么选题的话，可以按照我下面这个做法。

```text
@Mira Bot 请帮我查一下最近 7 天 GitHub 和 B 站 / 小红书上关于「端侧本地跑大模型」或「多 Agent 协作工具」的热门项目与真实讨论，按技术硬核度和传播潜力整理出 3 个适合做 5 分钟口播视频的备选选题，并附上数据来源平台和链接。
```

Mira Bot 先用 social_data_find 查了 GitHub、B 站和小红书有哪些可用的接口，接着用 social_data_call 同时去抓仓库数据、Issue、视频搜索结果、笔记和评论。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220243-0161282e.png)

用时 3 分 11 秒，三个平台的数据就拿到了，只花了 0.102 额度（好家伙，遇到真勤俭持家的好家伙了）。

据说，Mira 把 35 个平台、128 个数据接口，再加上 60 多个 MCP，都放进了工作台。不用额外配 Key，以前要单独订阅的 Similarweb、Apify、SerpApi 这类数据服务，现在一句话就搞定。

我又让 Mira Bot 把结果整理成了一张卡片，三个选题一目了然。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220244-a04c5b62.png)

不过这一期，我定的主题是中山大学开源的端侧推理运行时 SLIM-ARC。

主打在低内存的开发板上也能跑大尺寸的 MoE 模型。比如在 RK3588 开发板上，把内存限死在 3G，竟然能跑 45G 大小的 800 亿参数模型 Qwen3-Next-80B-A3B。

选题定好了，就可以在“视频工厂”频道里 @Mira Bot 派活了。

```text
@Mira Bot 今天的口播稿主题是：[一句话说清项目名和核心亮点]。
关键实测数据：[贴出最抓人的 2 到 3 个核心数据或反差]。
受众方向：[例如嵌入式和端侧方向 / AI 编程工具方向]。
参考资料：[贴出 GitHub 仓库、官网或社区原帖链接]。
先调研一手资料，给我标题方案、大纲和配图规划，确认后再动笔。
```

![](https://cdn.paicoding.com/stutymore/sucai-20261227175005.png)

前期和助手培养感情的时候，可以多干预一下。等我们和 AI 的协作越来越默契，就可以放心大胆地把整套流程一条龙交给 Mira 去完成。

消息发出去后，Mira Bot 马上把任务转给了脚本撰写助手。

![](https://cdn.paicoding.com/stutymore/sucai-20261227175342.png)

拉到最底部的参考来源，GitHub 仓库、项目官网、实验数据、复现文档，还有官方 B 站的答辩视频，都有。这一轮的调研非常细致。

![](https://cdn.paicoding.com/stutymore/sucai-20261227175447.png)

我看完大纲觉得节奏很不错，就在卡片里选了“确认大纲并起草全文”。

![](https://cdn.paicoding.com/stutymore/sucai-20261227175629.png)

初稿很快就写好了，直接在 Mira 的文档预览区就能查看，不用再切到 VSCode。

![](https://cdn.paicoding.com/stutymore/sucai-20261227175909.png)

脚本的节奏和截图占位符，我确认了一遍，没问题。如果有要修改的地方，直接 @脚本撰写 让它改就行。

![](https://cdn.paicoding.com/stutymore/sucai-20261227180103.png)

在预览区里，我还试了试 Mira 的“划词改稿”。直接用鼠标选中要改的内容，点“评论”，写上修改要求，再交给脚本润色助手就行。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220247-c740cb65.png)

点开“对比改动”，左红右绿看得清清楚楚，不满意还能一键恢复。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220248-a55ac977.png)

初稿定下来以后，就轮到脚本润色助手出场了。在频道里 @脚本润色，它就顺着频道里的上下文接手了。

![](https://cdn.paicoding.com/stutymore/sucai-20261227180854.png)

润色助手会把改前、改后都列出来，还写清楚为什么这么改。我把第一段贴出来，大家也可以感受一下，哪个更顺：

```text
改前：一个 45 G 大的 800 亿参数大模型，塞进 3 G 内存的开发板，居然还能提速 3 倍多。中山大学开源了一款推理运行时 SLIM-ARC，代码采用 Apache-2.0 协议，连同 41 页决赛技术报告一起全部公开。
改后：一个 45 G 的 800 亿参数大模型，塞进只有 3 G 内存的开发板，不光能跑起来，速度还能提到原来的 3 倍多。这是中山大学开源的推理运行时 SLIM-ARC，代码用的是 Apache-2.0 协议，41 页的决赛技术报告也一起公开了。
```

有什么问题，同样可以直接叮嘱它。比如我不喜欢数字和单位之间加空格，跟它说一声，它就把这条习惯写进了长期规则，以后都会这么办（前期是要稍微细节点）。

![](https://cdn.paicoding.com/stutymore/sucai-20261227181047.png)

稿子定下来以后，同时 @截图占位符替换 和 @封面制作，让它们并行干活。

![](https://cdn.paicoding.com/stutymore/sucai-20261227181229.png)

这里再提醒一点。Mira 默认会给每个助手开很多 Skill，如果你的助手只专注干一件事，可以把用不到的 Skill × 掉。

![](https://cdn.paicoding.com/stutymore/sucai-20261227181410.png)

每个助手做过什么、学到了什么，Mira 都会自动记在“笔记”里，用得越久，助手就会越懂你。

![](https://cdn.paicoding.com/stutymore/sucai-20261227181530.png)

没多久，封面好了，很符合我的历史风格哦。

![](https://cdn.paicoding.com/stutymore/sucai-20261227182004.png)

截图占位符也处理得很不错呢。

![](https://cdn.paicoding.com/stutymore/sucai-20261227182332.png)

文稿、配图和封面全部就位，就可以呼出制作视频助手干活了。

![](https://cdn.paicoding.com/stutymore/sucai-20261227182742.png)

它会先用我的音色给全稿配好音，再一章一章做预览。

![](https://cdn.paicoding.com/stutymore/sucai-20261227185411.png)

好几个助手同时往前推时，挨个频道去找很费劲。可以点开右上角的“收件箱”，所有待确认的事项都集中在这里，看一眼就能拍板，还能批量处理。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220250-946724fa.png)

审片结束，制作视频助手就会把工程交给出片助手，剩下的渲染和打包由它收尾。

![](https://cdn.paicoding.com/stutymore/sucai-20261227185641.png)

直接在 Mira 里就能播放。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220259-78f37cfb.png)

这条流水线跑起来以后，我大部分时候都不用守在电脑前。

出门在外，打开手机上的 Mira，就能看每个助手的进度，审片、确认、派新活也都能在手机上点。活还是在电脑上跑，手机是个遥控器。

要提醒大家的是，本机任务在电脑休眠或关机后会停掉。想让长任务一直跑，得提前把任务安排到一台常开的电脑上，或者放到 Mira 的托管云空间里。

## 03、专属看板

工作流跑通之后，我碰到了一个新问题。

以前我用飞书的多维表格管过排期，可干活的窗口和管理工具是分开的，一忙起来根本懒得去更新。

正好 Mira 可以挂空间应用（Space Apps），我就让 Mira Bot 帮我搭了一个视频工厂看板：

```text
@Mira Bot 帮我在这个空间里做一个专属的 Space App，名字叫「二哥视频工厂看板」，直接挂在右侧栏。需要包含四个视图或模块：
1. 选题池（选题名称、来源平台、优先级、状态）
2. 7 环节流水线进度（调研、初稿、润色、配图、封面、视频制作、出片，默认把本期 SLIM-ARC 放进去展示进度）
3. 已发视频播放复盘（填入近期几条视频标题和播放量）
4. 单条视频成本与耗时记录
界面要清爽实用，支持直接点击切换状态。
```

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220251-eabaa109.png)

选题、工作流进度、播放复盘和成本记录清清楚楚，视频做到了哪一步、视频的播放量多少，一眼就能看明白。

想加个功能，直接在对话框里说一句就行：

```text
给「选题池」加一个“一键筛选：仅看待拍板/待审片”的快捷按钮，再把单条视频的预估制作耗时和模型组合显示在卡片底部。
```

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220245-23f9d50c.png)

把 Strata、TencentDB-Agent-Memory 和 KVMem 三个备选选题放进选题池，点一下“仅看待拍板/待审片”，需要我拍板的选题马上就筛选了出来。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220246-5addae07.png)

一边指挥助手干活，一边在看板上排期，不用再切到别的软件上，一个 Agent 工作台全搞定。

以前想要做这样一个看板，要么订阅 Airtable、Jira 这类软件，要么自己写前端。现在，在 Mira 里几句话就有了。

## 04、Mira 的底层原理

用了一段时间后，我对 Mira 越来越好奇。

几十个 Agent 同时干活，为什么不会互相干扰？助手之间 @ 一下就能交接，上下文是怎么传过去的？那么多聊天记录和产物，又存在哪儿？

我把官方文档从头到尾翻了一遍，下面一个个来说。

先说 Agent 是怎么跑起来的。

在 Mira 里，助手每接一个活，都会开一个自己的会话（Session）。一个会话就是一个 Agent 配一款模型、以及推理强度，可以跑在工作区，也可以跑在单独的 Git Worktree 里，有自己的对话记录、Prompt 队列和终端。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261228003636-557029ec.png)

所以 Mira Bot 在拆完活之后，每一个任务都会交给一个独立的会话并行去跑。几十个 Agent 同时开工，谁也不占谁的上下文。

这些会话背后跑的，是 Agent 原本的命令行工具。Mira 还能打印出原生的 resume 命令。

再说助手之间怎么交接。

Orca 的做法，是把群组的聊天记录和派发记录存进一个本地的 SQLite。Mira 更直接，频道里的每个会话、待办事项和文件都放在同一个空间里，每个助手都直接去读，所以下一个助手能从上一个停下的地方接着干。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261228003637-0156ec56.png)

简单来说，交接靠的不是 AI 之间互相转述，而是大家看同一份原始材料。

然后是助手怎么调用数据。

前面做选题时，Mira Bot 只用了两个工具，先用 social_data_find 查有哪些接口可用，再用 social_data_call 去真正调用。

我的理解是，一百多个接口如果每个都写成一个工具塞进上下文，光工具说明就要占掉一大块 Token。先查再调，模型每次只需要知道用得上的那几个，既省 Token，也不容易出错。

接下来是数据存在哪儿。

Mira 的设置和用量记录放在 `~/.mirasim` 目录下，工作区专属的 Skill 和配置放在工作区里的 `.mirasim` 文件夹，新建的 Git Worktree 统一放在 `~/mirasim-worktrees`。每个 Agent 的对话记录，也都各自保存在本机。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261228003638-1de0e770.png)

其中 `~/.mirasim/traffic` 记的是每一次调用的模型、路由、状态、耗时和 Token 数，“用量”页面里的明细就是从这里来的。

如果用的是自己电脑上登录的账号或者 API Key，请求会直接发给模型厂商，不经过 Mira 的中继；只有用 Mira 额度付费的请求，才会走 Mira 的中继。

最后，是我觉得最有意思的一层。

Mira 自带一个命令行工具 mirasim ui-cli，App 里能做的操作，用命令行都能做，效果完全一样。它的底层是一套协议帧，atoms 能列出当前版本支持的每一种帧，call 可以单独发一帧看返回什么，raw 甚至能原样发送任意一帧。

桌面 App 也会在本机起一个服务，默认端口是 4970，`~/.mirasim/run/` 里记着每个运行中服务的端口和本地访问令牌。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261228003640-79c2480e.png)

可以这么理解，Mira 的界面是一层 UI，底下是一个跑在你自己电脑上的服务。界面上点的每一个按钮，都能换成一条写进脚本的指令，你甚至可以让另一个 Agent 去操作 Mira 本身。

## ending

Orca 其实已经很好用了，但仍然有一个问题，我需要开通多个模型的订阅，比如 Claude、ChatGPT、Gemini。

但 Mira 提供了另外一个选项，就是你只需要订阅一份，就能在各家的最新模型之间随时切换。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220258-c4fef5c1.png)

你还可以邀请其他小伙伴加入你的频道。

本机空间最多能拉 3 个人，大家像进群一样，在同一个频道里接力指挥 AI。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261227220301-2a083039.png)

Mira 的 slogan 我也很喜欢，**Everyone deserves a team**。

过去，如果我想日更视频，背后得有一整支团队，得打开多个 Agent 由我来指挥干活。现在，我一个人就可以，指挥 Mira 来帮我找最专业的 Agent 来干活就行。

我的注意力就集中在一个工作台就行。

最近很流行大睡理论。

![](https://cdn.paicoding.com/stutymore/mira-gpt-6-3-astra-video-factory-20261228003641-a954f1d8.png)

但我觉得这玩意容易让人上头，和之前的“你不学就不用学了”一个道理，AI 改变的只是工作效率，你人的提高，并不能靠大睡来解决。

千万别走极端，该吃吃，该睡睡，该学还得学。😄

**你的审美，你的工作流，只是会随着模型的升级，工具的迭代而改进，不会因此消失。**

就像我在 Orca 里积攒的经验，套用到 Mira 里也是完全 OK，效率反而更高。而且以前在 Orca 里的仓库、Worktree 和历史会话也能一键只读导进来。

我们下期见。
