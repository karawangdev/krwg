// Minimal vanilla JS for krwg ecosystem hub: mobile menu, tabs, copy buttons, package filter.
(function () {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.setAttribute('data-open', String(!open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.setAttribute('data-open', 'false');
        menuBtn.focus();
      }
    });
  }

  // Accessible tablists (keyboard arrows, Home/End, Enter/Space)
  document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    function activate(tab, moveFocus) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        const pid = t.getAttribute('aria-controls');
        if (pid) {
          const panel = document.getElementById(pid);
          if (panel) panel.setAttribute('data-active', String(selected));
        }
      });
      if (moveFocus) tab.focus();
    }
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let next = -1;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          activate(tabs[next], true);
        }
      });
    });
  });

  // Copy buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-target], [data-copy-text]');
    if (!btn) return;
    let text = btn.getAttribute('data-copy-text') || '';
    const tid = btn.getAttribute('data-copy-target');
    if (tid) {
      const el = document.getElementById(tid);
      if (el) text = el.textContent || '';
    }
    if (!text) return;
    const orig = btn.textContent;
    const done = () => {
      btn.setAttribute('data-copied', 'true');
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.removeAttribute('data-copied');
        btn.textContent = orig;
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = orig; }, 1400);
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch { btn.textContent = 'Failed'; }
      ta.remove();
    }
  });

  // Package & Silo filter controls
  const filterRoot = document.querySelector('[data-filter-root]');
  if (filterRoot) {
    const rows = Array.from(filterRoot.querySelectorAll('.pkg-row'));
    const empty = filterRoot.querySelector('.pkg-empty');
    const countEl = filterRoot.querySelector('[data-filter-count]');
    const searchEl = filterRoot.querySelector('.filter-search');
    const resetBtn = filterRoot.querySelector('[data-filter-reset]');
    let activeKind = 'all';
    let activeCat = 'all';

    function applyFilter() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const k = row.getAttribute('data-kind') || '';
        const c = row.getAttribute('data-cat') || '';
        const hay = (row.getAttribute('data-search') || '').toLowerCase();
        const ok = (activeKind === 'all' || k === activeKind)
          && (activeCat === 'all' || c === activeCat)
          && (!q || hay.includes(q));
        row.hidden = !ok;
        if (ok) shown += 1;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${rows.length}`;
      if (empty) empty.hidden = shown > 0;
    }

    filterRoot.querySelectorAll('[data-kind-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeKind = btn.getAttribute('data-kind-btn') || 'all';
        filterRoot.querySelectorAll('[data-kind-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        applyFilter();
      });
    });
    filterRoot.querySelectorAll('[data-cat-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-cat-btn') || 'all';
        filterRoot.querySelectorAll('[data-cat-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        applyFilter();
      });
    });
    if (searchEl) searchEl.addEventListener('input', applyFilter);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeKind = 'all';
        activeCat = 'all';
        if (searchEl) searchEl.value = '';
        filterRoot.querySelectorAll('[data-kind-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-kind-btn') === 'all')));
        filterRoot.querySelectorAll('[data-cat-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-cat-btn') === 'all')));
        applyFilter();
      });
    }
    applyFilter();
  }

  // Docs sidebar active-section tracking (scroll spy)
  const docLinks = Array.from(document.querySelectorAll('.docs-nav a[href^="#"]'));
  if (docLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    docLinks.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      if (sec) map.set(sec, a);
    });
    const setActive = (active) => {
      docLinks.forEach((a) => {
        if (a === active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };
    const obs = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        const link = map.get(visible[0].target);
        if (link) setActive(link);
      }
    }, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });
    map.forEach((_link, sec) => obs.observe(sec));
  }
})();
