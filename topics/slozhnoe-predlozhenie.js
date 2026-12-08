window.registerTopic({
  id: 'slozhnoe-predlozhenie',
  order: 230,
  category: 'Синтаксис и пунктуация',
  title: 'Сложное предложение (ССП, СПП, БСП)',
  sourceNote: 'программа 11 кл.',
  summary: 'ССП и исключения для запятой, СПП (виды придаточных, 3 вида подчинения, стык союзов), БСП (запятая, точка с запятой, двоеточие, тире) и сложные с разными видами связи.',
  tags: ['сложное предложение', 'ссп', 'спп', 'бсп', 'придаточные', 'подчинение', 'стык союзов', 'двоеточие в бсп', 'тире в бсп', 'общий второстепенный член'],
  definitionHtml: '<strong>Сложное предложение</strong> состоит из <span class="recall">двух и более грамматических основ</span>. По типу связи делится на <strong>ССП</strong>, <strong>СПП</strong>, <strong>БСП</strong> и сложные с разными видами связи.',
  sections: [
    {
      id: 'ssp',
      shortTitle: 'ССП',
      title: 'Сложносочинённое предложение (ССП)',
      html: `
        <p style="margin-top: 0;">Части <strong>равноправны</strong> и соединены <strong>сочинительными союзами</strong> (соединительными <em>и, да = и, ни… ни, тоже, также</em>; противительными <em>а, но, однако, зато</em>; разделительными <em>или, либо, то… то</em>). Между частями обычно ставится <strong>запятая</strong>.</p>

        <div class="box-rose">
          <div class="box-title">Когда запятая перед И, ДА (= И), ИЛИ, ЛИБО в ССП НЕ ставится</div>
          <ol style="margin: 0; padding-left: 20px; font-size: 14px;">
            <li>Есть <strong class="recall">общий второстепенный член</strong> в начале предложения:<br>
              <em><strong>Вечером</strong> дул ветер и шёл дождь.</em> (и ветер, и дождь — вечером!)</li>
            <li>Есть <strong class="recall">общее вводное слово</strong> или <strong>общее придаточное</strong>:<br>
              <em><strong>К счастью,</strong> дождь кончился и выглянуло солнце.</em></li>
            <li>Обе части — <strong>вопросительные</strong>, <strong>восклицательные</strong>, <strong>побудительные</strong> или <strong>назывные</strong>:<br>
              <em>Который час и когда придёт поезд? Шум и суета.</em></li>
          </ol>
        </div>
      `
    },
    {
      id: 'spp',
      shortTitle: 'СПП',
      title: 'Сложноподчинённое предложение (СПП)',
      html: `
        <p style="margin-top: 0;">Состоит из <strong>главного</strong> <code>[ ]</code> и зависимого <strong>придаточного</strong> <code>( )</code>, которое присоединяется подчинительным союзом или союзным словом и выделяется запятыми.</p>

        <h3>Основные виды придаточных</h3>
        <table>
          <thead>
            <tr><th style="width: 26%;">Вид придаточного</th><th style="width: 24%;">Вопросы</th><th>Средства связи и пример</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Определительные</strong></td>
              <td><em>какой? чей?</em> (от сущ.)</td>
              <td>Союзные слова <em class="recall">который, какой, чей, где, куда, когда</em>:<br><em>Дом, <strong>в котором мы жили</strong>, стоит у моря.</em></td>
            </tr>
            <tr>
              <td><strong>2. Изъяснительные</strong></td>
              <td><em>вопросы косв. падежей</em> (от глаг. речи, мысли, чувства)</td>
              <td>Союзы <em>что, чтобы, будто, ли</em>; союзные слова <em>кто, что, где, как</em>:<br><em>Я знаю, <strong>что он приедет</strong>.</em></td>
            </tr>
            <tr>
              <td><strong>3. Обстоятельственные</strong></td>
              <td><em>места, времени, причины, цели, условия, уступки, следствия, сравнения, образа действия и степени</em></td>
              <td>
                • Времени: <em>когда, пока, как только</em><br>
                • Причины: <em>потому что, так как, ибо</em><br>
                • Цели: <em>чтобы, для того чтобы</em><br>
                • Условия: <em>если, раз</em> • Уступки: <em>хотя, несмотря на то что</em><br>
                • Следствия: <em>так что</em> • Сравнения: <em>как, словно, будто</em>
              </td>
            </tr>
          </tbody>
        </table>

        <h3>3 вида подчинения нескольких придаточных</h3>
        <div class="grid-3" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">1. Однородное</div>
            <p>Относятся к <strong>одному слову</strong> и отвечают на <strong>один вопрос</strong>. При одиночном союзе <strong>и</strong> между ними запятая <strong>НЕ ставится</strong>!</p>
            <p style="margin: 0; font-size: 13px; color: var(--color-ink-2);"><em>Я знаю, <strong>что</strong> он придёт <strong>и что</strong> он поможет.</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">2. Параллельное (неоднородное)</div>
            <p>Относятся к разным словам или отвечают на <strong>разные вопросы</strong>.</p>
            <p style="margin: 0; font-size: 13px; color: var(--color-ink-2);"><em><strong>Когда</strong> я вошёл, друг сказал, <strong>что</strong> всё готово.</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">3. Последовательное</div>
            <p>Цепочка: 1-е зависит от главного, 2-е — от 1-го и т. д.</p>
            <p style="margin: 0; font-size: 13px; color: var(--color-ink-2);"><em>Он сказал, <strong>что</strong> приедет, <strong>если</strong> успеет.</em></p>
          </div>
        </div>

        <div class="callout callout-amber" style="margin-top: 0;">
          <strong class="label">Правило стыка союзов («что если», «и когда», «но хотя»):</strong>
          Между двумя рядом стоящими союзами запятая <strong>НЕ ставится</strong>, если дальше есть вторая часть <strong class="hl recall">то, так, но</strong> (<em>Я знал, что если пойдёт дождь, <strong>то</strong> мы останемся дома</em>). Если слов <em>то / так / но</em> <strong>нет</strong> — запятая <strong>ставится</strong> (<em>Я знал, что<strong>,</strong> если пойдёт дождь, мы останемся дома</em>).
        </div>
      `
    },
    {
      id: 'bsp',
      shortTitle: 'БСП (: и —)',
      title: 'Бессоюзное сложное предложение (БСП)',
      html: `
        <p style="margin-top: 0;">Части соединяются <strong>только по смыслу и интонацией</strong>, без союзов.</p>

        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Запятая (,)</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">Одновременность или последовательность коротких частей: <em>Шумел ветер, падали листья.</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Точка с запятой (;)</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">Части сильно распространены и <strong>уже содержат запятые</strong> внутри.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="box-blue">
            <div class="box-title">ДВОЕТОЧИЕ (:) — 3 значения</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Причина</strong> (можно вставить <strong class="recall">потому что</strong>):<br><em>Я не пошёл гулять: на улице шёл ливень.</em></li>
              <li><strong>Пояснение</strong> (можно вставить <strong class="recall">а именно</strong>):<br><em>Погода была ужасная: ветер выл, мокрый снег падал хлопьями.</em></li>
              <li><strong>Дополнение</strong> (можно вставить <strong class="recall">что / и увидел, что</strong>):<br><em>Я выглянул в окно: весь двор был в снегу.</em></li>
            </ol>
          </div>

          <div class="box-green">
            <div class="box-title">ТИРЕ (—) — 5 значений</div>
            <ol style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><strong>Противопоставление</strong> (= <strong class="recall">а, но</strong>): <em>Чин следовал ему — он службу вдруг оставил.</em></li>
              <li><strong>Время / условие</strong> в 1-й части (= <strong class="recall">когда, если</strong>): <em>Любишь кататься — люби и саночки возить.</em></li>
              <li><strong>Следствие, вывод</strong> (= <strong class="recall">так что, поэтому</strong>): <em>Солнце взошло — туман рассеялся.</em></li>
              <li><strong>Быстрая смена событий</strong>: <em>Сыр выпал — с ним была плутовка такова.</em></li>
              <li><strong>Сравнение</strong> (= <strong class="recall">словно, будто</strong>): <em>Молвит слово — соловей поёт.</em></li>
            </ol>
          </div>
        </div>
      `
    },
    {
      id: 'mixed',
      shortTitle: 'Разные виды связи',
      title: 'Сложные предложения с разными видами связи',
      html: `
        <div class="subcard">
          <p style="margin: 0; color: var(--color-ink-2); font-size: 14.5px;">
            В одном сложном предложении могут сочетаться <strong>сочинительная, подчинительная и бессоюзная</strong> связь:<br>
            <em>[Солнце уже село], <strong>и</strong> [над рекой поднялся туман], (<strong>который</strong> быстро окутал луг): [наступала прохладная ночь].</em><br>
            <span style="font-size: 13.5px; color: var(--color-muted);">При анализе сначала выдели все грамматические основы, затем определи вид связи на каждой границе (сочинение / подчинение / бессоюзная) и проверь правило стыка союзов!</span>
          </p>
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'Нужна ли запятая перед «и»: «Утром пошёл дождь и подул холодный ветер»?',
      a: '<strong>Нет!</strong> Есть общий второстепенный член <em>утром</em>, относящийся к обеим частям ССП.'
    },
    {
      q: 'В каких случаях ставится запятая на стыке союзов («что если», «и когда»)?',
      a: 'Запятая <strong>ставится</strong>, если дальше НЕТ слов <em>то, так, но</em>; и <strong>НЕ ставится</strong>, если есть <em>то, так, но</em>.'
    },
    {
      q: 'Когда в БСП ставится двоеточие? Назови 3 проверочных слова.',
      a: '1) Причина (<strong>потому что</strong>); 2) пояснение (<strong>а именно</strong>); 3) дополнение (<strong>что / и увидел, что</strong>).'
    },
    {
      q: 'Какой знак нужен в БСП: 1) «Лес рубят … щепки летят»; 2) «Я знал … он обязательно вернётся»?',
      a: '1) <strong>Тире</strong> (время/условие: <em>Когда лес рубят — щепки летят</em>).<br>2) <strong>Двоеточие</strong> (дополнение: <em>Я знал (что?): он обязательно вернётся</em>).'
    },
    {
      q: 'Нужна ли запятая перед «и»: «Он сказал, что устал и что хочет отдохнуть»?',
      a: '<strong>Нет!</strong> Это два <strong>однородных придаточных</strong>, соединённых одиночным союзом <em>и</em>.'
    }
  ]
});
