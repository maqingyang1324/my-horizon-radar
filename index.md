---
layout: default
title: 首页
---

<section class="hero-box">
  <div class="hero-eyebrow">SLOW BEAT INTELLIGENCE · 每日 07:00 自动更新</div>
  <h1 class="hero-title">穿过信息噪音，留住真正值得思考的信号。</h1>
  <p class="hero-desc">
    这里是<strong>慢半拍先生</strong>的个人 AI 情报与认知实验站。每天自动扫描全球科技社区、开源生态、科学前沿、商业消费与宏观财经，剔除标题党与二手通稿，只保留经得起复核的高价值线索、背景脉络与社区真实讨论。
  </p>
  <div class="topic-pills">
    <span class="topic-pill">AI 工具与开源</span>
    <span class="topic-pill">独立开发与商机</span>
    <span class="topic-pill">科学前沿与硬核科普</span>
    <span class="topic-pill">消费品与电商趋势</span>
    <span class="topic-pill">宏观财经信号</span>
    <span class="topic-pill">真实社区讨论</span>
  </div>
</section>

{% assign zh_posts = site.posts | where: "lang", "zh" %}
{% assign latest = zh_posts.first %}

<div class="section-head">
  <h2>最新一期</h2>
  <span class="section-meta">LATEST ISSUE</span>
</div>

{% if latest %}
<a class="latest-card" href="{{ latest.url | relative_url }}">
  <span class="latest-badge">NEW · {{ latest.date | date: "%Y-%m-%d" }}</span>
  <h3 class="latest-title">{{ latest.date | date: "%Y 年 %m 月 %d 日" }} · 每日情报内参</h3>
  <p class="latest-excerpt">
    {{ latest.excerpt | strip_html | truncate: 130 }}
  </p>
  <span class="latest-cta">阅读本期完整内参 →</span>
</a>
{% else %}
<div class="latest-card">
  <h3 class="latest-title">首期每日内参准备中</h3>
  <p class="latest-excerpt">系统会在每日 07:00 自动抓取、评分并发布最新一期情报。</p>
</div>
{% endif %}

<div class="section-head" id="archive">
  <h2>往期内参归档</h2>
  <span class="section-meta">共 {{ zh_posts.size }} 期</span>
</div>

<ul class="archive-list">
  {% for post in zh_posts limit:30 %}
  <li class="archive-item">
    <a class="archive-link" href="{{ post.url | relative_url }}">
      <span class="archive-left">
        <span class="archive-date">{{ post.date | date: "%Y-%m-%d" }}</span>
        <span class="archive-name">每日情报内参 · 科技、商业与科学前沿精选</span>
      </span>
      <span class="archive-arrow">阅读 →</span>
    </a>
  </li>
  {% else %}
  <li class="archive-item">
    <span class="archive-link"><span class="archive-name">暂无历史归档</span></span>
  </li>
  {% endfor %}
</ul>

<div class="section-head">
  <h2>我在持续探索的三件事</h2>
  <span class="section-meta">FOCUS AREAS</span>
</div>

<div class="pillar-grid">
  <div class="pillar-card">
    <div class="pillar-num">01 / COGNITION</div>
    <h3>硬核科普与认知边界</h3>
    <p>把抽象的数学悖论、科学史实验与前沿发现，拆解成普通人一眼就能看懂的逻辑与视觉故事。</p>
  </div>
  <div class="pillar-card">
    <div class="pillar-num">02 / BUILDER</div>
    <h3>低成本 AI 造物实战</h3>
    <p>不炫耀高价算力，专注用开源项目与轻量工作流，把真实生活与创作里的麻烦亲手解决掉。</p>
  </div>
  <div class="pillar-card">
    <div class="pillar-num">03 / SIGNALS</div>
    <h3>反焦虑情报筛选</h3>
    <p>慢半拍看世界：不追情绪热搜，坚持交叉验证原始出处与反方观点，用低噪音输入换清醒判断。</p>
  </div>
</div>
