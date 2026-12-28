---
title: RunningHub + Seedance 2.5 flash 让视频的门槛彻底没了（2元也能出大片？）
shortTitle: RunningHub 2.0 敦煌莫高窟实测
description: 2元也能出大片？在 RunningHub 2.0 用 Seedance 2.5 720P flash 实测拍了一条 45 秒敦煌莫高窟营建短片《一窟生》，附云片场 3D 洞窟预演、RH Upscale 放大到 1080p、四大视频模型同题对比与聚光营地开源画布。
keywords:
  - RunningHub
  - Seedance 2.5
  - 敦煌莫高窟
  - AI 视频
  - 云片场
tag:
  - AI
category:
  - AI
author: 沉默王二
date: 2026-12-22
---

大家好，我是二哥呀。

一千多年前，一座刚刚凿好的洞窟，墙上的草泥还没有干透，画工是怎么蹲在脚手架上，借着一盏油灯的光，把飞天一笔一笔画出来的？

【视频占位符：《一窟生》敦煌莫高窟营建短片，45 秒，AI 生成】

PS：飞天是佛教里的一种艺术造型，身上有条长长的飘带，看起来像在空中飞舞一样。敦煌莫高窟的壁画里，到处都能看到飞天。

正好这两天 RunningHub 在搞活动，用 `Seedance 2.5 720P flash` 生成一条 45 秒的视频，只要 2 块钱左右。

一瓶矿泉水的钱，就能出大片？

于是我干脆照着敦煌研究院公开的古法工序，在 RunningHub 2.0 上从零开始，拍了一条莫高窟的营建短片，名字叫《一窟生》。

片子里凿岩壁的铁锤声、抹草泥的沙沙声、研磨青金石的声音，还有最后吹灭油灯的那一下，全都是视频模型自己生成的。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-20261223121658.png)

放在以前，想拍这样一条片子，建模、灯光、分镜、后期，至少得 10 个人的小团队。

现在，从画图、摆摄影机、生成视频、把视频高清到 1080p，再到最后的剪辑，我一个人在 RunningHub 2.0 里就全部搞定了。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-20261223132929.png)

打开 RunningHub 以后，点左上角的「创作」会进到 Runow，画图和生成视频都在这里；旁边的「画布」会进到 rhTV，摆摄影机、高清视频和剪片子，都在这里完成。

## 01、云片场

莫高窟，和我们平时见到的石窟不太一样。

根据敦煌研究院的资料，莫高窟的崖壁是沙子和碎石子粘在一起形成的，粘合性不强，没法像龙门石窟那样，直接在石头上雕刻。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-20261223133110.png)

所以当年的工匠，只能一点一点往崖壁里挖，挖出一个方方正正的洞，再在里面用泥——塑佛像，用笔——画壁画。

整个窟顶看上去，像一只倒扣过来的斗。斗是古人用来量米的器具，所以这种洞顶叫覆斗顶。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-05-cave-ceiling-20261223171732-9ddd3594.jpg)

洞挖好以后，还要先在坑坑洼洼的墙面上抹一层掺了麦秸的泥。等泥干了，再刷一层白粉打底，最后才能在上面作画。

这么复杂的一个结构，只靠文字描述，模型是很难出效果的。所以我先到 rhTV，用云片场把洞窟搭出来，顺便定好摄影机的位置。

在菜单里找到「云片场」，点进去以后选「片场预演」。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-03-cloud-studio-entry-20261222183552-c4ef1bf0.jpg)

云片场里有一个跑在云端的 Blender Agent。不会 3D 建模也没关系，只要用大白话告诉它你想要什么，它就会帮你把场景搭出来。

我先让它照着盛唐时期覆斗顶的样子，搭了一个简单的模型。

洞外是一面 25 米高的崖壁，半腰上架着木头栈道。洞里深 6 米、宽 5 米、高 5.5 米，靠右边的墙搭起来脚手架，最上面一层蹲着一个匠人，手边放着一盏小油灯。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-04-cloud-studio-blender-20261222183553-dc856984.jpg)

确认没问题以后，我又让它专门调了灯光。

先把场景里原本从顶往下照的灯全部关掉。然后在工匠左手边，放一盏小灯当作油灯。最后让一束光从洞口斜着照进来。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-20261223152602.png)

这样一来，洞里大部分地方都是黑的，只有油灯周围一小圈是亮的。

后面生图的时候，如果不告诉模型光从哪儿来，它很容易把洞里每个角落都照亮。墙上连个影子都没有，看着不像一千多年前的石窟。

灯光调好以后，我又让 Blender Agent 在洞里洞外架了三台摄影机，并检查脚手架的横梁会不会挡住画工和壁画。最后，每台摄影机各拍一张图，放进画布。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-09-three-cameras-20261223171732-8ed1730e.jpg)

图里的东西都是白模，也就是只有形状、没有颜色的模型。白模不好看，但洞有多深、人蹲在哪儿、灯放在哪儿，一眼就能看清楚。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-05-canvas-3-angles-20261222183554-197c4b71.jpg)

这三台摄影机，一台在崖壁外面，斜着往上拍整面崖壁；一台放在洞窟里的地上，往上拍洞顶和脚手架；还有一台架在脚手架最上面，贴着墙从侧面拍画工。

搭模型用了 203 个积分，调灯光和摆摄影机用了 132 个积分，加起来一共 335 个积分。

白模做到这一步就够了。崖壁上的沙石、墙上的草泥、油灯的火苗，这些细节就交给 Runow 去生成。

## 02、画首帧

切到 Runow 以后，在左下角选「图片」，模型选「全能图片 G-2.6-高质量」，画幅选 16:9，档位选 1K 高质量。

这一档的纯文字生图是 20 积分一张，带一张参考图是 26 积分一张。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-06-runow-image-setup-20261222183554-7540ff84.jpg)

生成视频的时候，可以先给模型一张图当作视频的首帧，模型会按照这张图的信息往下拍。所以《一窟生》的 7 个镜头，我都是先生成首帧，再生成视频。

这样同一个人在不同镜头里，长相和衣服才不会前后不一致。

《一窟生》最核心的是第 5 个镜头，也就是画工在油灯下给飞天画飘带的那一幕。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-12-shot5-brush-20261223171732-945a0522.jpg)

我把云片场里的白模图当作参考图，在 Prompt 里要求拍摄角度，以及画工、油灯和壁画的位置，全都照着白模来。

还要把画工的长相定下来。

我设定的画工三十五岁上下，人很瘦。身上穿着一件洗得发旧的粗麻短衣，右边颧骨上还蹭了一小块蓝色的颜料。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-13-shot5-painter-20261223171733-e3e1bd60.jpg)

右边的墙上，画着一位飞天，手里捧着莲花，正往左边飞。

飞天裙子的颜色已经涂好了，但飘带还只有线稿，画工的笔尖正好落在这里。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot5-keyframe-20261222183603-7bb406fb.jpg)

镜 5 定下来以后，再回头定其他几个镜头。

镜 1 的时间是傍晚，戈壁上刮着大风，两个石匠腰上拴着麻绳，站在木栈道上，抡着铁锤往崖壁里凿。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot1-keyframe-20261222183601-cdde819b.jpg)

镜 2 的洞刚挖好，里面的光线很暗，一个泥瓦匠拿着一把旧抹子，把掺了麦秸的草泥抹到坑坑洼洼的墙上。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-16-shot2-keyframe-20261223171733-032070ef.jpg)

镜 3 拿镜 5 当参考，让画工的袖口和沾着颜料的手保持一致。镜头凑得很近，从上往下拍洞口的一张石桌。画工握着石杵，在石臼里捣着青金石，旁边放着一钵朱砂粉和一碗牛皮胶。颜料要和胶调在一起，才能牢牢粘在墙上。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot3-keyframe-20261222183602-b082f148.jpg)

镜 4 能看到脚手架，还有一幅淡淡的飞天草图。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot4-keyframe-20261222183603-caf8befb.jpg)

镜 6 挪到了壁画正前方偏左一点，距离更近。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot6-keyframe-20261222183604-8b4989b6.jpg)

这时候，飘带和裙子都已经上完了色。画工右手拿着一支细毛笔，笔尖停在飞天眼睛前面的地方，就差最后一笔，把眼珠点上。

这 6 张首帧都是直出，一共花了 147 个积分。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-07-runow-6-keyframes-20261222183555-6af40776.jpg)

## 03、生成视频

首帧好了，就可以生成视频了。

在左下角把「图片」切换到「视频」，模型选 Seedance 2.5 Flash，分辨率选 720p。再勾上「有配音」，模型会把画面里该有的声音一起生成出来。

然后把前 6 个镜头依次提交进去，每个镜头 5 到 8 秒。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-08-runow-video-setup-20261222183555-e79483ca.jpg)

镜 5 的细节最多，这 8 秒的 Prompt 我是这么写的：

```
贴壁中近景，摄影机从画工右肩后缓慢向前推近笔尖。昏暗石窟内，只有左下方那盏油灯照亮画面，火苗轻晃。0 到 4 秒，画工稳稳悬腕运笔，细毛笔尖贴着粗糙草泥壁面顺着土红稿线向右上方滑出，留下一道湿润鲜亮的青金石蓝飞天飘带。4 到 6 秒，画工微微收回手腕，笔尖轻蘸左手陶碟里的深蓝颜料，呼吸沉稳。6 到 8 秒，笔尖再次落壁续画飘带尾端，粗糙地仗肌理与画工手背明暗随火苗微动。保留灯芯轻微噼啪声、画工轻微呼吸声和毛笔轻擦泥壁的摩擦声。
```

大家可以留意一下，我是按秒来写动作的，0 到 4 秒的时候画工正在赶进度，4 到 6 秒的时候正在蘸颜料，6 到 8 秒的时候接着画。

回到 rhTV 的画布，选中镜 6 的视频。点上方的「捕捉帧」，再把进度条拖到第 3 秒。点「截当前帧」，再把这张图加进画布。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-09-rhtv-capture-frame-20261222183556-fbd76792.jpg)

拿着这张截图回到 Runow，准备生成镜 7 的首帧。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot6-captured-frame-20261222183604-bb7431ed.jpg)

这次的 Prompt 只改时间，不动构图。

飞天的姿势、位置、手里的莲花、飘带的方向，全都不动，只把画工、毛笔和油灯去掉。

一千年过去了，墙上的草泥出现了裂纹，朱砂红的裙子也氧化成了发暗的褐红色，但飞天的神采，千年未变。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-shot7-keyframe-20261222183605-e6d29fec.jpg)

然后把这张图交给 Seedance 2.5 Flash，生成了一段 7 秒的视频。

【视频】

7 个镜头加起来 45 秒，每个都是一次生成，一共花了 5623 个积分。

## 04、高清到 1080p

有一说一，用 Seedance 2.5 Flash 拍整条片子，人物的动作和镜头的移动，前后都衔接得很自然。

但画质毕竟只有 720p。所以我把镜 3、镜 5 和镜 7 拉进了 rhTV 的画布。选中视频节点后，点「画质」，再找到「高清放大」。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-10-rhtv-upscale-setup-20261222183557-c644bd3b.jpg)

RH Upscale 能把 720p 的视频放大成 1080p，720p 放大时糊掉的细节，1080p 都能重新补出来。

放大以后，视频的码率提高了 6 到 7 倍。码率可以简单理解为每秒视频里装了多少个数据，数据越多，能留住的细节就越多。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-upscale-before-after-20261222183606-33ef0fe3.jpg)

## 05、剪辑

素材齐了以后，在 rhTV 的画布里打开 Quick Cut，把 7 个镜头按顺序拖到底部的时间线上。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-12-quickcut-timeline-20261222183558-e7064133.jpg)

镜 1 我只留了前半段，风声夹杂着一下一下的凿石声，拿来做开场正合适。

整部片子最打动我的，是镜 6 到镜 7 之间，从一千年前跳到一千年后的那个转场。

画工吹灭油灯，白烟散开，画面暗下来，接着“咔哒”一声，手电筒亮了。画工消失了，但他的作品流传了下来，艺术就这样被我们看到了。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-transition-1000years-20261222183634-cb1a98f7.gif)

最后点 Quick Cut 右上角的「导出」，规格选 1080P、MP4、24 fps，再勾上「导出时包含音频」。

最终导出的成片一共 44.7 秒，剪辑和导出都不消耗积分。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-13-quickcut-export-20261222183559-2b9c8e81.jpg)

我把《一窟生》从头到尾用到的东西，都整理在了一张画布里。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-14-juguang-publish-20261222183559-1ae4d8ab.jpg)

云片场拍的三张白模图、7 张首帧、从镜 6 截下来的那张图、放大视频用的 RH Upscale 节点，还有所有的 Prompt，都在里面。

这张画布我也发布到了 RunningHub 的「聚光营地」，并打开了允许克隆，大家可以去体验一下。

## 06、模型对比和成本

在 Runow 里打开镜 5 的作品信息，点「复用生成设置」。首帧和 Prompt 都不动，时长统一改成 5 秒，保留原声，然后在左下角切换模型。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-11-runow-model-switch-20261222183557-ba1dcc3a.jpg)

Seedance 2.5、Seedance 2.6 和 HappyWan Standard 都有 720p 的档位，但是可灵 4.5 Preview 在「自由创作」里只有 480p 和 1080p 两个选项。所以可灵我选了 1080p，另外三款都用 720p。

四款模型用的是同一段 Prompt：

```
贴壁中近景，摄影机从画工右肩后缓慢向前推近笔尖。昏暗的盛唐石窟内，只有左下方一盏油灯照亮画面，火苗轻晃。画工左手托青金石颜料碟，右手执细毛笔稳稳贴壁运笔，顺着草泥壁上的土红草图勾出一段青金石蓝飞天飘带，笔尖走过处留下湿润矿物色泽。壁面粗糙肌理与画工手背明暗随火苗微动。保留灯芯轻微噼啪声和毛笔轻擦泥壁声。
```

四条 5 秒的视频，一共花了 3592 积分。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-compare-4models-grid-20261222183632-0084edd6.gif)

大家重点看画工右手的笔尖，还有墙上那道还没上色的草图。

可灵 4.5 Preview 花了 1125 积分，目前在 RunningHub 上首发上线，活动价最低 0.12 元/秒。

Seedance 2.6 花了 1141 积分，最低 0.15 元/秒，它画出来的蓝颜料最像刚刷上去的。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-compare-4models-grid-20261222183600-d831436a.jpg)

Seedance 2.5 花了 951 积分，镜头最稳。

HappyWan Standard 同样在 RunningHub 首发上线，只花了 375 个积分。预算不多、动作又简单的镜头，用它就很合适。

现在正赶上 RunningHub 的双十二和年终双旦大促。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-02-promo-pricing-20261222183551-aaf608c3.jpg)

> 创作说明：文中的人物、洞窟场景图片和视频，都由 RunningHub 里的图片模型和视频模型生成，剪辑也在站内完成。界面截图和积分消耗是 2026 年 12 月 22 日的实测记录。

## ending

片子里的覆斗顶、地仗、白粉打底，还有画工蹲在木架上的样子，都是我照着敦煌研究院公开的资料，一条一条写进 Prompt 里的。

这些资料背后，是几代人守在大漠里，花几十年一点点临摹、修复、考证出来的。

![](https://cdn.paicoding.com/stutymore/runninghub-dunhuang-review-20261223162053.png)

当年蹲在木架上画飞天的画工，大概率没有在墙角留下自己的名字。

但他的画作，传承了千年，成为我们的文化瑰宝。

所以文章最后，我想把敬意留给那些籍籍无名的工匠们。

也致敬敦煌研究院，和一代又一代守在莫高窟的人。

如果你也想试试，可以去 RunningHub 的聚光营地，找到《一窟生》，一键克隆下来。换个朝代，或者换成你家乡的古建筑，改几句 Prompt 就能让他们重现当年的盛况。

我们下期见。
