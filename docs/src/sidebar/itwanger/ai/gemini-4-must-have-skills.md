---
title: 官方点名，Gemini 的 4 个神级 Skill。
shortTitle: Gemini 必装的 4 个官方 Skill 深度实测
description: 深度拆解 Google 官方开源的 4 个必装 Agent Skill（gemini-frontend-design、deep-research、modern-web-guidance、gemini-api-dev），结合源码机制、官方评测数据与真实踩坑点，附 Antigravity、Claude Code、Codex 与 Qoder 一键安装指南。
keywords:
  - Gemini
  - Agent Skills
  - gemini-frontend-design
  - deep-research
  - modern-web-guidance
  - gemini-api-dev
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-08
---

大家好，我是二哥呀。

相信很多小伙伴已经把 Gemini 4 Neon 和 Antigravity 作为主力模型和主力 Agent 来用了。

反正我自己就是这样。

在用不上之一的情况下，这绝对就是目前的最优解。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208135834.png)

虽然说模型的升级迭代已经在不断内化 Skill，但就目前我自己的使用经验来看，这四个官方点名的 Skill 仍然值得安排上。

- gemini-frontend-design，页面审美、版式、配色、配图、动效
- deep-research，并行子 Agent 查资料，写带出处的报告
- modern-web-guidance，浏览器原生新特性的写法和兼容数据
- gemini-api-dev，调用 Gemini API 时用对模型和 SDK

当然你也可以将其应用到 Claude Code、Codex、Qoder 或者 Pi Agent 上。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208140042.png)

做出的页面审美真的能上升到一个新的台阶。

我关注了不少 Gemini 官方的博主，他们确实也在强烈推荐这几个 Skill，其中 gemini-frontend-design 还会在必要的时刻调用 Nano Banana 进行生图。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208145100.png)

单凭这一点，这个 Skill 就值得装。

>Nano Banana 2 : Used by the generative image tool when the agent produces a UI mockup, generates images to populate a web page or application, creates system or architecture diagrams, or performs other generative image tasks

换句话说，在 Antigravity 中安装 gemini-frontend-design 后，模型在需要配图的时候会自动调用内置的生图工具（由 Nano Banana 2 驱动）生成本地配图，而不是靠手写矢量的简笔画凑数。

所以下面你会看到有和没有这个 Skill，前后的巨大差别。

## 01、gemini-frontend-design

`gemini-frontend-design` 出自 Google Gemini 团队开源的 `google-gemini/demolab` 仓库（目前已有 5113 个 Star，采用 Apache 2.0 协议），专门用来纠正 Gemini 4 写前端时的固定审美习惯。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208142800.png)

官方在 Gemini 4 上做过用户盲测，装上这个 Skill 后，对比不装时的偏好率是 67%，对比市面上流行的第三方前端设计 Skill，偏好率达到 75%。

![左边是没有 gemini-frontend-design Skill 情况下的产物，右边有](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208141207.png)

我选了三个风格完全不同的页面，都要求只用 HTML、CSS 和 JavaScript，提示词里也不提 Skill 的名字。

对比也非常明显，左边很明显有 AI 味，右边就很干净，很舒服。

再来看一组非常直观的对比图，上面一排是没装 Skill 的结果，下面一排是装了 `gemini-frontend-design` 的结果。

![](https://cdn.paicoding.com/stutymore/gemini-skills-01-luoyang-frontend-20261208114032-f05fcb65.gif)

不用文字解释，一眼就能看出差距，这也是 4 个 Skill 里效果最明显的一个。

没装 Skill 的三个页面，几乎是同一套 AI 模板。人文单页用了暗褐色背景，标题上方顶着一个圆角胶囊样式的小标签，左右五五分栏，配了简笔画风格的矢量图，下面是三个胶囊按钮和四列数据条。

装上 `gemini-frontend-design` 之后，三个页面的风格按各自的业务区分开了。

人文单页的首屏直接铺满一张蓝调的龙门石窟夜景，左下角是“洛阳”两个大字和一个直角按钮，顶部的胶囊标签和底部的数据条都去掉了。它还自动调用生图能力，生成了 8 张配图（龙门石窟夜景、白马寺、洛邑古城、应天门、牛肉汤、不翻汤、水席）。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208141605.png)

代码写完还不算结束，最后一步是强制做整页的视觉验收。

只要环境里有浏览器截图工具，Agent 就必须启动本地服务，把首屏、往下滚动后的区域，以及 390×844 的手机端页面都截下来检查。

![](https://cdn.paicoding.com/stutymore/gemini-skills-02-frontend-checklist-20261208114032-0e284dea.png)

安装只要一行命令，Claude Code、Codex、Qoder 等支持开放 Skill 标准的工具都能直接装。

```bash
npx skills add google-gemini/demolab --skill gemini-frontend-design
```

如果你用的是 Antigravity，可以通过 AGY CLI 把整个 demolab 仓库当作插件一次装齐。

```bash
agy plugin install https://github.com/google-gemini/demolab
```

## 02、deep-research

`deep-research` 同样出自 demolab 仓库，整个 `SKILL.md` 只有 21 行，正文只有 5 条规则。官方在 README 里给出的盲测数据是，超过 90% 的评审更喜欢装了这个 Skill 写出来的调研报告。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208142415.png)

我让它调研“Google Gemini（应用、CLI 与 AI Studio）和 Antigravity 的区别”，要求覆盖产品定位、权限机制、上下文窗口，并且附上原文出处。

装了 Skill 后会同时启动 3 个 `research` Sub-agent，分头去查。

最后的报告收集了 61 条官方一手链接（没装的是 46 条），还发现了一处文档矛盾，Antigravity 文档给 Gemini 4 Neon 标的是 512K 上下文窗口，API 文档标的却是 1M。没装的那组没有发现这个问题。

![](https://cdn.paicoding.com/stutymore/gemini-skills-03-research-lanes-20261208114032-606f4455.png)

当然，代价是更慢，也更费 Token。

没装 Skill 跑了 8 分多钟，消耗约 20 万非缓存 Token；装了之后跑了将近 14 分钟，消耗了约 28 万。所以简单的事实查询还是不要用，官方也是这么建议的。

5 条规则里，我最喜欢止损这一条。主 Agent 收到哪个 Sub-agent 的结果，就先读哪个。如果大部分都交了，只剩某一个卡在加载慢的网页上，就直接取消它，接着往下走。实测中它就真的停掉了一个卡住的 Sub-agent，剩下的由主 Agent 自己补查。

注意别把它和 Gemini API 里云端托管的 `deep-research-preview-04-2026` 混淆，这个 Skill 是在你本地的 Agent 里跑的，要求宿主支持并发运行 Sub-agent。Antigravity、Claude Code 和 Codex 都支持，不支持的会退回单线程，一个接一个地搜。

如果前面已经装过 demolab，这一步可以跳过。

```bash
npx skills add google-gemini/demolab --skill deep-research
```

## 03、modern-web-guidance

大模型的训练语料里有大量老旧的前端代码。让它写弹窗、浮层这类交互，很容易引入一堆第三方库，或者用 `div` 拼出一个假弹窗。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208143017.png)

其实浏览器早就原生支持 `<dialog>`、Popover API、Anchor Positioning 这些能力了。

`modern-web-guidance` 是这 4 个 Skill 里 Star 数最高的，目前已有 29593 个 Star，由 Google Chrome、Microsoft Edge、Mozilla Firefox 和 MDN 团队一起维护。

我在一个静态页面上让两组各加三个交互功能，景点详情弹窗、窄屏导航抽屉和美食信息浮层，都不许用第三方库。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208143124.png)

说实话，Gemini 4 Neon 不装 Skill 也已经会用 `<dialog>` 和 `popover` 了。但用官方的 `legacy-scan` 命令一扫，没装的那组还是被扫出 1 处过时写法，它在实现点击弹窗外部关闭时，没有先检测浏览器是否支持原生的 `closedBy` 属性。

装了 Skill 的那组，写代码前自动查了 7 次官方指南，补上了这个检测，38 项检测规则全部通过。

![](https://cdn.paicoding.com/stutymore/gemini-skills-04-web-evals-20261208114034-ba41dd6a.png)

它的设计也很巧妙。Skill 一共收录了 280 项 Web 平台特性和 210 份开发指南，但常驻在上下文里的 `SKILL.md` 只有大约 205 个 Token。Agent 要写前端时，先用几个关键词检索，再按需拉取对应的指南，上下文就不会被撑爆。

![](https://cdn.paicoding.com/stutymore/gemini-skills-05-web-architecture-20261208114034-6b7819c9.png)

官方还公开了评测结果，在 229 个真实任务上，几个主流 Agent 装了 Skill 后，通过率都大幅提升。

- `antigravity_cli (gemini-4-argon)`：从 55% 提升到 98%。
- `claude_code (opus-5-5)`：从 54% 提升到 93%。
- `codex_cli (gpt-6.1-sol)`：从 49% 提升到 85%。

代价同样是更慢。我这组任务的耗时从 3 分半延长到 8 分钟左右，非缓存 Token 从约 8.5 万涨到约 18 万。

![](https://cdn.paicoding.com/stutymore/modern-web-guidance-gemini-skill-01-benchmark-20261201095717-d41fb416.png)

它要求本机装有 Node.js 22 及以上版本，第一次运行时要联网拉取 npm 包。官方 CLI 默认开启了匿名遥测，介意的话，安装时加上 `--telemetry=false` 就能关掉。用 Claude Code 的话，别从内置的 `claude-plugins-official` 市场装，那里的版本已经停在 v0.0.194 了，改用官方自己的插件源。

```bash
# 官方交互式向导（顺手关闭匿名遥测）
npx modern-web-guidance@latest install --telemetry=false

# 通用 skills CLI 安装
npx skills add GoogleChrome/modern-web-guidance

# Antigravity 插件安装
agy plugin install https://github.com/GoogleChrome/modern-web-guidance
```

不安装也可以先拿手头的老项目扫一遍，看看有哪些过时的写法。

```bash
npx modern-web-guidance@latest legacy-scan .
```

## 04、gemini-api-dev

`gemini-api-dev` 出自 `google-gemini/gemini-skills` 仓库（目前有 5148 个 Star）。官方博客公布的数据是，装上这个 Skill 后，Agent 写出符合最佳实践的 Gemini API 代码，准确率在 Gemini 3.1 Pro 上能达到 96%。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208143449.png)

我让两组各写一个 Python 命令行脚本，先读取一份《洛阳旅游攻略》PDF 生成 JSON 摘要，再支持多轮流式追问。

没装 Skill 的那组搜了 9 次网页，也选对了新包和模型，但还在用旧的对话写法，自己拼接历史消息。装了 Skill 的那组直接查了 27 次官方文档，用上了新一代的 Interactions API，对话上下文交给服务端保存，依赖版本也锁定了。两组耗时差不多，都是 3 分钟出头。

![](https://cdn.paicoding.com/stutymore/gemini-skills-06-api-comparison-20261208114034-4fc903bb.gif)

这个 Skill 的思路是这样的。`SKILL.md` 开头就告诉模型“你的知识已经过时了”，然后列出必须使用的 SDK 版本和当前在用的模型 ID，并且禁用 `gemini-1.5-*`、`gemini-2.0-*` 和 `gemini-2.5-*` 这些旧模型。

它没有把所有 API 参数都写进本地文件，而是在底部列了 50 多篇在线文档的链接，要求 Agent 写代码前先拉取对应的文档核对。这样官方下周再加新参数，Agent 写出来的代码也不会过时。

![](https://cdn.paicoding.com/stutymore/gemini-skills-07-api-docs-20261208114102-72e1b770.png)

需要注意的是，Interactions API 默认会在服务端保存会话，有合规要求的话，需要手动把 `store` 设为 `False`。

Antigravity 默认已经内置了这个插件包，其他 Agent 同样一行命令就能装。

```bash
# 通用 skills CLI 安装
npx skills add google-gemini/gemini-skills --skill gemini-api-dev

# Antigravity 插件安装
agy plugin install https://github.com/google-gemini/gemini-skills
```

写官网、管理后台这类页面时，可以把 `gemini-frontend-design` 和 `modern-web-guidance` 一起装上，前者管外观，后者管代码写法。我实测时两个同时开启，Agent 会先读前者定视觉方向，再读后者补规范，两者不会冲突。

做技术选型或者接入新的 Gemini 能力时，先用 `deep-research` 查清楚官方文档和价格，方案定了再交给 `gemini-api-dev` 写接入代码。

![](https://cdn.paicoding.com/stutymore/gemini-skills-08-four-skill-routes-20261208114103-68ff0016.png)

## ending

读完这几个 Skill 的源码，我最大的感受是克制。`deep-research` 只有 21 行，`modern-web-guidance` 常驻上下文的部分只有 205 个 Token。

![](https://cdn.paicoding.com/stutymore/gemini-skills-09-skill-design-20261208114103-746b20f2.png)

我们自己在写 Skill 的时候也要按照这个逻辑来，每次模型有大版本的升级，Skill 一定要及时更新。

其他三个装不装无所谓，但 gemini-frontend-design 这个是必须要装上的，出来的前端效果是真的不一样。

![](https://cdn.paicoding.com/stutymore/gemini-4-must-have-skills-20261208143931.png)

我马上要做视频了，我打算看看视频这块会不会起效，毕竟我的视频也是通过代码 Vibe 的。

大家等我结果。

我们下期见。
