---
title: 反重力（Antigravity）装完必改这6个设置！
shortTitle: 反重力（Antigravity）装完必改这 6 个设置
description: 面向新手的 Google Antigravity（反重力）保姆级初始化配置教程，详细讲解软件工程模式切换、全局 Rules 固定中文回复、Auto 权限预设、外部浏览器与防休眠、Orchestrator 双模型分工以及上下文和额度指示器六个实用设置。
keywords:
  - Google Antigravity
  - 反重力
  - Antigravity教程
  - Gemini 4 Neon
  - Gemini 4 Hydrogen
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-13
---

大家好，我是二哥呀。

最近在后台和星球里问反重力（Google Antigravity，后面简称 agy）的小伙伴越来越多。

好多人兴冲冲装完打开一看，满屏英文直接懵了，刚用两天就踩了一堆坑。有人找不到终端和 Skills 面板，以为自己下错了安装包；有人让 Agent 干个活，每隔十几秒就要点一次确认弹窗；还有人开了会员没跑几个任务，额度就见了底。

这些毛病大多出在默认配置上。反重力这软件更新太快，好多实用开关默认是关着的，或者首次启动时随手一点就进了精简界面。

今天写一篇保姆级的新手教程，手把手带你把刚装完最值得改的 6 个设置调顺手。跟着一步步点完，小白也能舒舒服服开干。

## 01、把界面切到软件工程模式

不少小伙伴装完反重力之后，打开左侧菜单发现找不到终端，也找不到自己刚装好的 Skills（用来给 Agent 扩展特定流程的技能包）。

这是因为官方在 11 月 10 日新推出了一套布局机制。

反重力给个人 Google 账号提供了两套界面布局，分别是 Knowledge Work（知识工作模式）和 Software Engineering（软件工程模式）。

第一次登录时，界面会问你平时主要做什么工作。如果你顺手选了 Knowledge Work、Science、Design 或 Other，软件就会默认把你放进精简的 Knowledge Work 布局里。

【截图：反重力两套界面布局功能展示对比；风格：skill-card；截图目标：展示 Software Engineering 与 Knowledge Work 两种布局下可见面板与隐藏入口的差异；关键词：Software Engineering、Knowledge Work、界面布局】

在 Knowledge Work 布局里，终端面板、Git 分支切换、代码差异审查都会被隐藏起来。就连你点开左侧栏的 Customizations（自定义中心）查看已安装内容，列表里也只显示 Plugins（插件），装好的 Skills、Rules 和 MCP 服务全都看不见。

它们在后台依然生效，可你想检查有没有加载成功、想临时关掉某一条规则，在界面上根本找不着入口。不管你平时是写代码还是处理文档，装完之后我都建议先把布局切到 Software Engineering。

具体操作很简单，顺便带你认一下反重力的设置入口。

按下快捷键 `Cmd + ,`（Windows 和 Linux 按 `Ctrl + ,`），或者直接点左侧栏最底部的 Settings，就能打开设置面板。如果当前正好打开着某个具体项目，点进去默认显示的是项目设置，记得在设置左侧切回全局的 General（常规）页。

【截图：Settings General 页面的 Interface Layout 选项；风格：checklist-card；截图目标：标出 Settings > General > Interface Layout 位置及 Software Engineering 选中状态；关键词：Settings、General、Interface Layout】

进入 Settings > General，往下找到 Interface Layout，直接选中 Software Engineering 就行。

切完不用重启软件，界面会立刻刷新，终端入口、Git 控制栏以及完整的 Skills 和 Rules 列表都会马上出来。如果你使用的是企业版账号，官方默认锁定 Software Engineering 布局，设置里看不到这个选项，直接跳过这一步就好。

顺便多提一句，反重力在 `v2.39.0` 加入了设置搜索功能。后面几个步骤如果英文看着眼花，按 `Option + Cmd + ,`（Windows 和 Linux 按 `Ctrl + Alt + ,`）或者直接在设置侧边栏的搜索框里敲英文关键词，就能一步跳到对应的那一行。

## 02、不装汉化包，用全局 Rules 固定中文回复

很多新手看到全英文界面，第一反应是去网上搜第三方汉化包，或者照着脚本给安装包打补丁。

我强烈不建议这么干。

反重力目前迭代频率很高，几乎每周都在发新版本。第三方汉化包大多要替换客户端底层的资源文件，官方一推送更新，汉化补丁轻则直接失效，重则导致界面白屏或按钮错位。

更实际的一点是，界面上的英文选项看熟了就那么十几个固定词。一旦装了第三方汉化，按钮名字被翻译得五花八门，你后面再看官方说明或者照着教程找路径，反而对不上号。日常使用中，我们更在意的是让 Agent 用中文和你交流、写方案、解释报错。

【截图：全局 Rules 加载与多项目生效示意；风格：three-layer；截图目标：说明全局规则文件与项目级规则的叠加方式及自动注入流程；关键词：全局 Rules、GEMINI.md、中文回复】

要实现这一点，用反重力自带的全局 Rules（规则）就够了。你可以把 Rules 理解成给 Agent 写的长期要求，写好之后，以后不管你新建哪个项目、开哪个对话，Agent 都会自动照着执行，不用每次都在输入框里重新嘱咐一遍。

全局规则支持直接写在用户主目录下的 `~/.gemini/GEMINI.md` 文件里（Windows 用户对应用户目录下的 `.gemini\GEMINI.md`）。

小白如果觉得手动找隐藏文件夹太麻烦，干脆让反重力自己帮你写。随便新建一个对话，把下面这段提示词复制进去发给它：

```text
请检查我本机的全局规则文件 ~/.gemini/GEMINI.md。如果文件不存在就帮我新建；如果已经存在，就在末尾追加一条规则，不要改动我原有内容。追加的内容是：默认使用简体中文回复我；提到软件里的英文按钮或菜单名称时，保留英文原名方便我对照查找。改完后告诉我文件路径。
```

它跑完之后，你打开 `~/.gemini/GEMINI.md` 看一眼，里面加上类似下面这两行就妥了：

```markdown
# 回复语言
- 默认使用简体中文回复。
- 提到软件里的按钮或菜单名称时，保留英文原名，方便对照界面查找。
```

怎么确认这条全局规则已经生效了？

点左侧栏的 Customizations，切到 Installed（已安装）标签页，展开 Skills & Rules，在筛选菜单里选 Rules。能看到全局的 `GEMINI.md` 出现在列表里，就说明配置成功了。

【截图：Customizations 页面查看已加载的全局 Rules；风格：checklist-card；截图目标：展示在 Customizations > Installed > Skills & Rules 中确认全局规则生效的路径；关键词：Customizations、Skills & Rules、GEMINI.md】

前面第一项让你切回 Software Engineering 模式，在这里就派上用场了，在精简模式里这个列表默认是藏起来的。另外记住一点，全局规则写这一两条核心要求就够，保持精简，别往里堆一堆客套话。

## 03、检查权限预设，把默认档改成 Auto

刚上手反重力干活，最容易让人烦躁的就是弹窗不断。

让 Agent 装个依赖要弹窗问你，跑一下测试脚本要弹窗问你，查看一下项目日志还要弹窗问你。你本来想让 AI 替自己干活，结果自己成了坐在电脑前专门点同意的审批员。

先交代一个小概念，方便小白看懂后面的选项。反重力执行终端命令时会用到终端沙箱（Sandbox），你可以把它理解成给命令划出的安全隔离区，默认只能在当前项目目录里操作，也不能随便联网。

为了让大家更方便地控制 Agent 的操作范围，反重力在 `v2.39.0` 把权限预设精简成了三档，分别是 Request Review、Auto 和 Turbo：

- Request Review：电脑支持终端沙箱时，沙箱内的命令自动跑，需要出沙箱或联网的操作会弹窗问你；不支持沙箱时，每条命令都会弹窗确认。
- Auto：同样默认在沙箱里跑命令，遇到需要出沙箱的操作时，反重力会自动评估风险。安全且可逆的操作直接放行，删文件、改系统配置这类高风险操作依然会暂停等你审批。
- Turbo：直接关闭终端沙箱，几乎放行所有命令和全盘文件读写，风险过高，新手日常千万别开这一档。

【截图：Request Review、Auto、Turbo 三档权限对比卡片；风格：data-board；截图目标：直观对比三档预设在终端沙箱、命令审批和适用场景上的区别；关键词：Request Review、Auto、Turbo】

官方文档目前标注的默认档位是 Request Review，但反重力核心团队成员在某知名社区的发帖回复里提到，部分新安装的用户默认已经是 Auto 了。两边的说法对不上，所以我建议你先自己点开看一下当前停在哪一档。

如果界面上选的还是 Request Review，就把它改成 Auto。按反重力团队成员公开分享的数据，切到 Auto 之后，不必要的确认弹窗能减少 `50%`，干活的连贯度会好很多。

修改路径有两种，都很顺手。

想一次性对所有项目生效，打开 Settings > General > Global Permissions > Permission Preset（如果你的账号开启了远程 Agent 功能，对应入口是 Permissions > This Computer），选中 Auto 就行。

【截图：Settings 与输入框快捷切换 Permission Preset 的入口；风格：checklist-card；截图目标：标出全局权限预设菜单以及对话输入框下方快捷权限选择器位置；关键词：Global Permissions、Permission Preset、Auto】

如果平时干活时想临时换一档，不用再进设置页，直接在对话输入框下方点开权限选择器，就能随时切换。

这里补充一个硬件和账号前提。Auto 模式依赖系统的终端沙箱，macOS、Linux 以及较新的 Windows 11 都能正常开启；老版本的 Windows 10 或部分屏蔽了隔离环境的容器里，设置中会隐藏 Auto 选项。另外，商业版和企业版账号目前也还没开放 Auto 预设。

## 04、链接改用外部浏览器，顺手打开防休眠

除了前面几项核心配置，还有两处平时不起眼的小开关，调完之后顺手很多。

先说第一个，把对话里的网页链接改用外部浏览器打开。

反重力在 `v2.30.0` 之后内置了一款侧边栏浏览器（Built-in Browser）。让 Agent 自己打开本地网页做视觉验收时，内置浏览器确实省心。可当你自己在对话里点开一篇参考文档、一个 GitHub 仓库或者接口页面时，它默认也会挤在右侧那个小窗口里打开。

内置浏览器用的是独立的账号环境，你平时在 Chrome 或 Edge 里登录好的站点、收藏夹、翻译插件全都不在，看长页面也施展不开。

改法只需要点三下。打开 Settings > Browser，在 Built-in browser 分组下找到 Open Links In，把默认的 Built-in Browser 改成 External Browser。

【截图：Settings Browser 页面修改 Open Links In 为 External Browser；风格：checklist-card；截图目标：标出 Settings > Browser 下的 Open Links In 下拉选项与 External Browser 设置；关键词：Browser、Open Links In、External Browser】

放心，改完这个选项，只是你手动点击对话里的链接时会调用电脑的默认浏览器。Agent 自己执行网页测试任务时，依然会正常使用内置浏览器，两边互不耽误。

再说第二个，顺手把防休眠开关打开。

用反重力跑大型重构、批量检查代码或者跑完整套测试，动辄需要十几分钟。很多人下达任务后起身倒杯水或者去吃个午饭，电脑过了几分钟自动息屏休眠，网络一断，正在跑的本地 Agent 就会跟着中断。如果你还开了远程控制（Remote Control），想拿手机在外面盯着进度，电脑一休眠更是直接连不上。

打开 Settings > Application，找到防休眠开关（Prevent sleep，部分版本也叫 Keep computer awake），把它打开就行。平时需要关掉主窗口后继续跑后台任务的话，这一页里的后台运行开关也可以顺手检查一下。

【截图：Settings Application 页面的防休眠与后台运行设置；风格：checklist-card；截图目标：标出 Settings > Application 中 Prevent sleep 开关的位置及笔记本省电提醒；关键词：Application、Prevent sleep、防休眠】

给笔记本用户留一个避坑提醒。插着电源干活时开着防休眠很省心，但当你准备合上盖子塞进背包带走，或者晚上准备关掉电脑休息时，记得按 `Cmd + Q`（Windows 在系统托盘里点退出）把反重力完整退掉。不然应用在后台会一直阻止系统进入休眠，放到包里电量掉得很快，机身也容易发烫。

## 05、开启 Orchestrator，用 Neon 规划、Hydrogen 执行

这一条是给开了 Google AI Pro 或 Google AI Ultra 订阅的小伙伴准备的省额度技巧。

刚开通会员的新手，很容易在模型选择上踩坑。要么全程挂着高阶模型，连改两行配置、搜几个文件、跑一遍脚本都在烧主力额度，活干到一半，5 小时滚动额度先用光了；要么为了省额度全程挂着轻量的 Gemini 4 Hydrogen，碰到稍微复杂点的多文件改动，方案又容易考虑不周。

反重力内置了一个叫 Orchestrator（编排模式）的功能，专门用来让这两个模型配合着干活。

它的工作方式是在同一次任务里安排两个模型接力协作：

- Orchestrator Model（规划模型）：接到任务后先只读翻看代码和文档，把模糊的地方理清楚，写出一份具体的执行方案；如果只是问问题、不需要改文件，规划模型就会直接作答。
- Executor Model（执行模型）：按方案去搜文件、改代码、跑编译和测试。如果执行时连续报错或遇到方案没覆盖的新状况，控制权会退回给规划模型重新调整，再交回来接着干。

【截图：Orchestrator 模式中 Neon 规划与 Hydrogen 执行的接力流程；风格：swimlane；截图目标：展示规划模型出方案、执行模型落地改代码、遇阻回退重规划的闭环协作；关键词：Orchestrator、Gemini 4 Neon、Gemini 4 Hydrogen】

这套组合怎么配最顺手？

打开 Settings > Models > Orchestrator Settings。把负责规划的 Orchestrator Model 选成 Gemini 4 Neon，把负责干活的 Executor Model 选成 Gemini 4 Hydrogen。

至于旁边的思考深度（Thinking level），反重力官方团队成员在某知名社区分享过自己的日常配置，他用的就是 Gemini 4 Neon High 配 Gemini 4 Hydrogen High。社区里不少开发者也实测反馈过，Google AI Pro 用户按 Neon 规划、Hydrogen 执行来配，额度比全程单跑大尺寸模型耐用得多，执行速度也快了一截。

【截图：Settings Models 下的 Orchestrator Settings 配置面板；风格：checklist-card；截图目标：标出 Orchestrator Model 选 Gemini 4 Neon、Executor Model 选 Gemini 4 Hydrogen 及思考深度选项；关键词：Models、Orchestrator Settings、Thinking level】

配好默认组合之后，别忘了去对话里把它选上。回到主会话界面，点开输入框下方的模型选择器，直接点选 Orchestrator。

点中之后，输入框下方会显示你刚配好的默认规划模型名称。以后只要选着 Orchestrator，规划和执行的切换就全由软件自动完成，不用你手动来回切模型。如果某一次复杂任务想临时换别的规划模型，把鼠标悬停在 Orchestrator 上就能只针对当前会话单独调整。

顺带交代一下门槛。自定义 Orchestrator Settings 需要个人版 Google AI Pro 或 Google AI Ultra 订阅。

免费版和 Google AI Plus 用户暂时用不了这个选项，直接用默认的 Gemini 4 Hydrogen 就好；企业版用户开启 Orchestrator 时固定为 Gemini 4 Carbon 配 Gemini 4 Hydrogen，界面里不会显示自定义配置。

## 06、打开上下文和额度指示器

最后一个设置，是官方在 12 月 8 日刚刚上线的新开关。它默认处于关闭状态，很多老用户都没注意，我建议新手装完第一天就打开。

用 AI Agent 干活久了，经常会遇到这样的场面。聊着聊着发现回复质量开始下降，翻半天才意识到当前会话的上下文早就塞爆了；又或者任务跑到一半，额度突然见底被迫中断。

打开上下文和额度指示器（Context and quota indicator）之后，这两件事都能随时看得一清二楚。

打开 Settings > Appearance（外观），往下滚动展开 Advanced Settings（高级设置）。在 Chat Layout 这一栏下面，找到 Context and quota indicator，把开关打开。

【截图：Settings Appearance 高级设置中开启 Context and quota indicator；风格：checklist-card；截图目标：标出 Settings > Appearance > Advanced Settings > Chat Layout 下的开关位置；关键词：Appearance、Advanced Settings、Context and quota indicator】

打开之后回到对话界面，只要当前会话里模型回复过至少一条消息，发送按钮旁边就会多出一个圆形的进度环。

平时不用刻意去点它，干你的活就行。当这个对话的上下文窗口占用达到 `80%` 及以上时，圆环会自动变成警告色提醒你。

点开这个圆环，会弹出一个很实用的状态面板，分成上下两块：

- Context Window（上下文窗口）：展示当前占用的百分比、具体 Token 数量和分段进度条，清清楚楚列出指令和工具（Instructions and tools）、对话记录（Conversation）和剩余空间（Free）各占了多少。
- Usage（额度状态）：直接展示各个模型分组的剩余额度，比如 5 小时滚动额度和每周额度的剩余情况，不用再专门跑去设置页查。

【截图：发送按钮旁的进度环及点开后的上下文与额度面板；风格：data-board；截图目标：展示进度环位置、三段式 Token 占用分布以及模型剩余额度视图；关键词：Context Window、Usage、80% 警告】

反重力团队成员在某知名社区上线这个开关时说过，这是大家催了很久的功能，同时他也留了一句挺实在的提醒。

上下文窗口撑得越大，并不代表模型的输出效果越好。每次发新消息都要把前面一大堆历史记录重新算一遍，只会把你的额度消耗得更快。

所以平时养成一个顺手的习惯就行。看到这个圆环快到 `80%` 变色了，或者手头这件任务已经告一段落、准备做下一件事时，顺手新开一个对话，或者敲一下 `/compact` 压缩一下历史记录。这样回答稳得住，额度也能省下来不少。

同样补一句适用范围，这个开关面向个人 Google 账号开放，商业版和企业版账号界面里暂不显示。

## ending

很多人上手一款新的 AI 工具，总觉得别扭，往往就卡在刚装完的头十分钟。

像这次新上的上下文和额度指示器，还有把 Neon 和 Hydrogen 搭在一起用的 Orchestrator，装完顺手调一下，日常用起来的体验差了一大截。

花五分钟把这几处调顺手，后面就可以专心让反重力替你干活了。

我们下期见。
