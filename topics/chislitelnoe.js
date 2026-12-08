window.registerTopic({
  id: 'chislitelnoe',
  order: 30,
  category: 'Самостоятельные части речи',
  title: 'Имя числительное',
  sourceNote: 'конспект',
  summary: 'Простые, сложные и составные; целые, дробные и собирательные; склонение (40/90/100, полтора, оба/обе), Ь в числительных и порядковые.',
  tags: ['числительное', 'количественные', 'порядковые', 'целые', 'дробные', 'собирательные', 'полтора', 'полтораста', 'сорок девяносто сто', 'оба обе', 'склонение', 'мягкий знак'],
  definitionHtml: '<strong>Имя числительное</strong> — это самостоятельная часть речи, которая обозначает <span class="recall">количество предметов</span> или <span class="recall">порядок при счёте</span>.',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Признаки и состав',
      title: 'Признаки и разряды числительных по составу',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Постоянные признаки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Разряд по значению:</strong> количественное (<em>целое / дробное / собирательное</em>) или порядковое.</li>
              <li><strong>Разряд по составу:</strong> простое / сложное / составное.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Непостоянные признаки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>У количественных:</strong> только <span class="recall">падеж</span> (кроме <em>один</em> — род, число, падеж; <em>два, полтора, оба/обе</em> — род, падеж).</li>
              <li><strong>У порядковых:</strong> <span class="recall">род, число, падеж</span>.</li>
            </ul>
          </div>
        </div>

        <h3>Разряды по составу</h3>
        <div class="grid-3" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Простые</div>
            <p>Одно слово, <strong>один корень</strong>.</p>
            <div class="chips"><span class="chip recall">пять</span><span class="chip recall">сорок</span><span class="chip recall">тысяча</span></div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Сложные</div>
            <p>Одно слово, <strong>два корня</strong>.</p>
            <div class="chips"><span class="chip recall">пятьдесят</span></div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Составные</div>
            <p><strong>Два и более</strong> слов.</p>
            <div class="chips"><span class="chip recall">двадцать пять</span></div>
          </div>
        </div>

        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Не путать с другими частями речи:</strong>
          <em>пятёрка, сотня</em> — <span class="recall">существительные</span>;
          <em>двойной</em> — <span class="recall">прилагательное</span>;
          <em>удвоить</em> — <span class="recall">глагол</span>;
          <em>вдвоём</em> — <span class="recall">наречие</span>.
        </div>
      `
    },
    {
      id: 'whole',
      shortTitle: 'Целые',
      title: 'Количественные: А. Целые числительные',
      html: `
        <div class="callout callout-blue" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Количественные числительные (сколько?):</strong> делятся на <strong>целые</strong>, <strong>дробные</strong> и <strong>собирательные</strong>. В предложении количественное числительное вместе с существительным является <strong class="recall">одним членом предложения</strong>.
        </div>

        <h3>Правописание мягкого знака (Ь)</h3>
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">Ь на конце</div>
            <p style="margin: 0; font-size: 14px;"><strong>От 5 до 20 и 30</strong> (<em>пят<strong>ь</strong>, двадцат<strong>ь</strong>, тридцат<strong>ь</strong></em>). Склоняются как сущ. ж. р. 3-го скл. (в Р., Д., П. п. — окончание <strong class="hl recall">-и</strong>).</p>
          </div>
          <div class="box-purple">
            <div class="box-title">Ь посередине (после 1-го корня)</div>
            <p style="margin: 0; font-size: 14px;"><strong>От 50 до 80</strong> и <strong>от 500 до 900</strong> (<em>восем<span class="hl recall">ь</span>десят, пят<span class="hl recall">ь</span>сот</em>).</p>
          </div>
        </div>

        <h3>Особенности склонения целых числительных</h3>
        <ul style="margin: 0 0 12px; padding-left: 20px; font-size: 14.5px;">
          <li>У <strong>сложных</strong> склоняется <strong>каждая часть</strong> (<em>пятьюдесятью, шестьюстами</em>).</li>
          <li>У <strong>составных</strong> изменяется <strong>каждое слово и каждая часть слова</strong> (см. таблицу ниже).</li>
          <li><strong>1000</strong> склоняется как сущ. 1-го скл.; <strong>миллион, миллиард</strong> — как сущ. м. р. 2-го скл.</li>
          <li><strong>300</strong> и <strong>400</strong> имеют окончание <strong>-а</strong> (<em>трист<strong>а</strong>, четырест<strong>а</strong></em>).</li>
        </ul>

        <div class="box-blue" style="margin-bottom: 14px;">
          <div class="box-title">40, 90, 100 — только 2 падежные формы!</div>
          <p style="margin: 0; font-size: 14.5px;">
            • <strong>И. п., В. п.:</strong> <span class="recall">сорок, девяносто, сто</span><br>
            • <strong>Р., Д., Т., П. п.:</strong> <span class="recall">сорок<strong>а</strong>, девяност<strong>а</strong>, ст<strong>а</strong></span>
          </p>
        </div>

        <h3>Образец склонения составного целого числительного</h3>
        <table>
          <tbody>
            <tr><td style="width: 90px;"><span class="case-badge">И. п.</span></td><td>триста сорок пять</td></tr>
            <tr><td><span class="case-badge">Р. п.</span></td><td><span class="recall">трёхсот сорока пяти</span></td></tr>
            <tr><td><span class="case-badge">Д. п.</span></td><td><span class="recall">трёмстам сорока пяти</span></td></tr>
            <tr><td><span class="case-badge">В. п.</span></td><td>триста сорок пять</td></tr>
            <tr><td><span class="case-badge">Т. п.</span></td><td><span class="recall">тремястами сорока пятью</span></td></tr>
            <tr><td><span class="case-badge">П. п.</span></td><td><span class="recall">о трёхстах сорока пяти</span></td></tr>
          </tbody>
        </table>

        <h3>Сочетаемость с существительными</h3>
        <div class="grid-3">
          <div class="subcard">
            <div class="subcard-title">После 1</div>
            <p style="margin: 0; color: var(--color-ink-2);"><strong>И. п. ед. ч.</strong><br><em>один стул</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">После 2, 3, 4</div>
            <p style="margin: 0; color: var(--color-ink-2);"><strong class="recall">Р. п. ед. ч.</strong><br><em>два, три, четыре стула</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">От 5 и далее</div>
            <p style="margin: 0; color: var(--color-ink-2);"><strong class="recall">Р. п. мн. ч.</strong><br><em>пять, двадцать стульев</em></p>
          </div>
        </div>
      `
    },
    {
      id: 'fractional',
      shortTitle: 'Дробные',
      title: 'Количественные: Б. Дробные числительные',
      html: `
        <ul style="margin: 0 0 12px; padding-left: 20px; font-size: 14.5px;">
          <li>По структуре — <strong>составные</strong> (числитель + знаменатель).</li>
          <li><strong>Склонение:</strong> числитель — как количественное числительное, знаменатель — как прилагательное во мн. ч.</li>
          <li>Существительное после дробного числительного <strong>всегда в Р. п.</strong> (<em>одна вторая торта</em>).</li>
        </ul>

        <table>
          <tbody>
            <tr><td style="width: 90px;"><span class="case-badge">И. п.</span></td><td>две третьи</td></tr>
            <tr><td><span class="case-badge">Р. п.</span></td><td><span class="recall">двух третьих</span></td></tr>
            <tr><td><span class="case-badge">Д. п.</span></td><td><span class="recall">двум третьим</span></td></tr>
            <tr><td><span class="case-badge">В. п.</span></td><td>две третьи</td></tr>
            <tr><td><span class="case-badge">Т. п.</span></td><td><span class="recall">двумя третьими</span></td></tr>
            <tr><td><span class="case-badge">П. п.</span></td><td><span class="recall">о двух третьих</span></td></tr>
          </tbody>
        </table>

        <h3>Полтора и полтораста (только 2 падежные формы!)</h3>
        <div class="box-blue">
          <p style="margin: 0 0 8px; font-size: 14.5px;">
            • <strong>И. п., В. п.:</strong> <span class="recall">полтора</span> (ж. р. <span class="recall">полторы</span>), <span class="recall">полтораста</span><br>
            • <strong>Р., Д., Т., П. п.:</strong> <span class="recall">пол<strong>у</strong>тора, пол<strong>у</strong>тораста</span>
          </p>
          <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);"><em>Полтора</em> изменяется по родам: <strong>полтора</strong> дома (м. р.), <strong>полторы</strong> квартиры (ж. р.).</p>
        </div>
      `
    },
    {
      id: 'collective',
      shortTitle: 'Собирательные',
      title: 'Количественные: В. Собирательные числительные',
      html: `
        <p style="margin-top: 0;">По структуре все <strong>простые</strong> (<em>двое, трое, ..., десятеро + оба, обе</em>). Суффиксы: <strong class="recall">-ой-, -ер-</strong>. Склоняются с окончаниями прилагательных во мн. ч.</p>

        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Склонение «двое»</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">двое — двоих — двоим — двоих (двое) — двоими — о двоих</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Склонение «семеро»</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">семеро — семерых — семерым — семеро (семерых) — семерыми — о семерых</p>
          </div>
        </div>

        <h3>С чем употребляются (сущ. после них стоит в Р. п. мн. ч.)</h3>
        <div class="box-green" style="margin-bottom: 14px;">
          <div class="box-title">6 допустимых групп</div>
          <ol style="margin: 0; padding-left: 20px; font-size: 14px;">
            <li>С лицами <strong>мужского пола</strong>: <em class="recall">двое товарищей</em>.</li>
            <li>С <strong>детёнышами зверей</strong>: <em class="recall">трое поросят</em>.</li>
            <li>С сущ., <strong>не имеющими ед. ч.</strong>: <em class="recall">двое ножниц</em>.</li>
            <li>С сущ. <strong>общего рода</strong>: <em class="recall">четверо сирот</em>.</li>
            <li>С <strong>личными местоимениями во мн. ч.</strong>: <em class="recall">нас двое, их трое</em>.</li>
            <li>С <strong>парными предметами</strong>: <em class="recall">двое носков</em>.</li>
          </ol>
          <p style="margin: 10px 0 0; font-size: 14px; color: var(--color-neg);"><strong>Запрет:</strong> нельзя употреблять с лицами <strong>женского пола</strong> (неправильно: <em>«трое подруг»</em> → правильно: <em>три подруги</em>).</p>
        </div>

        <h3>Оба / Обе</h3>
        <div class="compare-grid" style="margin-bottom: 0;">
          <div class="compare-card">
            <span class="tag tag-prep">ОБА (м. и ср. род)</span>
            <p class="sentence"><strong class="recall">обоих, обоим, обоими, об обоих</strong></p>
            <p class="explain">В основе пишется гласная <strong>-о-</strong> (<em>оба брата, обоих окон</em>).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-self">ОБЕ (ж. род)</span>
            <p class="sentence"><strong class="recall">обеих, обеим, обеими, об обеих</strong></p>
            <p class="explain">В основе пишется гласная <strong>-е-</strong> (<em>обе подруги, обеих книг</em>).</p>
          </div>
        </div>
      `
    },
    {
      id: 'ordinal',
      shortTitle: 'Порядковые',
      title: 'Порядковые числительные (какой? который?)',
      html: `
        <ul style="margin: 0 0 14px; padding-left: 20px; font-size: 14.5px;">
          <li>Обозначают <strong>порядок при счёте</strong>; изменяются по <strong>родам, числам и падежам</strong>.</li>
          <li>При склонении имеют <strong>окончания прилагательных</strong>.</li>
          <li><strong>Синтаксическая роль:</strong> определение или сказуемое (рядом с существительным — <strong>разные члены предложения</strong>!).</li>
        </ul>

        <div class="callout callout-green" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Главное правило склонения составных порядковых:</strong> изменяется <strong class="recall">только последнее слово</strong>!
        </div>

        <table>
          <tbody>
            <tr><td style="width: 90px;"><span class="case-badge">И. п.</span></td><td>двести сорок <strong>восьмой</strong></td></tr>
            <tr><td><span class="case-badge">Р. п.</span></td><td>двести сорок <strong class="recall">восьмого</strong></td></tr>
            <tr><td><span class="case-badge">Д. п.</span></td><td>двести сорок <strong class="recall">восьмому</strong></td></tr>
            <tr><td><span class="case-badge">В. п.</span></td><td>двести сорок <strong class="recall">восьмой (восьмого)</strong></td></tr>
            <tr><td><span class="case-badge">Т. п.</span></td><td>двести сорок <strong class="recall">восьмым</strong></td></tr>
            <tr><td><span class="case-badge">П. п.</span></td><td>о двести сорок <strong class="recall">восьмом</strong></td></tr>
          </tbody>
        </table>

        <div class="callout callout-amber">
          <strong class="label">Правописание:</strong> сложные порядковые числительные на <strong>-сотый, -тысячный, -миллионный, -миллиардный</strong> пишутся <strong class="recall">слитно</strong>: <em>двухтысячный, трёхмиллионный</em>.
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Где пишется Ь в числительных от 5 до 20, 30 и от 50 до 80, от 500 до 900?',
      a: '• <strong>5–20 и 30</strong> — на конце (<em>пят<strong>ь</strong>, тридцат<strong>ь</strong></em>).<br>• <strong>50–80 и 500–900</strong> — посередине, после первого корня (<em>восем<strong>ь</strong>десят, пят<strong>ь</strong>сот</em>).'
    },
    {
      q: 'Какие 5 числительных имеют только по 2 падежные формы?',
      a: '<strong>40, 90, 100</strong> (<em>сорок/сорока, девяносто/девяноста, сто/ста</em>) и <strong>полтора, полтораста</strong> (<em>полтора/полутора, полтораста/полутораста</em>).'
    },
    {
      q: 'В чём разница в склонении составных количественных и составных порядковых числительных?',
      a: 'У составных <strong>количественных</strong> изменяется <strong>каждое слово и каждая часть</strong> (<em>тремястами сорока пятью</em>), а у составных <strong>порядковых</strong> — только <strong>последнее слово</strong> (<em>двести сорок восьмым</em>).'
    },
    {
      q: 'Можно ли сказать «трое подруг» и «обеих братьев»?',
      a: '<strong>Нет!</strong> Собирательные не употребляются с лицами женского пола (правильно: <em>три подруги</em>). С мужским и средним родом используется <strong>оба → обоих</strong> (правильно: <em>обоих братьев</em>, но <em>обеих подруг</em>).'
    },
    {
      q: 'В каком падеже и числе стоит существительное после 1, после 2/3/4 и после 5+?',
      a: '• После <strong>1</strong> — И. п. ед. ч. (<em>один стул</em>).<br>• После <strong>2, 3, 4</strong> — Р. п. ед. ч. (<em>три стула</em>).<br>• От <strong>5 и далее</strong> — Р. п. мн. ч. (<em>пять стульев</em>).'
    },
    {
      q: 'Какой частью речи являются слова: пятёрка, двойной, удвоить, вдвоём?',
      a: '<em>пятёрка</em> — сущ., <em>двойной</em> — прил., <em>удвоить</em> — глагол, <em>вдвоём</em> — наречие (ни одно из них не числительное!).'
    }
  ]
});
