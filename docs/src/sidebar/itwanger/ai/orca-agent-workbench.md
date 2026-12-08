---
title: 又一个 Agent 工作台火了！统一管理 Codex、DeepSeek Harness，Antigravity 也能接入。
shortTitle: Orca Agent 工作台实测与底层原理解析
description: 实测开源 Agent 工作台 Orca（stablyai/orca），用 Bot 群组把 Antigravity、Codex 和 Pi 混编跑通视频创作流水线，梳理 Orca 的核心功能，并结合源码拆解其双轨协议适配、群组调度与宿主分离架构。
keywords:
  - Orca
  - Agent工作台
  - Codex
  - DeepSeek Harness
  - Antigravity
  - Bot群组
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-07
---

大家好，我是二哥呀。

我发现很多小伙伴都在寻找这样一个 Agent 工作台，能把 Codex、Claude Code、DeepSeek Harness 接入进来，包括 Antigravity。

尝试了很多个平台后，我觉得 Orca 还不错，目前在 GitHub 上也有 16 万 Star 了，支持 Windows、macOS、Linux 桌面端，以及iOS 和安卓手机端。

以下是我用 Orca 多 bot 群组完成的一个一分钟视频。

【视频录屏】

大家看看怎么样？

零干预零抽卡，就一句提示词，我觉得质量还是非常高的，稍微介入一下我感觉效果应该会更好。

![](https://cdn.paicoding.com/stutymore/sucai-20261207110317.png)

第一次安装后的界面也非常清爽，是我喜欢的风格。左侧把 Bot 和本地项目分成上下两块，中间是会话区，支持 `@` 引用文件和 `/` 调用命令，右侧挂着工作区的文件树。

仔细看最底部的状态栏，还能看到各个 Agent 的剩余额度。

再也不用来回切换 Agent 了啊。

## 01、Orca 的 Bot 群组

这次体验主要以 bot 群组为主。

先创建四个 bot，基本上也是我制作视频的一个工作流，分别是总体规划的一个 bot、生图的一个 bot、写稿子的一个 bot、生成视频的一个 bot。

建好这四个 bot 之后，把它们拉进同一个名为“视频创作”的群组，这样大家就可以共享一个会话和任务面板。

![](https://cdn.paicoding.com/stutymore/sucai-20261207113419.png)

左侧是各个 Bot 和本地仓库，中间是群组对话，右侧会同步展示具体事项的负责人和完成标准。

其实还缺两个 bot，一个是 Claude Code 的校对 bot，一个是帮我选题 Grok bot。这俩之所以没法直接在 Orca 中用，有两个原因。

- Claude Code 我现在用的是虚拟机隔离的一个环境。
- Orca 目前还不支持 Grok bot。

当然了，这个 bot 群组主要是为了方便演示，大家也可以用自己的工作流来替换对应的 bot。

提示词非常简单。

```
@二哥视频创作 你来统筹管理 @生成文稿 @图片生成 @视频生成 这三个 bot，来生成一个一分钟视频，主题是：https://github.com/hypit-ai/hypit 文稿按照口播稿 Skill 来，不用出大纲了，直接出稿子，然后有截图占位符的话用像素风图片生成替换，然后生成官方 logo 的封面图，完事用二哥 Gemini 视频 Skill 生成一分钟视频，给我预览，需要咨询问我的时候你再问我
```

先让二哥视频创作 bot 来统筹管理三个 bot（生成文稿、图片生成、视频生成）。

二哥视频创作 bot、生成文稿 bot、视频生成 bot 我选择的是 Gemini 4 Neon，目前也是我的主力模型。当然你也可以将其配置为 DeepSeek、MiniMax M4、GLM-5.4 等。

图片生成我配置的是 Codex 的 GPT-6.2 Astra。

![](https://cdn.paicoding.com/stutymore/sucai-20261207114300.png)

从配置面板能看到，图标栏把本机检测到的 Claude Code、Codex、DeepSeek、Pi、Antigravity 等 Agent 全部列了出来。选好具体模型后，下方还能调整思考深度和访问权限。

收到通知后，群组 bot 就开始干活了，主要负责创建好任务，并把活派出去。

![](https://cdn.paicoding.com/stutymore/sucai-20261207114407.png)

二哥视频创作 bot 会根据实际的需求安排好进度。

```
主人好，我已经接手统筹 [制作 hypit-ai/hypit 一分钟视频](item:2) 的整体推进，并已将第一阶段任务派发给 生成文稿，要求按口播稿 Skill 跳过大纲直接输出 https://github.com/hypit-ai/hypit 的一分钟完整口播稿。

等 生成文稿 回传稿件路径和截图占位符清单后，我会接着调度 图片生成 完成像素风配图替换、CDN 上传以及官方 Logo 风封面图制作，随后交由 视频生成 使用二哥 Gemini 版视频 Skill 制作一分钟视频并交付预览。推进过程中如果有需要主人拍板确认的事项，我会第一时间来问主人。
```

这样我就可以在一个工作台里完成多个 Agent 的调度。

以前我得在 Antigravity CLI 里生成初稿，然后用 Claude Code 校对稿件，再交给 Codex 一次生成配图和封面图，最后交给 Antigravity 桌面端进行视频的制作。

现在，多个 bot 能在一个对话窗口里协调通信了。

![](https://cdn.paicoding.com/stutymore/sucai-20261207114723.png)

先由口播稿 bot 完成文字稿的创作，标题都准备好了。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115006.png)

然后把图片任务交给图片生成 bot。图片生成 bot 接手后生成好像素风配图，上传到 CDN 并把链接填回稿子，又做好了带有官方 Logo 的封面图，最后把事项标记为已完成。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115056.png)

配图做好后，二哥视频创作 bot 把定稿和素材交给视频生成 bot，让它按二哥 Gemini 版视频 Skill 开始制作。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115154.png)

右侧也可以实时看到各个任务的进度。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115335.png)

看板把任务分成了“需要你”、“等待中”、“已关闭”三个区域。只要最上面显示“暂无事项需要你”，就说明流程还在自动往下走。

OK，视频制作完了，我们预览一下。这一步不用切到外面的浏览器，直接在 Orca 内置的浏览器里分屏查看就行。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115528.png)

视频的质量还挺高。

我突然想到，还得再建一个 bot 专门负责出片。这次我选的是 Pi Agent，模型用的是 DeepSeek-V4.1-Flash-1017。

打开新建 Bot 面板，点左侧 Pi 的图标，就能看到本机 Pi 里已经配好的模型。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115802.png)

出片的步骤是固定的，不需要模型反复推理，交给 Pi 加 DeepSeek 正合适。

创建好之后，把它也拉进视频创作群组。已经建好的群组随时能加新成员，原来的对话也不用重新开始。

![](https://cdn.paicoding.com/stutymore/sucai-20261207115949.png)

现在一共有五个成员。二哥视频创作、生成文稿和视频生成这三个 bot 跑在 Antigravity 上，图片生成 bot 跑在 Codex 上，出片 bot 跑在 Pi 上。三种不同的 Agent 工具，就这样放进了同一个群里。

非常方便，再也不用在多个 Agent 之间来回切换了。

预览没问题后，我在群里发了一句 `@出片 出片吧`，把最后一步交给新成员来完成。

![](https://cdn.paicoding.com/stutymore/sucai-20261207120057.png)

## 02、Orca 的核心功能

除了前面演示的 Bot 群组，我还翻了一遍 Orca 的官方文档和源码，发现它在日常开发和跨设备协作上也有不少实用的功能。

先说大家最关心的订阅问题。Orca 不需要你另外购买套餐，它直接使用你电脑上已经安装并登录好的 Agent 工具。

Orca 能自动识别并一键启动的 Agent 超过 30 种。除了我前面用到的 Antigravity、Codex 和 Pi，还有 Claude Code、DeepSeek Harness、OpenCode、Qoder CLI、Gemini CLI、Qwen Code、Kimi、MiniMax、MiMo Code 等。其他能在终端里运行的 CLI 工具，也都能接进来管理。

Orca 还能监控用量、切换账号。

前面提到的底部状态栏，除了显示各家订阅的剩余额度，还会显示额度重置的倒计时。

![](https://cdn.paicoding.com/stutymore/orca-15-development-workspace-20261207142644-6c4b3cce.png)

交互上，Orca 同时提供了 GUI 和终端，两边可以互相切换。

在 GUI 里，代码改动会显示成 Diff 卡片，图表也能直接渲染出来。Agent 干活的时候，你可以把新消息排队，也可以随时插话（Steer），还可以回到之前的某条消息重新发送（Rewind）。想临时讨论别的问题，可以用 `/fork` 或 `/btw` 开一个支线，主线任务照常执行。

如果你更习惯命令行，可以右键点击标签页，选择“继续在终端运行”，对话记录会带到新开的终端会话里；反过来，也能从终端切回对话界面，之前的上下文不会丢。

![](https://cdn.paicoding.com/stutymore/orca-official-15a-chat-and-terminal-20261207143644-3a78205e.jpg)

左边的 GUI 和右边的终端都显示了同一次地址校验任务的结果。

让几个 Agent 同时改同一个项目时，最头疼的是它们会互相覆盖文件。Orca 会给每个并行任务分配一个独立的 Git Worktree，每个 Agent 只在自己的目录和分支里改代码，互不影响。

工作区里的对话窗口、终端、Diff、Markdown 预览和内置浏览器，都可以拖动分屏。

内置浏览器里还有一个 Design Mode。调整前端页面的样式时，点一下网页上的按钮或模块，它的 HTML、CSS 和选择器就会填进输入框，可以直接发给 Agent；开发手机 App 时，也可以把 iOS Simulator 或 Android 模拟器放在旁边，让 Agent 自己点页面、检查效果。

![](https://cdn.paicoding.com/stutymore/orca-16-cross-device-20261207142644-8ca3dba9.png)

还可以把 Orca 装在一天 Mac Mini 或 Linux 服务器上（运行 `orca serve`），再通过组网工具连过去。这样你手头的工作机休眠后，Agent 还能在远程机器上继续工作。

## 03、Orca 的底层原理

Orca 是怎么把 30 多种不同的 Agent 放进同一套界面的？

多个 Bot 怎么互相发消息，软件重启后对话为什么不会中断？

我翻了 orca 的源码和文档，下面一个个来说。

![](https://cdn.paicoding.com/stutymore/orca-17-host-architecture-20261207142644-32c733ff.png)

先要解决的，是各家 Agent 的交互方式。Claude Code 用的是官方的 Claude Agent SDK，DeepSeek Harness 通过 `dsh --profile acp` 命令走 ACP 协议，Antigravity 用的是 Google 的 agy 命令行，Codex 和 Pi 也各有自己的会话格式。

Orca 在后端加了一层统一的会话适配层，代码主要在 `src/main/acp/` 和 `src/main/native-chat/` 两个目录里。

它给主流 Agent 分别写了适配器（源码里叫 dialect），比如 antigravity-dialect、dsh-dialect、kimi-dialect。适配器通过结构化协议，直接拿到 Agent 的消息、工具调用状态、子 Agent 的进度和审批请求。这些记录会完整保存到硬盘上，所以软件重启后，正在进行的对话还能自动连接上。

如果某个 Agent 还没有适配器，或者会话跑在 SSH、WSL 里，Orca 就改用 node-pty 伪终端模式（相当于在后台模拟一个终端），再把终端的输出整理成 GUI。简单来说，主流 Agent 通过适配器拿到完整的结构化信息，小众工具通过伪终端接入，所以只要能在终端里运行的 Agent，Orca 都能接进来。

Agent 接进来之后，接下来要解决的是多个 Bot 在群组里怎么协作。

每个 Bot 在本机都有一个独立的文件夹，人设和长期记忆分别存在 `SOUL.md` 和 `MEMORY.md` 里；群组里的聊天记录、状态和派发记录，则统一存在本地的 SQLite 数据库里。

![](https://cdn.paicoding.com/stutymore/orca-18-bot-routing-20261207142644-91f718ba.png)

## ending

说说我的真实感受。

以前为了最大程度发挥出不同模型的长处，我写稿的时候会切到 Antigravity，需要作图时会切到 Codex。我这个当老板的反而成了“传话筒”。

![](https://cdn.paicoding.com/stutymore/orca-agent-workbench-20261207144834.png)

Orca 最打动我的地方，是它只做调度这一件事。它只用你现有的订阅和顺手的 Agent，再把多个 Agent 的协作放进了一个工作台里。

我把需求发到群里，Bot 们会自己沟通、写稿、作图和成片。这种不用来回切窗口的感觉，爽。

我们下期见。
