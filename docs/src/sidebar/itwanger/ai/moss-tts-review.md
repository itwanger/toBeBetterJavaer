---
title: 又一个国产语音大模型 MOSS 站起来了！实测效果真的不错啊。
shortTitle: 国产语音大模型配音实测
description: 我翻出 12 期 AI 视频里的 14 段口播稿，用 MOSS 重新配音。从「每个 Token 算出的」到带英文缩写的选择题，再听听同一句「行，你上线吧」能有几种意思。
keywords:
  - AI 配音
  - 语音合成
  - MOSS TTS
  - 口播稿
  - 视频制作
tag:
  - AI
category:
  - AI
author: 沉默王二
date: 2026-12-18
---

大家好，我是二哥呀。

这两天，我又发现了一个超好用的国产语音模型，名叫 MOSS。迫不及待要分享给大家，尤其是需要做视频配音的小伙伴。

在 AA 的英语受控音色盲听榜上，MOSS-TTS-2.0-Pro-Preview 直接排到了第二的位置。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219104644-ee050022.jpg)

这次参评的还是 Preview 版，已经排在同榜的 ElevenLabs Eleven v4、Fish Audio S3 Pro 和 Seed TTS 3.0 前面。有实力的啊。

直接来听个 Case，前半段是我用之前的一个模型合成的，后半段是用 MOSS 合成的。

文字稿如下（有中英文，有多音字，很能考察一个语音模型的能力）。

> 读输入时，**每个 Token 算出的** K 和 V 会存进显存，这就是 KV Cache，后面生成时直接用，**不用重算**。

<audio controls preload="none" aria-label="先听 Transformer 旧录音，再听 MOSS，两段都截自完整的长段落" src="./assets/moss-tts-review/16-token-comparison.mp3" style="width:100%"></audio>

仔细听前半段，Token 和「算」之间，好像多了个「重」。当时的解决办法是，单独把这句话拎出来，重新配一遍（相当于抽卡了）。

虽然问题解决了，但就很浪费时间。

第二段是用 MOSS 配的，完全没问题，我又实测了很多容易读错的多音字，中英文混读，发现都没问题，并且断句也做的非常不错。

## 01、使用 MOSS

我之前做过一期 GPT-6.3 Astra 的视频，成片 4 分 52 秒，旁白 46 段，其中 31 段的配音需要重配。

比如 GPT-6.3，配音稿里我需要提前写成「GPT 六点三」。否则读音就会出错。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219104646-aab5624f.png)

这次我们直接拿 MOSS 来实测一把，看看它能不能一次成功，全部发音正确。文字稿如下。

> LVBench 评测考的是理解一小时的长视频，**GPT-6.3 Astra** 在上面拿到了 **90.6%** 的准确率。

<audio controls preload="none" aria-label="Pro Preview 读 GPT-6.3 Astra 和 90.6%" src="./assets/moss-tts-review/17-astra-scores.mp3" style="width:100%"></audio>

果然全部都对了。

音色选的女声版「暖暖」，通过调用 MOSS-TTS-2.0-Pro-Preview API 完成语音合成。

使用方式也非常简单。

打开 MOSS API，登录后点左侧的「API Docs」。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174322-cd498867.jpg)

在「开发者指南」里选「单人语音生成」，按页面提示创建 API Key，保存为环境变量。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174324-dae94777.jpg)

往下翻到「准备请求输入」，就能看到「暖暖」。点头像可以先听听她的声音，觉得合适的话，点右边的复制按钮，拿到音色 ID。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174325-f3deca5e.jpg)

接着往下翻到「发起第一次请求」，复制示例代码。把 `input` 换成你的配音稿，`voice_id` 换成刚才复制的音色 ID。

这次就用示例里的 **MOSS-TTS-2.0-Pro-Preview**，让「暖暖」只读后半句。把改好的命令粘贴到终端里运行，打开返回的音频链接就能听了。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174326-64b58e75.jpg)

大家可以对照下面这个文字稿，听听效果。

> **GPT-6.3 Astra** 在上面拿到了 **90.6%** 的准确率。

<audio controls preload="none" aria-label="Flash Preview 用暖暖读同一句字幕的后半句" src="./assets/moss-tts-review/18-flash-score.mp3" style="width:100%"></audio>

完全正确。

这段音频里的英文型号、小数点和百分比咬字都很干脆，语调衔接也很丝滑。

## 02、声音复刻

那如果想用自己的声音呢？

还是在「开发者指南」里，点「音色注册」。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174328-19f7cd0d.jpg)

我自己录了一个 16 秒的。把示例里的 `/path/to/sample.wav` 换成我们自己录音的路径就行。注意，录音最长 30 秒，文件不能超过 10 MB。

运行后，返回的 `id` 就是我的音色 ID。把「暖暖」的 `voice_id` 换成它，以后配其他稿子也能用。

来完整听一遍复刻我自己音色的版本，文字稿如下。

> 读输入时，**每个 Token 算出的** K 和 V 会存进显存，这就是 KV Cache，后面生成时直接用，**不用重算**。

<audio controls preload="none" aria-label="MOSS 用二哥的复刻音色朗读每个 Token 算出的 K 和 V" src="./assets/moss-tts-review/21-token-clone.mp3" style="width:100%"></audio>

是不是非常 nice？

## 03、长文本断句

前面都是一两句话，如果把一大段口播稿直接丢给 MOSS 呢？

我们直接来测一把，一共 600 多字，文字稿如下。

```
如果你用过 DeepSeek Harness 或者 Codex，一定用过他们自动打开浏览器，查网页、点按钮、填表单，甚至完成前端自动化测试。那聪明的你应该已经注意到了，为什么 Agent 能像人一样熟练地操作浏览器呢？如果你觉得 Browser Use 就是让大模型看着网页截图去猜像素坐标，或者把几万行 HTML 源码原封不动塞进上下文，那就没有 get 到 Browser Use 的核心原理。

比方说，你跟 Agent 说，帮我查一下，明天下午两点到四点，图书馆三楼靠窗，还有没有两个挨着的空位？有的话，把座位号发给我，先别预约。

换成你，选好日期、时间和楼层，扫一眼座位图就知道了。

那我问你，Agent 怎么知道，哪个按钮是查询，哪个按钮是预约？这俩可不能点反了啊。

我换个问法。看不见屏幕，能上网吗？

能啊。视障朋友可以借助读屏软件浏览网页。比如，按一下 Tab 键，听到的是「日期，输入框」。再按一下，听到的是「查询，按钮」。

读屏软件怎么知道这是个按钮呢？

浏览器在渲染网页时，会把网页元素的名称、角色、状态，组织成一棵树，叫无障碍树。

有了这棵树，工具就可以给能操作的元素编个号。比方说，一号是日期输入框，二号是查询按钮。大模型说，点二号，工具就知道该点哪个按钮了。

好，座位查到了。我给大家出道选择题。

现在还空着四个座位，十二号、十三号、二十一号、二十三号。要找两个挨着的，你选哪一组？

选项 A，十二号和十三号。选项 B，二十一号和二十三号。选项 C，光看座位号，选不出来。

我猜你选了 A。

这时候，咱们就得让 Agent 截个图了。十二号在第一排的最右边，十三号呢？在第二排的最左边。你俩要是坐这两个位置，想借块橡皮，还得绕个大圈。

再看靠窗的那张长桌，单号坐一边，双号坐另一边。二十一号旁边，恰好就是二十三号。

所以，光看座位号，我选 C。看完座位图，我选 B。

还记得一开始你跟 Agent 说的最后四个字吗？

先别预约。
```

这个 2 分 43 秒的音频，是我用 MOSS-TTS-2.0-Pro-Preview 的 API 一次合成的，直出完全无抽卡。

<audio controls preload="none" aria-label="暖暖完整朗读 600 字的 Browser Use 口播稿，1 分 50 秒开始报座位号" src="./assets/moss-tts-review/24-browser-full.mp3" style="width:100%"></audio>

说明 MOSS 在长文本的断句上做的还是很可以啊。

大家有空可以把这段音频从头听一遍，细节经得起推敲。开头连着出现 DeepSeek Harness、Codex、Browser Use、HTML 和 Tab 键，中英文混读切换顺畅，没有突然卡顿的情况。

更难得的是节奏的处理，整段将近三分钟听下来，换气轻柔，语速平稳，读到“这俩可不能点反了啊”、“能啊”、“我猜你选了 A”这些口语和反问句时，尾音自带轻重起伏，听感就像是真人录完再精剪过的成片。

怎么用呢？

还是用 MOSS-TTS-2.0-Pro-Preview，音色选「暖暖」。这 600 多字我一次性放进了 `input`，没特意标哪里该停顿。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174329-4da6544a.jpg)

要是想给多留点时间让听众/观众猜答案，可以在最后那句「还记得一开始你跟 Agent 说的最后四个字吗？」后面加个 `[pause 0.8s]`，停 0.8 秒再说「先别预约」。

我试了一篇 2 万字符的，断句出来都完全没问题，这个能力对做有声读物的小伙伴应该很关键。算了一笔成本，这 2 万字符的长文走 API 大概只要 4 毛钱。

## 04、自定义音色

如果音色库里没找到自己喜欢的声音，手头又没有录音，怎么办呢？

回到「开发者指南」，这次点「音色注册」上面的「音色设计」。

在请求示例里，`input` 填上试听的口播稿，`instruction` 写清楚你想要什么样的声音。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219174330-6b49339b.jpg)

我用 MOSS-Voice-Design-2.0 试了三次，「试听文本」没动，只微调了声音的描述。

先来个知识竞赛主持人，我特意在 Prompt 里强调「问完留一点悬念」。文字稿如下。

```
聪明的你一定天天在用 ChatGPT，那你有没有想过，最后一个字母 T 代表的到底是啥？

答案就是 Transformer。
```

<audio controls preload="none" aria-label="知识竞赛主持人版，问完留一点悬念" src="./assets/moss-tts-review/11-quiz.mp3" style="width:100%"></audio>

听下来，这一版的声线明亮饱满，自带主持人的气质。问到“代表的到底是啥”时语调自然升起，紧接着留出一小段思考空间，最后在“答案就是”和“Transformer”之间又刻意停了半拍，悬念节奏拿捏得很准。

再来个纪录片旁白。这次我在声音描述里写了「克制、沉静，开场压低声音」。

<audio controls preload="none" aria-label="纪录片旁白版，开场压低声音" src="./assets/moss-tts-review/12-documentary.mp3" style="width:100%"></audio>

同样一句话，换完描述后声线立刻沉了下去，变成低沉温厚的男中音。

我自己最喜欢下面这版。声音描述里有这么几句,「你是做 AI 科普视频的博主，像和熟人面对面闲聊。开头带点笑，重读字母 T，问完停一拍，给观众猜答案的时间。」

<audio controls preload="none" aria-label="AI 博主闲聊版，留意 ChatGPT 后面的笑声" src="./assets/moss-tts-review/23-chat-opening.mp3" style="width:100%"></audio>

这一版最让人惊喜。像朋友之间在聊天一样，后面问到“最后一个字母 T”时，字母 T 做了清晰的重音，问完也给观众留出了反应时间，整段听下来轻松又有亲和力。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219104814-178db2f5.jpg)

官方称 MOSS-Voice-Design-2.0 在 InstructTTSEval 测评中的声音属性控制得分达到了 86.9%、风格跟随得分达到了 90%，听过这三段实测后，这个分数确实很有说服力。

## 05、三款模型怎么选

看到这里，可能有小伙伴会问，MOSS-Voice-Design-2.0、MOSS-TTS-2.0-Pro-Preview 和 MOSS-TTS-2.0-Flash-Preview 这三款模型到底怎么搭配。

可以这样分工，MOSS-Voice-Design-2.0 决定“谁在说”，Pro Preview 和 Flash Preview 决定“这段话怎么说”。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219104705-367f720d.jpg)

做内容时，可以先用 MOSS-Voice-Design-2.0 设计音色。只要写清楚人设、语气和节奏要求，再配一段试听台词，就能生成贴合角色的声音。听到满意的版本后可以直接保存成专属音色，之后可以直接复用。

存好音色，再按场景交给两款语音合成模型去配整期内容。如果是纪录片解说、短剧旁白或者带情绪起伏的口播，优先选 MOSS-TTS-2.0-Pro-Preview，它会根据上下文自动调整语调、重音和节奏，听感更自然。

如果稿子里有生僻词、品牌名，或者短视频配音，就用 MOSS-TTS-2.0-Flash-Preview。它支持用拼音或音标指定读法，也能直接控制停顿和时长。

Pro Preview 和 Flash Preview 都支持流式出声。

截至 2026 年 12 月 18 日，MOSS-TTS-2.0-Pro-Preview 在 Artificial Analysis 的 Controlled Voice Arena（受控音色盲听榜）拿到了 1251 Elo。在采用各家原生音色的 Provider Voice Arena 上，这款模型也拿到了第 5 名。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261219104816-1251318d.jpg)

顺手说一下 API 单价，MOSS-TTS-2.0-Pro-Preview 是每百万输入字符 2.99 美元，同榜里大多数主流模型都在 15 到 80 美元之间。换算到国内的 MOSS API，定价是每万输入字符 0.20 元，低于 Speech 2.8 Turbo、ElevenLabs Eleven v4 和 Seed TTS 3.0，日常高频做视频配音的话，这个成本很友好了。

## ending

不知不觉，我做 AI 视频也有三个月了，也爆了不少单品，其中播放最高的是这个 1.4 万赞的。

![](https://cdn.paicoding.com/stutymore/moss-tts-review-20261218194140.png)

由于我做的视频不露脸，能跟大家拉近距离的，就只有一个渠道——声音。

所以我的语音模型这块要求特别高。经过这次实测，MOSS 将成为我接下来配音的新宠啊。

这个效果真的没得挑。
