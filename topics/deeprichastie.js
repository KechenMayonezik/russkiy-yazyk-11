window.registerTopic({
  id: 'deeprichastie',
  order: 55,
  category: 'Самостоятельные части речи',
  title: 'Деепричастие',
  sourceNote: 'конспект',
  summary: 'Признаки глагола и наречия, виды и суффиксы, запреты образования, запятые и исключения, правописание НЕ и синтаксические связи.',
  tags: ['деепричастие', 'деепричастный оборот', 'глагол', 'наречие', 'запятые', 'фразеологизмы', 'не с деепричастиями', 'недо', 'будучи', 'управление', 'примыкание'],
  definitionHtml: '<strong>Деепричастие</strong> — это особая форма глагола, которая обозначает <span class="recall">добавочное действие</span> при основном действии глагола.',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Главное правило',
      title: 'Главное правило употребления и признаки',
      html: `
        <div class="callout callout-amber" style="margin-top: 0; margin-bottom: 16px;">
          <strong class="label">Главное правило грамматики:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li>В предложении деепричастие <strong>не может употребляться без глагола</strong>.</li>
            <li>И основное действие (глагол), и добавочное действие (деепричастие) должны относиться к <strong>одному и тому же лицу или предмету</strong>.</li>
          </ul>
          <p style="margin: 8px 0 0; font-size: 13.5px;"><strong>Пример ошибки:</strong> <em>«Подъезжая к станции, у меня слетела шляпа»</em> — неверно, т. к. шляпа сама не подъезжала к станции.</p>
        </div>

        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Признаки глагола</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Вид</span> (совершенный / несовершенный)</li>
              <li><span class="recall">Переходность — непереходность</span></li>
              <li><span class="recall">Возвратность — невозвратность</span></li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Признаки наречия</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              <strong class="recall">Неизменяемость</strong> — не изменяется ни по родам, ни по числам, ни по падежам, ни по лицам.
            </p>
          </div>
        </div>

        <div class="callout callout-blue" style="margin-top: 0;">
          <strong class="label">Синтаксическая роль:</strong> в предложении деепричастие и деепричастный оборот <strong>всегда</strong> являются <strong class="recall">обстоятельством</strong>.
        </div>
      `
    },
    {
      id: 'aspects',
      shortTitle: 'Виды и суффиксы',
      title: 'Виды и образование деепричастий',
      html: `
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="box-green">
            <div class="box-title">Совершенный вид (что сделав?)</div>
            <p style="margin: 0 0 8px; font-size: 14px;">От глаголов сов. вида с помощью суффиксов <strong class="recall">-в-, -вши-, -ши-, -а / -я</strong>:</p>
            <div class="chips" style="margin-bottom: 10px;">
              <span class="chip recall">прочита<strong>в</strong></span>
              <span class="chip recall">умы<strong>вши</strong>сь</span>
              <span class="chip recall">принес<strong>ши</strong></span>
              <span class="chip recall">войд<strong>я</strong></span>
            </div>
            <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);">Обозначают добавочное действие, <strong>предшествующее</strong> основному или <strong>последующее</strong> за ним.</p>
          </div>

          <div class="box-blue">
            <div class="box-title">Несовершенный вид (что делая?)</div>
            <p style="margin: 0 0 8px; font-size: 14px;">От глаголов несов. вида с помощью суффиксов <strong class="recall">-а-, -я-</strong> (также <strong class="recall">-учи / -ючи</strong>: <em>играючи</em>):</p>
            <p style="margin: 0 0 8px; font-size: 14px;">От глагола <em>быть</em> → <strong class="recall">будучи</strong>.</p>
            <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);">Обозначают незаконченное (<strong>одновременное</strong> с основным) действие: <em>Проходя мимо магазинов, она осматривала витрины.</em></p>
          </div>
        </div>

        <div class="box-rose">
          <div class="box-title">От каких глаголов НЕ образуются деепричастия несов. вида</div>
          <table>
            <tbody>
              <tr>
                <td style="width: 36%;"><strong>Глаголы на -чь</strong></td>
                <td><span class="recall">беречь, стеречь, жечь</span></td>
              </tr>
              <tr>
                <td><strong>Глаголы с суффиксом -ну-</strong></td>
                <td><span class="recall">гнуть, сохнуть, вянуть</span></td>
              </tr>
              <tr>
                <td><strong>Отдельные глаголы (запомнить!)</strong></td>
                <td><span class="recall">бежать, писать, вязать, ехать, плясать, ждать, мять, шить, пить, бить, петь, тереть, лизать</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 'punctuation',
      shortTitle: 'Запятые',
      title: 'Деепричастный оборот и пунктуация',
      html: `
        <p style="margin-top: 0;"><strong>Деепричастный оборот</strong> — это деепричастие со своими зависимыми словами.</p>

        <div class="box-green" style="margin-bottom: 14px;">
          <div class="box-title">Общее правило: запятые ставятся ВСЕГДА</div>
          <p style="margin: 0 0 8px; font-size: 14px;">Одиночные деепричастия и деепричастные обороты выделяются запятыми <strong>независимо от места в предложении</strong>:</p>
          <ul style="margin: 0 0 10px; padding-left: 18px; font-size: 14.5px;">
            <li><em>Дойдя до реки<strong>,</strong> мы устроили привал.</em></li>
            <li><em>Мы устроили привал<strong>,</strong> дойдя до реки.</em></li>
            <li><em>Мы<strong>,</strong> дойдя до реки<strong>,</strong> устроили привал.</em></li>
          </ul>
          <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);"><strong>Однородные обороты с одиночным союзом «и»</strong> между собой запятой не разделяются: <em>Он шёл, оглядываясь по сторонам <strong>и</strong> напевая песню.</em></p>
        </div>

        <div class="box-rose">
          <div class="box-title">Когда запятые НЕ ставятся (уметь отличать!)</div>
          <div class="grid-2">
            <div class="subcard" style="background: var(--color-sheet);">
              <div class="subcard-title">1. Наречия от деепричастий</div>
              <p>Отвечают на вопрос <em>как?</em> и обозначают образ действия, а не добавочное действие.</p>
              <div class="chips" style="margin-bottom: 8px;">
                <span class="chip recall">стоя</span>
                <span class="chip recall">сидя</span>
                <span class="chip recall">лёжа</span>
                <span class="chip recall">молча</span>
                <span class="chip recall">нехотя</span>
                <span class="chip recall">шутя</span>
                <span class="chip recall">крадучись</span>
                <span class="chip recall">не спеша</span>
              </div>
              <p style="margin: 0; font-size: 13.5px;"><em>Он читал лёжа. Они шли молча.</em></p>
            </div>
            <div class="subcard" style="background: var(--color-sheet);">
              <div class="subcard-title">2. Фразеологические обороты</div>
              <p>Устойчивые выражения — запятыми не выделяются.</p>
              <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
                <li><span class="recall">работать спустя рукава</span></li>
                <li><span class="recall">бежать сломя голову</span></li>
                <li><span class="recall">сидеть сложа руки</span></li>
                <li><span class="recall">слушать затаив дыхание</span></li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'ne-rule',
      shortTitle: 'Правописание НЕ',
      title: 'Правописание «не» с деепричастиями',
      html: `
        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">Пишется РАЗДЕЛЬНО (основное правило)</div>
            <p style="margin: 0 0 10px; font-size: 14px;">Почти со всеми деепричастиями:</p>
            <div class="chips">
              <span class="chip recall">не зная</span>
              <span class="chip recall">не прочитав</span>
            </div>
          </div>
          <div class="box-green">
            <div class="box-title">Пишется СЛИТНО (2 случая)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Без <em>не</em> не употребляются: <em class="recall">ненавидя, негодуя, недоумевая</em>.</li>
              <li>С приставкой <strong>недо-</strong> (значение неполноты, нехватки): <em class="recall">недосыпая, недоедая</em>.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'syntax-links',
      shortTitle: 'Связи в словосочетании',
      title: 'Синтаксические связи (причастие vs деепричастие)',
      html: `
        <div class="compare-grid" style="margin-bottom: 0;">
          <div class="compare-card">
            <span class="tag tag-self">Причастие</span>
            <p class="sentence"><strong class="recall">Согласуется</strong> и <strong class="recall">управляет</strong></p>
            <p class="explain">Изменяется по родам, числам и падежам вместе с существительным и может управлять зависимыми словами.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-prep">Деепричастие и инфинитив</span>
            <p class="sentence"><strong class="recall">Управляют</strong> и <strong class="recall">примыкают</strong></p>
            <p class="explain">
              • <em>улыбаясь всем</em> — <strong>управление</strong> (зависимое слово в падеже);<br>
              • <em>говорил улыбаясь</em> — <strong>примыкание</strong> (неизменяемое слово примыкает к глаголу).
            </p>
          </div>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Почему предложение «Подъезжая к станции, у меня слетела шляпа» грамматически неверно?',
      a: 'Основное действие (<em>слетела шляпа</em>) и добавочное (<em>подъезжая</em>) относятся к <strong>разным субъектам</strong> — шляпа сама к станции не подъезжала.'
    },
    {
      q: 'Какие суффиксы образуют деепричастия совершенного и несовершенного вида?',
      a: '<strong>Совершенный вид:</strong> <em>-в-, -вши-, -ши-, -а / -я</em> (<em>прочитав, умывшись, принесши, войдя</em>).<br><strong>Несовершенный вид:</strong> <em>-а-, -я-</em> (а также <em>-учи / -ючи</em>: <em>играючи</em>; от <em>быть</em> → <em>будучи</em>).'
    },
    {
      q: 'В каких двух случаях деепричастие или оборот с ним НЕ выделяются запятыми?',
      a: '1) Когда одиночное слово перешло в <strong>наречие</strong> (<em>читать лёжа, идти молча, делать не спеша</em>).<br>2) Когда это <strong>фразеологизм</strong> (<em>бежать сломя голову, работать спустя рукава, сидеть сложа руки, слушать затаив дыхание</em>).'
    },
    {
      q: 'Когда НЕ с деепричастиями пишется слитно?',
      a: '1) Если слово <strong>не употребляется без НЕ</strong> (<em>ненавидя, негодуя, недоумевая</em>).<br>2) Если есть приставка <strong>недо-</strong> со значением нехватки (<em>недосыпая, недоедая</em>).'
    },
    {
      q: 'Какие виды синтаксической связи характерны для причастия, а какие — для деепричастия?',
      a: '<strong>Причастие</strong> — согласуется и управляет.<br><strong>Деепричастие</strong> (как и инфинитив) — управляет (<em>улыбаясь всем</em>) и примыкает (<em>говорил улыбаясь</em>).'
    }
  ]
});
