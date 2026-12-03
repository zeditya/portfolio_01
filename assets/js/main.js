/* ============================================================
   portfolio_01 — interactions
   Vanilla JS. No dependencies.
   ============================================================ */
(function () {
  'use strict';

  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');
  var progressBar = document.querySelector('.scroll-progress span');

  /* ---------- header state + scroll progress ---------- */
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);

      if (progressBar) {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(y / max, 1) : 0;
        progressBar.style.transform = 'scaleX(' + ratio + ')';
      }
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('primary-nav');
  var mobileQuery = window.matchMedia('(max-width: 980px)');
  var lastFocused = null;

  function focusables() {
    if (!nav) return [];
    return Array.prototype.slice.call(nav.querySelectorAll('a[href], button'));
  }

  function openMenu() {
    if (!menuToggle || !nav) return;
    lastFocused = document.activeElement;
    body.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    var items = focusables();
    if (items.length) {
      window.setTimeout(function () {
        items[0].focus({ preventScroll: true });
      }, 60);
    }
  }

  function closeMenu(restoreFocus) {
    if (!menuToggle) return;
    body.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    if (restoreFocus) {
      var target = lastFocused && document.contains(lastFocused) ? lastFocused : menuToggle;
      target.focus({ preventScroll: true });
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (body.classList.contains('nav-open')) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });
  }

  if (nav) {
    nav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) closeMenu(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!body.classList.contains('nav-open')) return;

    if (event.key === 'Escape') {
      closeMenu(true);
      return;
    }

    if (event.key === 'Tab') {
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function onBreakpointChange() {
    if (!mobileQuery.matches && body.classList.contains('nav-open')) {
      closeMenu(false);
    }
  }

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', onBreakpointChange);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(onBreakpointChange);
  }

  /* ---------- active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(function (section) { navObserver.observe(section); });

    window.addEventListener(
      'scroll',
      function () {
        if ((window.scrollY || 0) < 80) setActive('');
      },
      { passive: true }
    );
  }

  /* ---------- Indian Standard Time ---------- */
  var clocks = document.querySelectorAll('[data-clock]');

  function updateClock() {
    var now = new Date();
    var formatted;
    try {
      formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).format(now);
    } catch (error) {
      formatted =
        String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }
    clocks.forEach(function (clock) {
      clock.textContent = formatted;
      clock.setAttribute('datetime', now.toISOString());
      clock.setAttribute('title', 'Indian Standard Time');
    });
  }

  updateClock();
  window.setInterval(updateClock, 20000);

  /* ---------- copy email ---------- */
  var copyBtn = document.querySelector('[data-copy]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var copyTimer = null;

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showCopyState(ok) {
    if (!copyBtn) return;
    var label = copyBtn.querySelector('.copy-label');
    window.clearTimeout(copyTimer);

    copyBtn.classList.toggle('is-copied', ok);
    if (label) label.textContent = ok ? 'copied' : 'select it';
    copyBtn.setAttribute('aria-label', ok ? 'Email address copied' : 'Select the email address manually');
    if (copyStatus) {
      copyStatus.textContent = ok
        ? 'Email address copied to clipboard.'
        : 'Copying failed. Please select the email address manually.';
    }

    copyTimer = window.setTimeout(function () {
      copyBtn.classList.remove('is-copied');
      if (label) label.textContent = 'copy';
      copyBtn.setAttribute('aria-label', 'Copy email address to clipboard');
      if (copyStatus) copyStatus.textContent = '';
    }, 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy') || '';
      if (!text) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { showCopyState(true); },
          function () { showCopyState(fallbackCopy(text)); }
        );
      } else {
        showCopyState(fallbackCopy(text));
      }
    });
  }

  /* ---------- custom cursor ---------- */
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var wideEnough = window.matchMedia('(min-width: 900px)').matches;
  var cursor = document.querySelector('.cursor');
  var dot = cursor ? cursor.querySelector('.cursor__dot') : null;
  var ring = cursor ? cursor.querySelector('.cursor__ring') : null;

  if (cursor && dot && ring && finePointer && wideEnough && !reduceMotion) {
    var mouseX = window.innerWidth / 2;
    var mouseY = window.innerHeight / 2;
    var dotX = mouseX;
    var dotY = mouseY;
    var ringX = mouseX;
    var ringY = mouseY;
    var hasMoved = false;
    var frame = null;

    function renderCursor() {
      dotX += (mouseX - dotX) * 0.55;
      dotY += (mouseY - dotY) * 0.55;
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = 'translate3d(' + dotX + 'px,' + dotY + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + ringX + 'px,' + ringY + 'px,0) translate(-50%,-50%)';

      if (Math.abs(mouseX - ringX) > 0.15 || Math.abs(mouseY - ringY) > 0.15) {
        frame = window.requestAnimationFrame(renderCursor);
      } else {
        frame = null;
      }
    }

    function moveCursor(event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!hasMoved) {
        hasMoved = true;
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        cursor.style.opacity = '1';
      }
      if (!frame) frame = window.requestAnimationFrame(renderCursor);
    }

    document.addEventListener('mousemove', moveCursor, { passive: true });

    document.addEventListener('mouseover', function (event) {
      if (event.target.closest('a, button, [role="button"]')) {
        cursor.classList.add('is-hover');
      }
    });

    document.addEventListener('mouseout', function (event) {
      if (event.target.closest('a, button, [role="button"]')) {
        if (!event.relatedTarget || !event.relatedTarget.closest('a, button, [role="button"]')) {
          cursor.classList.remove('is-hover');
        }
      }
    });

    document.addEventListener('mousedown', function () { cursor.classList.add('is-down'); });
    document.addEventListener('mouseup', function () { cursor.classList.remove('is-down'); });

    document.addEventListener('mouseleave', function () { cursor.style.opacity = '0'; });
    document.addEventListener('mouseenter', function () { cursor.style.opacity = '1'; });
  }

  /* ---------- reveal on scroll ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var groups = [
      { selector: '.spec-grid > div', step: 60 },
      { selector: '.section-head', step: 0 },
      { selector: '.project', step: 80 },
      { selector: '.repo-index', step: 0 },
      { selector: '.stack-aside', step: 0 },
      { selector: '.stack-list li', step: 45, max: 220 },
      { selector: '.principles li', step: 70 },
      { selector: '.about-media', step: 0 },
      { selector: '.about-copy', step: 90 },
      { selector: '.contact-top', step: 0 },
      { selector: '.contact-email', step: 60 },
      { selector: '.contact-links', step: 120 }
    ];

    var revealTargets = [];

    groups.forEach(function (group) {
      var nodes = document.querySelectorAll(group.selector);
      Array.prototype.forEach.call(nodes, function (node, index) {
        if (node.classList.contains('reveal')) return;
        node.classList.add('reveal');
        var delay = Math.min(index * group.step, group.max || 240);
        if (delay) node.style.setProperty('--reveal-delay', delay + 'ms');
        revealTargets.push(node);
      });
    });

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealTargets.forEach(function (node) {
      revealObserver.observe(node);
    });

    // Anything already in view on load gets revealed right away.
    window.requestAnimationFrame(function () {
      revealTargets.forEach(function (node) {
        var rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          node.classList.add('is-in');
          revealObserver.unobserve(node);
        }
      });
    });
  }
})();
