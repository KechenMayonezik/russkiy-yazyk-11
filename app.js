window.TOPICS = window.TOPICS || [];
window.registerTopic = function (topic) {
  window.TOPICS.push(topic);
};

(function () {
  const STORAGE_THEME = 'ru-v2-theme';
  const STORAGE_DONE = 'ru-rules-done';
  const STORAGE_SCALE = 'ru-v2-font-scale';

  const ICONS = {
    book: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    check: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    sun: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    eyeOff: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    chevLeft: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    chevDown: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>'
  };

  let activeCategoryFilter = 'ALL';
  let scrollSpyObserver = null;

  function getDoneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...set]));
  }

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function getSortedTopics() {
    return [...window.TOPICS].sort((a, b) => (a.order || 999) - (b.order || 999));
  }

  function groupByCategory(topics) {
    const map = new Map();
    topics.forEach(t => {
      const cat = t.category || 'Общие правила';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(t);
    });
    return map;
  }

  function initTheme() {
    const btn = document.getElementById('themeBtn');

    function isDark() {
      const explicit = document.documentElement.dataset.theme;
      if (explicit) return explicit === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function sync() {
      const dark = isDark();
      btn.innerHTML = `${dark ? ICONS.sun : ICONS.moon}<span>${dark ? 'Светлая' : 'Тёмная'}</span>`;
      btn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    }

    sync();
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem(STORAGE_THEME, next);
      sync();
    });
  }

  function initFontScale() {
    const steps = [0.92, 1, 1.1, 1.2];
    let saved = parseFloat(localStorage.getItem(STORAGE_SCALE) || '1');
    let idx = steps.indexOf(saved);
    if (idx === -1) idx = 1;

    const decBtns = [...document.querySelectorAll('[data-font-action="dec"]')];
    const incBtns = [...document.querySelectorAll('[data-font-action="inc"]')];

    function apply() {
      document.documentElement.style.setProperty('--read-scale', String(steps[idx]));
      localStorage.setItem(STORAGE_SCALE, String(steps[idx]));
      decBtns.forEach(b => { b.disabled = idx === 0; });
      incBtns.forEach(b => { b.disabled = idx === steps.length - 1; });
    }

    apply();
    decBtns.forEach(b => b.addEventListener('click', () => { if (idx > 0) { idx--; apply(); } }));
    incBtns.forEach(b => b.addEventListener('click', () => { if (idx < steps.length - 1) { idx++; apply(); } }));
  }

  function initRecall() {
    const btn = document.getElementById('recallBtn');
    btn.addEventListener('click', () => {
      const active = document.body.classList.toggle('recall-mode');
      btn.classList.toggle('btn-active', active);
      btn.setAttribute('aria-pressed', String(active));
      document.querySelectorAll('.recall.revealed').forEach(el => el.classList.remove('revealed'));
    });

    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      const target = e.target.closest('.recall');
      if (target) target.classList.toggle('revealed');
    });
  }

  function initDrawer() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');
    const mobileSearchBtn = document.getElementById('mobileSearchBtn');
    const searchInput = document.getElementById('searchInput');

    function open() {
      sidebar.classList.add('open');
      overlay.classList.add('open');
      document.body.classList.add('drawer-open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }

    function close() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.classList.remove('drawer-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) close();
      else open();
    });

    if (mobileSearchBtn) {
      mobileSearchBtn.addEventListener('click', () => {
        open();
        setTimeout(() => { searchInput.focus(); }, 60);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) close();
    });
  }

  function initScrollEnhancements() {
    const topBtn = document.getElementById('backToTop');
    const progressBar = document.getElementById('readProgressBar');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (topBtn) topBtn.classList.toggle('visible', y > 420);
        if (progressBar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          progressBar.style.transform = `scaleX(${ratio})`;
        }
        ticking = false;
      });
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  function initKeyboardShortcuts() {
    const searchInput = document.getElementById('searchInput');
    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';
      if ((e.key === '/' && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }

  function wrapTables() {
    document.querySelectorAll('#app table').forEach(tbl => {
      if (tbl.parentElement && tbl.parentElement.classList.contains('table-scroll')) return;
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }
    const tocLinks = [...document.querySelectorAll('.toc-list a[data-scroll]')];
    if (!tocLinks.length || !('IntersectionObserver' in window)) return;

    const linkMap = new Map(tocLinks.map(a => [a.getAttribute('data-scroll'), a]));
    const sections = [...linkMap.keys()].map(id => document.getElementById(id)).filter(Boolean);

    function setActive(id) {
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('data-scroll') === id));
    }

    if (sections[0]) setActive(sections[0].id);

    scrollSpyObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    }, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });

    sections.forEach(sec => scrollSpyObserver.observe(sec));
  }

  function renderSidebar(activeId) {
    const nav = document.getElementById('sidebarNav');
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);

    let html = `<a href="#home" class="nav-home ${!activeId ? 'active' : ''}">${ICONS.book}<span>Все темы курса</span></a>`;

    grouped.forEach((items, cat) => {
      html += `<div class="nav-group"><div class="nav-group-label">${escapeHtml(cat)}</div>`;
      items.forEach(t => {
        const isActive = t.id === activeId;
        const isDone = done.has(t.id);
        html += `
          <a href="#${encodeURIComponent(t.id)}" class="nav-link ${isActive ? 'active' : ''}">
            <span>${escapeHtml(t.title)}</span>
            ${isDone ? `<span class="nav-done-icon" aria-label="Изучено">${ICONS.check}</span>` : ''}
          </a>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;

    const total = topics.length;
    const doneCount = topics.filter(t => done.has(t.id)).length;
    document.getElementById('progressCount').textContent = `${doneCount} из ${total}`;
    document.getElementById('progressFill').style.transform = `scaleX(${total ? doneCount / total : 0})`;
  }

  function renderHome() {
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);
    const doneCount = topics.filter(t => done.has(t.id)).length;
    const totalQuiz = topics.reduce((sum, t) => sum + (t.quiz ? t.quiz.length : 0), 0);
    const nextTopic = topics.find(t => !done.has(t.id)) || topics[0];

    const ctaLabel = doneCount === 0
      ? `Начать с темы «${nextTopic.title}»`
      : doneCount === topics.length
        ? 'Повторить курс с начала'
        : `Продолжить: «${nextTopic.title}»`;

    document.title = 'Справочник по русскому языку — 11 класс';
    document.getElementById('breadcrumb').innerHTML = `<strong>Все темы курса</strong>`;
    document.getElementById('recallBtn').style.display = 'none';
    document.body.classList.remove('recall-mode');
    document.getElementById('recallBtn').classList.remove('btn-active');

    const categories = [...grouped.keys()];
    if (activeCategoryFilter !== 'ALL' && !grouped.has(activeCategoryFilter)) {
      activeCategoryFilter = 'ALL';
    }

    const filterHtml = `
      <div class="filter-strip" role="tablist" aria-label="Фильтр по разделам">
        <button type="button" role="tab" aria-selected="${activeCategoryFilter === 'ALL'}" class="filter-pill ${activeCategoryFilter === 'ALL' ? 'active' : ''}" data-cat="ALL">Все разделы (${topics.length})</button>
        ${categories.map(cat => `
          <button type="button" role="tab" aria-selected="${activeCategoryFilter === cat}" class="filter-pill ${activeCategoryFilter === cat ? 'active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
        `).join('')}
      </div>
    `;

    let sectionsHtml = '';
    grouped.forEach((items, cat) => {
      if (activeCategoryFilter !== 'ALL' && activeCategoryFilter !== cat) return;
      sectionsHtml += `
        <section class="catalog-section">
          <div class="catalog-section-head">
            <h2>${escapeHtml(cat)}</h2>
            <span class="catalog-count">${items.length} ${items.length === 1 ? 'тема' : items.length < 5 ? 'темы' : 'тем'}</span>
          </div>
          <div class="topic-list">
            ${items.map(t => {
              const isDone = done.has(t.id);
              return `
                <a class="topic-row-card" href="#${encodeURIComponent(t.id)}">
                  <div class="topic-row-top">
                    <span class="topic-row-title">${escapeHtml(t.title)}</span>
                    ${isDone ? `<span class="status-pill-done">${ICONS.check}<span>Изучено</span></span>` : ''}
                  </div>
                  <p class="topic-row-summary">${escapeHtml(t.summary || '')}</p>
                  <div class="topic-row-meta">
                    <span>Разделов: ${(t.sections || []).length}</span>
                    <span>Вопросов: ${(t.quiz || []).length}</span>
                  </div>
                </a>`;
            }).join('')}
          </div>
        </section>
      `;
    });

    document.getElementById('app').innerHTML = `
      <section class="home-header">
        <h1>Справочник по русскому языку</h1>
        <p class="home-lead">Конспекты, таблицы, исключения и самопроверка за курс 11 класса. Выбери раздел ниже или нажми <code>/</code> для быстрого поиска по правилам.</p>
        <div class="home-cta-row">
          ${nextTopic ? `<a class="btn btn-primary" href="#${encodeURIComponent(nextTopic.id)}">${escapeHtml(ctaLabel)}</a>` : ''}
        </div>
        <div class="home-summary-bar" aria-label="Статистика справочника">
          <div class="summary-item"><span class="summary-value">${topics.length}</span><span class="summary-label">тем в базе</span></div>
          <div class="summary-item"><span class="summary-value">${grouped.size}</span><span class="summary-label">разделов программы</span></div>
          <div class="summary-item"><span class="summary-value">${totalQuiz}</span><span class="summary-label">вопросов самопроверки</span></div>
          <div class="summary-item"><span class="summary-value">${doneCount} / ${topics.length}</span><span class="summary-label">отмечено изученными</span></div>
        </div>
      </section>
      ${filterHtml}
      ${sectionsHtml}
    `;

    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeCategoryFilter = pill.getAttribute('data-cat');
        renderHome();
      });
    });

    const bar = document.getElementById('readProgressBar');
    if (bar) bar.style.transform = 'scaleX(0)';
  }

  function renderTopic(topicId) {
    const topics = getSortedTopics();
    const idx = topics.findIndex(t => t.id === topicId);
    if (idx === -1) {
      renderHome();
      return;
    }

    const topic = topics[idx];
    const done = getDoneSet();
    const isDone = done.has(topic.id);

    document.title = `${topic.title} — Русский язык, 11 класс`;
    document.getElementById('breadcrumb').innerHTML =
      `<a href="#home">Все темы</a><span class="crumb-sep" aria-hidden="true">/</span><span>${escapeHtml(topic.category || 'Правила')}</span><span class="crumb-sep" aria-hidden="true">/</span><strong>${escapeHtml(topic.title)}</strong>`;
    document.getElementById('recallBtn').style.display = 'inline-flex';

    const tocEntries = (topic.sections || []).map(s => ({
      id: `sec-${s.id}`,
      label: s.shortTitle || s.title
    }));
    if (topic.quiz && topic.quiz.length) {
      tocEntries.push({ id: 'sec-quiz', label: 'Быстрая самопроверка' });
    }

    const tocDesktopHtml = `
      <aside class="toc-aside" aria-label="Оглавление конспекта">
        <div class="toc-heading">На этой странице</div>
        <ul class="toc-list">
          ${tocEntries.map(item => `<li><a href="javascript:void(0)" data-scroll="${item.id}">${escapeHtml(item.label)}</a></li>`).join('')}
        </ul>
      </aside>
    `;

    const tocMobileHtml = `
      <details class="mobile-toc">
        <summary><span>Содержание конспекта (${tocEntries.length})</span>${ICONS.chevDown}</summary>
        <div class="mobile-toc-list">
          ${tocEntries.map(item => `<a href="javascript:void(0)" data-scroll="${item.id}">${escapeHtml(item.label)}</a>`).join('')}
        </div>
      </details>
    `;

    const sectionsHtml = (topic.sections || []).map(s => `
      <section class="doc-section" id="sec-${s.id}">
        <h2>${escapeHtml(s.title)}</h2>
        ${s.html}
      </section>
    `).join('');

    const quizHtml = (topic.quiz && topic.quiz.length) ? `
      <section class="doc-section" id="sec-quiz">
        <div class="quiz-head">
          <h2>Быстрая самопроверка</h2>
          <button type="button" class="btn" id="toggleAllQuizBtn">Раскрыть все</button>
        </div>
        ${topic.quiz.map((item, i) => `
          <details class="quiz-item">
            <summary>${i + 1}. ${item.q}</summary>
            <div class="quiz-answer">${item.a}</div>
          </details>
        `).join('')}
      </section>
    ` : '';

    const prevTopic = idx > 0 ? topics[idx - 1] : null;
    const nextTopic = idx < topics.length - 1 ? topics[idx + 1] : null;
    const footerNav = (prevTopic || nextTopic) ? `
      <nav class="topic-footer-nav" aria-label="Переход между темами">
        ${prevTopic ? `<a class="pager-link prev" href="#${encodeURIComponent(prevTopic.id)}"><span class="pager-dir">${ICONS.chevLeft}<span>Предыдущая тема</span></span><span class="pager-title">${escapeHtml(prevTopic.title)}</span></a>` : '<div></div>'}
        ${nextTopic ? `<a class="pager-link next" href="#${encodeURIComponent(nextTopic.id)}"><span class="pager-dir"><span>Следующая тема</span>${ICONS.chevRight}</span><span class="pager-title">${escapeHtml(nextTopic.title)}</span></a>` : ''}
      </nav>
    ` : '';

    document.getElementById('app').innerHTML = `
      <div class="reading-grid">
        <article class="article-col">
          <div class="recall-banner" role="status">
            <span><strong>Режим повторения включён:</strong> ключевые правила, примеры и окончания скрыты. Нажимай на скрытые фрагменты, чтобы проверить себя.</span>
            <button type="button" class="btn" id="revealAllBtn">Показать всё</button>
          </div>

          <header class="topic-header">
            <div class="topic-header-top">
              <h1>${escapeHtml(topic.title)}</h1>
              <button type="button" class="btn ${isDone ? 'btn-done' : ''}" id="toggleDoneBtn">
                ${isDone ? `${ICONS.check}<span>Изучено</span>` : 'Отметить изученной'}
              </button>
            </div>
            ${topic.definitionHtml ? `<p class="definition-box">${topic.definitionHtml}</p>` : ''}
          </header>

          ${tocMobileHtml}
          ${sectionsHtml}
          ${quizHtml}
          ${footerNav}
        </article>
        ${tocDesktopHtml}
      </div>
    `;

    document.querySelectorAll('a[data-scroll]').forEach(a => {
      a.addEventListener('click', () => {
        const el = document.getElementById(a.getAttribute('data-scroll'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const mob = a.closest('details.mobile-toc');
        if (mob) mob.open = false;
      });
    });

    const doneBtn = document.getElementById('toggleDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        const set = getDoneSet();
        if (set.has(topic.id)) set.delete(topic.id);
        else set.add(topic.id);
        saveDoneSet(set);
        renderSidebar(topic.id);
        renderTopic(topic.id);
      });
    }

    const revealAllBtn = document.getElementById('revealAllBtn');
    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        const hidden = [...document.querySelectorAll('.recall')];
        const anyHidden = hidden.some(el => !el.classList.contains('revealed'));
        hidden.forEach(el => el.classList.toggle('revealed', anyHidden));
        revealAllBtn.textContent = anyHidden ? 'Скрыть обратно' : 'Показать всё';
      });
    }

    const toggleQuizBtn = document.getElementById('toggleAllQuizBtn');
    if (toggleQuizBtn) {
      toggleQuizBtn.addEventListener('click', () => {
        const items = [...document.querySelectorAll('.quiz-item')];
        const anyClosed = items.some(d => !d.open);
        items.forEach(d => { d.open = anyClosed; });
        toggleQuizBtn.textContent = anyClosed ? 'Свернуть все' : 'Раскрыть все';
      });
    }

    wrapTables();
    setupScrollSpy();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      route();
      return;
    }

    const topics = getSortedTopics();
    const matches = [];

    topics.forEach(t => {
      const fullText = [
        t.title,
        t.category || '',
        t.summary || '',
        stripHtml(t.definitionHtml || ''),
        ...(t.tags || []),
        ...(t.sections || []).map(s => s.title + ' ' + stripHtml(s.html))
      ].join(' — ');

      const lower = fullText.toLowerCase();
      const pos = lower.indexOf(q);
      if (pos !== -1) {
        const start = Math.max(0, pos - 70);
        const end = Math.min(fullText.length, pos + q.length + 120);
        let snippet = (start > 0 ? '…' : '') + escapeHtml(fullText.slice(start, end)) + (end < fullText.length ? '…' : '');
        const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        snippet = snippet.replace(re, '<mark>$1</mark>');
        matches.push({ topic: t, snippet });
      }
    });

    document.getElementById('breadcrumb').innerHTML = `<strong>Поиск: «${escapeHtml(query)}»</strong>`;
    document.getElementById('recallBtn').style.display = 'none';

    const listHtml = matches.length
      ? matches.map(m => `
          <a class="search-result-item" href="#${encodeURIComponent(m.topic.id)}">
            <div class="search-result-cat">${escapeHtml(m.topic.category || 'Правила')}</div>
            <div class="search-result-title">${escapeHtml(m.topic.title)}</div>
            <p class="search-result-snippet">${m.snippet}</p>
          </a>`).join('')
      : `<div class="empty-state">
           <h3>Ничего не нашлось по запросу «${escapeHtml(query)}»</h3>
           <p>Попробуй ввести корень правила, часть речи или пример (например: «причастие», «вследствие», «чередование», «тире»).</p>
           <button type="button" class="btn" id="emptyResetBtn">Вернуться к темам</button>
         </div>`;

    document.getElementById('app').innerHTML = `
      <div class="search-results-head">
        <h2>Результаты поиска (${matches.length})</h2>
        <button type="button" class="btn" id="clearSearchBtn">Сбросить поиск</button>
      </div>
      ${listHtml}
    `;

    const clear = () => {
      document.getElementById('searchInput').value = '';
      route();
    };
    document.getElementById('clearSearchBtn').addEventListener('click', clear);
    const emptyReset = document.getElementById('emptyResetBtn');
    if (emptyReset) emptyReset.addEventListener('click', clear);
  }

  function route() {
    const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (!hash || hash === 'home') {
      renderSidebar(null);
      renderHome();
    } else {
      renderSidebar(hash);
      renderTopic(hash);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initFontScale();
    initRecall();
    initDrawer();
    initScrollEnhancements();
    initKeyboardShortcuts();

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim()) renderSearch(searchInput.value);
      else route();
    });

    window.addEventListener('hashchange', () => {
      searchInput.value = '';
      route();
    });

    route();
  });
})();
