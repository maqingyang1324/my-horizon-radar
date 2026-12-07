(function () {
  'use strict';

  /** Replace ⭐️ N/10 with editorial score badges */
  function processScoreBadges() {
    var scoreRe = /⭐️\s*(\d+(?:\.\d+)?)\/10/;
    var targets = document.querySelectorAll('.main-content h2, .main-content h3, .main-content li');
    targets.forEach(function (el) {
      var m = el.innerHTML.match(scoreRe);
      if (!m) return;
      var score = parseFloat(m[1]);
      var tier = score >= 9 ? 'high' : score >= 7 ? 'good' : score >= 5 ? 'mid' : 'low';
      el.innerHTML = el.innerHTML.replace(
        scoreRe,
        '<span class="score-badge" data-tier="' + tier + '">' + m[1] + '</span>'
      );
    });
  }

  /** Tag metadata lines (source & tag lines) */
  function markSemanticElements() {
    var paragraphs = document.querySelectorAll('.main-content p');
    paragraphs.forEach(function (p) {
      var text = p.textContent.trim();
      if (/^(Tags|标签)\s*[:：]/.test(text)) {
        p.classList.add('tag-line');
        return;
      }
      if (/^(rss|reddit|github|hackernews|hn|telegram)\s*·/i.test(text)) {
        p.classList.add('source-line');
      }
    });
  }

  /** Estimate Chinese reading time on issue pages */
  function estimateReadingTime() {
    var slot = document.getElementById('reading-time');
    var content = document.querySelector('.issue-article .main-content');
    if (!slot || !content) return;
    var text = (content.textContent || '').replace(/\s+/g, '');
    var minutes = Math.max(1, Math.round(text.length / 450));
    slot.textContent = '约 ' + text.length + ' 字 · 预计阅读 ' + minutes + ' 分钟';
  }

  /** Light / Dark theme toggle */
  function setupThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('sb-theme', 'light'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('sb-theme', 'dark'); } catch (e) {}
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    processScoreBadges();
    markSemanticElements();
    estimateReadingTime();
    setupThemeToggle();
  });
})();
