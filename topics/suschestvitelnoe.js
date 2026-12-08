window.registerTopic({
  id: 'suschestvitelnoe',
  order: 10,
  category: 'Самостоятельные части речи',
  title: 'Имя существительное. Морфология',
  sourceNote: 'конспект',
  summary: 'Система 10 частей речи, 3 склонения и -ия/-ий/-ие, разно- и несклоняемые, аббревиатуры, одушевлённость, число и нормы мн. ч., НЕ, суффиксы и Р. п. мн. ч.',
  tags: ['существительное', 'морфология', 'части речи', 'склонение', 'разносклоняемые', 'несклоняемые', 'аббревиатуры', 'общий род', 'одушевлённость', 'число', 'договоры', 'торты', 'чик щик', 'ик ек', 'р п мн ч'],
  definitionHtml: '<strong>Имя существительное</strong> — это самостоятельная именная часть речи, которая обозначает <span class="recall">предмет</span> и отвечает на вопросы <em>кто? что?</em>',
  sections: [
    {
      id: 'morphology',
      shortTitle: '10 частей речи',
      title: 'Морфология: система 10 частей речи',
      html: `
        <p style="margin-top: 0;"><strong>Морфология</strong> — наука о частях речи. Всего в русском языке <strong>10 частей речи</strong>:</p>
        <div class="grid-3" style="margin-bottom: 14px;">
          <div class="box-blue">
            <div class="box-title">Самостоятельные (1–6)</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Имя существительное</li>
              <li>Имя прилагательное</li>
              <li>Имя числительное</li>
              <li>Местоимение <em>(1–4 — именные, склоняются по падежам)</em></li>
              <li>Глагол <em>(особые формы: причастие, деепричастие)</em></li>
              <li>Наречие <em>(не изменяется)</em></li>
            </ol>
            <p style="margin: 6px 0 0; font-size: 12.5px; color: var(--color-muted);">Отдельно иногда выделяют <em>слова категории состояния</em>.</p>
          </div>
          <div class="box-green">
            <div class="box-title">Служебные (7–9)</div>
            <ol start="7" style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Союз</span></li>
              <li><span class="recall">Предлог</span></li>
              <li><span class="recall">Частица</span></li>
            </ol>
          </div>
          <div class="box-purple">
            <div class="box-title">Особая часть речи (10)</div>
            <ol start="10" style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Междометие</span></li>
            </ol>
          </div>
        </div>

        <div class="callout callout-blue" style="margin-top: 0;">
          <strong class="label">Признаки самостоятельных частей речи:</strong>
          а) <span class="recall">отвечают на вопросы</span>;
          б) <span class="recall">являются членами предложения</span>;
          в) <span class="recall">могут употребляться без служебных частей речи</span>.
        </div>
      `
    },
    {
      id: 'declension',
      shortTitle: 'Склонения и окончания',
      title: 'Общие признаки, 3 склонения и падежные окончания',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Постоянные признаки</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;"><span class="recall">Род, склонение, одушевлённость/неодушевлённость, собственное/нарицательное</span>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Непостоянные признаки</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;"><span class="recall">Число, падеж</span>. (Склонение — это изменение по падежам.)</p>
          </div>
        </div>

        <h3>Три склонения существительных</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 18%;">Склонение</th>
              <th>Какие существительные относятся</th>
              <th style="width: 26%;">Примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>I склонение</strong></td><td>Сущ. <strong>м. и ж. рода</strong> с окончаниями <strong>-а, -я</strong> + сущ. общего рода</td><td><em>стена, дядя, сирота</em></td></tr>
            <tr><td><strong>II склонение</strong></td><td>Сущ. <strong>м. рода с □</strong> и <strong>ср. рода с -о, -е</strong></td><td><em>дом, стол, сердце</em></td></tr>
            <tr><td><strong>III склонение</strong></td><td>Сущ. <strong>ж. рода с □ с ь</strong> на конце</td><td><em>дочь, мышь</em></td></tr>
          </tbody>
        </table>

        <h3>Таблица падежных окончаний</h3>
        <table>
          <thead>
            <tr><th>Падеж</th><th>I скл.</th><th>II скл.</th><th>III скл.</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="case-badge">И. п.</span></td><td><span class="recall">-а, -я</span></td><td><span class="recall">□, -о, -е</span></td><td><span class="recall">□</span></td></tr>
            <tr><td><span class="case-badge">Р. п.</span></td><td><span class="recall">-ы, -и</span></td><td><span class="recall">-а, -я</span></td><td><span class="recall">-и</span></td></tr>
            <tr><td><span class="case-badge">Д. п.</span></td><td><span class="recall">-е</span></td><td><span class="recall">-у, -ю</span></td><td><span class="recall">-и</span></td></tr>
            <tr><td><span class="case-badge">В. п.</span></td><td><span class="recall">-у, -ю</span></td><td><span class="recall">□, -о, -е</span></td><td><span class="recall">□</span></td></tr>
            <tr><td><span class="case-badge">Т. п.</span></td><td><span class="recall">-ой, -ей</span></td><td><span class="recall">-ом, -ем</span></td><td><span class="recall">-ью</span></td></tr>
            <tr><td><span class="case-badge">П. п.</span></td><td><span class="recall">-е</span></td><td><span class="recall">-е</span></td><td><span class="recall">-и</span></td></tr>
          </tbody>
        </table>

        <div class="callout callout-amber" style="margin-bottom: 14px;">
          <strong class="label">Особые случаи склонения (на -ия, -ий, -ие):</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><strong>I скл. на -ия</strong> → в <strong>Р., Д., П. п.</strong> окончание <strong class="hl recall">-и</strong>: <em>армия → нет арми<strong>и</strong>, к арми<strong>и</strong>, об арми<strong>и</strong></em> (но В. п. <em>армию</em>, Т. п. <em>армией</em>).</li>
            <li><strong>II скл. на -ий (м. р.) и -ие (ср. р.)</strong> → только в <strong>П. п.</strong> окончание <strong class="hl recall">-и</strong>: <em>гений → о гени<strong>и</strong></em>; <em>здание → о здани<strong>и</strong></em>.</li>
          </ul>
        </div>

        <div class="subcard">
          <div class="subcard-title">НЕ относятся ни к одному из 3 склонений (4 группы)</div>
          <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
            <li><strong>Несклоняемые</strong> (<em>кафе, метро, радио</em>).</li>
            <li><strong>Разносклоняемые</strong> (<em>бремя, время, племя</em>).</li>
            <li><strong>Субстантивированные</strong> (перешедшие из прилагательных: <em>запятая, домовой, портной</em>).</li>
            <li><strong>Не имеющие ед. ч.</strong> (<em>ножницы, джинсы, ворота, брюки</em>).</li>
          </ol>
        </div>
      `
    },
    {
      id: 'special-nouns',
      shortTitle: 'Разно-/несклоняемые',
      title: 'Разносклоняемые, несклоняемые, аббревиатуры, общий род и профессии',
      html: `
        <div class="box-purple" style="margin-bottom: 14px;">
          <div class="box-title">Разносклоняемые существительные (12 слов)</div>
          <p style="margin: 0 0 6px; font-size: 14px;"><strong>10 на -мя (ср. р.):</strong> <em class="recall">бремя, время, вымя, знамя, имя, семя, пламя, племя, стремя, темя</em> + <strong class="recall">путь</strong> (м. р.) и <strong class="recall">дитя</strong> (ср. р.).</p>
          <p style="margin: 0; font-size: 13.5px; color: var(--color-muted);">В Р., Д., П. п. — окончание <strong>-и</strong> (как 3 скл.), а в Т. п. — <strong>-ем / -ём</strong> (как 2 скл.): <em>пламени — пламенем; пути — путём; дитяти — дитём / дитятей</em>.</p>
        </div>

        <h3>Несклоняемые (иноязычные) существительные</h3>
        <ul style="margin: 0 0 12px; padding-left: 20px; font-size: 14px;">
          <li><strong>Средний род:</strong> большинство неодушевлённых (<em>кафе, метро, шоссе, радио</em>).</li>
          <li><strong>Мужской род:</strong> лица м. п. (<em>маэстро, денди, атташе</em>); животные и птицы (<em>кенгуру, колибри, пони</em> — при указании на самку ж. р.); ветры (<em>торнадо, сирокко</em>) и слово <em>кофе</em> (традиционно м. р.).</li>
          <li><strong>По родовому слову</strong> (география и отдельные предметы):
            <em>Баку, Дели, Осло</em> (город — <strong class="recall">м. р.</strong>);
            <em>Миссисипи</em> (река — <strong class="recall">ж. р.</strong>);
            <em>авеню</em> (улица — <strong class="recall">ж. р.</strong>);
            <em>кольраби</em> (капуста — <strong class="recall">ж. р.</strong>);
            <em>салями</em> (колбаса — <strong class="recall">ж. р.</strong>);
            <em>пенальти</em> (удар — <strong class="recall">м. р.</strong>);
            <em>торнадо</em> (ураган — <strong class="recall">м. р.</strong>).
          </li>
        </ul>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Аббревиатуры (сложносокращённые)</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              Род определяется <strong>по главному слову расшифровки</strong>: <em>БГУ (университет — м. р.), АТС (станция — ж. р.)</em>.<br>
              <strong>Исключения:</strong> <em class="recall">МИД, ВУЗ</em> — м. р. (склоняются как сущ. 2 скл.).
            </p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Общий род и профессии</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              • <strong>Общий род</strong> (1 скл., на <em>-а/-я</em>): <em>задира, забияка, непоседа, неряха</em> — род по контексту (<em>Ваш сын такой неряха / Ваша дочь такая неряха</em>).<br>
              • <strong>Профессии</strong> (<em>доктор, врач, юрист, судья, экономист</em>) — <strong>м. р.</strong>; у многих есть пары (<em>спортсмен — спортсменка, певец — певица, пловец — пловчиха</em>).
            </p>
          </div>
        </div>
      `
    },
    {
      id: 'animacy',
      shortTitle: 'Одушевлённость',
      title: 'Одушевлённость и неодушевлённость',
      html: `
        <p style="margin-top: 0;">Определяется по смыслу (живое / неживое) и <strong>грамматически — по В. п. мн. ч.</strong>: если <strong>В. п. = Р. п.</strong> (<em>кого?</em>) → <strong class="recall">одушевлённое</strong>; если <strong>В. п. = И. п.</strong> (<em>что?</em>) → <strong class="recall">неодушевлённое</strong>.</p>

        <div class="grid-2">
          <div class="box-green">
            <div class="box-title">Грамматически ОДУШЕВЛЁННЫЕ (ловушки!)</div>
            <p style="margin: 0; font-size: 14px;"><em class="recall">кукла, мертвец, покойник, валет, дама, ферзь, слон, король, русалка, леший, робот, терминатор, кощей</em></p>
          </div>
          <div class="box-blue">
            <div class="box-title">Грамматически НЕОДУШЕВЛЁННЫЕ (ловушки!)</div>
            <p style="margin: 0; font-size: 14px;"><em class="recall">труп, народ, молодёжь, толпа, армия, стадо, гвардия</em></p>
          </div>
        </div>
      `
    },
    {
      id: 'number',
      shortTitle: 'Число и нормы мн. ч.',
      title: 'Число существительных и нормы множественного числа',
      html: `
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Только единственное число</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Вещественные:</strong> <em>хлеб, вода</em></li>
              <li><strong>Отвлечённые:</strong> <em>любовь, дружба</em></li>
              <li><strong>Собственные:</strong> <em>Баку, Москва</em></li>
              <li><strong>Собирательные:</strong> <em>молодёжь, детвора</em></li>
              <li><strong>Ягоды:</strong> <em>клюква, ежевика</em></li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Только множественное число</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Вещественные:</strong> <em>чернила, дрожжи</em></li>
              <li><strong>Отвлечённые:</strong> <em>сутки, сумерки</em></li>
              <li><strong>Собственные:</strong> <em>Анды, Гавайи</em></li>
              <li><strong>Игры:</strong> <em>шашки, шахматы</em></li>
              <li><strong>Составные и парные:</strong> <em>очки, ножницы, брюки, ворота, щипцы, бутсы, ролики, лыжи, клипсы, наушники</em></li>
            </ul>
          </div>
        </div>

        <h3>Нормы множественного числа (запомнить окончания и ударения!)</h3>
        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">Окончание -Ы / -И</div>
            <p style="margin: 0; font-size: 14px; line-height: 1.75;"><span class="recall">а́вторы, апте́кари, агита́торы, бухга́лтеры, вы́боры, догово́ры, инжене́ры, ле́кторы, ли́деры, констру́кторы, пригово́ры, ревизо́ры, реда́кторы, сна́йперы, стажёры, то́рты, шофёры</span></p>
          </div>
          <div class="box-green">
            <div class="box-title">Окончание -А / -Я</div>
            <p style="margin: 0; font-size: 14px; line-height: 1.75;"><span class="recall">адреса́, берега́, века́, директора́, доктора́, желоба́, жернова́, инспектора́, катера́, корма́, округа́, отпуска́, паспорта́, повара́, профессора́, сорта́, стога́, якоря́</span></p>
          </div>
        </div>
      `
    },
    {
      id: 'spelling-suffixes',
      shortTitle: 'НЕ и суффиксы',
      title: 'Правописание «не» и суффиксов существительных',
      html: `
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="box-green">
            <div class="box-title">НЕ — СЛИТНО</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Без <em>не</em> не употребляется: <em class="recall">невежда, неряха</em>.</li>
              <li>Нет противопоставления с <em>а</em> и есть синоним без <em>не</em>: <em class="recall">непогода (= пурга)</em>.</li>
            </ul>
          </div>
          <div class="box-blue">
            <div class="box-title">НЕ — РАЗДЕЛЬНО</div>
            <p style="margin: 0; font-size: 14px;">Есть противопоставление с союзом <strong>а</strong>: <em class="recall">ты мне не друг, а враг</em>.</p>
          </div>
        </div>

        <h3>I. Суффиксы лиц и рода занятий</h3>
        <div class="subcard" style="margin-bottom: 12px;">
          <p style="margin: 0 0 8px; font-size: 14px; color: var(--color-ink-2);"><strong>-тель</strong> (<em>учитель</em>), <strong>-ист</strong> (<em>экономист</em>), <strong>-арь</strong> (<em>пахарь</em>), <strong>-ор</strong> (<em>оратор</em>), <strong>-ец</strong> (<em>купец</em>), <strong>-ач</strong> (<em>скрипач</em>), <strong>-ник</strong> (<em>озорник</em>), <strong>-ун</strong> (<em>крикун</em>), <strong>-ал</strong> (<em>театрал</em>), <strong>-ант</strong> (<em>комендант</em>).</p>
          <p style="margin: 0; font-size: 14px; color: var(--color-ink-2);">
            <strong>-ЧИК / -ЩИК:</strong> после <strong class="hl recall">д, т, з, с, ж</strong> → <strong>-чик</strong>, в остальных случаях → <strong>-щик</strong>.
            <strong>Искл.:</strong> <em class="recall">бриллиантщик</em>. Перед <em>-щик</em> <strong>ь</strong> пишется только после <strong>л</strong> (<em>кровельщик</em>, но <em>каменщик</em>).
          </p>
        </div>

        <h3>II. Отвлечённые суффиксы</h3>
        <div class="subcard" style="margin-bottom: 12px;">
          <p style="margin: 0; font-size: 14px; color: var(--color-ink-2);"><strong>-изм</strong> (<em>романтизм</em>), <strong>-изн</strong> (<em>белизна</em>), <strong>-ств</strong> (<em>творчество</em>), <strong>-ость</strong> (<em>храбрость</em>), <strong>-от</strong> (<em>чернота</em>), <strong>-ин</strong> (<em>глубина</em>), <strong>-овн</strong> (<em>болтовня</em>), <strong>-отн</strong> (<em>беготня</em>).</p>
        </div>

        <h3>III. Уменьшительно-ласкательные и увеличительные суффиксы</h3>
        <table>
          <tbody>
            <tr><td style="width: 22%;"><strong>-ИК / -ЕК</strong></td><td>Если в Р. п. гласная выпадает → <strong class="hl recall">-ек</strong> (<em>замочек — замочка</em>); если сохраняется → <strong class="hl recall">-ик</strong> (<em>ключик — ключика</em>).</td></tr>
            <tr><td><strong>-ОК / -ЁК</strong></td><td><em>значок, горшок, ларёк</em></td></tr>
            <tr><td><strong>-ИЦ / -ЕЦ</strong></td><td><em>братец, молодец</em> (м. р. → <strong>-ец</strong>, ж. р. → <strong>-иц</strong>, ср. р. — по ударению)</td></tr>
            <tr><td><strong>-ИЧК / -ЕЧК</strong></td><td><em>табличка, колечко</em> (<strong class="recall">-ичк-</strong> только от слов на <em>-ица</em>, иначе <strong>-ечк-</strong>)</td></tr>
            <tr><td><strong>-ЕЦО / -ИЦЕ</strong></td><td>Ударение на конец → <strong class="hl recall">-ецо</strong> (<em>письмецо́, пальтецо́</em>); на корень → <strong class="hl recall">-ице</strong> (<em>кре́слице, пла́тьице</em>).</td></tr>
            <tr><td><strong>-ОНЬК / -ЕНЬК</strong></td><td><em>берёзонька, доченька</em></td></tr>
            <tr><td><strong>-ЫШК / -ИШК / -УШК / -ЮШК</strong></td><td><em>солнышко, сынишка, голубушка, полюшко</em> (м. р.: <em>-ушк, -ышк, -юшк</em>; ср. р.: <em>-ышк, -юшк</em>; ж. р.: <em>-ушк, -юшк</em>)</td></tr>
            <tr><td><strong>-ИШКО / -ИШКА</strong></td><td>• <strong class="recall">-ишко</strong> — ср. р. неодуш. и м. р. неодуш. (<em>пальтишко, домишко</em>)<br>• <strong class="recall">-ишка</strong> — ж. р. (одуш./неодуш.) и м. р. одуш. (<em>мальчишка, землишка</em>)</td></tr>
            <tr><td><strong>-ОНОК / -ЁНОК</strong></td><td><em>медвежонок, утёнок</em></td></tr>
            <tr><td><strong>Увеличит. -ИЩ-</strong></td><td><strong>-ищ- + -е</strong> — м. р. и ср. р. (<em>заборище</em>); <strong>-ищ- + -а</strong> — ж. р. (<em>ручища</em>)</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'genitive-plural',
      shortTitle: 'Р. п. мн. ч.',
      title: 'Правописание существительных в Р. п. мн. ч.',
      html: `
        <table>
          <tbody>
            <tr>
              <td style="width: 34%;"><strong>1 скл. после шипящих</strong></td>
              <td><strong>Ь НЕ пишется:</strong> <em class="recall">туч, дач, рощ, задач</em>.</td>
            </tr>
            <tr>
              <td><strong>На -ия, -ья, -ие, -ье</strong></td>
              <td>Пишется <strong class="hl recall">-ий</strong>: <em>станция → станц<strong>ий</strong>, певунья → певун<strong>ий</strong></em>.<br>
                <strong>Исключения:</strong> <em class="recall">ружьё → ружей, платье → платьев, устье → устьев, подмастерье → подмастерьев</em>.</td>
            </tr>
            <tr>
              <td><strong>После -ЕН-</strong></td>
              <td><strong>Ь НЕ пишется:</strong> <em class="recall">вишен, черешен</em>.<br>
                <strong>Исключения (с Ь):</strong> <em class="recall">барышень, боярышень, деревень, кухонь</em>.</td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Какие окончания в П. п. у слов: армия, гений, здание? А в Д. п. у слова «армия»?',
      a: '<em>об арми<strong>и</strong>, о гени<strong>и</strong>, о здани<strong>и</strong></em> (везде <strong>-и</strong>). В Д. п. — <em>к арми<strong>и</strong></em> (сущ. на <em>-ия</em> имеют <em>-и</em> в Р., Д. и П. п.).'
    },
    {
      q: 'Назови все 12 разносклоняемых существительных и объясни, почему они так называются.',
      a: '10 на <em>-мя</em> (<em>бремя, время, вымя, знамя, имя, семя, пламя, племя, стремя, темя</em>) + <strong>путь</strong> и <strong>дитя</strong>.<br>В Р., Д., П. п. имеют окончание <strong>-и</strong> (как 3 скл.), а в Т. п. — <strong>-ем / -ём</strong> (как 2 скл.).'
    },
    {
      q: 'Какого рода слова: авеню, салями, пенальти, Баку, Миссисипи, БГУ, АТС?',
      a: '<strong>м. р.:</strong> <em>пенальти</em> (удар), <em>Баку</em> (город), <em>БГУ</em> (университет).<br><strong>ж. р.:</strong> <em>авеню</em> (улица), <em>салями</em> (колбаса), <em>Миссисипи</em> (река), <em>АТС</em> (станция).'
    },
    {
      q: 'Почему «кукла» и «мертвец» — одушевлённые, а «труп» и «народ» — неодушевлённые?',
      a: 'По грамматическому правилу <strong>В. п. мн. ч.</strong>: вижу <em>кукол / мертвецов</em> (В. п. = Р. п. → одуш.); вижу <em>трупы / народы</em> (В. п. = И. п. → неодуш.).'
    },
    {
      q: 'Как правильно во мн. ч.: договор… , бухгалтер… , торт… , директор… , паспорт… , профессор…?',
      a: '<strong>-ы:</strong> <em>догово́ры, бухга́лтеры, то́рты</em>.<br><strong>-а:</strong> <em>директора́, паспорта́, профессора́</em>.'
    },
    {
      q: 'После каких согласных пишется -ЧИК? Какие 4 слова на -ЕН- в Р. п. мн. ч. пишутся с Ь?',
      a: '<strong>-чик</strong> — после <strong>д, т, з, с, ж</strong> (искл. <em>бриллиантщик</em>).<br>С <strong>Ь</strong> в Р. п. мн. ч.: <em>барышень, боярышень, деревень, кухонь</em> (но <em>вишен, черешен</em> — без Ь!).'
    }
  ]
});
