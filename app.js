window.TOPICS = window.TOPICS || [];
window.registerTopic = function (topic) {
  window.TOPICS.push(topic);
};

(function () {
  const STORAGE_MODE = 'ru-almanac-mode';
  const STORAGE_DONE = 'ru-rules-done';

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
    return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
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

    function isCurrentlyDark() {
      const explicit = document.documentElement.dataset.mode;
      if (explicit) return explicit === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function syncLabel() {
      btn.textContent = isCurrentlyDark() ? 'Светлая' : 'Тёмная';
      btn.setAttribute('aria-label', isCurrentlyDark() ? 'Переключить на светлую тему' : 'Переключить на тёмную тему');
    }

    syncLabel();
    btn.addEventListener('click', () => {
      const next = isCurrentlyDark() ? 'light' : 'dark';
      document.documentElement.dataset.mode = next;
      localStorage.setItem(STORAGE_MODE, next);
      syncLabel();
    });
  }

  function initRecall() {
    const btn = document.getElementById('recallBtn');
    btn.addEventListener('click', () => {
      const active = document.body.classList.toggle('recall-mode');
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
      document.querySelectorAll('.recall.revealed').forEach(el => el.classList.remove('revealed'));
    });

    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      const target = e.target.closest('.recall');
      if (target) target.classList.toggle('revealed');
    });
  }

  function initMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');

    function close() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.classList.remove('drawer-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', () => {
      const opened = sidebar.classList.toggle('open');
      overlay.classList.toggle('open', opened);
      document.body.classList.toggle('drawer-open', opened);
      menuBtn.setAttribute('aria-expanded', String(opened));
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) close();
    });
  }

  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        btn.classList.toggle('visible', window.scrollY > 420);
        ticking = false;
      });
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  function renderSidebar(activeId) {
    const nav = document.getElementById('sidebarNav');
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);

    let html = `<a href="#home" class="nav-home ${!activeId ? 'active' : ''}"><span>Оглавление</span><span class="nav-num">${pad2(topics.length)}</span></a>`;
    let globalIdx = 1;

    grouped.forEach((items, cat) => {
      html += `<div class="nav-category"><div class="nav-cat-title">${escapeHtml(cat)}</div>`;
      items.forEach(t => {
        const isActive = t.id === activeId;
        const isDone = done.has(t.id);
        const num = pad2(globalIdx++);
        html += `
          <a href="#${encodeURIComponent(t.id)}" class="nav-item ${isActive ? 'active' : ''}">
            <span class="nav-item-label">
              <span class="nav-num">${num}</span>
              <span>${escapeHtml(t.title)}</span>
            </span>
            ${isDone ? '<span class="nav-check" aria-label="Изучено">OK</span>' : ''}
          </a>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;

    const total = topics.length;
    const doneCount = topics.filter(t => done.has(t.id)).length;
    const ratio = total ? doneCount / total : 0;
    document.getElementById('progressText').textContent = 'Изучено';
    document.getElementById('progressNum').textContent = `${doneCount} / ${total}`;
    document.getElementById('progressFill').style.transform = `scaleX(${ratio})`;
  }

  function renderHome() {
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);
    const doneCount = topics.filter(t => done.has(t.id)).length;
    const totalQuiz = topics.reduce((acc, t) => acc + (t.quiz ? t.quiz.length : 0), 0);

    // Find next unstudied topic for the primary action
    const nextTopic = topics.find(t => !done.has(t.id)) || topics[0];
    const primaryLabel = doneCount === 0
      ? 'Начать с первой темы'
      : doneCount === topics.length
        ? 'Повторить с начала'
        : `Продолжить: ${nextTopic.title}`;

    document.getElementById('breadcrumb').innerHTML = `<strong>Оглавление</strong>`;
    document.getElementById('recallBtn').style.display = 'none';
    document.body.classList.remove('recall-mode');
    document.getElementById('recallBtn').classList.remove('active');

    // Quick preview sheet in the hero (first 8 topics in tabular Almanac register)
    const previewRows = topics.slice(0, 8).map((t, i) => `
      <tr>
        <td class="col-num">${pad2(i + 1)}</td>
        <td><a class="index-link" href="#${encodeURIComponent(t.id)}">${escapeHtml(t.title)}</a></td>
        <td class="col-right">${done.has(t.id) ? '<span class="state-tag">изучено</span>' : `${(t.sections || []).length} разд.`}</td>
      </tr>
    `).join('');

    // Full catalog grouped by category as printed Almanac tables
    let globalIdx = 1;
    let catalogHtml = '';
    grouped.forEach((items, cat) => {
      const rows = items.map(t => {
        const num = pad2(globalIdx++);
        const isDone = done.has(t.id);
        return `
          <tr>
            <td class="col-num">${num}</td>
            <td>
              <a class="index-link" href="#${encodeURIComponent(t.id)}">${escapeHtml(t.title)}</a>
              <span class="index-summary">${escapeHtml(t.summary || '')}</span>
            </td>
            <td class="col-right col-hide-sm">${(t.sections || []).length} разд.</td>
            <td class="col-right col-hide-sm">${(t.quiz || []).length} вопр.</td>
            <td class="col-right">${isDone ? '<span class="state-tag">изучено</span>' : '—'}</td>
          </tr>
        `;
      }).join('');

      catalogHtml += `
        <section class="cat-block">
          <div class="cat-block-head">
            <h2>${escapeHtml(cat)}</h2>
            <span class="cat-count">${items.length} тем</span>
          </div>
          <div class="sheet" style="border-top: none; padding-top: var(--space-sm);">
            <table class="index-table">
              <thead>
                <tr>
                  <th style="width: 44px;">№</th>
                  <th>Тема и содержание</th>
                  <th class="col-hide-sm" style="text-align: right;">Блоки</th>
                  <th class="col-hide-sm" style="text-align: right;">Тест</th>
                  <th style="text-align: right;">Статус</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </section>
      `;
    });

    document.getElementById('app').innerHTML = `
      <section class="home-stage">
        <div class="home-lead">
          <h1>Справочник по русскому языку</h1>
          <p>Полный курс правил, таблиц и исключений 11 класса для быстрого чтения и проверки памяти.</p>
          <div class="home-actions">
            ${nextTopic ? `<a class="btn btn--primary" href="#${encodeURIComponent(nextTopic.id)}">${escapeHtml(primaryLabel)}</a>` : ''}
            <button type="button" class="btn btn--secondary" id="jumpCatalogBtn">Ко всему оглавлению</button>
          </div>
        </div>

        <div class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">Первые разделы курса</h2>
            <span class="sheet-meta">11 класс</span>
          </div>
          <table class="index-table">
            <thead>
              <tr>
                <th>№</th>
                <th>Тема</th>
                <th style="text-align: right;">Объём</th>
              </tr>
            </thead>
            <tbody>${previewRows}</tbody>
          </table>
        </div>
      </section>

      <section class="band--ink" aria-label="Сводка по базе правил">
        <div class="ledger-grid">
          <div class="ledger-cell">
            <div class="ledger-num">${topics.length}</div>
            <div class="ledger-label">Тем в справочнике</div>
          </div>
          <div class="ledger-cell">
            <div class="ledger-num">${grouped.size}</div>
            <div class="ledger-label">Разделов программы</div>
          </div>
          <div class="ledger-cell">
            <div class="ledger-num">${totalQuiz}</div>
            <div class="ledger-label">Вопросов самопроверки</div>
          </div>
          <div class="ledger-cell">
            <div class="ledger-num">${doneCount}/${topics.length}</div>
            <div class="ledger-label">Отмечено изученными</div>
          </div>
        </div>
      </section>

      <div id="fullCatalog">${catalogHtml}</div>
    `;

    const jumpBtn = document.getElementById('jumpCatalogBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        document.getElementById('fullCatalog').scrollIntoView({ behavior: 'smooth' });
      });
    }
    wrapTables();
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

    document.getElementById('breadcrumb').innerHTML =
      `<a href="#home">Оглавление</a> / ${escapeHtml(topic.category || 'Правила')} / <strong>${escapeHtml(topic.title)}</strong>`;
    document.getElementById('recallBtn').style.display = 'inline-flex';

    const tocHtml = (topic.sections || []).map((s, i) =>
      `<a href="javascript:void(0)" data-scroll="sec-${s.id}"><span class="toc-num">${pad2(i + 1)}</span><span>${escapeHtml(s.shortTitle || s.title)}</span></a>`
    ).join('') + (topic.quiz && topic.quiz.length
      ? `<a href="javascript:void(0)" data-scroll="sec-quiz"><span class="toc-num">${pad2((topic.sections || []).length + 1)}</span><span>Самопроверка</span></a>`
      : '');

    const sectionsHtml = (topic.sections || []).map((s, i) => `
      <section class="card" id="sec-${s.id}">
        <h2><span class="section-num">${pad2(i + 1)}</span><span>${escapeHtml(s.title)}</span></h2>
        ${s.html}
      </section>
    `).join('');

    const quizHtml = (topic.quiz && topic.quiz.length) ? `
      <section class="card" id="sec-quiz">
        <h2><span class="section-num">${pad2((topic.sections || []).length + 1)}</span><span>Быстрая самопроверка</span></h2>
        ${topic.quiz.map((item, i) => `
          <details>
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
        ${prevTopic ? `<a class="nav-card-btn prev" href="#${encodeURIComponent(prevTopic.id)}"><small>Предыдущая тема</small><strong>${escapeHtml(prevTopic.title)}</strong></a>` : '<div></div>'}
        ${nextTopic ? `<a class="nav-card-btn next" href="#${encodeURIComponent(nextTopic.id)}"><small>Следующая тема</small><strong>${escapeHtml(nextTopic.title)}</strong></a>` : ''}
      </nav>
    ` : '';

    document.getElementById('app').innerHTML = `
      <div class="recall-banner" role="status">
        <strong>Режим повторения включён:</strong> ключевые слова, примеры и окончания скрыты. Вспомни ответ и нажми на скрытый фрагмент, чтобы открыть его.
      </div>

      <section class="topic-hero">
        <div class="topic-hero-top">
          <div>
            <div class="topic-meta-line">Тема ${pad2(idx + 1)} из ${pad2(topics.length)}, ${escapeHtml(topic.category || 'Правила')}</div>
            <h1>${escapeHtml(topic.title)}</h1>
          </div>
          <button type="button" class="btn ${isDone ? 'btn-done' : ''}" id="toggleDoneBtn">
            ${isDone ? 'Изучено' : 'Отметить изученной'}
          </button>
        </div>
        ${topic.definitionHtml ? `<p class="definition">${topic.definitionHtml}</p>` : ''}
      </section>

      <nav class="toc-pills" aria-label="Разделы темы">${tocHtml}</nav>

      ${sectionsHtml}
      ${quizHtml}
      ${footerNav}
    `;

    document.querySelectorAll('.toc-pills a[data-scroll]').forEach(a => {
      a.addEventListener('click', () => {
        const el = document.getElementById(a.getAttribute('data-scroll'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.getElementById('toggleDoneBtn').addEventListener('click', () => {
      const set = getDoneSet();
      if (set.has(topic.id)) set.delete(topic.id);
      else set.add(topic.id);
      saveDoneSet(set);
      renderSidebar(topic.id);
      renderTopic(topic.id);
    });

    wrapTables();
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
        const start = Math.max(0, pos - 65);
        const end = Math.min(fullText.length, pos + q.length + 115);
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
          <a class="search-result-card" href="#${encodeURIComponent(m.topic.id)}">
            <div class="search-result-cat">${escapeHtml(m.topic.category || 'Правила')}</div>
            <div class="search-result-title">${escapeHtml(m.topic.title)}</div>
            <p class="search-result-snippet">${m.snippet}</p>
          </a>`).join('')
      : `<div class="sheet"><p style="margin:0; color: var(--color-muted);">По запросу «${escapeHtml(query)}» совпадений не найдено.</p></div>`;

    document.getElementById('app').innerHTML = `
      <div class="search-results-header">
        <h2 style="margin:0;">Результаты поиска (${matches.length})</h2>
        <button type="button" class="btn" id="clearSearchBtn">Сбросить</button>
      </div>
      ${listHtml}
    `;

    document.getElementById('clearSearchBtn').addEventListener('click', () => {
      const input = document.getElementById('searchInput');
      input.value = '';
      route();
    });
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
    initRecall();
    initMobileSidebar();
    initBackToTop();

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
