---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

{% raw %}
> 从 30 条内容中筛选出 2 条重要资讯。

---

**科技新闻**
1. [Freenet 1.0 发布：Rust 重写与安装体验争议](#item-tech-news-1) ⭐️ 7.0/10
2. [日本数字厅系统遭非法访问，约 30 万人信息可能外泄](#item-tech-news-2) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Freenet 1.0 发布：Rust 重写与安装体验争议](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 项目发布 1.0 版本，面向希望使用或运营去中心化、强调匿名性的网络软件的用户。社区讨论指出，这一版本是 Rust 重写，而早期的 Java 版 Freenet 已更名为 Hyphanet，另有项目 Locutus 改用 Freenet 这一名称。有用户报告安装和卸载行为侵入性较强：执行 \`freenet service uninstall\` 并关闭 macOS 应用后服务仍在运行，最终还需手动删除 root 所有的符号链接。另有评论认为，如果 Freenet 无法提供强匿名性，它与现有互联网相比就缺乏明确优势。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** Freenet 1.0 并非早期同名项目的直接版本号延续：2023 年 6 月，原来的 Freenet 经社区投票更名为 Hyphanet，而 Ian Clarke 主导的 Locutus 则改名为 Freenet 2023，以便把资源集中到新架构上（tool-2-1, tool-2-3）。因此，当前 Freenet 1.0 属于这条新架构产品线，而不是旧项目的简单延续。

**「使用与部署影响」** 由于当前版本不保证匿名性，且应用界面仍缺少身份认证，用户在将其用于敏感通信前应明确这些限制。另有用户报告，停止服务并关闭应用后仍有残留，且存在由 root 拥有的符号链接，因此部署者应事先确认卸载和权限清理流程。

**「社区讨论」** 评论区的核心分歧是匿名性能否成为 Freenet 的独特卖点：一位评论者认为，若没有强匿名性，它相对现有互联网就缺乏明确优势，并把匿名同时视为非法内容和言论自由的来源。另有用户报告安装后服务难以停止、卸载残留 root 所有的符号链接，认为当前版本过于侵入；也有评论者肯定其 WebAssembly 方向，但指出各平台自定义 ABI 会让工具链支持变得困难。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://freenet.org/about/history/">Freenet&#x27;s History</a></li>
<li><a href="https://www.hyphanet.org/freenet-renamed-to-hyphanet.html">Freenet renamed to Hyphanet</a></li>
<li>Freenet 1.0 launches server-free web alternative with security work unfinished - Cryptopolitan</li>

</ul>
</details>

**标签**: `#Freenet`, `#decentralized networks`, `#anonymity`, `#Rust`, `#open source`

---

<a id="item-tech-news-2"></a>
### [日本数字厅系统遭非法访问，约 30 万人信息可能外泄](https://www.digital.go.jp/press/20261225_01) ⭐️ 7.0/10

日本数字厅 12 月 25 日表示，其运营的 Mynaportal 电子申请系统和法人设立一站式服务遭到外部非法访问，约 30 万人的姓名、住址等信息可能外泄。可能受影响的信息包括约 9,000 人的个人编号和 1.1 万人的账户号码。数字厅于 12 月 19 日检测到异常并当天停用相关服务，目前尚未确认出现二次损害，正争取明年 1 月初尽早恢复服务。相关人数仍可能随调查进展而变动。

telegram · zaihuapd · 12月25日 09:10

**「背景」** Mynaportal 是日本数字厅运营的在线申请门户，供持个人编号卡（My Number カード）者办理各类行政手续；法人设立一站式服务则集中受理公司设立相关的登记与申报。两项服务均由数字厅统一运营，因此一次未授权访问就同时涉及大量个人编号、账户号码等敏感标识以及法人登记信息。

**「影响」** 相关在线服务自 12 月 19 日起停用，用户需等待明年 1 月初的恢复安排；可能受影响的个人编号和账户号码一旦确认外泄，相关持有人面临身份信息被冒用的风险。

**标签**: `#cybersecurity`, `#data breach`, `#government digital services`, `#privacy`, `#Japan`

---
{% endraw %}
