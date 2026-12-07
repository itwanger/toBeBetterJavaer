import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Page, PageOptions, PluginObject } from "vuepress/core";

// 题库总数以 readme.md 里的题目标题（### 开头）为准，和 gen-llms-txt.mjs 口径一致。
// 找不到 readme 时直接报错，避免把“0 道”发布到标题里。
const countAgentQuestions = (): number => {
  const candidates = [
    resolve(process.cwd(), "src/ai/video/readme.md"),
    resolve(process.cwd(), "docs/src/ai/video/readme.md"),
    resolve(process.cwd(), "ai/video/readme.md"),
  ];
  const readmePath = candidates.find((p) => existsSync(p));
  if (!readmePath) throw new Error("agentInterview: 找不到 ai/video/readme.md，无法统计题数");
  return (readFileSync(readmePath, "utf-8").match(/^### /gm) ?? []).length;
};

const agentQuestionCount = countAgentQuestions();

// 同一套题库的三个入口：网站是主站，GitHub 存源文件和视频工程，飞书只做分发
export const agentInterviewChannels = {
  name: "王二讲Agent：AI Agent 面试题",
  site: "https://javabetter.cn/ai/video/",
  github: "https://github.com/itwanger/ai-better",
  githubSource: "https://github.com/itwanger/ai-better/blob/main/video",
  feishu: "https://my.feishu.cn/wiki/AcJywdpZ9ioWSOkNTnVcuQ7enMb",
} as const;

export interface AgentInterviewMeta {
  title: string;
  shortTitle: string;
  summary: string;
  keywords: string[];
}

export interface AgentInterviewGroup {
  text: string;
  link?: string;
  children: string[];
}

const meta = (
  title: string,
  shortTitle: string,
  summary: string,
  keywords: string[],
): AgentInterviewMeta => ({
  title,
  shortTitle,
  summary,
  keywords: ["AI Agent 面试题", ...keywords],
});

export const agentInterviewMeta: Record<string, AgentInterviewMeta> = {
  "agent-memory-compaction-methods": meta(
    "说说 DeepSeek Harness 的上下文压缩原理", "DeepSeek Harness 上下文压缩",
    "理解工具结果裁剪、磁盘回读、结构化摘要和近期对话保留。",
    ["上下文压缩", "DeepSeek Harness", "Agent 记忆"],
  ),
  "xiaomi-ocr-0": meta(
    "Xiaomi-OCR-0 开源：本地 OCR 怎么用？", "Xiaomi-OCR-0 解读",
    "了解 Xiaomi-OCR-0 的本地部署、区域识别、模型训练和 MCP 接入。",
    ["Xiaomi-OCR-0", "OCR", "本地部署", "MCP"],
  ),
  "why-not-timestamp-in-system-prompt": meta(
    "为什么不能在 System Prompt 里放时间戳？", "系统提示词与时间戳",
    "结合 Prompt Cache 前缀匹配，理解动态时间戳对缓存命中、延迟和账单的影响。",
    ["System Prompt", "时间戳", "Prompt Cache"],
  ),
  "context-compaction-vs-kv-cache": meta(
    "上下文压缩会不会和 KV Cache 冲突？", "上下文压缩与 KV Cache",
    "理解只追加消息、压缩阈值、工具结果清理和前缀复用如何配合缓存。",
    ["上下文压缩", "KV Cache", "Prompt Cache"],
  ),
  "what-is-computer-use": meta(
    "Computer Use 是什么？说说它的原理",
    "Computer Use 原理",
    "结合 Codex 的 cua_repl，理解脚本编排桌面操作、应用权限、动作审批与截图证据审查。",
    ["Computer Use", "cua_repl", "桌面 Agent", "权限审批"],
  ),
  "gpt-6-1-terra": meta(
    "GPT-6.1 Terra 发布，Codex 藏了哪三个大招？",
    "GPT-6.1 Terra 解读",
    "结合 Codex 源码，拆解工具并发编排、原图上下文与跨窗口接力、推理档位和长期记忆整理。",
    ["GPT-6.1 Terra", "Codex", "Code Mode", "上下文接力"],
  ),
  "rag-hybrid-search": meta(
    "RAG 怎么做向量和关键词的混合检索？",
    "RAG 混合检索",
    "向量相似度最高只有 1，BM25 分数没有固定上限，两路分数不能直接加权相加。结合派聪明源码，讲清 BM25 与 KNN 并行召回、RRF 按名次融合、Rerank 精排和阈值评测。",
    ["RAG", "混合检索", "BM25", "RRF", "Rerank"],
  ),
  "rea-deepseek-harness-tutorial": meta(
    "REA 保姆级教程：DeepSeek Harness 实操",
    "REA 接入 DeepSeek Harness",
    "REA 把反汇编器、浏览器调试和安卓反编译打包成 MCP 工具。用 cordis.patch.yml 给 DeepSeek Harness 接入 REA 的 MCP 和 Skill，再跑通官方的恐龙游戏逆向案例。",
    ["REA", "DeepSeek Harness", "MCP", "逆向工程"],
  ),
  "cpu-gpu-npu-difference": meta(
    "CPU、GPU、NPU 到底有什么区别？",
    "CPU、GPU 与 NPU",
    "从本机 Agent 调度、云端 LLM 推理和端侧 AI，理解 CPU、GPU、NPU 的分工，以及 Prefill、Decode 和内存带宽。",
    ["CPU", "GPU", "NPU", "Prefill", "Decode"],
  ),
  "claude-haiku-5-5": meta(
    "Claude Haiku 5.5 怎么在成本和智能之间做选择？",
    "Claude Haiku 5.5",
    "理解推理档位、自适应思考与缓存，结合 Claude Code 的子 Agent 配置选择适合高频任务的模型。",
    ["Claude Haiku 5.5", "effort", "adaptive thinking", "Sub-agent"],
  ),
  "agent-task-cancellation": meta(
    "用户中途取消，Agent 任务怎么停下来？",
    "Agent 任务取消",
    "取消信号逐层传播，停止整个工具进程组，修复被打断的会话历史，并区分取消与 Steering 插话。",
    ["任务取消", "AbortController", "CancellationToken", "Steering"],
  ),
  "aleph-alpha-kolibri": meta(
    "Kolibri 如何蒸馏 GLM-5.3 和 Qwen3.8？",
    "Kolibri 模型解读",
    "拆解 Kolibri 的混合专家、滑动窗口注意力、合成训练数据，以及代码与 Agent 任务的能力边界。",
    ["Kolibri", "MoE", "模型蒸馏", "合成数据"],
  ),
  "agent-tool-failure-timeout": meta(
    "Agent 调用工具失败或者超时了怎么办？",
    "工具失败与超时",
    "区分瞬时错误和确定性错误，结合错误结果回传、退避重试、进程接管和幂等设计处理工具故障。",
    ["工具调用", "错误恢复", "超时", "幂等"],
  ),
  "nine-prompting-techniques-for-better-llm": meta(
    "9个让Agent提高输出质量的提示词技巧",
    "9 个提示词技巧",
    "通过少样本提示、结构化输出、推理强度、规则检查和言语化采样改善 Agent 的输出质量。",
    ["提示词工程", "Structured Outputs", "ARQ", "言语化采样"],
  ),
  "agent-intent-routing": meta(
    "Agent 的意图路由怎么设计？",
    "Agent 意图路由",
    "结合规则、向量比对、决策模型与大模型分层路由，理解 Handoff、低置信度澄清、错误回退和分类评估。",
    ["意图路由", "Handoff", "semantic-router", "决策模型"],
  ),
  "gemini-4-argon": meta(
    "Gemini 4 Argon 发布，100 万 Token 输出意味着什么？",
    "Gemini 4 Argon 解读",
    "从 Prefill、Decode 和 KV Cache 理解长输出的工程难点，拆解代码修改、安全攻防与 CodeMender。",
    ["Gemini 4", "Argon", "长输出", "CodeMender"],
  ),

  readme: meta(
    `AI Agent 面试题 ${agentQuestionCount} 道（Agent八股+视频讲解）｜王二讲Agent`,
    `AI Agent 面试 ${agentQuestionCount} 题`,
    `${agentQuestionCount} 道 Agent 面试题合集，按 Agent 基础、上下文与记忆、Harness、RAG、LLM、Claude Code、Codex、DeepSeek、Prompt、MCP、LangChain、Spring AI、模型微调和 Agent 产品演进分类整理，配视频讲解。`,
    ["Agent 八股", "Agent 面试题", "Harness 面试", "RAG 面试", "Claude Code 面试"],
  ),
  "what-is-agent": meta(
    "什么是 AI Agent？与直接调用大模型 API 有什么区别？",
    "什么是 Agent",
    "Agent 不只是一次模型调用，而是由模型、工具、记忆和运行时共同组成，能够观察环境、执行动作并根据结果继续决策。",
    ["AI Agent", "大模型 API", "工具调用", "Agent 原理"],
  ),
  "agent-chatbot-difference": meta(
    "Agent 和 ChatBot 有什么区别？如何让聊天机器人进化成 Agent？",
    "Agent 与 ChatBot",
    "Agent 比 ChatBot 多出的关键能力是工具调用、任务规划和记忆，并通过持续反馈自主推进任务。",
    ["ChatBot", "工具调用", "任务规划", "Agent Memory"],
  ),
  "workflow-vs-agent": meta(
    "Workflow 和 Agent 有什么区别？面试时该怎么回答？",
    "Workflow 与 Agent",
    "Workflow 依赖预先设计的步骤与分支，Agent 则由模型结合当前状态动态决定下一步，两者可以组合使用。",
    ["AI Workflow", "Agent 工作流", "智能体编排", "自主决策"],
  ),
  "workflow-vs-agent-flight-booking": meta(
    "订机票客服该用工作流还是自主 Agent？",
    "订机票：工作流还是 Agent",
    "订机票客服可以结合工作流与自主 Agent：身份核验、付款和预订按确定流程执行，复杂意图理解与异常处理交给 Agent，并在关键操作前确认。",
    ["Workflow", "自主 Agent", "订机票客服", "人机协作"],
  ),
  "how-agent-works": meta(
    "AI Agent 是如何工作的？完整执行过程拆解",
    "Agent 如何工作",
    "Agent 的工作过程包括接收目标、组装上下文、模型决策、执行工具、写回观察结果和判断是否继续。",
    ["Agent 执行流程", "Function Calling", "上下文工程", "Agent Loop"],
  ),
  "agent-core-components": meta(
    "一个 AI Agent 有哪些核心组件？",
    "Agent 核心组件",
    "生产级 Agent 通常由模型、工具、记忆、规划与 Harness 五部分组成，Harness 负责循环、权限、上下文和错误恢复。",
    ["Agent 架构", "Harness", "Planning", "Memory"],
  ),
  "agent-hnow-tool-call": meta(
    "Agent 怎么知道该调用哪个工具？Function Calling 原理拆解",
    "Agent 如何选工具",
    "工具选择主要由 LLM 根据工具名称、描述和参数 Schema 完成，Agent 运行时负责注册、执行、校验与结果回传。",
    ["Function Calling", "Tool Use", "Tool Registry", "JSON Schema"],
  ),
  "what-is-react": meta(
    "什么是 ReAct？它和 CoT 有什么区别？",
    "什么是 ReAct",
    "ReAct 把推理、行动和观察交替组织起来，CoT 主要展开推理过程；前者更适合需要工具和环境反馈的任务。",
    ["ReAct", "CoT", "Thought Action Observation", "Agent 模式"],
  ),
  "react-death-loop": meta(
    "ReAct 会死循环吗？如何设计可靠的终止机制？",
    "ReAct 死循环",
    "ReAct 可能因目标不清、工具失败或模型重复决策陷入死循环，需要最大轮次、预算、重复检测和降级退出共同约束。",
    ["ReAct 死循环", "Agent 终止条件", "最大迭代次数", "错误恢复"],
  ),
  "plan-and-execute": meta(
    "什么是 Plan-and-Execute？它和 ReAct 怎么选？",
    "Plan-and-Execute",
    "Plan-and-Execute 先生成全局计划再逐项执行，适合目标明确的复杂任务；ReAct 更适合边观察边调整的不确定任务。",
    ["Plan-and-Execute", "ReAct", "任务规划", "Agent Planning"],
  ),
  "multi-agent-collaboration": meta(
    "Multi-Agent 协作是怎么实现的？",
    "Multi-Agent 协作",
    "多 Agent 协作需要明确角色、任务分发、上下文隔离、结果聚合和冲突处理，而不只是同时启动多个模型会话。",
    ["Multi-Agent", "多智能体协作", "Sub-agent", "任务分发"],
  ),
  "agent-plan-modes": meta(
    "Agent 的 Plan 模式有哪些实现方式？",
    "Agent Plan 模式",
    "AI Agent 有四类规划方案：Plan-and-Execute、图状多路径搜索规划、反思式规划和状态机规划。不同任务场景对应不同方案，这道题考的是工程落地时的选型权衡。",
    ["Agent Planning", "Plan-and-Execute", "Graph Planning", "状态机规划"],
  ),
  "what-is-agent-reflection": meta(
    "Agent 的反思机制是什么？Self-Refine 和 Reflexion 有什么区别？",
    "Agent 反思机制",
    "反思就是让 Agent 评估自己的输出质量，发现错误就自我修正。Self-Refine 和 Reflexion 两篇论文给出了两条路线，Claude Code 源码和 PaiCLI 的反思模块是它们在工程里的落地。",
    ["Agent 反思", "Self-Refine", "Reflexion", "自我修正"],
  ),
  "why-handcraft-agent-not-framework": meta(
    "为什么选择手搓 Agent 而不用 LangChain 这种框架？",
    "为什么手搓 Agent",
    "框架为了兼顾通用场景封装了过多抽象层，容易变成不可控的黑盒。生产级 Agent 需要的子进程超时控制、高危命令审批、流式回显和上下文压缩，都要求对底层有完全的控制力，手搓才能看清 ReAct 循环的本质。",
    ["手搓 Agent", "LangChain", "过度封装", "ReAct 循环"],
  ),
  "how-agent-accumulates-experience": meta(
    "Agent 怎么做经验积累和自我学习？",
    "Agent 经验积累",
    "Agent 的自我学习不靠运行时微调参数。经验可以沉淀到四种载体：知识文档、Prompt 或 Skill、程序与 Harness、模型参数。Claude Code、Codex 和 OpenClaw 都是把经验持久化归档，再在需要时检索出来。",
    ["经验积累", "自我学习", "AutoDream", "记忆归档"],
  ),
  "multi-agent-conflict-resolution": meta(
    "Multi-Agent 协作时意见冲突怎么办？",
    "Multi-Agent 冲突处理",
    "冲突分三层。主 Agent 与 Sub-agent 的分歧靠主 Agent 裁决和上下文隔离，Worker 与 Reviewer 的对抗把裁判权交给单测这类确定性环境，并发 Worker 靠 worktree 隔离、文件分工和版本号乐观锁在源头杜绝写冲突。",
    ["Multi-Agent", "冲突处理", "Sub-agent", "乐观锁"],
  ),
  "what-is-prompt-engineering": meta(
    "什么是提示词工程（Prompt Engineering）？",
    "提示词工程",
    "提示词工程通过角色、目标、约束、示例和输出格式提高单次模型响应质量，但不能单独解决动态上下文与运行时控制问题。",
    ["Prompt Engineering", "提示词", "Few-shot", "结构化输出"],
  ),
  "what-is-context-engineering": meta(
    "什么是上下文工程（Context Engineering）？",
    "上下文工程",
    "上下文工程关注在正确时机把正确的信息放进有限窗口，包括系统指令、记忆、工具定义、检索结果和历史压缩。",
    ["Context Engineering", "上下文管理", "Prompt Engineering", "Agent 上下文"],
  ),
  "what-is-context-window": meta(
    "什么是上下文窗口？它不是聊天窗口",
    "什么是上下文窗口",
    "上下文窗口是模型单次推理可读取的 Token 总预算，系统提示、工具定义、历史消息和工具结果都会占用它。",
    ["上下文窗口", "Context Window", "Token", "大模型推理"],
  ),
  "context-window-limit": meta(
    "为什么 LLM 的上下文窗口不能无限大？",
    "上下文为何有限",
    "上下文越长，注意力计算、显存占用和推理延迟越高，还会出现中间信息利用率下降，因此窗口不能无限扩展。",
    ["LLM 上下文", "注意力机制", "KV Cache", "Lost in the Middle"],
  ),
  "agent-context-explosion": meta(
    "Agent 怎么避免上下文爆炸？四种常用方案",
    "避免上下文爆炸",
    "控制 Agent 上下文需要结合工具输出截断、历史摘要、Sub-agent 隔离和按需加载，而不是简单删除旧消息。",
    ["上下文爆炸", "上下文压缩", "Sub-agent", "按需加载"],
  ),
  "why-agent-gets-dumber": meta(
    "为什么聊着聊着 Agent 就变笨了？",
    "Agent 为什么变笨",
    "长对话会引入噪声、指令冲突、注意力稀释和压缩损失，导致 Agent 对关键约束的利用率下降。",
    ["Context Rot", "上下文污染", "Agent 退化", "上下文压缩"],
  ),
  "why-llm-has-no-memory": meta(
    "为什么说 LLM 本身没有记忆？",
    "LLM 为什么没记忆",
    "LLM 每次请求只根据当前输入计算输出，不会自动保存上轮状态；对话记忆来自应用层重新注入历史或外部存储。",
    ["LLM Memory", "无状态模型", "对话历史", "外部记忆"],
  ),
  "how-to-give-agent-memory": meta(
    "怎么让 Agent 拥有记忆？短期与长期记忆设计",
    "让 Agent 拥有记忆",
    "Agent 记忆需要区分当前任务状态与跨会话知识，通过筛选、存储、检索、注入和遗忘机制共同实现。",
    ["Agent Memory", "短期记忆", "长期记忆", "记忆检索"],
  ),
  "agent-short-term-memory": meta(
    "Agent 的短期记忆怎么实现？",
    "Agent 短期记忆",
    "Agent 短期记忆通常保存当前会话消息、任务状态和工具结果，并通过窗口裁剪与摘要压缩控制 Token 使用。",
    ["短期记忆", "Conversation History", "上下文压缩", "Agent State"],
  ),
  "agent-long-term-memory": meta(
    "Agent 的长期记忆是怎么实现的？",
    "Agent 长期记忆",
    "Agent 长期记忆把跨会话有效信息持久化，并在新任务中按相关性与权限检索，再以受控方式注入上下文。",
    ["长期记忆", "向量检索", "Memory Store", "跨会话记忆"],
  ),
  "claude-code-short-term-memory": meta(
    "Claude Code 的短期记忆是怎么实现的？",
    "Claude Code 短期记忆",
    "Claude Code 的短期记忆来自当前会话历史、工具结果和压缩摘要，核心是在有限上下文内保留任务状态。",
    ["Claude Code", "短期记忆", "会话压缩", "Agent 上下文"],
  ),
  "claude-code-long-term-memory": meta(
    "Claude Code 的长期记忆是怎么实现的？",
    "Claude Code 长期记忆",
    "Claude Code 通过项目指令文件与持久化记忆保存跨会话信息，并在后续任务中按作用域加载相关内容。",
    ["Claude Code", "长期记忆", "CLAUDE.md", "项目记忆"],
  ),
  "claude-code-memory-retrieval": meta(
    "Claude Code 如何检索长期记忆？",
    "Claude Code 记忆检索",
    "长期记忆不能全量塞入上下文，需要先建立索引，再根据当前问题筛选相关片段并控制注入数量。",
    ["Claude Code Memory", "记忆检索", "语义检索", "上下文注入"],
  ),
  "codex-short-term-memory": meta(
    "Codex 的短期记忆是怎么实现的？",
    "Codex 短期记忆",
    "Codex 通过会话消息、工具事件和自动压缩维持任务连续性，并在上下文预算接近上限时保留关键状态。",
    ["OpenAI Codex", "短期记忆", "上下文压缩", "会话状态"],
  ),
  "codex-long-term-memory": meta(
    "Codex 的长期记忆是怎么实现的？",
    "Codex 长期记忆",
    "Codex 的长期记忆将稳定偏好与项目经验持久化，在新任务中按相关性读取，以减少重复说明并保持执行一致。",
    ["OpenAI Codex", "长期记忆", "项目经验", "用户偏好"],
  ),
  "what-is-harness-engineering": meta(
    "什么是 Harness Engineering？为什么 Agent 需要运行时？",
    "Harness Engineering",
    "Harness Engineering 关注模型之外的循环控制、工具执行、权限、上下文、错误恢复和可观测性，是生产级 Agent 的运行基础。",
    ["Harness Engineering", "Agent Harness", "Agent Runtime", "错误恢复"],
  ),
  "what-is-loop-engineering": meta(
    "什么是 Loop Engineering？",
    "Loop Engineering",
    "Loop Engineering 是 Agent 的外循环设计，用调度机制让 Agent 在无人值守时按完成条件或时间间隔持续工作。ReAct 是单次运行里的内循环，Claude Code 的 /goal 达成条件就停，/loop 按间隔一直跑。",
    ["Loop Engineering", "外循环", "/goal", "/loop", "ReAct"],
  ),
  "agent-skill-hit-rate": meta(
    "Agent 挂了几十个 Skill，怎么保证命中率？",
    "Skill 命中率",
    "提高 Skill 命中率依赖清晰描述、分层发现、按需加载、候选召回与冲突消解，不能只靠硬编码路由。",
    ["Agent Skills", "Skill Routing", "渐进式披露", "工具选择"],
  ),
  "how-to-write-claudemd": meta(
    "CLAUDE.md 怎么写才真正有用？",
    "CLAUDE.md 写法",
    "高质量 CLAUDE.md 应只保留稳定、可执行、可验证的项目规则，并按作用域拆分，避免堆积临时信息和重复说明。",
    ["CLAUDE.md", "Claude Code", "项目指令", "上下文工程"],
  ),
  "agent-rag-pdf": meta(
    "Agent 的 RAG 遇到 PDF 怎么办？",
    "RAG 处理 PDF",
    "PDF RAG 需要同时处理版面、段落、表格、图片和引用位置，常见做法是结构化解析、分块检索与多模态补充。",
    ["Agentic RAG", "PDF 解析", "多模态 RAG", "文档分块"],
  ),
  "responses-api-vs-chat-completions": meta(
    "Responses API 和 Chat Completions API 有什么区别？",
    "Responses API 对比",
    "Responses API 面向多轮、工具和多模态任务提供统一响应模型，Chat Completions 更接近传统消息数组式对话接口。",
    ["Responses API", "Chat Completions", "Function Calling", "多模态 API"],
  ),
  "api-cache-hit-miss": meta(
    "大模型 API 缓存命中和未命中为什么差价巨大？",
    "API 缓存命中",
    "缓存命中可以复用前缀计算与 KV Cache，减少 Prefill 的计算和显存读写，因此延迟与输入成本通常显著下降。",
    ["Prompt Cache", "KV Cache", "Prefix Caching", "API 定价"],
  ),
  "why-post-training-beats-params": meta(
    "DeepSeek V4 Flash 正式版的激活参数比 V4 Pro 小得多，Agent 能力为什么超过了 Pro 预览版？",
    "后训练为何重要",
    "Agent 能力不只取决于激活参数规模，后训练数据、工具使用训练、推理策略和运行时适配同样会显著影响效果。",
    ["Post-training", "激活参数", "Agent 能力", "模型训练"],
  ),
  "what-is-moe": meta(
    "MoE 是什么？DeepSeek 模型为什么采用混合专家架构？",
    "什么是 MoE",
    "MoE 每次只激活部分专家网络，在控制单次计算量的同时扩大模型总容量，但需要解决路由、负载均衡和通信问题。",
    ["MoE", "混合专家模型", "Expert Routing", "DeepSeek"],
  ),
  "v4-csa-hca-kv-cache": meta(
    "CSA、HCA 与 KV Cache：DeepSeek V4 缓存为什么更便宜？",
    "CSA HCA 与缓存",
    "缓存命中不仅跳过 Prefill，还可复用注意力相关中间状态；CSA 与 HCA 的设计重点之一就是降低长上下文推理开销。",
    ["CSA", "HCA", "KV Cache", "DeepSeek V4"],
  ),
  "v4-why-replace-mla": meta(
    "DeepSeek V4 为什么用 CSA 和 HCA 替换 MLA？",
    "V4 为何替换 MLA",
    "注意力结构的取舍要同时考虑训练效果、长上下文、缓存占用与推理吞吐，CSA 和 HCA 针对这些目标重新平衡。",
    ["DeepSeek V4", "MLA", "CSA", "HCA"],
  ),
  "what-is-cordis": meta(
    "Cordis 是什么？DeepSeek Harness 的插件系统如何理解？",
    "什么是 Cordis",
    "Cordis 是面向模块与插件协作的运行基础，可通过依赖注入、生命周期和服务注册组织 Harness 中的可扩展能力。",
    ["Cordis", "DeepSeek Harness", "插件系统", "依赖注入"],
  ),
  "deepseek-multimodal": meta(
    "多模态模型和纯文本模型有什么区别？以 DeepSeek V4-Flash-Vision-Exp 为例",
    "多模态与纯文本的区别",
    "多模态模型通过视觉编码器把图片翻译成 token，与文本共用同一个入口，从而解锁看图识物、截图转代码等纯文本模型做不到的场景。",
    ["多模态", "DeepSeek V4-Flash-Vision-Exp", "视觉编码器", "纯文本模型"],
  ),
  "glm-flash-linear-sparse-attention": meta(
    "什么是线性注意力？GLM-5.3-Flash 为什么采用线性注意力加稀疏注意力的混合架构？",
    "线性注意力与混合架构",
    "线性注意力把计算量从 O(n²) 降到 O(n) 但会损失精确检索能力，GLM-5.3-Flash 用稀疏注意力补回这部分损失，实现长上下文下的低成本推理。",
    ["线性注意力", "稀疏注意力", "GLM-5.3-Flash", "长上下文"],
  ),
  "what-benchmarks-test": meta(
    "SWE-bench、Terminal-Bench、GPQA Diamond 这些大模型评测集到底在测什么？",
    "大模型评测集在测什么",
    "主流评测集按能力分为代码、Agent 工具和推理三类：SWE-bench 系列考修 bug，Terminal-Bench 和 MCP-Atlas 考工具调用，GPQA Diamond 考博士级推理，选模型要看和自己场景匹配的分项。",
    ["SWE-bench", "Terminal-Bench", "GPQA Diamond", "大模型评测"],
  ),
  "what-is-kv-cache": meta(
    "KV Cache 是什么？为什么只缓存 K 和 V，不缓存 Q？",
    "什么是 KV Cache",
    "大模型自回归生成时，每个新 Token 都要和历史 Token 的 K、V 重新做注意力计算，而当前 Token 的 Q 用完即弃，所以只把 K 和 V 存进显存，用空间换时间。",
    ["KV Cache", "自回归生成", "注意力机制", "推理优化"],
  ),
  "what-is-prefix-caching": meta(
    "Prefix Caching（前缀缓存）是什么？和 KV Cache 是什么关系？",
    "什么是 Prefix Caching",
    "KV Cache 只在单次请求内复用，Prefix Caching 把公共前缀的 KV 数据跨请求共享，靠 Token 分块和 Radix Tree 前缀树匹配，开头改一个字整条缓存链就会失效。",
    ["Prefix Caching", "前缀缓存", "Radix Tree", "vLLM"],
  ),
  "what-is-prompt-caching": meta(
    "DeepSeek 的 Prompt Caching 为什么能全自动生效，Claude 为什么要手动加 cache_control？",
    "DeepSeek 与 Claude 的 Prompt Caching",
    "DeepSeek 把 KV Cache 落盘到分布式硬盘并按前缀单元自动命中，Claude 需要用 cache_control 字段手动标记缓存断点，两者都要求前缀从第一个 Token 起逐字匹配。",
    ["Prompt Caching", "提示词缓存", "DeepSeek", "cache_control"],
  ),
  "what-is-semantic-caching": meta(
    "到底什么是语义缓存？",
    "什么是语义缓存",
    "语义缓存保存完整问答，通过 Embedding 和相似度检索复用已有答案。它适合高频重复问题，需要关注时间、用户身份和业务条件变化带来的误命中风险。",
    ["Semantic Caching", "语义缓存", "Embedding", "GPTCache"],
  ),
  "pi-agent-design-patterns": meta(
    "Pi Agent 里有哪些反复出现的设计模式？",
    "Pi Agent 设计模式",
    "从 Pi 源码理解策略、适配器和责任链模式：工具如何切换执行环境，模型协议如何统一，工具调用如何被扩展拦截。",
    ["Pi", "设计模式", "策略模式", "适配器模式", "责任链模式"],
  ),
  "is-plan-mode-dead": meta(
    "Plan 模式已经死了吗？",
    "Plan 模式已经死了吗",
    "区分规划动作与独立 Plan 模式：模型能力提升后，何时直接执行，何时先探索，何时用 Spec 协调长任务。",
    ["Plan Mode", "Claude Code", "Codex", "Pi", "Spec"],
  ),
  "multi-agent-context-passing": meta(
    "多 Agent 之间怎么传递上下文？",
    "多 Agent 上下文传递",
    "结合 Claude Code 与 Codex 的实现，理解任务简报、fork 对话继承、最终答案回传，以及长结果通过文件引用传递的边界。",
    ["Multi-Agent", "上下文", "Claude Code", "Codex", "Fork"],
  ),
  "building-effective-agents-principles": meta(
    "构建有效 Agent 有哪三个核心原则？",
    "构建 Agent 的三个原则",
    "保持简单、保持透明、精心设计 Agent-Computer Interface：从最简单的方案开始，展示真实执行过程，并通过工具接口设计减少误用。",
    ["Building effective agents", "ACI", "Pi", "Agent 设计"],
  ),
  "chatgpt-images-2-5": meta(
    "GPT Images 2.5 一手实测，OpenAI 越来越有水平啦",
    "GPT Images 2.5 实测",
    "OpenAI 发布 Images 2.5，生成速度比 Images 2.0 快一倍，新增 Sketch 草图功能，可以直接在对话框里画草图让 AI 照着生成图片。这期带你过一遍升级点和用法。",
    ["GPT Images 2.5", "OpenAI", "AI 绘图", "Sketch"],
  ),
  "gpt-6-astra": meta(
    "GPT-6 Astra 全量上线，为什么 OpenAI 敢说 AGI 时代来了？",
    "GPT-6 Astra 解读",
    "GPT-6 Astra 在 ARC-AGI-3 上拿到 99.9%，靠的是紧凑符号世界模型加有状态的 Harness，它能直接操作电脑，网络安全等级也首次达到 Critical。",
    ["GPT-6 Astra", "ARC-AGI-3", "世界模型", "Agentic Computer Use"],
  ),
  "why-relay-still-works": meta(
    "Claude、ChatGPT、Grok 全崩，你的中转为什么还能用？",
    "官网全崩中转为什么还能用",
    "官网和 API 共用 Cloudflare 做流量入口，入口挂了就全挂；中转还能跑，是因为 OpenAI 兼容协议让切换模型零成本，而各家模型的能力和风格已经趋同到难以分辨。",
    ["AI 宕机", "API 中转", "Cloudflare", "OpenAI 兼容协议"],
  ),
  "harness-five-elements": meta(
    "Harness 的五要素是什么？",
    "Harness 五要素",
    "上下文管理、工具接口、约束、验证、纠正。前两项构成最小 Harness，生产系统再加上后三项保障，Agent = Model + Harness 是同一个 Agent 在生产形态下的展开。",
    ["Harness", "Agent 架构", "约束验证纠正", "Model + Harness"],
  ),
  "llm-context-or-tool": meta(
    "如果只能给 Agent 增加一项能力，更强的 LLM，更长的 Context，还是更多的 Tool？",
    "LLM、Context 还是 Tool",
    "如果只能给 Agent 增加一项能力，更强的 LLM，更长的 Context，还是更多的 Tool？答案取决于瓶颈在哪，很多看似需要更强模型的问题其实是接口问题。",
    ["LLM", "Context", "Tool", "Agent 能力"],
  ),
  "what-is-agent-checkpoint": meta(
    "了解 Agent 的 Checkpoint 机制吗？",
    "Agent Checkpoint",
    "Checkpoint 是运行时内存与工作环境状态的持久化存档点，至少覆盖任务规划、对话历史、文件系统、进程状态和环境配置，Claude Code、Codex、Devin 各有实现。",
    ["Checkpoint", "状态回滚", "Claude Code", "Devin"],
  ),
  "what-is-agent-sandbox": meta(
    "Agent 的沙箱（Sandbox）你了解吗？",
    "Agent 沙箱",
    "命令黑名单挡不住动态生成的代码，合格的沙箱要在文件系统、网络、进程空间和资源配额四个层面隔离，Claude Code、Codex、Devin 在隔离强度和启动成本之间各有取舍。",
    ["Sandbox", "沙箱隔离", "Bubblewrap", "Firecracker"],
  ),
  "what-is-manus": meta(
    "什么是 Manus？说说你对它的了解",
    "什么是 Manus",
    "Manus 把 Deep Research、Coding、Computer Use 三条独立路线放进同一个 Agent，虚拟浏览器扩大了观察空间，文件系统、代码执行和命令行扩大了动作空间。",
    ["Manus", "通用 Agent", "观察空间", "动作空间"],
  ),
  "what-is-reinforcement-learning": meta(
    "大模型预训练完了，为什么还要做强化学习？",
    "什么是强化学习",
    "预训练靠自监督学习积累知识，强化学习让模型和环境互动、靠奖励和惩罚试错调整策略，DeepSeek-R1-Zero 纯靠 RL 涌现出推理和反思。",
    ["强化学习", "RL", "DeepSeek R1", "后训练"],
  ),
  "what-is-jev": meta(
    "不生成文本的 Jev，为什么让 14 万开发者排队？",
    "Jev 是什么",
    "Jev 是 TypeSafe AI 发布的 System One 模型，不生成文本只做判断，一次前向计算直接在选项上分配校准过的概率，适合 Agent 里的高频小决策。",
    ["Jev", "System One", "决策模型", "TypeSafe AI"],
  ),
  "open-source-jev-replicas": meta(
    "推荐 5 个复刻 Jev 的开源项目",
    "Jev 开源复刻",
    "开源社区用轻量决策头加 LoRA 微调复刻了 Jev，Kev、Nimble、Laya、Open-Jev 各有看家本领，可以在本地跑起自己的决策模型。",
    ["Jev", "Kev", "Nimble", "开源模型"],
  ),
  "will-model-eat-harness": meta(
    "模型越来越强，Harness 会不会被模型「吃掉」？",
    "模型会吃掉 Harness 吗",
    "模型可以逐步内化格式修正与工具调用适配等能力，但文件和网络权限、危险操作确认、审计与业务规则仍需在模型外执行。",
    ["Harness", "模型能力", "权限边界", "Agent 安全"],
  ),
  "mimo-v3-hysparse2": meta(
    "MiMo-V3 的 HySparse2 和混合滑动窗口注意力有什么区别？",
    "MiMo-V3 与 HySparse2",
    "HySparse2 结合 Self-Decoder、Cross-Decoder、KV Reuse 与 KV Bridging，让后半段复用或从前半段计算 KV Cache，减少长输入的 Prefill 计算。",
    ["MiMo-V3", "HySparse2", "KV Cache", "Prefill"],
  ),
  "agent-hallucination-governance": meta(
    "Agent 出现幻觉怎么治理？",
    "Agent 幻觉治理",
    "用真实工具结果校验动作、核对压缩与长期记忆，并以测试和完成证据约束 Agent 的最终结论。",
    ["Agent 幻觉", "工具校验", "上下文压缩", "完成证据"],
  ),
  "agent-human-in-the-loop": meta(
    "怎么设计 Agent 的 Human-in-the-loop？",
    "Human-in-the-loop",
    "按风险与可逆性设置审批点，记住授权、前置规则，并通过状态存档恢复暂停的 Agent 任务。",
    ["Human-in-the-loop", "权限审批", "Checkpoint", "任务恢复"],
  ),
  "agent-user-interjection": meta(
    "Agent执行过程中，用户插话怎么处理？",
    "用户插话与 Steering",
    "把用户补充放入队列，在工具结果写回后、下一次模型请求前注入上下文，保留已有进展并调整执行方向。",
    ["Steering", "消息队列", "工具调用", "上下文"],
  ),
  "what-is-personal-agent": meta(
    "最近爆火的 Personal Agent 到底是什么？",
    "Personal Agent 是什么",
    "结合 Grok Bot、Muse、Cue、dots，理解持续记忆、执行环境、用户身份与权限边界。",
    ["Personal Agent", "Grok Bot", "Muse", "Cue", "dots"],
  ),
  "what-is-permission-mode": meta(
    "Agent的权限模式（Permission Mode）了解吗？",
    "权限模式 Permission Mode",
    "结合 DeepSeek Harness、Claude Code 和 Pi，理解权限审批、deny 规则与沙箱的职责和边界。",
    ["Permission Mode", "权限审批", "auto", "沙箱"],
  ),
  "agent-requirement-clarification": meta(
    "用户需求模糊时 Agent 怎么澄清？",
    "用户需求澄清",
    "先用只读工具查清代码库中的事实，再带着选项询问用户偏好，把澄清作为可挂起和恢复的工具调用。",
    ["需求澄清", "AskUserQuestion", "Agent Loop", "工具调用"],
  ),
  "deepseek-outage-agent-fallback": meta(
    "DeepSeek 宕机 5 小时赔付 7 天账单，如何应对 API 的单点依赖？",
    "模型 API 容灾与降级",
    "结合 DeepSeek 服务故障，理解模型网关的重试、熔断和 Fallback，以及跨厂商协议、流式中断和缓存成本。",
    ["DeepSeek", "Fallback", "模型网关", "容灾"],
  ),
  "what-is-model-distillation": meta(
    "Vibe知识大赏：蒸馏到底是什么？",
    "模型蒸馏是什么",
    "比较黑盒、白盒和在轨蒸馏，区分蒸馏、量化和 SFT，并说明蒸馏授权和数据来源的边界。",
    ["模型蒸馏", "Knowledge Distillation", "量化", "SFT"],
  ),
  "deepseek-v4-1-flash-1017": meta(
    "DeepSeek-V4.1-Flash-1017 真来了，这次是真滴强。",
    "DeepSeek 1017 更新",
    "拆解 1017 的后训练更新、基准对比、许愿式编程和三个本地案例，以及 Search & Fetch 的接入信息。",
    ["DeepSeek", "1017", "后训练", "许愿式编程"],
  ),
  "tool-design-principles": meta(
    "字节面试：说说 Agent 中 Tool 的设计原则？",
    "Tool 设计原则",
    "从工具边界、参数校验、并发控制和输出截断，理解面向模型的工具接口设计。",
    ["Tool", "JSON Schema", "参数校验", "上下文"],
  ),
  "multi-agent-file-conflict": meta(
    "多个 Agent 同时改一个文件怎么办？",
    "多 Agent 文件冲突",
    "比较 Claude Code 的 worktree 隔离和 Pi 的文件变更队列，区分进程内串行、跨进程覆盖与合并后的语义冲突。",
    ["Multi-Agent", "worktree", "文件变更队列", "语义冲突"],
  ),
  "deepseek-open-source-deepinfer": meta(
    "真正的 OpenAI！DeepSeek 开源内部推理框架 DeepInfer",
    "DeepInfer 开源",
    "拆解 DeepInfer 的分离部署、KV Cache 存储、投机解码与异步调度，以及 deepseek-recipe 的协议转换和流式工具解析。",
    ["DeepSeek", "DeepInfer", "KV Cache", "推理框架"],
  ),
  "agent-todo-list": meta(
    "Agent 的 Todo List 有什么用？",
    "Agent Todo List",
    "结合 DeepSeek Harness 源码，理解 Todo List 的全量覆写、状态校验、会话投影和上下文压缩后的任务保留。",
    ["Todo List", "todo_write", "DeepSeek Harness", "上下文工程"],
  ),
  "what-is-browser-use": meta(
    "说说 Browser Use 的原理",
    "Browser Use 原理",
    "结合 DeepSeek Harness 的实现，理解无障碍树快照、短引用编号、Browser Use 插件，以及 launch/attach 模式下的会话隔离与页面验收。",
    ["Browser Use", "Accessibility Tree", "CDP", "DeepSeek Harness"],
  ),
  "kimi-k3-1-pro": meta(
    "Kimi K3.1 Pro 正式发布，国产模型的审美新巅峰。",
    "Kimi K3.1 Pro",
    "拆解大规模联合强化学习、动态工具加载与保留式思考，以及模型定价和前缀缓存的工程用法。",
    ["Kimi K3.1 Pro", "联合强化学习", "动态工具加载", "Preserved Thinking"],
  ),
  "kimi-k3-1-preview": meta(
    "太惊艳了吧？Kimi K3.1 真要来了？",
    "Kimi K3.1 预告",
    "从官方预告、Arena 匿名盲测和推理框架适配线索，梳理 Kimi K3.1 的发布前信息与开发者关注点。",
    ["Kimi K3.1", "Kibitz", "Arena", "KDA"],
  ),
  "what-is-super-agent": meta(
    "DeepSeek Super-agent 是什么？", "DeepSeek Super-agent 解读",
    "理解 Router 和 Worker 的分工、异步任务执行与 Watchdog 巡检。",
    ["Super-agent", "DeepSeek Harness", "多 Agent", "Watchdog"],
  ),
  "what-is-llm": meta(
    "什么是大语言模型？和传统 NLP 模型有什么区别？", "什么是 LLM",
    "理解 Token 预测、模型规模、预训练与后训练，以及幻觉和工程应用。",
    ["LLM", "大语言模型", "Transformer", "预训练"],
  ),
  "longcat-2-5": meta(
    "美团 LongCat-2.5 正式版发布，有哪些新能力？", "LongCat-2.5 解读",
    "了解 LongCat-2.5 的国产算力训练、原生多模态及 DeepSeek Harness 接入。",
    ["LongCat-2.5", "多模态", "DeepSeek Harness"],
  ),
  "hunyuan-hy4": meta(
    "混元 Hy4 正式版结合 WorkBuddy 有哪些能力？", "混元 Hy4 与 WorkBuddy",
    "结合 WorkBuddy 实测，了解混元 Hy4 的多模态视觉、Computer Use 和应用。",
    ["混元 Hy4", "WorkBuddy", "多模态", "Computer Use"],
  ),
  "what-is-transformer": meta(
    "讲讲 Transformer 的基本架构？Encoder 和 Decoder 分别干什么？", "Transformer 架构",
    "理解 Transformer 的自注意力、前馈网络和 Encoder、Decoder 分工。",
    ["Transformer", "自注意力", "Encoder", "Decoder"],
  ),
  "what-is-tokenizer": meta(
    "分词器是什么？", "DeepSeek 分词器",
    "理解 Token 编码、子词切分和 DeepSeek 使用的字节级 BPE。",
    ["Tokenizer", "DeepSeek", "BPE", "Token"],
  ),
  "how-deepseek-supports-1m-context": meta(
    "DeepSeek 是怎么撑起 1M 上下文的？", "DeepSeek 1M 上下文",
    "理解 MLA、CSA、HCA 和 Flash Attention 如何降低长上下文开销。",
    ["DeepSeek", "上下文窗口", "KV Cache", "MLA"],
  ),
  "deepseek-temperature-top-p": meta(
    "DeepSeek API 中的 Temperature、Top-P 有什么用？", "Temperature 与 Top-P",
    "理解温度、核采样及 Coding Agent 对采样参数的处理。",
    ["DeepSeek", "Temperature", "Top-P", "采样"],
  ),
  "what-is-cot": meta(
    "什么是 CoT（思维链）？", "CoT 思维链",
    "结合 DeepSeek Harness 理解思维链的展示、思考深度与上下文处理。",
    ["CoT", "思维链", "DeepSeek Harness"],
  ),
  "claude-fable-5-2": meta(
    "Claude Fable 5.2 和 Mythos 5.2 发布，有哪些新能力？", "Claude Fable 5.2",
    "了解 Claude Fable 5.2 与 Mythos 5.2 的能力和实际应用。",
    ["Claude", "Fable 5.2", "Mythos 5.2"],
  ),
  "deepseek-harness-four-plugins": meta(
    "DeepSeek Harness 有哪些值得用的插件？", "DeepSeek Harness 四款插件",
    "了解 DeepSeek Harness 插件架构及四款插件的用途。",
    ["DeepSeek Harness", "插件", "Cordis"],
  ),
  "openai-vs-anthropic-protocol": meta(
    "OpenAI 和 Anthropic 协议有什么区别？", "OpenAI 与 Anthropic 协议",
    "比较消息格式、工具调用、思考内容、流式输出和缓存处理。",
    ["OpenAI", "Anthropic", "API 协议", "工具调用"],
  ),
  "dsh-go": meta(
    "DSH Go 如何在手机上运行 DeepSeek Harness？", "DSH Go 手机版",
    "了解 DSH Go 的本地运行环境、远程模式和手机操作能力。",
    ["DSH Go", "DeepSeek Harness", "Android", "Agent"],
  ),
  "orca": meta(
    "Orca 如何在一个工作台里管理多个 Agent？", "Orca",
    "在同一个项目里切换 Codex、Claude Code 和 DeepSeek Harness，查看各自的终端、任务和代码改动。",
    ["Orca", "Codex", "DeepSeek Harness"],
  ),
  "qwen4-35b-a3b": meta(
    "Qwen4-35B-A3B 在本地运行需要多少显存？", "Qwen4-35B-A3B",
    "从每个 Token 激活的参数量讲起，对照量化精度、显存占用和推理速度，了解本地部署的选择。",
    ["Qwen4-35B-A3B", "MoE", "本地部署"],
  ),
  "minimax-m4": meta(
    "MiniMax M4 如何处理长上下文和多模态任务？", "MiniMax M4",
    "从模型操作浏览器和游戏的实测出发，结合技术报告看 MiniMax M4 如何管理 KV Cache、训练专家模型。",
    ["MiniMax M4", "KV Cache", "多模态"],
  ),
  "stickman-video-director": meta(
    "Stickman Video Director 如何把脚本做成视频？", "Stickman Video Director",
    "在 DeepSeek Harness 中安装 Skill，选择画风和渲染引擎，看一段脚本怎样变成火柴人短片。",
    ["Stickman Video Director", "Skill", "DeepSeek Harness"],
  ),
  "grok-build": meta(
    "Grok Build 的桌面端和终端版如何协作？", "Grok Build",
    "从桌面编辑器到终端里的多 Agent 协作，了解 Grok Build 的工作方式与迁移入口。",
    ["Grok Build", "Cursor", "Agent"],
  ),
  "modern-web-guidance-gemini-skill": meta(
    "Modern Web Guidance 如何帮 Gemini 改进前端？", "Modern Web Guidance",
    "对照同一条 Prompt 生成的页面，看看这套 Skill 如何影响布局、交互和浏览器兼容性。",
    ["Modern Web Guidance", "Gemini", "Skill"],
  ),
  "reveric": meta(
    "Reveric 怎样把小说改编成短剧？", "Reveric 创作工作台",
    "从角色设定、剧本和分镜一路看到剪辑，了解 Reveric 如何在创作过程中复用已有设定。",
    ["Reveric", "分镜", "短剧"],
  ),
  "freevideo": meta(
    "FreeVideo 如何用 8 GB 显存运行 MiniMax H3？", "FreeVideo 本地视频生成",
    "了解 FreeVideo 如何分配显存和内存，以及 Claude、Codex 如何调用本地视频引擎。",
    ["FreeVideo", "MiniMax H3", "显存"],
  ),
  "magpie": meta(
    "magpie 如何为多个 Agent 管理模型路由？", "magpie 模型路由",
    "了解本地网关如何接入 Agent，以及切换账号时如何处理 Prompt 缓存和路由。",
    ["magpie", "模型路由", "Prompt 缓存"],
  ),
  "prompt-injection-defense": meta(
    "提示词注入攻击如何防范？", "Prompt 注入防护",
    "以 DeepSeek Harness 为例，了解外部内容过滤、工具调用审查与凭据隔离。",
    ["Prompt Injection", "DeepSeek Harness", "凭据隔离"],
  ),
  "llm-fine-tuning-methods": meta(
    "大模型微调有哪些方案？LoRA 的原理是什么？", "大模型微调与 LoRA",
    "比较全量微调、LoRA 和 QLoRA，说明可训练参数与显存开销的区别。",
    ["LoRA", "QLoRA", "微调"],
  ),
  "glm-5-4": meta(
    "GLM-5.4 的视觉能力在 ZCode 里怎么用？", "GLM-5.4 与 ZCode",
    "从设计稿、浏览器截图和 PDF 三个场景，看看 GLM-5.4 如何在 ZCode 中读取图像，以及它与 GLM-5.3 的区别。",
    ["GLM-5.4", "ZCode", "视觉输入"],
  ),
  "gemini-4-neon-riemann-hypothesis": meta(
    "Gemini 4 Neon 如何用动画讲清楚黎曼猜想？", "用 Gemini 4 Neon 看懂黎曼猜想",
    "用 Gemini 4 Neon 制作的交互动画，从质数方阵看到泽塔函数的非平凡零点，理解临界线为什么关系到质数的分布。",
    ["Gemini 4 Neon", "黎曼猜想", "质数分布"],
  ),
  "claude-riemann-hypothesis": meta(
    "Claude 如何参与黎曼猜想的形式化证明？", "Claude 与黎曼猜想",
    "看 Levent Alpöge 如何与 Claude 协作，以及独立团队怎样用 Lean 内核复核提交的证明。",
    ["Claude", "黎曼猜想", "Lean"],
  ),
  "gemini-4-neon": meta(
    "Gemini 4 Neon 如何用 Orchestrator 调度模型？", "Gemini 4 Neon",
    "结合编程实测，了解 Gemini 4 Neon 的能力、Orchestrator 的模型调度方式及用量成本。",
    ["Gemini 4 Neon", "Orchestrator", "模型调度"],
  ),
  "gpt-6-2-astra": meta(
    "GPT-6.2 Astra 和 Sol 有哪些变化？", "GPT-6.2 Astra 与 Sol",
    "从 Codex 中的实际任务看 Astra 与 Sol 的定位，以及修改历史消息对缓存和费用的影响。",
    ["GPT-6.2", "Astra", "Sol", "Codex"],
  ),
  "how-llm-is-trained": meta(
    "大模型是怎么训练出来的？预训练→SFT→RLHF 三阶段讲一下？", "DeepSeek 是怎么训练出来的？",
    "以 DeepSeek 为例，讲解预训练、中训练、监督微调和强化学习各自解决的问题。",
    ["DeepSeek", "预训练", "SFT", "强化学习"],
  ),
  "qwen4-max": meta(
    "Qwen4-Max 正式发布，有哪些新能力？", "Qwen4-Max 解读",
    "了解 Qwen4-Max 的模型架构、长任务能力、实际表现与价格。",
    ["Qwen4-Max", "通义千问", "MoE", "长上下文"],
  ),
};

export const agentInterviewGroups: AgentInterviewGroup[] = [
  {
    text: "START / 题库入口",
    children: ["readme"],
  },
  {
    text: "01 / 热点解读（39/100）",
    children: [
      "orca",
      "qwen4-35b-a3b",
      "minimax-m4",
      "stickman-video-director",
      "grok-build",
      "modern-web-guidance-gemini-skill",
      "reveric",
      "freevideo",
      "magpie",
      "glm-5-4",
      "gemini-4-neon-riemann-hypothesis",
      "claude-riemann-hypothesis",
      "gemini-4-neon",
      "gpt-6-2-astra",
      "qwen4-max",
      "dsh-go",
      "claude-fable-5-2",
      "deepseek-harness-four-plugins",
      "hunyuan-hy4",
      "longcat-2-5",
      "what-is-super-agent",
      "xiaomi-ocr-0",
      "gpt-6-1-terra",
      "kimi-k3-1-pro",
      "kimi-k3-1-preview",
      "deepseek-open-source-deepinfer",
      "deepseek-v4-1-flash-1017",
      "rea-deepseek-harness-tutorial",
      "what-is-personal-agent",
      "claude-haiku-5-5",
      "cpu-gpu-npu-difference",
      "aleph-alpha-kolibri",
      "gemini-4-argon",
      "mimo-v3-hysparse2",
      "open-source-jev-replicas",
      "what-is-jev",
      "chatgpt-images-2-5",
      "gpt-6-astra",
      "why-relay-still-works",
    ],
  },
  {
    text: "02 / Agent 基础",
    children: [
      "what-is-computer-use",
      "what-is-browser-use",
      "agent-todo-list",
      "multi-agent-file-conflict",
      "tool-design-principles",
      "agent-requirement-clarification",
      "what-is-permission-mode",
      "agent-user-interjection",
      "agent-hallucination-governance",
      "agent-human-in-the-loop",
      "agent-task-cancellation",
      "agent-tool-failure-timeout",
      "agent-intent-routing",
      "multi-agent-context-passing",
      "is-plan-mode-dead",
      "pi-agent-design-patterns",
      "building-effective-agents-principles",
      "workflow-vs-agent-flight-booking",
      "will-model-eat-harness",
      "what-is-agent-sandbox",
      "what-is-agent-checkpoint",
      "llm-context-or-tool",
      "harness-five-elements",
      "multi-agent-conflict-resolution",
      "how-agent-accumulates-experience",
      "why-handcraft-agent-not-framework",
      "what-is-agent-reflection",
      "agent-plan-modes",
      "how-agent-works",
      "agent-core-components",
      "what-is-react",
      "workflow-vs-agent",
      "agent-chatbot-difference",
      "what-is-agent",
      "multi-agent-collaboration",
      "plan-and-execute",
      "react-death-loop",
      "agent-hnow-tool-call",
    ],
  },
  {
    text: "03 / 上下文与记忆",
    children: [
      "agent-memory-compaction-methods",
      "context-compaction-vs-kv-cache",
      "why-not-timestamp-in-system-prompt",
      "agent-long-term-memory",
      "why-agent-gets-dumber",
      "agent-short-term-memory",
      "how-to-give-agent-memory",
      "what-is-context-window",
      "why-llm-has-no-memory",
      "what-is-context-engineering",
      "context-window-limit",
      "agent-context-explosion",
    ],
  },
  {
    text: "04 / LLM 基础与 API",
    children: [
      "openai-vs-anthropic-protocol",
      "what-is-cot",
      "deepseek-temperature-top-p",
      "what-is-tokenizer",
      "how-deepseek-supports-1m-context",
      "what-is-transformer",
      "what-is-llm",
      "what-is-prompt-caching",
      "what-is-prefix-caching",
      "what-is-kv-cache",
      "glm-flash-linear-sparse-attention",
      "responses-api-vs-chat-completions",
      "api-cache-hit-miss",
      "what-is-moe",
      "what-benchmarks-test",
      "what-is-semantic-caching",
    ],
  },
  {
    text: "05 / 模型训练与微调",
    children: [
      "llm-fine-tuning-methods",
      "how-llm-is-trained",
      "what-is-model-distillation",
      "what-is-reinforcement-learning",
    ],
  },
  {
    text: "06 / Claude Code与Codex",
    children: [
      "codex-long-term-memory",
      "claude-code-memory-retrieval",
      "how-to-write-claudemd",
      "claude-code-long-term-memory",
      "codex-short-term-memory",
      "claude-code-short-term-memory",
    ],
  },
  {
    text: "07 / DeepSeek专题",
    children: [
      "deepseek-multimodal",
      "v4-csa-hca-kv-cache",
      "v4-why-replace-mla",
      "what-is-cordis",
      "why-post-training-beats-params",
    ],
  },
  {
    text: "08 / Prompt 工程",
    children: [
      "prompt-injection-defense",
      "nine-prompting-techniques-for-better-llm",
      "what-is-prompt-engineering",
    ],
  },
  {
    text: "09 / Harness 与 Skills",
    children: [
      "deepseek-outage-agent-fallback",
      "what-is-loop-engineering",
      "what-is-harness-engineering",
      "agent-skill-hit-rate",
    ],
  },
  {
    text: "10 / MCP 与工具调用",
    link: "/ai/video/#_10、mcp-与工具调用-26-题",
    children: [],
  },
  {
    text: "11 / RAG知识库",
    children: ["agent-rag-pdf", "rag-hybrid-search"],
  },
  {
    text: "12 / LangChain 与 Spring AI",
    link: "/ai/video/#_12、langchain-与-spring-ai-21-题",
    children: [],
  },
  {
    text: "13 / Agent 产品演进",
    children: ["what-is-manus"],
  },
];

const douyinVideoIds: Partial<Record<keyof typeof agentInterviewMeta, string>> = {
  "orca": "7716501870054821158",
  "qwen4-35b-a3b": "7715759387758890266",
  "minimax-m4": "7715365366083456297",
  "stickman-video-director": "7715020296218070281",
  "grok-build": "7714647613995355446",
  "modern-web-guidance-gemini-skill": "7714264591307459883",
  "reveric": "7713934972385627435",
  "freevideo": "7712789262055296299",
  "prompt-injection-defense": "7712474537178221859",
  "magpie": "7712047424080006426",
  "llm-fine-tuning-methods": "7711660010148875583",
  "glm-5-4": "7711348161897336073",
  "gemini-4-neon-riemann-hypothesis": "7710966151303466274",
  "claude-riemann-hypothesis": "7710553065287421234",
  "gemini-4-neon": "7709852766541204776",
  "gpt-6-2-astra": "7709474439645121842",
  "how-llm-is-trained": "7710191572628852002",
  "qwen4-max": "7709015715747056930",
  "dsh-go": "7707955151327317290",
  "openai-vs-anthropic-protocol": "7707510476745231626",
  "what-is-cot": "7707112014115540233",
  "claude-fable-5-2": "7706555517623176463",
  "deepseek-harness-four-plugins": "7706142531712470313",
  "deepseek-temperature-top-p": "7705758773213744393",
  "what-is-tokenizer": "7705453048864328975",
  "how-deepseek-supports-1m-context": "7705036086988393738",
  "what-is-transformer": "7704649100112710912",
  "hunyuan-hy4": "7704303050290171179",
  "longcat-2-5": "7703895292533329206",
  "what-is-llm": "7703584792914267419",
  "what-is-super-agent": "7703197849411996970",
  "xiaomi-ocr-0": "7702772455210896674",
  "agent-memory-compaction-methods": "7702426892510448931",
  "context-compaction-vs-kv-cache": "7702055929176526090",
  "why-not-timestamp-in-system-prompt": "7701937297377332480",
  "what-is-computer-use": "7700961195594976575",
  "gpt-6-1-terra": "7701366090923904282",
  "what-is-browser-use": "7700568507443842367",
  "kimi-k3-1-pro": "7700177876540230975",
  "kimi-k3-1-preview": "7699856703231151410",
  "agent-todo-list": "7699452593226960137",
  "deepseek-open-source-deepinfer": "7699074728060816667",
  "tool-design-principles": "7698329222099520768",
  "multi-agent-file-conflict": "7698743831088467241",
  "agent-requirement-clarification": "7696859780668755234",
  "deepseek-outage-agent-fallback": "7697192412568980763",
  "what-is-model-distillation": "7697583864511761698",
  "deepseek-v4-1-flash-1017": "7697933506416037146",
  "what-is-permission-mode": "7696477886903110927",
  "rea-deepseek-harness-tutorial": "7696102369058196736",
  "agent-user-interjection": "7695711462815223083",
  "what-is-personal-agent": "7695348838801886499",
  "agent-hallucination-governance": "7694985391278984486",
  "agent-human-in-the-loop": "7694555091273010495",
  "claude-haiku-5-5": "7694223913370258729",
  "cpu-gpu-npu-difference": "7693854535088868643",
  "aleph-alpha-kolibri": "7693484001561972019",
  "agent-task-cancellation": "7693089537089604874",
  "nine-prompting-techniques-for-better-llm": "7692668076902468879",
  "agent-tool-failure-timeout": "7692321158200331555",
  "agent-intent-routing": "7691947967841864960",
  "gemini-4-argon": "7691703611381894415",
  "multi-agent-context-passing": "7691235788905893158",
  "is-plan-mode-dead": "7690807740213529882",
  "pi-agent-design-patterns": "7690524611271789850",
  "building-effective-agents-principles": "7690200053318749440",

  "what-is-agent": "7656663165568044324",
  "agent-chatbot-difference": "7657431432612039982",
  "workflow-vs-agent": "7657820250913639730",
  "how-agent-works": "7659293535715298587",
  "agent-core-components": "7658925498893929769",
  "agent-hnow-tool-call": "7654443885439094042",
  "what-is-react": "7658189484642651426",
  "react-death-loop": "7655196193752010027",
  "plan-and-execute": "7655306519898017074",
  "multi-agent-collaboration": "7656328223348821248",
  "what-is-prompt-engineering": "7660769784925097231",
  "what-is-context-engineering": "7660389232246050083",
  "what-is-context-window": "7663057047717547283",
  "context-window-limit": "7660013204101254406",
  "agent-context-explosion": "7659664856261348642",
  "why-agent-gets-dumber": "7666746723645148442",
  "why-llm-has-no-memory": "7662685584615427371",
  "how-to-give-agent-memory": "7663380317411003690",
  "agent-short-term-memory": "7663725283039563044",
  "agent-long-term-memory": "7667739270735514930",
  "claude-code-short-term-memory": "7664489707128016134",
  "claude-code-long-term-memory": "7668673990940003625",
  "claude-code-memory-retrieval": "7673366479827504384",
  "codex-short-term-memory": "7665302340374629675",
  "what-is-harness-engineering": "7661856429820661007",
  "what-is-loop-engineering": "7662238546815634729",
  "agent-skill-hit-rate": "7654468095473356070",
  "how-to-write-claudemd": "7669281306200165659",
  "agent-rag-pdf": "7657063729804152074",
  "responses-api-vs-chat-completions": "7675690881772506414",
  "api-cache-hit-miss": "7672403032797154601",
  "why-post-training-beats-params": "7670027713771621658",
  "what-is-moe": "7670768776341753122",
  "what-is-cordis": "7674857729629900038",
  "multi-agent-conflict-resolution": "7685693822096985385",
  "how-agent-accumulates-experience": "7685237612898045190",
  "why-handcraft-agent-not-framework": "7684942306939954856",
  "what-is-agent-reflection": "7684519824176712998",
  "agent-plan-modes": "7684156376783899945",
  "chatgpt-images-2-5": "7683756814344703266",
  "what-is-prompt-caching": "7683417600369397033",
  "what-is-prefix-caching": "7683112468356386063",
  "what-is-kv-cache": "7682646844794539298",
  "glm-flash-linear-sparse-attention": "7681542417195011366",
  "deepseek-multimodal": "7680432993629949220",
  "v4-csa-hca-kv-cache": "7679479739840466202",
  "v4-why-replace-mla": "7678962200215571731",
  "codex-long-term-memory": "7678302786009746734",
  "harness-five-elements": "7686445668923231538",
  "llm-context-or-tool": "7687137647629765915",
  "what-is-agent-checkpoint": "7687551756691098921",
  "what-is-agent-sandbox": "7688214970668043539",
  "will-model-eat-harness": "7689042782064774415",
  "workflow-vs-agent-flight-booking": "7689782163608194313",
  "what-is-jev": "7687944233659026722",
  "open-source-jev-replicas": "7688302955489021238",
  "mimo-v3-hysparse2": "7689435090677402895",
  "what-is-reinforcement-learning": "7686739151072365839",
  "what-is-manus": "7686062250951445801",
};

const getSlugFromFilePath = (filePath?: string): string | null => {
  const matched = filePath?.match(/(?:^|[/\\])ai[/\\]video[/\\]([^/\\]+)\.md$/u);
  return matched?.[1] ?? null;
};

export const getAgentInterviewMeta = (
  page: Pick<Page, "filePathRelative" | "slug">,
): AgentInterviewMeta | null => {
  if (!page.filePathRelative?.startsWith("ai/video/")) return null;
  return agentInterviewMeta[page.slug] ?? null;
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const getInlinePlainText = (inlineToken: {
  children?: Array<{ content: string; type: string }> | null;
  content: string;
}): string => {
  if (!inlineToken.children?.length) return inlineToken.content.trim();

  return inlineToken.children
    .map((child) => {
      if (["text", "code_inline", "emoji"].includes(child.type)) {
        return child.content;
      }
      if (["softbreak", "hardbreak"].includes(child.type)) return " ";
      return "";
    })
    .join("")
    .replace(/\s+/gu, " ")
    .trim();
};

const extractScriptOpening = (
  tokens: Array<{
    children?: Array<{ content: string; type: string }> | null;
    content: string;
    type: string;
  }>,
): string | null => {
  const removals: Array<[number, number]> = [];
  let opening: string | null = null;

  for (let index = 0; index < tokens.length - 2; index += 1) {
    if (
      tokens[index].type !== "paragraph_open" ||
      tokens[index + 1].type !== "inline" ||
      tokens[index + 2].type !== "paragraph_close"
    ) {
      continue;
    }

    const text = getInlinePlainText(tokens[index + 1]);
    if (!text) continue;

    if (/^(?:关键字|关键词)[：:]/u.test(text)) {
      removals.push([index, index + 3]);
      index += 2;
      continue;
    }

    opening = text;
    removals.push([index, index + 3]);
    break;
  }

  removals.reverse().forEach(([start, end]) => tokens.splice(start, end - start));
  return opening;
};

const renderAnswerCard = (
  slug: string,
  item: AgentInterviewMeta,
  opening: string,
): string => {
  const index = Object.keys(agentInterviewMeta).indexOf(slug);
  const number = slug === "readme" ? "INDEX" : String(index).padStart(3, "0");
  const label = slug === "readme" ? "AGENT INTERVIEW DATABASE" : "AI的药，绝不能停";
  const tags = item.keywords
    .slice(0, 4)
    .map((keyword) => `<span>${escapeHtml(keyword)}</span>`)
    .join("");
  const descriptionLabel =
    slug === "readme"
      ? '<p class="agent-answer-card__label">题库说明</p>\n  '
      : "";

  return `<aside class="agent-answer-card" aria-label="${slug === "readme" ? "本页核心摘要" : "视频脚本开场"}">
  <div class="agent-answer-card__meta"><span>${label}</span><b>#${number}</b></div>
  ${descriptionLabel}<p class="agent-answer-card__summary">${escapeHtml(opening)}</p>
  <div class="agent-answer-card__tags" aria-label="核心主题">${tags}</div>
</aside>`;
};

const renderDouyinVideo = (
  slug: string,
  item: AgentInterviewMeta,
): string => {
  const videoId = douyinVideoIds[slug];
  if (!videoId) return "";

  const videoUrl = `https://www.douyin.com/video/${videoId}`;

  return `<section class="agent-video-card" aria-label="本题视频讲解">
  <div class="agent-video-card__meta">
    <span>WATCH / 抖音视频</span>
    <a href="${videoUrl}" target="_blank" rel="noopener noreferrer">在抖音打开</a>
  </div>
  <DouyinPlayer video-id="${videoId}" title="${escapeHtml(item.shortTitle)}的视频讲解" />
</section>`;
};

const renderScriptCardOpen = (): string => `<article class="agent-script-card" aria-label="完整视频脚本">
  <header class="agent-script-card__header">
    <span>王二讲Agent</span>
    <b>每天3分钟，带你吃透Agent。</b>
  </header>
  <div class="agent-script-card__body">`;

const renderScriptCardClose = (): string => `  </div>
</article>`;

// 手动指定的相关题，排在同组相邻题前面，用来给 GSC 里缺内链、迟迟不编入索引的页面补入口
const relatedOverrides: Partial<Record<string, string[]>> = {
  "plan-and-execute": ["is-plan-mode-dead", "agent-plan-modes"],
  "agent-plan-modes": ["is-plan-mode-dead", "plan-and-execute"],
  "workflow-vs-agent": ["workflow-vs-agent-flight-booking"],
  "what-is-harness-engineering": ["what-is-loop-engineering", "harness-five-elements"],
  "harness-five-elements": ["what-is-harness-engineering", "what-is-loop-engineering"],
  "what-is-kv-cache": ["v4-csa-hca-kv-cache", "cpu-gpu-npu-difference"],
  "v4-csa-hca-kv-cache": ["what-is-kv-cache"],
  "gemini-4-argon": ["cpu-gpu-npu-difference", "what-is-kv-cache"],
  "cpu-gpu-npu-difference": ["what-is-kv-cache", "gemini-4-argon"],
};

const RELATED_LIMIT = 5;

const getRelatedSlugs = (slug: string): string[] => {
  const siblings = agentInterviewGroups.find((group) => group.children.includes(slug))?.children ?? [];
  const index = siblings.indexOf(slug);
  const nearest = siblings
    .map((sibling, i) => ({ sibling, distance: Math.abs(i - index) }))
    .sort((a, b) => a.distance - b.distance)
    .map(({ sibling }) => sibling);

  return [...new Set([...(relatedOverrides[slug] ?? []), ...nearest])]
    .filter((related) => related !== slug && related !== "readme" && agentInterviewMeta[related])
    .slice(0, RELATED_LIMIT);
};

const renderRelatedCard = (slug: string): string => {
  const related = getRelatedSlugs(slug);
  if (!related.length) return "";

  const links = related
    .map((item) => `<li><a href="/ai/video/${item}.html">${escapeHtml(agentInterviewMeta[item].title)}</a></li>`)
    .join("\n    ");

  return `<nav class="agent-related-card" aria-label="相关面试题">
  <div class="agent-related-card__meta"><span>NEXT / 相关面试题</span><a href="/ai/video/">全部 ${agentQuestionCount} 道 Agent 面试题</a></div>
  <ul>
    ${links}
  </ul>
</nav>`;
};

export const agentInterviewPlugin = (): PluginObject => ({
  name: "agent-interview-pages",

  extendsMarkdown: (markdown): void => {
    // Keep production cover assets in the source, outside the reading body.
    markdown.core.ruler.before("normalize", "agent-video-covers", (state): void => {
      const slug = getSlugFromFilePath(state.env.filePathRelative);
      if (!slug || slug === "readme") return;
      state.src = state.src.replace(
        /<!-- video-covers:start -->[\s\S]*?<!-- video-covers:end -->/g,
        "",
      );
      if (/<!-- video-covers:(?:start|end) -->/.test(state.src)) {
        throw new Error(`Unclosed video cover section: ${slug}`);
      }
    });
    markdown.core.ruler.push("agent-interview-answer-card", (state): void => {
      const filePathRelative = state.env.filePathRelative as string | undefined;
      const slug = getSlugFromFilePath(filePathRelative);
      if (!slug) return;

      const item = agentInterviewMeta[slug];
      if (!item) return;

      const opening =
        slug === "readme"
          ? item.summary
          : extractScriptOpening(state.tokens) ?? item.summary;

      const token = new state.Token("html_block", "", 0);
      const video = slug === "readme" ? "" : renderDouyinVideo(slug, item);
      const scriptCard = slug === "readme" ? "" : renderScriptCardOpen();
      token.content = `${renderAnswerCard(slug, item, opening)}${video ? `\n${video}` : ""}${scriptCard ? `\n${scriptCard}` : ""}\n`;
      state.tokens.unshift(token);

      if (scriptCard) {
        const closingToken = new state.Token("html_block", "", 0);
        closingToken.content = `${renderScriptCardClose()}\n`;
        state.tokens.push(closingToken);
      }

      const relatedCard = slug === "readme" ? "" : renderRelatedCard(slug);
      if (relatedCard) {
        const relatedToken = new state.Token("html_block", "", 0);
        relatedToken.content = `${relatedCard}\n`;
        state.tokens.push(relatedToken);
      }
    });
  },

  extendsPageOptions: (options: PageOptions): void => {
    const slug = getSlugFromFilePath(options.filePath);
    if (!slug) return;

    const item = agentInterviewMeta[slug];
    if (!item) return;

    options.frontmatter = {
      title: item.title,
      shortTitle: item.shortTitle,
      description: item.summary,
      keywords: item.keywords.join(", "),
      author: "沉默王二",
      category: ["AI", "面试"],
      tag: item.keywords.slice(0, 4),
      isOriginal: true,
      article: true,
      containerClass: "agent-interview-page",
      ...options.frontmatter,
    };
  },

});
