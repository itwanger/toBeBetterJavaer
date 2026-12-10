---
title: 刚刚，Gemini 上线 Nano Banana 3，太带劲了。
shortTitle: Nano Banana 3 与 Antigravity 生图 Sub-agent 实测
description: Google DeepMind 发布图像生成与编辑模型 Nano Banana 3，Google Antigravity 同步为内置生图 Sub-agent 接入该模型。结合社区实测案例、Antigravity 两轮透明底与局部改色实测、官方分层编辑能力及 API 定价做一次完整拆解。
keywords:
  - Nano Banana 3
  - Google Antigravity
  - 反重力
  - 生图 Sub-agent
  - Gemini 图像模型
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-09
---

大家好，我是二哥呀。

最近 Gemini 的动作实在是应接不暇啊，自从 Neon 上线以来，感觉整体的产品线都迭代的更快了。

这不，Nano Banana 3 也搞出来了。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-antigravity-20261209093312.png)

Gemini 桌面版里也第一时间安排上了，经过我的实测，发现内置的生图 Sub-agent 已经升级到了 Nano Banana 3。

就连细微的标签都充满了香蕉的味道。😄

生成出来的图片质量我觉得没得挑，ps 这下是真的要 say goodbye 了啊。

这次主要升级了三项能力，第一个是对象隔离，点选局部就可以修改；第二个是图层拆分；第三个是原生的透明背景。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-01-release-20261209092523-8aae719c.jpg)

这张配图就是用 Nano Banana 3 生成的，感觉已经和 GPT Images 2.6 不相上下。

不过，老实说。

就我自己的使用体感上来说，Neon 的文本能力是在下降的，我不知道大家有没有这种感觉？假如 Opus 5.5 是 99 分，一开始的 Neon 我能给到 90 分，现在我只敢给到 75 分。

当然了，它还是比 GPT-6.2 Astra 强，这哥们已经拉完了。

## 01、来看 Case

直接在图片里选中 `SOAP`，删掉后改成 `SODA`，不用重新生成整张图。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-17-svg-text-uhd-20261209132730-682d67b1.gif)

把房间右侧的落地灯拖到左边的小圆桌旁，不用补任何提示词，墙上的光晕、满屋子的阴影也会实时跟着灯光位置重新计算。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-18-adaptive-light-uhd-20261209132355-fc2a476d.gif)

把玻璃花瓶左右来回挪动，两朵花和投影轮廓也都会同步跟着跑，连光线穿过玻璃的影子都对得上。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-19-shadows-uhd-20261209132731-97792e70.gif)

再看一组多轮编辑，左边是 Nano Banana 2.1，右边是 Nano Banana 3。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-20-precision-edit-uhd-20261209132734-49d13593.gif)

下面这个 Case 来自 LuminaBench，他拿同一条提示词，把 Nano Banana 3 和 GPT image 2.6 拉出来做了一轮同题对比。

讲的是 Sam Altman 半夜溜进卧室，偷偷地从熟睡玩家的 RGB 机箱里拔出内存条，再抱回自家的机房插进服务器机架。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-02-lumina-20261209092524-f679ba4d.png)

两款模型用了截然不同的叙事风格。

Nano Banana 3 走的是深夜实拍的电影感路线，单张输出分辨率给到了 `2048×2048`，比 GPT image 2.6 的 `1254×1254` 更高。

分镜的细节衔接得也很紧凑。第一张，拿着手电筒进入房间；第二张，卸下内存条；第三张，抱着两根发光的内存条蹑手蹑脚跑出房间；第四张，笑眯眯地将内存条插进机柜，人物长相、深色的连帽衫和内存条，前后都能保持一致。

另一边的 GPT image 2.6 选了情景剧风格。一开始，玩家和奥特曼还在一起，等玩家出去后，奥特曼拔掉内存条，然后漏出阴险的笑容，最后悄悄溜走，剩下玩家无奈摊手。

这个 Case 来自 Sion Lee，他测的是透明背景。

用同一条提示词让三款模型生成带柔光的金色星芒，不做任何后期抠图，直接把原图叠在纯黑、纯白和纯蓝三块底色上。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-03-transparency-20261209092525-86fbcbb2.png)

结果一眼就能看明白。

上一代 Nano Banana 2.1 还是 RGB 格式的 JPEG，压根没有 Alpha 通道。

Nano Banana 3 交出的是 RGBA 格式的 PNG，带着真实的半透明渐变，叠在黑、白、蓝三块底色上都能自然透出背景。几乎可以和 GPT Images 2.6 打个平手。

## 02、Gemini 里的生图

不用配 API Key，也不用折腾第三方 MCP。就能在 Gemini 里直接使用。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-04-antigravity-20261209092525-80b731f7.jpg)

### 小试牛刀

我在反重力里调用内置的 `image-generator` Sub-agent，给自己的开源工具 PaiCLI 做了一个透明背景的图标，连着测了两轮。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-05-paicli-uhd-20261209132714-de17a0be.gif)

第一轮跑了 32 秒左右，生成了一张 1024×1024 的 PNG。图标是一个深灰蓝的圆角方块，中间是终端窗口和发着青光的 `>_` 符号，右上角有一颗香蕉黄的四角星，底部用等宽字体写着 PaiCLI。

我用 Pillow 检查了一下，图片确实是带透明通道的 RGBA 格式。其中 47.9% 的像素完全透明，外圈的阴影里还有 17.5% 的像素是半透明的过渡。

```text
请调用内置的生图 Sub-agent，为我的开源工具 PaiCLI 生成一枚透明背景（RGBA PNG）的应用图标徽章，并保存到项目的 public/icons/ 目录下。
配色严格参考：深灰蓝主体 #1E293B、天青色终端提示符 #38BDF8、香蕉黄点缀星标 #FACC15、纯白文字 #FFFFFF。
主体是一个圆角方形深色徽章，中间画一个极简终端窗口和发光的 >_ 符号，右上角放一颗小巧的四角星，底部用干净的等宽字体（JetBrains Mono 风格）居中写上 PaiCLI，外圈带一圈柔和的半透明阴影。
```

第二轮我没有新开会话，而是把第一版图标交给同一个 Sub-agent，只让它改几个地方，把青色的 `>_` 换成祖母绿，星标换成珊瑚橙，文字改成 PaiCLI v2。

### 上点强度

我先让它画一张胡桃木的书桌，桌上摆着白色的陶瓷咖啡壶、机械键盘、三棱镜和台灯，墙上贴着一张 NANO LAB 03 的海报。

然后把白色陶瓷壶换成钴蓝色的水晶醒酒器，要求阳光穿过水晶后，在桌面上投出蓝金色的光斑。最后把醒酒器挪到右侧的台灯旁边，让模型补全左侧空出来的木纹和百叶窗投影，同时在台灯的灯座和灯杆上加一点淡蓝色的反光。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-10-case1-uhd-20261209132715-71a349c8.gif)

最后切出来的是热力图，颜色越红，说明这个地方改动越大。

图里只有醒酒器移动的位置和折射出的光斑有红蓝色的差异，墙上的海报、百叶窗、机械键盘和笔记本几乎都是深蓝色，也就是没有变化。连续改了两轮之后，墙上的海报还有 98.18% 的像素保持不变，左边的百叶窗是 100.00%。

接下来测图层拆分。

我先生成了一张洛阳夜市里的茶坊。前景挂着红灯笼和写着“茶”字的木牌，中景是一只穿着唐装、戴着眼镜的橘猫茶师，背景是满月、古塔和摆满茶罐的货架。

接着让 Nano Banana 3 把这张图拆成三层。它先去掉橘猫、铜壶和灯笼，补出被挡住的木窗和吧台，作为背景层。再把中景的橘猫茶师单独拿出来，最后把前景的红灯笼和木牌拿出来。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-11-case2-uhd-20261209132717-09187832.gif)

拆完之后再和原图比对，平均每个像素的误差只有 4.86（像素值的范围是 0 到 255），各层的位置也完全对得上。把这几层放进网页，就能做出跟着鼠标移动的 3D 视差效果。

再来测品牌色和中文排版的稳定性。

我先做了一张浓缩杯的新品海报，产品叫“山川萃 · SHANCHUAN 03”。然后只修改杯身和右侧的小色卡，分别做出朱砂红、青瓷绿和鎏金沙几个配色版本。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-12-case3-uhd-20261209132720-2d2609d7.gif)

最后测人物和道具在不同镜头里能不能保持一致。

我先给一位古建筑修复师“林溪”画了正面、侧面和背面的视图。接着把她放进光线和镜头远近差别很大的场景里，分别是阳光下的木作坊、雨夜的古街和现代博物馆的天桥。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-13-case4-uhd-20261209132721-8ca0fd22.gif)

三张图里，林溪的长相没有变，道具的位置也符合常理。

把生图 Sub-agent 和 `gemini-frontend-design` Skill 搭配起来，前端开发会更顺手。Skill 负责页面的审美和版式，缺图标、插画或者头图时，Gemini 会调用 Nano Banana 3 生成图片，不用再去找图、抠图。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-06-swimlane-20261209092527-6d118dd6.jpg)

## 03、还有哪些硬核能力

想把一张图拆开单独修改，可以用图层拆分。一次 API 请求就能把平面图拆成 3 到 6 个 PNG 图层，前景物体、文字和背景各占一层，被挡住的背景也会自动补全。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-07-api-capabilities-20261209092527-9d9a4bb4.jpg)

海报里有错别字，或者要做多语言版本，可以让它输出分层 SVG。SVG 是矢量格式，里面的文字可以直接编辑，改完文字不用重画整张图，光影也会跟着调整。

只想改图片里的某一块区域，可以传一张黑白的蒙版 PNG，修改就只会发生在白色区域里。分辨率默认是 1K，原生支持 2K 和 4K，还新增了最高 8K 的放大功能，一次最多可以放 14 张图。

简单来说，以前用 AI 生图跟开盲盒似的，不满意只能重新生成；现在可以按图层、按蒙版、按文字精确修改，用起来越来越像专业的设计工具了。

## 04、为什么能力提升这么多

官方的 Model Card 里写得很清楚，Nano Banana 3 是在 Gemini 3.6 Flash 的基础上微调出来的，属于原生多模态的推理模型。

所以它继承了 Gemini 3.6 Flash 的长上下文理解、世界知识和指令遵循能力。像“洛阳夜市唐风茶坊”、“游标卡尺量斗拱”这种需要常识、又带着空间关系的复杂提示词，它也能看懂。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-14-three-layer-20261209114411-8adeba91.jpg)

Model Card 里还有一句容易被忽略的备注，部分新增的扩展能力，需要 Gemini 4 Hydrogen 等新一代模型配合完成。也就是说，你调用的虽然是同一个 `gemini-nano-banana-3` 接口，背后却是多模态推理的底座和新一代的高速模型在一起工作。

### 先画草稿再出成品

跑分里提升最大的一项是 Agent 思考（Agentic Thinking），Nano Banana 3 从上一代的 0.201 涨到了 0.601，差不多是原来的三倍。

原因写在 Gemini API 的 Thinking Process 一节里。Nano Banana 3 默认是开启思考模式的，而且在 API 里没法关闭，只能根据任务的复杂程度，在 minimal、medium 和 high 之间选择思考档位。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-15-thinking-20261209114412-40f9c35c.jpg)

遇到复杂的构图、很多物体要摆放，或者要多轮修改时，模型不会直接生成最终的图片。它会在思考阶段先画出两张草图（interim images），用草图检查构图、遮挡关系和物理逻辑是否合理。确认没问题之后，再把最后定稿的那张图作为成品返回。

API 的返回结果里有一个 `steps` 字段，我们可以从里面取出模型的思考摘要和中间草图。

### 让生图模型也能看懂图

最有意思的变化来自 Google DeepMind 今年 4 月发表的 Vision Banana 论文（*Image Generators are Generalist Vision Learners*），何恺明和谢赛宁也在作者名单里。

传统的计算机视觉一直把“看懂图”和“画图”分开做。做物体分割要用 SAM，做深度估计要用 Depth Anything，生成和修改图片又要换一套生成模型，每个任务各用各的模型。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-16-vision-banana-uhd-20261209132723-e2b737a4.gif)

Vision Banana 验证了另一条路，用一个模型把这些事都做了。先把 2D 语义分割、实例分割、单目深度（只用一张照片估算出以米为单位的距离）和 3D 这些视觉任务的结果，都转换成和原图像素一一对应的 RGB 图片。然后在原有的生图训练数据里，混入少量视觉任务的数据，对生图模型做一次轻量的指令微调。

结果让人很意外。只做了这样一次轻量微调，生图模型原本的画图能力不但没有下降，在 2D 和 3D 视觉理解上，还追平甚至超过了 SAM 3 和 Depth Anything 这些专门做视觉任务的模型。

论文因此提出了一个判断，图像生成的预训练对计算机视觉的作用，类似于大语言模型的预训练对自然语言的作用。模型只要学会了画出高质量的图，内部就已经学到了通用的视觉理解能力。

Nano Banana 3 已经把这项研究用到了正式的 API 里，官方叫它 Promptable dense visual perception。

这一点想明白了，前面的实测结果也就说得通了。模型本身已经能做像素级的实例分割，知道物体之间的遮挡关系，也理解 3D 表面的朝向。所以它能在一次请求里把平面图拆成 3 到 6 个透明图层。

## 05、跑分和定价

官方的跑分和定价我整理成了两张图，大家扫一眼就行。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-08-benchmarks-20261209092528-db0e7411.jpg)

跑分方面，Nano Banana 3 提升最大的是透明背景和 Agent 思考。透明背景从上一代的 0.429 涨到了 0.930，Agent 思考从 0.201 涨到了 0.601。图层拆分和分层 SVG 这两项，也明显领先 GPT-Image-2.5 Sunburst。

图像输出的价格是每百万 Token 30 刀，折算下来，1K 的图片大约 0.0336 刀一张，比上一代 Nano Banana 2 便宜了一半，还多了 8K 档位。API 暂时还没有免费额度，不过个人账号在 Gemini App 和反重力里都能直接体验。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-09-pricing-20261209092529-2a5a250f.jpg)

## ending

在 CLI 里使用也很顺手，多张图片的话，会启用多个 Sub-agent 并行调用 Nano Banana 3 出图。

![](https://cdn.paicoding.com/stutymore/nano-banana-3-antigravity-20261209092323.png)

并且 CLI 有一个好处，就是可以随时 clear，clear 之后，上下文窗口是最干净的，此时也是模型能力最强的时候。

在桌面端上就没办法这样搞，只能开新的线程，线程就只能越开越多。

这可能也是为什么，我总觉得，CLI 比桌面端的 Agent 能力强的原因之一。

好了，以后的 Codex 我可能要从 500 刀降低到 100 刀，再降低了 20 刀了。

本来就沦为生图工具，结果还被 Gemini 捅一刀，为奥特曼难受啊。

OK，我们下期见。
