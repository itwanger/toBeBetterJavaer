---
title: 手机遥控 WorkBuddy，丝滑。
shortTitle: ToDesk 远程操控 AI Agent 实战
description: 深度拆解 ToDesk 在 AI Coding 与终端 Agent 场景下的高阶远程工作流，对比 SSH、Agent 自带 Remote Control 与全桌面远控的边界，覆盖远程终端、移动端快捷键、小窗盯进度、同账号免密与二次验证、ZeroSync 低延迟传输、ZSTD 碎文件压缩、终端语音输入及版本选型。
keywords:
  - ToDesk
  - 远程控制
  - 远程办公
  - AI Coding
  - 终端 CMD
  - Antigravity
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-11-26
---

标题 2：ToDesk 这个终端神器，让我可以在手机上无痛遥控 Gemini 桌面端



大家好，我是二哥呀。

我一直想找这么一款软件，通过它，我可以用手机遥控我的电脑，操作我电脑上的任意一款软件，比如说 Gemini 桌面端（或者叫 Antigravity，简称 agy 或者反重力），比如说 Codex，再比如说 DeepSeek Harness。

终于。

踏破铁鞋无觅处，我找到了。

有请我们今天的主角 ToDesk。

你看，我现在登录了桌面端的 ToDesk，我就可以在手机端遥控我整个电脑上的所有软件了。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-01-device-list-redacted-20261126193922-7db3b840.png)

注意看，我手机上看到的桌面和我电脑上的桌面是完全一样的。

这是手机端。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-20261201162848.png)

这是电脑端。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-03-desktop-session-redacted-20261126193924-149b9a58.png)

不仅如此，如果我授权了声音、键鼠、文件、摄像头等权限，相当于我可以无痛在手机上掌控全局。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-04-request-permissions-20261126185433-9712f8a8.png)

看到没，我直接在手机端操控 Antigravity 进行视频制作，而我人，完全不用再电脑前面。

>ToDesk 右下角保留远控工具栏，屏幕里是 Mac 上的 Antigravity 和第四章预览

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-21-phone-remote-workspace-20261126185844-a11bf4ec.jpg)

这真的，舒服啊。

关键是没有卡顿，非常丝滑，几乎感受不到延迟。

查了一下，ToDesk 已经上线六年了，累计支持的用户数超过 `3` 亿，很多很多小伙伴都拿它当连接多台设备的数字网线。

## 01、三种远程方案

以前写代码，人离开电脑，活就没办法监工了。

现在不一样了，把任务交给 Claude、Codex 或者 Antigravity，重构项目、跑自动化测试、渲染视频，动辄几十分钟，甚至五六个小时。

**这段时间里，人完全可以走开，但又不能完全不管**。

Agent 跑着跑着，可能会停下来等你确认权限，可能会遇到报错，也可能做出来的效果不及预期，需要补提示词及时调整。

麻烦的是，代码仓库、本地预览服务、浏览器的登录状态和 Agent 的上下文，全都在电脑上，人走了，这些东西带不走。

所以真正需要的，是人在外面也能随时连回这台电脑，看一眼进度，该处理的处理掉，然后接着忙别的事。

能连回电脑的方案大致有三种，区别就在于连上之后能操作的范围有多大。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-11-access-scope-20261126185433-4ddf4243.png)

第一种是 SSH。它只能连到终端和文件系统，省带宽、响应快，跑命令、看日志都没问题。但桌面上的东西它看不到。

第二种是 Agent 自带的 Remote Control。能看到某一款 Agent 的对话进度，也能批准执行计划。但它只管这一个软件，想重启本地服务、切到另一款 Agent，或者打开浏览器控制台查报错，就做不到了。

第三种是桌面远程控制，也就是 ToDesk 这类工具。连上之后，手机上看到的就是电脑的整个桌面，电脑上的任何软件、终端、浏览器和本地预览服务都能直接操作，和坐在电脑前没什么区别。况且，ToDesk 支持 Windows、macOS、Linux、iOS、Android 和 HarmonyOS，统信 UOS、麒麟 OS 等信创系统也能用。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-26-phone-browser-and-desktop-20261126190123-24e54b1a.jpg)

这绝对是 Agent 时代的刚需。

甚至可以远程虚拟机、远程海那边的一台 Claude 主机。

## 02、远程终端与完整桌面

针对 AI Coding 和运维场景，ToDesk 提供了两条互补的通道。一条是轻量的原生远程终端，另一条是配齐了快捷键的完整远程桌面。

### 原生远程终端

Windows、macOS 和 Linux 都可以作为远程终端的被控端。把两端的 ToDesk 更新后，在手机的设备列表里选中开发机，点「终端」，就能进命令行。主力机是 Mac 或 Linux，也可以从这里操作 Claude Code、Codex CLI，看测试输出，接着给下一条指令。

![](https://cdn.paicoding.com/stutymore/todesk-phone-terminal-steps-redacted-20261201134930-31a5b59b.png)

我拿手机连上 MacBook Pro 的远程终端，连上我的 Antigravity CLI：

```bash
cd ~/Documents/GitHub/agent-llm-case
agy --dangerously-skip-permissions
```

给它发了一句提示词，「画一只骑单车的鹈鹕，存为 agy-pelican.svg。」

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-12a-xiaomi-agy-terminal-20261201133357-eb40c62b.png)

很快就搞定了。

![](https://cdn.paicoding.com/stutymore/todesk-12d-agy-pelican-cycling-20261201134713-0a993b7b.gif)

如果连的是 Windows 电脑，下面这张图里的「新建终端」菜单还可以选系统自带的 `PowerShell` 或 `CMD`。电脑上装了 `Git Bash`、`WSL`，也可以切过去用。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-12-windows-terminals-20261126185436-7ff971d9.png)

### 完整桌面与自定义快捷键

很多小伙伴不愿意拿手机控制电脑，主要原因不是看不清，而是组合键按不了、长一点的提示词输入起来很费劲。

我这次拿小米手机上的 ToDesk `V5.3.1.0` 连回 MacBook Pro 上的 `V5.4.0.0`，专门测了手机端的键鼠和快捷键。

在手机端远程控制窗口的右下角展开工具栏，点开键鼠菜单里的显示快捷键，就能把常用组合键固定在屏幕底部。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-22-phone-show-shortcuts-20261126185844-37a5b443.png)

在客户端的快捷键设置里，还可以按 Windows、macOS 和 Linux 三套系统分别添加常用组合键，比如终止终端进程的 `Ctrl + C`、粘贴指令或者呼出任务管理器，拖动右侧的三条横线还能调整它们的顺序。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-23-phone-custom-shortcut-20261126185844-4c283dad.png)

### 对着小米说一句，让 Mac 上的 Codex CLI 做个 3D 灯塔

前面我们体验了 Antigravity CLI，这次我从小米的 ToDesk 远程终端启动了 Mac 上的 Codex CLI。

![](https://cdn.paicoding.com/stutymore/todesk-23b-phone-dictation-codex-20261201135951-75e01c4d.png)

点一下终端的输入区，选「手机键盘」，再点微信输入法的麦克风。为了测清楚声音走的是哪条路径，我用 Mac 的系统朗读从扬声器念出了测试句，让小米的麦克风实际收音。输入法显示「语音转文字中」，下面这句话就出现在了 ToDesk 的虚拟输入框里：

> 做一个可以拖动旋转的三维海岛灯塔网页，让灯光绕着小岛转

很快，Codex 就完成了。打开它，切到「星夜」，先让灯光自己扫过海面，再拖动小岛换个角度。

![](https://cdn.paicoding.com/stutymore/todesk-23c-codex-lighthouse-20261201140723-2b4dd357.gif)

回到桌面远程控制，看完第四章，觉得中间那段不够直观，就用手机把这段意见贴回了原来的 Antigravity 会话。

```text
先处理刚才的审片意见，把第四章的审查模型画得更直观。然后开始制作第五章，沿用调整后的画面风格。做好后在这里打开第五章预览。
```

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-06-draft-before-send-20261126185432-eb7ffed9.jpg)

按下回车后，Mac 端左下角的输入框立刻清空，上方弹出了 `Queued Messages 1` 的排队卡片，说明这条要求已经进入会话队列，等 Agent 做完当前任务就会接着执行。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-07-queued-message-20261126185432-4a48629a.jpg)

## 03、小窗盯进度

AI Agent 跑长任务时，我们在手机上往往有多个需求。既想随时看看它做到了哪一步、有没有弹出权限确认或报错，又不想让全屏远程控制占满整个手机。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-13-floating-window-20261126185434-4518c161.png)

这时候就可以把 ToDesk 切到小窗模式，被控端电脑的画面会缩放成一个悬浮窗口，停在屏幕一角。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-4b6c23f9a5834a0c438f2de2daab7760.jpg)

你可以照常在手机上回微信、看飞书或者读书，抽空扫一眼角落的小窗，看 Agent 的任务是否还在执行就行了。

一旦小窗里弹出需要人来确认的提示，比如确认一条危险命令、补一句提示词，点一下小窗切回全屏处理完，再回小窗。如果有多台电脑在跑多个 Agent，也可以切着看。

### 多终端与多屏

进入终端后，在手机上左右滑动顶部的标签栏，点一下，就能从 Codex CLI 切到 Antigravity CLI。想单独跑命令，点右上角的「＋」就能再开一个新的终端。

![](https://cdn.paicoding.com/stutymore/todesk-multi-terminal-fullscreen-20261201174315-7cbb6115.gif)

丝滑，继续丝滑。

更新到 `V5.4.1.0` 后，还可以点工具栏里的「应用」。这里既能选实体屏、虚拟屏，也能直接切到电脑上已经打开的应用。比如预览在副屏、终端在主屏，想看构建日志，点终端窗口就可以了。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-17c0f8ddb144547f0c5d497e131a3456.png)

## 04、免密与二次验证

在 AI Coding 场景下，远程工具好不好用，首先要看“几秒钟能不能回到桌面”。

如果每次连自己的电脑都要翻设备代码、抄随机密码，用两次就不想用了；可要是为了省事把连接限制放得太松，主力开发机里的代码和 API 密钥又有泄露的风险。

ToDesk 把便捷和安全拆成了几组开关，可以按需组合，入口在被控客户端的高级设置和安全设置里。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-14-connection-security-20261126185434-1d7eaac6.png)

先把自己的设备连通。

手机、平板和主力电脑登录同一个 ToDesk 账号后，设备会自动出现在我的设备列表里。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-20-same-account-devices-redacted-20261126193925-62b647c5.png)

在被控电脑上打开「高级设置」，进「安全设置」。如果平时只有自己的手机要连，就把「控制本设备」设为「仅允许同账号连接」，再打开「允许同账号设备免密连接本设备」。下次从手机点这台电脑，就省了临时密码这一步。

偶尔需要同事远程帮忙，可以选「非同账号连接时需请求同意」。

![](https://img2024.cnblogs.com/blog/3457644/202509/3457644-20250926110010818-1859503297.png)

如果还想让账号更安全一些，就在手机端 App 的安全中心把手机设为账号主设备，并在被控端开启二次验证保护。开启之后会多两道关卡，任何新设备登录账号都需要主设备实时授权，连接受保护的设备或改动安全设置，同样要经过主设备同意。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-20261201164811.png)

## 05、ToDesk为什么这么丝滑

用手机遥控电脑，只要稍微有点卡顿掉帧，操作起来就会很难受。

我在同一局域网下用小米手机连 MacBook Pro 看 `30FPS` 的动画时间线，对照手机录屏回看连续 `20` 秒的播放进度，时间码的走动和原视频基本一致。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-30-phone-playback-clocks-20261126190123-ca2e2bf7.jpg)

这背后有几项技术细节很值得聊一聊。

### ZeroSync 传输架构

传统的远程桌面大多依赖 TCP 传输。TCP 要求数据严格按顺序送达，网络一抖动或者丢包，就要等待重传，进而引发队头阻塞，表现为画面突然停滞几秒，然后再一下子跳过去。

ToDesk 自研的 `ZeroSync` 传输架构把实时音视频领域成熟的 RTC 框架引入了远程控制，改用基于 UDP 的 RTP 协议，给数据包加上序列号与时间戳，再配合带宽预测、拥塞控制和 `OTT SD-WAN` 智能路由，绕开拥堵的节点。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-15-zerosync-network-20261126185435-db85a80d.png)

按 ToDesk 官网公布的数据，这套架构能将带宽利用率提升 `30%` 至 `50%`，网络拥塞率下降 `90%`，在 `30%` 丢包的弱网环境下把综合丢包率降到 `0.03%`，理想网络下端到端延迟低于 `3ms`，最高支持 `8K` 分辨率与 `360FPS`。

### ZSTD 智能压缩传输

如果经常要把电脑上的素材包传回手机设备。

普通的文件传输遇到 `node_modules` 或图片素材库这类大量零碎的小文件，受限于磁盘读写和反复的网络握手，速度会很慢。

ToDesk 客户端内置了智能压缩传输功能，在检测到碎片文件场景时，会在内存中用无损压缩算法 `ZSTD` 自动打包传输，到达接收端后再自动解压还原，CPU 占用低，传大文件的同时远程控制依然能正常操作。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-16-zstd-transfer-20261126185434-5e019a59.png)

用 macOS 或 Windows 电脑远程控制时，文件可以直接拖到另一端，也可以复制后粘贴。两台电脑在同一网络下，还可以走 P2P 传输。

手机端也支持剪贴板复制。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-bf73d1dfa455f332bd73b1893d36898b.jpg)

要把渲染好的 MP4 带走，就在手机的远控工具栏点「互动」，进「文件传输」选「下载文件」。同一个入口也能把手机上的素材传回电脑。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-31-phone-file-transfer-20261126190123-4a0acc4b.jpg)

## 06、配置清单

macOS 被控端首次安装要打开系统设置里的隐私与安全性，在录屏与系统录音、辅助功能两项里都勾选 ToDesk，然后重启客户端。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-32-mac-permission-phone-check-20261126190124-23053689.jpg)

主机如果要长时间跑 Agent，可以提前在操作系统的电源设置里关闭自动睡眠，再在 ToDesk 里配好同账号免密、仅允许同账号连接、主设备二次验证和自动解锁。

## ending

Agent 越来越强，我们的工作节奏也跟着变了。

我们不再需要一直守在工位前盯着屏幕，但也不能把电脑扔在一边不管，总有那么几个时刻，需要看一眼画面、批准一下指令、解决一个卡点。

把 ToDesk 按上面的方式配好，手机就成了主力电脑的遥控器，人走开了，桌面和正在干活的 Agent 依然在掌控之中。

![](https://cdn.paicoding.com/stutymore/todesk-antigravity-review-0321056d377fc190cdfcfa30e6e6612f.png)

很舒服。

我们下期见。
