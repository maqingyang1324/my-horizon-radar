---
layout: default
title: "Horizon Summary: 2026-12-13 (ZH)"
date: 2026-12-13
lang: zh
---

{% raw %}
> 从 28 条内容中筛选出 7 条重要资讯。

---

**科技新闻**
1. [OpenAI 称证明 abc 猜想并发布 Lean 形式化文稿](#item-tech-news-1) ⭐️ 9.0/10
2. [Home Assistant 发布 2026.12.2 关键安全更新](#item-tech-news-2) ⭐️ 8.0/10
3. [联发科 mt\_wifi 驱动曝 WPA2/WPA3 认证绕过](#item-tech-news-3) ⭐️ 8.0/10
4. [GPU 匹配阿尔茨海默病论文图像](#item-tech-news-4) ⭐️ 7.0/10
5. [Zinc：FPGA 上的 OCaml 字节码 CPU](#item-tech-news-5) ⭐️ 7.0/10
6. [Datasette 推出 Bluesky 登录插件 datasette-auth-atproto](#item-tech-news-6) ⭐️ 7.0/10
7. [SECOM Trust 证书序列号随机性不足，涉约 101 万张证书](#item-tech-news-7) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [OpenAI 称证明 abc 猜想并发布 Lean 形式化文稿](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) ⭐️ 9.0/10

12 月 12 日，OpenAI 在其公开数学仓库新增 12 篇由内部模型生成的文稿，声称证明了 abc 猜想、沙纽尔猜想以及涵盖经典黎曼假设的扩展黎曼假设，并用 Lean 给出了这三项命题的形式化证明。来源称，麻省理工学院和滑铁卢大学的数学研究人员已公布独立核验结果，三项猜想的核心形式化证明均通过检查；但部分扩展结论及完整代码库仍待进一步核验，因此这些结果目前仍应视为有待全面复核的声称，而非已确立的数学定理。

hackernews · asdfologist · 12月12日 18:11 · [社区讨论](https://news.ycombinator.com/item?id=50867875)

**「背景」** abc 猜想是数论中关于互质整数 a+b=c 的命题：对任意 ε&gt;0，除有限个例外，c 小于 abc 的不同质因数乘积 rad\(abc\) 的 1+ε 次方乘以某个常数。Lean 是交互式定理证明器，形式化证明可由机器逐条检查，但检查对象是代码中写下的定理陈述及其依赖。因此，这类结果首先取决于形式化陈述是否准确对应原猜想，以及完整代码库是否通过核验。

**「对研究者的实际影响」** 对打算引用这些结果的研究者来说，目前可依赖的仅是三项命题的核心 Lean 证明已通过独立检查；扩展结论和完整代码库仍未核验，因此不能把 12 篇文稿整体当作已验证成果。复现检查还需匹配 MIT 页面列出的 Lean v4.34.1 与 Mathlib d13f23b7 环境。

**「社区讨论」** 评论者 pelican0 认为，这批文稿中的扩展黎曼假设证明可能独立于 Levent Alpöge 此前发布的广义黎曼假设证明，从而在约三周内出现两套不同的黎曼假设证明；Tiberium 则统计完整 Lean 证明约 10 万行，其中 abc 部分约 2.7 万行、超越性部分约 7 万行，不含 mathlib。另有评论者质疑 Alpöge 先预告结果却未发布的做法，并引用仓库说明称其 12 月 7 日曾宣布用 Claude 在相关问题族上取得结果。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://math.mit.edu/~drew/abc/">The abc conjecture: verification status - MIT Mathematics</a></li>
<li><a href="https://explainx.ai/blog/openai-math-december-12-abc-conjecture-erh-schanuel-december-2026">OpenAI abc Conjecture Proof: What the Math Repo Says ...</a></li>

</ul>
</details>

**标签**: `#abc conjecture`, `#Lean`, `#formal verification`, `#AI for mathematics`, `#number theory`

---

<a id="item-tech-news-2"></a>
### [Home Assistant 发布 2026.12.2 关键安全更新](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) ⭐️ 8.0/10

Home Assistant 发布了 2026.12.2 关键安全更新，使用该平台的用户应优先升级到该版本。现有材料没有说明漏洞编号、受影响版本范围或攻击条件，只把这次更新与 Trail of Bits 关于未修补严重漏洞的文章及 LWN 条目并列，因此目前能确认的是版本号和“关键安全更新”的定性，而非具体利用细节。

hackernews · coryalthoff · 12月12日 17:04 · [社区讨论](https://news.ycombinator.com/item?id=50867211)

**「事件背景」** 这则安全公告发布的前一天，Trail of Bits 于 2026 年 12 月 10 日发表博客，描述了一个尚未修复的严重漏洞，随后 Home Assistant 推出了 2026.12.2 修复版本。在评论区中，lode 将底层问题指向 orjson 这一 JSON 库，并链接了相关讨论；不过这一关联属于社区说法，公告本身提供的链接并未在现有材料中展开具体技术细节。

**「升级影响」** 仍在运行旧版本且启用远程访问的用户，在升级到 2026.12.2 或更高版本前，会继续暴露在本次已修复的 orjson 关键漏洞下；官方要求尽快更新，并参照补丁说明确认升级方式。官方同时表示，目前没有证据显示这些漏洞已在任何 Home Assistant 实例中被利用。

**「社区讨论」** 有评论者报告从 2026.9 升级到新版本后，在 Docker 配合外部配置目录的部署中丢失了全部设备名称，并怀疑自己的配置不属于官方迁移说明复盖的场景；另一人则称 Home Assistant 的升级流程会自动备份，自己从未遇到问题。还有用户表示仅通过 WireGuard 访问 Home Assistant，因此认为自身基本受到保护。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/">Critical security update in Home Assistant 2026.12.2</a></li>
<li><a href="https://community.home-assistant.io/t/update-home-assistant-to-2026-12-2-to-fix-a-security-vulnerability/1039130">Update Home Assistant to 2026.12.2 to fix a security ...</a></li>

</ul>
</details>

**标签**: `#Home Assistant`, `#security update`, `#open source`, `#home automation`, `#vulnerability`

---

<a id="item-tech-news-3"></a>
### [联发科 mt\_wifi 驱动曝 WPA2/WPA3 认证绕过](https://www.openwall.com/lists/oss-security/2026/12/12/5) ⭐️ 8.0/10

安全研究员 Mohammed al-Ramadany 于 2026 年 12 月 12 日称，联发科 mt\_wifi Wi-Fi 驱动的漏洞可让攻击者无需密码接入 WPA2 或 WPA3 网络，他在 GL.iNet GL-MT6000 路由器上进行了测试。该研究员还称，攻击者可恢复 WPA3 会话密钥，或在认证前触发路由器重启。其检查过的固件均未修复这些问题，公开材料未给出已修复版本或补丁时间表，相关说法仍主要来自研究员的披露。

hackernews · throwaway887228 · 12月12日 17:42 · [社区讨论](https://news.ycombinator.com/item?id=50867581)

**「背景」** WPA2/WPA3 是 Wi-Fi 客户端接入网络时的认证与加密机制，接入点上的厂商驱动负责实现相关握手；此次问题出在联发科的 mt\_wifi AP 驱动，而非某一款路由器应用。研究者 Mohammed al-Ramadany 在 oss-security 公布了细节，并在 GL.iNet GL-MT6000 上复现，GL.iNet 论坛已有用户追问是否已通知联发科。

**「影响」** 在修复固件发布前，使用受影响驱动的接入点或路由器无法仅靠 WPA2/WPA3 密码阻止未授权接入，攻击者还可能通过认证前重启造成网络中断；GL-MT6000 用户应优先核对厂商的固件公告。

**「社区讨论」** 评论者把这些漏洞与过往案例类比：cesarb 称曾遇到 WPS 在配置中关闭后仍可被绕过的路由器，haukem 则提到 Broadcom 家用路由器 Wi-Fi 协议栈也有类似问题且未获 CVE，认为厂商的修复与披露方式值得警惕。GL-MT6000 用户 flowerthoughts 还报告该设备 SSH 默认监听所有接口、防火墙默认放行且启用了密码认证，提醒除 Wi-Fi 漏洞外也要检查管理面暴露。

<details><summary>参考链接</summary>
<ul>
<li>Wifi auth bypass and other vulnerabilities in the Mediatek Wifi driver - GL.iNet Forum</li>
<li>oss-sec: MediaTek mt_wifi AP driver: WPA2/WPA3 authentication bypass, SAE key recovery, pre-auth DoS, and more - Seclists.org</li>

</ul>
</details>

**标签**: `#Wi-Fi security`, `#MediaTek`, `#WPA3`, `#vulnerability disclosure`, `#OpenWrt`

---

<a id="item-tech-news-4"></a>
### [GPU 匹配阿尔茨海默病论文图像](https://science.caseyhandmer.com/alzheimers/) ⭐️ 7.0/10

一篇公开的技术写作介绍了用单块 GPU 在数天内、成本不到 100 美元查找阿尔茨海默病论文中重复图像的方法。该方法把同一研究者的每个图像区域与其他图像区域逐一匹配，并容忍裁剪、缩放、旋转、镜像、重新着色和对比度反转，以找出跨论文的相同像素。写作称发现了重复使用的图像，但现有材料没有给出涉及论文的数量、具体作者或期刊，也没有说明这些匹配是否已得到出版方或独立调查确认。对科研诚信筛查来说，这展示了一条低成本的自动化线索发现路径，而非已经部署的出版流程。

hackernews · momentmaker · 12月12日 21:44 · [社区讨论](https://news.ycombinator.com/item?id=50870018)

**「背景」** 论文中的图像复用之所以难以靠人工发现，是因为同一图块可能经过裁剪、缩放、旋转、镜像、改色或对比度反转，肉眼比对很容易漏掉；自动筛查因此需要把图像局部逐一比对，并容忍这些变换。

**「影响」** 对期刊和机构而言，这类方法可以把跨论文图像复用变成批量、低成本的初筛，而不是只靠读者举报；但匹配命中只能作为调查线索。评论指出，被撤论文常丢失图件、许多 NIH 作者手稿从未附图，回溯筛查会受原始图像可得性限制。

**「社区讨论」** 评论者追问，既然一人用一块 GPU、不到 100 美元就能在周末完成筛查，期刊为何不在每次投稿时运行。一位自称阿尔茨海默病研究者的评论者则强调，不应把一两次造假说成整个领域误入淀粉样蛋白方向，称淀粉样蛋白作为驱动因素和病因的证据是医学中重复性最高的发现之一；也有评论认为文章有价值，但 AI 生成的行文读起来吃力。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://science.caseyhandmer.com/alzheimers/">I found dozens of re - used images in Alzheimer &#x27; s papers</a></li>

</ul>
</details>

**标签**: `#research-integrity`, `#computer-vision`, `#image-forensics`, `#scientific-publishing`, `#GPU-computing`

---

<a id="item-tech-news-5"></a>
### [Zinc：FPGA 上的 OCaml 字节码 CPU](https://www.tunbury.org/2026/12/02/zinc-fpga/) ⭐️ 7.0/10

一个名为 Zinc 的项目把 OCaml 的 Zinc 字节码机实现到 FPGA 上，让 FPGA 逻辑直接执行 OCaml 字节码。该项目面向编译器、编程语言与硬件设计读者，核心是硬件级字节码机器与编译器自举的结合。现有可见材料没有给出 FPGA 型号、资源占用、时钟频率或基准测试结果，也未说明 RTL 与构建流程是否公开，因此目前应把它视为项目实现介绍，而非可独立验证的性能结论。

hackernews · UncleOxidant · 12月12日 21:13 · [社区讨论](https://news.ycombinator.com/item?id=50869674)

**「背景」** OCaml 的 ZINC 虚拟机是 ocamlrun 执行的字节码模型，通常由软件解释器实现。Zinc 项目把这一字节码指令集直接做成用 Hardcaml 描述的 FPGA CPU，运行在 Digilent Nexys A7-100T 开发板上，可执行未修改的 OCaml 5.5.2 toplevel，代码和堆位于板载 DDR2 内存。

**「影响」** 对研究编译器自举的开发者，这条路线提供了一个把 OCaml 字节码机放到 FPGA 上的参考方向，可与评论中从硬件层建立“可信根”的设想衔接；复用前需确认项目是否公开 RTL、使用的 FPGA 工具链以及可复现的构建步骤。

**「社区讨论」** 评论者主要把 Zinc 放进编译器自举与字节码硬件机的脉络：siraben 说自己在尝试用最小 Haskell 或经由 ZINC 的 OCaml 为 GCC 做自举，并认为理论上可替代 GNU 的 Scheme 自举；bogdan-foo 报告约十年前用 FPGA 实现 Prolog 的 Warren 抽象机，并用 GNU Prolog 生成 WAM 指令。rkagerer 和 qubex 分别联想到 .NET IL 与 JavaStation，属于类比而非对项目的验证。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.tunbury.org/2026/12/02/zinc-fpga/">ZINC: an OCaml bytecode CPU on a Nexys A7 | Tunbury.ORG</a></li>
<li><a href="https://github.com/mtelvers/zinc-fpga">GitHub - mtelvers/zinc-fpga: An OCaml bytecode (ZINC) CPU in ...</a></li>

</ul>
</details>

**标签**: `#FPGA`, `#OCaml`, `#bytecode`, `#CPU architecture`, `#compiler bootstrapping`

---

<a id="item-tech-news-6"></a>
### [Datasette 推出 Bluesky 登录插件 datasette-auth-atproto](https://simonwillison.net/2026/Dec/12/sign-in-with-bluesky/) ⭐️ 7.0/10

Simon Willison 发布 datasette-auth-atproto 插件，让 Datasette 实例支持通过 Bluesky 或其他 AT Protocol 身份登录。该插件不同于 datasette-auth-github，无需先在第三方服务配置 OAuth 提供商；作者称安装后即可直接使用。配套视频还介绍 Datasette 的认证与权限模型，并链接到完整文档。

rss · Simon Willison · 12月12日 23:54

**「背景」** Datasette 通过插件体系扩展认证与权限管理。此前的 datasette-auth-github 要求部署者先向第三方服务注册并配置 OAuth 应用，因此启用登录前存在额外设置步骤；新插件则直接使用 AT Protocol 身份完成登录。

**标签**: `#Datasette`, `#authentication`, `#AT Protocol`, `#Bluesky`, `#open source`

---

<a id="item-tech-news-7"></a>
### [SECOM Trust 证书序列号随机性不足，涉约 101 万张证书](https://bugzilla.mozilla.org/show_bug.cgi?id=2096366) ⭐️ 7.0/10

Mozilla 通报，日本 CA 运营商 SECOM Trust Systems 的部分签发环境把系统启动时间用作随机数生成器种子来生成证书序列号，导致序列号可被复现、随机性不足。问题由第三方研究者发现，Mozilla 于 2026 年 10 月 30 日在 Bugzilla 上通报；SECOM 于 11 月 5 日更换生成器并移除对时间的依赖，此后签发的证书不受影响。受影响证书约 101 万张，截至 11 月 30 日仍有 143,179 张处于有效状态。

telegram · zaihuapd · 12月12日 13:39

**「背景」** 证书序列号不仅需要唯一，还应足够不可预测；若生成过程仅依赖可预测的时间种子，序列号就可能被复现。SECOM 的调查确认，受影响签发环境使用 Java 的 SHA1PRNG，并由应用显式传入一个取自 CA 系统启动时间的时间相关种子。2018 年，SECOM 还曾确认两张 Cybertrust Japan 从属 CA 证书的序列号随机值只有 40 位。

**「影响与处置」** 据通报数据，受影响证书绝大多数已过期或更换，但 11 月 30 日仍有 143,179 张有效，持有这些证书的站点运营方仍处在事件未了结的部分；由于 11 月 5 日之后签发的证书不再使用时间相关的种子，重新签发即可脱离受影响范围。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://bugzilla.mozilla.org/show_bug.cgi?id=2096366">2096366 - SECOM: Predictable subscriber certificate serial ...</a></li>
<li><a href="https://bugzilla.mozilla.org/show_bug.cgi?id=2087990">SECOM: Insufficient randomness in serial numbers of two ...</a></li>

</ul>
</details>

**标签**: `#certificate authorities`, `#TLS security`, `#random number generation`, `#Mozilla`, `#security incident`

---
{% endraw %}
