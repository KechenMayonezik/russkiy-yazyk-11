window.registerTopic({
  id: 'orfografiya',
  order: 8,
  category: 'Орфография',
  title: 'Орфография: корни и приставки',
  sourceNote: 'программа 11 кл.',
  summary: 'Все 4 группы корней с чередованием и их исключения, О/Ё после шипящих, И/Ы после Ц, непроизносимые согласные, приставки на -З/-С, ПРЕ-/ПРИ-, И/Ы после приставок.',
  tags: ['орфография', 'чередование гласных', 'корни с чередованием', 'пре и при', 'приставки на з и с', 'о и ё после шипящих', 'и и ы после ц', 'и и ы после приставок', 'непроизносимые согласные'],
  definitionHtml: '<strong>Орфография</strong> — система правил <span class="recall">правильного написания слов</span>. В этом разделе собраны все ключевые правила правописания корней и приставок для экзамена.',
  sections: [
    {
      id: 'alternating-roots',
      shortTitle: 'Чередование в корне',
      title: 'Корни с чередованием гласных (4 группы)',
      html: `
        <p style="margin-top: 0;"><strong>Важно:</strong> корни с чередованием <strong>нельзя</strong> проверять ударением!</p>

        <h3>1. Зависят от СУФФИКСА -А- после корня</h3>
        <table>
          <thead>
            <tr><th style="width: 34%;">Корни</th><th>Правило и исключения</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>-бир-/-бер-, -дир-/-дер-, -мир-/-мер-, -пир-/-пер-, -тир-/-тер-, -блист-/-блест-, -жиг-/-жег-, -стил-/-стел-, -чит-/-чет-</strong></td>
              <td>Есть суффикс <strong>-а-</strong> → пишем <strong class="hl recall">И</strong> (<em>соб<strong>и</strong>рать, бл<strong>и</strong>стать</em>); нет → <strong class="hl recall">Е</strong> (<em>соб<strong>е</strong>ру, бл<strong>е</strong>стеть</em>).<br>
              <strong>Исключения:</strong> <em class="recall">сочетать, сочетание, чета</em>.</td>
            </tr>
            <tr>
              <td><strong>-кас- / -кос-</strong></td>
              <td>Есть <strong>-а-</strong> → <strong class="hl recall">А</strong> (<em>к<strong>а</strong>саться</em>); нет → <strong class="hl recall">О</strong> (<em>к<strong>о</strong>снуться</em>).</td>
            </tr>
            <tr>
              <td><strong>-им- / -ин- ↔ -а- / -я-</strong></td>
              <td>Есть <strong>-а-</strong> → <strong class="hl recall">-им-/-ин-</strong> (<em>сн<strong>им</strong>ать, нач<strong>ин</strong>ать</em>); нет → <em>снять, начать</em>.</td>
            </tr>
          </tbody>
        </table>

        <h3>2. Зависят от УДАРЕНИЯ</h3>
        <table>
          <tbody>
            <tr><td style="width: 24%;"><strong>-гар- / -гор-</strong></td><td>Под ударением <strong>А</strong> (<em>зага́р</em>), без ударения <strong class="hl recall">О</strong> (<em>заг<strong>о</strong>реть</em>). <strong>Искл.:</strong> <em class="recall">выгарки, изгарь, пригарь</em>.</td></tr>
            <tr><td><strong>-зар- / -зор-</strong></td><td>Без ударения <strong class="hl recall">А</strong> (<em>з<strong>а</strong>ря́, оз<strong>а</strong>рить</em>), под ударением как слышится (<em>зо́ри, за́рево</em>). <strong>Искл.:</strong> <em class="recall">зорянка</em>.</td></tr>
            <tr><td><strong>-клан- / -клон-, -твар- / -твор-</strong></td><td>Без ударения <strong class="hl recall">О</strong> (<em>накл<strong>о</strong>ниться, тв<strong>о</strong>рить</em>), под ударением как слышится. <strong>Искл.:</strong> <em class="recall">утварь</em>.</td></tr>
            <tr><td><strong>-плав- / -плов-</strong></td><td>Всегда <strong>А</strong> (<em>пла́вать, поплаво́к</em>), кроме <strong class="hl recall">пловец, пловчиха</strong> (и <em>плывун</em>).</td></tr>
          </tbody>
        </table>

        <h3>3. Зависят от КОНЕЧНОЙ СОГЛАСНОЙ корня</h3>
        <table>
          <tbody>
            <tr><td style="width: 24%;"><strong>-лаг- / -лож-</strong></td><td>Перед <strong>г</strong> → <strong class="hl recall">А</strong> (<em>изл<strong>а</strong>гать</em>), перед <strong>ж</strong> → <strong class="hl recall">О</strong> (<em>изл<strong>о</strong>жить</em>). <strong>Искл.:</strong> <em class="recall">полог</em>.</td></tr>
            <tr><td><strong>-раст- / -ращ- / -рос-</strong></td><td>Перед <strong>ст, щ</strong> → <strong class="hl recall">А</strong> (<em>р<strong>а</strong>стение, выр<strong>а</strong>щенный</em>); перед <strong>с</strong> → <strong class="hl recall">О</strong> (<em>выр<strong>о</strong>с</em>).<br><strong>Искл.:</strong> <em class="recall">росток, Ростов, Ростислав, ростовщик, отрасль</em>.</td></tr>
            <tr><td><strong>-скак- / -скоч-</strong></td><td>Перед <strong>к</strong> → <strong class="hl recall">А</strong> (<em>ск<strong>а</strong>кать</em>), перед <strong>ч</strong> → <strong class="hl recall">О</strong> (<em>выск<strong>о</strong>чить</em>). <strong>Искл.:</strong> <em class="recall">скачок, скачу</em>.</td></tr>
          </tbody>
        </table>

        <h3>4. Зависят от СМЫСЛА</h3>
        <table>
          <tbody>
            <tr><td style="width: 24%;"><strong>-мак- / -мок-</strong></td><td><strong>-мак-</strong> = «погружать в жидкость» (<em>м<strong>а</strong>кать хлеб</em>); <strong>-мок-</strong> = «пропускать жидкость» (<em>пром<strong>о</strong>кнуть под дождём, непром<strong>о</strong>каемый</em>).</td></tr>
            <tr><td><strong>-равн- / -ровн-</strong></td><td><strong>-равн-</strong> = «равный, одинаковый» (<em>ур<strong>а</strong>внение, ср<strong>а</strong>внить</em>); <strong>-ровн-</strong> = «ровный, гладкий» (<em>подр<strong>о</strong>внять кусты</em>).<br><strong>Искл.:</strong> <em class="recall">равнина, ровесник, поровну, уровень</em>.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'sibilants-ts',
      shortTitle: 'Шипящие, Ц, непроизносимые',
      title: 'О/Ё после шипящих, И/Ы после Ц и непроизносимые согласные',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">О / Ё после шипящих (Ж, Ч, Ш, Щ)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>В корне:</strong> если есть проверочное с <strong>Е</strong> → <strong class="hl recall">Ё</strong> (<em>ш<strong>ё</strong>лк — шелка, ч<strong>ё</strong>рный — чернеть</em>); нет → <strong class="hl recall">О</strong> (<em>крыж<strong>о</strong>вник, шорох, шов, капюшон, шоколад</em>).<br><em>Ожёг руку (гл.) vs ожог руки (сущ.)!</em></li>
              <li><strong>В суффиксах и окончаниях сущ., прил., наречий:</strong> под ударением <strong class="hl recall">О</strong> (<em>свечо́й, девчо́нка, ежо́вый, горячо́</em>), без ударения <strong>Е</strong> (<em>ту́чей, плю́шевый</em>).</li>
              <li><strong>В глаголах, причастиях и отглагольных сущ. (-ёр-):</strong> всегда <strong class="hl recall">Ё</strong> (<em>печёт, решённый, тушёнка, дирижёр</em>).</li>
            </ul>
          </div>

          <div class="box-blue">
            <div class="box-title">И / Ы после Ц</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>В корне:</strong> пишется <strong class="hl recall">И</strong> (<em>ц<strong>и</strong>рк, ц<strong>и</strong>фра</em>).<br><strong>Исключения:</strong> <em class="recall">цыган, на цыпочках, цыплёнок, цыкнуть, цыц</em>.</li>
              <li><strong>В словах на -ЦИЯ:</strong> всегда <strong class="hl recall">И</strong> (<em>станция, революция</em>).</li>
              <li><strong>В окончаниях и суффиксе -ЫН-:</strong> пишется <strong class="hl recall">Ы</strong> (<em>огурц<strong>ы</strong>, бледнолиц<strong>ы</strong>й, сестриц<strong>ы</strong>н</em>).</li>
            </ul>
          </div>
        </div>

        <div class="subcard">
          <div class="subcard-title">Непроизносимые согласные в корне (СТН, ЗДН, ЛНЦ, РДЦ)</div>
          <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
            Проверяем однокоренным словом, где согласный слышится отчётливо: <em>чес<strong>т</strong>ный (честь), поз<strong>д</strong>ний (опоздать), со<strong>л</strong>нце (солнечный)</em>.<br>
            <strong>Ловушки (НЕТ буквы Т!):</strong> <em class="recall">опасный (опасен), ужасный, прекрасный, чудесный, искусный (искусство), вкусный, ровесник, участвовать, яства, шествовать</em>.<br>
            <strong>Словарные (запомнить!):</strong> <em class="recall">лес<strong>т</strong>ница, чувс<strong>т</strong>во, праз<strong>д</strong>ник, сверс<strong>т</strong>ник</em>.
          </p>
        </div>
      `
    },
    {
      id: 'prefixes',
      shortTitle: 'Приставки (З/С, ПРЕ/ПРИ)',
      title: 'Правописание приставок и И/Ы после приставок',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">1. Неизменяемые приставки</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              <em>в-, во-, до-, за-, на-, над-, о-, об-, от-, пере-, по-, под-, пред-, про-, с-</em> пишутся всегда одинаково.<br>
              <strong>Приставки З- не бывает!</strong> Пишем <strong class="hl recall">с</strong><em>делать, сдать, сжать</em>.<br>
              <em>Но в корне:</em> <em class="recall">здесь, здание, здоровье, ни зги</em>.
            </p>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Приставки на -З / -С</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              <em>без-/бес-, воз-/вос-, из-/ис-, низ-/нис-, раз-/рас-, чрез-/черес-</em>:<br>
              • перед звонким согласным и гласным → <strong class="hl recall">З</strong> (<em>ра<strong>з</strong>бить</em>);<br>
              • перед глухим согласным → <strong class="hl recall">С</strong> (<em>ра<strong>с</strong>писать</em>).
            </p>
          </div>
        </div>

        <h3>3. Приставки ПРЕ- и ПРИ-</h3>
        <div class="grid-2" style="margin-bottom: 12px;">
          <div class="box-green">
            <div class="box-title">ПРИ- (4 значения)</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Приближение, присоединение:</strong> <em class="recall">приехать, пришить</em>.</li>
              <li><strong>Близость к чему-либо:</strong> <em class="recall">пришкольный, приморский</em>.</li>
              <li><strong>Неполнота действия:</strong> <em class="recall">приоткрыть, присесть</em>.</li>
              <li><strong>Доведение до конца:</strong> <em class="recall">придумать, приучить</em>.</li>
            </ol>
          </div>
          <div class="box-purple">
            <div class="box-title">ПРЕ- (2 значения)</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>= «очень»:</strong> <em class="recall">предобрый, премудрый</em>.</li>
              <li><strong>= приставке «пере-»:</strong> <em class="recall">преградить, прервать, преступник</em>.</li>
            </ol>
            <p style="margin: 8px 0 0; font-size: 13px; color: var(--color-muted);"><strong>Различай по смыслу:</strong> <em>пр<strong>е</strong>бывать</em> (находиться) — <em>пр<strong>и</strong>бывать</em> (приезжать); <em>пр<strong>е</strong>зирать</em> (не уважать) — <em>пр<strong>и</strong>зирать</em> (приютить); <em>пр<strong>е</strong>дать</em> (изменить) — <em>пр<strong>и</strong>дать</em> (добавить); <em>пр<strong>е</strong>клоняться</em> (уважать) — <em>пр<strong>и</strong>клонить</em> (наклонить).</p>
          </div>
        </div>

        <h3>4. И / Ы после приставок</h3>
        <div class="callout callout-blue" style="margin-top: 0;">
          <ul style="margin: 0; padding-left: 20px;">
            <li>После <strong>русских приставок на согласную</strong> начальная <strong>И</strong> корня меняется на <strong class="hl recall">Ы</strong>: <em>играть → с<strong>ы</strong>грать, раз<strong>ы</strong>скать, пред<strong>ы</strong>стория</em>.</li>
            <li><strong>И СОХРАНЯЕТСЯ:</strong> после приставок <strong class="recall">меж-, сверх-</strong> (<em>межинститутский, сверхинтересный</em>), после <strong>иноязычных</strong> приставок (<em class="recall">дез-, контр-, пост-, суб-, супер-, транс-, пан-</em>: <em>дезинфекция, контригра, суперигра</em>), в сложных словах (<em>пединститут</em>) и в слове-исключении <strong class="hl recall">взимать</strong>.</li>
          </ul>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Назови исключения для корней -раст-/-ращ-/-рос- и -равн-/-ровн-.',
      a: '• <strong>-раст-/-рос-:</strong> <em>росток, Ростов, Ростислав, ростовщик, отрасль</em>.<br>• <strong>-равн-/-ровн-:</strong> <em>равнина, ровесник, поровну, уровень</em>.'
    },
    {
      q: 'Вставь буквы: ож…г руку (гл.) vs ож…г руки (сущ.), девч…нка, туш…нка, ц…ган, станц…я, сестриц…н.',
      a: '<em>ож<strong>ё</strong>г руку</em> (гл.), <em>ож<strong>о</strong>г руки</em> (сущ.), <em>девч<strong>о</strong>нка</em> (ударн. суф. сущ.), <em>туш<strong>ё</strong>нка</em> (отглагольное), <em>ц<strong>ы</strong>ган</em> (искл.), <em>станц<strong>и</strong>я</em> (-ция), <em>сестриц<strong>ы</strong>н</em> (-ын-).'
    },
    {
      q: 'Где пишется ПРЕ-, а где ПРИ-: пр…бывать в городе vs пр…бывать на вокзал; пр…дать друга vs пр…дать форму?',
      a: '<em>пр<strong>е</strong>бывать в городе</em> (= находиться), <em>пр<strong>и</strong>бывать на вокзал</em> (= приближаться);<br><em>пр<strong>е</strong>дать друга</em> (= изменить), <em>пр<strong>и</strong>дать форму</em> (= добавить).'
    },
    {
      q: 'И или Ы: пред…дущий, меж…нститутский, сверх…нтересный, дез…нфекция, без…нтересный, вз…мать?',
      a: '<strong>Ы:</strong> <em>пред<strong>ы</strong>дущий, без<strong>ы</strong>нтересный</em>.<br><strong>И:</strong> <em>меж<strong>и</strong>нститутский, сверх<strong>и</strong>нтересный, дез<strong>и</strong>нфекция, вз<strong>и</strong>мать</em>.'
    },
    {
      q: 'В каких из этих слов НЕТ непроизносимой согласной Т: чес…ный, опас…ный, сверс…ник, ровес…ник, искус…ный?',
      a: '<strong>Без Т:</strong> <em>опасный, ровесник, искусный</em>.<br><strong>С Т:</strong> <em>чес<strong>т</strong>ный, сверс<strong>т</strong>ник</em>.'
    }
  ]
});
