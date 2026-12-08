window.registerTopic({
  id: 'soyuz',
  order: 120,
  category: 'Служебные части речи',
  title: 'Союз',
  sourceNote: 'программа 11 кл.',
  summary: 'Простые и составные, сочинительные (3 группы) и подчинительные (8 групп) союзы, отличие союза от союзного слова, правописание омонимичных союзов (чтобы, также, зато...).',
  tags: ['союз', 'служебные части речи', 'сочинительные', 'подчинительные', 'чтобы', 'также', 'тоже', 'зато', 'причём', 'притом', 'союзное слово'],
  definitionHtml: '<strong>Союз</strong> — это служебная часть речи, которая связывает <span class="recall">однородные члены предложения</span>, <span class="recall">части сложного предложения</span> и отдельные предложения в тексте. Не изменяется и не является членом предложения.',
  sections: [
    {
      id: 'structure',
      shortTitle: 'Строение и употребление',
      title: 'Разряды союзов по строению и употреблению',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">По строению</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Простые</strong> (одно слово): <em class="recall">и, а, но, или, что, если, когда, хотя</em>.</li>
              <li><strong>Составные</strong> (два и более слов): <em class="recall">потому что, так как, для того чтобы, несмотря на то что, как будто</em>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">По употреблению</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Одиночные:</strong> <em>и, а, но, да, или</em>.</li>
              <li><strong>Повторяющиеся:</strong> <em class="recall">и… и, ни… ни, то… то, либо… либо, не то… не то</em>.</li>
              <li><strong>Двойные (составные парные):</strong> <em class="recall">как… так и; не только… но и; если… то; хотя… но; чем… тем</em>.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'coordinating',
      shortTitle: 'Сочинительные',
      title: 'Сочинительные союзы (связывают равноправные элементы)',
      html: `
        <p style="margin-top: 0;">Связывают <strong>однородные члены</strong> и равноправные части <strong>ССП</strong>. Делятся на <strong>3 группы</strong>:</p>
        <table>
          <thead>
            <tr>
              <th style="width: 26%;">Группа</th>
              <th>Союзы</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Соединительные</strong></td>
              <td><span class="recall">и, да (= и), ни… ни, тоже, также, как… так и, не только… но и</span></td>
            </tr>
            <tr>
              <td><strong>2. Противительные</strong></td>
              <td><span class="recall">а, но, да (= но), однако, зато, же</span></td>
            </tr>
            <tr>
              <td><strong>3. Разделительные</strong></td>
              <td><span class="recall">или (иль), либо, то… то, не то… не то, то ли… то ли</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'subordinating',
      shortTitle: 'Подчинительные',
      title: 'Подчинительные союзы (связывают части СПП)',
      html: `
        <p style="margin-top: 0;">Связывают главную и придаточную (зависимую) части в <strong>СПП</strong>:</p>
        <table>
          <thead>
            <tr><th style="width: 26%;">Разряд по значению</th><th>Примеры союзов</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1. Временны́е</strong></td><td><span class="recall">когда, пока, едва, лишь, как только, прежде чем, с тех пор как</span></td></tr>
            <tr><td><strong>2. Причинные</strong></td><td><span class="recall">потому что, так как, оттого что, благодаря тому что, ибо, поскольку</span></td></tr>
            <tr><td><strong>3. Целевые</strong></td><td><span class="recall">чтобы (чтоб), для того чтобы, с тем чтобы</span></td></tr>
            <tr><td><strong>4. Условные</strong></td><td><span class="recall">если, если бы, раз, коли, кабы</span></td></tr>
            <tr><td><strong>5. Уступительные</strong></td><td><span class="recall">хотя, пусть, пускай, несмотря на то что, даром что</span></td></tr>
            <tr><td><strong>6. Следственные</strong></td><td><span class="recall">так что</span></td></tr>
            <tr><td><strong>7. Сравнительные</strong></td><td><span class="recall">как, будто, как будто, словно, точно, чем</span></td></tr>
            <tr><td><strong>8. Изъяснительные</strong></td><td><span class="recall">что, чтобы, как, ли, будто</span></td></tr>
          </tbody>
        </table>

        <div class="callout callout-amber">
          <strong class="label">Союз vs союзное слово (что, как, когда):</strong>
          <strong>Союз</strong> — служебная часть речи, не член предложения, его можно опустить или заменить другим союзом, на него не падает логическое ударение.
          <strong>Союзное слово</strong> (относительное местоимение или наречие: <em>который, кто, что, где, куда, когда</em>) — <strong>является членом предложения</strong>, к нему можно задать вопрос и заменить самостоятельным словом!
        </div>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Правописание',
      title: 'Слитное и раздельное написание союзов и омонимов',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 50%;">СЛИТНО (союз — можно заменить другим союзом)</th>
              <th style="width: 50%;">РАЗДЕЛЬНО (самостоятельное слово + частица / предлог)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Чтобы</strong> (= <em>для того чтобы</em>):<br><em>Я пришёл, <strong>чтобы</strong> помочь.</em></td>
              <td><strong>Что бы</strong> (<em>бы</em> можно переставить или убрать):<br><em><strong>Что бы</strong> мне почитать? → Что мне почитать бы?</em></td>
            </tr>
            <tr>
              <td><strong>Также, тоже</strong> (= <em>и</em>):<br><em>Он <strong>тоже (также)</strong> поехал на экскурсию.</em></td>
              <td><strong>Так же</strong> (<em>как?</em> + часто <em>как и</em>), <strong>то же</strong> (<em>самое</em>):<br><em>Он сделал <strong>так же</strong>, как вчера. Я читал <strong>то же</strong> (самое).</em></td>
            </tr>
            <tr>
              <td><strong>Зато</strong> (= <em>но</em>):<br><em>Дорого, <strong>зато</strong> качественно.</em></td>
              <td><strong>За то</strong> (предлог + местоим., можно задать вопрос):<br><em>Спрятался <strong>за то</strong> (какое?) дерево.</em></td>
            </tr>
            <tr>
              <td><strong>Причём, притом</strong> (= <em>к тому же, вместе с тем</em>):<br><em>Работа сложная, <strong>причём</strong> срочная.</em></td>
              <td><strong>При чём</strong> (в вопросе), <strong>при том</strong> (<em>при каком?</em>):<br><em><strong>При чём</strong> тут я? Остановился <strong>при том</strong> доме.</em></td>
            </tr>
            <tr>
              <td><strong>Оттого, поэтому, потому</strong> (причина/следствие):<br><em>Не пришёл, <strong>потому</strong> что заболел.</em></td>
              <td><strong>От того, по этому, по тому</strong> (+ сущ.):<br><em>Отошёл <strong>от того</strong> берега. Шёл <strong>по этому</strong> пути.</em></td>
            </tr>
            <tr>
              <td><strong>Итак</strong> (= <em>следовательно</em>, вводное):<br><em><strong>Итак</strong>, подведём итоги.</em></td>
              <td><strong>И так</strong> (союз <em>и</em> + наречие <em>так</em>):<br><em><strong>И так</strong> продолжалось целый час.</em></td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-blue">
          <strong class="label">Всегда раздельно пишутся составные союзы:</strong>
          <em class="recall">потому что, так как, так что, как будто, то есть, при этом</em>.
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'На какие 3 группы делятся сочинительные союзы? Приведи по 2 примера.',
      a: '1) <strong>Соединительные:</strong> <em>и, да (= и), также, тоже, ни… ни</em>.<br>2) <strong>Противительные:</strong> <em>а, но, однако, зато</em>.<br>3) <strong>Разделительные:</strong> <em>или, либо, то… то, не то… не то</em>.'
    },
    {
      q: 'Слитно или раздельно: «Я поступил (так)же, как брат» vs «Брат (так)же поехал с нами»?',
      a: '1) <em>Я поступил <strong>так же</strong>, как брат</em> — раздельно (наречие + частица, есть <em>как</em>).<br>2) <em>Брат <strong>также</strong> поехал с нами</em> — слитно (союз = <em>и</em>).'
    },
    {
      q: 'Как отличить союз «чтобы» от сочетания «что бы»?',
      a: 'Если это союз цели (= <em>для того чтобы</em>) — <strong>слитно</strong>. Если частицу <strong>бы</strong> можно переставить в другое место или убрать — <strong>раздельно</strong> (<em>Что бы ещё сказать? → Что ещё сказать бы?</em>).'
    },
    {
      q: 'Чем союз отличается от союзного слова?',
      a: '<strong>Союз</strong> не является членом предложения и не отвечает на вопрос. <strong>Союзное слово</strong> (относительное местоимение/наречие) — <strong>член предложения</strong>, на него может падать логическое ударение.'
    },
    {
      q: 'Как пишутся союзы: (как)будто, (то)есть, (потому)что, (при)чём (= к тому же), (за)то (= но)?',
      a: '<strong>Раздельно:</strong> <em>как будто, то есть, потому что</em>.<br><strong>Слитно:</strong> <em>причём, зато</em>.'
    }
  ]
});
