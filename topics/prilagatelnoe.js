window.registerTopic({
  id: 'prilagatelnoe',
  order: 20,
  category: 'Самостоятельные части речи',
  title: 'Имя прилагательное',
  sourceNote: 'конспект',
  summary: 'Падежные окончания, краткие формы, 3 разряда и их переход, степени сравнения, НЕ с прилагательными, суффиксы (-к-/-ск-, -ов-/-ев-) и Н/НН.',
  tags: ['прилагательное', 'качественные', 'относительные', 'притяжательные', 'краткое прилагательное', 'степени сравнения', 'не с прилагательными', 'суффиксы', 'к и ск', 'н и нн', 'оловянный деревянный стеклянный', 'ветреный'],
  definitionHtml: '<strong>Имя прилагательное</strong> — это самостоятельная именная часть речи, которая обозначает <span class="recall">признак предмета или принадлежность</span> и отвечает на вопросы <em>какой? чей?</em>',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Признаки и окончания',
      title: 'Признаки, синтаксическая роль и падежные окончания',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Постоянные и непостоянные признаки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Постоянный:</strong> <span class="recall">разряд</span> (качественное, относительное, притяжательное).</li>
              <li><strong>Непостоянные:</strong> <span class="recall">род, число, падеж</span> (зависят от сущ.), а у качественных — полная/краткая форма и степень сравнения.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Синтаксическая роль</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>До существительного</strong> — чаще <strong class="recall">определение</strong>: <em>Сегодня светит <strong>яркое</strong> солнце.</em></li>
              <li><strong>После существительного</strong> — обычно <strong class="recall">сказуемое</strong>: <em>Сегодня солнце <strong>яркое</strong>.</em></li>
            </ul>
          </div>
        </div>

        <h3>Падежные окончания прилагательных</h3>
        <table>
          <thead>
            <tr>
              <th>Падеж</th>
              <th>Мужской род</th>
              <th>Средний род</th>
              <th>Женский род</th>
              <th>Мн. число</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><span class="case-badge">И. п.</span></td><td><span class="recall">-ый, -ий, -ой</span></td><td><span class="recall">-ое, -ее</span></td><td><span class="recall">-ая, -яя</span></td><td><span class="recall">-ые, -ие</span></td></tr>
            <tr><td><span class="case-badge">Р. п.</span></td><td><span class="recall">-ого, -его</span></td><td><span class="recall">-ого, -его</span></td><td><span class="recall">-ой, -ей</span></td><td><span class="recall">-ых, -их</span></td></tr>
            <tr><td><span class="case-badge">Д. п.</span></td><td><span class="recall">-ому, -ему</span></td><td><span class="recall">-ому, -ему</span></td><td><span class="recall">-ой, -ей</span></td><td><span class="recall">-ым, -им</span></td></tr>
            <tr><td><span class="case-badge">В. п.</span></td><td><span class="recall">-ый, -ий, -ой, -ого, -его</span></td><td><span class="recall">-ое, -ее</span></td><td><span class="recall">-ую, -юю</span></td><td>как И. п. или Р. п.</td></tr>
            <tr><td><span class="case-badge">Т. п.</span></td><td><span class="recall">-ым, -им</span></td><td><span class="recall">-ым, -им</span></td><td><span class="recall">-ой, -ей</span></td><td><span class="recall">-ыми, -ими</span></td></tr>
            <tr><td><span class="case-badge">П. п.</span></td><td><span class="recall">-ом, -ем</span></td><td><span class="recall">-ом, -ем</span></td><td><span class="recall">-ой, -ей</span></td><td><span class="recall">-ых, -их</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'short',
      shortTitle: 'Краткая форма',
      title: 'Краткое прилагательное',
      html: `
        <ul style="margin: 0; padding-left: 20px; font-size: 14.5px;">
          <li>Образуется <strong>только от качественных</strong> прилагательных.</li>
          <li>Изменяется по <strong>родам и числам</strong>, но <strong class="recall">НЕ изменяется по падежам</strong>.</li>
          <li>В предложении бывает <strong>только <span class="recall">сказуемым</span></strong>.</li>
          <li>Отвечает на вопросы: <em>каков? какова? каково? каковы?</em></li>
        </ul>
      `
    },
    {
      id: 'types',
      shortTitle: 'Разряды',
      title: 'Разряды прилагательных и переход между ними',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 20%;">Разряд</th>
              <th style="width: 48%;">Признаки и значения</th>
              <th>Примеры и суффиксы</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Качественные</strong></td>
              <td>
                1. Имеют степени сравнения<br>
                2. Имеют краткую форму<br>
                3. Сочетаются со словом <em>«очень»</em><br>
                4. Есть синонимы и антонимы<br>
                5. Сюда относятся <strong>все цвета</strong>
              </td>
              <td>Вопрос <em>какой?</em><br>Суффикс <strong class="recall">-к-</strong> (<em>резкий</em>)</td>
            </tr>
            <tr>
              <td><strong>Относительные</strong></td>
              <td>
                Относятся:<br>
                1. ко времени (<em>вчерашний</em>)<br>
                2. к месту (<em>городской</em>)<br>
                3. к роду деятельности (<em>студенческий</em>)<br>
                4. к материалу (<em>золотой</em>)<br>
                5. к действию (<em>беговой</em>)
              </td>
              <td>Вопрос <em>какой?</em><br>Суффикс <strong class="recall">-ск-</strong><br><em>отчий</em> (какой?)</td>
            </tr>
            <tr>
              <td><strong>Притяжательные</strong></td>
              <td>Обозначают <strong>принадлежность</strong> и отвечают на вопрос <em>чей?</em></td>
              <td><em class="recall">лисий, папин, отцов</em><br>Суффиксы <strong class="recall">-ий, -ин, -ов, -ын, -нин</strong></td>
            </tr>
          </tbody>
        </table>

        <h3>Переход одного разряда в другой (в переносном значении — всегда качественное!)</h3>
        <div class="grid-3" style="margin-bottom: 10px;">
          <div class="subcard">
            <div class="subcard-title">Притяжательное</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em><span class="recall">лисья нора</span></em> (чья?)</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Относительное</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em><span class="recall">лисий воротник</span></em> (из лисы)<br><em>бархатный материал</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Качественное</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em><span class="recall">лисьи глазки</span></em> (хитрые)<br><em>бархатные ручки</em></p>
          </div>
        </div>
      `
    },
    {
      id: 'degrees',
      shortTitle: 'Степени сравнения',
      title: 'Степени сравнения качественных прилагательных',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Сравнительная степень</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Простая:</strong> суффиксы <span class="recall">-е, -ее, -ше, -же, -ей</span> (<em>глубокий → глубже</em>).</li>
              <li><strong>Составная:</strong> <span class="recall">более / менее</span> + нач. форма (<em>более красивый</em>).</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Превосходная степень</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Простая:</strong> суффиксы <span class="recall">-айш-, -ейш-</span> (<em>красивейший</em>).</li>
              <li><strong>Составная:</strong> <span class="recall">самый / наиболее / наименее</span> + нач. форма (<em>наиболее красивый, наименее глубокий</em>).</li>
            </ul>
          </div>
        </div>

        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Важно запомнить:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li>Все степени изменяются по родам, числам, падежам и бывают определениями/сказуемыми — <strong>кроме простой сравнительной степени</strong>: она <strong class="recall">не изменяется</strong> и бывает <strong>только сказуемым</strong>.</li>
            <li><strong>Грамматическая ошибка:</strong> нельзя смешивать простую и составную степени (<em>«более красивее», «самый красивейший»</em>).</li>
          </ul>
        </div>
      `
    },
    {
      id: 'ne-rule',
      shortTitle: 'Правописание НЕ',
      title: 'Правописание «не» с прилагательными',
      html: `
        <div class="grid-2" style="margin-bottom: 12px;">
          <div class="box-green">
            <div class="box-title">Пишется СЛИТНО</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Без <em>не</em> не употребляется: <em class="recall">ненавистный</em>.</li>
              <li>Нет противопоставления с <em>а</em> и можно подобрать синоним без <em>не</em>: <em class="recall">небольшой (= маленький)</em>.</li>
            </ol>
          </div>
          <div class="box-blue">
            <div class="box-title">Пишется РАЗДЕЛЬНО</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Есть противопоставление с союзом <strong>а</strong>.</li>
              <li>Есть слова-магниты: <em class="recall">нисколько не, далеко не, вовсе не, ничуть не, отнюдь не, совсем не</em>, а также слова на <strong>ни-</strong> (<em>никому не нужный</em>).</li>
            </ol>
          </div>
        </div>
        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Краткие прилагательные (всегда раздельно!):</strong> <em class="recall">не рад, не должен, не готов, не обязан, не намерен</em>.
        </div>
      `
    },
    {
      id: 'suffixes',
      shortTitle: 'Суффиксы',
      title: 'Правописание суффиксов прилагательных',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 24%;">Суффиксы</th>
              <th>Правило и примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>-К- / -СК-</strong></td>
              <td>
                • <strong class="hl recall">-к-</strong> — если основа сущ. на <strong>к, ч, ц</strong> (<em>немецкий, ткацкий</em>) ИЛИ есть краткая форма (качеств.: <em>резкий — резок</em>).<br>
                • <strong class="hl recall">-ск-</strong> — в остальных случаях (<em>французский, январский</em>).
              </td>
            </tr>
            <tr>
              <td><strong>-ЧИВ- / -ЛИВ-</strong></td>
              <td>Всегда через <strong class="hl recall">и</strong>: <em>доверч<strong>и</strong>вый</em>.</td>
            </tr>
            <tr>
              <td><strong>-ЧАТ-</strong></td>
              <td>Всегда через <strong class="hl recall">а</strong>: <em>ступенч<strong>а</strong>тый</em>.</td>
            </tr>
            <tr>
              <td><strong>-ОВ- / -ЕВ-</strong></td>
              <td>После шипящих: под ударением → <strong class="hl recall">-ов-</strong> (<em>парчо́вый, камышо́вый</em>), без ударения → <strong class="hl recall">-ев-</strong> (<em>гру́шевый, плю́шевый</em>).</td>
            </tr>
            <tr>
              <td><strong>Другие</strong></td>
              <td><strong>-оват- / -еват-</strong> (<em>беловатый</em>), <strong>-оньк- / -еньк-</strong> (<em>лёгонький, маленький</em>).</td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'nn-rule',
      shortTitle: 'Н и НН',
      title: 'Правописание Н и НН в прилагательных',
      html: `
        <div class="subcard" style="margin-bottom: 14px;">
          <div class="subcard-title">1. В непроизводных прилагательных — всегда ОДНА Н</div>
          <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;"><em class="recall">синий, красный, зелёный, юный, румяный, пряный, багряный, свиной</em></p>
        </div>

        <h3>2. В отыменных прилагательных (образованных от существительных)</h3>
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">Пишется НН</div>
            <ol style="margin: 0 0 8px; padding-left: 18px; font-size: 14px;">
              <li>Основа сущ. на <strong>н</strong>: <em class="recall">осень → осенний, камень → каменный</em>.</li>
              <li>Суффиксы <strong>-онн-, -енн-</strong>: <em class="recall">соломенный, клюквенный</em>.</li>
            </ol>
            <p style="margin: 0; font-size: 13.5px;"><strong>Искл. (одна Н):</strong> <em class="recall">ветреный, масленый</em> (но с приставкой — <strong>НН</strong>: <em>безветренный, промасленный</em>).</p>
          </div>
          <div class="box-blue">
            <div class="box-title">Пишется Н</div>
            <ol style="margin: 0 0 8px; padding-left: 18px; font-size: 14px;">
              <li>Суффикс <strong>-ин-</strong>: <em class="recall">утиный, гусиный</em>.</li>
              <li>Суффиксы <strong>-ан-, -ян-</strong>: <em class="recall">песчаный, багряный</em>.</li>
            </ol>
            <p style="margin: 0; font-size: 13.5px;"><strong>Искл. (НН):</strong> <strong class="hl recall">оловянный, деревянный, стеклянный</strong>.</p>
          </div>
        </div>

        <h3>3. В отглагольных прилагательных</h3>
        <ul style="margin: 0 0 14px; padding-left: 20px; font-size: 14px;">
          <li>От глаголов <strong>несов. вида без приставки</strong> и зависимых слов — <strong>Н</strong>: <em class="recall">жареный, пареный, варёный, крашеный</em>.</li>
          <li>При добавлении приставки (кроме <em>не-</em>) или зависимого слова — <strong>НН</strong> (становится причастием): <em class="recall">покрашенный забор, потерянный в лесу</em>.</li>
          <li>Прилагательные с приставками, похожие на причастия, тоже с <strong>НН</strong> (отвечают на <em>какой?</em>): <em class="recall">поношенный костюм</em>.</li>
        </ul>

        <div class="box-rose">
          <div class="box-title">Исключения (запомнить!)</div>
          <p style="margin: 0 0 6px; font-size: 14px;"><strong>Пишется Н:</strong> <em class="recall">посажёный (отец), смышлёный, назва́ный (брат), прида́ное</em>.</p>
          <p style="margin: 0; font-size: 14px;"><strong>Пишется НН:</strong> <em class="recall">нежданный, негаданный, невиданный, неожиданный, неслыханный, нечаянный, священный, желанный, медленный, деланный, чеканный</em>.</p>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Определи разряд прилагательного в словосочетаниях: лисья нора, лисий воротник, лисьи глазки.',
      a: '<em>лисья нора</em> (чья?) — <strong>притяжательное</strong>;<br><em>лисий воротник</em> (из лисы) — <strong>относительное</strong>;<br><em>лисьи глазки</em> (хитрые, переносн.) — <strong>качественное</strong>.'
    },
    {
      q: 'Какая форма степени сравнения прилагательного НЕ изменяется и бывает только сказуемым?',
      a: '<strong>Простая сравнительная степень</strong> (<em>глубже, красивее</em>). И нельзя смешивать степени (<em>более красивее, самый красивейший</em>).'
    },
    {
      q: 'Когда пишется суффикс -К-, а когда -СК-?',
      a: '<strong>-К-</strong> — если есть краткая форма (<em>резкий — резок</em>) или основа сущ. на <strong>к, ч, ц</strong> (<em>немецкий, ткацкий</em>).<br><strong>-СК-</strong> — в остальных случаях (<em>французский, январский</em>).'
    },
    {
      q: 'Назови исключения на -АН-/-ЯН- (пишутся с НН) и исключения на -ЕНН- (пишутся с одной Н).',
      a: '<strong>На -ан-/-ян- с НН:</strong> <em>оловянный, деревянный, стеклянный</em>.<br><strong>На -енн- с одной Н:</strong> <em>ветреный, масленый</em> (но с приставкой — <em>безветренный, промасленный</em>).'
    },
    {
      q: 'Как пишутся с НЕ краткие прилагательные: (не)рад, (не)должен, (не)готов, (не)обязан, (не)намерен?',
      a: '<strong>Всегда раздельно:</strong> <em>не рад, не должен, не готов, не обязан, не намерен</em>.'
    },
    {
      q: 'От чего зависит выбор -ОВ- / -ЕВ- после шипящих в суффиксах прилагательных?',
      a: 'От ударения: под ударением <strong>-ов-</strong> (<em>парчо́вый, камышо́вый</em>), без ударения <strong>-ев-</strong> (<em>гру́шевый, плю́шевый</em>).'
    }
  ]
});
