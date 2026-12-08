window.registerTopic({
  id: 'fonetika',
  order: 1,
  category: 'Фонетика и графика',
  title: 'Фонетика',
  sourceNote: 'конспект',
  summary: '42 звука и 33 буквы, гласные и согласные (твёрдость/мягкость, звонкость/глухость, ассимиляция), йотированные е/ё/ю/я, функции Ь и Ъ, слог, ударение и орфоэпия.',
  tags: ['фонетика', 'звуки', 'буквы', 'гласные', 'согласные', 'сонорные', 'оглушение', 'озвончение', 'йотированные', 'ь и ъ', 'слог', 'ударение', 'орфоэпия', 'графика'],
  definitionHtml: '<strong>Фонетика</strong> — наука о <span class="recall">звуках речи</span>. Звук — это то, что мы слышим и произносим. В русском языке <strong class="recall">42 звука</strong> (6 гласных и 36 согласных) и <strong class="recall">33 буквы</strong>.',
  sections: [
    {
      id: 'vowels',
      shortTitle: 'Гласные',
      title: 'Гласные звуки (6 звуков)',
      html: `
        <div class="subcard">
          <div class="chips" style="margin-bottom: 10px;">
            <span class="chip recall">[а]</span>
            <span class="chip recall">[о]</span>
            <span class="chip recall">[у]</span>
            <span class="chip recall">[ы]</span>
            <span class="chip recall">[и]</span>
            <span class="chip recall">[э]</span>
          </div>
          <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
            <li>Делятся на <strong>ударные</strong> и <strong>безударные</strong>.</li>
            <li><strong>Составляют слог</strong> (сколько гласных звуков — столько и слогов).</li>
            <li>Самые сильные по звучанию, т. к. состоят <strong>только из голоса</strong>.</li>
          </ul>
        </div>
      `
    },
    {
      id: 'consonants',
      shortTitle: 'Согласные',
      title: 'Согласные звуки (36 звуков) и ассимиляция',
      html: `
        <h3>1. По твёрдости и мягкости</h3>
        <div class="grid-2" style="margin-bottom: 12px;">
          <div class="subcard">
            <div class="subcard-title">15 пар и 6 непарных</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>15 пар:</strong> <em>[б]–[б'], [в]–[в']</em> и т. д.</li>
              <li><strong>Всегда твёрдые:</strong> <strong class="hl recall">ж, ш, ц</strong>.</li>
              <li><strong>Всегда мягкие:</strong> <strong class="hl recall">ч, щ, й</strong>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Как определяется мягкость / твёрдость</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li>Перед <strong>е, ё, ю, я, и, ь</strong> → <strong>мягкий</strong> (кроме <em>ж, ш, ц</em>): <em>берёза [б'ир'оза]</em>.</li>
              <li>Перед <strong>а, о, у, ы, э</strong> → <strong>твёрдый</strong>: <em>народ [нарот]</em>.</li>
              <li><strong>Исключения (иноязычные, <em>е</em> не смягчает):</strong> <em class="recall">кафе [кафэ], шоссе, партер, менеджер</em>.</li>
            </ul>
          </div>
        </div>

        <h3>2. По звонкости и глухости</h3>
        <p style="margin: 0 0 8px; font-size: 14px;">Звонкие состоят из <strong>голоса и шума</strong>, глухие — <strong>только из шума</strong>.</p>
        <table>
          <tbody>
            <tr><td style="width: 34%;"><strong>6 пар звонких / глухих</strong></td><td><strong class="recall">[б–п], [в–ф], [г–к], [з–с], [ж–ш], [д–т]</strong></td></tr>
            <tr><td><strong>Непарные звонкие (сонорные)</strong></td><td><strong class="recall">л, м, н, р, й</strong></td></tr>
            <tr><td><strong>Непарные глухие</strong></td><td><strong class="recall">х, ц, ч, щ</strong></td></tr>
          </tbody>
        </table>

        <h3>3. Позиционные изменения (ассимиляция)</h3>
        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">Оглушение (звонкий → глухой)</div>
            <p style="margin: 0 0 6px; font-size: 14px;">На конце слова или перед глухим согласным:</p>
            <p style="margin: 0 0 6px; font-size: 14px;"><em class="recall">нож [нош], берег [б'эр'ик], сказка [скаска]</em></p>
            <p style="margin: 0; font-size: 13px; color: var(--color-muted);"><strong>Важно:</strong> парные звонкие не встречаются на конце слова!</p>
          </div>
          <div class="box-green">
            <div class="box-title">Озвончение (глухой → звонкий)</div>
            <p style="margin: 0 0 6px; font-size: 14px;">Перед парным звонким согласным:</p>
            <p style="margin: 0; font-size: 14px;"><em class="recall">молотьба [малад'ба], сделал [зд'элал]</em></p>
          </div>
        </div>
      `
    },
    {
      id: 'alphabet-iot',
      shortTitle: 'Алфавит и е/ё/ю/я',
      title: 'Алфавит и йотированные буквы (е, ё, ю, я)',
      html: `
        <div class="callout callout-blue" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Алфавит</strong> — упорядоченное расположение букв (графического изображения звука). Всего <strong class="recall">33 буквы</strong>: <strong>10 гласных</strong>, <strong>21 согласная</strong> + <strong>ь, ъ</strong>.
        </div>

        <div class="grid-2">
          <div class="box-green">
            <div class="box-title">Обозначают 2 звука ([й+э], [й+о], [й+у], [й+а])</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><span class="recall">В начале слова</span> (<em>яма</em>)</li>
              <li><span class="recall">После гласного</span> (<em>маяк</em>)</li>
              <li><span class="recall">После ь и ъ</span> (<em>семья, объявление</em>)</li>
            </ol>
          </div>
          <div class="box-purple">
            <div class="box-title">Обозначают 1 звук</div>
            <p style="margin: 0; font-size: 14px;"><strong>После любого согласного</strong> (смягчают предыдущий согласный):<br><em class="recall">бегемот [б'иг'имот]</em>.</p>
          </div>
        </div>
      `
    },
    {
      id: 'signs',
      shortTitle: 'Функции Ь и Ъ',
      title: 'Функции Ь и Ъ',
      html: `
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">3 функции мягкого знака (Ь)</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong class="recall">Смягчающая</strong>: <em>пень, серьги</em></li>
              <li><strong class="recall">Разделительная</strong>: <em>семья, вьюн</em></li>
              <li><strong class="recall">Грамматическая форма</strong>: <em>дочь</em> (ж. р. 3 скл.)</li>
            </ol>
          </div>
          <div class="subcard">
            <div class="subcard-title">Разделительный твёрдый знак (Ъ)</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">
              Пишется <strong>после приставки</strong> перед гласными <strong class="recall">е, ё, ю, я</strong> или в сложных словах с <strong class="recall">двух-, трёх-, четырёх-</strong>:<br>
              <em>объявление, двухъярусный</em>.
            </p>
          </div>
        </div>
      `
    },
    {
      id: 'syllable-stress',
      shortTitle: 'Слог и ударение',
      title: 'Слог и ударение',
      html: `
        <h3>Слог</h3>
        <p style="margin-top: 0; font-size: 14.5px;"><strong>Слог</strong> — наименьшая частица слова. Количество слогов = количеству гласных звуков (<em>односложные: гвоздь</em>; двусложные, трёхсложные и т. д.).</p>
        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="subcard">
            <div class="subcard-title">Открытый слог</div>
            <p style="margin: 0; color: var(--color-ink-2);">Оканчивается на <strong>гласный звук</strong>: <em class="recall">мо-ре</em> (2 открытых).</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Закрытый слог</div>
            <p style="margin: 0; color: var(--color-ink-2);">Оканчивается на <strong>согласный звук</strong>: <em class="recall">кар-ти-на</em> (1-й закрытый, 2-й и 3-й открытые).</p>
          </div>
        </div>

        <h3>Ударение</h3>
        <table>
          <tbody>
            <tr><td style="width: 34%;"><strong>Различает лексическое значение</strong></td><td><em class="recall">замо́к — за́мок, мука́ — му́ка</em></td></tr>
            <tr><td><strong>Различает грамматическое значение</strong></td><td><em class="recall">но́ги — ноги́, ру́ки — руки́</em></td></tr>
            <tr><td><strong>Двойное ударение</strong></td><td><em class="recall">хи́мико-технологи́ческий</em></td></tr>
            <tr><td><strong>Двоякое (вариативное) ударение</strong></td><td><em class="recall">творо́г — тво́рог, ина́че — и́наче</em></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'related-orthoepy',
      shortTitle: 'Разделы и произношение',
      title: 'Смежные разделы и особенности произношения',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Смежные науки</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Орфография</strong> — правильное <span class="recall">написание</span> слов.</li>
              <li><strong>Графика</strong> — обозначение <span class="recall">звуков буквами</span>.</li>
              <li><strong>Орфоэпия</strong> — правильное <span class="recall">произношение</span> слов.</li>
              <li><strong>Каллиграфия</strong> — соблюдение принятых <span class="recall">начертаний букв</span>.</li>
            </ul>
          </div>
          <div class="subcard">
            <div class="subcard-title">Правила произношения</div>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>-тся</strong> и <strong>-ться</strong> = <strong class="hl recall">[ца]</strong>.</li>
              <li>Безударное <strong>о</strong> звучит как <strong>а</strong> (иногда <em>ы</em>): <em>молоко [малако]</em>.</li>
              <li>Безударное <strong>е</strong> слышится как <strong>и</strong>: <em>семья [с'им'йа]</em>.</li>
            </ul>
          </div>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Сколько звуков и сколько букв в русском языке?',
      a: '<strong>42 звука</strong> (6 гласных + 36 согласных) и <strong>33 буквы</strong> (10 гласных + 21 согласная + ь, ъ).'
    },
    {
      q: 'Назови непарные твёрдые, непарные мягкие, сонорные (непарные звонкие) и непарные глухие согласные.',
      a: '• <strong>Всегда твёрдые:</strong> <em>ж, ш, ц</em>.<br>• <strong>Всегда мягкие:</strong> <em>ч, щ, й</em>.<br>• <strong>Сонорные (непарные звонкие):</strong> <em>л, м, н, р, й</em>.<br>• <strong>Непарные глухие:</strong> <em>х, ц, ч, щ</em>.'
    },
    {
      q: 'В каких 3 позициях буквы е, ё, ю, я обозначают 2 звука?',
      a: '1) В <strong>начале слова</strong>; 2) <strong>после гласного</strong>; 3) <strong>после ь и ъ</strong>.'
    },
    {
      q: 'Назови 3 функции мягкого знака (ь) и условия написания разделительного твёрдого знака (ъ).',
      a: '<strong>Ь:</strong> смягчающая (<em>пень</em>), разделительная (<em>семья</em>), грамматическая (<em>дочь</em>).<br><strong>Ъ:</strong> после приставки или частей <em>двух-, трёх-, четырёх-</em> перед <em>е, ё, ю, я</em> (<em>объявление, двухъярусный</em>).'
    },
    {
      q: 'В чём разница между открытым и закрытым слогом? Разбери слово «кар-ти-на».',
      a: 'Открытый оканчивается на гласный, закрытый — на согласный. В слове <em>кар-ти-на</em>: 1-й слог <strong>закрытый</strong> (<em>кар</em>), 2-й и 3-й — <strong>открытые</strong> (<em>ти, на</em>).'
    },
    {
      q: 'Чем отличаются орфография, графика и орфоэпия?',
      a: '<strong>Орфография</strong> — правила написания; <strong>графика</strong> — обозначение звуков буквами; <strong>орфоэпия</strong> — правила произношения.'
    }
  ]
});
