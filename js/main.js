/* ============================================================
   A.H. KHALIL — PORTFOLIO INTERACTIONS
   Vanilla JavaScript. No dependencies.
   ============================================================ */
(function () {
  'use strict';

  var doc = document.documentElement;
  var i18n = window.PortfolioI18n;
  var themeColor = document.getElementById('themeColor');
  var themeToggles = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
  var copyButton = document.querySelector('[data-copy]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var copyResetTimer;

  function t(key) {
    return i18n && typeof i18n.t === 'function' ? i18n.t(key) : key;
  }

  /* ---------- theme ---------- */
  function savedTheme() {
    try {
      var value = localStorage.getItem('theme');
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    doc.setAttribute('data-theme', theme);
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'light' ? '#f5f7fa' : '#0d1117');
    }
    themeToggles.forEach(function (button) {
      var action = theme === 'dark' ? 'light' : 'dark';
      var actionLabel = t('Switch to ' + action + ' mode');
      button.setAttribute('aria-label', actionLabel);
      button.setAttribute('title', actionLabel);
      var label = button.querySelector('.theme-label');
      if (label) label.textContent = t(action === 'light' ? 'Light' : 'Dark');
    });
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
  }

  var initialTheme = savedTheme();
  if (!initialTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    initialTheme = 'light';
  }
  applyTheme(initialTheme || 'dark', false);

  themeToggles.forEach(function (button) {
    button.addEventListener('click', function () {
      applyTheme(doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true);
    });
  });

  /* ---------- mobile menu ---------- */
  var menu = document.getElementById('mobileMenu');
  var menuBtn = document.getElementById('menuBtn');
  var menuClose = document.getElementById('menuClose');
  var lastFocus = null;

  function syncMenuLabels() {
    var isOpen = menu && menu.classList.contains('is-open');
    if (menuBtn) {
      var buttonLabel = menuBtn.querySelector('.sr-only');
      if (buttonLabel) buttonLabel.textContent = t(isOpen ? 'Close menu' : 'Open menu');
    }
    if (menuClose) menuClose.setAttribute('aria-label', t('Close menu'));
    if (menu) menu.setAttribute('aria-label', t('Site menu'));
  }

  function focusableInMenu() {
    if (!menu) return [];
    return Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) {
      return el.getClientRects().length > 0;
    });
  }

  function openMenu() {
    if (!menu || !menuBtn) return;
    lastFocus = document.activeElement;
    menu.classList.add('is-open');
    menu.removeAttribute('inert');
    menu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    syncMenuLabels();
    if (menuClose) menuClose.focus();
  }

  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    syncMenuLabels();
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    else menuBtn.focus();
  }

  syncMenuLabels();
  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menu) {
    Array.prototype.forEach.call(menu.querySelectorAll('a[href]'), function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!menu || !menu.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== 'Tab') return;
    var focusables = focusableInMenu();
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  var desktopQuery = window.matchMedia('(min-width: 901px)');
  var onDesktop = function (event) {
    if (event.matches && menu && menu.classList.contains('is-open')) closeMenu();
  };
  if (typeof desktopQuery.addEventListener === 'function') desktopQuery.addEventListener('change', onDesktop);
  else if (typeof desktopQuery.addListener === 'function') desktopQuery.addListener(onDesktop);

  /* ---------- active section ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.desktop-nav a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var sections = navLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- copy email ---------- */
  function copyDone(message, successful) {
    if (!copyButton) return;
    window.clearTimeout(copyResetTimer);
    copyButton.textContent = successful ? t('Copied') : t('Copy');
    if (copyStatus) copyStatus.textContent = message;
    copyResetTimer = window.setTimeout(function () {
      copyButton.textContent = t('Copy');
      if (copyStatus) copyStatus.textContent = '';
    }, 2400);
  }

  function fallbackCopy(value, done) {
    var field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    var successful = false;
    try { successful = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(field);
    done(successful ? t('Email copied to clipboard.') : t('Select the email address to copy it manually.'), successful);
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var value = copyButton.getAttribute('data-copy') || '';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () {
          copyDone(t('Email copied to clipboard.'), true);
        }).catch(function () {
          fallbackCopy(value, copyDone);
        });
      } else {
        fallbackCopy(value, copyDone);
      }
    });
  }

  /* ---------- current year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- keep dynamic labels in the selected language ---------- */
  function refreshDynamicText() {
    applyTheme(doc.getAttribute('data-theme') || 'dark', false);
    syncMenuLabels();
    if (copyButton) {
      copyButton.textContent = t('Copy');
      copyButton.setAttribute('aria-label', t('Copy email address'));
      if (copyStatus) copyStatus.textContent = '';
    }
  }

  document.addEventListener('portfolio:languagechange', refreshDynamicText);
})();
