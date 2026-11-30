---
title: 自从吸上了Gemini，根本停不下来。
shortTitle: Antigravity + Gemini 4 Neon 手把手复刻千与千寻九份雨夜
description: 在 Antigravity 里用 Gemini 4 Neon 从零搭出能开车、能切换主角的 GTA 6 浏览器原型，再用三轮迭代复刻《千与千寻》风格的九份雨夜航拍，实测 WebMCP、进度清单与插件工具。
keywords:
  - Gemini 4 Neon
  - Google Antigravity
  - Swarm
  - WebMCP
  - Three.js
  - AI Agent
tag:
  - Agent
category:
  - AI
author: 沉默王二
date: 2026-11-27
---

大家好，我是二哥呀。

自从用上 Antigravity 和 Gemini 4 Neon 后，我是真的上头。

甚至我在某社区的 feed 流里，清一色都是 Antigravity 和 Gemini 相关的内容。

先来看我用 Antigravity+Gemini 4 Neon+Seedance+Blender 搞出来的一个 Case 效果。

【视频】

我个人感觉已经是电影级别的了。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127151732.png)

提示词稍后我会双手奉上。

先继续往下看，这是我用 Gemini 4 Neon 做的 GTA 6，没有导入任何素材。

【视频】

感觉还可以，对吧，如果搞点素材，效果应该就逼真多了。

先来看 GTA6 的第一句提示词，用 grill-me 命令让它反过来向我提问，把需求问清楚：

```text
我想复刻一下 GTA 6 /grill-me
```

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127142643.png)

接着用 `/plan` 把开发范围定下来，目标是一个能玩、能录屏的版本。然后用 swarm 命令开启蜂群模式，让多个 Agent 并行开发。

```text
/swarm 开始开发吧
```

主角 Lucia 先从海滨步道走到路边，按 F 键上车。然后时间切到黄昏，车子沿着 Ocean Drive 一路加速。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-02a-gta-gameplay-20261127140921-969255a5.gif)

按 Tab 键还能切换主角。镜头先从 Lucia 身后升到街区上空，再落到 Jason 身后。戴上耳机，还能听到车里的电台。

[](https://cdn.paicoding.com/stutymore/gemini-4-neon-02a-gta-gameplay-20261127140921-f3945032.mp4)

虽然没有任何建模，但实际体验下来，还挺完善的。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127144144.png)

连柏油路上的颗粒和双黄线，都是代码在 Canvas 上画出来的。声音则是用 Web Audio 实时合成的。

再看另一个我想复刻的作品，一段《千与千寻》风格的 30 秒无人机航拍。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-community-drone-20261127134335-2a986fa9.gif)

这里要提醒大家一点，谷歌最近经常重置额度，有时候我只用了不到 10%，就又给我重置了。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127130035.png)

太疯狂了。

先在 Antigravity 里输入 `/plan`，再把下面这段需求发过去，让它先定好目录结构和开发计划。

```text
/plan 我想在当前目录做一个《千与千寻》风格的九份雨夜 30 秒无人机航拍网页，零外部 3D 模型和音频文件，纯用本地 Three.js（./node_modules/three/）与原生 ES Modules 实现。

帮我分成三轮迭代计划：
第一轮先出能跑通的基础原型，确认山坡、石阶和四层茶楼的空间关系。
第二轮按模块并行补齐贴图、山城建筑群、悬链线红灯笼和深海海上列车。
第三轮做浏览器截图自查，修掉遮挡、反光和着色器瑕疵，再补雨雾、泛光后处理、30 秒五镜头自动运镜和导演控制台。
```

按照计划，Gemini 4 Neon 先做出了第一轮原型。打开 `http://localhost:8765/` 后，画面是这样的。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v1-baseline-20261127134242-c389a0f1.png)

是不是很 low？

别着急。

第二轮，我们用 `/swarm` 命令把整个场景拆成五个独立的文件，并行开发。

```text
/swarm 基于当前的 v1 原型升级到 v2，请按模块并行分工，每个模块独立建文件并在 src/main.js 里装配：
1. 贴图与地形组：实现 src/textures.js（障子窗、木板、屋瓦、湿石板、书法灯笼与招牌）和 src/terrain.js（共享山坡高度函数、远山剪影与山坡树丛）。
2. 建筑与街景组：实现 src/teahouse.js（四层飞檐阿妹茶楼与 13 栋周边山城民居）和 src/street.js（竖崎路石阶、老街牌坊与悬链线红灯笼串）。
3. 海洋与列车组：实现 src/seaTrain.js（自定义 GLSL 夜间海面、水上铁道、发光四节海上列车、弯月与渔火）。
4. 验收员：改动合并后启动页面，打开浏览器截取茶楼视角与海面视角两张图，检查控制台报错和视觉穿模。
```

这次的效果就还可以了。下面是山城和阿妹茶楼的视角，和 v1 的棕色方块相比变化很大，飞檐、窗格、红灯笼和周边的民居都做出来了。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v2-assets-20261127134242-09b38a1f.png)

第三轮，我们先修复 v2 里的问题，再把自动运镜加上。

```text
结合刚才两张 v2 截图里发现的 5 个问题，做第三轮电影感升级：
1. 修复穿模与反光：调整横竖两块“阿妹茶樓”招牌位置并移除遮挡灯笼；提高屋瓦粗糙度到 0.64 并收紧点光源衰减，消除邻居家屋顶的泛白圆斑。
2. 重写海面与跟拍：把海面着色器改成多倍频各向异性波纹并加大海面做径向雾化；星光和渔火改用径向渐变贴图；缩小列车巡航区间，并在海上列车镜头里动态追踪列车位置。
3. 补齐电影感氛围：接入 ACESFilmicToneMapping 与校准阈值后的 UnrealBloomPass；新增 src/atmosphere.js（斜落雨丝、漂浮山雾、烟囱蒸汽、萤光微粒与 Web Audio 雨夜海浪风铃声）。
4. 补齐运镜与导出：新增 src/cameraDirector.js，实现 30 秒五镜头自动无人机运镜、自由漫游切换、一键录制 WebM 短片，并配一个可隐藏的导演控制台表单。
改完后重新截图验收四个代表机位，确认控制台零报错。
```

这次效果是不是就很 nice 了。

先看第一张截图，是从竖崎路石阶往上拍的视角，右下角是我们的导演控制台。红灯笼的暖光、木窗格、二楼的面具、斜着落下的雨丝和湿润的石阶放在一起，一下子就有了电影里的那种感觉。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v3-shot1-alley-20261127134243-1b52460e.png)

第二张是镜头拉远后的老街全景。前景的“九份老街”牌坊、挂满红灯笼的石阶和半山腰的阿妹茶楼层层叠在一起，和最初 v1 的那四个棕色方块对比，差距不用多说。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v3-shot5-panorama-20261127134247-14a6d10f.png)

不过对比一下，Three.js 网页版受限于浏览器实时渲染，画面还是不够真实。于是我在 Antigravity 里又做了一版升级，换成电影级质感，先看最终效果。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v2-cinema-20261127151339-f2bb2a3f.gif)

升级后的效果是不是和 Three.js 那版拉开档次了？

我先让 Antigravity 检查了一遍本机环境，确认这台 Apple M3 Max 配了 128 GB 统一内存和 40 核 Metal GPU，还装了 Blender 5.2.1 LTS。视频增强这块，我选了火山方舟的 Seedance 2.5，用本机已安装的命令行工具 `arkcli` 就能发起调用。

整套升级分成了三步，Antigravity 全程在后台写脚本、跑渲染和做抽帧检查。

第一步是用本机 Blender 建出三维场景并固定运镜。

第二步是把预演视频交给 Seedance 2.5 做写实增强。Antigravity 通过 `arkcli +gen` 传入预演视频作为参考，同时加上 `--generate-audio` 开启同步环境音生成，让模型顺着 Blender 定好的镜头轨迹和构图，补上青石板、小吃摊、撑伞的行人和流动的山雾。

第三步是用本机 `ffmpeg` 做后期合成。

下面这张 3×2 对比图里，上面一排是本机 Blender 预演，下面一排是 Seedance 2.5 增强后的画面。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-jiufen-v2-before-after-20261127151339-703d789f.png)

体验完 Case 后，再来说说反重力最近几天的一些大更新，感觉这个 Harness 做得越来越强了。

## 01、WebMCP

11 月 25 日，Antigravity 发布了一项很有意思的更新，叫 WebMCP。

说句人话就是，以前想让 Agent 帮你填写表单，它只能先截图，再根据按钮的坐标去点击；有了声明式 WebMCP 之后，不用重写前端，只要在 HTML 的 `<form>` 标签上加几个属性，浏览器就能自动生成一份 JSON Schema，把这个表单变成 Agent 可以调用的工具。

WebMCP 运行在浏览器的标签页里，没有后端服务，也不通过 HTTP、SSE 或者 stdio 传输数据，网页本身就负责注册工具。另外，目前只支持 Tools，不支持传统 MCP 里的 Resources 和 Prompts。

WebMCP 会根据页面的类型分成了声明式和命令式两套接口。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-13-webmcp-20261127140931-f35abd8e.png)

声明式接口适用于普通的 `<form>` 表单。先在 form 标签上写 `toolname`、`tooldescription` 和可选的 `toolautosubmit`，再给需要补充说明的控件加上 `toolparamdescription`。浏览器会自动读取表单里的 `<label>`、`<select>` 选项、`required` 和 `min/max` 限制，生成一份完整的 JSON Schema。

以导演控制台为例，改造时只需要补上下面这两段代码：

```html
<form
  id="director-form"
  toolname="configure-jiufen-drone-scene"
  tooldescription="Adjust the Jiufen Spirited Away 3D drone shot, night mood, rain, mountain mist, and lantern warmth."
  toolautosubmit
>
```

```javascript
form.addEventListener('submit', (event) => {
  event.preventDefault();
  syncFromForm();
  if (event.agentInvoked && typeof event.respondWith === 'function') {
    event.respondWith(Promise.resolve(JSON.stringify({ applied: true, mood: state.mood })));
  }
});
```

如果是动态切换路由的单页应用，或者不适合写成表单的复杂逻辑，就要改用命令式接口 `document.modelContext.registerTool()`。

如果你手头有带查询表单或配置表单的网页项目，可以把下面这条指令复制进 Antigravity，试着改造一遍：

```text
请先用 Modern Web Guidance 技能检索 webmcp 与 agentic-forms 指南，检查当前项目的筛选表单，按规范补上 toolname、tooldescription 与字段级 toolparamdescription。只读筛选允许 toolautosubmit，涉及删除或提交的按钮保留人工确认；同时在 submit 事件里处理 event.agentInvoked 和 event.respondWith()，加上 :tool-form-active 高亮样式并在浏览器里验证零报错。
```

## 02、Progress Checklist

11 月 24 日，Antigravity 正式上线了 Progress Checklist（进度清单），用来解决长任务看不到进度的问题。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-14-progress-checklist-20261127140934-419b7230.gif)

任务结束后，清单会收起成一行「5/5 steps」。点开后，还能看到五个步骤和各自的完成状态。

这个功能是默认开启的，不需要配合 `/plan`、`/goal` 就会出现，跑长程任务的时候对用户会更友好一些。

当然如果你想看一下效果的话，可以用下面这条提示词。

```text
/plan 重构当前项目的配置加载模块，把散落的环境变量读取统一放到带类型校验的配置中心，补齐缺失键名的启动报错提示和单元测试。请用 Progress Checklist 分步跟踪现状梳理、重构、单测和回归验证，每一步都要保留真实命令输出后再勾选完成。
```

## 03、MCP Apps

11 月 25 日，Antigravity 正式支持了 MCP Apps，外部的 MCP 服务器可以把完整的交互界面嵌入到工作区里。同一时间上线的还有 CodeRabbit 的 Antigravity 插件，查看代码安全检查结果和审查批注时不用再切到网页，在写代码的工作区里就能边看边改。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-15a-mcp-apps-ui-20261127140934-e5b55429.png)

MCP Apps 遵循的是 Model Context Protocol 官方的 UI 扩展规范（标识符为 `io.modelcontextprotocol/ui`）。

先说界面资源。MCP 服务器在工具定义的 `_meta.ui.resourceUri` 字段里，指向一个单文件的 HTML 模板，这个模板的地址以 `ui://` 开头，MIME 类型固定为 `text/html;profile=mcp-app`。宿主（这里就是 Antigravity）调用工具时，会先拉取这份模板，再把它渲染到隔离的 Sandbox iframe 里；如果客户端比较旧，不支持这个 UI 扩展，工具会自动改为返回普通文本。

再说双向通信。宿主和 Sandbox 里的界面不共享 DOM，双方通过浏览器的 postMessage，按照 JSON-RPC 2.0 协议传递消息。宿主通过 `ui/notifications/tool-result` 和 `ui/notifications/host-context-changed` 两类通知，把工具参数、执行结果、主题和窗口的尺寸实时发给界面；界面也能反过来给宿主发请求，比如用 `tools/call` 调用其他 MCP 工具，用 `ui/message` 把用户勾选的结果写回对话，或者让宿主调整面板高度。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-15b-mcp-apps-protocol-20261127140935-b82d4b22.png)

接着是安全限制。因为界面代码来自第三方的 MCP 服务器，宿主会强制启用 CSP（内容安全策略），默认拒绝所有外部请求，只允许访问服务器在元数据里明确声明的域名。如果服务器什么都没声明，Sandbox 里的界面就完全不能访问外网，这样可以防止恶意脚本偷偷把工作区的数据传出去。

最后看界面的显示位置和开发工具。在 Antigravity 里，MCP App 可以显示在对话里的卡片、右侧的辅助面板（`aux_pane`）或者整页的工作区视图里。想自己开发一个，也不需要从头研究协议。在 Antigravity 里输入 `/mcp-app-development` 就能加载内置的开发 Skill，再基于官方 SDK `@modelcontextprotocol/ext-apps` 打包模板、接入主题变量，最后用 `mcp_config.json` 在本地调试。

`/generative_ui` 是模型临时写出来的一次性小组件，运行在 Sandbox 里，所有逻辑都在前端执行，适合画原理演示图；MCP Apps 背后连着真实的 MCP 服务器，可以访问你的代码库、数据库或线上工单，用户在界面里的每一次点击，都能触发一次真实的 `tools/call` 调用。

如果想自己做一个工作区面板，可以先新建一个目录，再输入这条指令：

```text
/mcp-app-development 帮我基于 @modelcontextprotocol/ext-apps 开发一个本地 Git 仓库体检 MCP App，工具扫描最近 30 天改动最频繁的文件和超大提交，通过 ui:// 单文件界面渲染成可按目录筛选的交互式看板，点击任意文件可反向触发 tools/call 读取对应的近期提交记录，并生成本地调试用的 mcp_config.json。
```

## 04、插件市场

11 月 26 日，Antigravity 推出了官方插件市场，把分散的组件打包成标准插件，可以一键安装。桌面端（左侧 Customizations -> Plugins -> Marketplace）和命令行（`agy plugin` 以及会话内的 `/plugin`）都能使用。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-16a-marketplace-20261127140936-6edd435c.png)

更重要的是，它采用的是开放标准 Agent Plugins Specification（agent-plugins.org），这个标准由谷歌、OpenAI、Amazon、Microsoft、Vercel 等公司共同推进。

一个插件的根目录只需要一份 `plugin.json` 清单，1.0 版本的必填字段只有 `$schema` 和 `name`。组件的路径只要放在约定的目录里，就能被自动识别。一个插件最多可以包含五类组件：

- Skills：放在 `skills/<name>/SKILL.md`，需要时才加载，平时不占用上下文。
- MCP Servers：在根目录的 `mcp.json` 或 `mcp_config.json` 里声明，支持 stdio 和 Streamable HTTP 两种方式。
- Rules：插件启用后一直生效的编码规范和安全约束。
- Subagents：有独立角色和工具权限的专用 Agent，比如官方的 flutter 插件里就内置了一个检查无障碍问题的 Subagent。
- Hooks：在会话启动时，或者工具调用前后自动运行的脚本。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-16b-plugin-components-20261127140937-c570b3af.png)

我在本机的终端里实际测试了 `agy plugin` 命令。执行 `agy plugin list` 后，可以看到已安装插件的来源和包含的组件。比如官方源 antigravity-plugins-official 里的 flutter 插件，装完后自带 25 个 Skill、1 个 Agent、2 条 Rule 和 1 个 MCP Server。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127150515.png)

除了常见的 install、uninstall、enable、disable，命令行还能迁移和检查插件。输入 `agy plugin import`，可以把 Gemini CLI 或 Claude 里已经配置好的插件迁移过来；想检查插件是否符合规范，就运行 `agy plugin validate --strict`，它会按照实际加载时的规则，逐项检查清单和文件。

我用本机的 modern-web-guidance-plugin 运行了一次 `agy plugin validate`。它先输出了组件统计 `skills 2 · agents 0 · rules 0 · hooks 0 · mcpServers 0 · sidecars 0`，然后发现了一条告警，`skills/chrome-extensions/SKILL.md` 的正文有 25528 字节，超过了单个文件 24000 字节的上限，加载时超出的部分会被截断。

另外，这条校验命令还支持传入 .zip 文件、GitHub 仓库链接，甚至整份 marketplace.json。工具只会把它们下载到临时目录做只读检查，不会安装，也不会执行里面的代码，很适合放在 CI 里检查团队内部的插件。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-17-plugin-validation-20261127140938-291fe6be.png)

如果你的团队已经积累了不少项目规则、排查问题的 Skill 和私有 MCP 服务，可以在仓库里输入下面这条指令，让 Gemini 4 Neon 把它们打包成标准插件：

```text
请参照 Agent Plugins Specification，在 ./team-devtools-plugin 目录下生成一套标准插件包：包含合法的 plugin.json、一个用于排查线上慢接口的 SKILL.md、一条禁止提交明文密钥的 Rule 和一份本地只读数据库 MCP 配置模板。生成完成后，在终端执行 agy plugin validate --strict ./team-devtools-plugin，修完所有报错和告警后再交付。
```

## ending

算下来，从 11 月 18 日 Gemini 4 Neon 发布到今天，才过去九天。

这段时间模型表现很稳定，Antigravity 几乎每天都有重要更新。有了 Progress Checklist，长任务的每一步都能看到；MCP Apps 把交互界面放进了工作区，WebMCP 让 Agent 能直接操作表单。插件市场则基于开放规范，让同一个插件可以在不同的 Agent 工具里通用。

![](https://cdn.paicoding.com/stutymore/gemini-4-neon-antigravity-jiufen-hands-on-20261127131545.png)

谷歌，这次真的太行了。

我们下期见。
