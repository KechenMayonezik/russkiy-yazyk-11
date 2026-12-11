window.registerTopic({
  id: 'soyuz',
  order: 120,
  category: 'Служебные части речи',
  title: 'Союз',
  sourceNote: 'стр. 55–57',
  summary: 'Состав, происхождение и употребление союзов, сочинительные (3 группы) и подчинительные (8 групп), слитное и раздельное написание, «во что бы то ни стало», 3 способа отличить союз от местоимений и наречий.',
  tags: ['союз', 'служебные части речи', 'простые', 'составные', 'производные', 'непроизводные', 'одиночные', 'повторяющиеся', 'двойные', 'сочинительные', 'подчинительные', 'слитно', 'раздельно', 'во что бы то ни стало', 'чтобы', 'также', 'тоже', 'зато', 'причём', 'притом', 'итак', 'почему', 'потому'],
  definitionHtml: '<strong>Союз</strong> — это служебная часть речи, которая связывает <span class="recall">однородные члены в простом предложении</span> и <span class="recall">простые предложения в сложном</span>.',
  sections: [
    {
      id: 'structure',
      shortTitle: 'Состав и употребление',
      title: 'Разряды союзов по составу, происхождению и употреблению',
      html: `
        <h3>По своему составу</h3>
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Простые</div>
            <div class="chips">
              <span class="chip recall">и</span>
              <span class="chip recall">а</span>
              <span class="chip recall">но</span>
              <span class="chip recall">однако</span>
              <span class="chip recall">едва</span>
              <span class="chip recall">чтобы</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Составные</div>
            <div class="chips">
              <span class="chip recall">потому что</span>
              <span class="chip recall">для того чтобы</span>
            </div>
          </div>
        </div>

        <h3>По происхождению</h3>
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Производные</div>
            <p>Те, которые образованы от <strong>деепричастий и других частей речи</strong>.</p>
            <div class="chips">
              <span class="chip recall">хотя</span>
              <span class="chip recall">несмотря на то что</span>
              <span class="chip recall">вследствие того что</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Непроизводные</div>
            <p>Первообразные союзы, не образованные от других частей речи.</p>
            <div class="chips">
              <span class="chip recall">и</span>
              <span class="chip recall">но</span>
              <span class="chip recall">если</span>
              <span class="chip recall">или</span>
              <span class="chip recall">а</span>
            </div>
          </div>
        </div>

        <h3>По употреблению</h3>
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">1. Одиночные</div>
            <p>Употребляются в предложении <strong>один раз</strong>.</p>
            <div class="chips">
              <span class="chip recall">хотя</span>
              <span class="chip recall">чтобы</span>
              <span class="chip recall">если</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Повторяющиеся</div>
            <p>Повторяются перед однородными членами или частями предложения.</p>
            <div class="chips">
              <span class="chip recall">и… и</span>
              <span class="chip recall">ни… ни</span>
            </div>
          </div>
          <div class="subcard">
            <div class="subcard-title">3. Двойные</div>
            <p>Состоят из двух взаимосвязанных частей.</p>
            <div class="chips">
              <span class="chip recall">как… так и</span>
              <span class="chip recall">не только… но и</span>
              <span class="chip recall">чем… тем</span>
              <span class="chip recall">если… то</span>
              <span class="chip recall">когда… то</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'coordinating',
      shortTitle: 'Сочинительные',
      title: 'По значению: сочинительные союзы (3 группы)',
      html: `
        <p style="margin-top: 0;">По значению союзы делятся на <strong>сочинительные</strong> и <strong>подчинительные</strong>.</p>
        <p><strong>Сочинительные союзы</strong> связывают равноправные слова и предложения — то есть <span class="recall">однородные члены в простом предложении</span> и <span class="recall">простые предложения в сложносочинённом</span>. Делятся на <strong>3 группы</strong>:</p>
        <table>
          <thead>
            <tr>
              <th style="width: 28%;">Группа</th>
              <th>Союзы</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Соединительные</strong></td>
              <td><strong class="hl recall">и</strong>, <span class="recall">да (= и), не только… но и, как… так и, ни… ни, тоже, также</span></td>
            </tr>
            <tr>
              <td><strong>2. Разделительные</strong></td>
              <td><strong class="hl recall">или</strong>, <span class="recall">либо, то… то, не то… не то, то ли… то ли</span></td>
            </tr>
            <tr>
              <td><strong>3. Противительные</strong></td>
              <td><strong class="hl recall">а</strong>, <strong class="hl recall">но</strong>, <span class="recall">да (= но), однако, зато, же</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'subordinating',
      shortTitle: 'Подчинительные',
      title: 'Подчинительные союзы (8 групп)',
      html: `
        <p style="margin-top: 0;"><strong>Подчинительные союзы</strong> соединяют простые предложения внутри сложного, где <span class="recall">одно предложение главное, а другое зависимое</span>. Они делятся на <strong>8 групп</strong>:</p>
        <table>
          <thead>
            <tr>
              <th style="width: 44px;">№</th>
              <th style="width: 32%;">Группа</th>
              <th>Примеры союзов</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Изъяснительные (относительные)</strong></td><td><span class="recall">что, чтобы, как, будто</span></td></tr>
            <tr><td>2</td><td><strong>Причинные</strong></td><td><span class="recall">потому что, оттого что, вследствие того что, благодаря тому что, из-за того что, так как, ибо</span></td></tr>
            <tr><td>3</td><td><strong>Целевые</strong></td><td><span class="recall">чтобы, для того чтобы, дабы</span></td></tr>
            <tr><td>4</td><td><strong>Временны́е</strong></td><td><span class="recall">когда, пока, едва, как только, с тех пор как, между тем как</span></td></tr>
            <tr><td>5</td><td><strong>Условные</strong></td><td><span class="recall">если, коли, кабы, раз</span></td></tr>
            <tr><td>6</td><td><strong>Сравнительные</strong></td><td><span class="recall">как будто, словно, точно, чем… тем</span></td></tr>
            <tr><td>7</td><td><strong>Уступительные</strong></td><td><span class="recall">хоть, хотя, пусть, пускай, несмотря на то что, сколько ни</span></td></tr>
            <tr><td>8</td><td><strong>Следствия</strong></td><td><span class="recall">так что</span></td></tr>
          </tbody>
        </table>

        <div class="callout callout-blue">
          <strong class="label">Многозначные союзы (пометка на стр. 56):</strong>
          Многие подчинительные союзы являются <strong>многозначными</strong> — один и тот же союз может относиться к разным группам в зависимости от смысла предложения (например, <em>чтобы</em> — изъяснительный и целевой; <em>как</em> — изъяснительный и временной; <em>будто</em> — изъяснительный и сравнительный).
        </div>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Правописание',
      title: 'Слитное и раздельное написание союзов',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">Союзы, которые пишутся слитно (12)</div>
            <div class="chips">
              <span class="chip recall">чтобы</span>
              <span class="chip recall">также</span>
              <span class="chip recall">тоже</span>
              <span class="chip recall">отчего</span>
              <span class="chip recall">оттого</span>
              <span class="chip recall">потому</span>
              <span class="chip recall">поэтому</span>
              <span class="chip recall">зато</span>
              <span class="chip recall">причём</span>
              <span class="chip recall">притом</span>
              <span class="chip recall">итак</span>
              <span class="chip recall">почему</span>
            </div>
          </div>

          <div class="box-blue">
            <div class="box-title">Союзы, которые пишутся раздельно (6)</div>
            <div class="chips">
              <span class="chip recall">потому что</span>
              <span class="chip recall">оттого что</span>
              <span class="chip recall">как будто</span>
              <span class="chip recall">то есть</span>
              <span class="chip recall">так как</span>
              <span class="chip recall">так что</span>
            </div>
          </div>
        </div>

        <div class="callout callout-amber">
          <strong class="label">Запомни!</strong>
          <strong class="hl recall">Во что бы то ни стало</strong> — союзное выражение, которое пишется в <strong>6 слов</strong>.
        </div>
      `
    },
    {
      id: 'distinction',
      shortTitle: 'Отличие от других частей речи',
      title: 'Как отличать союз от местоимений и наречий с частицами и предлогами',
      html: `
        <p style="margin-top: 0;">Нужно уметь отличать <strong>союз</strong> от <strong>местоимений и наречий с частицами и предлогами</strong>.</p>

        <div class="callout callout-green" style="margin-top: 0; margin-bottom: 16px;">
          <strong class="label">3 правила проверки (стр. 57):</strong>
          <ol style="margin: 6px 0 0; padding-left: 20px;">
            <li>К союзу <strong>вопрос задать нельзя</strong>, к местоимению и наречию — <strong class="recall">можно</strong>.</li>
            <li>В союзе <strong>вторую часть от первой отделить нельзя</strong>, в местоимении и наречии — <strong class="recall">можно</strong>.</li>
            <li>Союз можно заменить <strong class="recall">другим союзом</strong>.</li>
          </ol>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 50%;">Союзы (слитно)</th>
              <th style="width: 50%;">Местоимения и наречия с частицами и предлогами (раздельно)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong class="hl recall">чтобы</strong> — <em>Я хочу, <strong>чтобы</strong> ты пришёл.</em></td>
              <td><strong class="hl recall">что бы</strong> — <em><strong>Что бы</strong> тебе подарить?</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">тоже</strong> — <em>Я <strong>тоже</strong> пойду с вами.</em></td>
              <td><strong class="hl recall">то же</strong> — <em>Он пишет <strong>то же</strong>, что и брат.</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">также</strong></td>
              <td><strong class="hl recall">так же</strong></td>
            </tr>
            <tr>
              <td><strong class="hl recall">зато</strong> — <em>Ты устал, <strong>зато</strong> многое сделал.</em></td>
              <td><strong class="hl recall">за то</strong> — <em>Люблю тебя <strong>за то</strong>, что ты аккуратный.</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">потому</strong> — <em>Не занимался, <strong>потому</strong> и не поступил.</em></td>
              <td><strong class="hl recall">по тому</strong> — <em>определять время (по тому…)</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">почему</strong></td>
              <td><strong class="hl recall">по чему</strong> — <em><strong>По чему</strong> ты определяешь время?</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">поэтому</strong></td>
              <td><strong class="hl recall">по этому</strong></td>
            </tr>
            <tr>
              <td><strong class="hl recall">притом</strong></td>
              <td><strong class="hl recall">при том</strong> — <em><strong>при том</strong> заводе</em></td>
            </tr>
            <tr>
              <td><strong class="hl recall">причём</strong></td>
              <td><strong class="hl recall">при чём</strong></td>
            </tr>
            <tr>
              <td><strong class="hl recall">итак</strong> — <em><strong>Итак</strong>, начнём.</em></td>
              <td><strong class="hl recall">и так</strong> — <em><strong>и так</strong>, как он поступал всегда</em></td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Какие союзы называются производными и непроизводными? Приведи примеры из конспекта.',
      a: '<strong>Производные</strong> образованы от деепричастий и других частей речи: <em>хотя, несмотря на то что, вследствие того что</em>.<br><strong>Непроизводные:</strong> <em>и, но, если, или, а</em>.'
    },
    {
      q: 'На какие 3 группы делятся сочинительные союзы? Приведи примеры.',
      a: '1) <strong>Соединительные:</strong> <em>и, да (= и), не только… но и, как… так и, ни… ни, тоже, также</em>.<br>2) <strong>Разделительные:</strong> <em>или, либо, то… то, не то… не то, то ли… то ли</em>.<br>3) <strong>Противительные:</strong> <em>а, но, да (= но), однако, зато, же</em>.'
    },
    {
      q: 'Назови 8 групп подчинительных союзов по значению.',
      a: '1) Изъяснительные (относительные), 2) Причинные, 3) Целевые, 4) Временны́е, 5) Условные, 6) Сравнительные, 7) Уступительные, 8) Следствия (<em>так что</em>).'
    },
    {
      q: 'Как пишутся: (потому)что, (как)будто, (то)есть, (при)чём, (при)том, (за)то, (и)так? Сколько слов в выражении «во что бы то ни стало»?',
      a: '<strong>Слитно:</strong> <em>причём, притом, зато, итак</em> (союзы).<br><strong>Раздельно:</strong> <em>потому что, как будто, то есть</em>.<br><strong>Во что бы то ни стало</strong> — пишется в <strong>6 слов</strong>.'
    },
    {
      q: 'Как отличить союз от местоимений и наречий с частицами и предлогами (3 правила)?',
      a: '1) К союзу <strong>вопрос задать нельзя</strong>, к местоимению и наречию — можно.<br>2) В союзе <strong>вторую часть от первой отделить нельзя</strong>, в местоимении и наречии — можно.<br>3) Союз <strong>можно заменить другим союзом</strong>.'
    }
  ]
});
