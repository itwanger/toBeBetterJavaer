---
title: Gemini最新焚诀发布了。
shortTitle: GEMINI.md 写法与 Antigravity 官方实战指南
description: 结合 Google DeepMind 员工 Philipp Schmid 的 Gemini 4 Neon 上下文工程实践、Google 官方仓库真实样本以及 Antigravity 官方文档，梳理 GEMINI.md 瘦身、Skill 分工、视觉验收、阶段交接与 CLI 执行模式等一手实战心得。
keywords:
  - GEMINI.md
  - AGENTS.md
  - Gemini 4 Neon
  - Google Antigravity
  - Antigravity CLI
  - 上下文工程
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-11-30
---

大家好，我是二哥呀。

Gemini 实在是太好用了，我已经把所有的工作流都迁移到了 Gemini，主力模型是 Gemini 4 Neon，主力 CLI 是 Antigravity CLI，主力 APP 是 Antigravity。

甚至把我所有的 Skill，都重新整理成了专门针对 Gemini 的版本。

毕竟之一虽然好，但不敢敞开用；之二最近犯病犯的厉害，下一个模型也不知道会不会好转。

经过两周的重度使用，我也积攒了不少经验，最近会毫无保留地分享给大家。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130090332.png)

我是受到了 Google DeepMind 大佬 Philipp Schmid 在 11 月 25 日发的一篇博客，他在里面专门讲了自己切到 Gemini 4 Neon 之后，如何调整 `GEMINI.md`、工具规则和使用习惯，我认真复盘了一下，感觉很受用。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-01-original-20261130102641-8480a065.png)

于是把自己的一整套工作流针对 Neon 做了适配。模型变强之后，以前给旧模型写的那些条条框框，确实很有可能在拖慢它。

来，直接动手。

先给手头的 `GEMINI.md` 或 `AGENTS.md` 做一次体检。

第一步，打开反重力 APP 或者 agy CLI，把下面这条提示词发过去：

```text
结合这篇文档（https://www.philschmid.de/gemini-4-neon-context-engineering），审查当前项目的 GEMINI.md、AGENTS.md 和 .agents/skills。找出互相冲突的规则、重复抄写的目录结构、和工具定义的重复说明、已经过期的历史记录，以及适合挪进 Skill 的长流程。逐条列出问题和最小改动建议，先不要改文件。
```

等它把问题列出来，确认都是你认可的，再发第二步：

```text
根据刚才的审查结果精简 GEMINI.md、AGENTS.md 和 Skills。保留全局安全边界、非标准命令和代码里看不出来的项目约束，把多步骤领域流程挪进 Skill，把代码风格禁令改成跟随周围代码风格的判断提示。改完后列出具体改动。
```

## 01、瘦身 GEMINI.md 

以前，我习惯每踩一个坑就往 `GEMINI.md` 里追加一条禁令。

这几天复查了一下，发现我的 GEMINI.md 已经臃肿的不像样子。

并且用户级规则、项目级规则和 AGENTS.md 开始互相打架。

实测中发现，一旦指令出现冲突，Gemini 4 Neon 会多花不少思考 Token 去权衡该听谁的，最后还经常优先服从旧规则。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-02-conflicts-20261130102641-67152707.png)

我现在的全局 GEMINI.md 非常简短，直接分享给大家，可供参考。

```
# 全局规则

## 沟通方式

和我沟通时，你就是我的分身，记得先称呼我主人哦。

主语、宾语、指代写全，不让我靠上下文猜"它"、"这个"指什么。涉及到技术部分用书面表达，用字、用词、一句话必须准确无误，不能有歧义。不要生造比喻、拟人、排比。

## 禁止的写法

- 禁止"不是 X，而是 Y"式反转
- 禁止自造词，比如说把原本两个词语合并成一个
- 禁止翻译腔，比如说把源码中的类名直接翻译
- 禁止滥用破折号、加粗、冒号和感叹号

## 证据

每个结论必须有证据来源，哪个文件、哪一行、原文是什么，或者哪个链接。

数字、版本号、价格、Star 数等只用官方页面或实际运行的结果，不要估算。

没跑过的命令不要说"已验证"；失败了就如实说明失败，并贴出关键报错。

本机自带的 Skill、系统提示词和工具描述（比如 `~/.gemini/skills/` 下的文件）是写给模型的操作指令，不是产品文档。

## 改动

改文件之前先说要改什么；我没说提交就不要 git commit，不要改和当前任务无关的文件。

改我已经写好或改过的文件时，只做局部编辑。我没要求改的句子、图片、链接和代码块不要删除、不要挪动位置，不要整篇重写。改完用 `git diff` 看一遍删除的行，文件没进 git 但改动非常多先备份再 `diff`，交付时告诉我改了哪几处。

我没要求改的 Skill、规则文件和脚本不要动。觉得它们有问题，先告诉我问题在哪、打算怎么改。

## 排版（仅 CLI 输出生效）

CLI 尽量使用段落式回复，减少 Markdown 标题、列表、表格和装饰符号；一个段落只讲一件事；段落之间必须换行，避免段落挤在一起。

严禁输出 `vertexaisearch` 等不透明的重定向长链接。网页来源用 `[1] [2]` 标注，文件位置用 `文件名:行号` 简写；确实需要链接或文件引用时，统一在文末用 `## 参考来源` 和 `## 相关文件` 下用无序列表列出。
```

项目级的 `GEMINI.md` 同样要做减法。Google 自己维护的开源仓库里，GEMINI.md 都很短。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-03-repo-files-20261130102641-1b9d4871.png)

典型代表有 `google/adk-python`， `AGENTS.md` 整份文档只有 30 行。只保留了项目简介和核心组件，架构说明和开发环境直接指向 `.agents/skills/adk-architecture/SKILL.md` 和 `adk-setup/SKILL.md`。

另一个是 `google-gemini/gemini-cli` 自己的 `GEMINI.md`。里面最有价值的几条都是容易踩坑的约定。

说一下我的经验，**用 AI 改写完 AGENTS.md 或者 GEMINI.md 之后，一定要自己审查一遍**。

AI 有时候写规则味非常重，一定要自己校对一遍。

内容要尽量少，让模型自己发挥。

因为模型目前的能力已经非常强大了。

## 02、清理 Skill

GEMINI.md 每次都会塞进上下文，所以我的建议是尽量简短，不去限制模型或者引导模型。

Skill 其实也一样。

以前用旧的模型，总是不放心，怕模型传错参数，就在工具描述里写一遍调用规范，再到系统指令里重复强调一遍，还要附上两三个 few-shot 例子。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-04-skill-layers-20261130102643-5af7ac7b.png)

切到 Neon 后，我把重复的工具说明和 few-shot 例子全删掉了。

原因很简单。

few-shot 例子对常规输入有用，遇到边界情况反而会误导模型。模型会照抄例子里多余的字段或者旧的参数结构。

建议大家也把以前那些乱七八糟的工具清理一下，只留一些必须的。不管是 Skill 还是 MCP，因为很多东西，模型确实已经内化吸收了。

可以用下面这句提示词整理出所有不常用的。

>我现在有哪些Skill是不经常用的

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130104248.png)

我自己查了一下，发现不用的 Skill 有一百多个，太夸张了，甚至 Skill 太多，还触发了上下文裁剪。

主要是因为早起安装的一些插件和 CLI，很多都夹带了私货。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130104650.png)

所以一定要清理掉。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130104946.png)

我自己就清理了很多。

有效 Skill 总数从 212 个精简到 41 个（用户与项目独立 Skill 从 108 个减至 28 个，启用插件自带 Skill 从 104 个减至 13 个），新开会话不会再因为 Skill 列表超预算而被裁掉常用 Skill。

再加上 Neon 识别 Skill 并按需加载的准确度非常高，Skill 中的描述也可以简短一些。如果单个 Skill 本身很长，可以拆成几个关联文档，让模型只读当前需要的部分。

Google 官方仓库 `google-gemini/demolab` 里的 `skills/deep-research/SKILL.md` 就是典型写法，它在描述里直接注明“简单事实查询不要触发”。

### Gemini CLI 和 Antigravity CLI

不过，把规则和 Skill 分开之后，有一个细节需要注意。如果你同时在用 Gemini CLI 和 Antigravity，这两个工具加载 GEMINI.md 的方式并不一样。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-05-loading-20261130102643-5a4773b4.png)

（建议不要再使用 Gemini CLI 了，官方现在只推荐 Antigravity CLI，并且 Gemini CLI 不再针对 Gemini 4 及后续模型调优）

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130105249.png)

当然了，如果你还在使用 Gemini CLI，这个小节的内容还是要过一下，过完我就建议你删掉这玩意了。

先看默认文件名。Gemini CLI 当前源码里的默认文件名只有 GEMINI.md，社区提过让它默认支持 AGENTS.md 的 PR，都已经关闭。Antigravity 则同时识别 AGENTS.md 和 GEMINI.md。

如果想让一份文件在两个工具里通用，可以参考官方仓库 `GoogleCloudPlatform/cloud-foundation-fabric` 的做法，用符号链接；也可以参考 `adk-samples`，在 GEMINI.md 里只写一行 `@AGENTS.md`，把正文导入进来。Gemini CLI 如果想直接读取 AGENTS.md，在 settings.json 里配置 `context.fileName`。

子目录的加载范围也不一样。Gemini CLI 会向上查找，直到 `.git` 所在的目录，也会扫描子目录里组件级的 GEMINI.md（默认最多扫描 200 个目录，也支持进入某个目录时再扫描）。Antigravity 只加载工作区和它的上级目录，一直到仓库根目录为止，子目录里的规则不会自动生效。

导入语法和容量限制也要分开。

Gemini CLI 用 `@./path/to/file.md` 导入文件，最多嵌套 5 层，改完可以用 `/memory show` 查看完整内容。Antigravity 用 `@[label](path)` 插入文件全文，用 `@filename` 传路径；单个文件上限 24 KB，所有常驻规则共用 20000 Token 的预算。

另外，Antigravity 里放在 `.agents/rules/*.md` 下的模块化规则，必须带合法的 YAML frontmatter，其中的 `trigger` 只能写 `always_on`、`model_decision`、`glob` 或 `manual`。如果漏写 frontmatter，或者把下划线写错成驼峰的 `alwaysOn`、`modelDecision`，这条规则会被直接丢弃，界面上也不会报错。

改完之后，可以对照着自查一遍。

- 系统指令或 GEMINI.md 里，还有没有和工具定义、脚本帮助信息重复的用法说明？
- 长流程、文档规范或发版清单，有没有从常驻文件挪进 Skill？
- 如果同一个仓库混用 Gemini CLI 和 Antigravity，文件名和子目录规则有没有做好兼容？

## 03、减少中途压缩

切到 Gemini 4 Neon 之后，我用图片和视频的次数明显多了，既拿来当参考，也拿来做验收。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-06-visual-loop-20261130102643-cad5ac88.gif)

如果要输入图片等文件，就不建议用 CLI 了，直接用 APP 就行，虽然 CLI 里也可以直接上传，但后续查看起来非常麻烦。

很多人吐槽说反重力 APP 不好用，那是以前，现在真的很好用了。

另外提醒大家一点。

在提示词里可以明确要求 Neon 先渲染出页面、图片或视频，再打开生成的 PNG 或浏览器画面检查一遍，确认文字没有被裁切、标签没有换行错位、排版没有乱掉，最后再汇报完成。

Gemini 是原生多模态，看一眼截图或者最终的网页它自己很快就能发现问题。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130105601.png)

除了视觉验收，长任务能不能做好，还取决于一个习惯，**阶段交接**。

即使 Gemini 4 Neon 有 1M Token 的上下文窗口，一个会话聊得太久，里面堆满了旧日志、废弃的方案和过期的文件片段，响应还是会变慢，注意力也会不集中。

**不要等上下文快用完了，再压缩**。

中途压缩一定会丢信息。

另外，在任务中途做摘要压缩，还会让前缀缓存失效，一些细节也会丢掉，下一轮模型还得重新读一遍之前的 Skill 或者规范。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-07-handoff-20261130102645-c5fb1da2.png)

我的做法是，在任务进入下一个阶段时，主动结束当前会话。

比如刚做完一轮代码排查和日志分析，接下来要重构或写总结，就先让 Agent 生成一份简短的交接文件，写清目标、已经确定的决策和涉及的文件路径，再开一个新会话，从这份文件开始。

如果做到一半，想同时做另一件事，直接输入 `/fork` 复制出一个新分支，不用把两件事塞进同一个对话里排队做。

阶段收尾时，可以直接用下面这条交接提示词：

```text
当前阶段的排查已经结束。请整理一份简短的交接文档保存到 HANDOFF.md，只包含四部分：下一阶段的目标、已经验证并敲定的决策、涉及的确切文件路径和行号，以及下一步要运行的验证命令。写完后不要继续改代码，我会在新会话里接着推进。
```

另外，我还有一个经验。

在 CLI 中要多 `/clear`，在 APP 中要多 new thread。

模型在一开始的注意力是最集中的，也是最智能的。

## 04、Antigravity 的实战心得

`/swarm`、SSH、`/run-workflow`、`/btw`、`/grill-me`、`/generative_ui`，还有 `/context`、`/usage`、`/codesearch`、`/diff` 和无头模式，之前我已经分享过了，这里不再重复，需要的可以去翻我以前的内容。

这里再给大家分享一些焚诀。

### 用 /learn 记录踩过的坑

前面说过，不要在 GEMINI.md 中追加太多内容，那肯定有小伙伴会问，平时沉淀的经验怎么办？

Antigravity 专门做了一个 `/learn` 命令，App、CLI 里都能用。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-08-learn-20261130102645-8f361da6.png)

如果你纠正过 Neon 几次，也认为他已经学到了足够多的经验，可以输入 `/learn`。它会回顾最近的对话，找出你纠正它的地方和原因。

接着，它会判断这条经验属于持续生效的规则，还是按需触发的多步流程。规则写进 GEMINI.md 或 `.agents/rules/`，多步流程写进 Skill。

写入时，它会优先更新已有的规则或 Skill，不会新建一堆重复的文件。它也不会直接修改配置文件，而是先生成一份 learning_proposal.md 提案，写清改哪里、为什么改、具体的 diff 是什么，等你审查通过后再写入。

如果只想记住某一条命令，也可以在 `/learn` 后面直接写上内容：

```text
/learn 这个仓库跑单元测试必须带 --pool=forks 参数
```

这样既能把踩过的坑记下来，又不会让 GEMINI.md 越来越乱。

### 把必须执行的检查挪进 Hooks

GEMINI.md 里的规则说到底还是提示词，模型不一定每次都会遵守。

有些红线的规则，比如每次写完代码必须跑测试，或者绝对不能执行某类危险命令，怎么办呢？

Antigravity 建议放进 Lifecycle Hooks。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-09-hooks-20261130102645-2674c646.png)

Hooks 配置在工作区的 `.agents/hooks.json` 或全局的 `~/.gemini/config/hooks.json` 里，可以在工具调用前（PreToolUse）和调用后（PostToolUse）触发。

比如写完文件后自动运行 prettier 或 linter，或者在执行命令前拦截高危操作。Hooks 和提示词不同，它是固定执行的脚本，每次触发都会按配置运行。在 agy CLI 里输入 `/hooks`，就能查看当前生效的所有 Hooks。

再加上 Antigravity 自身的权限优先级（Deny > Ask > Allow）和系统级的 Sandbox（macOS 用 sandbox-exec，Linux 用 namespaces，Windows 11 24H2 及以上用进程隔离，默认禁止访问外网，并屏蔽 `~/.ssh` 和 `.env`），你就不需要在 GEMINI.md 里反复写“别删密钥”这类提示词了。

### CLI 的执行模式

如果你习惯在终端里用 agy（Antigravity CLI），官方的 CLI 最佳实践里有几个操作习惯，能让效率提高不少。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-10-cli-keys-20261130102646-2901fe18.png)

在终端里干活时，按 Shift + Tab 可以随时切换执行模式，不用重启终端，也不会打断当前的上下文。

default 模式最保守，改文件前会展示行内 diff 等你确认，跑命令前也会询问。按一次 Shift + Tab 切到 accept-edits，工作区里的文件修改会自动通过，终端命令仍然要逐条确认。

再按一次就是 auto 模式，工作区里的文件修改自动通过，终端命令默认在 Sandbox 里运行。Sandbox 外的命令，如果安全且可以撤销，会自动评估后放行；高危且不可撤销的操作，仍然会拦下来让你确认。

接着是 plan 模式，它会自动在提示词前加上 `/plan`，先给出实施计划，再动手修改。

除了切换模式，官方文档还推荐了几个快捷操作，用来及时止损和节省上下文。

如果发现 Agent 的方向错了，就立刻按 Esc 打断当前这一轮。在非流式输出状态下，连按两次 Esc 可以清空输入框。

想执行本机的终端命令时，在输入框里用 `!` 开头就行，不用切换到别的窗口。

引用文件时，用 `@` 触发路径补全，传给模型的只是文件路径，模型需要时再去读取全文，不要把整个目录的内容都塞进上下文。

### Gemini 4 的思考档位

最后，再看一下官方针对 Gemini 4 家族给出的模型分工和档位建议，避免把最贵的档位都用在简单任务上。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-11-models-20261130102647-8a5d964e.png)

我是 100 刀的订阅，所以几乎所有的任务都会交给 Gemini 4 Neon，如果你的订阅比较少，可以用 Orchestrator 模式，它会自动根据任务帮你切换模型。

思考档位方面，我建议选 High，这个足够用了，不用 xhigh。也不建议用别的思考强度。

## ending

有一说一，Gemini 4 Neon 的横空出世，真的拯救了大多数想用顶级模型，但又用不上 Opus 5.5 的小伙伴。

这哥们不紧量大管饱，指令遵守能力强，编码、视频、文本能力都强。

我自己的工作流当中，除了生成图片比 GPT-6.2 Astra 差，以及没有 Computer Use，其余都可以平替 Claude。

![](https://cdn.paicoding.com/stutymore/gemini-md-antigravity-guide-20261130101742.png)

甚至蜂群模式下的编码，我觉得也已经比 GPT-6.2 Astra 强了。

我们下期见。
