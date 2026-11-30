# 二哥的 AI 写作仓库

这个仓库存放公众号和网站文章，内容只有四类：AI 产品与模型测评（部分是商单）、开源项目/插件/工具推荐、Agent 技术与面试题、视频口播稿。

## 目录与提交
- `docs/src/sidebar/itwanger/ai/`：AI 文章，文件名用小写字母加连字符，如 `qwen4-max-review.md`
- `sucai.md`（仓库根目录，不进 git）：当前文章的素材和开头，动笔前先读
- `docs/src/ai/` 是软链接，指向独立仓库 itwanger/ai-better，提交时用 `git -C docs/src/ai`
- 改了 `docs/src/ai/video/readme.md` 后运行 `node docs/src/ai/scripts/gen-readme.mjs`，生成结果和 readme 一起提交
- frontmatter 照抄同目录最近一篇文章的字段（title、shortTitle、description、keywords、tag、category、author、date）

## 按内容类型的写作约束

**测评**
- 写"实测"必须真的跑过，提示词和关键输出原样保留
- 跑分、价格、上下文长度等数字只引用官方页面或自己的实测结果，并写明出处；查不到的写"未公开"，不能估

**商单**（用户说明是合作稿时适用）
- 写法和普通文章一样，不单独标注
- 品牌方提供的数据写成"官方称……"，不能当成二哥的实测结论
- 不写"最强""第一""吊打"这类绝对化用语，不点名贬低竞品

**开源项目 / 插件 / 工具推荐**
- 写稿当天核实：仓库地址、Star 数、许可证、是否还在维护
- 安装和使用命令必须实际跑通
- 说清楚它解决什么问题、和同类工具相比有什么不同

**口播稿**：用 wanger-video-script-gemini 或 wanger-video-script-opus4.6 Skill。要点：短句、口语、一句一个意思；按每分钟约 220 字估算时长；不出现读不出来的符号、表格和长链接。

## 核实资料
- 一手资料优先：官方博客、文档、GitHub、原帖
- 读网页、公众号、X 原帖时优先抓取一手页面；读不到时说明是哪个链接，再换 agent-browser 或浏览器工具补读
- 模型名称和版本以写作当天的官方信息为准；和旧版本对比时注明是哪一代

## 公众号排版
- 文章正文不使用 Markdown 表格（公众号无法正常排版），对照信息改用无序列表或短段

## 其他工作流（细节在各自的 Skill 里）
- 配图：wanger-hand-drawn-image，指定像素风时用 wanger-pixel-image
- 视频：wanger-pixel-remotion，点名小超时用 chao-remotion；产物只放进视频项目目录，不写到仓库根目录
- 知识星球、题库同步、视频链接同步：用对应的 zsxq-*、feishu-question-bank-sync、video-sync Skill
