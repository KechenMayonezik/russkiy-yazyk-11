window.registerTopic({
  id: 'leksika',
  order: 3,
  category: 'Лексика и фразеология',
  title: 'Лексика и лексикология',
  sourceNote: 'конспект',
  summary: 'Однозначные и многозначные слова, метафора/метонимия/синекдоха, синонимы, антонимы, омонимы (омофоны/омоформы/омографы), паронимы, диалектизмы, архаизмы/историзмы и фразеологизмы.',
  tags: ['лексика', 'лексикология', 'многозначные', 'метафора', 'метонимия', 'синекдоха', 'синонимы', 'антонимы', 'омонимы', 'омофоны', 'омоформы', 'омографы', 'паронимы', 'диалектизмы', 'архаизмы', 'историзмы', 'фразеологизмы'],
  definitionHtml: '<strong>Лексика</strong> — это <span class="recall">словарный состав языка</span>. <strong>Лексикология</strong> — наука, изучающая лексику.',
  sections: [
    {
      id: 'meaning-transfer',
      shortTitle: 'Значения и перенос',
      title: 'Лексическое значение, однозначность/многозначность и виды переноса',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Лексическое значение</div>
            <p style="margin: 0; color: var(--color-ink-2);">Толкование смысла слова (то, <strong>что слово обозначает</strong>).</p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Грамматическое значение</div>
            <p style="margin: 0; color: var(--color-ink-2);">Общее значение слова как части речи (<strong>род, число, падеж, время</strong> и т. д.).</p>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="box-blue">
            <div class="box-title">Однозначные слова</div>
            <p style="margin: 0; font-size: 14px;">Имеют <strong>только одно</strong> лексическое значение:<br><em class="recall">небо, фиалка, клён</em>.</p>
          </div>
          <div class="box-green">
            <div class="box-title">Многозначные слова</div>
            <p style="margin: 0; font-size: 14px;">Одно слово с <strong>несколькими</strong> сходными значениями:<br>
              • <em>Земля</em> → <span class="recall">планета, суша, почва, родина</span>.<br>
              • <em>Хвост</em> → <span class="recall">лисы, самолёта, оленя (поезда)</span>.
            </p>
          </div>
        </div>

        <h3>Прямое и переносное значение</h3>
        <div class="compare-grid" style="margin-bottom: 14px;">
          <div class="compare-card">
            <span class="tag tag-prep">Прямое (первичное, основное)</span>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><em>цветок расцвёл</em></li>
              <li><em>острый нож</em></li>
              <li><em>кудрявые волосы</em></li>
            </ul>
          </div>
          <div class="compare-card">
            <span class="tag tag-self">Переносное (вторичное, по сходству)</span>
            <ul style="margin: 0; padding-left: 18px; font-size: 14px;">
              <li><em class="recall">девочка расцвела</em></li>
              <li><em class="recall">острый язык</em></li>
              <li><em class="recall">кудрявые облака</em></li>
            </ul>
          </div>
        </div>

        <h3>3 вида переноса значения</h3>
        <table>
          <tbody>
            <tr><td style="width: 24%;"><strong>Метафора</strong></td><td>Перенос по <strong class="recall">сходству</strong>: <em>золотые руки, горит заря</em>.</td></tr>
            <tr><td><strong>Метонимия</strong></td><td>Перенос по <strong class="recall">смежности</strong>: <em>съел целую тарелку, читать Пушкина</em>.</td></tr>
            <tr><td><strong>Синекдоха</strong></td><td>Перенос <strong class="recall">с части на целое</strong> или наоборот: <em>все флаги в гости будут к нам</em>.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'relations',
      shortTitle: 'Синонимы, омонимы, паронимы',
      title: 'Синонимы, антонимы, омонимы и паронимы',
      html: `
        <div class="grid-2" style="margin-bottom: 14px;">
          <div class="subcard">
            <div class="subcard-title">Синонимы</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">Одной части речи, разные по написанию и звучанию, <strong>близкие по смыслу</strong>: <em class="recall">грустный — печальный</em>.<br>
            <span style="font-size: 13px; color: var(--color-muted);"><em>Контекстные синонимы</em> сближаются по смыслу только в конкретном тексте.</span></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Антонимы</div>
            <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">Одной части речи, <strong>противоположные по смыслу</strong>: <em class="recall">грустный — весёлый</em>.<br>
            <span style="font-size: 13px; color: var(--color-muted);"><em>Контекстные антонимы</em> — только в данном тексте (<em>Вода и камень, стихи и проза</em>).</span></p>
          </div>
        </div>

        <div class="box-purple" style="margin-bottom: 12px;">
          <div class="box-title">Омонимы</div>
          <p style="margin: 0 0 8px; font-size: 14px;">Слова одной части речи, <strong>одинаковые по написанию и звучанию</strong>, но <strong>разные по значению</strong>:</p>
          <ul style="margin: 0 0 10px; padding-left: 18px; font-size: 14px;">
            <li><strong>бор</strong> → <span class="recall">зубной (бормашина) / лесной (сосновый бор)</span></li>
            <li><strong>клуб</strong> → <span class="recall">дыма / футбольный</span></li>
            <li><strong>ключ</strong> → <span class="recall">дверной / родник</span></li>
            <li><strong>сплавить</strong> → <span class="recall">корабль (лес) по воде / металл</span></li>
          </ul>
          <p style="margin: 0; font-size: 13.5px;"><strong>Важно:</strong> многозначные слова количество слов в словаре <strong>не увеличивают</strong> (одна статья), а омонимы — <strong>увеличивают</strong> (разные слова)!</p>
        </div>

        <h3>Смежные явления (омонимичные пары) и паронимы</h3>
        <table>
          <tbody>
            <tr><td style="width: 22%;"><strong>Омофоны</strong></td><td>Одинаково <strong class="recall">слышатся</strong>, по-разному пишутся: <em>леса — лиса, развевать — развивать</em>.</td></tr>
            <tr><td><strong>Омоформы</strong></td><td>Совпадают только в <strong class="recall">отдельных формах</strong> (часто разные части речи): <em>пила (сущ.) — пила (гл.), печь (сущ.) — печь (гл.)</em>.</td></tr>
            <tr><td><strong>Омографы</strong></td><td>Одинаково <strong class="recall">пишутся</strong>, разное ударение: <em>атла́с — а́тлас</em>.</td></tr>
            <tr><td><strong>Паронимы</strong></td><td>Обычно однокоренные одной части речи, <strong>близкие по звучанию</strong>, но разные по значению: <em class="recall">прогресс — прогрессия, шефство — шествие, здравница — здравица</em>.</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'usage-sphere',
      shortTitle: 'Сфера употребления',
      title: 'Лексика с точки зрения сферы употребления',
      html: `
        <div class="callout callout-blue" style="margin-top: 0; margin-bottom: 14px;">
          <strong class="label">Общеупотребительные слова</strong> — знакомы и понятны всем носителям языка: <em>земля, машина, трава, квартира</em>.
        </div>

        <h3>Необщеупотребительные (ограниченного употребления)</h3>
        <table>
          <thead>
            <tr><th style="width: 26%;">Группа</th><th>Определение и примеры</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Диалектизмы</strong></td>
              <td>Употребляются жителями определённой местности:<br>
                <em class="recall">векша — белка; курень — изба; бахилы — сапоги; баз — ограждение (двор); козюля — змея</em>.
              </td>
            </tr>
            <tr>
              <td><strong>Профессионализмы</strong></td>
              <td>Употребляются людьми определённой профессии:<br>
                <em class="recall">матрица, литера, ротация</em> (полиграфия).
              </td>
            </tr>
            <tr>
              <td><strong>Жаргонизмы</strong></td>
              <td>Употребляются в социальной или возрастной группе:<br>
                молодёжный сленг (<em class="recall">краш, чиллить</em>), студенческий (<em class="recall">хвост, общага</em>).
              </td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'origin',
      shortTitle: 'Происхождение',
      title: 'Лексика с точки зрения происхождения',
      html: `
        <div class="grid-2">
          <div class="box-green">
            <div class="box-title">Исконно русские слова</div>
            <p style="margin: 0; font-size: 14px;">Возникли непосредственно в русском языке (или унаследованы от древнерусского/праславянского): <em class="recall">земля, вода, ковш</em>.</p>
          </div>
          <div class="box-blue">
            <div class="box-title">Заимствованные слова</div>
            <p style="margin: 0 0 8px; font-size: 14px;">Пришли из других языков: <em>компьютер, телефон, кофе, жюри</em>.</p>
            <p style="margin: 0; font-size: 13.5px;"><strong>Признаки:</strong> начальные <strong class="recall">а, э</strong> (<em>арбуз, эра</em>), буква <strong class="recall">ф</strong> (<em>фонарь, шкаф</em>), <strong class="recall">несклоняемость</strong> (<em>пальто, такси</em>), сочетания <strong class="recall">ке, ге, хе</strong> в корне (<em>кефир, схема</em>).</p>
          </div>
        </div>
      `
    },
    {
      id: 'activity',
      shortTitle: 'Устаревшие и новые',
      title: 'Активность употребления: неологизмы, архаизмы, историзмы',
      html: `
        <div class="subcard" style="margin-bottom: 14px;">
          <div class="subcard-title">Неологизмы</div>
          <p style="margin: 0; color: var(--color-ink-2); font-size: 14px;">Новые слова, недавно появившиеся в языке: <em class="recall">нейросеть, маркетплейс, блогер</em>.</p>
        </div>

        <h3>Устаревшие слова (две группы — уметь различать!)</h3>
        <div class="compare-grid" style="margin-bottom: 0;">
          <div class="compare-card">
            <span class="tag tag-prep">Архаизмы</span>
            <p class="sentence">Вышли из употребления, но <strong class="recall">ЕСТЬ современные синонимы</strong>.</p>
            <p class="explain"><em class="recall">очи — глаза, уста — губы, ланиты — щёки, чело — лоб, ветрило — парус</em>.</p>
          </div>
          <div class="compare-card">
            <span class="tag tag-self">Историзмы</span>
            <p class="sentence">Ушли вместе с предметами/явлениями, <strong class="recall">синонимов НЕТ</strong>.</p>
            <p class="explain"><em class="recall">кафтан, треуголка, кучер</em>.</p>
          </div>
        </div>
      `
    },
    {
      id: 'style',
      shortTitle: 'Стилистика',
      title: 'Стилистическая окраска лексики',
      html: `
        <div class="grid-2">
          <div class="subcard">
            <div class="subcard-title">Нейтральные</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em>идти, дом, хороший</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Книжные / высокие</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em>шествовать, обитель, воздвигнуть</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Разговорные</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em>топать, картошка, работяга</em></p>
          </div>
          <div class="subcard">
            <div class="subcard-title">Просторечные (вне нормы!)</div>
            <p style="margin: 0; color: var(--color-ink-2);"><em>башка, дрыхнуть, ихний</em></p>
          </div>
        </div>
      `
    },
    {
      id: 'phraseology',
      shortTitle: 'Фразеологизмы',
      title: 'Фразеологизмы',
      html: `
        <p style="margin-top: 0;"><strong>Фразеологизмы</strong> — это устойчивые сочетания слов. Лексическое значение имеет <strong>весь фразеологизм в целом</strong> (нельзя заменять слова внутри или понимать буквально): <em>вставлять палки в колёса = <span class="recall">мешать</span></em>.</p>

        <h3>Чем можно заменить фразеологизм</h3>
        <table>
          <tbody>
            <tr><td style="width: 28%;"><strong>Одним словом</strong></td><td><em>вешать лапшу на уши</em> → <span class="recall">обманывать</span></td></tr>
            <tr><td><strong>Словосочетанием</strong></td><td><em>Ахиллесова пята</em> → <span class="recall">уязвимое место</span></td></tr>
            <tr><td><strong>Предложением</strong></td><td><em>заблудиться в трёх соснах</em> → <span class="recall">не суметь разобраться в лёгком деле</span></td></tr>
          </tbody>
        </table>

        <div class="callout callout-green">
          <strong class="label">Основные признаки фразеологизма:</strong>
          <span class="recall">воспроизводимость</span> (достаётся из памяти целиком), <span class="recall">устойчивость состава</span> и <span class="recall">цельность значения</span>. В предложении является <strong class="recall">одним членом предложения</strong>.
        </div>
      `
    }
  ],
  quiz: [
    {
      q: 'В чём разница между метафорой, метонимией и синекдохой?',
      a: '<strong>Метафора</strong> — перенос по сходству (<em>золотые руки</em>);<br><strong>Метонимия</strong> — по смежности (<em>съел целую тарелку, читать Пушкина</em>);<br><strong>Синекдоха</strong> — часть вместо целого или наоборот (<em>все флаги в гости будут к нам</em>).'
    },
    {
      q: 'Раздели на омофоны, омоформы, омографы и паронимы: «атла́с — а́тлас», «леса — лиса», «пила (сущ.) — пила (гл.)», «шефство — шествие».',
      a: '• <em>атла́с — а́тлас</em> → <strong>омографы</strong>;<br>• <em>леса — лиса</em> → <strong>омофоны</strong>;<br>• <em>пила — пила</em> → <strong>омоформы</strong>;<br>• <em>шефство — шествие</em> → <strong>паронимы</strong>.'
    },
    {
      q: 'Чем отличаются архаизмы от историзмов? Приведи по 2 примера.',
      a: 'У <strong>архаизмов</strong> есть современные синонимы (<em>очи — глаза, ланиты — щёки, чело — лоб</em>).<br><strong>Историзмы</strong> ушли вместе с предметами и не имеют синонимов (<em>кафтан, треуголка, кучер</em>).'
    },
    {
      q: 'Что означают диалектизмы: векша, курень, баз, козюля?',
      a: '<em>векша</em> — белка; <em>курень</em> — изба; <em>баз</em> — ограждение (двор); <em>козюля</em> — змея.'
    },
    {
      q: 'Назови 4 признака заимствованных слов.',
      a: '1) Начальные <strong>а, э</strong> (<em>арбуз, эра</em>); 2) буква <strong>ф</strong> (<em>фонарь, шкаф</em>); 3) <strong>несклоняемость</strong> (<em>пальто, такси</em>); 4) сочетания <strong>ке, ге, хе</strong> в корне (<em>кефир, схема</em>).'
    },
    {
      q: 'Каким членом предложения является фразеологизм и каковы его 3 главных признака?',
      a: 'Является <strong>одним членом предложения</strong>. Признаки: <strong>воспроизводимость</strong>, <strong>устойчивость состава</strong> и <strong>цельность значения</strong>.'
    }
  ]
});
