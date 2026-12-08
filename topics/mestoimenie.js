window.registerTopic({
  id: 'mestoimenie',
  order: 40,
  category: 'Самостоятельные части речи',
  title: 'Местоимение',
  sourceNote: 'программа 11 кл.',
  summary: '9 разрядов местоимений, особенности склонения (н- после предлогов, себя, некого/нечего), правописание НЕ/НИ и дефиса, отличие притяжательных от личных.',
  tags: ['местоимение', 'разряды местоимений', 'личные', 'возвратное', 'притяжательные', 'отрицательные', 'неопределённые', 'не и ни', 'дефис', 'кое'],
  definitionHtml: '<strong>Местоимение</strong> — это самостоятельная именная часть речи, которая <span class="recall">указывает на предметы, признаки и количества, но не называет их</span>.',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Общее и 9 разрядов',
      title: 'Признаки и 9 разрядов местоимений',
      html: `
        <div class="callout callout-blue" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Грамматика:</strong>
          <strong>постоянный признак</strong> — разряд (у личных также лицо);
          <strong>непостоянные</strong> — падеж (у большинства также род и число).
          В предложении бывают подлежащим, дополнением, определением, сказуемым.
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 44px;">№</th>
              <th style="width: 24%;">Разряд</th>
              <th>Примеры и особенности</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Личные</strong></td><td><span class="recall">я, мы; ты, вы; он, она, оно, они</span> (3-е лицо изменяется по родам в ед. ч.)</td></tr>
            <tr><td>2</td><td><strong>Возвратное</strong></td><td><span class="recall">себя</span> — <strong>нет И. п.</strong>, рода и числа! В предложении всегда <strong>дополнение</strong>.</td></tr>
            <tr><td>3</td><td><strong>Притяжательные</strong></td><td><span class="recall">мой, твой, свой, наш, ваш; его, её, их</span> (указывают на принадлежность; <em>его, её, их</em> — не изменяются!)</td></tr>
            <tr><td>4</td><td><strong>Вопросительные</strong></td><td><span class="recall">кто? что? какой? чей? который? сколько? каков?</span> (в вопросительных предложениях)</td></tr>
            <tr><td>5</td><td><strong>Относительные</strong></td><td>Те же слова <span class="recall">кто, что, какой, чей, который, сколько, каков</span> — без вопроса, служат <strong>союзными словами</strong> в СПП</td></tr>
            <tr><td>6</td><td><strong>Неопределённые</strong></td><td><span class="recall">некто, нечто, некоторый, несколько; кое-кто, кто-то, какой-либо, чей-нибудь</span></td></tr>
            <tr><td>7</td><td><strong>Отрицательные</strong></td><td><span class="recall">никто, ничто, никакой, ничей, нисколько; некого, нечего</span> (у <em>некого, нечего</em> <strong>нет И. п.</strong>!)</td></tr>
            <tr><td>8</td><td><strong>Указательные</strong></td><td><span class="recall">тот, этот, такой, таков, столько</span></td></tr>
            <tr><td>9</td><td><strong>Определительные</strong></td><td><span class="recall">весь, всякий, каждый, сам, самый, любой, иной, другой</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'declension',
      shortTitle: 'Склонение и нормы',
      title: 'Особенности склонения и употребления',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">Приставное Н- у местоимений 3-го лица</div>
            <p style="margin: 0 0 8px; font-size: 14px;">После <strong>непроизводных предлогов</strong> (и <em>вокруг, возле, мимо, напротив, около, среди</em>) к <em>он, она, оно, они</em> прибавляется <strong class="hl recall">н-</strong>: <em>к <strong>н</strong>ему, у <strong>н</strong>её, с <strong>н</strong>ими</em>.</p>
            <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);"><strong>БЕЗ н-:</strong> после производных предлогов с Д. п. (<em class="recall">благодаря ему, вопреки ей, навстречу им, согласно ему</em>) и после сравнительной степени (<em>выше его</em>).</p>
          </div>
          <div class="box-purple">
            <div class="box-title">Не путать личные и притяжательные!</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><em>Вижу (кого?) <strong>его / её / их</strong></em> → <strong class="recall">личное</strong> (Р./В. п., дополнение).</li>
              <li><em>Вижу (чей?) <strong>его / её / их</strong> дом</em> → <strong class="recall">притяжательное</strong> (неизменяемое, определение; <strong>н-</strong> никогда не добавляется: <em>у его дома</em>!).</li>
            </ul>
          </div>
        </div>

        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Культура речи:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><em>«ихний», «еёный», «евоный»</em> — грубое просторечие! Правильно: <strong class="recall">их, её, его</strong>.</li>
            <li><em>Некто</em> употребляется только в И. п., <em>нечто</em> — только в И. п. и В. п.</li>
            <li><strong>Сам</strong> (выполняет действие самостоятельно: <em>сделал сам</em>) vs <strong>самый</strong> (образует превосходную степень: <em>самый умный</em>).</li>
          </ul>
        </div>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Правописание',
      title: 'Правописание НЕ / НИ и дефиса в местоимениях',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">НЕ и НИ в отрицательных местоимениях</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Под ударением → <strong class="hl recall">НЕ</strong>: <em>не́кого, не́чего, не́ к кому</em>.</li>
              <li>Без ударения → <strong class="hl recall">НИ</strong>: <em>никого́, ничего́, ни у кого́</em>.</li>
            </ul>
          </div>
          <div class="box-blue">
            <div class="box-title">Слитно или в 3 слова (с предлогом)?</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Нет предлога</strong> → <strong>слитно</strong>: <em class="recall">никто, нечего, ничей</em>.</li>
              <li><strong>Есть предлог</strong> между <em>не/ни</em> и местоимением → <strong>раздельно (в 3 слова)</strong>: <em class="recall">ни у кого, не с кем, ни о чём</em>.</li>
            </ul>
          </div>
        </div>

        <div class="box-purple">
          <div class="box-title">Дефис в неопределённых местоимениях</div>
          <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
            <li>Приставка <strong class="hl recall">кое-</strong> и суффиксы <strong class="hl recall">-то, -либо, -нибудь</strong> пишутся <strong>через дефис</strong>: <em>кое-кто, кто-то, какой-либо, чей-нибудь</em>.</li>
            <li>Если после <strong>кое</strong> стоит <strong>предлог</strong> → пишется <strong>раздельно (в 3 слова)</strong>: <em class="recall">кое у кого, кое с кем, кое о чём</em>.</li>
          </ul>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'У каких местоимений отсутствует форма Именительного падежа?',
      a: 'У возвратного <strong>себя</strong> и отрицательных <strong>некого, нечего</strong>.'
    },
    {
      q: 'Когда к местоимениям 3-го лица (он, она, оно, они) прибавляется Н-, а когда НЕ прибавляется?',
      a: '<strong>С Н-:</strong> после непроизводных предлогов (<em>к нему, с ними</em>) и <em>вокруг, возле, около, мимо, среди</em>.<br><strong>БЕЗ Н-:</strong> после предлогов с Д. п. (<em>благодаря ему, вопреки ей, навстречу им</em>), после сравнительной степени (<em>старше его</em>) и у притяжательных (<em>у его дома</em>).'
    },
    {
      q: 'Как пишутся: (не/ни)кого спросить, (не/ни)(у)кого не был, (кое)(с)кем, (кто)(либо)?',
      a: '<em><strong>не́</strong>кого спросить</em> (под ударением, слитно), <em><strong>ни у кого</strong> не был</em> (без ударения, с предлогом — в 3 слова), <em><strong>кое с кем</strong></em> (предлог после кое — в 3 слова), <em><strong>кто-либо</strong></em> (через дефис).'
    },
    {
      q: 'Чем отличаются вопросительные местоимения от относительных?',
      a: 'Слова одни и те же (<em>кто, что, какой, чей, который, сколько</em>): <strong>вопросительные</strong> содержат вопрос, а <strong>относительные</strong> без вопроса связывают части сложного предложения (союзные слова в СПП).'
    },
    {
      q: 'Различи: «Я встретил их у школы» и «Я увидел их дом». Какого разряда местоимение «их» в каждом предложении?',
      a: 'В первом (<em>кого?</em>) — <strong>личное</strong> (В. п. от <em>они</em>).<br>Во втором (<em>чей?</em>) — <strong>притяжательное</strong> (неизменяемое, определение).'
    }
  ]
});
