---
title: 刚刚，WorkBuddy 接入 Hy4.1 flash，速度快得离谱啊。
shortTitle: WorkBuddy 实测 Hy4.1 flash
description: 在 WorkBuddy 里实测腾讯混元 Hy4.1 flash，通过 Computer Use 指挥 DeepSeek Harness 完成网页复古桌面验收，手写代码做动画、用 Blender 搭三维山城、做动态 Excel 预算表，并公布 11.89 秒会前核数与七项目并发提速、高缓存命中率的实测 Token 账单。
keywords:
  - WorkBuddy
  - Hy4.1 flash
  - Computer Use
  - Blender
  - Excel
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-24
---

大家好，我是二哥呀。

刚刚，Hy4.1 flash 发布了，公测后的第一时间我就冲过去用 WorkBuddy 猛猛蹬了起来。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-48-workbuddy-menu-20261224124634-b30c392a.jpg)

混元给这个轻量模型的定位是日常干活的主力，不仅速度快，交付质量也高，除了可以帮我们操作电脑，Coding 和 Work，也都可以放心的交给它。

Hy4.1 flash 进一步扩大了后训练规模，还把 WorkBuddy Harness 引入了强化学习训练，在日常工作、前端和电脑操作上都比 Hy4 flash 进步明显。最直观的是 Computer Use，在 OSWorld 2.1 上的任务成功率达到 74.9，比 Hy4 flash 高了 6.8 个百分点。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-02-osworld-20261224124438-09276c9e.png)

为了验证 Hy4.1 flash 的实力，我一共测了 7 个 Case，包括 Computer Use 控制 DeepSeek Harness，Coding 完成 Hy4.1 flash 回到千禧年的自我介绍、水墨小羊和告别 2026 的动画，控制 Blender 完成建筑渲染，Work 场景的 Excel 预算、圣诞树等等。

![七个作品的合集](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-49-showcase-20261224124635-4f94f61c.png)

个个都超出了我的预期。

## 01、Computer Use

AI 时代，想让 Agent 帮我们解放双手，把操作电脑的权限交出去是绕不开的一道坎。

我这次直接让 WorkBuddy 里的 Hy4.1 flash 担任验收负责人，通过 Computer Use 指挥 DeepSeek Harness 开发出了一套复古桌面《星港 98》。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224095620.png)

DeepSeek Harness + DeepSeek-V4.1-Flash-1214 负责 Coding，Hy4.1 flash 靠桌面操作完成派活、跟进、黑盒测试和返工验收。我丢给 WorkBuddy 的提示词很简单。

```
请你担任验收负责人，亲自操作这台 Mac 上的 DeepSeek Harness 桌面应用，和里面的编程助手合作完成一套能玩的网页复古桌面。你负责出需求、跟进、测试和反馈。
```

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224095826.png)

先看最后交付的《星港 98》，塞进了记事本、画板、扫雷和航行手册四个应用，打开就是一股浓烈的 Win98 味道。

<video poster="https://cdn.paicoding.com/stutymore/hy4-1-flash-review-50-harbor-poster-20261224124636-49289620.png" controls playsinline preload="metadata" style="width:100%"><source src="./images/hy4-1-flash-review/13/movie.mp4" type="video/mp4"><source src="https://file+.vscode-resource.vscode-cdn.net/Users/itwanger/Documents/GitHub/toBeBetterJavaer/docs/src/sidebar/itwanger/ai/images/hy4-1-flash-review/13/movie.mp4" type="video/mp4"></video>

第一版交上来后，WorkBuddy 启动独立的浏览器跑完 `38` 项黑盒测试，从窗口拖拽、最小化到记事本持久化全部一次过关。

切到扫雷的边界场景，Hy4.1 flash 立刻揪出了一个藏得很深的计数 bug，十面红旗插满、翻开最后一块安全格并弹出胜利提示后，剩余雷数居然还停在 `10`。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-51-harbor-flags-20261224124637-f33c9e1b.jpg)

Hy4.1 flash 复现问题后，切回同一个 DeepSeek Harness 窗口，发去了一份最小修复单。

DeepSeek Harness 很快就改完重新构建，WorkBuddy 紧接着补跑了 `7` 项专项测试和 `38` 项全量回归，从复现、报修到全部复测通过，前后只用了 `4` 分 `45` 秒。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-52-harbor-feedback-20261224124637-be0ae5af.jpg)

最后验收时，Hy4.1 flash 还写了个只读取界面上可见数字的黑盒求解器，只通过 `25` 次真实的鼠标点击就直接通关。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-53-harbor-check-20261224124639-d2ca0aaa.jpg)

## 02、Coding

接下来，我们来测试 Hy4.1 flash 的 Coding 场景，看看它的实力。

随着 GPT-6.3 Astra 的推出，Coding Video 直接迎来巅峰

所以第二个 Case，我们就让 Hy4.1 flash 回到千禧年，给自己来一段自我介绍，看看纯代码生成视频，它能做到什么程度。

建议大家打开声音，感受一下千禧年的氛围。

<video poster="https://cdn.paicoding.com/stutymore/hy4-1-flash-review-54-y2k-poster-20261224124641-ef453fb3.png" controls playsinline preload="metadata" style="width:100%"><source src="./images/hy4-1-flash-review/03/movie.mp4" type="video/mp4"><source src="https://file+.vscode-resource.vscode-cdn.net/Users/itwanger/Documents/GitHub/toBeBetterJavaer/docs/src/sidebar/itwanger/ai/images/hy4-1-flash-review/03/movie.mp4" type="video/mp4"></video>

哈哈哈，是不是一下子回到了小时候逛电脑城的年代？我给 WorkBuddy 的核心提示词是这样的。

```text
假如 2000 年的地方电视台在放电脑城广告，突然插播一条来自未来的广告，主角就是你自己。请用代码做一段约 19 秒、4:3、有中文口播和音乐的原创短片。第一人称介绍自己，屏幕上的名字必须逐字保留为“Hy4.1 flash”，大小写、空格、小数点都对。怀旧到有点好笑，像有人把一盘珍藏的 VHS 翻出来了。
```

整条短片里，只有配音是我自己的声音复刻，剩下的画面和音频全由 Hy4.1 flash 用代码完成。

它先调用 Blender 渲染出立体的小汽车和老式的显像管电脑，再用 Python 合成画面和金属立体字，连 1999 年风格的铜管、贝斯加鼓点的配乐，也是 Hy4.1 flash 用代码合出来的。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-55-y2k-check-20261224124643-7ddbba33.jpg)

画面节奏和台词严丝合缝。

配音喊到“四十帧，跑一圈”时，小车也正好跑满一圈。Hy4.1 flash 在跑道里让小车每帧转 `9` 度，车头始终顺着椭圆前进，右下角也会准时跳回 `01`。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-56-y2k-track-20261224124644-1d7db64b.png)

我把成片解码后，核对了起点、半圈和满圈这几帧，小车跑完两圈后，中心点偏差不到 `1` 个像素。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224110721.png)

紧接着念到“红、黄、蓝，随您挑”，三辆不同颜色的小车踩着字幕依次弹出，最后定格在“需求一开口，代码跟着走”的复古海报上，整段音画节奏拿捏得很准。

### 水墨小羊

接下来这条 44 秒的贺岁动画，把我们的传统工艺全部展现了出来。

<video poster="https://cdn.paicoding.com/stutymore/hy4-1-flash-review-57-lamb-poster-20261224124646-ec3e0309.png" controls playsinline preload="metadata" style="width:100%"><source src="./images/hy4-1-flash-review/02/movie.mp4" type="video/mp4"><source src="https://file+.vscode-resource.vscode-cdn.net/Users/itwanger/Documents/GitHub/toBeBetterJavaer/docs/src/sidebar/itwanger/ai/images/hy4-1-flash-review/02/movie.mp4" type="video/mp4"></video>

开头，一滴墨落在宣纸上，慢慢晕开，长出卷卷的额毛、弯弯的羊角和脖子上的小金铃，接着变成一只活蹦乱跳的小羊。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224111913.png)

它先跑上书桌，变成一尊彩色的泥塑，再钻进青花瓷瓶的花纹里，从瓶口跳出来时，身后拖着一道金色的线。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-58-lamb-porcelain-20261224124648-c34b1c37.png)

线落到绿色的绸缎上，绣出一朵牡丹，花心透出红光，顺着花瓣的轮廓变成了一张剪纸。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224111944.png)

镜头顺势往上，是满街的花灯。最后毛笔轻轻一点，画面又回到了开头那张宣纸上。提示词如下。

```text
用程序写一段约 40–45 秒、16:9 的原创羊年贺岁动画。开头是暖色案灯下的宣纸，蘸墨的笔尖落下一滴墨，洇成毛茸茸的小羊。它有一撮卷额毛、向后弯的双角、短尾巴、黑眼珠，脖子下一枚小金铃。要让人一眼认出这只羊，换了材质仍是同一个角色。镜头跟着羊跑，笔尖一路追赶。整片最后一个动作要能接回第一帧。
```

虽然整体的效果和 GPT-6.3 Astra 有差距，但我觉得 Hy4.1 flash 已经达到了可用的水平，这是非常值得肯定的。

毕竟这只是一个 flash 模型。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224112041.png)

我是在第一轮的工程代码和配乐的基础上，把参考画面和每一轮的修改意见交给 WorkBuddy，让 Hy4.1 flash 按要求一轮轮把关键镜头打磨的。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-59-lamb-check-20261224124649-e5d09d86.jpg)

花灯游园那个镜头里，提着兔子灯的小姑娘要边走边把灯举起来。

Hy4.1 flash 先在灯杆上定好两只手握的位置，一上一下，再根据肩膀的位置和手臂的长度，倒推出手臂该怎么弯曲，也就是动画里常说的反向运动学（`IK`）。这样不管灯杆怎么晃动，两只手都能正常握在灯杆上。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-60-lamb-light-20261224124651-3250beb1.png)

结尾那一幕，毛笔点在花灯的额头上，把灯点亮。

Hy4.1 flash 先顺着笔尖的运动路线，算出笔尖碰到额头的准确时间，再从这一刻开始，让金色的花纹每隔 `0.22` 秒往外亮一圈。

### 告别 2026

Coding 场景的最后一个 Case，是一段告别 2026 的动画，从头到尾没有一句台词，全靠角色的动作来演绎。

看完整个过程，相信每一个小伙伴的心里都会有不同的感触，又是一年（好好拥抱一下自己吧，犒劳一下自己吧）。

<video poster="https://cdn.paicoding.com/stutymore/hy4-1-flash-review-61-heart-poster-20261224124652-81794d7b.png" controls playsinline preload="metadata" style="width:100%;max-height:78vh"><source src="./images/hy4-1-flash-review/01/movie.mp4" type="video/mp4"><source src="https://file+.vscode-resource.vscode-cdn.net/Users/itwanger/Documents/GitHub/toBeBetterJavaer/docs/src/sidebar/itwanger/ai/images/hy4-1-flash-review/01/movie.mp4" type="video/mp4"></video>

画面左边是 2026，右边是 2027，我的提示词同样很简单，需要靠模型去揣摩，去设计，去用心地感触。

```text
请用代码制作一段 15 秒的原创 9:16 黏土定格短片。无旁白，观众只看动作就能懂。暗处是疲惫的 2026，亮处是刚醒来的 2027。画面只出现这两组年份，分别悬在对应角色头顶留白处。竖直的一线柔光把两个年份隔开，手能越过去。两双手同时托住的瞬间要停一拍。
```

Hy4.1 flash 先把中间那道光放进真实的三维空间里，手臂和红心伸过去时，会自然把光挡住一部分。

接着它让四只手跟着红心一起移动，2027 接住红心，也就接住了下一年的火种。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-62-heart-movement-20261224124654-55f5d26c.png)

我想把交接时挨得太紧的两双手稍微分开一点，就顺口问了一句，是不是得把整段短片全部重新渲染一遍。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-63-heart-check-20261224124656-5c69ffc0.jpg)

Hy4.1 flash 给渲染脚本加了一个 `--partial-range` 参数就直接解决了我的顾虑，先逐帧对比哪些画面真的变了，再把整片的渲染量，砍到只改对应的画面上。

## 03、Blender

这一轮让 Hy4.1 flash 在 Blender 里只写 Python 代码，搭一座精灵山城。先看这段 20 秒的镜头漫游。

<video poster="https://cdn.paicoding.com/stutymore/hy4-1-flash-review-64-valley-poster-20261224124657-a761801d.png" controls playsinline preload="metadata" style="width:100%"><source src="./images/hy4-1-flash-review/06/movie.mp4" type="video/mp4"><source src="https://file+.vscode-resource.vscode-cdn.net/Users/itwanger/Documents/GitHub/toBeBetterJavaer/docs/src/sidebar/itwanger/ai/images/hy4-1-flash-review/06/movie.mp4" type="video/mp4"></video>

虽然和 GPT-6.3 Astra 这种顶级模型仍有差距，但我觉得对于一个 flash 模型来说，已经足够让我惊叹。

没有用任何外部的素材和场景，远处的雪山、瀑布、拱形石桥、主殿，还有崖壁上的红枫和青松，全是 Hy4.1 flash 控制 Blender 然后一步步搭建出来的。核心提示词如下。

```text
请在 Blender 里用 Python 从空场景建一座可以从山谷一直走到露台的精灵城。我要在广角里看见群峰的尺度，推到栏杆边又能辨认几百年间雨水走过石头的路径。以实景摄影的空间与材质为目标。原创地貌、建筑轮廓与构图，勿照搬影视镜头或使用外部模型、贴图、预设场景、MCP。
从三个机位倒推空间：Vista 广角看河道、雾瀑、主殿、石桥与雪岭；Bridge 中景看桥拱受力与水流；Terrace 眼高 1.6 米，沿柱廊露台看近景石栏与远处的同一座桥。
```

镜头先拍全景，扫过整条河谷和瀑布，再到石桥，能看清桥拱和桥身的结构，最后落到对岸的观景露台上。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-65-valley-check-20261224124658-1071b26e.jpg)

镜头移动时，近处的栏杆走得快，远处的桥拱走得慢，远近一下子就有层次感了。

![石砖路、路灯和柱廊一应俱全](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-66-valley-terrace-20261224124700-a38225dc.png)

很多模型做三维场景只顾正面好看，镜头一转就出问题，Hy4.1 flash 这次做得不错，搭出来的是前后都完整的三维空间，转过身来照样经得起细看。

## 04、Work

接下来，我们来测 Work 场景。

刚好今天是平安夜，先送大家一棵用 Excel 拼装的圣诞树。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-67-excel-snow-20261224124701-9c718aca.gif)

整张 Excel 表里没有一张图片、一个图表，也没用 VBA 宏，飘落的雪花和闪烁的彩灯，全是靠普通的单元格、公式和条件格式做出来的。我给的原始提示词如下。

```text
请做一张能在 Excel 里玩的圣诞贺卡，交付可直接打开的“雪夜圣诞树.xlsx”。首屏留一个醒目的“步数”输入格，默认是 0，我只改这一个数，依次输入 1 到 7，再回到 0，每次按回车就能看到下一帧。只用 Excel 原生单元格、公式和条件格式完成画面及变化，不要宏、外部链接、嵌入图片、图表或形状。
```

打开表格，只要改一下左下角的步数，画面就往前走一帧。

这张画背后藏着 `700` 个公式和 `145` 个条件格式。每片雪花都用取余数的公式，算出这一步该落到哪一行，再由条件格式根据数字，把格子涂成浅蓝或深蓝。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-68-excel-snow-check-20261224124702-32f0740e.jpg)

Hy4.1 flash 还在后台用 LibreOffice，把步数从 0 依次改到 7 再改回 0，每一步截一张图，一共八帧，拼成了上面这张循环的动图。

### Excel 预算推演

先说结果。

同一份会前核数任务（开会前把经营数据核对一遍），我在 WorkBuddy 里连开三个新会话，用时的中位数只有 `11.89` 秒。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224114502.png)

三次都是一遍就交出了正确的 CSV，改动 B9 和 B10，预算表能实时重算全年的交付量和目标缺口。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-69-excel-budget-20261224124704-b85bcb5f.png)

这是一家叫澄弧汽车的新能源车企，我给 Hy4.1 flash 准备了两份材料，一份是每季度的经营数据，一份是会议记录。这家公司明年计划交付 28.5 万辆车，按现在的投入只能交付 26.5 万辆，还差 2 万辆。

董事会最多能追加 1.2 亿预算。国内渠道、西欧售后和东南亚销售三个部门，各报了一个提升交付量的方案，分别要 7000 万、5000 万和 6000 万。会前核数的核心提示词如下。

```text
用当前目录《季度经营底表.csv》和《经营会摘记.md》复核 2026 年经营数字，按董事会标准考核。算国内份额时只用同地域、同标准的分子分母。把年度目标平均分成四份，看看哪几个季度的全球交付高于这条参考线。再算 2027 年。新增预算上限不变，哪组项目带来的交付增量最大？以这组为准，如果国内试驾项目只兑现预计增量的 80%，其他项目都如期完成，全年能交付多少、与 2027 目标还差多少？只交一个 UTF-8 的核数.csv。
```

我用同样的提示词和文件，连着新开了三个 WorkBuddy 会话。从提交任务到交回 `核数.csv`，三次耗时分别是 `11.89` 秒、`10.63` 秒和 `17.21` 秒。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-70-excel-budget-check-20261224124705-25694ba4.jpg)

三份文件里的 8 个字段全部对得上。

数目核对完了，开会时老板追问一句，要是国内全部完成、西欧只完成八成，会怎么样？

给 WorkBuddy 补一句需求，让它做一张能现场改参数的预算表。

```text
给两项各一个可改的百分比，限制 0% 到 100%，默认都填 90%。只给增量打折，年底交付、缺口、余款和结论实时联动。
```

从提需求到拿到最终版表格、再验算完，前后一共花了 `8` 分 `27` 秒，直接就能投屏开会。

## 05、速度与成本

在 WorkBuddy 的内部评测里，Hy4.1 flash 的综合得分比 Hy4 flash 高了 6.64 分，任务通过率达到 95.24。和 DeepSeek-V4.1-Flash-1214 相比，两边效果接近，Hy4.1 flash 的平均任务耗时少了约 23%，单任务成本少了约 83%。

![WorkIndex 2.0 得分和单任务成本](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-71-workindex-20261224124706-8f806183.png)

速度上，数千人参与的公测里，从大家自愿反馈的案例来看，Hy4.1 flash 比 Hy4 flash 快了 25%，总 Token 消耗还少了 30% 以上。

模型本身是 MoE 架构，总参数 220B，其中 64B 是 Engram 参数，每个 Token 只激活 12B，上下文窗口 1M。它还内置了一个 0.85B 的小模型 DFly2.1 做投机解码，也就是先让小模型猜几个 Token，再交给大模型一次性验证。不管上下文多长，小模型每猜一个 Token 最多只看约 2K 个位置，所以长对话里也能跑得快。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-28-architecture-20261224124438-31e8ef81.png)

价格方面，Hy4.1 flash 的 API 和 Hy4 flash 同价，输入每百万 Token 0.5 元，输出每百万 Token 2 元，命中缓存每百万 Token 只要 0.02 元。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-29-price-20261224124438-ebadf006.png)

**在 WorkBuddy 里用，限时免费到 2027 年 1 月 31 日**。想接 API 的话，腾讯云 TokenHub、OpenRouter、OpenCode、Hermes Agent 都已经上线了。

权重也开源了，Hy4.1 flash 和 INT4 量化版都放在了 Hugging Face、ModelScope 和 AtomGit 上，协议是 Tencent Hy License，vLLM 和 SGLang 也已经适配好了。

性价比更是高到离谱，七个 Case 一轮轮打磨，累计输入约 3.16 亿 Token，其中约 3.12 亿命中缓存，这部分只花了 6.23 元。再加上没命中缓存的输入和约 171 万输出 Token，总共约 12.09 元。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-30-cost-20261224124438-28cf8dca.png)

离谱。

## ending

大模型卷到今天，大家干活最怕的，还是慢吞吞跑完一大轮，交回来的东西还得自己返工。

这波把 Hy4.1 flash 挂在 WorkBuddy 里当主力，最打动我的就是干活利落。

![](https://cdn.paicoding.com/stutymore/hy4-1-flash-review-20261224121410.png)

以前我总觉得，轻量模型就是旗舰的省钱版，能用就行。

这么多 Case 测下来，我的想法变了。

**天才就是 1% 的灵感，加上 99% 的 Token。**

灵感谁都会有，真正拦住大多数人的，往往是后面那 99%。一个想法要试十遍、改二十轮，每一轮都要等，每一轮都要花钱。

等不起，烧不起，很多好点子就停在了脑子里。

Hy4.1 flash 做的事，就是把这 99% 变快、变便宜。

模型会一代代往前跑，但我们攒了一整年的想法，不该因为等不起、用不起，就留在旧的一年里。

趁着今年的尾巴，在 WorkBuddy 里切到 Hy4.1 flash 试试手，把那堆琐碎的活儿都交给它，把省下来的时间，留给那 1% 的灵感。

我们下期见。
