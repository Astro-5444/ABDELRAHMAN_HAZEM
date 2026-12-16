/* ============================================================
   A.H. KHALIL — PORTFOLIO INTERACTIONS
   Vanilla JS. No dependencies.
   ============================================================ */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  /* Dark on every load; the toggle only changes the current visit. */
  var themeColor = document.getElementById('themeColor');
  var themeToggles = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));

  try { localStorage.removeItem('theme'); } catch (e) {}

  function applyTheme(theme) {
    doc.setAttribute('data-theme', theme);
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'light' ? '#eeede7' : '#0b0c0c');
    }
    themeToggles.forEach(function (button) {
      var isDark = theme === 'dark';
      var action = isDark ? 'light' : 'dark';
      button.setAttribute('aria-label', 'Switch to ' + action + ' mode');
      button.setAttribute('title', 'Switch to ' + action + ' mode');
      var label = button.querySelector('.theme-label');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
    });
  }

  applyTheme('dark');

  themeToggles.forEach(function (button) {
    button.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  });

  /* ---------- mobile menu ---------- */
  var menu = document.getElementById('mobileMenu');
  var menuBtn = document.getElementById('menuBtn');
  var menuClose = document.getElementById('menuClose');
  var lastFocus = null;

  function focusableInMenu() {
    if (!menu) return [];
    return Array.prototype.slice.call(
      menu.querySelectorAll('a[href], button:not([disabled])')
    ).filter(function (el) {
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
    if (menuClose) menuClose.focus();
  }

  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    } else {
      menuBtn.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);

  if (menu) {
    menu.querySelectorAll('a[href]').forEach(function (link) {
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
  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', onDesktop);
  }

  /* ---------- active section ---------- */
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-link[data-section]'));

  if (railLinks.length && 'IntersectionObserver' in window) {
    var sectionIds = railLinks.map(function (link) { return link.getAttribute('data-section'); });

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        railLinks.forEach(function (link) {
          var active = link.getAttribute('data-section') === entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-34% 0px -56% 0px', threshold: 0 });

    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ---------- scroll reveals ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (revealItems.length && 'IntersectionObserver' in window && !reduceMotion) {
    revealItems.forEach(function (item) { item.classList.add('will-reveal'); });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ---------- archive preview ---------- */
  var previewImg = document.getElementById('archivePreviewImg');
  var previewIndex = document.getElementById('archivePreviewIndex');
  var previewCaption = document.getElementById('archivePreviewCaption');
  var previewItems = Array.prototype.slice.call(document.querySelectorAll('[data-preview]'));

  function showPreview(item) {
    if (!previewImg || !item) return;
    var src = item.getAttribute('data-preview-src');
    if (!src) return;
    previewImg.src = src;
    previewImg.alt = item.getAttribute('data-preview-caption') || '';
    if (previewIndex) previewIndex.textContent = item.getAttribute('data-preview-index') || '';
    if (previewCaption) previewCaption.textContent = item.getAttribute('data-preview-caption') || '';
  }

  previewItems.forEach(function (item) {
    item.addEventListener('mouseenter', function () { showPreview(item); });
    item.addEventListener('focusin', function () { showPreview(item); });
  });

  if (previewItems.length) {
    var preloadPreviews = function () {
      previewItems.forEach(function (item) {
        var src = item.getAttribute('data-preview-src');
        if (src) {
          var image = new Image();
          image.src = src;
        }
      });
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(preloadPreviews, { timeout: 3000 });
    } else {
      window.setTimeout(preloadPreviews, 1200);
    }
  }

  /* ---------- copy email ---------- */
  var copyButton = document.querySelector('[data-copy]');

  if (copyButton) {
    var copyStatus = document.querySelector('[data-copy-status]');

    copyButton.addEventListener('click', function () {
      var value = copyButton.getAttribute('data-copy') || '';
      var done = function (message) {
        copyButton.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = message;
        window.setTimeout(function () {
          copyButton.textContent = 'Copy';
          if (copyStatus) copyStatus.textContent = '';
        }, 2400);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () {
          done('Email copied to clipboard.');
        }).catch(function () {
          fallbackCopy(value, done);
        });
      } else {
        fallbackCopy(value, done);
      }
    });
  }

  function fallbackCopy(value, done) {
    var field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand('copy');
      done('Email copied to clipboard.');
    } catch (e) {
      done('Select the email address to copy it manually.');
    }
    document.body.removeChild(field);
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- live kinematic rig ---------- */
  var rig = document.querySelector('[data-rig]');

  if (rig) {
    var svg = rig.querySelector('.rig-svg');
    var link1 = document.getElementById('link1');
    var link2 = document.getElementById('link2');
    var gripperA = document.getElementById('gripperA');
    var gripperB = document.getElementById('gripperB');
    var joint1 = document.getElementById('joint1');
    var joint2 = document.getElementById('joint2');
    var joint3 = document.getElementById('joint3');
    var jointDot1 = document.getElementById('jointDot1');
    var jointDot2 = document.getElementById('jointDot2');
    var targetRing = document.getElementById('targetRing');
    var targetH = document.getElementById('targetH');
    var targetV = document.getElementById('targetV');
    var targetDot = document.getElementById('targetDot');
    var targetLine = document.getElementById('targetLine');
    var traceEl = document.getElementById('rigTrace');
    var theta1El = document.querySelector('[data-theta1]');
    var theta2El = document.querySelector('[data-theta2]');
    var reachEl = document.querySelector('[data-reach]');
    var statusTextEl = document.querySelector('[data-status-text]');

    var BX = 300;
    var BY = 470;
    var L1 = 150;
    var L2 = 130;
    var MIN_R = 78;
    var MAX_R = 272;
    var A1_MIN = 0.5 * Math.PI / 180;
    var A1_MAX = Math.PI - 0.5 * Math.PI / 180;
    var DEFAULT_TARGET = { x: 430, y: 250 };

    var state = {
      target: { x: DEFAULT_TARGET.x, y: DEFAULT_TARGET.y },
      desired: { x: DEFAULT_TARGET.x, y: DEFAULT_TARGET.y },
      auto: true,
      visible: false,
      raf: 0,
      lastTime: performance.now(),
      trace: [],
      traceTick: 0
    };

    function clampTarget(point) {
      var dx = point.x - BX;
      var dy = BY - point.y;
      var radius = Math.sqrt(dx * dx + dy * dy);
      var bearing = radius ? Math.atan2(dy, dx) : Math.PI / 2;

      var r = Math.max(MIN_R, Math.min(MAX_R, radius));

      // Mirror the solver's elbow-down branch so the shoulder limit is exact:
      // a1 = bearing - offset, with offset <= 0.
      var c2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      c2 = Math.max(-1, Math.min(1, c2));
      var s2 = -Math.sqrt(Math.max(0, 1 - c2 * c2));
      var offset = Math.atan2(L2 * s2, L1 + L2 * c2);
      var lo = A1_MIN + offset;
      var arc = A1_MAX - A1_MIN;
      // Circular clamp so the target never flips to the far side of the base.
      var delta = bearing - lo;
      delta = ((delta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      if (delta > arc) {
        delta = (delta - arc) < (Math.PI * 2 - delta) ? arc : 0;
      }
      bearing = lo + delta;

      return {
        x: BX + Math.cos(bearing) * r,
        y: BY - Math.sin(bearing) * r
      };
    }

    function solve(point) {
      var dx = point.x - BX;
      var dy = BY - point.y;
      var radius = Math.sqrt(dx * dx + dy * dy);
      var clampedRadius = Math.max(Math.abs(L1 - L2) + 8, Math.min(L1 + L2 - 8, radius));
      var c2 = (clampedRadius * clampedRadius - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      c2 = Math.max(-1, Math.min(1, c2));
      var s2 = -Math.sqrt(Math.max(0, 1 - c2 * c2));
      var a1 = Math.atan2(dy, dx) - Math.atan2(L2 * s2, L1 + L2 * c2);
      var a2 = Math.atan2(s2, c2);

      var ex = BX + L1 * Math.cos(a1);
      var ey = BY - L1 * Math.sin(a1);
      var wx = ex + L2 * Math.cos(a1 + a2);
      var wy = ey - L2 * Math.sin(a1 + a2);

      return { a1: a1, a2: a2, ex: ex, ey: ey, wx: wx, wy: wy, radius: radius };
    }

    function setLine(line, x1, y1, x2, y2) {
      if (!line) return;
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
    }

    function setCircle(circle, x, y, r) {
      if (!circle) return;
      circle.setAttribute('cx', x.toFixed(2));
      circle.setAttribute('cy', y.toFixed(2));
      if (typeof r === 'number') circle.setAttribute('r', r.toFixed(2));
    }

    function degrees(radians) {
      var value = radians * 180 / Math.PI;
      value = ((value + 180) % 360 + 360) % 360 - 180;
      return value;
    }

    function formatAngle(radians) {
      var value = degrees(radians);
      return (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(1) + '°';
    }

    function render(point) {
      var solution = solve(point);
      var angle = solution.a1 + solution.a2;
      var gripLength = 16;

      setLine(link1, BX, BY, solution.ex, solution.ey);
      setLine(link2, solution.ex, solution.ey, solution.wx, solution.wy);
      setLine(
        gripperA,
        solution.wx,
        solution.wy,
        solution.wx + Math.cos(angle - 0.36) * gripLength,
        solution.wy - Math.sin(angle - 0.36) * gripLength
      );
      setLine(
        gripperB,
        solution.wx,
        solution.wy,
        solution.wx + Math.cos(angle + 0.36) * gripLength,
        solution.wy - Math.sin(angle + 0.36) * gripLength
      );

      setCircle(joint1, BX, BY);
      setCircle(joint2, solution.ex, solution.ey);
      setCircle(joint3, solution.wx, solution.wy);
      setCircle(jointDot1, BX, BY);
      setCircle(jointDot2, solution.ex, solution.ey);

      setCircle(targetRing, point.x, point.y);
      setCircle(targetDot, point.x, point.y);
      setLine(targetH, point.x - 16, point.y, point.x + 16, point.y);
      setLine(targetV, point.x, point.y - 16, point.x, point.y + 16);
      setLine(targetLine, BX, BY, point.x, point.y);

      if (theta1El) theta1El.textContent = formatAngle(solution.a1);
      if (theta2El) theta2El.textContent = formatAngle(solution.a2);
      if (reachEl) reachEl.textContent = Math.round((solution.radius / (L1 + L2)) * 100) + '%';
      if (statusTextEl) statusTextEl.textContent = state.auto ? 'AUTO' : 'MANUAL';

      if (traceEl && !reduceMotion) {
        state.traceTick += 1;
        if (state.traceTick % 3 === 0) {
          state.trace.push({ x: solution.wx, y: solution.wy });
          if (state.trace.length > 70) state.trace.shift();
          traceEl.setAttribute('points', state.trace.map(function (p) {
            return p.x.toFixed(1) + ',' + p.y.toFixed(1);
          }).join(' '));
        }
      }
    }

    function autoTarget(time) {
      var t = time * 0.001;
      return {
        x: BX + Math.cos(t * 0.32) * 174,
        y: 268 + Math.sin(t * 0.48) * 104
      };
    }

    function animate(time) {
      if (!state.visible) {
        state.raf = 0;
        return;
      }

      if (state.auto) state.desired = autoTarget(time);

      var delta = Math.min(48, time - state.lastTime);
      state.lastTime = time;
      var smoothing = 1 - Math.exp(-delta * 0.0085);

      state.target.x += (state.desired.x - state.target.x) * smoothing;
      state.target.y += (state.desired.y - state.target.y) * smoothing;
      state.target = clampTarget(state.target);

      render(state.target);
      state.raf = window.requestAnimationFrame(animate);
    }

    function startRig() {
      if (reduceMotion || state.raf) return;
      state.lastTime = performance.now();
      state.raf = window.requestAnimationFrame(animate);
    }

    function stopRig() {
      if (state.raf) window.cancelAnimationFrame(state.raf);
      state.raf = 0;
    }

    function updateFromPointer(event) {
      if (!svg) return;
      var rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var x = ((event.clientX - rect.left) / rect.width) * 600;
      var y = ((event.clientY - rect.top) / rect.height) * 560;
      state.desired = clampTarget({ x: x, y: y });
      state.auto = false;
      if (reduceMotion) {
        state.target = { x: state.desired.x, y: state.desired.y };
        render(state.target);
      }
    }

    rig.addEventListener('pointermove', updateFromPointer);
    rig.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      updateFromPointer(event);
    });

    rig.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'touch') return;
      state.auto = true;
    });

    rig.addEventListener('focus', function () {
      state.auto = false;
    });

    rig.addEventListener('blur', function () {
      state.auto = true;
    });

    rig.addEventListener('keydown', function (event) {
      var step = event.shiftKey ? 26 : 12;
      var moved = true;

      if (event.key === 'ArrowLeft') state.desired.x -= step;
      else if (event.key === 'ArrowRight') state.desired.x += step;
      else if (event.key === 'ArrowUp') state.desired.y -= step;
      else if (event.key === 'ArrowDown') state.desired.y += step;
      else if (event.key === 'Home') state.desired = { x: DEFAULT_TARGET.x, y: DEFAULT_TARGET.y };
      else moved = false;

      if (!moved) return;
      event.preventDefault();
      state.desired = clampTarget(state.desired);
      state.auto = false;
      if (reduceMotion) {
        state.target = { x: state.desired.x, y: state.desired.y };
        render(state.target);
      }
    });

    render(state.target);

    if ('IntersectionObserver' in window && !reduceMotion) {
      var rigObserver = new IntersectionObserver(function (entries) {
        state.visible = entries[0].isIntersecting;
        if (state.visible) startRig();
        else stopRig();
      }, { threshold: 0.05 });
      rigObserver.observe(rig);
    } else if (!reduceMotion) {
      state.visible = true;
      startRig();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopRig();
      } else if (state.visible) {
        startRig();
      }
    });
  }
})();
