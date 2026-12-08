window.registerTopic({
  id: 'prichastie',
  order: 52,
  category: 'Самостоятельные части речи',
  title: 'Причастие',
  sourceNote: 'конспект',
  summary: 'Признаки глагола и прилагательного, действительные и страдательные причастия, суффиксы, 4/3/2/1 форма, причастный оборот, краткие причастия, НЕ и Н/НН.',
  tags: ['причастие', 'действительные', 'страдательные', 'причастный оборот', 'краткие причастия', 'не с причастиями', 'н и нн', 'отглагольные прилагательные', 'суффиксы', 'движимый'],
  definitionHtml: '<strong>Причастие</strong> — это особая форма глагола, которая обозначает <span class="recall">признак предмета по действию</span>.',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Признаки',
      title: 'Признаки глагола и прилагательного, вопросы и роль',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">От глагола (постоянные признаки)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Вид</span> (сов. / несов.)</li>
              <li><span class="recall">Спряжение</span></li>
              <li><span class="recall">Переходность — непереходность</span></li>
              <li><span class="recall">Возвратность — невозвратность</span></li>
              <li><span class="recall">Время</span> (только <strong>настоящее и прошедшее</strong> — будущего нет!)</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">От прилагательного (непостоянные)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Род, число, падеж</span> (зависят от определяемого существительного).</li>
              <li><span class="recall">Полная и краткая форма</span> (у страдательных причастий).</li>
            </ul>
          </div>
        </div>

        <div class="callout callout-blue" style="margin-top: 0;">
          <strong class="label">Вопросы и синтаксическая роль:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><strong>Вопросы:</strong> <em>какой?</em>, а также глагольные: <em class="recall">что делающий? что сделавший? что делаемый? что сделанный?</em></li>
            <li><strong>Роль в предложении:</strong> <strong class="recall">определение</strong> (обычно до сущ. или причастный оборот) и <strong class="recall">сказуемое</strong> (обычно после сущ. или в краткой форме).</li>
          </ul>
        </div>
      `
    },
    {
      id: 'types-formation',
      shortTitle: 'Образование',
      title: 'Действительные и страдательные причастия',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-blue">
            <div class="box-title">Действительные причастия</div>
            <p style="margin: 0; font-size: 14.5px;">Предмет <strong>сам совершает действие</strong>:<br><em><span class="recall">девочка, решающая задачу</span></em></p>
          </div>
          <div class="box-purple">
            <div class="box-title">Страдательные причастия</div>
            <p style="margin: 0; font-size: 14.5px;">Действие совершается <strong>над предметом</strong>:<br><em><span class="recall">задача, решаемая девочкой</span></em></p>
          </div>
        </div>

        <h3>Таблица образования (только от глаголов и только суффиксальным способом)</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 17%;">Время</th>
              <th style="width: 41%;">Действительные</th>
              <th style="width: 42%;">Страдательные</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Настоящее</strong></td>
              <td>
                <em>что делающий?</em><br>
                От перех. и неперех. глаголов <strong>несов. вида</strong>:<br>
                • I спр.: <strong class="hl recall">-ущ-, -ющ-</strong> (<em>думать → думающий</em>)<br>
                • II спр.: <strong class="hl recall">-ащ-, -ящ-</strong> (<em>сидеть → сидящий</em>)
              </td>
              <td>
                <em>что делаемый?</em><br>
                От <strong>переходных</strong> глаголов <strong>несов. вида</strong>:<br>
                • I спр.: <strong class="hl recall">-ом-, -ем-</strong> (<em>увлекать → увлекаемый</em>)<br>
                • II спр.: <strong class="hl recall">-им-</strong> (<em>хранить → хранимый</em>)<br>
                <strong>Искл.:</strong> <em>двигать (I спр.) → движ<span class="hl recall">им</span>ый</em>
              </td>
            </tr>
            <tr>
              <td><strong>Прошедшее</strong></td>
              <td>
                <em>что сделавший? что делавший?</em><br>
                От перех. и неперех. глаголов <strong>сов. и несов. вида</strong>:<br>
                • <strong class="hl recall">-вш-, -ш-</strong> (<em>думавший, сидевший, принёсший</em>)
              </td>
              <td>
                <em>что сделанный?</em><br>
                От <strong>переходных</strong> глаголов <strong>сов. вида</strong> <em>(реже несов.)</em>:<br>
                • <strong class="hl recall">-енн-, -ённ-, -нн-, -т-</strong> (<em>построенный, решённый</em>)
              </td>
            </tr>
          </tbody>
        </table>

        <h3>Особенности и ограничения образования</h3>
        <div class="callout callout-amber" style="margin-top: 8px; margin-bottom: 14px;">
          <ul style="margin: 0; padding-left: 20px;">
            <li>Все страдательные причастия образуются только от <strong>переходных</strong> глаголов. <strong>2 исключения</strong> (непереходные): <em class="recall">руководить → руководимый, управлять → управляемый</em>.</li>
            <li><strong>Нельзя</strong> образовать страдательные причастия наст. вр. от переходных глаголов несов. вида: <em class="recall">брить, брать, звать, ждать, колоть, молоть, полоть, клеить, писать, рубить, шить, бить, лить</em> и др., а также от глаголов на <strong>-чь</strong> (<em>беречь, печь</em>).</li>
          </ul>
        </div>

        <h3>Сколько форм причастий образуют разные глаголы</h3>
        <table>
          <tbody>
            <tr>
              <td style="width: 130px;"><span class="case-badge">4 формы</span></td>
              <td><span class="recall">Двувидовые переходные</span> (<em>ранить, казнить, адресовать, исследовать</em>) + <strong>5 глаголов</strong>: <em class="recall">читать, видеть, слышать, носить, рисовать</em></td>
            </tr>
            <tr>
              <td><span class="case-badge">3 формы</span></td>
              <td><span class="recall">Переходные глаголы несов. вида</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">2 формы</span></td>
              <td>1) <span class="recall">Переходные глаголы сов. вида</span>; 2) <span class="recall">непереходные глаголы несов. вида</span></td>
            </tr>
            <tr>
              <td><span class="case-badge">1 форма</span></td>
              <td><span class="recall">Непереходные глаголы сов. вида</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'phrase',
      shortTitle: 'Оборот и запятые',
      title: 'Причастный оборот и его обособление',
      html: `
        <p style="margin-top: 0;"><strong>Причастный оборот</strong> — причастие со своими зависимыми словами. В предложении всегда является <strong>определением</strong>.</p>

        <div class="box-green" style="margin-bottom: 14px;">
          <div class="box-title">Выделяется запятыми (обособляется), если:</div>
          <ol style="margin: 0; padding-left: 20px; font-size: 14.5px;">
            <li style="margin-bottom: 8px;">
              Стоит <strong class="recall">ПОСЛЕ</strong> определяемого существительного:<br>
              <em>Дождь<strong>, ливший с утра,</strong> к вечеру перестал.</em><br>
              <span style="font-size: 13.5px; color: var(--color-muted);">(Если стоит <strong>ДО</strong> сущ. — запятая НЕ ставится: <em><strong>Ливший с утра</strong> дождь к вечеру перестал.</em>)</span>
            </li>
            <li>
              Относится к <strong class="recall">личному местоимению</strong> (в любой позиции — и до, и после):<br>
              <em><strong>Уставшие с дороги,</strong> мы решили отдохнуть. / Мы<strong>, уставшие с дороги,</strong> решили отдохнуть.</em>
            </li>
          </ol>
        </div>

        <div class="callout callout-blue" style="margin-top: 0;">
          <strong class="label">Связи причастий:</strong> причастие <strong class="recall">согласуется</strong> с определяемым существительным (<em>построенный дом, решённая задача</em>) и <strong class="recall">управляет</strong> зависимым словом (<em>построенный дедом, решённая мною</em>).
        </div>
      `
    },
    {
      id: 'short',
      shortTitle: 'Краткие причастия',
      title: 'Краткие причастия',
      html: `
        <ul style="margin: 0 0 12px; padding-left: 20px;">
          <li>Образуются <strong>только от полных страдательных</strong> причастий.</li>
          <li>Изменяются по <strong>родам и числам</strong> (но <strong>не по падежам</strong>).</li>
          <li>Вопросы: <em>что сделан? что сделана? что сделано? что сделаны?</em></li>
          <li>В предложении <strong>всегда</strong> являются <strong class="recall">сказуемым</strong>.</li>
        </ul>
        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Железное правило:</strong> в кратких причастиях <strong>ВСЕГДА</strong> пишется <strong class="hl recall">ОДНО Н</strong>! (<em>задача реше<strong>н</strong>а, дом построе<strong>н</strong></em>)
        </div>
      `
    },
    {
      id: 'ne-rule',
      shortTitle: 'Правописание НЕ',
      title: 'Правописание «не» с причастиями',
      html: `
        <div class="grid-2">
          <div class="box-green">
            <div class="box-title">Пишется СЛИТНО</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Без <em>не</em> слово не употребляется: <em class="recall">ненавидящий, негодующий</em>.</li>
              <li>С <strong>полными</strong> причастиями, если нет противопоставления с <em>а</em> и нет зависимых слов: <em class="recall">непрочитанная книга</em>.</li>
            </ol>
          </div>
          <div class="box-blue">
            <div class="box-title">Пишется РАЗДЕЛЬНО</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Есть противопоставление с союзом <strong>а</strong>.</li>
              <li>Есть <strong>зависимое слово</strong>: <em class="recall">не прочитанная сестрою книга</em>.</li>
              <li>Со <strong>всеми краткими причастиями</strong>: <em class="recall">книга не прочитана</em>.</li>
            </ol>
          </div>
        </div>
      `
    },
    {
      id: 'nn-rule',
      shortTitle: 'Гласная и Н/НН',
      title: 'Гласная перед НН и правописание Н / НН',
      html: `
        <h3>1. Гласная перед НН (в страдательных причастиях прош. вр.)</h3>
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Инфинитив на -ать / -ять</div>
            <p style="margin: 0; color: var(--color-ink-2);">Гласные <strong>а / я сохраняются</strong> перед <strong>-нн-</strong>:<br>
              <em>показ<strong>а</strong>ть → показа<span class="hl recall">нн</span>ый</em>,<br>
              <em>засе<strong>я</strong>ть → засея<span class="hl recall">нн</span>ый</em>.
            </p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Инфинитив на -ить / -еть (или согл.)</div>
            <p style="margin: 0; color: var(--color-ink-2);">Пишутся суффиксы <strong class="hl recall">-енн- / -ённ-</strong>:<br>
              <em>реш<strong>и</strong>ть → реш<span class="hl recall">ённ</span>ый</em>,<br>
              <em>увид<strong>е</strong>ть → увид<span class="hl recall">енн</span>ый</em>.
            </p>
          </div>
        </div>

        <h3>2. Н и НН в причастиях и отглагольных прилагательных</h3>
        <div class="box-blue" style="margin-bottom: 12px;">
          <div class="box-title">Пишется ОДНА Н</div>
          <p style="margin: 0 0 8px; font-size: 14px;">В отглагольных прилагательных от глаголов <strong>несов. вида без приставки</strong> и без зависимых слов: <em class="recall">жареный, крашеный, раненый солдат</em>.</p>
          <p style="margin: 0; font-size: 14px;"><strong>Исключения (одна Н):</strong> <em class="recall">посажёный (отец), назва́ный (брат), прида́ное, смышлёный</em>.</p>
        </div>

        <div class="box-green" style="margin-bottom: 14px;">
          <div class="box-title">Пишется НН (5 случаев)</div>
          <ol style="margin: 0; padding-left: 20px; font-size: 14px;">
            <li>Есть любая приставка (кроме <em>не-</em>): <em class="recall">покрашенный, израненный</em>.</li>
            <li>Есть зависимое слово: <em class="recall">раненный в бою солдат</em>.</li>
            <li>Слова на <strong>-ованный / -ёванный</strong>: <em class="recall">организованный</em> (<strong>кроме</strong> <em class="recall">кованый, жёваный</em>, но с приставкой — <em>подкованный</em>).</li>
            <li>Отглагольные прилагательные с приставками: <em class="recall">поношенный костюм, умеренный климат, доверенное лицо</em>.</li>
            <li><strong>Исключения</strong> (бесприставочные или с <em>не-</em>): <em class="recall">желанный, священный, неслыханный, негаданный, нечаянный, невиданный, нежданный, неожиданный</em>.</li>
          </ol>
        </div>

        <h3>3. Важно различать прилагательное и причастие</h3>
        <div class="compare-grid" style="margin-bottom: 0;">
          <div class="compare-card">
            <span class="tag tag-self">Прилагательное (какой?)</span>
            <p class="sentence"><strong>рассеянный</strong> мальчик<br><strong>организованный</strong> мальчик</p>
            <p class="explain">Обозначает постоянное качество, свойство характера.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-prep">Причастие (что сделанный?)</span>
            <p class="sentence"><strong>рассеянная</strong> по полю пшеница<br><strong>организованный</strong> вечер</p>
            <p class="explain">Обозначает признак по конкретному действию.</p>
          </div>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Какие суффиксы у действительных и страдательных причастий настоящего времени? Назови исключение.',
      a: '<strong>Действительные:</strong> I спр. <em>-ущ-, -ющ-</em>; II спр. <em>-ащ-, -ящ-</em>.<br><strong>Страдательные:</strong> I спр. <em>-ом-, -ем-</em>; II спр. <em>-им-</em>.<br><strong>Исключение:</strong> <em>двигать (I спр.) → движ<strong>им</strong>ый</em>.'
    },
    {
      q: 'От каких 2 непереходных глаголов (в виде исключения) образуются страдательные причастия?',
      a: '<em>руководить → <strong>руководимый</strong></em> и <em>управлять → <strong>управляемый</strong></em>.'
    },
    {
      q: 'Когда причастный оборот выделяется запятыми, даже если стоит ДО определяемого слова?',
      a: 'Когда он относится к <strong>личному местоимению</strong> (например: <em>Уставшие с дороги, мы решили отдохнуть</em>).'
    },
    {
      q: 'Сколько Н пишется в кратких причастиях? И как с ними пишется НЕ?',
      a: 'В кратких причастиях <strong>всегда ОДНО Н</strong>, а <strong>НЕ</strong> со всеми краткими причастиями пишется <strong>раздельно</strong> (<em>книга не прочитана</em>).'
    },
    {
      q: 'Объясни написание: раненый солдат vs раненный в бою солдат; кованый vs подкованный; показанный vs решённый.',
      a: '• <em>раненый</em> — без приставки и зависимых слов (1 Н); <em>раненный в бою</em> — есть зависимое слово (НН).<br>• <em>кованый</em> — исключение на -ова- (1 Н); <em>подкованный</em> — добавилась приставка (НН).<br>• <em>показ<strong>а</strong>ть → показанный</em> (а сохраняется); <em>реш<strong>и</strong>ть → решённый</em> (-ить меняется на -ённ-).'
    }
  ]
});
