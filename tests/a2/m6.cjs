const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
{
  upgrade: 'a2u1l2', time: '24 мин',
  vocab: [
    V('mientras', 'пока, в то время как', 'while', 'Mientras cocinaba, escuchaba la radio.'),
    V('de repente / de pronto', 'вдруг', 'suddenly', 'De pronto se fue la luz.'),
    V('cuando', 'когда', 'when', 'Cuando salí de casa, llovía.'),
    V('en ese momento', 'в тот момент', 'at that moment', 'En ese momento sonó el timbre.'),
    V('estaba + gerundio', 'был в процессе (действия)', 'was …ing', 'Estaba duchándome cuando llamaste.'),
    V('sonar (ue)', 'звенеть, звонить', 'to ring', 'Sonó el despertador a las seis.'),
    V('irse la luz', 'отключиться (о свете)', 'power to go out', 'Se fue la luz durante la cena.'),
    V('encontrarse con', 'случайно встретить', 'to bump into', 'Me encontré con un amigo en el metro.'),
    V('al final', 'в конце концов', 'in the end', 'Al final todo salió bien.')
  ],
  rules: [
    R('Сцена и действие: декорация vs сюжет', 'Представь фильм: <b>imperfecto</b> — это декорации и фон (<i>era de noche, llovía, la gente dormía</i>), <b>indefinido</b> — сюжетные события, которые двигают историю вперёд (<i>sonó el teléfono, me levanté, abrí la puerta</i>). Вопрос-тест: «это продвигает историю?» — да → indefinido; «это описывает обстановку?» → imperfecto.', [
      ['Hacía sol y los niños jugaban en el parque. De repente, empezó a llover.', 'Светило солнце, дети играли в парке. Вдруг пошёл дождь.'],
      ['Estaba durmiendo cuando sonó el teléfono.', 'Я спал, когда зазвонил телефон.']
    ]),
    R('Один глагол — разный смысл', 'Некоторые глаголы меняют оттенок: <b>conocía</b> (был знаком) / <b>conocí</b> (познакомился); <b>sabía</b> (знал) / <b>supe</b> (узнал); <b>quería</b> (хотел) / <b>quise</b> (попытался); <b>no quería</b> (не хотел) / <b>no quise</b> (отказался); <b>tenía que</b> (должен был, не ясно, сделал ли) / <b>tuve que</b> (пришлось и сделал).', [
      ['Conocí a mi mujer en una fiesta en 2015.', 'Я познакомился с женой на вечеринке в 2015 году.'],
      ['Tenía que estudiar, pero fui al cine.', 'Я должен был учиться, но пошёл в кино.']
    ])
  ],
  media: MED('🌧️ История, прерванная звонком', ['Selena', 'Como la flor', 'Como la flor, con tanto amor, me diste tú, se marchitó.', 'Как цветок, что ты подарил мне с такой любовью, — он завял.', '«Me diste», «se marchitó» — две законченные сюжетные точки в indefinido!', 'Selena Como la flor'], ['🎬📞', 'Imperfecto: «Era una noche tranquila, llovía, todos dormían…»', 'Indefinido: «SONÓ EL TELÉFONO».', 'Imperfecto: «Была тихая ночь, шёл дождь, все спали…» Indefinido: «ЗАЗВОНИЛ ТЕЛЕФОН».']),
  ex: [
    C('«Я спал, когда зазвонил будильник» —', ['Dormía cuando sonó el despertador.', 'Dormí cuando sonaba el despertador.', 'Dormía cuando sonaba el despertador.', 'He dormido cuando sonó el despertador.'], 0, 'Фон (dormía) + событие (sonó).'),
    C('«Я познакомился с Марией в Мадриде» —', ['Conocía a María en Madrid.', 'Conocí a María en Madrid.', 'Conozco a María en Madrid ayer.', 'He conocía a María.'], 1, 'Conocí — момент знакомства (indefinido).'),
    C('Выбери: «Cuando ___ (llegar, yo) a casa, mi madre ___ (cocinar)».', ['llegaba / cocinó', 'llegué / cocinaba', 'llegué / cocinó', 'llegaba / cocinaba'], 1, 'Событие (llegué) на фоне процесса (cocinaba).'),
    C('Что означает «No quise ir»?', ['Я не хотел идти (но пошёл)', 'Я отказался идти', 'Я не смогу пойти', 'Я хотел бы пойти'], 1, 'No quise — решительный отказ (indefinido).'),
    C('«Был солнечный день» (декорация) —', ['Fue un día de sol y hacía calor.', 'Hacía sol y hacía calor.', 'Hizo sol y hizo calor ese momento.', 'Ha hecho sol.'], 1, 'Погода как фон — imperfecto.'),
    L('Estábamos cenando tranquilamente cuando de repente se fue la luz en todo el barrio.', 'Прослушай. Что случилось?', ['Они ужинали, и вдруг отключили свет', 'Они не смогли поужинать из-за шума', 'Свет отключили перед ужином', 'Они ужинали при свечах по традиции'], 0, 'Estábamos cenando (фон) + se fue la luz (событие).'),
    T('Вставь форму indefinido (sonar): «Mientras me duchaba, ___ el teléfono».', 'sonar, él → s_nó', 'sonó', ['sono'], 'Прерывающее событие — sonó.'),
    O('Собери: «Пока я читал, мой брат смотрел телевизор»', 'Mientras yo leía, mi hermano veía la tele', 'Два параллельных фоновых процесса — оба imperfecto.'),
    M('Соедини форму и смысл', [['conocía', 'был знаком'], ['conocí', 'познакомился'], ['sabía', 'знал'], ['supe', 'узнал'], ['tuve que', 'пришлось (и сделал)']], 'Время меняет оттенок значения глагола.')
  ]
},
lesson({
  id: 'a2m6l2', type: 'dialog', title: 'Три прошедших времени в одной истории + удивление и радость', time: '24 мин',
  goal: 'Выбирать между perfecto, indefinido и imperfecto в живом рассказе и реагировать на истории: удивление, радость, интерес.',
  intro: 'Финальная сборка прошлого! <b>Perfecto</b> — прошлое, связанное с «сейчас» (<i>hoy, esta semana, alguna vez</i>). <b>Indefinido</b> — законченные события с конкретным временем (<i>ayer, el lunes, en 2020</i>). <b>Imperfecto</b> — фон, описания, привычки. А слушатель реагирует: <b>¡No me digas! ¡Qué fuerte! ¡Qué bien! ¡Qué interesante! ¿En serio? ¿Y qué pasó después?</b>',
  vocab: [
    V('¡No me digas!', 'Да ты что! Не может быть!', 'No way! You don\'t say!', '—Me caso. —¡No me digas!'),
    V('¿En serio?', 'Серьёзно?', 'Really?', '¿En serio? ¿Has ganado la lotería?'),
    V('¡Qué fuerte!', 'Обалдеть! Вот это да!', 'Wow! That\'s crazy!', '¡Qué fuerte! ¿Y no te dijo nada?'),
    V('¡Qué bien! / ¡Qué alegría!', 'Как здорово! / Какая радость!', 'How great! / What joy!', '¡Qué alegría verte!'),
    V('¡Qué interesante!', 'Как интересно!', 'How interesting!', '¡Qué interesante! Cuéntame más.'),
    V('¿Y qué pasó después?', 'И что было дальше?', 'And what happened next?', '¿Y qué pasó después? ¡Sigue!'),
    V('¡Qué pena! / ¡Qué rabia!', 'Как жаль! / Как обидно!', 'What a shame! / How annoying!', '¡Qué rabia! Perdí el tren por un minuto.'),
    V('Cuéntame', 'Расскажи мне', 'Tell me', 'Cuéntame, ¿cómo fue el viaje?'),
    V('¿Sabes qué me pasó?', 'Знаешь, что со мной случилось?', 'Do you know what happened to me?', '¿Sabes qué me pasó ayer en el metro?'),
    V('resulta que…', 'оказывается… / в общем…', 'it turns out that…', 'Resulta que el jefe era su padre.'),
    V('¡Menos mal!', 'Слава богу! Хорошо ещё!', 'Thank goodness!', '¡Menos mal que llevabas paraguas!'),
    V('¡Madre mía!', 'Боже мой!', 'Oh my God!', '¡Madre mía, qué susto!')
  ],
  rules: [
    R('Выбор времени: три вопроса', '1) Есть <b>маркер незаконченного периода</b> или опыт (<i>hoy, este año, ya, nunca, alguna vez</i>)? → <b>perfecto</b>. 2) Есть <b>законченный момент</b> (<i>ayer, el sábado, hace un mes, en 2019</i>) и это <b>событие</b>? → <b>indefinido</b>. 3) Это <b>описание, фон, привычка</b>, процесс? → <b>imperfecto</b>. В одной истории часто встречаются все три!', [
      ['Esta mañana he visto a Lucía. Me ha contado que ayer conoció a un chico que trabajaba en su empresa.', 'Сегодня утром я видел Лусию. Она рассказала, что вчера познакомилась с парнем, который работал в её компании.'],
      ['¿Alguna vez has perdido el pasaporte? A mí me pasó en Roma: estaba en un café y alguien me lo robó.', 'Ты когда-нибудь терял паспорт? Со мной это случилось в Риме: я был в кафе, и кто-то его украл.']
    ]),
    R('Реакции слушателя: удивление, радость, сочувствие', '<b>Удивление</b>: <i>¡No me digas! · ¿En serio? · ¡Qué fuerte! · ¡Madre mía! · ¡No puede ser!</i> <b>Радость</b>: <i>¡Qué bien! · ¡Qué alegría! · ¡Me alegro mucho! · ¡Genial!</i> <b>Интерес</b>: <i>¡Qué interesante! · Cuéntame · ¿Y qué pasó después? · ¿Y luego?</i> <b>Сочувствие</b>: <i>¡Qué pena! · ¡Qué rabia! · ¡Vaya!</i> Модель <b>¡Qué + прил./сущ.!</b> — универсальна.', [
      ['—Me han dado el trabajo. —¡Qué alegría! ¡Me alegro muchísimo!', '—Меня взяли на работу. —Какая радость! Я так рад!'],
      ['—Perdí el vuelo por cinco minutos. —¡Qué rabia! ¿Y qué hiciste?', '—Я опоздал на рейс на пять минут. —Как обидно! И что ты сделал?']
    ]),
    R('Как рассказывать анекдот (историю) по-испански', 'Начало: <b>¿Sabes qué me pasó…?</b> / <b>Pues nada, que…</b> Фон: <i>Estaba en…, Era…, Hacía…</i> Поворот: <b>De repente… / Resulta que…</b> Развязка: <b>Al final…</b> Слушатель всё время вставляет реакции — без них испанский рассказ «умирает».', [
      ['¿Sabes qué me pasó ayer? Estaba en el súper y de repente me encontré con mi profesora de primaria.', 'Знаешь, что со мной вчера случилось? Я был в супермаркете и вдруг встретил свою учительницу из начальной школы.'],
      ['Resulta que el chico del tren era el hermano de Marta. ¡Qué fuerte!', 'Оказывается, парень из поезда был братом Марты. Обалдеть!']
    ])
  ],
  visual: CT('Три прошедших в одной истории', [
    ['PERFECTO', 'Hoy he visto a Ana', 'Связь с настоящим: hoy, esta semana, alguna vez', 'Hoy he visto a Ana en el gimnasio.', 'Сегодня я видел Ану в спортзале.'],
    ['INDEFINIDO', 'Ayer conoció a Leo', 'Законченное событие: ayer, el lunes, en 2020', 'Ayer conoció a un chico en una boda.', 'Вчера она познакомилась с парнем на свадьбе.'],
    ['IMPERFECTO', 'Llevaba traje', 'Фон и описание: era, había, llevaba', 'El chico era alto y llevaba un traje azul.', 'Парень был высоким и был в синем костюме.']
  ]),
  dialogue: [
    D('Lola', '¿Sabes qué me ha pasado hoy? ¡He visto a Shakira en el aeropuerto!', 'Знаешь, что со мной сегодня случилось? Я видела Шакиру в аэропорту!'),
    D('Tomás', '¡No me digas! ¿En serio? ¿Y qué pasó?', 'Да ты что! Серьёзно? И что было?'),
    D('Lola', 'Yo estaba tomando un café y ella pasaba con sus guardaespaldas. Le pedí una foto y me dijo que sí.', 'Я пила кофе, а она проходила со своими телохранителями. Я попросила фото, и она согласилась.'),
    D('Tomás', '¡Qué fuerte! ¡Qué suerte tienes! Enséñame la foto.', 'Обалдеть! Как тебе везёт! Покажи фото.')
  ],
  mistakes: [
    X('Hoy por la mañana fui al médico. (в Испании, сегодня)', 'Hoy por la mañana he ido al médico.', 'В Испании для «сегодня» обычно используют perfecto. (В Латинской Америке — indefinido.)'),
    X('Ayer hacía la compra y volvía a casa.', 'Ayer hice la compra y volví a casa.', 'Последовательные законченные события — indefinido.'),
    X('¡Qué es fuerte!', '¡Qué fuerte!', 'В восклицаниях «¡Qué + прилагательное!» глагол не нужен.')
  ],
  media: MED('✈️ Встреча со звездой в аэропорту', ['Rubén Blades', 'Pedro Navaja', 'La vida te da sorpresas, sorpresas te da la vida, ¡ay, Dios!', 'Жизнь преподносит тебе сюрпризы, сюрпризы преподносит жизнь, о боже!', 'Главная эмоция урока — удивление: ¡ay, Dios! = ¡Madre mía!', 'Ruben Blades Pedro Navaja'], ['😱☕', 'Подруга: «Ayer conocí a un chico…»', 'Испанские друзья: «¡No me digas! ¿En serio? ¡Qué fuerte! ¿Y qué pasó después? ¡Cuéntalo TODO!»', 'Подруга: «Вчера познакомилась с парнем…» Друзья: «Да ты что! Серьёзно? Обалдеть! И что дальше? Рассказывай ВСЁ!»']),
  summary: 'Ты комбинируешь perfecto, indefinido и imperfecto в одном рассказе, строишь анекдот (¿sabes qué me pasó?… resulta que…) и живо реагируешь: ¡No me digas!, ¡Qué fuerte!, ¡Qué alegría!',
  ex: [
    C('«Сегодня я видел твоего брата» (Испания) —', ['Hoy he visto a tu hermano.', 'Hoy veía a tu hermano.', 'Hoy vi a tu hermano ayer.', 'Hoy he veído a tu hermano.'], 0, 'Hoy → perfecto (в Испании).'),
    C('Выбери: «En 2018 ___ (vivir, yo) en Berlín y ___ (trabajar) en un hotel».', ['viví / trabajaba', 'he vivido / trabajé', 'vivía / he trabajado', 'vivo / trabajé'], 0, 'Законченный год — viví; описание работы в тот период — trabajaba (или trabajé как факт).'),
    C('Друг: «Me caso en junio». Твоя реакция удивления и радости:', ['¡No me digas! ¡Qué alegría!', '¡Qué pena!', '¡Qué rabia!', 'Vale.'], 0, 'Удивление + радость.'),
    L('—Ayer perdí la cartera en el metro. —¡Qué rabia! ¿Y qué hiciste? —Resulta que un señor la encontró y me la devolvió.', 'Прослушай. Чем закончилась история?', ['Кошелёк так и не нашли', 'Мужчина нашёл кошелёк и вернул его', 'Говорящий нашёл чужой кошелёк', 'Полиция нашла кошелёк'], 1, 'Un señor la encontró y me la devolvió — нашёл и вернул.'),
    C('Как попросить продолжить историю?', ['¿Y qué pasó después?', '¿Qué pasa contigo?', '¿Dónde pasó?', '¿Pasaste bien?'], 0, '¿Y qué pasó después? — «а что было дальше?»'),
    C('Какое время для описания человека в прошлом: «Парень был высоким и носил очки»?', ['El chico fue alto y llevó gafas.', 'El chico era alto y llevaba gafas.', 'El chico ha sido alto.', 'El chico es alto y lleva gafas ayer.'], 1, 'Описание — imperfecto.'),
    T('Напиши реакцию удивления: «Да ты что! / Не говори!» (3 слова с ¡!)', '¡No me …!', '¡No me digas!', ['no me digas', 'no me digas!'], '¡No me digas! — классическая реакция удивления.'),
    C('«Ты когда-нибудь терял ключи?» —', ['¿Alguna vez perdías las llaves?', '¿Has perdido alguna vez las llaves?', '¿Perdiste alguna vez ayer las llaves?', '¿Pierdes alguna vez las llaves?'], 1, 'Жизненный опыт → perfecto + alguna vez.'),
    O('Собери: «Оказывается, он был её братом»', 'Resulta que era su hermano', 'Resulta que… — поворот истории; era — описание.'),
    C('«Слава богу, что ты взял зонт!» —', ['¡Menos mal que llevabas paraguas!', '¡Más mal que llevabas paraguas!', '¡Qué mal que paraguas!', '¡Bien mal paraguas!'], 0, '¡Menos mal que…! — облегчение.'),
    M('Соедини реакцию с эмоцией', [['¡No me digas!', 'удивление'], ['¡Qué alegría!', 'радость'], ['¡Qué interesante!', 'интерес'], ['¡Qué rabia!', 'досада'], ['¡Menos mal!', 'облегчение']], 'Эмоциональные реакции делают речь живой.'),
    C('Как начать рассказ о забавном случае?', ['¿Sabes qué me pasó ayer?', '¿Qué sabes ayer?', '¿Pasaste qué ayer?', '¿Ayer sabes qué?'], 0, '¿Sabes qué me pasó…? — типичное начало истории.')
  ]
})
];
