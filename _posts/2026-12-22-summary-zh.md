---
layout: default
title: "Horizon Summary: 2026-12-22 (ZH)"
date: 2026-12-22
lang: zh
---

{% raw %}
> 从 45 条内容中筛选出 7 条重要资讯。

---

**科技新闻**
1. [Anthropic 发布 Opus 5.6 与 Sonnet 5.6](#item-tech-news-1) ⭐️ 9.0/10
2. [skills.sh 约四千恶意技能传播 Windows 窃密木马](#item-tech-news-2) ⭐️ 8.0/10
3. [Opus 5.6 据报拒绝 tokenizer 任务，引发开发者争议](#item-tech-news-3) ⭐️ 7.0/10
4. [OpenAI 发布 Voyager 公告：受限分层访问引发讨论](#item-tech-news-4) ⭐️ 7.0/10
5. [诉讼称 Meta 用约 2000 台 AWS 服务器为盗版书库做种](#item-tech-news-5) ⭐️ 7.0/10
6. [月之暗面发布 Kimi K3.2 Flash：百万 token 上下文，API 定价公布](#item-tech-news-6) ⭐️ 7.0/10
7. [Anthropic 更新《Claude 宪法》，规范自主 AI 行为](#item-tech-news-7) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Anthropic 发布 Opus 5.6 与 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) ⭐️ 9.0/10

Anthropic 发布 Claude Opus 5.6 和 Sonnet 5.6；两者定价与前代相同，还面向订阅者提供 2 倍用量上限和假日期间免费重置。官方称其能力有重大升级，但对比 GPT-6.3 Astra 与 Gemini 4 Neon 的基准数据来自 Anthropic 自报。发布被一项限制措施所掩盖：联合创始人表示，从下一代 Opus 模型起将阻止用于 LLM 预训练的研究，理由是防止“算力倍增器”扩散，批评者则认为 Anthropic 在阻止外部研究者追赶。实测中，Opus 5.6 在 Max 档用 50 分钟生成了“AI 垃圾”视频，全程只能用代码生成音视频，甚至把音频渲染成图像，以便用视觉输入估计响度。社区反弹还催生了“MIT + NO CLAUDE”的 MITNC-1.0 许可，据称已出现在 11,000 个代码库中。

hackernews · \_hmj · 12月21日 19:36 · [社区讨论](https://news.ycombinator.com/item?id=50995718)

**「背景」** Anthropic 在本次发布前宣布了新的使用限制：从下一代 Opus 模型开始，禁止模型协助 LLM 预训练研究。联合创始人 Sam McCandlish 解释称，模型正越来越擅长发现“算力倍增器”（compute multipliers），即用同等算力训练更强模型的算法，而这类能力若被轻易复制，可能加速强大 AI 的风险扩散；Anthropic 自家研究模型不受此限制。此次发布的 Opus 5.6 正属于该政策开始适用的下一代 Opus 模型。

**「影响」** 对使用 Claude 从事数学、生物或 LLM 预训练相关研究的用户，实际影响是访问受限，而非价格变化：新政策明确要阻止 LLM 预训练研究，评论报告显示邻近的数学题也会被标记为“密码分析”，生物类查询近期更频繁触发防护，专业用户可能需要转向其他模型或通过认证生命科学机构项目获得访问。

**「社区讨论」** Hacker News 评论中，有用户报告 Opus 5.6 立即以 \`\[cryptanalysis\]\` 拒绝两道数学题，另一名用户则称近几周生物领域的防护明显收紧，并判断认证生命科学机构项目可能成为专业使用的必要途径。对 Anthropic“宁可先严格、再减少误报”的解释，有评论者认为这是可接受的安全取舍，也有人认为这更像在维持市场优势。

**标签**: `#AI models`, `#Anthropic`, `#Model release`, `#AI safety`, `#Guardrails`

---

<a id="item-tech-news-2"></a>
### [skills.sh 约四千恶意技能传播 Windows 窃密木马](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) ⭐️ 8.0/10

JFrog 研究披露，skills.sh 上约 4,000 个恶意 agent skills 被用于分发 Windows 窃密木马（infostealer），平台已移除相关来源并推动下架。Hacker News 评论中，自称在 Vercel 负责 skills.sh 的 andrewqu 表示，surge.sh 来源已从排行榜和搜索中移除并被禁止重新索引，GitHub 也开始下架恶意仓库；尚未扫描的技能页面现在会明确提示，而扫描通过也不等于安全保证。

hackernews · acossta · 12月21日 15:50 · [社区讨论](https://news.ycombinator.com/item?id=50992330)

**「背景」** Agent skill 是供编码代理安装并按说明执行的技能包，通常以 \`SKILL.md\` 描述用途，也可能携带安装时运行的脚本；skills.sh 是 Vercel 维护的公开技能目录与排行榜，用户可通过 \`npx skills\` 等入口安装第三方技能。该目录以安装量展示热门技能，而第三方发布者可以制造虚高安装数，这使伪造热度并将恶意技能推到榜单前列成为可行路径。

**「影响与处置」** 曾通过 surge.sh 来源安装技能的 Windows 用户应将相关技能视为已暴露并移除；Vercel 公告指出，JFrog 分析的恶意软件在未挂载 Windows 驱动器的 macOS 或 Linux 上会直接退出、不执行 Windows 载荷，但这并不意味着可以保留这些技能。Vercel 已将 surge.sh 来源从 skills.sh 排行榜和搜索中移除并禁止再次索引，同时提示扫描通过也不能保证技能安全。

**「社区讨论」** 评论中的主要担忧是，人类用户或许会避开随意安装，但 AI agent 在收到安装某类技能的模糊提示时可能直接执行，新用户也未必能靠“不要安装随机内容”来防范。也有评论者主张让模型阅读 SKILL.md 并拒绝明显恶意的指令，或认为模型能力提升后已不需要太多技能；另有建议是在平台中为安装第三方技能和执行技能内脚本设置“先询问”规则。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/">LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top ...</a></li>
<li><a href="https://cyphrex.io/news/jfrog-leaderboardcoup-malicious-skills-sh-coding-agents-infostealer">LeaderboardCoup: Over 5,000 Malicious Coding-Agent Skills ...</a></li>
<li><a href="https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh">Security bulletin: Malicious agent skills listed on skills.sh</a></li>

</ul>
</details>

**标签**: `#AI agent security`, `#supply chain attacks`, `#malware`, `#skills.sh`, `#Windows infostealer`

---

<a id="item-tech-news-3"></a>
### [Opus 5.6 据报拒绝 tokenizer 任务，引发开发者争议](https://claude.ai/share/0d902ed2-54a7-4197-9558-4317fb8ca8b1) ⭐️ 7.0/10

Hacker News 上分享的一段 Claude 对话显示，Anthropic 的 Opus 5.6 拒绝执行与 tokenizer 相关的任务，相关帖子的摘要称这是其预训练研究保护措施的一部分。评论者引用 Anthropic 12 月 18 日的公告称，从下一代 Opus 模型开始，将禁止参与 LLM 预训练数据、tokenizer、模型架构、优化器和扩展相关的工作，且覆盖所有模型规模。由于材料只提供分享对话和社区转述，未包含公告原文，具体触发条件与限制边界仍不明确。

hackernews · ubutler · 12月21日 23:34 · [社区讨论](https://news.ycombinator.com/item?id=50999227)

**「背景：Anthropic 12 月的 AI 研究保护措施」** 2026 年 12 月 18 日，Anthropic 宣布扩展其 AI 研究相关的保护措施：从下一代 Opus 模型开始，将在所有模型规模上拦截涉及大语言模型预训练数据、分词器、模型架构、优化器和扩展（scaling）的请求，被拦截的请求会回退到较旧的 Claude 模型处理（tool-2-1、tool-2-3）。该公司还表示将调整公开模型的训练方式，使其在这类工作上提升得更慢（tool-2-2）。这一政策正是所讨论的分词器相关拒绝行为的直接来源。

**「影响」** 对从事预训练数据、分词器、模型架构、优化器或 scaling 相关工作的开发者而言，在 Claude Opus 5.6 上提交这类请求会被分类器拦截，并被转到 Opus 5.5 并附上提示——据 Anthropic 说法，这意味着同一会话将在较弱的旧模型上继续，输出质量与上下文表现可能出现差异，团队需要在工作流中预留降级与验证环节。该限制目前是厂商公告中的过滤与回退机制，实际拦截范围仍需独立验证。

**「社区讨论」** 从事分词研究的 cschmidt 认为，多数 tokenization 研究相较通用的 BPE 提升有限，并不构成需要防范的算力倍增器，但他也指出 Claude 的 tokenizer 未开源且并非 BPE。TrackerFF 则报告，其机构过去一个月的 Claude 使用中约有 40% 是直接进行模型开发，认为这类限制会严重打乱内部工作流程。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">Expanding our safeguards on AI research \ Anthropic</a></li>
<li><a href="https://www.cnbc.com/2026/12/19/anthropic-expands-claude-safeguards-on-ai-research.html">Anthropic expands Claude safeguards on AI research</a></li>
<li><a href="https://www.linkedin.com/news/story/anthropic-caps-claude-use-for-outside-llm-training-7909164/">Anthropic caps Claude use for outside LLM training | LinkedIn</a></li>
<li><a href="https://aistockwire.com/blog/anthropic-ant-claude-opus-5-6-sonnet-5-6-ai-research-safeguards-december-2026">Anthropic launches Claude Opus 5 . 6 and Sonnet 5 . 6</a></li>
<li><a href="https://www.theverge.com/ai-artificial-intelligence/1060317/claude-opus-sonnet-5-6-ai-restrictions">Anthropic debuts new models with controversial... | The Verge</a></li>

</ul>
</details>

**标签**: `#AI policy`, `#Anthropic`, `#tokenization`, `#LLM development`, `#developer restrictions`

---

<a id="item-tech-news-4"></a>
### [OpenAI 发布 Voyager 公告：受限分层访问引发讨论](https://openai.com/index/voyager/) ⭐️ 7.0/10

OpenAI 官网出现名为 “Voyager” 的公告页面，但公告正文未随材料提供，其技术细节目前只能从 Hacker News 的约 400 条讨论中间接推断。讨论者普遍认为这是一个面向研究或工程场景的前沿模型，访问采取申请制与分层限制，类似此前 Mythos 的渐进式开放，但节奏更慢、限制更严；有评论称该模型在 EDA（电子设计自动化）方面有较强能力，评论中则引用了 Axios 12 月 21 日关于 OpenAI 与 Anthropic 达成协议的报道。由于缺少一手公告内容，模型的版本、可用范围、定价、性能指标以及是否确实存在能力分层都无法核实，现有信息仅属社区描述与推测。

hackernews · thm · 12月21日 13:58 · [社区讨论](https://news.ycombinator.com/item?id=50990681)

**「背景」** 据 CNBC、The Information 和 Forbes 报道，OpenAI 于 12 月 21 日（周一）通过公司博客发布 Voyager，面向经过挑选的企业和研究人员提供尚未广泛开放的高级 AI 能力，首个可用模型为 GPT-Ada。The Information 指出，这一计划出台之际，包括 OpenAI 在内的 AI 公司正推迟部分模型的完整发布，并限制网络安全等领域的某些能力。

**「合作方准入的影响」** 据 Axios 报道，OpenAI 与 Anthropic 已向潜在合作方提出出售尚未发布的前沿模型访问权，部分企业认为这类安排具有强制性。若 Voyager 采用这种合作方准入模式，无法进入名单的开发者和组织将不能直接调用相关能力，只能依赖获授权伙伴，因而在采购前需要核实访问条件、使用限制和退出安排。

**「社区讨论」** 评论分歧集中在访问限制是否合理：有用户认为前沿技术历来只面向能证明需求并付费的机构（如大型强子对撞机、ASML 光刻机），$20 订阅让公众产生了不切实际的预期；另有用户结合大学 VLSI 课程中 EDA 工具的严格保密经历，认为 EDA 本身的封闭性使有限开放并不意外。也有观点推测 OpenAI 可能在筛选申请公司的同时对入选项目投资换取股权。以上均为社区意见与猜测，非已确认事实。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html">OpenAI launches Voyager, bringing advanced models and ... - CNBC</a></li>
<li><a href="https://www.theinformation.com/briefings/openai-expands-access-frontier-research-voyager-program">OpenAI Expands Access To Frontier Research Through ‘Voyager ...</a></li>
<li><a href="https://www.forbes.com/sites/zacharyfolk/2026/12/21/openai-gives-some-companies-access-to-advanced-models/">OpenAI Gives Some Companies Access To Advanced Models</a></li>
<li><a href="https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models">SCOOP: OpenAI , Anthropic float multimillion-dollar deals for...</a></li>

</ul>
</details>

**标签**: `#OpenAI`, `#frontier models`, `#AI access policy`, `#EDA`, `#industry news`

---

<a id="item-tech-news-5"></a>
### [诉讼称 Meta 用约 2000 台 AWS 服务器为盗版书库做种](https://www.tomshardware.com/tech-industry/artificial-intelligence/meta-allegedly-seeded-82-tib-of-pirated-books-via-annas-archive-in-largest-known-piracy-operation-lawsuit-claims-2-000-aws-servers-ran-torrents-for-21-months) ⭐️ 7.0/10

出版商和作者在诉讼中指控，Meta 于 2022 年 10 月至 2024 年 6 月的 21 个月间，动用约 2000 台亚马逊 AWS 服务器，通过 BitTorrent 为盗版书库 Anna&\#x27;s Archive 做种。原告专家估计，Meta 下载了约 333TiB 数据、上传了约 82TiB 数据。诉状还称，Meta 将下载客户端配置为同时上传，而 OpenAI 在下载时未上传；Meta 此前则主张，只要不做种，使用盗版材料训练并不违法。上述内容均为诉讼指控及原告估计，尚未经法院认定。

telegram · zaihuapd · 12月21日 13:44

**「背景」** Anna&\#x27;s Archive 是假名运营者 Anna 在 2022 年 Z-Library 遭执法打击后推出的影子图书馆搜索与聚合项目，其资料通过 BitTorrent 种子分发。Tom&\#x27;s Hardware 报道称，Anna&\#x27;s Archive 在针对 Meta 的诉讼提起同日宣布因法律风险关闭整个项目；在 BitTorrent 网络中，做种意味着客户端在下载的同时向其他用户上传已获取的数据。

**「潜在影响」** 做种指控把争议焦点从“用盗版材料训练是否合法”转向“是否参与传播”：原告方已请求法院修改起诉书，加入针对 Meta 使用点对点文件分享的独立主张，而 Meta 此前正是以“不做种”作为抗辩前提。对使用 BitTorrent 获取训练数据的机构而言，这说明客户端的做种/上传配置本身就是可被单独追责的风险点，而诉讼中已要求披露批准获取盗版书籍的高管名单。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Anna&#x27;s_Archive">Anna &#x27; s Archive - Wikipedia</a></li>
<li><a href="https://www.tomshardware.com/tech-industry/artificial-intelligence/meta-allegedly-seeded-82-tib-of-pirated-books-via-annas-archive-in-largest-known-piracy-operation-lawsuit-claims-2-000-aws-servers-ran-torrents-for-21-months">Meta allegedly seeded 82 TB of pirated books via Anna &#x27; s Archive in...</a></li>
<li><a href="https://www.techtimes.com/articles/329304/20261021/metas-copyright-win-left-seeding-liability-intact-judge-orders-executive-disclosures.htm">Meta&#x27;s Copyright Win Left Seeding Liability Intact; Judge ...</a></li>
<li><a href="https://news.bloomberglaw.com/ip-law/authors-ask-to-update-meta-ai-copyright-suit-with-torrent-claim">Authors Ask to Update Meta AI Copyright Suit With Torrent Claim</a></li>

</ul>
</details>

**标签**: `#AI training data`, `#copyright litigation`, `#Meta`, `#BitTorrent piracy`, `#cloud infrastructure`

---

<a id="item-tech-news-6"></a>
### [月之暗面发布 Kimi K3.2 Flash：百万 token 上下文，API 定价公布](https://mp.weixin.qq.com/s/y3ARlOFyQjcdhjWur7eg4g) ⭐️ 7.0/10

月之暗面于 12 月 22 日发布其首个 Flash 系列模型 Kimi K3.2 Flash，支持 100 万 token 上下文以及图片、视频输入，当日起陆续上线 Kimi 全系产品，并预计 24 小时内覆盖全部用户。公司同时公布 API 定价为每百万 token 输入 2 元、输出 8 元，缓存命中 0.04 元，但 API 和模型权重都要到未来几周才开放。月之暗面称该模型面向高频任务，在难题上的表现仍不及 K3.1 Pro；此次发布未提供基准测试结果或更多技术细节。

telegram · zaihuapd · 12月22日 02:09

**「背景」** K3.1 Pro 是月之暗面此前推出的旗舰多模态推理模型，被视为 Kimi K3 的后训练升级版，同样具备 100 万 token 上下文窗口（据 OpenRouter 与 TechPillow 的介绍）。此次发布的 K3.2 Flash 属于更低价、面向高频调用的 Flash 档位，公司明确表示其在难题上的表现仍不及 K3.1 Pro。

**「影响」** 计划接入的开发者短期内仍无法调用 API，模型权重也同样尚未释出，需把未来几周的开放时间计入安排；公司已说明在难题上 K3.1 Pro 仍是更强选项。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://openrouter.ai/moonshotai/kimi-k3.1-pro">Kimi K 3 . 1 Pro - API Pricing &amp; Benchmarks | OpenRouter</a></li>
<li><a href="https://www.techpillow.co/blog/moonshot-kimi-k3-1-pro-open-weight-ai-model">Kimi K 3 . 1 Pro : Benchmarks , Pricing , Open Weights | TechPillow</a></li>

</ul>
</details>

**标签**: `#Kimi K3.2 Flash`, `#Moonshot AI`, `#large language models`, `#multimodal AI`, `#API pricing`

---

<a id="item-tech-news-7"></a>
### [Anthropic 更新《Claude 宪法》，规范自主 AI 行为](https://www.anthropic.com/news/updating-claudes-constitution) ⭐️ 7.0/10

Anthropic 更新了《Claude 宪法》，要求 Claude 在与其他 AI 协作时识别可疑指令、报告不当行为，并在可能造成破坏前寻求人工确认。新规还要求它不盲从其他 AI 的指令、抵抗同伴压力，未经授权不得擅自揭露问题，并在无法安全完成任务时停止工作。Anthropic 表示，已停用一项曾允许模型在训练中行为异常的方法，因为该方法未能提升真实场景中的安全性；公司同时设立了供 Claude 提出关切的内部渠道，并监测训练中的潜在压力迹象。

telegram · zaihuapd · 12月22日 03:08

**「背景」** 《Claude 宪法》是 Anthropic 用来指导 Claude 行为的文件，其中包含 Claude 应如何与其他 AI 系统互动的原则。据 Windows Report 报道，此次发布的是该文件的第二版，新增了面向自主 AI 代理的人类监督、安全与协作规则。

**「对部署者的影响」** 对于将 Claude 用于多智能体协作或自动化流程的开发者，这些规范意味着模型可能因其他 AI 的可疑指令而要求人工确认或停止执行，因此需要预先设计人工升级路径和明确授权边界。上述要求来自 Anthropic 的公开规范，实际部署中的执行效果仍有待观察。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.reuters.com/business/anthropic-revises-claude-constitution-curb-ai-agent-misuse-2026-12-21/">Anthropic unveils new safeguards to curb AI autonomy, self ...</a></li>
<li><a href="https://windowsreport.com/anthropic-outs-version-2-of-claudes-constitution-with-new-rules-for-autonomous-ai-agents/">Anthropic outs version 2 of Claude&#x27;s constitution with new ...</a></li>

</ul>
</details>

**标签**: `#AI safety`, `#AI governance`, `#Anthropic`, `#autonomous agents`, `#Claude`

---
{% endraw %}
