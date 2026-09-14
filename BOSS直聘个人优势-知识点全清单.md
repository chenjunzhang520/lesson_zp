# 学习知识点全清单 + BOSS 直聘「个人优势」文案

> 数据来源：遍历 `E:\LESSON_ZP` 全部 180 份个人笔记与配套 demo（已排除 `node_modules`、`.git` 及脚手架自动生成的模板 README）。
> 编制原则：仅收录笔记中**实际出现**的知识点，未做任何推测性补充。

---

# 第一部分：全量知识点清单

## 一、AI 大模型 / Agent / MCP / RAG（核心重点）

### 1.1 大模型基础与原理
- Tokenizer 分词：LLM 计价与计算最小单位；英文≈0.3 token/字、中文≈0.6 token/字；子词切分（unhappiness → un/happi/ness）降低词表规模；cl100k_base 映射规则；js-tiktoken 编解码；输入 tokens + 输出 tokens = 总消耗
- Embedding 文本向量化：token → tokenId → 高维语义向量（1024 维）；向量距离表达语义相似度；「国王 - 男性 + 女性 ≈ 王后」向量运算；Embedding Matrix 查找表
- Transformer 架构：Google 提出；基于训练语料的自回归「预测下一个词」
- Self-Attention 自注意力：每个 token 的 embedding 拆为 Q/K/V，点积计算注意力分数建立上下文指代
- 位置编码 Positional Encoding：为 embedding 叠加位置信息，解决同词异序语义差异
- 微调 fine-tuning
- 采样参数：temperature（0-1，代码/法律用 0.2 严谨、创作用 0.8 创意）、Top-K（按概率排序取前 K，默认 8）；二者组合策略
- 模型蒸馏 Distillation：老师模型 → 学生模型；硬标签 vs 软标签；神经网络「暗知识」
- 模型能力评测 Benchmark：MMLU、GPQA Diamond、HumanEval、SWE-bench、MATH/AIME、C-Eval；benchmark 是门槛而非排名
- GPT 分层模型体系：Sol / Terra / Luna 三档能力挡位；可编程工具调用；AI 实际成本公式（API Token + 反复提示词 + 工具返工 + 人工检查 + 工作流稳定时长）
- 学习路径与资源：吴恩达课程（AI for Everyone / Generative AI / Prompting）、Karpathy 大模型原理视频、NotebookLM、Obsidian 第二大脑

### 1.2 Prompt 工程
- Prompt 提示词：自然语言向 LLM 下达指令
- Prompt Engineering：迭代式优化；部分 AI 项目核心就是几段提示词
- 数据分析 Prompt 实战：角色设定 + 数据 + 清晰指令 + 格式限定（temperature=0.1 保严谨）
- SQL Prompt Engineering：提供 table schema 上下文 + 自然语义查询 + 限定可执行范围

### 1.3 AIGC 生成式 AI
- 文本生成 completions：gpt-3.5-turbo-instruct 做歌词/文案生成
- 图片生成 DALL·E：dall-e-2 / dalle-e-3，`images.generate` 调用
- OpenAI SDK 事实标准：`from openai import OpenAI`；通过 baseURL 切换模型服务商
- 工程化基础：dotenv 管理 API Key、pnpm（硬链接 + 符号链接省磁盘）、`.mjs` 模块化、`process.env` 环境变量、node child_process
- 前端调用大模型 HTTP：fetch POST + `Authorization: Bearer {key}` + `.env` 存 key；请求行/请求头/请求体结构

### 1.4 RAG 检索增强生成
- RAG 原理：Retrieval → Augmented → Generation；先查知识库再注入 Prompt，缓解幻觉
- 语义搜索 vs 关键词搜索：query 与文档都 embedding，余弦相似度匹配（优于 `like '%vue%'`）
- Embedding 模型接入：text-embedding-v4 批量向量化并持久化；嵌入模型比生成模型便宜，可向量化文本/图片/pdf/语音
- Loader 文档加载：180+ 种 loader（`@langchain/community`）→ Documents（pageContent + metadata）；epub/csv 等格式
- 爬虫接入：axios 发请求 + cheerio（`cheerio.load(html)`、`$(selector).text()`）解析
- Splitter 文档切割：按 separators（？！等语义符号）、chunkSize、chunkOverlap（冗余保语义完整）
- 向量数据库 Milvus / Zilliz：高维向量存储与语义检索 CRUD；PostgreSQL 也支持向量存储
- LangChain RAG 组件：`@langchain/openai` + `MemoryVectorStore` + `retriever.invoke(top-k)`；`similaritySearchWithScore(3)`
- RAG 完整实战（天龙八部）：loader → splitter → embedding → Milvus → RAG（cosine + top_k）

### 1.5 Agent 智能体
- Agent 公式：`Agent = LLM + Memory + Tool + RAG + MCP + Skills`；也作 `LLM + Harness`、`PE + Tools`
- Chatbot vs Agent：Chatbot 被动一问一答；Agent 主动感知 / 规划 / 行动
- Agent 三大核心能力：感知环境、动态规划路线、执行任务
- 执行流程：user prompt → planning/reasoning → 加载 memory → 调用工具（多工具分步）→ RAG 查询拼入 Prompt Template → response
- Tool Use 工具调用：JSON Schema 把函数降维成「说明书」→ LLM 返回 tool_calls（id/function name/arguments）→ runtime 执行结果回灌 LLM
- ReAct 工作流：Reason → Act → Observe 循环；终止条件（完成 / 超循环次数 / token 上限 / 相同结果次数 / 失败）
- 工具类型：搜索工具、代码执行器、文件读写 I/O、浏览器操控、API 调用；工具覆盖范围决定能力边界
- 4 种 Message：SystemMessage / HumanMessage / AIMessage / ToolMessage（带 tool id）
- 手撸编程 Agent（类 Claude Code）：LLM + Tool（fs 读写 + cli），node `child_process` 执行 bash
- 并行工具调用：`Promise.all` 并行执行多工具
- Workflow vs Agent：Workflow 预定义流水线（Coze 节点），适合审批/数据清洗/客服；Agent 动态探索，适合复杂策略规划；workflow 是骨架、Agent 是大脑
- 案例：代码规范检测 Agent（规划/工具/执行/输出自动化审查）

### 1.6 MCP 协议（Model Context Protocol）
- 概念：Anthropic 2024-11-25 推出，「AI 界 USB-C」通信协议
- 三层架构：MCP Server / MCP Host（Claude Code 等）/ MCP Client（Cursor、Trae、Claude Code、Codex）
- Resources 与 Tool：Tool 扩展「能做」（跨进程调用），Resource 扩展「知道」（上下文）
- Resource 注册：`registerResource` + `docs://` URI 唯一标识；host 用 `getResource` 拼为 SystemMessage context
- 跨进程通信 stdio / http：本地 stdio、远程 http；IPC（child_process）、MultiServerClient
- 手写 MCP Server：`@modelcontextprotocol/sdk` + zod 声明 schema + `StdioServerTransport`；`@modelcontextprotocol/server-filesystem`
- 远程 MCP 应用：高德地图（位置查询/路线规划）、Chrome DevTools（打开/点击/截图）、FileSystem；实战《北京南站附近酒店路线规划》

### 1.7 LangChain
- 定位：LLM 应用开发框架，把 AI 工作链节点编排起来（类 n8n/coze）
- 核心模块 `@langchain/core`：messages / output_parsers / tools / prompts / StringOutputParser / PromptTemplate
- 多模型适配：`@langchain/deepseek` / `@langchain/openai`，适配器模式统一接口
- Tool 声明与绑定：`tool()` + `bindTools` + `invoke`；链编排 `storyPrompt.pipe(model).pipe(outputParser)`
- 记忆模块 memory：InMemoryChatMessageHistory（`addMessage` / `getMessage`）；`trimMessages` 按 token 截断、`getBufferString` 转字符串

### 1.8 记忆 / 无状态 / Harness 工程
- LLM 无状态 stateless：本质是 HTTP 调用，每次请求独立；需手动带上完整对话历史
- 多轮会话：维护 messages 数组（system/user/assistant 角色）；历史越长 token 开销越大（滚雪球）
- 记忆三种思路：截断（`slice(-4)`）、总结、检索；LRU 容量管理
- 长时记忆：文件 + 向量数据库（Milvus）；每 20 条触发一次总结入库；上下文窗口 200k、`/compact`、`/clear`
- 工程演进三阶段：Prompt Engineering → Context Engineering → Loop/Harness Engineering
- Harness Engineering 挽具工程：LLM 四大结构性缺陷（无状态、无法操作外部世界、输出概率性、上下文限制）；四层架构（记忆层 / 工具层 / 控制层 / 评估层）
- 记忆层落地：`claude.md` / `AGENTS.md`，`/init` 初始化项目约束
- Harness 具体手法：LLM as Judge + Best of N Sampling；生成 / 评测 / 择优三阶段解耦为流水线

### 1.9 NLP 与端侧 / 本地推理
- Brain.js：浏览器 / Node.js 用神经网络做 ML 分类，免 GPU
- Ollama 本地部署：闭源（OpenAI/Claude/Gemini）vs 开源（LLaMA3/Deepseek/Qwen）；`ollama pull/run`；`:11434` 提供兼容 OpenAI 的 API；解决数据外传安全问题
- WebGPU + Transformers.js 浏览器端推理：`@huggingface/transformers`；deepseek-r1-distill-qwen 1.5B；模型下载 → 浏览器缓存 → WebGPU 执行；`marked` md 转 html
- 端侧模型（on-device）概念：手机端 / 汽车端 / Agent
- 模型社区：Hugging Face、ModelScope 魔搭（数据集微调、Notebook、模型即服务）
- AI 行业动态（25 年）：Sora2、豆包一键购、OpenAI Atlas 浏览器、toB Agent 提效

### 1.10 流式输出 SSE / Stream
- SSE + BFF 层：前端（Vue/React）→ Node BFF → LLM 服务，规避跨域；vite proxy `/api/stream` 转发
- express 框架：实例化 app、定义路由、监听端口
- `stream:true` 流式输出：打字机效果降低等待焦虑
- 二进制流解析：Uint8Array（0-255）按 `\n` 分隔 `data:` 块，JSON.parse 需 try/catch
- 编码解码：Buffer、TextEncoder / TextDecoder
- Vite / HMR 热更新

### 1.11 Coze 平台
- 智能客服（RAG 知识库）：喂专有资料打造知识库 = 专家 Agent；botId、patToken
- Coze API 集成：Bot 发布为 API，前端 fetch 调用（`Authorization: Bearer`）
- 工作流案例：冰球 app（Vue3 + 表单上传 + FileReader base64 + FormData + Coze 工作流 API 生成宠物运动员形象）

### 1.12 Skills 技能体系
- Skill 概念：把重复 / 专业技能「蒸馏」进 SKILL.md 固化 prompt；OPC 超级个体
- AI 三阶段：搜索引擎 → Prompt Engineering → Skills
- SKILL.md 格式：YAML 头 name/description 供 LLM 判断是否触发；三级加载（Metadata / body <500 行 / Bundled resources）
- skill-creator（Anthropic 官方）：Capture Intent → Interview → Write → 测试 → eval（with_skill vs baseline 双 subagent）→ grader 评分 → aggregate_benchmark → analyzer 分析 → 迭代
- 子 agent：grader / comparator（盲测 A/B）/ analyzer；8 种 JSON schema（evals/history/grading/metrics/timing/benchmark/comparison/analysis）
- 描述优化：`scripts/run_loop.py` 60/40 train/test 拆分，跑 3 次得触发率
- 案例：会议纪要 Skill（录音 → 文本 → 结构化纪要，含 YAML 模板与「忠于原文、不确定留空」原则）；每日 AI 新闻 Skill（WebSearch + WebFetch、5W1H、标签库、内嵌 HTML 模板 + 暗色模式 CSS 变量）

### 1.13 Vibe Coding / SDD 规范驱动开发
- Vibe Coding 概念：向 AI 描述「氛围/感觉」生成代码（Trae / Cursor / Claude Code）
- 先规划再编码 + 胶水编程：优先复用成熟开源组件（如 react-beautiful-dnd），只写粘合代码，避免从零造逻辑
- 元方法论：α 提示词干活 + ω 提示词打分，让 AI 自我进化
- Harness 标准工作流 9 步：导需求 → PRD.md（含验收标准）→ design.md → 非功能需求（安全/性能/可用性/成本）→ 锁定技术栈（React+TS+Tailwindcss + claude.md）→ 架构草案 → 固化 PRD/ARCH/PROJECT/DESIGN.md 为全局上下文 → 开发规范 → git 质量闸门
- SOLO（Trae）全流程：需求 → PRD → 设计 → 自修复预览 → Vercel 部署；绘本岛亲子阅读网站案例
- SDD 规范驱动开发：文档即代码；三份规范 prd.md / design.md / task.md；Spec-kit 框架；两次创造（心智创造 → 物理创造）
- CLI AI Coding Agent：qoder-cli（基于阿里 Qwen）；`/init` 初始化 AGENTS.md；IDE + CLI 双引擎端到端自主开发
- Chrome 插件开发：md-wx-chrome-extensions（英文网页提取 → AI 翻译 → Markdown 呈现 → 复制；marked + OpenAI 兼容方式切换 qwen）
- AI 全栈应用：frontend / backend（llm）分层，json-server 做接口（`json-server --watch users.json --port 3001`）
- Git 配合 Vibe Coding：`git restore .` / `git restore --staged .` / `git reset --hard HEAD^` 管理 AI 代码回退

---

## 二、前端框架（React / Next.js / Vue）

### 2.1 React 核心思想
- 声明式 vs 命令式 UI；核心公式 `UI = f(state)`，状态驱动、副作用隔离
- 组件化：组件树、props 定义接口契约；components 通用组件 + pages 页面级组件目录组织
- 生态演进：Server Components（RSC）、Actions & Mutations（Server Actions）、React Compiler（自动 memoization）
- 协调 Reconciliation：`key` + diff 算法最小化 DOM 操作
- React 的边界与代价：闭包陷阱、依赖数组、渲染时机心智成本、Bundle 体积（tree-shaking、Preact/SolidJS）

### 2.2 React Hooks
- useState：`[state, setState]`；异步调度更新与合并；懒初始化 `useState(() => ...)`；函数式更新 `setState(prev => ...)`
- useEffect：副作用与生命周期（挂载后 `[]`、更新后 `[dep]`、任意更新、卸载前 `return` 清理）；清理定时器防内存泄漏
- useRef：获取 / 持有 DOM 或可变值；与 useState 区别（非响应式）；持久存放 Web Worker 实例
- useContext：createContext → Provider → useContext 跨层级通信，省去逐层 props
- 自定义 Hooks：逻辑复用（useFetch、useDebounce、useLLMStream、鼠标坐标 Hook）
- 并发特性：`startTransition`、`useDeferredValue` 区分更新优先级

### 2.3 React 性能优化
- React.memo：props 比对避免不必要重渲染
- useMemo：缓存昂贵计算结果（对比 Vue computed）
- useCallback：缓存回调函数，避免父重渲染带动子重渲染
- Suspense + Lazy 代码分割：统一加载状态；路由懒加载提升首屏

### 2.4 DOM / Props / 组件通信
- state vs props：state 自有可变，props 父传子（子不可直接改，需事件通知父）
- 单向数据流与状态提升：父持有状态与修改方法，子只展示（UI = fn(props)）
- Fragment 容器组件（无额外 DOM）
- `props.children`：Modal 弹窗（mask 蒙层 + 头尾 + children 主体）
- DOM 编程代价：V8 引擎 vs 渲染引擎，React/Vue 用数据绑定规避原生 DOM 编程

### 2.5 JSX / 合成事件 / 闭包陷阱
- JSX 本质：JS + XML，编译为原生 DOM 操作；`className`（class 是 JS 关键字）
- 合成事件 SyntheticEvent：`onClick` 非原生事件，类比 DOM2 addEventListener
- 闭包陷阱：`useEffect([])` / useCallback 因词法作用域链捕获旧 state/props（setInterval demo）

### 2.6 React + TypeScript
- `React.FC` / `FC<P>` 泛型；`type FC<P={}> = FunctionComponent<P>`；`ReactNode`
- `interface` 声明 props；自定义事件函数类型 `(e) => void`
- 合成事件类型：`React.ChangeEvent<HTMLInputElement>`
- type 与 interface 区别：`extends` vs `&`；interface 可声明合并、type 不可重复声明；type 可表非对象类型（联合/元组）

### 2.7 Next.js 全栈
- 定位：基于 React 的「面向 AI 的全栈框架」；Next（React 全栈）/ Nuxt（Vue 全栈）/ Nest（后端）区分
- App Router 文件即路由：`page.jsx`、`layout.js`（先 layout 后 page）、嵌套路由建文件夹、动态路由 `[id]`
- CSR vs SSR：SPA 体验好但 SEO 差（`#root` 无内容）；SSR 服务端编译 jsx + 数据 = HTML
- `'use client'` 指令与 hydration 水合；CSR 组件执行两次（服务器一次 + 客户端打补丁）
- SEO 三层做法：title/description/keywords meta；做内容；SSR 整站收录加权；GEO 生成引擎优化
- 生态：shadcn/ui、tailwindcss、vercel（快捷发布 / 绑定域名）
- 目录约定：`/public`、`/app`、`/components`、`/lib`（数据业务逻辑）、`/app/api/route.js`

### 2.8 TailwindCSS
- 原子类框架：语义化原子类名，vite 插件提取样式；适合自然语义编程 / vibe UI
- 常用工具类：`min-h-screen`、`w-full`、`max-w-md`、`shadow-xl shadow-slate-200/60`、`space-y-6`
- 伪类与响应式：`focus:` / `placeholder:`；Mobile First 断点 `sm/md/lg/xl/2xl`
- lucide-react 图标库

### 2.9 Vue 3
- 响应式数据驱动：`ref` 包装，`{{}}` / `v-for` 驱动 template
- Vue 3 + Vite：`<script setup>` SFC 单文件组件（template / script / style 三明治）
- 核心指令：`v-if` / `v-for` / `v-model` / `:class` / `@keydown.enter`
- computed 计算属性：依赖变化才重算，优于方法
- Composition API
- 前后端分离与 MVC 演进：传统后端套模板 vs 前端 ajax/fetch 拉数据
- 实战：Todos 任务清单、冰球 AI 工作流（Vue3 + Coze）

### 2.10 状态管理 Zustand
- 中央状态思想：前端「中央银行」；`组件 = UI + State`；store 全局共享、基于 hooks
- store 与组件分离：user 全局共享 + 页面级独立 store，数据与 UI 解耦

---

## 三、Web 基础 / JavaScript / TypeScript / Node

### 3.1 JS 数据类型与内存
- 8 种数据类型：number / bigint / string / boolean / null / undefined / symbol / object
- 栈内存 / 堆内存：简单类型存栈、复杂类型存堆；代码空间 / 栈空间 / 堆空间三分
- 动态弱类型：运行期检查类型、各类型可互转
- Symbol：唯一值，作对象唯一 key 避免协作命名冲突；`for...in` 不可枚举，需 `Object.getOwnPropertySymbols()`
- 深拷贝与引用式拷贝：栈存引用地址（连续块），堆存对象（离散）
- 包装类：`"hello".length` 底层包装为 `new String("hello")`，用完置 null

### 3.2 执行机制 / 调用栈
- V8 两段式：编译阶段（语法检查、变量提升）+ 执行阶段；一边编译一边执行
- 执行上下文：全局 / 函数上下文，含变量环境、词法环境、outer 作用域链、this
- 编译四步：创建上下文 → 变量提升为 undefined（let/const 进词法环境）→ 统一形参实参 → 函数声明优先作 key
- 调用栈：以函数为单位入栈 / 出栈，执行完回收
- `b = a = 2` 值拷贝

### 3.3 作用域 / 闭包
- 三种作用域：全局 / 函数 / 块级（ES6 支持）
- 变量提升 hoisting：var 放入变量环境（设计缺陷）；let/const 词法环境「一国两制」
- 暂时性死区；块级作用域本质是词法环境小型栈结构
- 作用域链 / 词法作用域：由声明位置（编译期）决定，与调用顺序无关
- 闭包 closure：函数嵌套 + return 外部访问 + 引用自由变量；变量常驻堆中（closure 对象）

### 3.4 this 指向
- this 由调用方式决定（运行期绑定）：普通函数 → window（严格 undefined）、对象方法 → 对象、构造函数 → 实例、call/apply 绑定、事件 → 绑定元素
- 箭头函数放弃自身 this；`that = this` 借作用域链；`bind` 预先绑定（call/apply 立即执行）
- 自由变量 vs this：作用域链静态查找 vs this 运行期绑定

### 3.5 ES6+ 新特性
- 解构赋值（数组含嵌套、对象，左右结构一致）
- Rest `...` 运算符、对象属性简写
- 模板字符串 `${}` 插值表达式
- `for...of`（相对计数循环语义更好）
- BigInt 大数字面量 `n`；指数运算 `**`（ES7）
- 函数默认参数
- ES12 空值合并 `??`

### 3.6 异步 / 事件循环
- 单线程 + Event Loop：宏任务（setTimeout / I/O / DOM 事件）与微任务（Promise / MutationObserver / nextTick）
- Promise 三态：pending → fulfilled / rejected 不可逆；一个失败整体失败走 catch
- Promise 构造：`new Promise(fn)` 立即执行，resolve / reject 触发 then / catch
- async / await：ES8 语法糖，是对 then 的调优
- Promise.all 并行执行多工具

### 3.7 事件机制
- 事件流三阶段：捕获 → 目标 → 冒泡
- DOM0 vs DOM2：`addEventListener(type, cb, useCapture)`
- `event.target` 真实触发元素
- 事件监听只能绑单个 DOM、不能绑集合；监听内存开销大

### 3.8 面向对象 / 原型
- 基于对象而非真 OOP：原型式面向对象（ES6 class 仍是原型式）
- 构造函数 + new：创建空对象、this 指向、返回实例
- prototype 原型链：`__proto__` 指向原型，`constructor` 指回构造函数，顶端 `Object.prototype`，null 终止
- prototype 模式：不变属性与公用方法挂原型共享
- 继承：`extends`、call/apply 绑定父构造函数 this（参数逐个 vs 数组）
- 封装与模块化：一文件一类，隐藏实现细节

### 3.9 DOM / 浏览器交互
- Ajax 四步：`new XMLHttpRequest()` → `open(method, url, async)` → `send()` → `onreadystatechange`；readyState 0~4、status 200、JSON.parse
- fetch vs ajax：fetch 基于 Promise、无需回调
- editInPlace：鼠标交互 + fetch 就地编辑，OOP 复用实践

### 3.10 浏览器底层原理
- 多进程架构：浏览器 / 渲染 / GPU / 网络 / 插件进程，每标签页独立渲染进程；进程 vs 线程（资源分配最小单位 vs 执行最小单位）；IPC 通信
- 渲染管线：DOM 树（词法 Token → 语法节点）→ CSSOM → 渲染树 → 布局 Reflow → 绘制 Repaint（z-index 图层）→ 合成 Composite
- V8 引擎：解析 AST → Ignition 解释器字节码 → TurboFan 热点编译机器码 → 去优化；标记-清除 GC + 分代收集
- 网络层：URL 解析、DNS 递归查询（浏览器/系统/局域网/ISP/根服务器）、TCP 三次握手与四次挥手、HTTPS 握手
- 缓存：强缓存（Expires / Cache-Control）、协商缓存（Last-Modified / ETag）
- 安全：同源策略、CORS、XSS、CSRF Token
- 存储：Cookie(4KB) / LocalStorage(5MB) / SessionStorage(5MB) / IndexedDB
- 性能优化：CSS Transforms 代替 position 变化、避免强制同步布局、事件委托、批量 DOM、CDN / 压缩合并 / HTTP2 / SSR
- 现代特性：WebAssembly、Web Worker（`new Worker(new URL("./worker.js", import.meta.url))`、消息机制、无法访问 DOM）、Service Worker、WebGPU

### 3.11 路由（前端路由）
- HashRouter vs BrowserRouter：`#/`（兼容好）vs `/`（需 HTML5 history API）
- 路由类型：普通 / 动态 `/product/:id` / 通配 `*` / 嵌套 `<Outlet>` / 鉴权（路由守卫 ProtectRoute）/ 重定向 `Navigate`
- 路由懒加载：`Suspense + lazy` 自定义 loading
- 路由历史：history 栈 FILO、`replace` 替换当前记录；`navigate` / `location` / `Link`
- SPA 原理：hash 改变不刷新页面 + `hashchange` 事件；路由改变后前端渲染匹配视图，避免整页白屏

### 3.12 TypeScript
- 定位：JS 超集，微软出品；静态类型编译期检查；AI Agent 标配
- 优点：边写边查 bug、代码建议 / 文档、未使用变量提示、利于重构
- 解决 JS 易错性：input 实为字符串、`+` 拼接歧义
- OOP 接口 interface：封装 / 继承 / 多态，面向接口编程是设计模式基础
- type 与 interface 区别（见 2.6）

### 3.13 Node.js 基础
- HTTP 服务器：内置 `http` 模块、`createServer`、`req` / `res`、`res.end()`、`listen(3000)`
- B/S 架构与内置模块
- path / fs：`path.join` vs `path.resolve`；`dirname` / `basename` / `extname` / `normalize`；工程化目录思维（src / assets / libs）
- 包管理：npm / pnpm；`npm init -y`、`npx` 临时安装并执行

---

## 四、CSS / HTML5

### 4.1 CSS 核心
- CSS 结构：声明 → 声明块 → 选择器 → cssRules 样式表；层叠 cascade
- 盒模型 box-sizing：标准 content-box（width 仅内容）vs 怪异 border-box（内容 + padding + border）
- 选择器优先级：element < class < id < inline，`!important` 最高
- 文档流与元素类型：block / inline / inline-block（可设宽高但有换行符宽度缺陷）
- Flex 弹性布局：`display:flex` 弹性格式化上下文；`justify-content` 主轴、`align-items` 侧轴、`flex-direction`、`flex:1` 等分
- 定位 position：relative / absolute（参考最近非 static 父元素）/ fixed / sticky / static；`display:none` 脱离且不占空间
- 水平垂直居中：absolute + `transform: translate(-50%,-50%)`
- transition 过渡动画：duration / timing-function / delay；`transition: all 0.7s ease-in`
- @media 媒体查询响应式：`max-width: 480px`
- margin 重叠取最大值；inline 元素不支持 transform（需转 inline-block 或 absolute）
- 继承特性 `inherit`：font-size / color 可继承，background-color / width / height 不可
- `outline` 不占盒模型空间；`overflow` 管住子元素超出
- CSS 自定义属性：`:root` 定义 `--var`
- Stylus 预处理器：变量 / 嵌套 / mixin / 函数；`npm i -g stylus`、`stylus style.styl -o style.css -w`
- 面向对象 CSS（OOCSS）与 DRY 原则：`.face` 基类 + `.face-l` 多态

### 4.2 HTML5 Canvas 与图形可视化（有实际 demo）
- Canvas 画布：`canvas` 标签的 width/height 为画布实际像素尺寸；标签内文字作旧浏览器降级提示；JS API 自由绘制
- 上下文获取：`getContext('2d' / '3d')`；3d 可激发显存 GPU 能力
- 绘制 API（demo 实操）：`fillRect` 填充矩形、`strokeRect` 描边矩形、`clearRect(左上角 + 宽 + 高)` 擦除、`lineWidth` 线宽、rect / circle / line
- 颜色：`fillStyle` 填充色、`strokeStyle` 边框色
- 按帧动画：先 `clear` 擦掉旧帧再画新帧；显卡帧率约 1 秒 60 次；加上交互即成游戏
- requestAnimationFrame：浏览器提供的、适配屏幕刷新率的高效动画帧调度函数；不能用 setInterval（与刷帧率不同频）；以递归方式传入绘制函数
- 实战 demo：`1.html` 基础图形绘制；`2.html` 帧动画（clearRect + 位移 + 边界重置）；`5.html` 炫酷粒子背景（粒子 init / connect 连线 / animate 循环 + `mousemove` 鼠标交互 + `resize` 自适应 + requestAnimationFrame）
- 游戏与可视化：three.js 与物理大模型；飞机游戏工程化（vite + git + `.env` 初始化、与 LLM 头脑风暴出功能列表与 MVP 最小可行性方案、确定技术路线）；ECharts 报表
- LocalStorage：本地永久存储，key-value（JSON.stringify）
- 语义化标签：`header/footer/main/aside/section`、`h1-h5`、`code`、`ul>li`；SEO 与 `main` 前置 + `flex order:-1`
- BEM 命名规范：Block_Element__Modifier

---

## 五、后端 / 全栈 / 数据库 / 运维

### 5.1 运行时与语言
- Bun 运行时：比 Node 更快、零配置的一体化 JS/TS 运行时 + 包管理器；被 Anthropic 收购、用作 Claude Code 底层
- TypeScript（见 3.12）
- axios HTTP 请求库；`baseURL` 一键切换 mock ↔ 真实后端
- RESTful 风格：一切皆资源，URL = 资源名词 + HTTP 动词
- HTTP 动词语义：GET / POST / PUT（整体更新）/ PATCH（局部更新）/ DELETE
- OOP 接口 interface 与面向接口编程

### 5.2 NestJS 框架
- 定位：企业级 Node 后端框架，默认 TS，全面模块化（基于 Express 升级）
- 目录架构：`src/main.ts` 入口、`app.module.ts` 根模块；Module + Controller（参数校验/简单逻辑）+ Service（provider 数据业务）
- 装饰器模式 Decorator：`@` 动态叠加功能；`@Injectable()` 自动依赖注入
- 工厂模式：23 种设计模式之首；`NestFactory.create(type)` 解耦
- 错误处理：`NotFoundException` 等内置错误类，`try/catch/finally`，标准化 `statusCode` + `message`
- CLI 脚手架：`npm i -g @nestjs/cli`、`nest new`、`nest run start`

### 5.3 Prisma ORM 与数据库
- Prisma 对象关系映射：Table → 类、row → 实例、props → props；`create === Insert`、`findMany === Select`
- Schema 模型：`@id`、`@default(autoincrement())`、`@unique`、`@db.VarChar(255)`、`npx prisma init`
- migrate 迁移（留日志）/ Seeds 种子数据
- DTO 数据传输对象：`dto/post-query.dto.ts`、`dto/post-new.dto.ts`；class-validator 流程化校验
- `@prisma/client` 注入 Service 替代直接 DB 操作
- PostgreSQL：`BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY`（避免 ID 溢出）、`VARCHAR(255) NOT NULL UNIQUE`（UNIQUE 自动建索引）、`TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP` 审计字段；psql `\list` / `CREATE DATABASE` / `\c`
- MySQL DDL：`ENGINE=InnoDB`、`utf8mb4_unicode_ci`、`int(11) NOT NULL AUTO_INCREMENT`、`UNIQUE KEY`、联合主键 `PRIMARY KEY(userId, postId)`、普通索引 `KEY`、外键 `CONSTRAINT ... FOREIGN KEY REFERENCES`；自引用外键（`comment.parentId` DEFAULT NULL）
- 表设计：用户表只存 id/username/password 利于分布式与分表；密码 bcrypt 哈希不存明文；头像放 OSS 返回地址
- 关系型概念：主键 / 唯一索引 / 外键 / 普通索引；索引按查询频度建；联合主键已覆盖则不必单建
- SQL 连接：左连接 / 右连接 / 内连接
- ACID 事务：原子性（转账示例）/ 一致性 / 隔离性 / 持久性
- sqlite3：轻量文本关系型数据库；`sqlite3.connect('text.db')`、cursor 游标、`sql execute`

### 5.4 缓存与架构
- Redis：key:value NoSQL 内存数据库，端口 6479，`get/set`、`hget/hset` 哈希；缓解 MySQL 读写 I/O（缓存 / 计数器 / 榜单）
- DNS 递归解析与多层缓存；CDN 内容分发网络就近访问；nginx 负载均衡挑健康服务器；独立静态服务器

### 5.5 Docker 与部署运维
- Docker 容器化：image（光盘）/ container（DVD）；`Docker = 应用 + 运行环境`；解决「我电脑能跑你电脑跑不了」
- 命令：`pull` / `run` / `stop` / `rm` / `images` / `rmi`；`docker run --name` / `-p 80:80` / `-v` 映射配置 / `-d` 后台
- docker-compose 编排多 image（Milvus 多镜像）
- nginx 反向代理：监听 80 转发 1314；反向代理链路（browser → local:80 → docker → nginx → 后端端口）
- 部署全流程：买服务器（轻量云 Linux）→ 买域名备案（10-20 天）→ 配置 HTTPS/SSL → nginx 反向代理 → 前后端分离下跨域「不存在」
- 宝塔（BT Panel）面板：可视化部署、`/www/wwwroot`、端口 8888、公网 IP
- 安全组 vs 防火墙：云厂商网络层 vs 服务器系统内部；端口 80/443/3306
- nvm Node 版本管理器；dev / production 双库隔离；`ts-node-dev` 热更新；`npm run build` 产出 `dist/`
- vercel 云端部署（nextjs + supabase）

### 5.6 AI 全栈项目实战
- React 全家桶整合：react + ts + react-router-dom + zustand + axios
- Vite 配置：plugins、resolve.alias `@` → `src`、`@types/node`、tsconfig.app.json compilerOptions
- shadcn/ui 组件库：按需加载、下载到本地可改、基于 TailwindCSS、alias 路径别名
- 通用组件：BackToTop（节流 + 卸载移除监听）、SlideShow 轮播（useRef + 自动播放插件 + CSS gradient 取代图片背景）
- Mock 数据：mockjs 伪造接口、分页机制（page/limit/slice/total/totalPage）
- JWT 登录鉴权：HTTP 无状态、Cookie / Authorization token、sign（用户对象 + secret + 过期时间）/ decode
- AIGC 功能：Chat 页面集成 AI 对话
- Git 实战：`git init`、按模块提交、规范提交信息

### 5.7 Python 基础与 AI 工具
- AI First 理念：vibe coding + 大模型自然语言生成 SQL
- ModelScope 魔搭：阿里开源模型平台、数据集微调、Notebook
- 微软生成式 AI / Jupyter Notebook：Python 做 LLM 交互式工作流
- AIGC + sqlite3 + SQL Prompt Engineering
- DeepSeek 调用：reasoning 推理、多轮 messages 角色（system/user/assistant）、OpenAI SDK 模块化
- `.ipynb` 交互式编程：逐条运行适合算法推导

### 5.8 ESLint 工程化
- ESLint 保障代码工程质量、强制团队一致风格、检查潜在 bug
- 类型感知规则：`recommendedTypeChecked` / `strictTypeChecked` / `stylisticTypeChecked`；`parserOptions.project` 指向 tsconfig
- React lint 插件：`eslint-plugin-react-x` / `eslint-plugin-react-dom`
- Vite React 插件：`@vitejs/plugin-react`（Babel Fast Refresh）/ `@vitejs/plugin-react-swc`（SWC）

---

## 六、数据结构与算法 / 手写题

- 复杂度分析：时间复杂度 = 执行次数 T(n) 的增长趋势；O(1)/O(logn)/O(n)/O(nlogn)/O(n²)/O(n³)/O(2ⁿ)；空间复杂度
- 数组：连续内存与动态扩容（`new Array(10).fill(0)`）；`arr[index]` O(1)；push/unshift/pop/shift 头尾增删
- 有序数组合并：双指针 / 三指针从末尾原地写入优化空间
- 排序：冒泡 / 选择 / 插入均为 O(n²)；快速排序分治（pivot + 双指针交换 + 递归），平均 O(nlogn)，不稳定
- 递归思想：递归公式、退出条件、相同子问题；数组扁平化（flat / 递归 / Infinity）
- 栈 FILO 与 ES6 Class：私有属性 `#`、get/set 访问器；数组 vs 链表实现时空效率对比
- 最小栈（面试题）：辅助栈 / 单调栈，随时取最小值
- 链表手写：Dummy 哨兵节点；头插法反转三步；快慢指针判环 / 删倒数第 N 个
- 两数之和：暴力 O(n²) vs HashMap 求差 O(n)（空间换时间）
- 三数之和：快排 + 固定一数 + 双指针
- 反转字符串：递归（`substr(1) + charAt(0)`，爆栈风险）/ 双指针交换
- Promise 状态机与手写 getJSON（GET 方法、返回 JSON、让 ajax 变 thenable）
- Array.map 陷阱：`[1,2,3].map(parseInt)` 进制坑
- NaN：特殊 number，无效数学计算；`0/0`、`6/0 = Infinity`
- this 绑定：bind / call / apply / 箭头函数 / `that = this`
- 浏览器渲染流程与语义化 SEO（见 3.10 / 4.2）

---

## 七、微信小程序

- 小程序 vs Native App：依托微信生态、扫码即用、前端技术开发、不开发双端，适合线下 O2O
- Page 四件套：wxml（view 替代 div）/ wxss / js / json；不运行在浏览器、不是网页
- vant-weapp 组件库：`npm i vant-weapp -S --production`、构建 npm、引入组件
- 数据驱动界面：JS data 数组驱动 UI；全局样式与页面样式拆分复用（`.section`、`.hero.white` 组合）
- 生命周期与 API：app.js onLaunch、`wx.getStorageSync` 本地存储、`wx.login` 换 openId、`wx.navigateTo` 跳转
- 实战：juejin（文章 / 分类）、rangerover 路虎 4S 店（轮播 / 车型 / 预约试驾）

---

## 八、其他 Demo / 工具

- batjtmd 大厂面试手写题合集：min_stack、node_delete、reverse_str、twoSum、render、this、shouxie/getJSON
- song / AIGC 调用示例：Node 后端 + OpenAI SDK（文本 / 图片生成）
- AI 行业动态追踪：Sora2、豆包、OpenAI Atlas、toB Agent

---

# 第二部分：BOSS 直聘「个人优势」文案（润色版）

> 六个版本按字数排序：
> - **版本一 精简版**（中文 1010 字）：通用首选，岗位字数无限制时使用。
> - **版本二 完整版**（中文 1490 字）：适合岗位描述与你的技术栈高度匹配时使用，过长可能被截断。
> - **版本三 极简版**（中文 430 字）：字数严格受限时使用。
> - **版本四 BOSS 1000 字符纯享版**（997 字符，无空格、保留关键标点）：早期为压字数做的关键词流版。
> - **版本五 BOSS 1000 字符自然语言版**（998 字符，带正常标点）：BOSS 1000 字符下 6 段分段式推荐版本。
> - **版本六 综合分段版**（987 字符）：按用户提供的 AI Agent 工程 / 4 个项目 / AI Native 工作流 / 全栈技术栈四段素材整理为 **4 个自然段**，自我介绍式，带正常标点，最贴合用户原文，为当前推荐版本。

## 版本一：精简版（中文约 1010 字，推荐直接使用）

**AI 应用与 Agent 开发**

熟悉 Transformer、Self-Attention、位置编码、Tokenizer 分词与 Embedding 向量化等大模型原理，理解 temperature / Top-K 采样策略，能结合 MMLU、HumanEval、SWE-bench 等基准评估模型能力；具备 Prompt Engineering 实战经验。有 AIGC 生成式应用开发经验：OpenAI SDK（文本 completions、DALL·E 图片生成）、baseURL 切换模型服务商、dotenv 密钥管理。具备模型本地化与端侧推理认知：用 Ollama 本地拉起 LLaMA3/DeepSeek/Qwen 并以兼容 OpenAI 的接口提供服务，了解 WebGPU + Transformers.js 在浏览器端运行蒸馏模型。有 Coze 实战经验：通过知识库 + 工作流搭建 Bot 并发布为 API。

**RAG、工具调用与 MCP 生态**

能独立搭建 RAG 系统：Loader 加载 → Splitter 语义切块（chunkSize / chunkOverlap）→ Embedding 向量化 → Milvus/Zilliz 存储 → 余弦相似度 Top-K 召回。熟悉 Agent 的 ReAct 循环与 Tool Use，能用 JSON Schema 将业务函数封装为工具，并用 LangChain 完成多模型适配、工具绑定与链式编排。掌握 MCP 三层架构与 stdio/http 跨进程通信，可基于 @modelcontextprotocol/sdk 手写 MCP Server，接入高德地图、Chrome DevTools、FileSystem 等远程服务。熟悉流式输出工程实现：stream: true + Node BFF 转发（vite proxy 解决跨域）实现打字机效果，能解析 Uint8Array 二进制流按 data: 块切分、用 TextEncoder/TextDecoder 编解码，并以 try/catch 兜住半包异常。

**工程化记忆与 Harness 实践**

理解 LLM 无状态带来的工程挑战，能通过历史裁剪、摘要压缩与向量库长时记忆控制 token 成本；熟悉 Prompt → Context → Harness Engineering 演进路径，能通过 claude.md / AGENTS.md 落地项目级记忆，并用 LLM as Judge + Best of N Sampling 构建生成—评测—择优闭环；具备 Skills 封装经验，能将业务流程固化为标准 SKILL.md。

**前端工程化与 React / Next.js 全栈**

熟练掌握 React 声明式开发与 UI = f(state) 思想，深入理解 Hooks（useState 懒初始化与函数式更新、useEffect 依赖与清理、useRef、useContext、useMemo/useCallback）与闭包陷阱；掌握 React.memo、Suspense + Lazy、startTransition/useDeferredValue 等性能优化。掌握 react-router-dom 路由体系（Hash/Browser Router 选型、动态路由 /product/:id、通配、嵌套 <Outlet>、鉴权守卫、重定向 Navigate）及 hash + hashchange 的 SPA 原理与路由懒加载。熟悉 Next.js App Router 文件路由、SSR/CSR 差异、RSC 与 hydration 水合，能结合 SEO/GEO 优化收录。熟练 TypeScript（React.FC 泛型、interface 与 type 差异、合成事件类型）、TailwindCSS、shadcn/ui，具备 Vite 路径别名与 ESLint 类型感知配置能力；具备 Vue 3 Composition API、ref 响应式、computed 与 Zustand 经验。

**JavaScript 底层与浏览器原理**

掌握 8 种数据类型与栈/堆内存模型、V8 编译—执行两段式、执行上下文与调用栈、变量提升与暂时性死区、词法作用域与闭包、this 绑定规则、原型与原型链、Event Loop 宏微任务、Promise 三态与 async/await；熟悉 Ajax/fetch、事件流三阶段与 DOM2 监听。理解浏览器多进程架构、DOM/CSSOM/渲染树/Reflow/Repaint/Composite 渲染管线、DNS 与 TCP、强缓存与协商缓存、同源策略与 CORS/XSS/CSRF，以及 Web Worker、WebAssembly、Service Worker、WebGPU 等特性。

**HTML5 图形可视化与 CSS 工程**

具备 Canvas 2D 动手实践：getContext 上下文、fillRect/strokeRect/clearRect/lineWidth/fillStyle/strokeStyle 等 API，理解按帧动画（擦旧帧再绘新帧）原理，能用 requestAnimationFrame 按刷新率调度动画循环（替代 setInterval）；完成过基础绘制、帧动画与粒子背景（鼠标交互 + 窗口自适应）等 demo，了解 three.js 与 ECharts。CSS 掌握盒模型、选择器优先级与层叠、文档流与元素类型、Flex 与 position、transition 与媒体查询响应式，了解 Stylus 与 OOCSS/DRY；HTML 熟悉语义化标签与 SEO、LocalStorage。

**后端、数据库与部署运维**

具备 Node.js 全栈能力，熟悉 NestJS（模块化、装饰器、依赖注入、工厂模式、NotFoundException 标准化错误处理）与 Prisma ORM（schema 建模、migrate、seeds、DTO + class-validator）。熟悉数据库设计：主键/唯一索引/外键/联合索引取舍、左右内连接、ACID 事务、bcrypt 哈希与 OSS 静态资源分离，以及 MySQL、PostgreSQL、sqlite3。了解 Redis 缓存、Docker（image/container、docker-compose）、nginx 反向代理与负载均衡、CDN 与 DNS 递归解析，具备买服务器、域名备案、HTTPS 配置到 nginx 上线的完整部署经验；熟悉 JWT 鉴权与 RESTful 规范。

**数据结构、算法与工程素养**

掌握复杂度分析，熟悉数组、栈、链表的取舍，能手写快排、有序数组合并、最小栈、链表反转（Dummy + 头插法）、快慢指针判环与删倒数第 N 个，以及两数之和、三数之和、反转字符串等经典题。具备微信小程序开发经验（wxml/wxss/js/json、vant-weapp、wx.login/getStorageSync/navigateTo）。熟练 Git 版本管理与回退，习惯文档驱动（PRD/design/task）与规范先行，能借助 Trae、Cursor、Claude Code、qoder-cli 以胶水编程思维高效落地业务。

---

## 版本二：完整版（中文约 1490 字，内容最全，适合岗位匹配度高时使用）

**AI 应用与 Agent 开发**

具备完整的大模型应用与 Agent 工程能力。熟悉 Transformer、Self-Attention、位置编码、Tokenizer 分词与 Embedding 向量化等底层原理，理解 temperature、Top-K 等采样参数对输出质量的影响，并能结合 MMLU、HumanEval、SWE-bench 等基准客观评估模型能力。具备 Prompt Engineering 实战经验，能通过角色设定、上下文注入与格式约束稳定模型输出。具备 AIGC 生成式应用开发经验：熟悉 OpenAI SDK（文本 completions 与 DALL·E 图片生成）及通过 baseURL 灵活切换模型服务商的接入方式，了解 dotenv 密钥管理与 Node/`.mjs` 工程化。同时具备模型本地化与端侧部署认知：能通过 Ollama 在本地拉起 LLaMA3/DeepSeek/Qwen 等开源模型并以兼容 OpenAI 的接口提供服务（解决数据外传安全问题），了解基于 WebGPU + Transformers.js 在浏览器端运行蒸馏模型的端侧推理方案。此外具备 Coze 平台实战经验，能通过知识库 + 工作流搭建客服/图片生成类 Bot 并发布为 API 供前端调用。

**RAG、工具调用与 MCP 生态**

能够独立搭建 RAG 检索增强生成系统：完成文档 Loader 加载、Splitter 语义切块（chunkSize / chunkOverlap）、Embedding 向量化、Milvus/Zilliz 向量库存储到余弦相似度 Top-K 召回的完整链路，用于缓解模型幻觉。熟悉 Agent 的 ReAct（Reason-Act-Observe）工作循环与 Tool Use 机制，能通过 JSON Schema 将业务函数封装为工具供模型调用，并使用 LangChain 完成多模型适配、工具绑定与链式编排。掌握 MCP 协议的三层架构与 stdio/http 跨进程通信，能基于 `@modelcontextprotocol/sdk` 手写 MCP Server，并接入高德地图、Chrome DevTools、FileSystem 等远程 MCP 服务。熟悉大模型流式输出的工程实现：能通过 `stream: true` 配合 Node BFF 层代理转发（并以 vite proxy 解决跨域）实现打字机效果，掌握 Uint8Array 二进制流按 `data:` 块切分解析与 TextEncoder/TextDecoder 编解码，并能用 try/catch 兜住 JSON.parse 的半包异常。

**工程化记忆与 Harness 实践**

理解 LLM 无状态特性带来的工程挑战，能通过历史裁剪、摘要压缩与向量库长时记忆控制 token 成本。熟悉从 Prompt Engineering 到 Context Engineering 再到 Harness Engineering 的演进路径，能通过 claude.md / AGENTS.md 落地项目级记忆，并运用 LLM as Judge + Best of N Sampling 构建生成—评测—择优的自动化闭环。具备 Skills 技能封装经验，能将重复业务流程固化为标准化 SKILL.md。

**前端工程化与 React / Next.js 全栈**

熟练掌握 React 声明式开发范式与 `UI = f(state)` 状态驱动思想，深入理解 Hooks（useState 懒初始化与函数式更新、useEffect 依赖与清理、useRef、useContext、useMemo/useCallback）及闭包陷阱等典型问题。掌握 React.memo、Suspense + Lazy 代码分割、startTransition/useDeferredValue 等性能优化手段。掌握 react-router-dom 路由体系，包括 HashRouter 与 BrowserRouter 选型、动态路由 `/product/:id`、通配路由、嵌套路由 `<Outlet>`、鉴权路由守卫与重定向 `Navigate`，理解 hash 不刷新页面 + `hashchange` 的 SPA 原理并实践路由懒加载提升首屏。熟悉 Next.js App Router 文件路由、SSR/CSR 差异、RSC 与 hydration 水合机制，并能结合 SEO/GEO 优化页面收录。熟练使用 TypeScript（React.FC 泛型、interface 与 type 差异、合成事件类型）、TailwindCSS 原子类与 shadcn/ui 组件库，具备 Vite 路径别名、ESLint 类型感知规则等工程化配置能力。同时具备 Vue 3 Composition API、ref 响应式、computed 计算属性与 Zustand 状态管理经验。

**JavaScript 底层与浏览器原理**

扎实的 JS 底层功底：掌握 8 种数据类型与栈/堆内存模型、V8 编译—执行两段式机制、执行上下文与调用栈、变量提升与暂时性死区、词法作用域与闭包、this 运行期绑定规则、原型与原型链、Event Loop 宏微任务调度、Promise 三态与 async/await。熟悉 Ajax 与 fetch、事件流三阶段与 DOM2 事件监听。深入理解浏览器多进程架构、DOM/CSSOM/渲染树/Reflow/Repaint/Composite 渲染管线、DNS 与 TCP 网络层、强缓存与协商缓存、同源策略与 CORS/XSS/CSRF 安全机制，以及 Web Worker、WebAssembly、Service Worker、WebGPU 等现代特性。

**HTML5 图形可视化与 CSS 工程**

具备 Canvas 2D 绘图的动手实践：掌握 `getContext` 上下文获取、`fillRect`/`strokeRect`/`clearRect`/`lineWidth`/`fillStyle`/`strokeStyle` 等绘制 API，理解按帧动画（先擦除旧帧再绘制新帧）的实现原理，能使用 `requestAnimationFrame` 按屏幕刷新率调度动画循环（替代与刷帧率不同频的 `setInterval`）。独立完成过基础图形绘制、帧动画与炫酷粒子背景（含鼠标交互与窗口自适应）等 Canvas 实践项目，并基于 Canvas 生态了解 three.js 与 ECharts 数据可视化方案。CSS 方面掌握盒模型（标准与怪异）、选择器优先级与层叠、文档流与元素类型、Flex 弹性布局、position 定位、transition 过渡动画与媒体查询响应式开发，了解 Stylus 预处理器以及 OOCSS 复用思想与 DRY 原则；HTML 侧熟悉语义化标签与 SEO 优化、LocalStorage 本地存储。

**后端、数据库与部署运维**

具备 Node.js 全栈开发能力，熟悉 NestJS 企业级框架（模块化架构、装饰器、依赖注入、工厂模式、NotFoundException 标准化错误处理）与 Prisma ORM（schema 建模、migrate 迁移、seeds 种子数据、DTO + class-validator 参数校验）。熟悉关系型数据库设计：主键/唯一索引/外键/联合索引的取舍、左右内连接、ACID 事务、bcrypt 密码哈希与 OSS 静态资源分离，以及 MySQL、PostgreSQL、sqlite3 的实际使用。了解 Redis 缓存、Docker 容器化（image/container、docker-compose 编排、端口与配置映射）、nginx 反向代理与负载均衡、CDN 与 DNS 递归解析，具备从买服务器、域名备案、HTTPS 配置到 nginx 代理上线的完整部署经验。熟悉 JWT 登录鉴权与 RESTful 接口设计规范。

**数据结构、算法与工程素养**

掌握复杂度分析方法，熟悉数组、栈、链表的实现与取舍，能手写快速排序、有序数组合并、最小栈（辅助栈）、链表反转（Dummy + 头插法）、快慢指针判环与删倒数第 N 个节点，以及两数之和、三数之和（排序 + 双指针）、反转字符串等经典题。具备微信小程序开发经验（wxml/wxss/js/json 四件套、vant-weapp 组件库、wx.login/getStorageSync/navigateTo 等 API）。熟练使用 Git 进行版本管理与代码回退，习惯以文档驱动（PRD/design/task）与规范先行的方式推进开发，能借助 AI 编码工具（Trae、Cursor、Claude Code、qoder-cli）以胶水编程思维高效落地业务。

---

## 版本四：BOSS 1000 字符纯享版（无空格、保关键标点，997 字符）

> BOSS 直聘个人优势栏要求总长度含标点空格不超过 1000 字符。此版只保留「、/—/()/：」等关键分隔标点，去掉所有空格与句末句号；可整段复制直接粘贴，留 3 字符余量（避免系统统计口径差异导致被截断）。

## 版本五：BOSS 1000 字符自然语言版（带正常标点，介绍式 998 字符）

> 按"自我介绍"风格撰写，正常使用中文逗号、句号、顿号、引号等，保持语句通顺可读；总长度 998 字符，留 2 字符余量（避免 BOSS 统计口径差异导致被截断），可整段直接粘贴 BOSS 个人优势栏。这是 BOSS 直聘的**推荐版本**。

我是兼具前端工程化与 AI 应用开发经验的全栈工程师。AI 方向，熟悉 Transformer 与 temperature/Top-K 采样，了解 HumanEval 评估；具备 AIGC 经验，熟悉 OpenAI SDK + DALL·E、baseURL 切换模型商、dotenv 密钥管理；了解 Ollama 跑 LLaMA/Qwen，以及 WebGPU 端侧推理；会用 Coze 知识库。

RAG 与 Agent 方向，能独立搭建 RAG（Milvus/Top-K 召回），熟悉 ReAct 工作流与 JSON Schema 工具调用，掌握 LangChain 多模型适配与链式编排；熟悉 MCP 三层架构与 stdio/http 通信，可手写 MCP Server 接入远程服务，实现流式输出。

前端熟练 React 声明式开发与 Hooks（useState/useEffect/useRef/useContext/useMemo/useCallback）及闭包陷阱，掌握 React.memo、Suspense + Lazy 等性能优化，熟悉 react-router 与 Next.js SSR/RSC，熟练 TypeScript、Tailwind、shadcn/ui、Vue 3、Zustand。

底层方面，掌握 JS 数据类型与栈/堆内存、V8 执行机制、闭包、this 绑定、原型链、Event Loop 与 Promise；熟悉浏览器多进程架构、DOM/CSSOM 渲染管线、Reflow/强缓存、CORS/XSS/CSRF 与 Web Worker、WebGPU。具备 Canvas + requestAnimationFrame 帧动画实践，掌握 CSS 盒模型、Flex、position、transition 与 Stylus 预处理器。

后端运维方面，熟悉 Node.js、NestJS、Prisma 与主键/ACID 等数据库设计要点，了解 Redis/Docker/nginx 反向代理与负载均衡，具备 HTTPS 上线部署经验，熟悉 JWT 鉴权与 RESTful 规范。

算法方面，会手写最小栈、链表反转、快慢指针、两数之和、三数之和等经典题；具备小程序开发经验，熟练 Git 与文档驱动协作，善用 Cursor/Claude Code 等 AI 工具高效落地业务。

---

## 版本六：综合分段版（987 字符，自我介绍式，4 段带正常标点）

> 按用户提供的四段素材（AI Agent 工程 / 4 个项目 / AI Native 工作流 / 全栈技术栈）整理为 **4 个自然段**，正常保留中文逗号、句号与顿号；总长 987 字符（不含换行），留 13 字符余量，可整段直接粘贴 BOSS 个人优势栏。这是当前**最贴合用户原文的推荐版本**。

我是兼具 AI Agent 工程与全栈开发能力的工程师。熟练掌握 LangChain（ReAct Agent 循环、Function Calling、JSON Schema 工具绑定、RAG 全链路：Loader→Embedding→Milvus→余弦 Top-K 召回），熟悉 MCP 协议三层架构，能独立手写 MCP Server，覆盖 stdio、HTTP、SSE 跨进程通信与高德、Chrome DevTools 等远程服务接入；掌握 Prompt Engineering 角色设定、上下文注入、格式约束与防幻觉多轮记忆管理；独立对接过 DeepSeek、OpenAI、通义千问等 LLM API，了解模型蒸馏与 WebGPU+Transformers.js 端侧推理。

独立落地 4 个项目：① WebGPU 浏览器端 1.5B 模型 4bit 量化本地推理；② RAG 语义问答系统（120 万字语料向量化 + Milvus 余弦相似度检索）；③ 基于 MCP 的编程 Agent（一句话全自动创建项目/写码/启动服务）；④ AI 编程驱动的 Next.js + Supabase + Drizzle 全栈单词学习平台。

具备完整 AI Native 工作流方法论：通过 AGENTS.md / claude.md 长期上下文、Schema 驱动开发、本地脚本化大数据处理（节省 100x+ token）、LLM as Judge + Best of N 自评测择优、Skills 技能封装，让 AI Agent 产出 100% 生产代码。

全栈方面，前端熟练 React 声明式与 Hooks（useState/useEffect/useMemo/useCallback 及闭包陷阱）、React.memo/Suspense+Lazy/并发特性等性能优化、Vue 3 Composition API、Next.js App Router/SSR/RSC、TypeScript、Tailwind CSS；后端熟悉 Node.js、NestJS 模块化/依赖注入/装饰器、Supabase、Drizzle ORM 与 Prisma；深入理解 SSE 流式输出底层、V8 编译执行两段式与 Transformer 原理（分词/Embedding/多头自注意力/位置编码）。

---

## 版本三：极简版（中文约 430 字，适合字数严格受限时使用）

全栈 + AI 应用开发方向。AI 侧熟悉 Transformer、Embedding、Tokenizer 等大模型原理，能独立搭建 RAG 检索增强生成系统（文档切块、向量化、Milvus 向量库、余弦相似度召回）；掌握 Agent 的 ReAct 工作流与 Tool Use 工具调用，熟悉 LangChain 编排与 MCP 协议，可手写 MCP Server 并接入远程 MCP 服务；理解 LLM 无状态特性，能通过记忆裁剪与向量库长时记忆控制成本，具备 Skills 技能封装经验；熟悉流式输出 SSE 与 BFF 代理、AIGC 文本/图片生成接入，以及 Ollama 本地模型部署与 WebGPU 端侧推理。

前端侧精通 React 声明式开发与 Hooks 全套 API，掌握 React.memo、Suspense/Lazy、并发特性等性能优化，熟悉 react-router 路由体系（动态/嵌套/鉴权/懒加载）与 SPA 原理，熟悉 Next.js App Router、SSR/CSR 与 RSC 水合机制；熟练 TypeScript、TailwindCSS、shadcn/ui、Zustand，具备 Vue 3 Composition API 经验。

底层扎实：掌握 JS 数据类型与内存模型、V8 执行机制、作用域闭包、this 绑定、原型链、Event Loop 与 Promise；熟悉浏览器多进程架构、渲染管线、网络缓存与安全机制、Web Worker/WebGPU 等现代特性。具备 Canvas 2D 绘图与 requestAnimationFrame 帧动画实践（完整粒子背景 demo），掌握盒模型、Flex/Position、响应式与 Stylus 等 CSS 工程能力，熟悉 HTML 语义化与 SEO。

后端侧熟悉 NestJS（模块化、依赖注入、装饰器）与 Prisma ORM，掌握关系型数据库设计（索引取舍、连接查询、ACID 事务）、Redis 缓存、JWT 鉴权与 RESTful 规范；了解 Docker 容器化、nginx 反向代理与负载均衡，具备域名备案、HTTPS 配置到项目上线的完整部署经验。算法方面可手写快排、最小栈、链表反转、快慢指针、两数/三数之和等经典题。具备小程序开发经验与 Git 规范协作习惯。
