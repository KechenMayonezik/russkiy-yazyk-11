window.registerTopic({
  id: 'glagol',
  order: 50,
  category: 'Самостоятельные части речи',
  title: 'Глагол',
  sourceNote: 'конспект',
  summary: 'Времена, I и II спряжение + исключения, вид и видовые пары, наклонения, переходность, возвратность, безличность и 5 главных орфограмм.',
  tags: ['глагол', 'инфинитив', 'спряжение', 'разноспрягаемые', 'вид', 'видовая пара', 'двувидовые', 'наклонение', 'переходность', 'возвратные', 'безличные', 'ова ева ыва ива', 'тся ться', 'обез обес'],
  definitionHtml: '<strong>Глагол</strong> — это самостоятельная часть речи, которая обозначает <span class="recall">действие предмета</span> и отвечает на вопросы <em>что делать? что сделать?</em>',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Признаки и времена',
      title: 'Признаки глагола, инфинитив и 3 времени',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Постоянные признаки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Вид</span> (сов. / несов.)</li>
              <li><span class="recall">Спряжение</span> (I / II)</li>
              <li><span class="recall">Переходность — непереходность</span></li>
              <li><span class="recall">Возвратность — невозвратность</span></li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Непостоянные признаки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">Наклонение</span>, <span class="recall">время</span></li>
              <li>В изъявительном накл. (наст./буд. вр.) — <strong>лицо и число</strong></li>
              <li>В прош. вр. и усл. накл. — <strong>род и число</strong></li>
            </ul>
          </div>
        </div>

        <div class="callout callout-blue" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Начальная форма:</strong> <strong>инфинитив</strong> (неопределённая форма глагола) — неизменяемая форма, обладающая только постоянными признаками.
        </div>

        <h3>3 времени глагола</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Прошедшее время</div>
            <p style="margin: 0; color: var(--color-ink-2);">Изменяется по <strong class="recall">родам и числам</strong>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Настоящее и будущее время</div>
            <p style="margin: 0; color: var(--color-ink-2);">Изменяются по <strong class="recall">числам и лицам</strong>.</p>
          </div>
        </div>
      `
    },
    {
      id: 'conjugation',
      shortTitle: 'Спряжение',
      title: 'Спряжение глагола',
      html: `
        <p style="margin-top: 0;"><strong>Спряжение</strong> — изменение глагола по числам и лицам. Определяется по личному окончанию.</p>

        <table>
          <thead>
            <tr>
              <th style="width: 18%;">Лицо</th>
              <th style="width: 41%;">I спряжение (ед. ч. / мн. ч.)</th>
              <th style="width: 41%;">II спряжение (ед. ч. / мн. ч.)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1 лицо</strong></td><td><span class="recall">-у (-ю) / -ем (-ём)</span></td><td><span class="recall">-у (-ю) / -им</span></td></tr>
            <tr><td><strong>2 лицо</strong></td><td><span class="recall">-ешь (-ёшь) / -ете (-ёте)</span></td><td><span class="recall">-ишь / -ите</span></td></tr>
            <tr><td><strong>3 лицо</strong></td><td><span class="recall">-ет (-ёт) / -ут (-ют)</span></td><td><span class="recall">-ит / -ат (-ят)</span></td></tr>
          </tbody>
        </table>

        <h3>Как определить спряжение при безударном окончании (по инфинитиву)</h3>
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">II спряжение</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Все глаголы на <strong>-ить</strong>, <strong>кроме 4</strong>: <em class="recall">брить, стелить, зиждиться, зыбиться</em> (это I спр.).</li>
              <li><strong>7 на -еть:</strong> <em class="recall">смотреть, видеть, ненавидеть, обидеть, зависеть, терпеть, вертеть</em>.</li>
              <li><strong>4 на -ать:</strong> <em class="recall">гнать, дышать, слышать, держать</em>.</li>
            </ol>
          </div>
          <div class="box-blue">
            <div class="box-title">I спряжение и особые глаголы</div>
            <p style="margin: 0 0 10px; font-size: 14px;"><strong>I спряжение:</strong> все остальные глаголы на <em>-ать (-ять), -еть, -оть, -уть, -ть</em> + 4 исключения на <em>-ить</em>.</p>
            <p style="margin: 0 0 6px; font-size: 14px;"><strong>Разноспрягаемые:</strong> <em class="recall">хотеть, бежать, чтить, брезжить</em>.</p>
            <p style="margin: 0; font-size: 14px;"><strong>Особоспрягаемые:</strong> <em class="recall">есть, дать</em> (и производные: <em>съесть, создать</em>).</p>
          </div>
        </div>
      `
    },
    {
      id: 'aspect',
      shortTitle: 'Вид',
      title: 'Вид глагола, видовые пары, одно- и двувидовые',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Совершенный вид (что сделать?)</div>
            <p style="margin: 0; color: var(--color-ink-2);">Имеет <strong class="recall">2 времени</strong> — прошедшее и будущее простое:<br><em>сыграть → сыграл → сыграет</em>.</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Несовершенный вид (что делать?)</div>
            <p style="margin: 0; color: var(--color-ink-2);">Имеет <strong class="recall">3 времени</strong> — прошедшее, настоящее и будущее сложное:<br><em>играть → играл → играет → будет играть</em>.</p>
          </div>
        </div>

        <h3>5 способов образования видовой пары</h3>
        <table>
          <tbody>
            <tr><td style="width: 38%;"><strong>1. Приставка</strong></td><td><span class="recall">писать — написать</span></td></tr>
            <tr><td><strong>2. Суффикс</strong></td><td><span class="recall">толкать — толкнуть</span></td></tr>
            <tr><td><strong>3. Супплетивно (разные корни)</strong></td><td><span class="recall">класть — положить</span></td></tr>
            <tr><td><strong>4. Смена ударения</strong></td><td><span class="recall">рассы́пать — рассыпа́ть, разре́зать — разреза́ть</span></td></tr>
            <tr><td><strong>5. Чередование гласных в корне</strong></td><td><span class="recall">замирать — замереть, растирать — растереть</span></td></tr>
          </tbody>
        </table>

        <h3>Одновидовые и двувидовые глаголы</h3>
        <div class="grid-2" style="margin-bottom: 12px;">
          <div class="subcard">
            <div class="subcard-title">Только несовершенного вида</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;"><em class="recall">бездействовать, преследовать, прихрамывать, захаживать, ухаживать, расхаживать</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Только совершенного вида</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;"><em class="recall">встрепенуться, очнуться, очутиться, доиграться, грянуть, рухнуть, прозевать, хлынуть</em></p>
          </div>
        </div>
        <div class="callout callout-blue" style="margin-top: 0;">
          <strong class="label">Двувидовые глаголы</strong> (отвечают и на <em>что делать?</em>, и на <em>что сделать?</em> — вид определяется по контексту):<br>
          <em class="recall">пленить, казнить, ранить, велеть, атаковать, исследовать, использовать, телеграфировать, моделировать, исповедовать, обнародовать, адресовать, обещать</em>.
        </div>
      `
    },
    {
      id: 'mood',
      shortTitle: 'Наклонение',
      title: 'Наклонение глагола и различение -ите / -ете',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 24%;">Наклонение</th>
              <th style="width: 34%;">Что обозначает</th>
              <th>Как образуется и примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Изъявительное</strong></td>
              <td>Реальное действие (было, есть или будет)</td>
              <td><em class="recall">пел, поёт, будет петь</em></td>
            </tr>
            <tr>
              <td><strong>Условное (сослагательное)</strong></td>
              <td>Действие при каком-либо условии</td>
              <td>Суффикс <strong class="recall">-л-</strong> (прош. вр.) + частица <strong class="recall">бы</strong>: <em>пел бы, сказал бы</em></td>
            </tr>
            <tr>
              <td><strong>Повелительное</strong></td>
              <td>Приказ или просьба</td>
              <td>
                1) Суффикс <strong class="recall">-и</strong> (<em>иди, пиши</em>)<br>
                2) Бессуффиксный способ (<em>пой, читай, сядь, встань</em>)<br>
                3) Слова <strong class="recall">да, давай, пусть, пускай</strong> (<em>давай пойдём, пусть напишет</em>)
              </td>
            </tr>
          </tbody>
        </table>

        <h3>Различение -ИТЕ / -ЕТЕ во множественном числе</h3>
        <div class="compare-grid" style="margin-bottom: 0;">
          <div class="compare-card">
            <span class="tag tag-prep">Повелительное наклонение</span>
            <p class="sentence">Всегда сохраняется <strong>-и-</strong> перед <strong>-те</strong>:</p>
            <p class="explain"><em>иди → ид<span class="hl recall">и</span>те, пиши → пиш<span class="hl recall">и</span>те, стели → стел<span class="hl recall">и</span>те</em></p>
          </div>
          <div class="compare-card">
            <span class="tag tag-self">Изъявительное наклонение</span>
            <p class="sentence">Зависит от спряжения глагола:</p>
            <p class="explain">II спр. → <strong>-ите</strong> (<em>сиди́те, де́ржите, говори́те</em>)<br>I спр. → <strong>-ете</strong> (<em>пи́ш<span class="hl recall">е</span>те, сте́л<span class="hl recall">е</span>те</em>)</p>
          </div>
        </div>
      `
    },
    {
      id: 'categories',
      shortTitle: 'Переходность и др.',
      title: 'Переходность, возвратность, безличность, недостаточные и избыточные',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Переходность</div>
            <p style="color: var(--color-ink-2);"><strong>Переходные</strong> — требуют <strong>В. п. без предлога</strong> (<em>вижу брата</em>).</p>
            <p style="margin-bottom: 4px; font-size: 13.5px;"><strong>2 случая с Р. п.</strong> (глагол остаётся переходным):</p>
            <ol style="margin: 0; padding-left: 18px; font-size: 13.5px;">
              <li>С частицей <strong class="recall">не</strong> (<em>не люблю молока</em>).</li>
              <li>Действие на <strong class="recall">часть предмета</strong> (<em>выпью молока</em>).</li>
            </ol>
          </div>

          <div class="subcard">
            <div class="subcard-title">Возвратные глаголы (-ся / -сь)</div>
            <p style="color: var(--color-neg); font-weight: 700; margin-bottom: 6px;">Все возвратные глаголы — НЕПЕРЕХОДНЫЕ!</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 13.5px;">
              <li>возвратное действие (<em>купаться, одеваться</em>)</li>
              <li>взаимное действие (<em>обниматься, целоваться</em>)</li>
              <li>страдательное (<em>разрушиться, строиться</em>)</li>
              <li>постоянное состояние (<em>улыбаться, гордиться</em>)</li>
            </ul>
          </div>
        </div>

        <div class="subcard" style="margin-bottom: 14px;">
          <div class="subcard-title">Безличные глаголы</div>
          <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
            Действие совершается само по себе, без действующего лица (природа / состояние человека): <em class="recall">смеркается, светает, не спится</em>.<br>
            Личный глагол может стать безличным: <em>Цветок хорошо пахнет</em> (личн.) → <em>В комнате приятно пахнет цветами</em> (безличн.).
          </p>
        </div>

        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Недостаточные глаголы</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 13.5px;">
              • <strong>Нет 1-го лица ед. ч.:</strong> <em class="recall">победить, убедить, чудить, дудеть, дерзить</em>.<br>
              • <strong>Нет 1-го и 2-го лица (безличные):</strong> <em class="recall">темнеть, мерцать, смеркаться</em>.
            </p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Избыточные глаголы</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 13.5px;">
              Имеют <strong>две системы</strong> личных форм:<br>
              <em class="recall">брызгать (брызжет / брызгает), полоскать (полощет / полоскает), махать (машет / махает), кудахтать (кудахчет / кудахтает)</em>.
            </p>
          </div>
        </div>
      `
    },
    {
      id: 'spelling',
      shortTitle: 'Правописание',
      title: 'Правописание глаголов (5 правил)',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 28%;">Орфограмма</th>
              <th>Правило и примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. НЕ и НЕДО-</strong></td>
              <td>
                <strong>НЕ</strong> пишется <strong>раздельно</strong>, кроме слов, не употребляемых без <em>не</em> (<em class="recall">ненавидеть, негодовать</em>).<br>
                Приставка <strong>недо-</strong> (нехватка) — <strong>слитно</strong> (<em>недосмотреть за ребёнком</em>), а <strong>не до-</strong> (незаконченность) — <strong>раздельно</strong> (<em>не досмотреть фильм до конца</em>).
              </td>
            </tr>
            <tr>
              <td><strong>2. -ОВА- (-ЕВА-) и -ЫВА- (-ИВА-)</strong></td>
              <td>
                Ставим в <strong>1-е лицо ед. ч.</strong>:<br>
                • на <strong class="hl recall">-ую (-юю)</strong> → <strong>-ова- / -ева-</strong> (<em>рисую → рисовать, горюю → горевать</em>);<br>
                • на <strong class="hl recall">-ываю (-иваю)</strong> → <strong>-ыва- / -ива-</strong> (<em>показываю → показывать</em>).<br>
                <em>Отличать от ударного суффикса <strong>-ва-</strong>: преодоле́ть → преодоле<strong>ва́</strong>ть.</em>
              </td>
            </tr>
            <tr>
              <td><strong>3. Мягкий знак (Ь)</strong></td>
              <td>
                Пишется в 3 случаях:<br>
                • в инфинитиве после <strong>т</strong> и <strong>ч</strong> (<em class="recall">хотеть, беречь</em>);<br>
                • во 2-м лице ед. ч. после <strong>ш</strong> (<em class="recall">решаешь, ходишь</em>);<br>
                • в повелительном наклонении (<em class="recall">встань, сядь, брось</em>).
              </td>
            </tr>
            <tr>
              <td><strong>4. Приставки ОБЕЗ- / ОБЕС-</strong></td>
              <td>
                • Непереходный глагол (самому) → <strong class="hl recall">-е-</strong> (<em>обессил<strong>е</strong>ть самому</em>);<br>
                • Переходный глагол (кого-то) → <strong class="hl recall">-и-</strong> (<em>обессил<strong>и</strong>ть кого-то</em>).
              </td>
            </tr>
            <tr>
              <td><strong>5. -ТСЯ и -ТЬСЯ</strong></td>
              <td>
                • <em>что делает? что сделает?</em> → <strong class="hl recall">-тся</strong> (без Ь);<br>
                • <em>что делать? что сделать?</em> → <strong class="hl recall">-ться</strong> (с Ь).
              </td>
            </tr>
          </tbody>
        </table>
      `
    }
  ],
  quiz: [
    {
      q: 'Назови все исключения I и II спряжения (4 на -ить, 7 на -еть, 4 на -ать).',
      a: '<strong>I спр. (на -ить):</strong> <em>брить, стелить, зиждиться, зыбиться</em>.<br><strong>II спр. (7 на -еть):</strong> <em>смотреть, видеть, ненавидеть, обидеть, зависеть, терпеть, вертеть</em>.<br><strong>II спр. (4 на -ать):</strong> <em>гнать, дышать, слышать, держать</em>.'
    },
    {
      q: 'В чём разница между «пи́шете» и «пиши́те», «сте́лете» и «стели́те»?',
      a: '<strong>Пи́шете / сте́лете</strong> — изъявительное наклонение, I спр. (окончание <em>-ете</em>).<br><strong>Пиши́те / стели́те</strong> — повелительное наклонение (суффикс <em>-и-</em> + окончание <em>-те</em>).'
    },
    {
      q: 'В каких двух случаях после переходного глагола существительное стоит в Родительном падеже?',
      a: '1) При отрицании с частицей <strong>не</strong> (<em>не люблю молока</em>).<br>2) Когда действие переходит на <strong>часть предмета</strong> (<em>выпью молока</em>).'
    },
    {
      q: 'Могут ли возвратные глаголы быть переходными?',
      a: '<strong>Нет!</strong> Все возвратные глаголы (с постфиксами <em>-ся / -сь</em>) — <strong>непереходные</strong>.'
    },
    {
      q: 'Какую гласную выбрать: обессил…ть от усталости vs обессил…ть врага?',
      a: '<em>обессил<strong>е</strong>ть от усталости</em> (самому — непереходный, <strong>-е-</strong>);<br><em>обессил<strong>и</strong>ть врага</em> (кого-то — переходный, <strong>-и-</strong>).'
    },
    {
      q: 'Как проверить суффиксы -ова- (-ева-) и -ыва- (-ива-)?',
      a: 'Поставить в <strong>1-е лицо ед. ч.</strong>: если на <em>-ую / -юю</em> → пишем <em>-ова- / -ева-</em> (<em>рисую → рисовать</em>); если на <em>-ываю / -иваю</em> → <em>-ыва- / -ива-</em> (<em>показываю → показывать</em>).'
    }
  ]
});
