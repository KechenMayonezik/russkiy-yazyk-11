window.registerTopic({
  id: 'narechie',
  order: 60,
  category: 'Самостоятельные части речи',
  title: 'Наречие',
  sourceNote: 'конспект',
  summary: 'Образование, 6 смысловых и 5 местоименных разрядов, степени сравнения, Н/НН, -А/-О на конце, Ь и О/Е после шипящих, НЕ/НИ и дефис.',
  tags: ['наречие', 'самостоятельные части речи', 'степени сравнения', 'н и нн', 'шипящие', 'не и ни', 'дефис', 'из до с', 'уж замуж невтерпёж', 'настежь'],
  definitionHtml: '<strong>Наречие</strong> — это <span class="recall">неизменяемая</span> самостоятельная часть речи, которая обозначает признак действия, предмета или другого признака.',
  sections: [
    {
      id: 'basics',
      shortTitle: 'Общее',
      title: 'Что обозначает и чем является в предложении',
      html: `
        <div class="grid-3" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Признак действия</div>
            <p>При глаголе или деепричастии.</p>
            <div class="chips"><span class="chip recall">бежит быстро</span></div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Признак предмета</div>
            <p>При существительном — выступает <strong>несогласованным определением</strong>.</p>
            <div class="chips"><span class="chip recall">дом напротив</span></div>
          </div>
          <div class="subcard">
            <div class="subcard-title">Признак признака</div>
            <p>При прилагательном или другом наречии.</p>
            <div class="chips">
              <span class="chip recall">очень красиво</span>
              <span class="chip recall">весьма искусный</span>
            </div>
          </div>
        </div>

        <div class="callout callout-blue">
          <strong class="label">Грамматика и синтаксис:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li><strong>Главный признак:</strong> <span class="recall">неизменяемость</span> (нет окончаний, не склоняется и не спрягается).</li>
            <li><strong>Синтаксическая роль:</strong> обычно <span class="recall">обстоятельство</span>; при существительном — <span class="recall">несогласованное определение</span>; слова категории состояния (<em>«На улице холодно»</em>) — <span class="recall">сказуемое</span>.</li>
          </ul>
        </div>
      `
    },
    {
      id: 'formation',
      shortTitle: 'Образование',
      title: 'От каких частей речи образуются наречия',
      html: `
        <table>
          <thead>
            <tr>
              <th style="width: 34%;">Исходная часть речи</th>
              <th>Примеры наречий</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Существительные</strong></td><td><span class="recall">вдали (даль), утром (утро)</span></td></tr>
            <tr><td><strong>Прилагательные</strong></td><td><span class="recall">вслепую (слепой), красиво, тихо</span></td></tr>
            <tr><td><strong>Деепричастия</strong></td><td><span class="recall">стоя, молча</span></td></tr>
            <tr><td><strong>Наречия</strong></td><td><span class="recall">послезавтра, отныне</span></td></tr>
            <tr><td><strong>Местоимения</strong></td><td><span class="recall">по-нашему, по-своему</span></td></tr>
            <tr><td><strong>Числительные</strong></td><td><span class="recall">втрое, трижды</span></td></tr>
            <tr><td><strong>Причастия</strong></td><td><span class="recall">угрожающе</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'types',
      shortTitle: 'Разряды',
      title: 'Разряды наречий',
      html: `
        <h3>6 смысловых групп (знаменательные)</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 26%;">Разряд</th>
              <th style="width: 28%;">Вопросы</th>
              <th>Примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Образа действия</strong></td><td><em>как?</em></td><td><span class="recall">хорошо, пешком, вежливо</span></td></tr>
            <tr><td><strong>Времени</strong></td><td><em>когда? с каких пор?</em></td><td><span class="recall">вечером, сегодня, нынче</span></td></tr>
            <tr><td><strong>Места</strong></td><td><em>где? куда? откуда?</em></td><td><span class="recall">наверху, слева</span></td></tr>
            <tr><td><strong>Причины</strong></td><td><em>почему? от чего? по какой причине?</em></td><td><span class="recall">поневоле, сослепу, спросонья, со зла</span></td></tr>
            <tr><td><strong>Цели</strong></td><td><em>для чего? с какой целью?</em></td><td><span class="recall">напоказ, назло, умышленно, нарочно</span></td></tr>
            <tr><td><strong>Меры и степени</strong></td><td><em>сколько? насколько?</em></td><td><span class="recall">вдвое, пополам, чуть-чуть, слишком</span></td></tr>
          </tbody>
        </table>

        <h3>Местоименные наречия (не называют признак, а указывают на него)</h3>
        <table>
          <thead>
            <tr>
              <th style="width: 28%;">Разряд</th>
              <th>Примеры и особенности</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Вопросительные</strong></td><td><span class="recall">как? где? куда? откуда? почему? зачем? когда?</span></td></tr>
            <tr><td><strong>Относительные</strong></td><td><span class="recall">как, где, куда, откуда, почему</span> — служат союзными словами в СПП</td></tr>
            <tr><td><strong>Отрицательные</strong></td><td><span class="recall">никак, нигде, негде, никогда, некогда</span></td></tr>
            <tr><td><strong>Неопределённые</strong></td><td>с приставкой <strong>кое-</strong> и суффиксами <strong>-то, -либо, -нибудь</strong>: <span class="recall">кое-где, куда-то</span></td></tr>
            <tr><td><strong>Указательные</strong></td><td><span class="recall">там, туда, оттуда, тогда</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'degrees',
      shortTitle: 'Степени сравнения',
      title: 'Степени сравнения наречий',
      html: `
        <p style="margin-top: 0;">Степени сравнения имеют <strong>только наречия на -о / -е</strong>, образованные от качественных прилагательных. В предложении обе степени являются <strong>обстоятельством</strong>.</p>

        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Сравнительная степень</div>
            <ul style="margin: 6px 0 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Простая:</strong> суффиксы <span class="recall">-е, -ее, -ей, -ше, -же</span> → <em>глубоко → <span class="recall">глубже</span></em>.</li>
              <li><strong>Составная:</strong> <span class="recall">более / менее</span> + нач. форма → <em><span class="recall">более глубоко</span></em>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Превосходная степень</div>
            <p style="margin-bottom: 8px;">Имеет <strong>только составную</strong> форму:</p>
            <p style="margin: 0; color: var(--color-ink-2);">простая сравн. степень + <strong class="recall">всех / всего</strong>:<br><em><span class="recall">дальше всех, лучше всего</span></em></p>
          </div>
        </div>

        <h3>Как отличить простую сравнительную степень наречия от прилагательного?</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <span class="tag tag-self">Прилагательное (сказуемое)</span>
            <p class="sentence">Эта девочка (<em>какова?</em>) <strong>красивее</strong> твоей сестры.</p>
            <p class="explain">Вопрос задаётся от <strong>существительного</strong> (<em>девочка</em>).</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-prep">Наречие (обстоятельство)</span>
            <p class="sentence">Эта девочка идёт (<em>как?</em>) <strong>красивее</strong> сестры.</p>
            <p class="explain">Вопрос задаётся от <strong>глагола</strong> (<em>идёт</em>).</p>
          </div>
        </div>
      `
    },
    {
      id: 'spelling-endings',
      shortTitle: 'Н/НН, -А/-О, шипящие',
      title: 'Правописание: Н/НН, -А/-О, Ь и О/Е после шипящих',
      html: `
        <h3>1. Н и НН в наречиях на -о / -е</h3>
        <div class="subcard" style="margin-bottom: 14px;">
          <p style="margin: 0; color: var(--color-ink-2);">Пишется <strong>столько же Н</strong>, сколько в исходном прилагательном:<br>
            <em>торжестве<strong>нн</strong>ый → торжестве<span class="hl recall">нн</span>о</em>,
            <em>искусстве<strong>нн</strong>ый → искусстве<span class="hl recall">нн</span>о</em>,
            <em>пута<strong>н</strong>ый → пута<span class="hl recall">н</span>о</em>.
          </p>
        </div>

        <h3>2. Суффиксы -А и -О на конце наречий</h3>
        <div class="grid-2" style="margin-bottom: 10px;">
          <div class="box-green">
            <div class="box-title">На конце пишется -А</div>
            <p style="margin: 0 0 8px; font-size: 14px;">С приставками <strong class="recall">из-, до-, с-</strong> (от бесприставочных прилагательных):</p>
            <div class="chips">
              <span class="chip recall">издавн<strong>а</strong></span>
              <span class="chip recall">досух<strong>а</strong></span>
              <span class="chip recall">справ<strong>а</strong></span>
            </div>
          </div>
          <div class="box-blue">
            <div class="box-title">На конце пишется -О</div>
            <p style="margin: 0 0 8px; font-size: 14px;">Без приставки или с приставками <strong class="recall">в-, на-, за-</strong>:</p>
            <div class="chips">
              <span class="chip recall">влев<strong>о</strong></span>
              <span class="chip recall">направ<strong>о</strong></span>
              <span class="chip recall">занов<strong>о</strong></span>
            </div>
          </div>
        </div>
        <div class="callout callout-amber" style="margin-top: 8px; margin-bottom: 16px;">
          <strong class="label">Дополнение:</strong> если в исходном прилагательном <em>уже была приставка</em> (<em>досрочный → досрочн<span class="hl recall">о</span></em>, <em>искусственный → искусственн<span class="hl recall">о</span></em>), на конце пишется <strong>-о</strong>!
        </div>

        <h3>3. Мягкий знак (Ь) и О / Е после шипящих на конце</h3>
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Мягкий знак (Ь) после шипящих</div>
            <ul style="margin: 6px 0 0; padding-left: 18px; font-size: 14px;">
              <li>После <strong>ч</strong> и <strong>ш</strong> <strong>пишется</strong>: <em>вскач<span class="hl recall">ь</span>, наотмаш<span class="hl recall">ь</span></em>.</li>
              <li>После <strong>ж</strong> <strong>НЕ пишется</strong>: <em class="recall">уж, замуж, невтерпёж</em>.</li>
              <li><strong>Исключение:</strong> <em>настеж<span class="hl recall">ь</span></em> (пишется с <strong>ь</strong>!).</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">О и Е после шипящих</div>
            <ul style="margin: 6px 0 0; padding-left: 18px; font-size: 14px;">
              <li>Под ударением → <strong>о</strong>: <em>хорош<span class="hl recall">о́</span>, горяч<span class="hl recall">о́</span></em>.</li>
              <li>Без ударения → <strong>е</strong>: <em>певу́ч<span class="hl recall">е</span>, могу́ч<span class="hl recall">е</span>, угрожа́ющ<span class="hl recall">е</span></em>.</li>
              <li><strong>Исключение:</strong> <em>ещ<span class="hl recall">ё</span></em>.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'ne-ni',
      shortTitle: 'НЕ и НИ',
      title: 'Правописание НЕ и НИ с наречиями',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-green">
            <div class="box-title">НЕ пишется СЛИТНО (наречия на -о / -е)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Без <em>не</em> не употребляется: <em class="recall">нелепо</em>.</li>
              <li>Нет противопоставления с <em>а</em> и можно подобрать синоним без <em>не</em>: <em class="recall">недалеко (= близко)</em>.</li>
            </ul>
          </div>
          <div class="box-blue">
            <div class="box-title">НЕ пишется РАЗДЕЛЬНО (наречия на -о / -е)</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Есть противопоставление с союзом <strong>а</strong>: <em class="recall">не далеко, а близко</em>.</li>
              <li>Есть слова-магниты: <em class="recall">далеко не, вовсе не, отнюдь не, совсем не, ничуть не, нисколько не</em>.</li>
            </ul>
          </div>
        </div>

        <div class="callout callout-amber">
          <strong class="label">Ещё два важных правила:</strong>
          <ul style="margin: 6px 0 0; padding-left: 20px;">
            <li>С наречиями <strong>не на -о / -е</strong> (<em>не здесь, не сразу, не по-моему</em>) <strong>не</strong> всегда пишется <strong class="recall">раздельно</strong>.</li>
            <li>В <strong>отрицательных наречиях</strong> под ударением пишется <strong>не</strong> (<em><span class="hl recall">не́</span>где, <span class="hl recall">не́</span>когда</em>), без ударения — <strong>ни</strong> (<em><span class="hl recall">ни</span>где́, <span class="hl recall">ни</span>когда́</em>).</li>
          </ul>
        </div>
      `
    },
    {
      id: 'hyphen-split',
      shortTitle: 'Дефис и раздельно',
      title: 'Дефисное и раздельное написание наречий',
      html: `
        <div class="box-purple" style="margin-bottom: 14px;">
          <div class="box-title">Дефис ставится (5 случаев)</div>
          <table>
            <tbody>
              <tr>
                <td style="width: 44%;"><strong>по-</strong> + суффиксы <strong>-ому, -ему, -и</strong></td>
                <td><span class="recall">по-моему, по-братски</span> <span style="font-size:13px; color:var(--color-muted);">(но: <em>по двое, по трое</em> — раздельно!)</span></td>
              </tr>
              <tr>
                <td><strong>в- / во-</strong> + суффиксы <strong>-ых, -их</strong></td>
                <td><span class="recall">во-первых, в-третьих</span></td>
              </tr>
              <tr>
                <td>После приставки <strong>кое-</strong></td>
                <td><span class="recall">кое-где, кое-как</span></td>
              </tr>
              <tr>
                <td>Перед суффиксами <strong>-то, -либо, -нибудь</strong></td>
                <td><span class="recall">где-то, куда-либо, как-нибудь</span></td>
              </tr>
              <tr>
                <td>В повторяющихся и сложных наречиях</td>
                <td><span class="recall">еле-еле, тихо-тихо, давным-давно, точь-в-точь</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="box-blue">
          <div class="box-title">Пишутся раздельно (запомнить!)</div>
          <div class="chips">
            <span class="chip recall">бок о бок</span>
            <span class="chip recall">в конце концов</span>
            <span class="chip recall">с глазу на глаз</span>
            <span class="chip recall">на миг</span>
            <span class="chip recall">без удержу</span>
            <span class="chip recall">в обнимку</span>
          </div>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Какой главный грамматический признак наречия?',
      a: '<strong>Неизменяемость</strong> (не склоняется, не спрягается, не имеет окончаний).'
    },
    {
      q: 'Где «красивее» — прилагательное, а где — наречие: «Девочка красивее сестры» vs «Девочка идёт красивее сестры»?',
      a: 'В первом (от сущ. <em>девочка какова?</em>) — <strong>прилагательное</strong> (сказуемое).<br>Во втором (от глагола <em>идёт как?</em>) — <strong>наречие</strong> (обстоятельство).'
    },
    {
      q: 'На конце пишется -А или -О: издавн…, влев…, досух…, занов…, досрочн…?',
      a: '<strong>-А</strong> (приставки <em>из-, до-, с-</em> от бесприставочных прил.): <em>издавн<strong>а</strong>, досух<strong>а</strong></em>.<br><strong>-О</strong> (<em>в-, на-, за-</em> или исходное прил. уже с приставкой): <em>влев<strong>о</strong>, занов<strong>о</strong>, досрочн<strong>о</strong></em>.'
    },
    {
      q: 'Когда после шипящих на конце наречий пишется Ь? Назови исключение.',
      a: 'После <strong>ч</strong> и <strong>ш</strong> пишется (<em>вскачь, наотмашь</em>), после <strong>ж</strong> — НЕ пишется (<em>уж, замуж, невтерпёж</em>).<br><strong>Исключение:</strong> <em>настеж<strong>ь</strong></em> (с Ь).'
    },
    {
      q: 'Как пишутся: (по)братски, (по)двое, (во)первых, (кое)где, (не)где vs (ни)где, бок(о)бок?',
      a: '<strong>Через дефис:</strong> <em>по-братски, во-первых, кое-где</em>.<br><strong>Раздельно:</strong> <em>по двое, бок о бок</em>.<br><strong>Слитно:</strong> <em>не́где</em> (под ударением <em>не</em>), <em>нигде́</em> (без ударения <em>ни</em>).'
    }
  ]
});
