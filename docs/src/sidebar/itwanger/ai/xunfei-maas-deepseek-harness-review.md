---
title: DeepSeek Harness 接入 MiniMax M4+GLM-5.4，干活猛啊！
shortTitle: DeepSeek Harness 接入 MiniMax M4 与 GLM-5.4 实测
description: 通过讯飞星辰 MaaS 平台将 GLM-5.4 与 MiniMax M4 接入 DeepSeek Harness，实测像素风知识视频、3D 秋林拉力赛车、CPU 与 GPU 并行画小鸭科普动画以及 3D 星空异世界穿越镜头，拆解底层源码与多模型搭配思路。
keywords:
  - DeepSeek Harness
  - 讯飞星辰MaaS
  - GLM-5.4
  - MiniMax M4
  - DeepSeek-V4.1-Flash
  - Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-12-10
---

备选标题 1：MiniMax M4 + GLM-5.4 简直王炸，干活太猛了。

备选标题 2：DeepSeek Harness+MiniMax M4，给我用爽了。

大家好，我是二哥呀。

真的安排上了？

讯飞星辰 MaaS 平台把 GLM-5.4、MiniMax M4 和 DeepSeek-V4.1-Flash-1017 一起上架了。现在能把这三款最新旗舰模型同时集齐的平台还没几个。

好家伙，要知道，这三款模型，就是国模的巅峰之作啊。

![](https://cdn.paicoding.com/stutymore/sucai-20261210100541.png)

直接来看我用 MiniMax M4/GLM-5.4+DeepSeek Harness 做出来的一个 Case，太震撼了。

【视频：上面是 MiniMax M4/下面是 GLM-5.4 跑车】

你是不是都有点难以置信？

这干活能力，猛猛滴。

接下来，我就以 GLM-5.4 为例，将他们全部接入到 DeepSeek Harness 当中，来一较高下（手把手教你）。

**第一步，选择 GLM-5.4，点击【API 调用】**。当然，提前登录讯飞星辰 MaaS 平台就不用我演示了吧。

![](https://cdn.paicoding.com/stutymore/sucai-20261210100900.png)

**第二步，选择一个 API key**，如果你之前没有创建过，点击【创建 API key】，输入一个名字，然后点击【创建】；如果已经创建过，点击【复制】的小图标就可以了。

![](https://cdn.paicoding.com/stutymore/sucai-20261210101137.png)

**第三步，打开 DeepSeek Harness，选择【模型】**，点击【自定义设置】，填入名称，比如说【讯飞星辰 MaaS】，API 地址填写 `https://maas-api.cn-huabei-1.xf-yun.com/v2`，可以从第二步的调用示例里复制粘贴。

![](https://cdn.paicoding.com/stutymore/sucai-20261210101547.png)

API 协议可以选择【OpenAI Chat Completions】，当然也可以选择其他两种，OpenAI Response 和 Anthropic。

GLM-5.4 的模型名为【xopglm54】，MiniMax M4 的模型名为【xopminimaxm4】。

提一嘴，如果你还想接上 DeepSeek-V4.1-Flash-1017，模型名填【xopdeepseek41flash1017】就行，三款模型走的是同一个地址和 API key，在 DeepSeek Harness 里可以随时切换。

然后点击【保存】就哦了。

![](https://cdn.paicoding.com/stutymore/sucai-20261210101937.png)

开蹬开蹬。

迫不及待了。

## 01、生成视频实战

我测的第一个 Case 是，让 MiniMax M4 和 GLM-5.4 分别生成一段视频，利用我的像素风视频 Skill。

先看一下效果，上面是 MiniMax M4 做的，下面是 GLM-5.4 做的。

【视频：上下对比的 Game-Anything】

提示词就这么简单：

```text
用二哥像素风视频 Skill 制作 Game-Anything 的视频。
```

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-20261210161336.png)

DeepSeek Harness 先把任务拆成了七步，包括分镜、合成音频、审查关键帧和合成视频等。

![](https://cdn.paicoding.com/stutymore/sucai-20261210103942.png)

GLM-5.4 做完第一章，我把同一条配音、24 条字幕和 8 个分镜交给 MiniMax M4，只对比他们在视频制作方面的能力。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-20261210161529.png)

这一章最难讲的是《大 O 仓库》的玩法，每称一次货箱都要消耗电量，玩家得根据货箱的排列来选择排序方法。

两个模型不约而同把编号 2、1、3、4、5、6 的货箱摆在顶部的货架上，机器人用天平每称一次，右侧的电量条就掉一格。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-01-warehouse-comparison-20261210163833-d290aba9.jpg)

玩家得在电量消耗完之前把箱子排序好，这就是寓教于乐。

能发现，两个模型的指令遵循能力都挺强的，我 Skill 里要求的画风，基本上都保持了下来。

只是展现形式上略有不同，但整体都把意思表达清楚了，这很重要。

## 02、跑一场 3D 拉力赛

提示词很简单：

```text
帮我做一个打开浏览器就能玩的 3D 秋林拉力赛，低机位看一辆拉力赛车沿着金黄树林里的土路过弯，路边拉上红白警戒带，车轮打滑时扬起尘土。默认自动演示过弯，按方向键可以接管油门、刹车和转向，按 C 切换机位，按 R 回到起点。
```

GLM-5.4 交出来的是一个纯 Three.js 的项目，双击 `index.html` 就能跑，帧率稳定在 70 帧左右。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-20261210162357.png)

打开的那一刻，我是真的愣了一下。

这辆赛车一个外部模型文件都没用，全靠代码画出来的，轮胎、机盖上的射灯、碳纤维的尾翼、金色的轮毂，连红色刹车的卡钳都没落下。一踩刹车，车尾那条红色的尾灯就亮了。

很有水平。

这些细节我在提示词里一个字都没提，是 GLM-5.4 自己补上的。它是真的知道一辆拉力赛车该长什么样啊。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-02-rally-corner-20261210163833-f1a37419.gif)

氛围感也拉满了。

夕阳从白桦和红枫的树冠间斜照下来，路边的红白警戒带随风摆动，空中还飘着落叶，起点立着一座“SS1 · 秋林拉力”的龙门架。

我截了好几张图，张张都能当壁纸。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-秋林拉力-过弯实录.png)

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-GLM-5.4-秋林拉力对照实录.png)

更让我服气的是，这车是真的在开，不是沿着轨道播动画。过弯时车身会侧倾，轮胎一打滑，尘土就扬起来，车辙和落叶都跟着车走，逆光下的尘土扬得老高。

看到这里我已经坐不住了，直接接管方向盘自己跑了几圈，手感居然挺像那么回事。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-03-rally-comparison-20261210163833-6e3aa7ab.jpg)

## 03、让 CPU 和 GPU 画同一只小鸭

跑 Case 之前，我先问你，AI 时代，为什么各大模型厂商都在疯狂采购 GPU？

这个 Case 就来给你解释解释到底为什么。

通过画一只鸭鸭。

【鸭子的对比视频】

提示词同样只有两句话：

```text
帮我做一个能在浏览器重播的竖屏科普动画，奶油色背景，中间用两行两列分别演示 CPU、高性能 CPU、GPU 和高性能 GPU 画同一只卡通小鸭的过程。CPU 用一支画笔按顺序画，GPU 用多支画笔同时画不同小块，每格独立计时并在画面标明时间为演示设定，支持一键重播。
```

MiniMax M4 这一版，我第一眼就喜欢上了。

- CPU 只有一根笔，一笔一笔画轮廓。
- 高端 CPU 还是一根笔，只是动得更快。
- GPU 是 4×4 一共 16 个画笔，每个只负责一小块，同时下笔。
- 高端 GPU 感觉有无数支笔，直接出来一只全彩、带立体光影的鸭子。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-04-duck-progress-20261210163833-93652c7e.png)

这个反差一出来，什么都不用解释了。

## 04、飞过峡谷，看见龟背上的山林

最后一个 Case，镜头一路飞过星空下的峡谷、沙丘上的石拱和红叶秋林，最后拉远，来一个大反转。

（感觉身临其境一样）

难就难在一镜到底，中间只要有一次穿模，或者镜头卡一下，整段的沉浸感就全没了。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-08-sandstone-arch-20261210163835-522e7d37.gif)

提示词：

```text
帮我做一个浏览器里能实时播放的横版 3D 飞行镜头，从星空下的水面和绿色峡谷起飞，有彩色飞鸟从镜头前掠过，接着贴着沙丘穿过一座有层叠纹理的砂岩石拱，飞进红黄交织的秋色山林，最后镜头拉升露出背着整片大陆游向黑洞的星龟。全程连续飞行不穿模，支持自动播放、暂停和重播。
```

MiniMax M4 交出来的这一段，我反反复复看了好几遍。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-07-canyon-birds-20261210163834-2db7f048.png)

开场镜头贴着水面往前飞，水里倒映着星云，一群彩色的鸟从眼前掠过，纵深感一下子就出来了，很有电影开场的味道。

飞出峡谷，脚下变成金色的沙丘，迎面是一座砂岩石拱，红褐和米白的岩层一层压着一层。镜头从拱门正中间穿过去。穿出来那一下，视野豁然开朗，漫山的枫叶，远处是云雾里的雪山。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-09-autumn-forest-20261210163836-9c32645a.png)

但真正让我起鸡皮疙瘩的，是最后十几秒。

镜头一路往上拉，你才发现，刚才飞过的峡谷、沙丘、秋林和雪山，全都驮在一只巨大的龟背上。星龟慢慢划着四肢，背着整片大陆游向远处的黑洞。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-10-turtle-reveal-20261210163839-75ef6ae8.gif)

GLM-5.4 的版本更稳。龟背刚露出来时，峡谷里的河道还清清楚楚，你能一眼认出刚才飞过的路线。M4 拉得更远、更早，整只星龟一下子出现在画面。前者让人恍然大悟，后者让人直接“哇”出声。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-11-turtle-comparison-20261210163839-81480703.jpg)

## 05、为什么推荐讯飞星辰 MaaS 平台

三个模型，背后是三家公司。

如果分开用的话，就得维护三个账号，每个账号都要充值。

我自己就开了好多账号，GLM-5.4、MiniMax M4、DeepSeek-V4.1-Flash-1017 都在用，说实话，有时候自己都忘记 API key 放哪里了。

专门在 Obsidian 上建了一个重要信息来记，就这，仍然感觉乱七八糟的，有时候就失忆了。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-20261210174600.png)

用讯飞星辰 MaaS 平台的话，就只需要一个 API key 就行了，账单也只需要维护一份。DeepSeek Harness 里配一次，换模型就很简单了。

说人话就是，维护一个 API key，等于拥有了 DeepSeek-V4.1-Flash-1017+GLM-5.4+MiniMax M4 的综合能力。

反正对于我这种经常多模型协作的人来说，是爽歪歪的。

那三款模型的速度怎么样呢？

我拿同一个接口给三款模型发了 15 次请求，包括 Coding 场景和 Work 场景。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-12-streaming-benchmark-20261210163841-293e7cd7.png)

DeepSeek-V4.1-Flash-1017 仍然是一马当先，1 秒出头就开始返回首字，每秒两百多个 Token，二十来秒就把限流器写完了。改代码、查资料这种要来回好几轮的活，交给它最顺手。

MiniMax M4 花在思考上的 Token 差不多是 DeepSeek 的三倍，GLM-5.4 差不多是两倍多。

长文档查询还有个意外收获。第二轮问同一份文档时，前缀缓存几乎全部命中，DeepSeek 和 M4 的命中率都在 99% 以上，DeepSeek 整轮不到 9 秒就答完了。

## 06、讯飞云 CLI

讯飞其实给 Agent 准备了一个命令行工具，叫讯飞云 CLI，一行命令就可以安装。

```bash
npm install -g @xfyun/cli
```

装好后，用 `xfyun maas connect dsh` 就能把配置直接写进 DeepSeek Harness。默认只预览，不加 `--apply` 参数的话不会改动本机文件，这点我挺喜欢。接入完成后还会留下一张回执单，哪天不想用了，拿着回执单跑一条 `disconnect` 就能恢复原样。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-13-cli-workflow-20261210163843-c2666610.png)

这个 CLI 最让我心动的，是它能把讯飞开放平台的 AI 能力交给了 Agent 去调用。

讯飞在语音处理方面的能力很强，以前想用你得自己翻文档、创建应用、拼鉴权参数。现在跑一下 `xfyun skill install --auto`，CLI 会把自带的 `xfyun-console` Skill 装到本机的 Claude Code、Codex 这些 Agent 里，DeepSeek Harness 用 `--target` 指定一下目录就行。

装好以后，Agent 自己就知道怎么用这些能力了。

比如在 DeepSeek Harness 里丢一份 PDF，让它转成 Markdown，Agent 会先查能力清单，看完说明，再跑 `xfyun run ocr` 把文件导出来。语音合成、会议转写、知识库问答、生成 PPT 也是一样的路数。

## 07、价格怎么算？

先看讯飞星辰 MaaS 模型广场的公开价。

- GLM-5.4：每百万 Token 输入 8 元、输出 28 元
- MiniMax M4：每百万 Token 输入 5 元、输出 20 元
- DeepSeek-V4.1-Flash-1017：原价输入 2 元、输出 8 元，正在限时 5 折，折后输入 1 元、输出 4 元

讯飞开放平台的年终大促里有一张7折礼品卡，余额永久有效，能直接抵扣星辰 MaaS 的按量后付费账单，这一点可能很多人没注意到。趁这波跨平台抵扣的隐藏羊毛没改规则，建议先囤上，每张最低充700元得1000元，购买张数不限。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-14-prepaid-card-pipeline-20261210183219-8990bcdc.jpg)

用上这张卡，GLM-5.4 和 MiniMax M4 等于直接打7折。DeepSeek-V4.1-Flash-1017 在5折的基础上还能再打7折。

讯飞开放平台的年终大促里还有语音能力API的折扣、满99抽奖等活动。注意，能直接用在讯飞星辰 MaaS 平台上的仅限 7 折礼品卡。

## ending

折腾完这四个 Case，说实话，我对国产模型的印象又刷新了一次。

![](https://cdn.paicoding.com/stutymore/xunfei-maas-deepseek-harness-review-20261210161256.png)

在算力如此紧张的情况下，依然能掏出这样令人眼前一亮的模型，说实话，挺不容易的。

尤其是 MiniMax M4，这次的口碑是真的反转了。

从前面的 Case，大家应该就能感受出来，GLM-5.4 和 MiniMax M4 能力都挺强的，跑出来的效果都超出了我的预期。

嗯，真比拉完了的 GPT-6.2 Astra 强多了，别不信。

现在就按照我说的，把它们接入到 DeepSeek Harness 跑起来吧，你绝对会大吃一惊。

我们下期见。
