const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m11l1', type: 'vocab', title: 'Поздравления и праздники: ¡Felicidades!, ¡Enhorabuena!, Nochevieja', time: '20 мин',
  goal: 'Поздравлять с праздниками и событиями, выбирать между felicidades и enhorabuena, знать главные праздники Испании и Латинской Америки.',
  intro: '<b>¡Felicidades!</b> — универсальное «поздравляю» (день рождения, именины, праздник). <b>¡Enhorabuena!</b> — поздравление с <b>достижением</b> (новая работа, экзамен, свадьба, рождение ребёнка). Праздники: <b>¡Feliz cumpleaños! ¡Feliz Navidad! ¡Feliz Año Nuevo! ¡Felices fiestas!</b> А ещё: 12 виноградин в <b>Nochevieja</b>, подарки от <b>los Reyes Magos</b> 6 января и <b>el Día de Muertos</b> в Мексике.',
  vocab: [
    V('¡Felicidades!', 'Поздравляю! (праздник, день рождения)', 'Congratulations! / Happy birthday!', '¡Felicidades! ¿Cuántos cumples?'),
    V('¡Enhorabuena!', 'Поздравляю! (с достижением)', 'Congratulations! (achievement)', '¡Enhorabuena por el nuevo trabajo!'),
    V('felicitar a alguien por…', 'поздравлять кого-то с…', 'to congratulate someone on…', 'Te felicito por tu boda.'),
    V('¡Feliz cumpleaños!', 'С днём рождения!', 'Happy birthday!', '¡Feliz cumpleaños, Marta!'),
    V('cumplir … años', 'исполняться … лет', 'to turn … years old', 'Mañana cumplo treinta años.'),
    V('¡Feliz Navidad!', 'С Рождеством!', 'Merry Christmas!', '¡Feliz Navidad y próspero Año Nuevo!'),
    V('la Nochebuena', 'Сочельник (24 декабря)', 'Christmas Eve', 'En Nochebuena cenamos en familia.'),
    V('la Nochevieja', 'новогодняя ночь (31 декабря)', 'New Year\'s Eve', 'En Nochevieja comemos doce uvas.'),
    V('las doce uvas', 'двенадцать виноградин', 'the twelve grapes', 'Las doce uvas dan suerte para el año.'),
    V('los Reyes Magos', 'Три короля-волхва (6 января)', 'the Three Wise Men', 'Los Reyes Magos traen regalos a los niños.'),
    V('el santo', 'именины', 'name day', 'Hoy es mi santo, San José.'),
    V('brindar', 'поднимать тост', 'to toast', '¡Brindemos por los novios!'),
    V('¡Salud!', 'За здоровье! (тост)', 'Cheers!', '¡Salud, dinero y amor!'),
    V('¡Igualmente!', 'И тебе / вам того же!', 'Same to you!', '—¡Feliz Navidad! —¡Igualmente!')
  ],
  rules: [
    R('Felicidades или Enhorabuena?', '<b>¡Felicidades!</b> — праздник, день рождения, именины, Рождество: <i>¡Felicidades por tu cumpleaños!</i> <b>¡Enhorabuena!</b> — заслуженный успех или радостное событие: <i>¡Enhorabuena por el bebé / por aprobar / por el ascenso!</i> Глагол <b>felicitar</b>: <i>Te felicito por…, Quiero felicitarte por…</i> Ответ: <i>¡Muchas gracias!</i>, на праздничное пожелание — <b>¡Igualmente!</b>', [
      ['¡Enhorabuena! Me han dicho que has aprobado el examen de conducir.', 'Поздравляю! Мне сказали, что ты сдал на права.'],
      ['¡Felicidades! ¿Qué tal estás pasando el día de tu cumpleaños?', 'Поздравляю! Как проходит твой день рождения?']
    ]),
    R('Праздничный год в Испании', '<b>Nochebuena</b> (24.12) — семейный ужин; <b>Navidad</b> (25.12); <b>Nochevieja</b> (31.12) — по удару курантов на площади <i>Puerta del Sol</i> едят <b>12 виноградин</b> на удачу; <b>Reyes</b> (6.01) — дети получают подарки от трёх волхвов, едят <i>roscón de Reyes</i>. Также: <i>Semana Santa</i>, <i>las Fallas</i> (Валенсия), <i>San Fermín</i> (Памплона), <i>la Feria de Abril</i> (Севилья). В Мексике — <b>el Día de Muertos</b> (1–2 ноября).', [
      ['En Nochevieja comemos las doce uvas con las campanadas.', 'В новогоднюю ночь мы едим двенадцать виноградин под бой курантов.'],
      ['El seis de enero los Reyes Magos traen regalos a los niños.', 'Шестого января волхвы приносят детям подарки.']
    ]),
    R('Формулы праздника: тосты и пожелания', 'Тост: <b>¡Salud!</b>, <i>¡Brindemos por…!</i> (выпьем за…), <i>¡Por nosotros!</i> День рождения: <i>¡Que cumplas muchos más!</i>, песня <i>Cumpleaños feliz</i> (в Мексике — <i>Las mañanitas</i>). Новый год: <i>¡Feliz Año Nuevo! ¡Próspero año!</i> В конце года: <i>¡Felices fiestas!</i> — нейтрально и для всех.', [
      ['¡Brindemos por los novios! ¡Que vivan los novios!', 'Выпьем за молодожёнов! Да здравствуют молодожёны!'],
      ['¡Felices fiestas y próspero Año Nuevo a todos!', 'Счастливых праздников и успешного Нового года всем!']
    ])
  ],
  visual: SW('Какое поздравление выбрать', [
    ['🎂 День рождения', [['праздник', '¡Felicidades!', 'rose'], ['пожелание', '¡Que cumplas muchos más!', 'amber']], '¡Felicidades! ¡Que cumplas muchos más!', 'Поздравляю! Желаю ещё много лет!'],
    ['🎓 Достижение', [['успех', '¡Enhorabuena', 'emerald'], ['por + что', 'por el trabajo!', 'sky']], '¡Enhorabuena por el nuevo trabajo!', 'Поздравляю с новой работой!'],
    ['🍇 Nochevieja', [['12 ударов', 'las doce uvas', 'violet'], ['пожелание', '¡Feliz Año Nuevo!', 'indigo']], '¡Feliz Año Nuevo! ¿Te has comido las doce uvas?', 'С Новым годом! Ты съел двенадцать виноградин?'],
    ['🥂 Тост', [['за', '¡Brindemos por', 'amber'], ['кого', 'los novios!', 'rose']], '¡Brindemos por los novios! ¡Salud!', 'Выпьем за молодожёнов! За здоровье!']
  ]),
  dialogue: [
    D('Eva', '¡Marcos! Me he enterado de que vas a ser padre. ¡Enhorabuena!', 'Маркос! Я узнала, что ты станешь папой. Поздравляю!'),
    D('Marcos', '¡Muchas gracias! Estamos muy felices. Nacerá en marzo.', 'Большое спасибо! Мы очень счастливы. Малыш родится в марте.'),
    D('Eva', '¡Qué alegría! Por cierto, mañana es tu cumpleaños, ¿no? ¡Felicidades adelantadas!', 'Какая радость! Кстати, завтра твой день рождения, да? Заранее поздравляю!'),
    D('Marcos', 'Sí, cumplo treinta y cinco. ¡Ven a la cena y brindamos juntos!', 'Да, мне исполняется тридцать пять. Приходи на ужин, поднимем бокалы вместе!')
  ],
  mistakes: [
    X('¡Enhorabuena por tu cumpleaños!', '¡Felicidades por tu cumpleaños!', 'День рождения — это праздник, а не достижение: felicidades.'),
    X('Te felicito con tu boda.', 'Te felicito por tu boda.', 'Felicitar a alguien POR algo — с предлогом por.'),
    X('Mañana tengo treinta años. (о дне рождения)', 'Mañana cumplo treinta años.', 'Когда исполняется возраст, говорят cumplir.')
  ],
  media: MED('🎂 Двойной повод для праздника', ['Shakira & Rauw Alejandro', 'Te felicito', 'Te felicito, qué bien actúas.', 'Поздравляю тебя — как хорошо ты играешь (притворяешься).', '«Te felicito» — глагол felicitar: «поздравляю тебя». Здесь — с горькой иронией!', 'Shakira Rauw Alejandro Te felicito'], ['🍇⏰', 'Nochevieja, 23:59:50.', 'Я с 12 виноградинами во рту на 8-м ударе: «¡Fe… li… mmm… año!»', 'Новогодняя ночь, 8-й удар курантов, во рту 12 виноградин: «С Но… ммм… годом!»']),
  summary: 'Ты различаешь ¡Felicidades! и ¡Enhorabuena!, поздравляешь с праздниками, поднимаешь тосты и знаешь главные праздники: Nochebuena, Nochevieja с 12 виноградинами, Reyes Magos.',
  ex: [
    C('Друг получил повышение. Что сказать?', ['¡Felices fiestas!', '¡Enhorabuena!', '¡Feliz Navidad!', '¡Que aproveche!'], 1, 'Достижение — enhorabuena.'),
    C('У подруги день рождения. Что сказать?', ['¡Enhorabuena por tu cumpleaños!', '¡Felicidades!', '¡Salud!', '¡Igualmente!'], 1, 'День рождения — felicidades / feliz cumpleaños.'),
    C('Что едят испанцы в Nochevieja под бой курантов?', ['12 оливок', '12 виноградин', '12 конфет', 'Roscón de Reyes'], 1, 'Las doce uvas — на удачу в каждом месяце.'),
    C('—¡Feliz Navidad! —___', ['¡Igualmente!', '¡De nada!', '¡Enhorabuena!', '¡Que te mejores!'], 0, 'Ответ на праздничное пожелание — igualmente.'),
    C('Когда дети в Испании традиционно получают подарки от волхвов?', ['25 декабря', '6 января', '31 декабря', '1 ноября'], 1, 'Día de Reyes — 6 января.'),
    L('¡Enhorabuena, chicos! Nos alegramos muchísimo por la boda. ¡Que seáis muy felices!', 'Прослушай. С чем поздравляют?', ['С днём рождения', 'Со свадьбой', 'С Новым годом', 'С рождением ребёнка'], 1, 'Por la boda — со свадьбой.'),
    T('Напиши: «Завтра мне исполняется 30 лет» (Mañana…).', 'cumplir, yo', 'Mañana cumplo treinta años', ['mañana cumplo 30 años', 'manana cumplo treinta anos', 'mañana cumplo treinta'], 'Возраст в день рождения — cumplir.'),
    C('Как сказать тост «Выпьем за молодожёнов!»?', ['¡Brindemos por los novios!', '¡Bebemos a novios!', '¡Salud para novios brindar!', '¡Comamos por los novios!'], 0, 'Brindar por… — пить за…'),
    O('Собери: «Поздравляю тебя с новой работой»', 'Te felicito por el nuevo trabajo', 'Felicitar a alguien por algo.'),
    C('Какое пожелание нейтрально подходит всем в конце декабря?', ['¡Felices fiestas!', '¡Feliz cumpleaños!', '¡Enhorabuena!', '¡Que te mejores!'], 0, '¡Felices fiestas! — для всех праздников конца года.'),
    M('Соедини праздник и дату', [['Nochebuena', '24 декабря'], ['Nochevieja', '31 декабря'], ['Día de Reyes', '6 января'], ['Día de Muertos', '1–2 ноября']], 'Главные праздники испаноязычного мира.'),
    C('Типичное пожелание на день рождения:', ['¡Que cumplas muchos más!', '¡Que aproveche!', '¡Que descanses!', '¡Que te mejores!'], 0, '«Желаю тебе ещё много лет!»')
  ]
}),
lesson({
  id: 'a2m11l2', type: 'vocab', title: 'Социальное поведение в испаноязычных странах', time: '20 мин',
  goal: 'Понимать нормы общения: приветствие поцелуями, tú и usted, личное пространство, пунктуальность, время приёма пищи, громкость речи и «вежливый отказ».',
  intro: 'Язык — это ещё и поведение. В Испании при знакомстве часто <b>dos besos</b> (два поцелуя в щёки), мужчины обычно <b>пожимают руку</b>. На «ты» (<b>tutear</b>) переходят очень быстро, а в Латинской Америке <b>usted</b> встречается чаще. Обед — около <b>14:00–15:00</b>, ужин — в <b>21:00–22:00</b>. Говорят громко и перебивают — это знак интереса, а не грубости.',
  vocab: [
    V('dar dos besos', 'целовать в обе щёки (приветствие)', 'to give two kisses', 'En España nos damos dos besos al saludarnos.'),
    V('dar la mano', 'пожать руку', 'to shake hands', 'En el trabajo nos damos la mano.'),
    V('tutear', 'обращаться на «ты»', 'to address as tú', '¿Nos tuteamos? —¡Claro!'),
    V('tratar de usted', 'обращаться на «вы»', 'to address formally', 'A mi suegro lo trato de usted.'),
    V('la puntualidad', 'пунктуальность', 'punctuality', 'En España la puntualidad es flexible con los amigos.'),
    V('llegar tarde', 'опаздывать', 'to be late', 'Perdona, llego diez minutos tarde.'),
    V('el horario', 'расписание, распорядок', 'schedule', 'El horario español es diferente.'),
    V('la siesta', 'сиеста, послеобеденный отдых', 'siesta, nap', 'Los domingos me echo la siesta.'),
    V('hablar alto', 'говорить громко', 'to speak loudly', 'En los bares la gente habla alto.'),
    V('interrumpir', 'перебивать', 'to interrupt', 'Perdona que te interrumpa…'),
    V('el piropo', 'комплимент (уличный)', 'compliment', 'Hoy en día muchos piropos se consideran inapropiados.'),
    V('quedar bien', 'произвести хорошее впечатление', 'to make a good impression', 'Lleva un postre para quedar bien.'),
    V('¿Nos tuteamos?', 'Перейдём на «ты»?', 'Shall we use tú?', 'Bueno, ¿nos tuteamos?')
  ],
  rules: [
    R('Приветствие и дистанция', 'В Испании при знакомстве в неформальной обстановке женщины и женщина с мужчиной обычно <b>dan dos besos</b> (сначала правая щека); двое мужчин — <b>se dan la mano</b> (друзья и родственники могут обняться). На работе и в официальной обстановке — рукопожатие. Личная дистанция меньше, чем в северной Европе: прикосновение к плечу во время разговора — нормально. В Латинской Америке часто <b>un beso</b> (одна щека).', [
      ['Encantada, soy Clara. —Hola, ¿qué tal? (y se dan dos besos)', 'Очень приятно, я Клара. —Привет, как дела? (и целуются в обе щёки)'],
      ['En la entrevista de trabajo le di la mano a la directora.', 'На собеседовании я пожал руку директору.']
    ]),
    R('TÚ, USTED и «¿Nos tuteamos?»', 'В Испании «ты» используют очень широко: с коллегами, соседями, официантами своего возраста, даже с учителями. <b>Usted</b> — к пожилым, в официальной переписке, с врачом (не всегда). Если сомневаешься — начни с usted, и тебе скажут: <b>«Tutéame, por favor»</b> или <b>«¿Nos tuteamos?»</b>. В Колумбии, Мексике и др. usted звучит чаще, иногда даже в семье.', [
      ['Puede tutearme, por favor, no soy tan mayor.', 'Можете обращаться ко мне на «ты», пожалуйста, я не такой уж старый.'],
      ['¿Nos tuteamos? Somos compañeros.', 'Давай на «ты»? Мы же коллеги.']
    ]),
    R('Время, громкость и вежливый отказ', 'Расписание: <i>desayuno</i> лёгкий, <b>comida</b> ~14:00–15:00 — главная еда дня, <b>cena</b> ~21:00–22:00. С друзьями опоздание на 10–15 минут — норма, на работе и к врачу — пунктуальность обязательна. Громкая речь и перебивания (<i>solapamiento</i>) в разговоре — это вовлечённость. Прямое «нет» смягчают: <i>Es que…, A lo mejor otro día, Ya veremos</i>.', [
      ['Quedamos a las nueve y media para cenar, ¿vale?', 'Встречаемся в половине десятого на ужин, хорошо?'],
      ['—¿Vienes el domingo? —Uf, ya veremos, es que tengo mucho lío.', '—Придёшь в воскресенье? —Ох, посмотрим, у меня куча дел.']
    ])
  ],
  visual: CT('Культурный компас: Россия/Германия vs Испания', [
    ['Приветствие', 'Dos besos', 'Знакомство: два поцелуя (мужчины — рукопожатие)', 'Hola, encantada. (dos besos)', 'Привет, очень приятно. (два поцелуя)'],
    ['Еда', 'Comida a las 14:00', 'Главная еда в 14–15 ч, ужин в 21–22 ч', 'En España cenamos a las diez de la noche.', 'В Испании мы ужинаем в десять вечера.'],
    ['Разговор', 'Hablar alto', 'Громко и с перебиванием — знак интереса', '¡Perdona que te interrumpa, pero eso es increíble!', 'Извини, что перебиваю, но это невероятно!']
  ]),
  dialogue: [
    D('Anna', 'Buenos días, señor Ruiz. ¿Cómo está usted?', 'Доброе утро, сеньор Руис. Как вы поживаете?'),
    D('Sr. Ruiz', '¡Muy bien, gracias! Pero, por favor, tutéame. Aquí todos nos tuteamos.', 'Очень хорошо, спасибо! Но, пожалуйста, на «ты». Здесь все на «ты».'),
    D('Anna', 'Vale, perdona. Es que en mi país en el trabajo hablamos de usted.', 'Хорошо, извини. Просто в моей стране на работе мы обращаемся на «вы».'),
    D('Sr. Ruiz', 'No pasa nada. Y oye, comemos a las dos y media, ¿te vienes con nosotros?', 'Ничего страшного. И слушай, мы обедаем в половине третьего, пойдёшь с нами?')
  ],
  mistakes: [
    X('Quedamos para cenar a las seis de la tarde.', 'Quedamos para cenar a las nueve y media.', 'В Испании ужин в 18:00 — это очень рано; обычно ужинают после 21:00.'),
    X('Señor, ¿tú quieres un café? (незнакомому пожилому)', 'Señor, ¿quiere usted un café?', 'К пожилым незнакомым людям лучше обращаться на usted.'),
    X('No. (резко, на приглашение коллеги)', 'Uf, hoy no puedo, es que tengo mucho lío. ¿Otro día?', 'Испанский отказ почти всегда смягчают объяснением и альтернативой.')
  ],
  media: MED('💼 Первая неделя в испанском офисе', ['Calle 13', 'Latinoamérica', 'Tú no puedes comprar el viento, tú no puedes comprar el sol.', 'Ты не можешь купить ветер, ты не можешь купить солнце.', 'Гимн латиноамериканской идентичности: ценности, которые не продаются — семья, тепло, земля.', 'Calle 13 Latinoamerica'], ['😘🤝', 'Немец в Испании: протягивает руку.', 'Испанка: уже на второй щеке. Немец: «¿Esto es… normal?»', 'Немец протягивает руку. Испанка уже целует во вторую щёку. Немец: «Это… нормально?»']),
  summary: 'Ты знаешь нормы общения в испаноязычных странах: dos besos и рукопожатие, tú/usted и «¿nos tuteamos?», испанское расписание, пунктуальность, громкость речи и мягкий отказ.',
  ex: [
    C('Как обычно здороваются при знакомстве женщина и мужчина в Испании (неформально)?', ['Кланяются', 'Целуются в обе щёки (dos besos)', 'Только кивают', 'Обнимаются и хлопают по спине'], 1, 'Dos besos — типичное неформальное приветствие.'),
    C('Во сколько обычно ужинают в Испании?', ['18:00', '19:00', '21:00–22:00', '16:00'], 2, 'Ужин в Испании — поздний, после 21:00.'),
    C('Коллега предлагает перейти на «ты». Что он говорит?', ['¿Nos tuteamos?', '¿Nos usteamos?', '¿Hablamos tú?', '¿Somos tú?'], 0, 'Tutearse — обращаться друг к другу на «ты».'),
    C('Как лучше обратиться к пожилому незнакомцу?', ['¿Tú sabes dónde está el metro?', '¿Sabe usted dónde está el metro?', '¿Sabéis dónde está el metro?', 'Oye, tío, ¿el metro?'], 1, 'Usted — уважение к старшим и незнакомым.'),
    L('En mi primera semana en Madrid me sorprendió que la gente cenaba muy tarde y hablaba muy alto en los bares, pero me encantó.', 'Прослушай. Что удивило говорящего?', ['Ранний обед и тишина', 'Поздний ужин и громкие разговоры в барах', 'Строгая пунктуальность', 'Обращение на «вы»'], 1, 'Cenaba muy tarde y hablaba muy alto en los bares.'),
    C('Что значит «perdona que te interrumpa»?', ['Извини, что перебиваю', 'Извини, что опоздал', 'Не перебивай меня', 'Прости, я не понял'], 0, 'Interrumpir — перебивать.'),
    T('Напиши: «Давай на "ты"?» (два слова, вопрос).', '¿Nos + tutear (nosotros)?', '¿Nos tuteamos?', ['nos tuteamos', 'nos tuteamos?'], '¿Nos tuteamos? — предложение перейти на «ты».'),
    C('Когда пунктуальность в Испании обязательна?', ['На встрече с друзьями в баре', 'На собеседовании и у врача', 'На вечеринке у соседа', 'Никогда'], 1, 'Формальные ситуации требуют пунктуальности.'),
    O('Собери: «На работе мы пожимаем друг другу руку»', 'En el trabajo nos damos la mano', 'Darse la mano — пожать руку.'),
    C('Мягкий испанский отказ:', ['Ya veremos, es que tengo mucho lío.', 'No quiero.', 'Nunca.', 'No me interesa tu plan.'], 0, '«Ya veremos, es que…» — вежливый уклончивый отказ.'),
    M('Соедини выражение и значение', [['dar dos besos', 'поцеловать в обе щёки'], ['tutear', 'обращаться на «ты»'], ['echarse la siesta', 'поспать после обеда'], ['quedar bien', 'произвести хорошее впечатление']], 'Ключевые слова о социальных нормах.'),
    C('Громкий разговор с перебиваниями в испанском баре означает…', ['Ссору', 'Вовлечённость и интерес', 'Неуважение', 'Что пора уходить'], 1, 'Перебивания и громкость — норма живой беседы.')
  ]
}),
lesson({
  id: 'a2m11l3', type: 'dialog', title: 'Семейный обед и sobremesa: общение за столом', time: '22 мин',
  goal: 'Вести себя и говорить за испанским столом: предлагать и принимать еду, просить передать, хвалить блюда и участвовать в sobremesa — долгом разговоре после еды.',
  intro: 'В Испании еда — это прежде всего <b>общение</b>. Воскресный <b>comida familiar</b> может длиться 3–4 часа, а после еды начинается <b>la sobremesa</b> — беседа за столом с кофе, десертом и историями. Слова для стола: <i>¡Que aproveche! · ¿Me pasas el pan? · ¡Está buenísimo! · ¿Quieres más? · No puedo más</i>. Отказаться от добавки с первого раза почти невозможно — хозяйка предложит снова!',
  vocab: [
    V('la comida familiar', 'семейный обед', 'family meal', 'Los domingos hay comida familiar en casa de la abuela.'),
    V('la sobremesa', 'беседа за столом после еды', 'after-meal conversation', 'La sobremesa duró tres horas.'),
    V('¡Que aproveche!', 'Приятного аппетита!', 'Enjoy your meal!', '¡Que aproveche! —Gracias, igualmente.'),
    V('¿Me pasas…?', 'Передашь мне…?', 'Can you pass me…?', '¿Me pasas la sal, por favor?'),
    V('servirse', 'накладывать себе', 'to help oneself', 'Sírvete más, hay mucho.'),
    V('repetir', 'взять добавку', 'to have seconds', '¡Qué rico! Voy a repetir.'),
    V('¡Está buenísimo!', 'Очень вкусно!', 'It\'s delicious!', 'Abuela, el cocido está buenísimo.'),
    V('No puedo más', 'Больше не могу (сыт)', 'I can\'t eat any more', 'Gracias, de verdad, no puedo más.'),
    V('estar lleno/a', 'быть сытым', 'to be full', 'Estoy llenísimo.'),
    V('el postre', 'десерт', 'dessert', '¿Qué hay de postre?'),
    V('la receta', 'рецепт', 'recipe', '¿Me das la receta?'),
    V('poner la mesa / quitar la mesa', 'накрыть / убрать со стола', 'to set / clear the table', 'Yo pongo la mesa y tú la quitas.'),
    V('el brindis', 'тост', 'toast', 'El abuelo hizo un brindis.'),
    V('charlar', 'болтать', 'to chat', 'Nos quedamos charlando hasta las seis.')
  ],
  rules: [
    R('За столом: просить, предлагать, хвалить', 'Начало: <b>¡Que aproveche!</b> / <i>¡Buen provecho!</i> (ответ: <i>Gracias, igualmente</i>). Попросить: <b>¿Me pasas el pan / la sal / el agua?</b> Хозяйка предлагает: <i>¿Quieres más? Sírvete. Coge más, que hay mucho.</i> Хвалить еду — обязательно: <b>¡Está buenísimo! ¡Qué rico! ¿Me das la receta?</b> Внимание: <i>está rico</i> (вкусно), а не <i>es rico</i>!', [
      ['¿Me pasas el pan, por favor? ¡Esta tortilla está riquísima!', 'Передашь мне хлеб, пожалуйста? Эта тортилья очень вкусная!'],
      ['Sírvete más ensalada, que hay mucha.', 'Положи себе ещё салата, его много.']
    ]),
    R('Принять и отказаться от добавки', 'Принять: <i>Bueno, un poquito más · Vale, voy a repetir, está buenísimo</i>. Отказаться (часто нужно 2–3 раза!): <b>No, gracias, de verdad, estoy lleno/a · No puedo más · Estaba todo buenísimo</b>. Отказ без комплимента еде может обидеть хозяйку — всегда хвали: <i>Gracias, estaba delicioso, pero no puedo más.</i>', [
      ['—¿Un poco más de paella? —Bueno, un poquito, que está buenísima.', '—Ещё немного паэльи? —Ну, чуть-чуть, она очень вкусная.'],
      ['Muchas gracias, estaba todo delicioso, pero de verdad no puedo más.', 'Большое спасибо, всё было очень вкусно, но я правда больше не могу.']
    ]),
    R('La sobremesa: зачем испанцы не встают из-за стола', '<b>La sobremesa</b> — время после еды, когда никто не спешит: пьют <i>café, una copa, un chupito</i>, едят десерт и <b>charlan</b> — о семье, политике, футболе, воспоминаниях. Это время укрепления отношений; уйти сразу после еды считается невежливым. О чём говорить: <i>¿Os acordáis de cuando…? · ¿Qué tal el trabajo? · ¿Habéis visto el partido?</i> Уходя: <i>Bueno, nosotros nos vamos ya, que es tarde. ¡Gracias por todo!</i>', [
      ['La comida terminó a las cuatro, pero la sobremesa duró hasta las siete.', 'Обед закончился в четыре, но беседа за столом длилась до семи.'],
      ['¿Os acordáis de cuando el abuelo se perdió en el mercado?', 'Помните, как дедушка потерялся на рынке?']
    ])
  ],
  visual: SW('Сценарий испанского воскресного обеда', [
    ['🍽️ Начало', [['пожелание', '¡Que aproveche!', 'emerald'], ['ответ', 'Igualmente', 'sky']], '¡Que aproveche a todos! —¡Gracias, igualmente!', 'Всем приятного аппетита! —Спасибо, и вам!'],
    ['🧂 Просьба', [['передашь?', '¿Me pasas', 'indigo'], ['что', 'la sal?', 'sky']], '¿Me pasas la sal, por favor?', 'Передашь мне соль, пожалуйста?'],
    ['😋 Похвала', [['вкусно!', '¡Está buenísimo!', 'rose'], ['просьба', '¿Me das la receta?', 'amber']], '¡Está buenísimo! ¿Me das la receta?', 'Очень вкусно! Дашь мне рецепт?'],
    ['☕ Sobremesa', [['кофе', 'Un café', 'violet'], ['и беседа', 'y a charlar', 'emerald']], '¿Os apetece un café? Así seguimos charlando.', 'Хотите кофе? Так продолжим болтать.']
  ]),
  dialogue: [
    D('Abuela', '¡A comer, que se enfría! ¡Que aproveche!', 'К столу, а то остынет! Приятного аппетита!'),
    D('Nieto', 'Abuela, este cocido está buenísimo. ¿Me pasas el pan, mamá?', 'Бабушка, этот косидо очень вкусный. Мам, передашь хлеб?'),
    D('Abuela', '¿Quieres más? Sírvete, hijo, que hay mucho.', 'Хочешь ещё? Накладывай, сынок, его много.'),
    D('Nieto', 'No, gracias, abuela, de verdad, no puedo más. Pero el postre no lo perdono.', 'Нет, спасибо, бабушка, правда, больше не могу. Но от десерта не откажусь.'),
    D('Padre', '¡Bien dicho! Venga, ponemos café y seguimos con la sobremesa.', 'Правильно! Давайте сделаем кофе и продолжим беседу за столом.')
  ],
  mistakes: [
    X('La paella es muy rica. (о блюде на столе)', 'La paella está muy rica.', 'Вкус конкретного блюда — estar rico.'),
    X('¿Puedes darme la sal? (в лоб, без por favor)', '¿Me pasas la sal, por favor?', 'За столом естественнее «¿Me pasas…?» и обязательно por favor.'),
    X('Gracias, adiós. (и уйти сразу после еды)', 'Bueno, nosotros nos vamos ya. ¡Muchas gracias por todo, estaba todo buenísimo!', 'Сразу уходить после еды невежливо; благодарим и хвалим еду.')
  ],
  media: MED('👵🍲 Воскресный обед у бабушки', ['Canción infantil tradicional', 'Arroz con leche', 'Arroz con leche, me quiero casar con una señorita de San Nicolás.', 'Рисовая каша на молоке, хочу жениться на сеньорите из Сан-Николаса.', 'Arroz con leche — и детская песенка, и любимый десерт на sobremesa в Испании и Латинской Америке!', 'Arroz con leche cancion'], ['👵🍽️', 'Я: «No, gracias, abuela, estoy lleno».', 'Бабушка, кладя третью порцию: «Bueno, un poquito nada más, que estás muy delgado».', 'Я: «Нет, спасибо, бабушка, я сыт». Бабушка кладёт третью порцию: «Ну чуть-чуть, ты такой худенький».']),
  summary: 'Ты умеешь общаться за испанским столом: ¡Que aproveche!, ¿Me pasas…?, хвалить еду (está buenísimo), вежливо отказываться от добавки и участвовать в sobremesa.',
  ex: [
    C('Перед едой испанцы говорят:', ['¡Que aproveche!', '¡Salud!', '¡Enhorabuena!', '¡Que descanses!'], 0, '¡Que aproveche! / ¡Buen provecho!'),
    C('Что такое «la sobremesa»?', ['Скатерть', 'Беседа за столом после еды', 'Закуска перед обедом', 'Сервировочный стол'], 1, 'Sobremesa — время общения после еды.'),
    C('«Передашь мне воду?» —', ['¿Me pasas el agua?', '¿Me pasas la agua?', '¿Pasas tú agua a mí?', '¿Me das pasar el agua?'], 0, 'El agua (м. артикль перед ударным a-), ¿Me pasas…?'),
    C('Вежливый отказ от добавки:', ['No, gracias, de verdad, estaba buenísimo, pero no puedo más.', 'No, no me gusta.', 'Ya está, basta.', 'No quiero más comida tuya.'], 0, 'Отказ + комплимент еде.'),
    C('«Очень вкусно!» (о блюде) —', ['¡Es buenísimo!', '¡Está buenísimo!', '¡Tiene bueno!', '¡Hay bueno!'], 1, 'Вкус — estar.'),
    L('La comida empezó a las dos y media, pero con la sobremesa nos levantamos de la mesa a las siete de la tarde.', 'Прослушай. Во сколько встали из-за стола?', ['В 14:30', 'В 17:00', 'В 19:00', 'В 21:00'], 2, 'A las siete de la tarde — в 19:00.'),
    T('Напиши: «Больше не могу» (о еде, 3 слова).', 'No + puedo + más', 'No puedo más', ['no puedo mas', 'no puedo más.', 'ya no puedo más'], 'No puedo más — я сыт.'),
    C('Что значит «Voy a repetir»?', ['Я повторю слово', 'Я возьму добавку', 'Я уйду', 'Я помою посуду'], 1, 'Repetir за столом — взять ещё порцию.'),
    O('Собери: «Положи себе ещё, еды много»', 'Sírvete más, que hay mucho', 'Servirse — накладывать себе; imperativo tú + te.'),
    C('Почему уйти сразу после обеда в испанской семье невежливо?', ['Потому что надо мыть посуду', 'Потому что sobremesa — важное время общения', 'Потому что подадут счёт', 'Это не невежливо'], 1, 'Sobremesa — часть семейной культуры.'),
    M('Соедини фразу за столом и её значение', [['¡Que aproveche!', 'Приятного аппетита'], ['¿Me pasas la sal?', 'Передашь соль?'], ['Estoy lleno', 'Я сыт'], ['¿Me das la receta?', 'Дашь рецепт?'], ['Poner la mesa', 'Накрыть на стол']], 'Ключевые фразы семейного обеда.'),
    C('Ответ на «¡Que aproveche!»:', ['Gracias, igualmente.', 'De nada.', 'Enhorabuena.', 'Perdón.'], 0, 'Igualmente — «и вам того же».')
  ]
})
];
