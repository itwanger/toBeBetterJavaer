---
title: DeepSeek V4.1 Flash 1214 来了，Computer Use 给我用爽了。
shortTitle: DeepSeek V4.1 Flash 1214 实测
description: 用 DeepSeek Harness 操作 Codex 做鹈鹕飞车，给求职派收录 DeepSeek 的招聘岗位，用 Blender 建模阿房宫。再拿暴力摩托和 GPT-6.3 Astra 同题对比，看看一句话能做出什么样的至尊魔戒。
keywords:
  - DeepSeek-V4.1-Flash-1214
  - DeepSeek Harness
  - Computer Use
  - GPT-6.3 Astra
  - 许愿式编程
  - 求职派
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-15
---

大家好，我是二哥呀。

就在昨晚，DeepSeek-V4.1-Flash-1017 正式升级为 DeepSeek-V4.1-Flash-1214。

（卷啊）

说实话，我觉得完全可以定义为 4.2，但 DeepSeek 还是这么务实，只当是一个小版本升级。

这是我用 DeepSeek Harness+DeepSeek-V4.1-Flash-1214 操控 Codex+GPT-6.3 Astra 完成的一个鹈鹕骑单车的 Computer Use 实测。

【视频】

然后这是操控 Blender 复刻的阿房宫的 Case。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-03-deepseek-harness-blender-epang.gif)

这是我复刻一位博主的空中花园。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-03c-solara-isle.gif)

省流来说：

- 1214 相比前一个版本能力提升不小
- 针对 Computer Use，1214 做了强化训练
- 1214 的许愿式编程能力也得到提升
- 1214 的自我改进能力也有提升

我们一个一个来看。

## 01、Computer Use 实测

Computer Use 是这次更新的重点，先把 DeepSeek Harness 桌面版它升级到最新版。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215102158.png)

再点开左侧的【插件】，在内置插件里找到【自动电脑操作】，它默认是关着的，记得打开。

然后你就可以让 DeepSeek Harness 控制你想控制的软件，比如说 Codex。

![](https://cdn.paicoding.com/stutymore/sucai-20261214212935.png)

输入提示词：

```text
控制 Codex 桌面版，在同一个项目里，生成一个鹈鹕骑单车，要求高级，有创意，限时 10 分钟内完成，做成一个小游戏也行。
```

模型选 DeepSeek-V4.1-Flash-1214。

第一次用 Computer Use 的时候，需要先打开系统权限，一个是辅助功能，一个是屏幕录制。

为什么需要这两项权限？

模型得先看到窗口里的内容，才能判断该点哪个地方、往哪儿输入。看画面靠的是屏幕录制，点击和输入靠的是辅助功能。DeepSeek Harness 在电脑上操作完，还会再截一张最新的窗口画面交给模型，确认消息到底发出去没有。

接下来仔细看 Codex 收到的提示词。

![](https://cdn.paicoding.com/stutymore/sucai-20261214213033.png)

然后就能看到 Codex 开始工作了。

我输入给 DeepSeek Harness 的提示词很简单，DeepSeek Harness 在发给 Codex 的时候，稍微做了加工，连鹈鹕骑车去哪儿都安排好了🤣。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215102518.png)

时间是黄昏，地点在海边。鹈鹕踩踏板，车轮就跟着转，围巾和羽毛也会飘起来。玩家要跳起来收集鱼和珍珠，躲开螃蟹、海鸥和礁石。

最后 DeepSeek Harness 还交代 Codex，做完以后自己打开浏览器测一遍，有问题自己修。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215102717.png)

只能说 GPT-6.3 Astra 这次升级的太牛逼了，以至于差距又被拉大了。

以至于这么一个小游戏，我都有点往上瘾了，很解压。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-04c-pelican-game.gif)

整体用下来还是非常丝滑的，不过有时候它会和我抢鼠标。

### 控制浏览器

能控制电脑的应用，自然也能控制浏览器，我们来实际测一下。

这次让 DeepSeek Harness 控制 Chrome，把 DeepSeek 官方的招聘信息录入到求职派中。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-02a-jobclaw-chrome.gif)

求职派是我做的一个求职项目，目前已经上线，代码等我第一轮测试完成后就开源到 GitHub。

提示词：

```
控制我的 Chrome 浏览器，把 DeepSeek 官方的一些招聘信息收录到求职派中，需要你打开求职派的 admin 端，如果你不知道网址，用户名和密码的话，你可以去问问 Codex，项目是他部署上线的。
```

![](https://cdn.paicoding.com/stutymore/sucai-20261214213457.png)

能看到，DeepSeek Harness 先把这件事拆成了几步。它要先找 Codex 要后台的网址和登录账号，再连上我已经打开的求职派后台。接着去收集 DeepSeek 官方的招聘信息，录入到后台。全部录完以后，保存好录入的证据，最后清理掉这次的浏览器会话。

能看到，DeepSeek Harness 已经控制住了 Chrome。

![](https://cdn.paicoding.com/stutymore/sucai-20261214214246.png)

但我发现一个问题，它连上 Chrome 之后，很快就会把窗口关掉，然后再重新请求控制 Chrome。这一块做得还不够好。

![](https://cdn.paicoding.com/stutymore/sucai-20261214214416.png)

用提示词干预一下。

>你不用一直打开又退出，又链接 Chrome，所有的任务完成后你再关闭

![](https://cdn.paicoding.com/stutymore/sucai-20261214215052.png)

能看到，岗位已经录入到职位库了。

在用户端也可以看得到，这个网站也是免费的，里面有做支付，但仅仅是为了跑通整个流程而已，需要的小伙伴可以找我要邀请码。

![](https://cdn.paicoding.com/stutymore/sucai-20261215073143.png)

这次一共收录了 4 个岗位。发布后岗位信息又校正过一次，今天早上我逐条对了一遍，求职派详情页里的【官网投递】都能跳到原来的招聘页面。

不知道大家注意到没，其中有一项工作，就是参与 DeepSeek Harness 的研发。

这个岗位还提到了 RSI，也就是 DeepSeek-V4.1-Flash-1214 的自我改进能力。

### 控制 Blender

>你想象一下阿旁宫的样子，找一些史料，然后用 Blender 建模，并还原一下。

![](https://cdn.paicoding.com/stutymore/sucai-20261214214614.png)

“五步一楼，十步一阁，廊腰缦回，檐牙高啄。”

DeepSeek Harness 查完资料，在同一个 Blender 工程里给我做了两个场景。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-03b-20261215100948-d7aa7e5d.jpg)

左边是盖好以后的阿房宫，也就是 DeepSeek 根据史料做出来的样子。

据说，考古队在台基底下还发现了淤泥。

我翻了一下工程文件，柱子、屋顶、台阶，都是 DeepSeek Harness 先写好 Python 脚本，再调用 Blender 生成的。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215104434.png)

### 鹈鹕骑单车游戏实测

>Codex 已经完成鹈鹕骑单车的游戏，你来访问游戏页面，并控制好，做一段 30 秒的录屏视频，要求音效也带上，你来替我做一个测试，明白吗

![](https://cdn.paicoding.com/stutymore/sucai-20261214214808.png)

Codex 已经把游戏做好了，接下来就让 DeepSeek Harness 替我们测一轮。

![](https://cdn.paicoding.com/stutymore/sucai-20261214214905.png)

再来看看最后的游戏效果。

【视频：鹈鹕飞车 30 秒带原声实录】

我翻了一下录屏脚本，DeepSeek Harness 是用 Playwright 直接发送按键的，还能直接读取鹈鹕的高度，以及前方障碍物的距离。

我还专门看了下它是怎么录音的。游戏用 Web Audio 播放音乐和音效，录屏脚本在游戏的声音输出上多接了一路，交给 MediaRecorder 录下来，最后再和画面合成 MP4。

除了录屏，它还跑了 23 项功能测试，全部通过。我最喜欢其中的第 13 项。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215104906.png)

整体感觉测试的已经很细致了，自动化测试这块以后也可以交给 DeepSeek Harness 来完成了，再次解放双手。

## 02、许愿式编程

之前测 GPT-6.3 Astra 的时候，我们做过一款暴力摩托，提示词很简单。

>我以前特别喜欢一款竞速游戏，叫做暴力摩托，我希望你直接来帮我做一款，用 GPT-6.3 Astra 的能力

这次测 DeepSeek-V4.1-Flash-1214，提示词只改了一处，把模型名换掉。

>我以前特别喜欢一款竞速游戏，叫做暴力摩托，我希望你直接来帮我做一款，用 DeepSeek-V4.1-Flash-1214的能力

上面是 DeepSeek-V4.1-Flash-1214 做的《狂飙纪元》，下面是 GPT-6.3 Astra 做的《烈焰飞骑》。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-05b-20261215100950-114d35cb.gif)

公路、两边的广告牌、骑手，都是用 Canvas 2D 画出来的。

游戏里有好几条赛道。在落日峡谷跑进前三，就能解锁霓虹港，再往后还有雷暴荒原。

能看得出，和 GPT-6.3 Astra 的差距还挺大，但说实话，之前我也测过类似的，行驶方向都是反着的，这次确实进步很大。

### 至尊魔戒

今天重温了一遍《指环王》，所以我想看看 DeepSeek-V4.1-Flash-1214 能不能把至尊魔戒做出来。

>用 Three.js 和自定义 GLSL shader 制作一枚可以 360° 把玩的至尊魔戒。抛光黄金戒身，能够看清内外圈，按住鼠标时戒指逐渐升温，火焰色铭文从金属表面显现，松开后慢慢暗下去。

提示词仍然是许愿式的。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-06d-ring-reveal.gif)

按住鼠标，温度从 24°C 开始往上涨。符文也开始出现，挺符合魔戒的设定。

我特意去翻了下源码。DeepSeek 先用 Canvas 画了两条长长的铭文，一条贴在外壁，一条贴在内壁。GLSL shader 先算出戒指表面的每个位置对应铭文的哪一笔，再根据温度决定这一笔该亮到什么程度。

还有个细节，字亮起来之前，表面就能看到浅浅的刻痕。shader 在每一笔的边缘把光线反射的方向稍微改了一点，看起来就像真的在黄金上刻过一样。

## 03、跑分

再来看看 DeepSeek 的跑分成绩，对比上一代，确实提升很大。

OSWorld V2.1 专门用来测模型操作电脑的能力，从 1017 的 74.9 到 1214 的 83.3，涨了 8.4 分。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-07-20261215101017-eb071c19.png)

注意这两个分数右上角的小星号，为了防止模型联网搜答案，DeepSeek 用的是 OSWorld 官方的无网子集，也就是不用联网就能做的那部分题，一共 82 道。

Terminal-Bench 4.1 测的是模型在终端里完成任务的能力，1214 从 39.2 涨到了 61.1，离 GPT-6.2 Sol 的 61.5 只差 0.4 分。

还有个细节，1214 的 Coding Agent 分数是在 Claude Code 里跑出来的。同一个模型放进不同的 Harness，分数可能会差不少。

比起上面这张表，我更喜欢下面这张图。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-08-20261215101017-1e15f685.png)

横轴是做完任务花了多长时间，纵轴是任务解决率。越靠左上角，说明用时越短、解决得越多。

按横轴粗略换算了一下，1214 把推理强度开到 Low，用了 14 分钟左右。1017 把推理强度拉满到 Max，差不多要 48 分钟。

再看下面的 Terminal-Bench 4.1。1214 只开 Low，任务解决率就已经超过了开 Max 的 1017，耗时还不到后者的一半。

**怎么省下这么多时间的？**

[DeepSeek 的更新日志](https://api-docs.deepseek.com/zh-cn/updates/)里提到，新旧两个版本输出的总长度差不多。区别在于，1214 能把更多工具调用放在一起并行执行，省下了来回等结果的时间。

## 04、模型自我改进

前面那个 Agent 平台开发工程师的岗位里，有个词叫 RSI，全称 Recursive Self-Improvement，也就是递归自我改进。

假如这一代 DeepSeek 写的代码用在了下一代 DeepSeek 的训练里，训练出来的新模型又能接着改进这套代码，这样一代接一代地循环下去，就有点意思了。

现在走到哪一步？

[这次公布的内部评测](https://mp.weixin.qq.com/s/kp59x8zx02tD3MjdFRezfw)里，有张图值得仔细看一下。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-09-20261215101018-ca8dcbd2.png)

左边的 Internal-RSI-Infra-Bench，考的是训练模型要用到的基础设施。比如多张计算卡之间怎么通信，训练集群出了故障怎么排查，甚至连我们天天在用的 Harness 怎么开发，也在里面。

针对这组题，V4 Pro 解决了 28.8%，V4.1 Flash 1017 解决了 41.5%，这次的 1214 到了 48.1%。

右边的 Internal-Ascend-Kernel-Bench，考的是给昇腾 950DT 写算子。

大家可以先把算子理解成训练时反复用到的基础运算，比如两个矩阵相乘。写算子不光要算得对，还得想办法让它在这张卡上跑得更快。

所以右边这张图里，柱状图和折线图要分开看。

先看柱状图，对应左边的纵轴，表示任务解决率。1017 能解决其中 50.0% 的任务，1214 能解决 65.3%，提高了 15.3 个百分点。

再看折线图，对应右边的纵轴，表示算子跑得有多快。以 1017 写的算子为基准，1214 写的算子加速比是 3.57×，也就是速度达到了前者的 3.57 倍。

## ending

整体来说，这次 DeepSeek-V4.1-Flash-1214 确实加强了很多，尤其是 Computer Use，DeepSeek Harness 确实已经达到了可用的状态，虽然离 Codex 有很大差距。

但已经非常惊喜了。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215110640.png)

提示词我也分享一下，来自 @stevibe。这是一个能旋转、缩放的 3D 岛，有过山车、摩天轮和海浪。

```
使用 Three.js 构建一个交互式 3D 场景，描绘一座被大海环绕的热带岛屿上的活力主题乐园。加入 OrbitControls，让我可以自由旋转、缩放并平移视角，环绕岛屿查看。在乐园中布置一条蜿蜒的过山车轨道（轨道上有一列正在行驶的过山车列车）、一座旋转的摩天轮、色彩缤纷的摊位/帐篷、小径和树木。添加动态海浪、温暖的阳光与柔和的阴影，以及明亮的天空。
```

成片质量我觉得还是非常高的。

![](https://cdn.paicoding.com/stutymore/deepseek-v41-flash-1214-computer-use-20261215110857.png)

用 DeepSeek-V4.1-Flash-1214 的小伙伴，可以爽蹬起来了。

我们下期见。
