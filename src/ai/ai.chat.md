学习 LangChain 建议采用“先跑通、再拆解、后项目化”的路线。LangChain 版本迭代快，**以官方文档和实际可运行代码为准**，不要一开始啃源码或旧教程。

## 1. 先补前置基础
- **Python**：函数、类、装饰器、类型注解、异步 `async/await`、虚拟环境。
- **常用库**：`pydantic`、`dotenv`、`fastapi`、`requests`。
- **LLM 基础**：Token、上下文窗口、Temperature、Embedding、Function Calling、RAG、Agent、向量数据库。
- **API 使用**：至少熟悉 OpenAI/DeepSeek/Ollama 等任一模型 API 的调用方式。

## 2. LangChain 入门：先跑通最小闭环
安装：
```bash
pip install -U langchain langchain-openai langchain-community python-dotenv
```

学习并手写这几个 Demo：
1. 直接调用 ChatModel 问答。
2. 使用 `ChatPromptTemplate` 构造提示词。
3. 使用 `StrOutputParser` 解析输出。
4. 用 LCEL 管道组合：
```python
chain = prompt | model | parser
result = chain.invoke({"question": "什么是 LangChain？"})
```
5. 实现流式输出、批量调用。
6. 用 Pydantic 做结构化输出。

这一阶段重点理解：
- Messages：System/Human/AI
- Prompt Template
- ChatModel
- OutputParser
- Runnable 与 LCEL
- `invoke / stream / batch`

## 3. 学习 RAG
这是最实用、最容易出成果的方向。按顺序做：
1. 文档加载：`DocumentLoader`
2. 文本切分：`RecursiveCharacterTextSplitter`
3. Embedding 模型
4. 向量库：Chroma、FAISS 或 pgvector
5. Retriever 检索
6. 把检索结果拼进 Prompt
7. 加入引用来源、重排序、多轮问答
8. 做简单评估：检索命中率、回答准确性、幻觉情况

项目建议：**个人知识库问答机器人**  
上传 PDF/Markdown，支持问答、来源引用、多轮对话。

## 4. 学习工具调用与 Agent
重点：
- 定义 Tool
- `bind_tools`
- 工具调用循环
- Memory / Checkpoint
- Human-in-the-loop
- 多步骤任务编排

建议先不用复杂 Agent，而是用 **LangGraph** 构建可控工作流：
- `StateGraph`
- 节点和边
- 条件分支
- 持久化状态
- 人工审批中断

LangGraph 更适合生产级复杂 Agent。传统 `AgentExecutor` 可以了解，但新项目建议优先看 LangGraph。

## 5. 学习生产化能力
- **LangSmith**：追踪调用链、调试 Prompt、评估效果。
- 测试：对 Prompt、链、Agent 做回归测试。
- 缓存、重试、限流、超时。
- 日志与可观测性。
- 安全：Prompt 注入、权限控制、敏感信息过滤。
- 部署：FastAPI 服务、Docker、异步队列。

## 6. 推荐学习资源
优先顺序：
1. LangChain 官方文档 Python 部分
2. LangChain Academy
3. LangGraph 官方文档
4. LangSmith 文档
5. LangChain GitHub 示例和 Cookbook
6. DeepLearning.AI 的 LangChain / LangGraph 短课程
7. 中文社区教程只作辅助，注意版本是否过旧

## 7. 推荐 4 周计划
**第 1 周：基础调用**
- Python 环境、API Key、ChatModel、Prompt、Parser、LCEL
- 输出：命令行问答、翻译器、摘要器

**第 2 周：RAG**
- 文档加载、切分、Embedding、向量库、Retriever
- 输出：本地 PDF 知识库问答

**第 3 周：工具与 LangGraph**
- Tool 定义、函数调用、状态图、条件分支
- 输出：会查资料/调用工具的助手

**第 4 周：生产化项目**
- LangSmith 追踪、评估、FastAPI 部署
- 输出：一个可演示的完整项目

## 8. 学习避坑
- 不要一上来学所有 Chain 类，很多旧 API 已不推荐。
- 优先掌握：**LCEL、Runnable、RAG、Tool Calling、LangGraph、LangSmith**。
- 不要只看视频，必须自己跑代码。
- 不要追求“全学会”，按场景学。
- 教程中的包名和 API 可能过时，遇到报错先查官方文档。
- 先做小项目，再读源码。

一句话总结：**先用 LangChain 跑通“模型调用 + Prompt + Parser + LCEL”，再做 RAG，然后学 Tool Calling 和 LangGraph，最后用 LangSmith 做评估与部署。项目驱动是最快的学习方式。**
