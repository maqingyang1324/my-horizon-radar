---
layout: default
title: "Horizon Summary: 2026-12-24 (ZH)"
date: 2026-12-24
lang: zh
---

{% raw %}
> 从 41 条内容中筛选出 11 条重要资讯。

---

**科技新闻**
1. [Shellvetica：在 TrueType 字体中运行响应式 Shell](#item-tech-news-1) ⭐️ 8.0/10
2. [逆向解析 1980 年代圣诞曲微型芯片](#item-tech-news-2) ⭐️ 8.0/10
3. [Paged Out\! 第 10 期发布：系统编程与 Windows 内部机制](#item-tech-news-3) ⭐️ 7.0/10
4. [普通 Rust SIMD 对比优化 CUDA 的基准争议](#item-tech-news-4) ⭐️ 7.0/10
5. [Datasette Edit：浏览器本地编辑 SQLite 数据库](#item-tech-news-5) ⭐️ 7.0/10
6. [Claude Code 创建者称 Anthropic 合并代码近 100% 由 Claude 编写](#item-tech-news-6) ⭐️ 7.0/10
7. [智谱开源 GLM-5.4，称对标 2–3 万亿参数模型](#item-tech-news-7) ⭐️ 7.0/10
8. [苹果修复可致流量截获的 iOS/macOS 证书漏洞](#item-tech-news-8) ⭐️ 7.0/10

**财经新闻**
1. [北京税务部门公开催报潘张欣等 5 人离岸信托个税](#item-finance-news-1) ⭐️ 7.0/10
2. [国家发改委就虚拟货币“挖矿”活动释义公开征求意见](#item-finance-news-2) ⭐️ 7.0/10
3. [美国宣布中美贸易休战协议延长六个月至 2027 年 7 月](#item-finance-news-3) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Shellvetica：在 TrueType 字体中运行响应式 Shell](https://eieio.games/shellvetica/) ⭐️ 8.0/10

Shellvetica 是一个把类 shell 交互环境嵌入 TrueType 字体的创意编程项目，演示中可使用 echo、ls、cat、cd 和输出重定向等命令。根据项目介绍与讨论，其实现未使用 HarfBuzz 或 WebAssembly，且修改前面的命令后后续输出会立即更新。浏览器交互演示目前不支持普通换行，命令需用分号写成一行，并按演示文件系统的路径操作文件，否则 cat 会报文件不存在。

hackernews · samwho · 12月23日 17:13 · [社区讨论](https://news.ycombinator.com/item?id=51025885)

**「TrueType 字体中的脚本机制」** TrueType 字体长期包含指令机制，最初用于 hinting，即在字体被栅格化到像素网格时调整矢量字形以保证小字号下的可读性。Shellvetica 正是利用 TrueType 的 shaping 机制，把字体文件本身当作可交互的类 Unix 环境来运行命令；在其演示中，直接按回车不会生效，需要用空格加反斜杠来表示换行。

**「社区讨论」** 评论者 xg15 将其描述为“伪装成 shell 的函数式响应式数据模型”：修改前面的 echo 参数或重定向路径后，后续输出会立即更新。ilaksh 认为未使用 HarfBuzz 和 WebAssembly 仍能实现这一点很出色，并提到在字体中执行 WebAssembly 的 llama.ttf；pimlottc 则报告了普通换行在交互演示中失效、单行命令可正常工作的实际体验。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://eieio.games/shellvetica/">The Shellvetica Font Operating System</a></li>
<li><a href="https://news.ycombinator.com/item?id=51025885">Shellvetica | Hacker News</a></li>

</ul>
</details>

**标签**: `#TrueType fonts`, `#shell`, `#interactive demo`, `#creative coding`, `#font technology`

---

<a id="item-tech-news-2"></a>
### [逆向解析 1980 年代圣诞曲微型芯片](http://www.righto.com/2021/12/reverse-engineering-tiny-1980s-chip.html) ⭐️ 8.0/10

一篇最初发表于 2021 年的技术文章在 Hacker News 上被分享，主题是对一颗 1980 年代用于播放圣诞旋律的微型芯片进行逆向工程。据所附简述，这是一篇硬件深度解析文章。现有材料只有标题、简述和评论，没有正文，因此芯片型号、设计细节和作者的具体发现都无法核实。

hackernews · hasheddan · 12月23日 20:02 · [社区讨论](https://news.ycombinator.com/item?id=51028154)

**「背景」** 这篇 2021 年的逆向分析以 1980 年代的 UM66T 旋律芯片为对象；该芯片面向贺卡和玩具等应用，封装外观类似晶体管，接上电池和扬声器即可播放音乐。分析通过芯片裸片照片展开，讨论其内部设计。

**「社区讨论」** 有评论者从软件背景出发，对这类小芯片用移位寄存器节省晶体管却保留测试连接点感到惊讶，并追问在假设为手工版图设计的情况下需要多少工程师；另一名评论者称，音频贺卡芯片常被改用来控制电子茶蜡的闪烁频率，还有人提到少年时曾用这类芯片制作音乐门铃。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.righto.com/2021/12/reverse-engineering-tiny-1980s-chip.html">Reverse - engineering a tiny 1980 s chip that plays Christmas tunes</a></li>

</ul>
</details>

**标签**: `#reverse engineering`, `#hardware`, `#semiconductor`, `#embedded systems`, `#vintage computing`

---

<a id="item-tech-news-3"></a>
### [Paged Out\! 第 10 期发布：系统编程与 Windows 内部机制](https://pagedout.institute/download/PagedOut_010.pdf) ⭐️ 7.0/10

社区技术杂志《Paged Out\!》第 10 期已发布，并以 PDF 形式提供下载，Hacker News 用户 todsacerdoti 分享了这一期。该期延续短小、技术密集的文章形式，涉及系统编程、Windows 内部机制、伪随机数生成器缺陷和跨语言命令行解析等主题。它是一期定期汇编的社区刊物，而非单次发布的软件或硬件产品。

hackernews · todsacerdoti · 12月23日 20:57 · [社区讨论](https://news.ycombinator.com/item?id=51028780)

**「背景」** Paged Out\! 是一本免费、实验性的技术杂志，采用“一篇文章一页”的形式，主题覆盖编程技巧、黑客与安全、复古计算机等（tool-2-3）。这一短篇格式使第 10 期能够并列收录多篇彼此独立的系统与安全技术文章，而非围绕单一主题展开。

**「社区讨论」** 有读者称，本期几篇一页短文带来的收获超过过去一个月浏览 Hacker News；一名曾为该刊投稿的读者则以 Windows 命名空间和设备名为例，指出 \`\\\\?\\\` 长路径前缀在多数 Windows 文件 API 中可用，但并非所有相关 API 都一致支持。另有读者提到，Sega Genesis《Monopoly》的伪随机数生成器虽然无法掷出 \(2,2\) 和 \(3,3\)，但掷出对子的总体比例并未因此改变；还有人特别推荐了《Command Line Parsing as a Cross-Language Idiom》一文。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://pagedout.institute/">Paged Out!</a></li>

</ul>
</details>

**标签**: `#Paged Out`, `#systems programming`, `#Windows internals`, `#PRNG`, `#technical zines`

---

<a id="item-tech-news-4"></a>
### [普通 Rust SIMD 对比优化 CUDA 的基准争议](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/) ⭐️ 7.0/10

Vectorware 的一篇博客文章声称，普通的高层 Rust 代码利用便携式 SIMD 可在基准测试中超过经过优化的 CUDA 实现，这一说法在 Hacker News 讨论中受到审视。评论者指出，比较结果取决于 CUDA 基线是否已充分优化：其中一人称用工具继续优化 CUDASW++ 后，在该基准上提升约 30%，从而追上并超过文章所宣称的 Rust 优势。另有复现者将代码移植到 C++26 的 std::simd，报告两者校验和一致且耗时接近（C++ 约 5.0–5.2 秒，Rust 约 5.2–5.8 秒）。

hackernews · solaarphunk · 12月23日 16:29 · [社区讨论](https://news.ycombinator.com/item?id=51025260)

**「背景」** 这里的对比基线是手工调优的 CUDA Smith-Waterman 实现 CUDASW++，而 VectorWare 主张通过其 GPU 原生运行时直接执行面向 CPU 编写的普通 Rust 代码，因此核心问题变成：数据并行的 CPU 代码能否在 GPU 上胜过专用 CUDA 实现。理解这种映射的一个关键前提是，GPU 的 warp 在概念上近似于 CPU 的 SIMD 向量单元：多个线程按锁步方式处理不同数据通道，使原本面向向量化 CPU 的并行代码具备映射到 GPU 执行的空间。

**「社区讨论」** 评论认为，把 GPU warp 理解为 CPU 向量单元有助于理解编程模型；也有人提醒 CPU 上并非线程越多越快，过多线程会造成上下文切换开销。关于基准有效性，有评论者报告独立优化 CUDA 基线后原有优势消失，并指出 Rust 的 portable\_simd 仍需 nightly 特性，而 C++ 的 std::simd 已进入 C++26 标准。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/">Beating optimized CUDA by 18% with ordinary Rust - VectorWare</a></li>
<li><a href="https://news.lavx.hu/article/vectorware-beats-hand-tuned-cuda-smith-waterman-by-18-with-ordinary-rust">VectorWare beats hand-tuned CUDA Smith-Waterman by 18% with ...</a></li>

</ul>
</details>

**标签**: `#Rust`, `#CUDA`, `#SIMD`, `#GPU computing`, `#performance optimization`

---

<a id="item-tech-news-5"></a>
### [Datasette Edit：浏览器本地编辑 SQLite 数据库](https://simonwillison.net/2026/Dec/23/datasette-edit/) ⭐️ 7.0/10

Datasette 推出 Datasette Edit（edit.datasette.io），用于在浏览器中创建、修改和清理 SQLite 数据库文件。它从基于 WebAssembly 和 Pyodide 的 Datasette Lite 演化而来，核心编辑工具完全在浏览器中运行，以支持私密文件操作。用户也可选择启用 AI 辅助探索和清洗，通过 Datasette Agent 后端连接现有的 OpenRouter 账户。

rss · Simon Willison · 12月23日 23:55

**「背景」** Datasette Lite 是此前已有的浏览器版 Datasette，它通过 WebAssembly 和 Pyodide 在本地运行，使 SQLite 数据探索无需服务器端数据库。Datasette Agent 则是将大语言模型接入 Datasette 的插件，可针对数据执行工具调用式问答。Datasette Edit 从 Datasette Lite 演化而来，沿用浏览器内本地执行的方式，并把能力扩展到 SQLite 文件的创建、修改和清洗；其可选 AI 功能依赖 Datasette Agent 后端。

**「影响」** 对于希望处理本地 SQLite 文件的用户，核心编辑流程无需将文件交给他方服务；但启用 AI 功能时需使用 Datasette Agent 后端和现有 OpenRouter 账户。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://datasette.io/blog/2026/datasette-agent/">Datasette Agent , an extensible AI assistant for... - Datasette Blog</a></li>

</ul>
</details>

**标签**: `#datasette`, `#sqlite`, `#webassembly`, `#browser-based tools`, `#ai-assisted data cleaning`

---

<a id="item-tech-news-6"></a>
### [Claude Code 创建者称 Anthropic 合并代码近 100% 由 Claude 编写](https://simonwillison.net/2026/Dec/23/boris-cherny/) ⭐️ 7.0/10

Claude Code 创建者 Boris Cherny 称，Claude 在 Anthropic 合并代码中的占比从 2025 年 2 月 Claude Code 推出时的低个位数百分比，升至 15 个月后的 80% 以上，如今已接近 100%；他表示自己已一年多没有手写代码。Cherny 还说，团队最初的六个月路线图实际用了 4–6 个月完成，之后分别缩短到 2–3 个月和一个月，现已放弃长期路线图，转而改进迭代和决定下一步开发内容的流程。这些说法由 Simon Willison 摘引自 Cherny 的文章，属于第一人称描述，未提供统计口径、代码类型或独立验证。

rss · Simon Willison · 12月23日 10:29

**「背景」** Claude Code 于 2025 年 2 月推出时，Cherny 称 Claude 编写的代码只占 Anthropic 合并代码的低个位数百分比。据《财富》2026 年 1 月 29 日报道，他当时已表示自己的代码 100% 由 Claude Code 和 Opus 4.5 编写，并称公司“几乎 100%”的代码由 AI 生成，这为当前关于接近 100% 占比的说法提供了直接的先前节点。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://fortune.com/2026/01/29/100-percent-of-code-at-anthropic-and-openai-is-now-ai-written-boris-cherny-roon/">Top engineers at Anthropic, OpenAI say AI now writes 100% of ...</a></li>

</ul>
</details>

**标签**: `#AI code generation`, `#Claude Code`, `#Anthropic`, `#software engineering`, `#AI-assisted development`

---

<a id="item-tech-news-7"></a>
### [智谱开源 GLM-5.4，称对标 2–3 万亿参数模型](http://z.ai/) ⭐️ 7.0/10

截至 12 月 23 日，智谱（Z.ai）已在 Hugging Face 上线 GLM-5.4，称其为首个基于 Loop Transformer 架构的旗舰模型，并宣称智能水平可对标 2 万亿至 3 万亿参数模型。本地部署支持 SGLang、vLLM、TokenSpeed 和 Transformers，也可直接调用 Z.ai 平台 API；Hugging Face Jobs 支持微调、批量推理、基准测试及生成 4-bit 量化版本。上述对标属于官方说法，所给材料未包含基准测试结果、许可证条款或独立验证。

telegram · zaihuapd · 12月23日 14:53

**「背景」** Loop Transformer 的核心思路是让同一批网络层重复执行多轮计算，在不按比例增加参数的情况下加深有效计算深度；第三方模型目录显示，GLM-5.4 是在 GLM-5 基础模型的 28 层上循环两次构建的，自身参数量约 750B 至 754B，因此官方所称「对标 2 万亿至 3 万亿参数模型」指的是能力层面的比较，而非模型实际规模。智谱的 GLM-5 是其此前的基础模型，GLM-5.4 则是其首个采用该架构的旗舰型号。

**「影响」** 对开发者而言，可先通过 Z.ai API 试用 GLM-5.4，或经上述推理引擎本地部署，并借助 Hugging Face Jobs 完成微调与量化；但在投入生产前，应核实许可证条款，并等待独立基准测试验证其与 2–3 万亿参数模型的对比。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://live.aitracker.bot/glm-5.4">Open weights: glm - 5 . 4 by Z . ai . Spotted in Hugging Face on Dec 23...</a></li>
<li><a href="https://wokey.ai/models/glm-5.4">GLM - 5 . 4 : Release Date, Loop Transformer , API Pricing... | Wokey</a></li>

</ul>
</details>

**标签**: `#large language models`, `#open source`, `#Zhipu GLM`, `#model release`, `#inference deployment`

---

<a id="item-tech-news-8"></a>
### [苹果修复可致流量截获的 iOS/macOS 证书漏洞](https://support.apple.com/en-mide/150287) ⭐️ 7.0/10

苹果于 12 月 21 日发布系统更新，修复证书验证漏洞 CVE-2026-114015，受影响的是 27.3.1 之前版本的 iOS 和 macOS。苹果表示，处于特权网络位置的攻击者可能借此截获网络流量，新版本通过改进证书验证机制修复了该问题。次日，有 GitHub 用户向开源代理工具 mitmproxy 提交 \#8731 号拉取请求，拟加入对该漏洞的支持；相关内容称，攻击者可借此对上述旧版本实施中间人攻击。

telegram · zaihuapd · 12月23日 15:58

**「背景」** HTTPS/TLS 连接依赖客户端逐级验证服务器证书链与信任根；一旦这一环节被绕过，处于特权网络位置的攻击者就能冒充目标服务器，实施中间人攻击并截获流量。第三方分析将 CVE-2026-114015 描述为 Apple 的 BoringSSL 桥接层与 Security 框架之间证书验证逻辑上的缺陷（tool-2-1），并指出修复版本覆盖 iOS、iPadOS、macOS、Safari 等多条操作系统产品线（tool-2-2、tool-2-3）。

**「影响与建议」** 仍使用 27.3.1 之前版本 iOS 或 macOS 的用户，应按苹果建议升级至最新安全版本，以恢复对网络证书验证问题的修复。mitmproxy 的 \#8731 目前是拟议中的拉取请求，不能视为已经发布的成熟攻击工具。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/acheong08/CVE-2026-114015">acheong08/ CVE - 2026 - 114015 : IOS MITM exploit. Bypass certificate ...</a></li>
<li><a href="https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html">Apple Patches iPhone Zero-Day Vulnerability Suspected of...</a></li>
<li><a href="https://feedly.com/cve/CVE-2026-114015">CVE - 2026 - 114015 - Exploits &amp; Severity - Feedly</a></li>

</ul>
</details>

**标签**: `#Apple`, `#iOS/macOS`, `#Vulnerability`, `#Network Security`, `#mitmproxy`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [北京税务部门公开催报潘张欣等 5 人离岸信托个税](https://mp.weixin.qq.com/s/vM6gPa6PLoHOs5XoX7Gl0w) ⭐️ 7.0/10

北京市税务部门 12 月 23 日发布《税务事项通知书》，公开提醒潘张欣等 5 人办理离岸信托个人所得税申报。据新华社报道，潘张欣将 SOHO 中国股权装入离岸信托并取得收益；税务专家称，经通知仍拒不申报的，税务机关将立案调查并处罚。

telegram · zaihuapd · 12月23日 08:50

**「背景」** 中国自 1980 年施行的《个人所得税法》起就规定对税收居民的境外所得征税，而经合组织 2014 年制定的共同申报准则（CRS）让境外银行、券商、保险和信托账户信息交换回中国税务机关，离岸信托内的收益由此更易被识别。据媒体依据通知书内容梳理，此次公告援引 SOHO 中国招股书、历年年报和派息公告，认定信托及其控制的境外实体在 2026 年 1 月 1 日前取得的股息红利应按“利息、股息、红利所得”申报，申报期限为公告期满后 3 日内。

**「影响」** 对以离岸信托持有资产的高净值个人而言，此次公开催报及拒不申报即可能被立案处罚的警告，意味着相关收益的申报合规压力上升。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.sohu.com/a/1118833724_479806">税务部门开始 &quot;点名&quot;：潘张欣等 5 人被公告催缴离岸信托个税_中国_通...</a></li>
<li><a href="https://m.jiemian.com/article/4853903_qq.html">财富面纱层层揭穿， 高 净 值 人 士 全球资产隐形日益困难 | 界面新闻</a></li>

</ul>
</details>

**标签**: `#tax enforcement`, `#offshore trusts`, `#China tax policy`, `#personal income tax`, `#SOHO China`

---

<a id="item-finance-news-2"></a>
### [国家发改委就虚拟货币“挖矿”活动释义公开征求意见](https://finance.sina.com.cn/jjxw/2026-12-23/doc-inkfcaxh4239217.shtml) ⭐️ 7.0/10

国家发展改革委会同有关部门起草通知，就虚拟货币“挖矿”活动的释义公开征求意见，时间为 2026 年 12 月 22 日至 2027 年 1 月 21 日。征求意见稿拟把“矿机”的进口、生产、销售、使用、维修，“矿池”的搭建、运营以及“挖矿”程序运行等纳入范围，释义对应《产业结构调整指导目录（2024 年本）》相关条款，以防范和处置虚拟货币风险。

telegram · zaihuapd · 12月23日 11:20

**「背景」** 这次释义针对的是《产业结构调整指导目录（2024 年本）》中已列出的“虚拟货币‘挖矿’活动”条目；发改委表示，此举是为了防范和处置虚拟货币相关风险。

**「影响」** 若该释义在定稿后实施，矿机制造、销售、维修企业和矿池运营方将被明确纳入产业目录的相关条款管辖。当前仍为征求意见稿，最终范围和力度尚未确定。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.sohu.com/a/1118783299_465270">明确“虚拟货币‘挖矿’活动”释义并公开征求意见，国家发改委最新发文！</a></li>
<li><a href="https://yyglxxbsgw.ndrc.gov.cn/htmls/article/article.html?articleId=2c97d16c-9ff00a63-01a2-a153fe06-003e">国家发展改革委关于向社会公开征求《关于明确“虚拟货币‘挖矿’活动”释...</a></li>

</ul>
</details>

**标签**: `#虚拟货币监管`, `#挖矿与矿池`, `#产业政策`, `#国家发改委`, `#征求意见稿`

---

<a id="item-finance-news-3"></a>
### [美国宣布中美贸易休战协议延长六个月至 2027 年 7 月](https://www.zaobao.com.sg/news/world/story20261224-10199781) ⭐️ 7.0/10

美国财政部长贝森特 12 月 23 日表示，美中已同意将 2025 年 10 月达成的釜山贸易休战协议再延长六个月，至 2027 年 7 月 10 日，继续维持较低关税并放宽稀土等出口限制。中方暂未证实这一安排。

telegram · zaihuapd · 12月24日 01:32

**「背景」** 釜山协议于 2025 年 10 月特朗普与习近平在韩国会晤后达成，双方同意维持较低关税并放宽稀土等出口限制；该协议今年 9 月已延期至 2027 年 1 月，此次是在此基础上的再次延长。

**「影响」** 依赖中美贸易的企业（包括从中国采购稀土等关键材料的美国制造商）按美方说法可再获得六个月较低的关税与放宽的出口限制；但特朗普正在权衡的国会芯片出口限制法案一旦生效，北京已威胁反制，这一安排仍可能被打断。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.theguardian.com/us-news/2026/dec/23/us-china-extend-trade-truce">US and China agree to extend trade truce for another... | The Guardian</a></li>
<li><a href="https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html">Trump ’s U.S.- China trade truce extended by six months, Bessent says</a></li>

</ul>
</details>

**标签**: `#US-China trade`, `#tariffs`, `#trade policy`, `#rare earths`, `#macroeconomy`

---
{% endraw %}
