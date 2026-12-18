---
layout: default
title: "Horizon Summary: 2026-12-18 (ZH)"
date: 2026-12-18
lang: zh
---

{% raw %}
> 从 43 条内容中筛选出 11 条重要资讯。

---

**科技新闻**
1. [Mistral 5 Nano 与 Flash 发布](#item-tech-news-1) ⭐️ 8.0/10
2. [Anthropic 发布 Claude 科学猜想并资助实验验证](#item-tech-news-2) ⭐️ 8.0/10
3. [Go 1.28 发布候选版：工具链与静态分析更新](#item-tech-news-3) ⭐️ 8.0/10
4. [Keycloak 被曝认证绕过与账户接管漏洞](#item-tech-news-4) ⭐️ 8.0/10
5. [Magnolia 宣布在欧洲运营免费后量子 CA](#item-tech-news-5) ⭐️ 7.0/10
6. [1Password 自动填充被指泄露姓名、邮箱和部分卡号](#item-tech-news-6) ⭐️ 7.0/10
7. [OpenCode v2.6.0 以 Rune 取代 Electron](#item-tech-news-7) ⭐️ 7.0/10
8. [中国稀土出口管制收紧及其对科技供应链的影响](#item-tech-news-8) ⭐️ 7.0/10

**财经新闻**
1. [快手因未审查入网餐饮店铺资质被罚没 4.17 亿元](#item-finance-news-1) ⭐️ 8.0/10
2. [欧盟依《数字服务法案》对 TikTok 罚款 19.1 亿欧元](#item-finance-news-2) ⭐️ 8.0/10
3. [美参议院通过修正版网联汽车安全法案 拟禁中俄伊朝车企整车输美至 2042 年](#item-finance-news-3) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Mistral 5 Nano 与 Flash 发布](https://mistral.ai/news/mistral-5/) ⭐️ 8.0/10

Mistral 发布了 Mistral 5 Nano 和 Flash 两款模型；相关讨论称，它们相较前代 Mistral 模型在基准成绩和参数效率上有明显提升，其中包括一项数据分析评测中的表现。社区同时提醒，基准结果未必反映真实使用效果，Mistral 5 仍未达到成本—性能帕累托前沿。

hackernews · terramex · 12月17日 18:33 · [社区讨论](https://news.ycombinator.com/item?id=50940325)

**「背景」** Mistral 5 Nano 与 Flash 是 Mistral 5 系列中的两个型号；在 Hacker News 讨论中，有用户将新 Flash 与上一代 Mistral Large 4 放在同一数据分折测评中比较，并称后者仅得到 C 级，而新模型提升明显。另有评论认为 Mistral 此前几代在基准测试和参数效率上相对落后，因此这次发布被视为其缩小与前沿模型差距的一次尝试。

**「影响」** 若社区报告的 Nano 网络安全基准和本地量化运行表现能在实际环境中复现，开发团队可将其用于每次代码提交的低成本安全扫描；但在据此选型前，仍需验证真实任务中的表现。

**「社区讨论」** 有评论者报告，Flash 在其数据分析评测中取得 41/43（A），明显优于 Mistral 前代模型；也有评论者认为 Nano 的网络安全基准（AA cyber index 64）和本地可运行性适合持续扫描。另一部分评论则强调，参数效率虽有突破，但 Mistral 5 距帕累托前沿仍远，基准表现未必代表真实使用。

**标签**: `#Mistral`, `#LLM releases`, `#benchmarking`, `#parameter efficiency`, `#cybersecurity`

---

<a id="item-tech-news-2"></a>
### [Anthropic 发布 Claude 科学猜想并资助实验验证](https://www.anthropic.com/conjectures) ⭐️ 8.0/10

Anthropic 公布了由 Claude 生成的若干科学猜想，并设立资助计划，鼓励研究人员通过实验验证这些猜想。据社区评论引述的页面条款，每项猜想的资助包括 12 万美元现金和额外 10 万美元 Claude 额度。现有材料没有列出猜想的具体内容，也没有提供独立实验验证结果，因此其科学可操作性仍待检验。

hackernews · acossta · 12月17日 17:05 · [社区讨论](https://news.ycombinator.com/item?id=50938868)

**「背景」** Claude Conjectures 列出的并非已验证结论，而是数百个由 AI 提出、等待实验检验的生物学研究候选。Anthropic 通过其 AI for Science 项目提供资助，学术和非营利机构研究人员可从任一开放申请的猜想页面提交申请。

**「影响」** 对获资助团队而言，现金部分为 12 万美元，另外 10 万美元以 Claude 额度形式提供，而验证工作仍要由湿实验室完成；评论者因此质疑该额度是否足以覆盖生物实验的消耗品成本，并提醒执行方需要另行落实实验室资源。

**「社区讨论」** 评论既看好 Claude 提出值得验证的新思路，也强调数据中心无法替代湿实验，瓶颈在实验室和配套机构。另有评论质疑该计划可能借学术资助为 Anthropic 模型的发现能力提供合法性背书，并认为每项 12 万美元现金可能难以覆盖生物实验的消耗品成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.reuters.com/science/anthropic-offers-scientists-up-100-million-grants-test-biology-conjectures-2026-12-17/">Anthropic offers scientists up to $100 million in grants to ...</a></li>
<li><a href="https://conjectures.claude.com/about">About Claude Conjectures</a></li>

</ul>
</details>

**标签**: `#AI for science`, `#LLM research`, `#scientific discovery`, `#biology`, `#research funding`

---

<a id="item-tech-news-3"></a>
### [Go 1.28 发布候选版：工具链与静态分析更新](https://go.dev/doc/go1.28) ⭐️ 8.0/10

Go 1.28 已进入发布候选（RC）阶段，正式版尚未发布，开发团队和库作者可以开始针对该版本测试。该版本范围较大，已披露的重点改动集中在工具链：新增 vetfiles，并更新 Analysis 静态分析框架，使检查器更便于分发和复用；cmd/gofmt 与 go fmt 也不再改写文档注释中的 ASCII 引号序列。社区讨论还提到新的复合字面量初始化语法，例如 \`var origin Point = \{\}\` 可替代 \`Point\{\}\`，但该版本仍处于候选阶段。

hackernews · typical182 · 12月17日 17:08 · [社区讨论](https://news.ycombinator.com/item?id=50938897)

**「背景」** Go 1.28 的一项语言变化是允许在赋值上下文能够推断类型时省略复合字面量的类型；此前，复合字面量只能在数组、切片或映射字面量内部省略类型。根据 Go 1.28 发布说明和 2026 年 11 月的报道，相关编译器和规范改动当时已经合并并进入草案发布说明，但该特性仍存在在正式发布前被撤回的可能。

**「影响」** 对库作者而言，vetfiles 的价值在于可把小型自定义检查随库分发，用户无需为每项检查再安装和运行独立二进制或增加重复的 lint 步骤；这使 Analysis 框架更适合共享检查器。计划采用 Go 1.28 的团队应在 RC 阶段验证现有检查器、格式化和构建流程的兼容性。

**「社区讨论」** 有评论者认为 vetfiles 填补了库可用性上的明显缺口，让 Analysis 框架不再只适合构建孤立二进制；也有开发者对 \`var origin Point = \{\}\` 这类新初始化语法表示担忧，认为它可能走向 C++ 初始化规则那样的复杂化。另有开发者称赞 Go 的并发模型以及接近即时的构建/测试速度，认为它仍适合当前开发方式。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://go.dev/doc/go1.28">Go 1.28 Release Notes - The Go Programming Language</a></li>
<li><a href="https://lauraesteves.com/programming/go-untyped-composite-literals/">Go 1.28 will let you omit the type in composite literals</a></li>

</ul>
</details>

**标签**: `#Go`, `#programming languages`, `#release candidate`, `#static analysis`, `#developer tools`

---

<a id="item-tech-news-4"></a>
### [Keycloak 被曝认证绕过与账户接管漏洞](https://nvd.nist.gov/vuln/detail/cve-2026-127227) ⭐️ 8.0/10

Keycloak 被报告存在一个认证绕过和账户接管漏洞，编号为 CVE-2026-127227，相关信息来自 NVD 与 CERT-EU，并引发社区关注。现有材料尚未确认严重性评分、受影响版本和漏洞利用细节，因此目前只能将其视为已披露、仍待核实的漏洞报告。评论指出该问题可能影响通行密钥（passkeys）与联邦登录，并涉及用户切换或访问他人账户；使用相关身份流程的组织需要先核实自身版本是否受影响，再评估升级。

hackernews · mahmoudimus · 12月17日 20:44 · [社区讨论](https://news.ycombinator.com/item?id=50942394)

**「身份代理与登录完成状态」** 该漏洞涉及 Keycloak 的身份代理（identity brokering）流程：用户通过外部身份提供商登录后，系统需要维护一次性的“代理登录后完成状态”，防止该状态被重复使用。Red Hat 将该缺陷描述为可复用的 post-broker login completion state，并归类为 CWE-841（行为工作流执行不当）\[tool-1-1\]；第三方分析则称，攻击者可借此绕过密码和多因素认证，登录为任意本地用户，包括 realm 管理员 \[tool-1-2\]。

**「影响」** 根据 Red Hat 的漏洞说明，任何持有有效代理账户的远程攻击者都可在完成身份提供商代理登录后操纵会话中的当前用户，从而绕过认证并以任意本地用户身份登录，包括域管理员。使用 Keycloak 做统一身份认证的组织因此面临管理员账户被接管的风险；不过目前尚无在野利用或公开概念验证代码的证据。

**「社区讨论」** 有评论者称该漏洞可让攻击者切换用户，且同时涉及通行密钥和联邦登录，但认为仅内部使用的部署风险相对有限；另有评论者对版本说明不清和严重性评分提出疑问。升级经验方面，一位评论者提醒，从较旧版本跨版本升级时可能因 EVENT\_ENTITY 表过大而在创建索引时长时间锁库，建议先清理不必要的事件数据并设置合理的过期策略。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://access.redhat.com/security/cve/cve-2026-127227">CVE - 2026 - 127227 - Red Hat Customer Portal</a></li>
<li><a href="https://blog.ostorlab.co/keycloak-broker-account-takeover-cve-2026-127227.html">Keycloak Identity Brokering Account Takeover ( CVE - 2026 - 127227 )</a></li>
<li><a href="https://access.redhat.com/security/cve/cve-2026-127227">CVE-2026-127227 - Red Hat Customer Portal</a></li>
<li><a href="https://www.uptycs.com/resources/threat-bulletins/20261216/cve-2026-127227-keycloak-account-takeover-via-reusable-post-broker-login-state">CVE-2026-127227: Keycloak Account Takeover via Reusable Post ...</a></li>

</ul>
</details>

**标签**: `#Keycloak`, `#authentication bypass`, `#account takeover`, `#CVE`, `#open source security`

---

<a id="item-tech-news-5"></a>
### [Magnolia 宣布在欧洲运营免费后量子 CA](https://blog.magnolia-ca.eu/hello/) ⭐️ 7.0/10

Magnolia 宣布推出一个免费、在欧洲运营的后量子证书颁发机构（CA）。公告将其描述为免费且在欧洲运营，但现有材料未披露所支持的算法、证书类型、ACME 签发流程、服务上线时间或实际部署情况。

hackernews · toomuchtodo · 12月17日 20:30 · [社区讨论](https://news.ycombinator.com/item?id=50942178)

**「背景」** 社区讨论中提到的 Merkle Tree Certificates（MTC）会把证书批量组织进 Merkle 树，而不是逐张独立签发，这也会影响 ACME 等自动化签发流程如何等待和获取证书。检索结果还显示，Magnolia 由 Geomys 运营，定位为在欧洲运行、面向全球免费签发 Merkle Tree Certificates 的公共后量子证书颁发机构，并计划通过 ACME 签发。

**「部署影响」** 对计划采用 Magnolia 这类后量子证书的机构，客户端兼容性仍是落地前提：DigiCert 的指引指出，在仍需支持非 MTC 客户端时，可能需要同时托管两张证书，并应把后量子迁移纳入现有 PKI 现代化规划。

**「社区讨论」** 讨论中，DoctorOetker 认为“后量子”只能说明目前没有公开的经典或量子攻击，并不等于已证明量子计算机不存在优势；mrojas7 则追问 MTC 以树结构批量签发时，ACME 客户端是否要轮询到下一个树头发布。phillipseamore 建议向 ccTLD 运营者签发中间证书以分散负载并增强主权与韧性，schoen 则对团队的技术背景给予正面评价。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://blog.magnolia-ca.eu/hello/">Magnolia, a free post-quantum CA operated in Europe</a></li>
<li><a href="https://tldr.tech/story/033d4ffc-dbea-4a7f-979c-324dd8e7bdb9">Magnolia, a free post-quantum CA operated in Europe | TLDR</a></li>
<li><a href="https://daily.dev/posts/magnolia-a-free-post-quantum-ca-operated-in-europe-kzfwlpzre">Magnolia, a free post-quantum CA operated in Europe</a></li>
<li><a href="https://www.digicert.com/blog/what-are-merkle-tree-certificates">What are Merkle Tree certificates? | DigiCert</a></li>

</ul>
</details>

**标签**: `#post-quantum cryptography`, `#PKI`, `#Merkle Tree Certificates`, `#digital certificates`, `#European infrastructure`

---

<a id="item-tech-news-6"></a>
### [1Password 自动填充被指泄露姓名、邮箱和部分卡号](https://www.terra.security/blog/1leak-1password-autofill-leak) ⭐️ 7.0/10

安全公司 Terra Security 的博客文章声称，1Password 的浏览器自动填充会向网页暴露用户的姓名、电子邮箱地址以及部分银行卡号。当前条目没有提供原文，因此泄露的具体触发条件、受影响版本以及厂商是否已修复或回应都无法确认。文章范围同样不清楚：有评论者指出，该报告的演示页面写明其检查仅在 Chromium 内核浏览器（Chrome、Edge、Brave）中运行。

hackernews · mkmk · 12月17日 17:43 · [社区讨论](https://news.ycombinator.com/item?id=50939439)

**「背景」** Terra Security 的报告称，1Password 的自动填充菜单会向任意网页泄露保险库中保存的姓名、邮箱地址，以及每张已保存卡号的前四位和后四位（tool-1-1、tool-1-3）。报告发布于 2026 年 12 月 17 日，并把这一行为描述为网页可以静默读取的数据暴露（tool-2-1）。不过，Terra 的演示页面说明其检测只在 Chromium 内核浏览器（Chrome、Edge、Brave）中运行，因此该问题是否同样影响其他浏览器，目前仍不清楚（tool-1-2）。

**「实际影响」** 在范围和触发条件厘清之前，使用 1Password 浏览器扩展进行自动填充的用户面临敏感信息被网页读取的风险；评论者为此建议改用原生自动填充集成，并考虑缩短保险库解锁时长、闲置后锁定以及在锁定时清除剪贴板，以缩小暴露窗口。这些是社区提出的缓解措施而非已验证的修复方案。

**「社区讨论」** 讨论的焦点是责任归属：有人主张浏览器扩展把密码管理器注入不受信任的网页沙箱本身就是负担，并指出 1Password 从调用原生应用转向把整个密码管理器放进扩展，可能与 Manifest V2 弃用有关；另有开发过密码管理器自动填充的评论者认为这更像浏览器安全模型的失败，而非 1Password 独有的问题。也有评论质疑是否所有浏览器都受影响，并提到 Bitwarden 疑似存在保险库解锁状态下的类似泄露问题，建议以短时锁定加清除剪贴板作为缓解。

<details><summary>参考链接</summary>
<ul>
<li>1Password Autofill Leaked Name, Email &amp; Card Digits - Terra Security</li>
<li>1Password autofill leaked name, email and partial card numbers</li>
<li>1Password autofill menu let web pages read names, emails and card ...</li>
<li><a href="https://www.terra.security/blog/1leak-1password-autofill-leak">1 Password Autofill Leaked Name, Email &amp; Card Digits</a></li>

</ul>
</details>

**标签**: `#1Password`, `#Password Managers`, `#Browser Extensions`, `#Autofill`, `#Security Vulnerability`

---

<a id="item-tech-news-7"></a>
### [OpenCode v2.6.0 以 Rune 取代 Electron](https://opencode.ai/changelog/v2.6.0) ⭐️ 7.0/10

OpenCode 在 v2.6.0 更新日志中宣布，其桌面端和 Web 应用改用 Rust 原生运行时 Rune，不再依赖 Electron。公告以“告别 Electron”为卖点，但“100 倍加速”的说法缺乏充分支持：Hacker News 讨论者引用相关 PR 的基准显示，在 Windows 热启动下，首次绘制由 556 ms 降至 38.1 ms（约 14.6 倍），可交互输入就绪由 597 ms 降至 40.0 ms（约 14.9 倍）。这些数据是社区从 PR 中找到的，并非独立复现；而且它们只覆盖上述启动指标，不代表所有平台或负载。

hackernews · wondersky · 12月17日 15:01 · [社区讨论](https://news.ycombinator.com/item?id=50936753)

**「背景」** OpenCode 桌面端此前基于 Electron 构建，这意味着应用需要打包并启动 Chromium，也被社区讨论视为这类工具内存开销的来源。v2.6.0 将桌面端与网页端改为自研的 Rust 原生运行时 Rune，其项目仓库把 OpenCode（Rune）描述为不含 Electron、DOM 且启动时不加载 Chromium 的桌面客户端。变更说明称用户可从 v2.5.1 自动迁移。

**「影响」** OpenCode 用户将不再运行 Electron 外壳，但公告没有说明各平台的兼容性或功能是否完全对等。评估升级时，应根据可交互就绪等具体指标和所在平台判断收益，而不应把“100 倍”当作已证实的性能提升。

**「社区讨论」** 讨论者普遍认可减少 Electron 内存开销的方向，但主要争议在于“100 倍”加速缺乏依据：有评论者从相关 PR 找到约 14.6–14.9 倍的启动数据，认为实际提升虽明显却远未达到宣传中的说法。另有使用 Rust 的开发者报告编译慢、磁盘占用高，认为这些成本可能抵消部分收益。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://opencode.ai/changelog/v2.6.0">Goodbye Electron : Native Desktop and Web on Rune | OpenCode</a></li>
<li><a href="https://github.com/anomalyco/opencode-rune">GitHub - anomalyco/ opencode - rune : OpenCode ( Rune ) desktop...</a></li>

</ul>
</details>

**标签**: `#electron`, `#rust`, `#desktop-applications`, `#startup-performance`, `#ai-coding-agents`

---

<a id="item-tech-news-8"></a>
### [中国稀土出口管制收紧及其对科技供应链的影响](https://www.technologyreview.com/2026/12/17/1153529/rare-earth-metals-china/) ⭐️ 7.0/10

中国正收紧稀土出口许可、并准备从明年 1 月实施新限制，G20 领导人本周也讨论了镝等关键稀土元素；受影响的是依赖这些材料的芯片、汽车、风电和电机供应链。国际能源署的分析显示，中国在 20 种战略矿产中的 19 种精炼环节居首，占相关市场 70%；就镝而言，中国在 2025 年掌握全球 98%的精炼产能。据《纽约时报》等报道，中国自 2025 年 1 月以来未向美国发运氧化镝，今年也完全停止对日本发运，韩国仍能获得供应。这些措施并非全面禁令，但境外企业需取得出口许可，部分企业称许可难以获得且可能拖到最后一刻，能否获批还与中国同相关国家的政治关系有关。

rss · MIT Technology Review · 12月17日 11:00

**「背景：中国对稀土供应链的掌控」** 稀土（包括镧系金属以及钪、钇）是电机、芯片等大量硬件产品中难以替代的原料，而中国在加工和精炼环节处于主导地位：国际能源署的分析显示，中国在 20 种战略性矿物中的 19 种精炼上领先，占市场总量的 70%。早在 2025 年 4 月，中国就在美国宣布关税后把镝、铽、钐、钆、镥、钪、钇这七种中重稀土列入出口管制清单。这一既有管制框架正是当前境外企业需要申请出口许可、且部分企业反映许可难以取得的前提。

**「影响」** 对使用钕铁硼磁体、电动车和风电电机以及先进 AI 芯片电容器的企业而言，许可审批和供应连续性已成为直接的运营风险。由于稀土回收规模有限、无稀土磁体仍在扩产且未必适用于要求最苛刻的场景，企业短期内更可能依靠许可管理、库存和多元化采购来应对，而不是等待替代材料。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://anderseninstitute.org/chinas-export-control-architecture-and-its-use-of-critical-minerals-as-strategic-pressure-points/">China ’s Export Controls : Critical Minerals and Strategic Pressure...</a></li>

</ul>
</details>

**标签**: `#rare earths`, `#supply chain`, `#export controls`, `#hardware`, `#geopolitics`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [快手因未审查入网餐饮店铺资质被罚没 4.17 亿元](https://content-static.cctvnews.cctv.com/snow-book/index.html?item_id=3951529932942218615) ⭐️ 8.0/10

市场监管总局称，因未依法对 3740 家入网餐饮店铺履行资质审查义务，快手被罚没款共计 4.17 亿元，并被责令暂停新增网络餐饮外卖店铺业务 3 个月。该平台法定代表人和食品安全总监因未全面履行食品安全管理职责，被罚款合计 327.29 万元；涉案店铺已全部下架。

telegram · zaihuapd · 12月17日 10:30

**「背景」** “幽灵外卖”指无实体门店或借用、伪造证照入网的餐饮店铺。市场监管总局近年推动电子证照核验、起草网络餐饮平台食品安全责任规定，并将此类店铺称为网络餐饮领域最大的顽疾。

**「影响」** 被责令暂停新增网络餐饮外卖店铺业务 3 个月，意味着未来三个月餐饮商家无法在快手新开线上外卖店铺，平台该业务的商户规模扩张也将在此期间停滞。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://m.bjnews.com.cn/detail/1760708843129432.html">市 场 监 管 总 局 亮剑“ 幽 灵 外 卖 ”，京东回应：打造最严 审 核标准</a></li>
<li><a href="https://m.gmw.cn/2026-08/06/content_38929765.htm">从源头筑牢 外 卖 食 品 安 全 防线</a></li>
<li><a href="https://finance.cnr.cn/jjgd/20260731/t20260731_527739994.shtml">finance.cnr.cn/jjgd/20260731/t20260731_527739994.shtml</a></li>
<li><a href="https://www.guancha.cn/ZhengZhi/2026_12_17_912868.shtml">涉“幽灵 外 卖 ”， 快 手 平台被 罚 没 4 . 17 亿 元</a></li>
<li><a href="https://finance.eastmoney.com/a/202612173958015690.html">涉“幽灵 外 卖 ” 快 手 平台被 罚 没 4 . 17 亿 元 _ 东方财富网</a></li>
<li><a href="https://www.workercn.cn/c/2026-12-17/8964958.shtml">快 手 被 罚 没 4 . 17 亿 元 ！ - 经济 - 中工网</a></li>

</ul>
</details>

**标签**: `#监管处罚`, `#食品安全`, `#快手`, `#外卖平台`, `#平台治理`

---

<a id="item-finance-news-2"></a>
### [欧盟依《数字服务法案》对 TikTok 罚款 19.1 亿欧元](https://digital-strategy.ec.europa.eu/en/news/commission-fines-tiktok-eur191-billion-breaching-digital-services-act?hl=zh-CN) ⭐️ 8.0/10

12 月 17 日，欧盟委员会依据《数字服务法案》（DSA）对 TikTok 处以 19.1 亿欧元罚款，这是该法生效以来的最高罚款额。欧委会认定，TikTok 的无限滚动、自动播放和个性化推荐等“成瘾性设计”对用户尤其是未成年人的身心健康构成严重风险，且平台未采取充分缓解措施；TikTok 称该决定出于政治动机、缺乏客观证据，并表示将向欧盟法院上诉。

telegram · zaihuapd · 12月17日 14:32

**「背景」** 《数字服务法案》（DSA）要求被划为“超大型在线平台”的服务商评估并缓解其服务可能带来的系统性风险；欧盟委员会此次认定 TikTok 违反了该法案中有关风险管理和风险缓解的规定。

**「影响」** 根据该决定，TikTok 须在 2027 年 5 月底前提交整改计划，其中包括禁用成瘾性功能并增设休息提醒；这将直接改变欧盟用户尤其是未成年人在该应用上的使用方式。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.euronews.com/2026/12/17/eu-fines-tiktok-191-billion-and-orders-overhaul-of-addictive-features">EU fines TikTok € 1 . 91 billion and orders overhaul of addictive features</a></li>

</ul>
</details>

**标签**: `#EU regulation`, `#Digital Services Act`, `#TikTok`, `#platform fines`, `#minor safety`

---

<a id="item-finance-news-3"></a>
### [美参议院通过修正版网联汽车安全法案 拟禁中俄伊朝车企整车输美至 2042 年](https://m.thepaper.cn/newsDetail_forward_34721527?hl=zh-CN) ⭐️ 7.0/10

12 月 16 日，美国参议院一致通过《2026 年网联汽车安全法案》修正版，拟禁止中国、俄罗斯、伊朗和朝鲜车企整车在美进口、销售或制造至至少 2042 年，并分阶段限制网联汽车通信软硬件，修正版将中资持股适用门槛设为 2029 年前 25%、2030 年起 20%。中国外交部 12 月 17 日回应称，敦促美方停止泛化国家安全概念、将经贸问题政治化，并表示将坚决维护中国企业正当合法权益；该法案已退回众议院重新表决，尚需总统签署才能成法。

telegram · zaihuapd · 12月17日 07:50

**「背景」** 该法案为两党共同推动，参议院通过的是修订版，因此需退回众议院重新表决，再经总统签署才能生效；据 Engadget 报道，支持者希望赶在明年 1 月众议院由民主党掌控前推动成法。

**「影响」** 若法案最终成法，中国车企在美进口、销售和本地制造整车将被长期排除，美国市场的车型选择及网联汽车相关供应链也可能受到影响。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.engadget.com/2348861/senate-approves-ban-on-cars-made-by-chinese-automakers/">US Senate Approves Ban On Cars Made By Chinese Automakers</a></li>
<li><a href="https://tellingpointy.com/politics/senate-passes-chinese-vehicle-ban-until-2042-sends-to-house/">Senate Passes Chinese Vehicle Ban Until 2042 , Sends... - TellingPointy</a></li>

</ul>
</details>

**标签**: `#US-China trade`, `#automotive industry`, `#connected vehicles`, `#legislation`, `#national security`

---
{% endraw %}
