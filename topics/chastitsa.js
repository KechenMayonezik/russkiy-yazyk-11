window.registerTopic({
  id: 'chastitsa',
  order: 130,
  category: 'Служебные части речи',
  title: 'Частица',
  sourceNote: 'программа 11 кл.',
  summary: 'Формообразующие, смысловые и отрицательные частицы, правописание через дефис (-то, -ка, -таки) и раздельно (бы, же, ли), различение НЕ и НИ.',
  tags: ['частица', 'служебные части речи', 'формообразующие', 'смысловые', 'отрицательные', 'не и ни', 'бы же ли', 'таки', 'ка'],
  definitionHtml: '<strong>Частица</strong> — это служебная часть речи, которая вносит <span class="recall">различные оттенки значения</span> в предложение или служит для <span class="recall">образования форм слова</span>. Не изменяется и не является членом предложения.',
  sections: [
    {
      id: 'types',
      shortTitle: 'Разряды частиц',
      title: 'Разряды частиц по значению и роли',
      html: `
        <h3>1. Формообразующие частицы (образуют формы глагола и степеней сравнения)</h3>
        <table>
          <tbody>
            <tr><td style="width: 34%;"><strong>Условное наклонение</strong></td><td><strong class="recall">бы (б)</strong>: <em>сказал бы, пошёл б</em></td></tr>
            <tr><td><strong>Повелительное наклонение</strong></td><td><strong class="recall">пусть, пускай, да, давай, давайте</strong>: <em>пусть придёт, давай споём, да здравствует</em></td></tr>
            <tr><td><strong>Степени сравнения</strong></td><td><strong class="recall">более, менее, самый</strong>: <em>более яркий, самый высокий</em></td></tr>
          </tbody>
        </table>

        <h3>2. Смысловые (модальные) частицы</h3>
        <table>
          <thead>
            <tr><th style="width: 28%;">Оттенок значения</th><th>Частицы</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Вопросительные</strong></td><td><span class="recall">ли (ль), разве, неужели</span></td></tr>
            <tr><td><strong>Восклицательные</strong></td><td><span class="recall">что за, как, ну и</span></td></tr>
            <tr><td><strong>Указательные</strong></td><td><span class="recall">вот, вон, это</span></td></tr>
            <tr><td><strong>Уточняющие</strong></td><td><span class="recall">именно, как раз, ровно, почти</span></td></tr>
            <tr><td><strong>Ограничительно-выделительные</strong></td><td><span class="recall">только, лишь, исключительно, почти, единственно</span></td></tr>
            <tr><td><strong>Усилительные</strong></td><td><span class="recall">даже, же, ведь, уж, всё-таки, ни</span></td></tr>
            <tr><td><strong>Сомнения</strong></td><td><span class="recall">вряд ли, едва ли</span></td></tr>
            <tr><td><strong>Смягчение требования</strong></td><td><span class="recall">-ка</span> (<em>подойди-ка</em>)</td></tr>
          </tbody>
        </table>

        <h3>3. Отрицательные частицы</h3>
        <div class="subcard">
          <p style="margin: 0; color: var(--color-ink-2);"><strong><span class="hl recall">не</span></strong> (основное отрицание) и <strong><span class="hl recall">ни</span></strong> (усиление отрицания или обобщение).</p>
        </div>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Дефис и раздельно',
      title: 'Правописание частиц (раздельно и через дефис)',
      html: `
        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">Пишутся РАЗДЕЛЬНО</div>
            <p style="margin: 0 0 8px; font-size: 14px;">Частицы <strong class="hl recall">бы (б), же (ж), ли (ль)</strong> всегда пишутся <strong>раздельно</strong> (кроме случаев, когда они вошли в состав союзов <em>чтобы, тоже, также, неужели</em>):</p>
            <div class="chips">
              <span class="chip recall">сказал бы</span>
              <span class="chip recall">он же</span>
              <span class="chip recall">знаешь ли</span>
            </div>
          </div>

          <div class="box-purple">
            <div class="box-title">Пишутся ЧЕРЕЗ ДЕФИС</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong class="hl recall">-то, -ка, -с, -де</strong>: <em>скажи-ка, он-то знал</em>.</li>
              <li><strong class="hl recall">-таки</strong> — через дефис <strong>только после наречий, глаголов и частиц</strong> (<em>всё-таки, пришёл-таки, опять-таки</em>); после других частей речи (сущ., местоим., прил.) — <strong>раздельно</strong> (<em>он таки пришёл, старик таки успел</em>).</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'ne-vs-ni',
      shortTitle: 'Различение НЕ и НИ',
      title: 'Как различать частицы НЕ и НИ (главное правило экзамена!)',
      html: `
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-prep">Частица НЕ</span>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Отрицание:</strong> <em>Я <strong>не</strong> был там.</em></li>
              <li><strong>Двойное отрицание = утверждение:</strong> <em>Я <strong>не</strong> мог <strong>не</strong> прийти</em> (= должен был прийти).</li>
              <li><strong>Восклицательно-вопросительные предложения</strong> (с <em>только</em> / без него): <em>Кто <strong>не</strong> знает Пушкина! Куда он только <strong>не</strong> ездил!</em></li>
              <li>Устойчивые: <em>чуть <strong>не</strong>, едва <strong>не</strong>, пока <strong>не</strong>, чуть ли <strong>не</strong></em>.</li>
            </ol>
          </div>

          <div class="compare-card">
            <span class="tag tag-self">Частица НИ</span>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Усиление отрицания</strong> (при <em>не / нет / нельзя</em>): <em>На небе <strong>ни</strong> облачка</em> (= нет). <em><strong>Ни</strong> звука не слышно.</em></li>
              <li><strong>В придаточных уступительных</strong> (обобщение с <em>кто ни, что ни, куда ни, как ни</em>): <em>Куда он <strong>ни</strong> посмотрит, везде лес.</em></li>
              <li><strong>Повторяющийся союз «ни… ни»</strong>: <em><strong>Ни</strong> днём <strong>ни</strong> ночью.</em></li>
              <li>Устойчивые обороты: <em>во что бы то <strong>ни</strong> стало, как <strong>ни</strong> в чём <strong>не</strong> бывало, <strong>ни</strong> жив <strong>ни</strong> мёртв</em>.</li>
            </ol>
          </div>
        </div>

        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Ловушка на экзамене (запомни пары!):</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><strong>не один</strong> (= много: <em>Он <strong>не один</strong> раз бывал в Баку</em>) vs <strong>ни один</strong> (= никто: <em><strong>Ни один</strong> человек не опоздал</em>).</li>
            <li><strong>не раз</strong> (= много раз) vs <strong>ни разу</strong> (= никогда).</li>
            <li><strong>не кто иной, как… / не что иное, как…</strong> (утверждение!) vs <strong>никто иной не… / ничто иное не…</strong> (есть второе <em>не</em> при сказуемом!).</li>
          </ul>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Какие частицы называются формообразующими? Приведи примеры.',
      a: 'Те, которые образуют грамматические формы: <strong>бы (б)</strong> (усл. накл.), <strong>пусть, пускай, да, давай</strong> (повел. накл.), <strong>более, менее, самый</strong> (степени сравнения).'
    },
    {
      q: 'Когда частица -ТАКИ пишется через дефис, а когда раздельно?',
      a: '<strong>Через дефис</strong> — после глаголов, наречий и частиц (<em>пришёл-таки, опять-таки, всё-таки</em>).<br><strong>Раздельно</strong> — после существительных, местоимений, прилагательных (<em>он таки пришёл</em>).'
    },
    {
      q: 'Вставь НЕ или НИ: «Кто … бывал в горах, тот полюбит их» vs «Кто только … бывал в горах!»',
      a: '1) <em>Кто <strong>ни</strong> бывал в горах, тот полюбит их</em> — придаточное с обобщением (<strong>ни</strong>).<br>2) <em>Кто только <strong>не</strong> бывал в горах!</em> — восклицательное предложение (= все бывали, <strong>не</strong>).'
    },
    {
      q: 'В чём разница между «не один» и «ни один», «не раз» и «ни разу»?',
      a: '<em>не один / не раз</em> = <strong>много</strong> (<em>не раз встречались</em>).<br><em>ни один / ни разу</em> = <strong>никто / никогда</strong> (<em>ни разу не опоздал</em>).'
    },
    {
      q: 'Вставь НЕ или НИ: «Это был … кто иной, как мой друг» vs «…кто иной не мог этого сделать».',
      a: '1) <em>Это был <strong>не</strong> кто иной, как мой друг</em> (есть союз <em>как</em>, утверждение).<br>2) <em><strong>Ни</strong>кто иной <strong>не</strong> мог этого сделать</em> (отрицание при сказуемом).'
    }
  ]
});
