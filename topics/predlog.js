window.registerTopic({
  id: 'predlog',
  order: 110,
  category: 'Служебные части речи',
  title: 'Предлог',
  sourceNote: 'стр. 52–54',
  summary: 'Строение, производные и непроизводные предлоги, 8 разрядов по значению, управление падежами, правописание и нормы речи.',
  tags: ['предлог', 'служебные части речи', 'падежи', 'слитно', 'раздельно', 'дефис', 'вследствие', 'благодаря', 'в течение'],
  definitionHtml: '<strong>Предлог</strong> — это служебная часть речи, которая выражает <span class="recall">зависимость одного слова от другого</span>.',
  sections: [
    {
      id: 'structure',
      shortTitle: 'Строение',
      title: 'Разряды предлогов по строению (составу)',
      html: `
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">Простые</div>
            <p>Состоят из <strong>одного</strong> слова.</p>
            <div class="chips">
              <span class="chip recall">в</span>
              <span class="chip recall">на</span>
              <span class="chip recall">впереди</span>
              <span class="chip recall">перед</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Составные</div>
            <p>Состоят из <strong>двух или более</strong> слов.</p>
            <div class="chips">
              <span class="chip recall">по причине</span>
              <span class="chip recall">в связи с</span>
              <span class="chip recall">в продолжение</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Сложные</div>
            <p>Пишутся через <strong>дефис</strong>.</p>
            <div class="chips">
              <span class="chip recall">из-за</span>
              <span class="chip recall">из-под</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'origin',
      shortTitle: 'Происхождение',
      title: 'Производные и непроизводные предлоги',
      html: `
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Непроизводные</div>
            <p>Не образованы ни от каких других частей речи.</p>
            <div class="chips">
              <span class="chip recall">с</span>
              <span class="chip recall">от</span>
              <span class="chip recall">под</span>
              <span class="chip recall">из-за</span>
              <span class="chip recall">через</span>
              <span class="chip recall">между</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Производные</div>
            <p>Образованы от самостоятельных частей речи, которые потеряли своё лексическое и грамматическое значение.</p>
            <div class="chips">
              <span class="chip recall">в течение</span>
              <span class="chip recall">около</span>
              <span class="chip recall">впереди</span>
              <span class="chip recall">благодаря</span>
            </div>
          </div>
        </div>

        <h3>От чего чаще всего образуются производные предлоги?</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 34%;">Исходная часть речи</th>
              <th>Примеры предлогов</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Существительные</strong> (с предлогом и без)</td>
              <td><span class="recall">в течение, насчёт, путём, в продолжение, по причине</span></td>
            </tr>
            <tr>
              <td><strong>Деепричастия</strong></td>
              <td><span class="recall">спустя, несмотря на, благодаря</span></td>
            </tr>
            <tr>
              <td><strong>Наречия</strong></td>
              <td><span class="recall">около, возле, вдали, впереди</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'meaning',
      shortTitle: 'Значение',
      title: 'Однозначные, многозначные и разряды по значению',
      html: `
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Однозначные</div>
            <p>Употребляются с <strong>одним падежом</strong> и в <strong>одном значении</strong>.</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>в течение</strong> — только с <span class="recall">Р. п.</span>, обозначает <span class="recall">время</span></li>
              <li><strong>благодаря</strong> — только с <span class="recall">Д. п.</span>, обозначает <span class="recall">причину</span></li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Многозначные</div>
            <p>Употребляются в <strong>разных значениях</strong> и с разными падежами.</p>
            <div class="chips">
              <span class="chip recall">в</span>
              <span class="chip recall">на</span>
              <span class="chip recall">за</span>
              <span class="chip recall">из-за</span>
              <span class="chip recall">по</span>
            </div>
            <p style="margin-top: 8px; margin-bottom: 0; font-size: 12.5px;"><em>Примечание:</em> «из-за» всегда с Р. п., но имеет несколько значений (пространственное и причинное).</p>
          </div>
        </div>

        <h3>Классификация предлогов по значению (8 разрядов)</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 44px;">№</th>
              <th style="width: 34%;">Разряд</th>
              <th>Примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Пространственные</strong></td><td><span class="recall">в, на, за, над, под</span></td></tr>
            <tr><td>2</td><td><strong>Временны́е</strong></td><td><span class="recall">через, к, между, в, около, в течение</span></td></tr>
            <tr><td>3</td><td><strong>Целевые</strong></td><td><span class="recall">для, ради, на, к, за</span></td></tr>
            <tr><td>4</td><td><strong>Причинные</strong></td><td><span class="recall">из-за, от, по причине, благодаря</span></td></tr>
            <tr><td>5</td><td><strong>Сравнительные (сравнения)</strong></td><td><span class="recall">наподобие, против, подобно</span></td></tr>
            <tr><td>6</td><td><strong>Уступительные</strong></td><td><span class="recall">наперекор, вопреки</span></td></tr>
            <tr><td>7</td><td><strong>Изъяснительные</strong></td><td><span class="recall">под, о, про</span></td></tr>
            <tr><td>8</td><td><strong>Образа действия</strong></td><td><span class="recall">на, по, с, без</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'cases',
      shortTitle: 'Падежи',
      title: 'Употребление предлогов с падежами',
      html: `
        <h3>С одним падежом</h3>
        <table>
          <tbody>
            <tr>
              <td style="width: 175px;"><span class="case-badge">Родительный (Р. п.)</span></td>
              <td><span class="recall">без, до, из, от, у, для, ради, возле, около, в течение, в продолжение, вследствие</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Дательный (Д. п.)</span></td>
              <td><span class="recall">к (ко), благодаря, вопреки, наперекор, согласно, навстречу, вслед</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Винительный (В. п.)</span></td>
              <td><span class="recall">про, через, сквозь, включая, спустя, несмотря на</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Творительный (Т. п.)</span></td>
              <td><span class="recall">над (надо), перед (предо), в связи с</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Предложный (П. п.)</span></td>
              <td><span class="recall">при</span></td>
            </tr>
          </tbody>
        </table>

        <h3>С двумя падежами</h3>
        <table>
          <tbody>
            <tr>
              <td style="width: 175px;"><span class="case-badge">В. п. и П. п.</span></td>
              <td><span class="recall">в (во), на, о (об, обо)</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Р. п. и Т. п.</span></td>
              <td><span class="recall">между</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">В. п. и Т. п.</span></td>
              <td><span class="recall">за, под</span></td>
            </tr>
          </tbody>
        </table>

        <h3>С тремя падежами</h3>
        <table>
          <tbody>
            <tr>
              <td style="width: 175px;"><span class="case-badge">В. п., Д. п., П. п.</span></td>
              <td><span class="recall">по</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">Р. п., В. п., Т. п.</span></td>
              <td><span class="recall">с (со)</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Правописание',
      title: 'Правописание предлогов',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">Пишутся слитно (11)</div>
            <div class="chips">
              <span class="chip recall">ввиду</span>
              <span class="chip recall">вместо</span>
              <span class="chip recall">внутри</span>
              <span class="chip recall">вопреки</span>
              <span class="chip recall">вроде</span>
              <span class="chip recall">вследствие</span>
              <span class="chip recall">навстречу</span>
              <span class="chip recall">наперекор</span>
              <span class="chip recall">наподобие</span>
              <span class="chip recall">насчёт</span>
              <span class="chip recall">сверх</span>
            </div>
          </div>

          <div class="box-purple">
            <div class="box-title">Пишутся через дефис (2)</div>
            <div class="chips" style="margin-bottom: 10px;">
              <span class="chip recall">из-за</span>
              <span class="chip recall">из-под</span>
            </div>
            <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);">
              Это <strong>сложные</strong> непроизводные предлоги — всегда пишутся через дефис.
            </p>
          </div>
        </div>

        <div class="box-blue">
          <div class="box-title">Пишутся раздельно (19 — сгруппированы для удобства)</div>
          <div class="group-row">
            <span class="group-label">Начинаются на «в ...» (13):</span>
            <div class="chips">
              <span class="chip recall">в виде</span>
              <span class="chip recall">в деле</span>
              <span class="chip recall">в заключение</span>
              <span class="chip recall">в меру</span>
              <span class="chip recall">в области</span>
              <span class="chip recall">в отличие</span>
              <span class="chip recall">в отношении</span>
              <span class="chip recall">в продолжение</span>
              <span class="chip recall">в связи</span>
              <span class="chip recall">в силу</span>
              <span class="chip recall">в смысле</span>
              <span class="chip recall">в течение</span>
              <span class="chip recall">в целях</span>
            </div>
          </div>
          <div class="group-row">
            <span class="group-label">Начинаются на «по ...» (3):</span>
            <div class="chips">
              <span class="chip recall">по мере</span>
              <span class="chip recall">по поводу</span>
              <span class="chip recall">по причине</span>
            </div>
          </div>
          <div class="group-row">
            <span class="group-label">Начинаются на «за ...» и другие (3):</span>
            <div class="chips">
              <span class="chip recall">за исключением</span>
              <span class="chip recall">за счёт</span>
              <span class="chip recall">несмотря на</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'norms',
      shortTitle: 'Как говорить',
      title: 'Как правильно говорить! (Нормы речи)',
      html: `
        <h3>Запомни падежи и окончания</h3>
        <ul class="norms-list">
          <li>скучаю <span class="hl recall">по вас</span></li>
          <li>ударило <span class="hl recall">по нас</span></li>
          <li>по истечени<span class="hl recall">и</span> срока</li>
          <li>по окончани<span class="hl recall">и</span> школы</li>
          <li>по прибыти<span class="hl recall">и</span> в город</li>
          <li>по скольк<span class="hl recall">у</span> голов</li>
          <li>по нескольк<span class="hl recall">у</span> книг</li>
        </ul>

        <h3>Парные предлоги (соответствие «куда ↔ откуда»)</h3>
        <div class="grid-2">
          <div class="pair-row">
            <span class="pair-formula">в ↔ из</span>
            <span class="pair-example"><strong>в</strong> школу ↔ <strong class="recall">из</strong> школы</span>
          </div>
          <div class="pair-row">
            <span class="pair-formula">на ↔ с</span>
            <span class="pair-example"><strong>на</strong> базар ↔ <strong class="recall">с</strong> базара</span>
          </div>
        </div>
      `
    },
    {
      id: 'homonyms',
      shortTitle: 'Отличие',
      title: 'Как отличать предлог от самостоятельных частей речи',
      html: `
        <h3>Пара 1: «в следствии» vs «вследствие»</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-self">Предлог + существительное</span>
            <p class="sentence"><strong>В следстви<span class="hl recall">и</span></strong> было много ошибок.</p>
            <p class="explain">Отвечает на вопрос <em>в чём?</em> (расследование). Пишется <strong>раздельно</strong>, на конце <strong>-и</strong>.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-prep">Производный предлог</span>
            <p class="sentence"><strong>Вследстви<span class="hl recall">е</span></strong> дождей дороги размыты.</p>
            <p class="explain">Можно заменить на <em>из-за</em>. Пишется <strong>слитно</strong>, на конце <strong>-е</strong>.</p>
          </div>
        </div>

        <h3>Пара 2: «благодаря» (предлог) vs «благодаря» (деепричастие)</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-prep">Производный предлог</span>
            <p class="sentence"><strong>Благодаря</strong> отцу я многого добился.</p>
            <p class="explain">Требует <strong>Д. п.</strong> (<em>кому?</em> отцу). Указывает на причину (= <em>из-за / по причине</em>).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-self">Деепричастие</span>
            <p class="sentence"><strong>Благодаря</strong> отца, не забывай о матери.</p>
            <p class="explain">Требует <strong>В. п.</strong> (<em>кого?</em> отца). Обозначает действие (= <em>когда благодаришь отца</em>).</p>
          </div>
        </div>

        <div class="callout callout-amber">
          <strong class="label">Важная пометка по тетради (стр. 54):</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li>В примере <em>«<strong>Вследствие</strong> дождей дороги размыты»</em> предлог пишется <strong>слитно</strong> (в тетради случайно написано раздельно).</li>
            <li>В паре с <em>«благодаря»</em> предлог стоит в предложении <em>«Благодаря отцу я многого добился»</em>, а в <em>«Благодаря отца, не забывай о матери»</em> — это <strong>деепричастие</strong>.</li>
          </ul>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'С какими падежами употребляются предлоги «по» и «с (со)»?',
      a: '<strong>по</strong> — В. п., Д. п., П. п.<br><strong>с (со)</strong> — Р. п., В. п., Т. п.'
    },
    {
      q: 'Какие предлоги употребляются только с Дательным падежом?',
      a: '<em>к (ко), благодаря, вопреки, наперекор, согласно, навстречу, вслед</em>.'
    },
    {
      q: 'Как пишутся: (в)следствие, (в)течение, (в)виду, (в)продолжение, (на)счёт, (в)заключение?',
      a: '<strong>Слитно:</strong> <em>вследствие, ввиду, насчёт</em>.<br><strong>Раздельно:</strong> <em>в течение, в продолжение, в заключение</em>.'
    },
    {
      q: 'Как сказать правильно: «по окончанию» или «по окончании»? «с школы» или «из школы»?',
      a: 'Правильно: <strong>по окончании</strong> школы (П. п., на конце <strong>-и</strong>).<br>Правильно: <strong>в</strong> школу ↔ <strong>из</strong> школы (а <strong>на</strong> базар ↔ <strong>с</strong> базара).'
    },
    {
      q: 'Где «благодаря» — предлог, а где — деепричастие?',
      a: '<em>Благодаря отцу (Д. п.) я многого добился</em> — <strong>предлог</strong>.<br><em>Благодаря отца (В. п.), не забывай о матери</em> — <strong>деепричастие</strong> (= когда благодаришь).'
    }
  ]
});
