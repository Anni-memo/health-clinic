/* ============================================================
   健康クリニック — shared.js
   共通機能: ダークモード / TOC / スクロールトップ / 読了時間
   ============================================================ */

(function () {
  'use strict';

  /* --- Dark Mode --- */
  function initDarkMode() {
    const saved = localStorage.getItem('hc-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    const btn = document.createElement('button');
    btn.className = 'dark-toggle';
    btn.setAttribute('aria-label', 'テーマ切替');
    btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    btn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('hc-theme', next);
      btn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
    document.body.appendChild(btn);
  }

  /* --- Scroll Top --- */
  function initScrollTop() {
    const btn = document.createElement('button');
    btn.className = 'scroll-top';
    btn.setAttribute('aria-label', 'トップへ戻る');
    btn.textContent = '↑';
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);

    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
  }

  /* --- Table of Contents (auto-generate) --- */
  function initTOC() {
    var container = document.querySelector('.toc');
    if (!container) return;

    var article = document.querySelector('.article-wrap');
    if (!article) return;

    var headings = article.querySelectorAll('h2');
    if (headings.length < 2) { container.style.display = 'none'; return; }

    var ol = document.createElement('ol');
    headings.forEach(function (h, i) {
      if (!h.id) h.id = 'section-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      ol.appendChild(li);
    });
    container.appendChild(ol);
  }

  /* --- Reading Time --- */
  function initReadingTime() {
    var el = document.querySelector('.reading-time');
    if (!el) return;
    var article = document.querySelector('.article-wrap');
    if (!article) return;
    var text = article.textContent || '';
    var chars = text.replace(/\s+/g, '').length;
    var minutes = Math.max(1, Math.round(chars / 600));
    el.textContent = '約' + minutes + '分で読めます';
  }

  /* --- Smooth Anchor Scroll --- */
  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* --- Active Nav Highlight --- */
  function initActiveNav() {
    var links = document.querySelectorAll('.nav a');
    var current = window.location.pathname;
    links.forEach(function (a) {
      if (a.getAttribute('href') === current || current.indexOf(a.getAttribute('href')) === 0) {
        a.style.color = '#fff';
      }
    });
  }

  /* --- Init --- */
  document.addEventListener('DOMContentLoaded', function () {
    initDarkMode();
    initScrollTop();
    initTOC();
    initReadingTime();
    initSmoothAnchors();
    initActiveNav();
  });
})();
