---
layout: default
title: "Horizon Summary: 2026-12-25 (ZH)"
date: 2026-12-25
lang: zh
---

{% raw %}
> 从 31 条内容中筛选出 8 条重要资讯。

---

**科技新闻**
1. [零点击 AirDrop 利用链串联 TLS 与 iOS PDF 漏洞](#item-tech-news-1) ⭐️ 8.0/10
2. [上游 anacron 被植入后门，影响 2.3-46 至 2.3-53 版本](#item-tech-news-2) ⭐️ 8.0/10
3. [Arm Hackintosh 借自制 Metal 驱动支持 AMD RDNA3 显卡](#item-tech-news-3) ⭐️ 8.0/10
4. [黄仁勋称英伟达将成为前沿 AI 模型公司](#item-tech-news-4) ⭐️ 8.0/10
5. [荷兰法院命令 Meta 停止在荷兰销售智能眼镜](#item-tech-news-5) ⭐️ 7.0/10
6. [IBM 大型机：运行机制与存续原因](#item-tech-news-6) ⭐️ 7.0/10
7. [腾讯混元开源 Hy4.1 flash：2200 亿参数、100 万上下文](#item-tech-news-7) ⭐️ 7.0/10

**财经新闻**
1. [路透社：追觅搁置约 700 亿元估值香港 IPO，转向京东纾困](#item-finance-news-1) ⭐️ 8.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [零点击 AirDrop 利用链串联 TLS 与 iOS PDF 漏洞](https://calif.io/research/airdrop) ⭐️ 8.0/10

安全研究者记录了一条针对 iOS 的零点击 AirDrop 利用链：它从 AirDrop 中的 TLS 漏洞开始，并进一步串联 PDF 查看器漏洞。该披露展示的是由两段漏洞组合成的完整利用链，而非单一 TLS 问题。现有材料未说明受影响的 iOS 版本、修复状态或向 Apple 披露的时间表。

hackernews · tech234a · 12月24日 21:42 · [社区讨论](https://news.ycombinator.com/item?id=51043148)

**「背景」** AirDrop 在接收文件前依赖 TLS 身份验证来确认发送方；此次研究中的 TLS 漏洞使攻击者的笔记本电脑能够冒充机主设备，从而让 iOS 自动接受并打开投递的 PDF。该 PDF 随后触发查看器漏洞，并被串联至沙箱逃逸与内核利用，最终形成从 AirDrop 冒充到内核代码执行的五阶段零点击链。

**「影响」** 该攻击链可从 AirDrop 身份伪造一路推进到内核代码执行，且全程无需用户点击。讨论中引述的研究指出，开启 Lockdown Mode（锁定模式）后手机会先询问再接收文件，但仍无法阻止伪造身份，因此用户不应仅凭发件人身份看似可信就接受传输。

**「社区讨论」** 评论者追问为何 iOS 的 PDF 查看器反复成为此类漏洞入口，并认为应将其沙盒化；也有人指出 PDF 漏洞并非 iOS 独有，但与 AirDrop 漏洞组合后尤其致命。一位评论者还转述文章称，开启 Lockdown Mode 后设备不会自动接收文件而会先询问，但伪造身份仍可能使请求看起来来自自己的设备或联系人。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://calif.io/research/airdrop">A full 0 - click AirDrop chain from a TLS bug , plus a second attack...</a></li>
<li><a href="https://news.ycombinator.com/item?id=51043148">A full 0 - click AirDrop chain from a TLS bug | Hacker News</a></li>
<li><a href="https://news.ycombinator.com/item?id=51043148">A full 0 - click AirDrop chain from a TLS bug | Hacker News</a></li>
<li><a href="https://calif.io/research/airdrop">A full 0 - click AirDrop chain from a TLS bug, plus a second attack...</a></li>

</ul>
</details>

**标签**: `#security`, `#iOS`, `#AirDrop`, `#TLS`, `#exploit`

---

<a id="item-tech-news-2"></a>
### [上游 anacron 被植入后门，影响 2.3-46 至 2.3-53 版本](https://www.openwall.com/lists/oss-security/2026/12/24/12) ⭐️ 8.0/10

oss-security 披露，上游 anacron 自 2025 年 12 月起在 2.3-46 至 2.3-53 版本中存在后门，涉及本地权限提升和供应链安全。受影响版本已随 Ubuntu 26.10 和 Kali Linux 发布；社区评论指出，Debian 稳定版未受影响，trixie 仅包含 2.3-43，但 Debian testing、sid 及部分桌面和实时镜像可能搭载受影响版本。

hackernews · amlweems · 12月24日 19:48 · [社区讨论](https://news.ycombinator.com/item?id=51041924)

**「背景」** anacron 是 cron 的补充实现，面向不会持续开机的桌面和笔记本等系统，负责补跑错过的定时任务。据 oss-security 邮件列表披露，该后门是在一次 Debian 软件包审计中被发现的：上游 2.3-46 至 2.3-53 版本自 2025 年 12 月起就包含这段代码，它隐藏在一项校验哈希的修复里，可让攻击者以 root 身份运行与特定 SHA-256 值匹配的 4KB 载荷。

**「影响与应对」** 受影响的发行版用户面临后门以 root 身份执行代码的风险，应核对 anacron 版本并尽快降级或替换为未受影响版本。截至 12 月 24 日的报道，Ubuntu 26.10 的受影响版本为 2.3-50ubuntu1，Kali Linux 与 Debian testing 仍列出 2.3-53，且 ForeThreat 未找到 Ubuntu 26.10 的修复包。

**「社区讨论」** 有评论者质疑，为何一项对老牌稳定软件包没有明显价值的大规模改动会被合并，并关注该后门从 /tmp 读取载荷、却仅用于本地权限提升的设计。另有评论者报告，在虚拟机中用无害载荷测试时，anacron 会向文件添加邮件头并使其增至约 4300 字节，因此按 4096 字节查找可能失效，并建议用特征字符串检查残留文件。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.openwall.com/lists/oss-security/2026/12/24/12">oss - security - backdoor in upstream anacron since Dec 2025</a></li>
<li><a href="https://freenode.net/">freenode</a></li>
<li>Google Security have reported on a backdoor in the anacron package in Debian, which would execute a file as root.</li>
<li>Anacron Backdoor in Debian and Ubuntu Can Run Code as Root</li>
<li>Google Security finds a backdoor in Debian&#x27;s anacron package, versions 2.3-46 to 2.3-53 | ForeThreat</li>

</ul>
</details>

**标签**: `#open-source-security`, `#supply-chain-attack`, `#backdoor`, `#linux-distributions`, `#privilege-escalation`

---

<a id="item-tech-news-3"></a>
### [Arm Hackintosh 借自制 Metal 驱动支持 AMD RDNA3 显卡](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/) ⭐️ 8.0/10

Jeff Geerling 记录了在一套 Arm Hackintosh 上通过自制 Metal 驱动让 AMD RDNA3 显卡工作的技术尝试，展示了在非 Apple 硬件上运行 macOS 的另一条路径。该项目的难点在于 Metal 并未向 GPU 驱动作者提供公开规范。

hackernews · trollied · 12月24日 15:42 · [社区讨论](https://news.ycombinator.com/item?id=51039008)

**「背景」** 在非 Apple 的 Arm 硬件上运行 macOS 时，已有 Pectin 和 Project Malum 等项目被用于在 System76 Thelio Astra、Raspberry Pi 5 等设备上启动 macOS 27。Geerling 则利用带 PCIe 插槽的 Thelio Astra 工作站，并与这两个项目的维护者合作，为 AMD 独立 GPU 编写了名为 Windfall 的原生 Arm Metal 驱动。

**「实际影响」** 对希望使用非 Apple 硬件的开发者和发烧友而言，这证明 Arm 平台上的 macOS 可以通过自定义 Metal 驱动获得 AMD RDNA3 独立显卡加速，但该方案仍依赖项目自身的驱动适配，不能视为 Apple 支持的标准配置。

**「社区讨论」** 评论者 steelbrain 指出 Metal 相当复杂且没有面向驱动作者的规范，并建议用其 metal2vulkan 一致性测试套件检验该驱动。也有评论者表示，Intel Mac 支持终止曾让人以为 Hackintosh 会消失，而这类 Arm 方案虽可延续，成本可能更高。

<details><summary>参考链接</summary>
<ul>
<li>An Arm Hackintosh with a Metal driver for AMD RDNA3 GPUs - Jeff Geerling</li>
<li>126 cores and AMD RDNA3 Metal driver push Arm Hackintosh past M4 Pro | LavX News</li>
<li>Arm Hackintosh boots macOS 27 on 128-core Ampere CPU with AMD Metal driver | MLQ.ai</li>
<li>Arm-Based Hackintosh Achieves GPU Acceleration via Custom AMD Metal Driver — TechNewsReel</li>

</ul>
</details>

**标签**: `#hackintosh`, `#Metal`, `#GPU drivers`, `#Arm`, `#macOS`

---

<a id="item-tech-news-4"></a>
### [黄仁勋称英伟达将成为前沿 AI 模型公司](https://vectorwire.ai/article/jensen-huang-says-nvidia-will-now-be-a-frontier-ai-model-company-9abdda) ⭐️ 8.0/10

据报道，英伟达 CEO 黄仁勋表示，英伟达将成为一家前沿 AI 模型公司。公开材料目前只有标题和评论中的片段引述，没有给出模型名称、发布时间、训练或部署方式，也没有说明如何处理与现有客户的竞争关系，因此这属于战略表态而非已交付的产品或能力。评论中关于芯片订阅、保留技术所有权等说法来自用户转述，仍需原始发言核实。

hackernews · theanonymousone · 12月24日 11:33 · [社区讨论](https://news.ycombinator.com/item?id=51036170)

**「背景」** 英伟达长期以来的营收模式，是向云服务商和 AI 实验室销售 GPU 及 CUDA 软件栈；而 OpenAI、Anthropic 等大客户正是前沿模型的主要训练者。据 Vector Wire 与 Tech Bytes 的报道，黄仁勋在 2026 年 12 月 22 日前后接受采访时作出“英伟达将成为一家前沿 AI 模型公司”的表态；他在同一场合还提到，在存在疑问的环节，公司将不再只是把产品卖出去，而是全程保留对技术的所有权。

**「影响」** 若这一表态落实为实际模型研发，英伟达将从主要向模型公司供应 GPU 的厂商，转为与 OpenAI、Anthropic 等客户在模型层竞争，客户关系和顶尖训练人才招募都会成为直接约束。对依赖英伟达硬件的开发者而言，还需要观察其模型是否与自家芯片、云服务或许可模式绑定；目前没有这些安排的细节。

**「社区讨论」** 评论者主要争论两点：一是英伟达做前沿模型会与 OpenAI、Anthropic 等现有客户直接竞争，且顶尖训练人才多已集中在竞争对手和学术界；二是芯片订阅与“保留技术所有权”的商业模式能否成立，以及机器人等场景为何仍可能要求本地推理以满足延迟、安全和连续性。上述均属评论者观点，尚未得到原始发言或独立信息核实。

<details><summary>参考链接</summary>
<ul>
<li>Huang: Nvidia Will Now Be a Frontier AI Model Company — Vector Wire</li>
<li>Jensen Huang says Nvidia will now be a frontier AI model company | Tech Bytes</li>

</ul>
</details>

**标签**: `#Nvidia`, `#frontier AI models`, `#AI industry strategy`, `#hardware-as-a-service`, `#Hacker News`

---

<a id="item-tech-news-5"></a>
### [荷兰法院命令 Meta 停止在荷兰销售智能眼镜](https://www.reuters.com/world/dutch-court-orders-meta-halt-sales-smart-glasses-netherlands-2026-12-24/) ⭐️ 7.0/10

荷兰一家法院已命令 Meta 停止在荷兰销售其智能眼镜，理由涉及旁观者隐私与拍摄识别问题。法院指出，消费者日常佩戴 Meta 眼镜意味着他人必须提防看似普通的眼镜实际可能是 Meta 眼镜，并要自行判断是否正在被拍摄、能否看见 LED 指示灯。该命令针对荷兰市场的销售，来源报道未提供完整裁决条款、生效时间或上诉安排等细节。

hackernews · jacquesm · 12月24日 11:23 · [社区讨论](https://news.ycombinator.com/item?id=51036098)

**「背景：Ray-Ban 智能眼镜与荷兰的拍摄法规」** Meta 的智能眼镜以 Ray-Ban 品牌销售，镜框中集成摄像头，拍摄时通过 LED 指示灯提示；荷兰法院的裁决正是基于旁观者必须辨认眼前镜框是否正在录像这一顾虑。评论者指出，荷兰刑法第 139a–b 与 441b 条此前已将秘密拍摄陌生人和录制音频列为犯罪行为，并提到此次诉讼除 Meta 外还涉及眼镜巨头 Luxottica。

**「影响」** 该裁决立即禁止 Meta 在荷兰销售智能眼镜，荷兰零售商不得继续销售相关产品；荷兰隐私监管机构此前只是建议消费者不要购买，且未点名 Meta 或要求禁售，这次司法命令把限制从消费者建议升级为有约束力的销售禁令。

**「社区讨论」** 评论区的争论焦点在于该禁令是否只针对 Meta：有用户质疑，商店监控、手机或口袋相机同样能在公共场所拍摄，为何智能眼镜被单独禁止；另一名用户回应称，荷兰刑法第 139a–b、441b 条已禁止用隐蔽摄像头或音频秘密拍摄陌生人，未经同意发布还可能承担民事责任。也有评论者认为，诉讼同时针对眼镜巨头 Luxottica，且 Meta 眼镜以 Ray-Ban 品牌销售，这会影响其普及，但品牌本身受到的舆论冲击有限。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://edition.cnn.com/2026/12/24/europe/dutch-court-meta-smart-glasses-intl">Dutch court orders Meta to stop selling smart glasses over privacy ...</a></li>
<li><a href="https://www.bbc.com/news/articles/cqdrrd642v36o">Sale of Meta smart glasses banned in Netherlands</a></li>

</ul>
</details>

**标签**: `#Meta`, `#smart glasses`, `#privacy`, `#regulation`, `#Netherlands`

---

<a id="item-tech-news-6"></a>
### [IBM 大型机：运行机制与存续原因](https://arstechnica.com/information-technology/2023/07/the-ibm-mainframe-how-it-runs-and-why-it-survives/) ⭐️ 7.0/10

Ars Technica 的一篇解释性文章介绍 IBM 大型机如何运行，以及它为何仍在企业计算中占有一席之地。该条目是对 2023 年文章的重新讨论，并非新的产品发布或性能突破。Hacker News 上的讨论主要围绕大型机式容错设计、Power/AIX 系统、云计算对相关理念的借鉴，以及大型机技能认证的成本与就业前景展开。

hackernews · abixb · 12月24日 03:58 · [社区讨论](https://news.ycombinator.com/item?id=51032936)

**「背景」** IBM 大型机（IBM Z）长期以高可用和容错为核心设计：处理器、内存、I/O 互连、电源和通道等关键组件均具备容错能力，常见操作系统包括 z/OS、z/VM 和 z/VSE。这类系统既可在单机框内扩充容量，也可通过多台集群分担负载。

**「对评估工作负载落点的意义」** 对于考虑把业务放在主机上的组织，这一区分具有操作意义：主机的优势集中在事务处理与持续可用性，而科学与工程计算（HPC）属于超级计算机的范畴，因此高可靠性需求本身并不足以成为把计算密集型负载迁入主机的理由。IBM 对当前 Z 系列的定位也体现了这一取向——其对外强调的是在 Telum 处理器上做片上 AI 推理与低延迟（属厂商说法），而非通用科学计算能力。

**「社区讨论」** 有从业者表示，其客户大多在通用硬件上运行 Linux，少部分使用 Power 服务器上的 AIX，并援引内部专家称高端 Power 产品也能在丢失时钟、服务处理器甚至整个 CPU 核心后继续运行；另有评论认为大型机的部分设计理念正被云计算和 Kubernetes 以机架式形态重新实现。讨论中还有人质疑，除银行等场景外，大型机的可靠性优势是否值得为此付费，并指出相关认证费用高、面向企业而非个人，且无法保证就业。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Linux_on_IBM_Z">Linux on IBM Z - Wikipedia</a></li>
<li><a href="https://www.ibm.com/think/topics/mainframe">What Is a Mainframe ? | IBM</a></li>
<li><a href="https://dzone.com/articles/mainframe-architecture-and-various-advancements-an">Modern Mainframe Architecture</a></li>
<li><a href="https://en.wikipedia.org/wiki/Mainframe_computer">Mainframe computer - Wikipedia</a></li>
<li><a href="https://www.ibm.com/products/z">IBM Z Mainframe Servers and Software</a></li>

</ul>
</details>

**标签**: `#IBM mainframe`, `#systems architecture`, `#enterprise infrastructure`, `#high availability`

---

<a id="item-tech-news-7"></a>
### [腾讯混元开源 Hy4.1 flash：2200 亿参数、100 万上下文](https://mp.weixin.qq.com/s?src=11&amp;amp;timestamp=1798096080&amp;amp;ver=7167) ⭐️ 7.0/10

腾讯混元于 12 月 24 日发布并开源 Hy4.1 flash，重点提升办公、前端开发和电脑操作能力。该模型采用混合专家架构，总参数 2200 亿、每个 token 激活 120 亿，支持图文输入和 100 万 token 上下文，定价与 Hy4 flash 持平。官方报告的 OSWorld 2.1 任务成功率为 74.9%，较 Hy4 flash 提升 6.8 个百分点。旗舰模型 Hy4 也同步更新，官方称其可减少过度思考、更省 token，价格不变。

telegram · zaihuapd · 12月24日 07:34

**「背景」** 混合专家（MoE）模型通过为每个 token 只启用部分参数来降低推理成本；Hy4.1 flash 沿用这一思路，官方模型卡列出的 2200 亿总参数中包含 640 亿 Engram 参数，但每个 token 仅激活 120 亿参数。该模型是此前 Hy4 flash 的迭代版本，后者也是本次 OSWorld 2.1 成绩对比的基线。

**「对开发者的影响」** 腾讯同时在 Hugging Face、ModelScope 和 AtomGit 发布 Hy4.1 flash 及 INT4 量化版本的开放权重，开发者因此可以自行部署，或继续以与 Hy4 flash 持平的价格调用 API，在推理预算不变的情况下获得办公与电脑操作能力的提升。不过，74.9% 的 OSWorld 2.1 成功率是厂商公布的数据，实际接入前仍应针对自己的任务流程做独立评测。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/Tencent-Hunyuan/Hy4.1-flash">GitHub - Tencent - Hunyuan / Hy 4 . 1 - flash · GitHub</a></li>
<li><a href="https://github.com/Tencent-Hunyuan/Hy4.1-flash">GitHub - Tencent- Hunyuan / Hy 4 . 1 - flash · GitHub</a></li>

</ul>
</details>

**标签**: `#open-source models`, `#Tencent Hunyuan`, `#mixture-of-experts`, `#computer-use agents`, `#model release`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [路透社：追觅搁置约 700 亿元估值香港 IPO，转向京东纾困](https://www.reuters.com/business/retail-consumer/how-chinas-dreame-went-2-billion-state-pledges-bailout-2026-12-24) ⭐️ 8.0/10

路透社援引约 20 名知情人士及内部消息报道，追觅已搁置原定 2027 年的赴港上市计划，该计划前轮估值约 700 亿元；在地方国资基金审批于今年 6 月收紧、资金受阻后，公司转向京东寻求纾困，具体金额与条件未披露。报道还称，追觅已关停卫星、造车和航空业务，内部软件显示员工在四个月内减少约 1 万人至 1.3 万人。

telegram · zaihuapd · 12月24日 10:17

**「背景」** 追觅此前的快速扩张依赖地方政府参与出资的产业基金：路透社称，其创投部门获地方政府承诺出资 142 亿元（约 20 亿美元），但今年 6 月地方基金审批收紧后，资金支持中断；12 月 22 日，京东宣布向追觅注资，帮助其恢复经营连续性。

<details><summary>参考链接</summary>
<ul>
<li>EXCLUSIVE: How China&#x27;s Dreame went from $2 billion in state pledges to bailout | Reuters</li>
<li>Exclusive-How China&#x27;s Dreame Went From $2 Billion in State Pledges to Bailout</li>
<li><a href="https://t.me/lilaoshibushinilaoshi/67128">【李老师不是你老师】官 方 电报 – Telegram</a></li>

</ul>
</details>

**标签**: `#追觅`, `#地方国资基金`, `#香港IPO`, `#企业纾困`, `#业务关停`

---
{% endraw %}
