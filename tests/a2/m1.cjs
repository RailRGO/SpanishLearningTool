const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m1l1', type: 'grammar', title: 'Repaso A1: рассказываю о себе подробно', time: '22 мин',
  goal: 'Освежить настоящее время (правильные и неправильные глаголы) и подробно рассказать о себе, работе, учёбе и хобби.',
  intro: 'Добро пожаловать на <b>A2.1</b>! Начинаем с повторения A1, но уже на новом уровне: не просто «Me llamo Ana», а связный рассказ о себе — <b>работа, учёба, хобби, частота действий</b>. Опора — <b>Presente</b>: правильные глаголы (-ar, -er, -ir), глаголы с чередованием (<i>e→ie, o→ue, e→i</i>) и неправильные формы <i>yo</i> (<i>hago, salgo, tengo, conozco</i>).',
  vocab: [
    V('dedicarse a', 'заниматься (профессионально)', 'to do for a living', '¿A qué te dedicas? — Me dedico al diseño.'),
    V('trabajar de / como', 'работать кем-то', 'to work as', 'Trabajo de enfermera en un hospital.'),
    V('el tiempo libre', 'свободное время', 'free time', 'En mi tiempo libre hago yoga.'),
    V('soler + infinitivo', 'обычно делать', 'to usually do', 'Suelo levantarme a las siete.'),
    V('a menudo', 'часто', 'often', 'Voy al cine a menudo.'),
    V('de vez en cuando', 'время от времени', 'from time to time', 'De vez en cuando como fuera.'),
    V('casi nunca', 'почти никогда', 'hardly ever', 'Casi nunca veo la tele.'),
    V('conocer', 'знать (лично), быть знакомым', 'to know (people, places)', 'Conozco muy bien Madrid.'),
    V('saber', 'знать (факт), уметь', 'to know (facts), know how', 'Sé nadar y sé cocinar.'),
    V('el / la compañero/a', 'коллега, однокурсник', 'colleague, classmate', 'Mis compañeros son muy simpáticos.'),
    V('aficionado/a a', 'увлечённый чем-то', 'keen on, fan of', 'Soy muy aficionado al fútbol.'),
    V('llevar + tiempo + gerundio', 'делать что-то уже (какое-то время)', 'to have been doing', 'Llevo dos años estudiando español.'),
    V('desde hace', 'уже (в течение)', 'for (time)', 'Vivo aquí desde hace cinco años.')
  ],
  rules: [
    R('Presente: три спряжения и чередования в корне', 'Правильные глаголы: <b>-ar</b> (hablo, hablas, habla…), <b>-er</b> (como, comes, come…), <b>-ir</b> (vivo, vives, vive…). Глаголы с чередованием меняют корень везде, <b>кроме nosotros и vosotros</b>: <i>e→ie</i> (quiero, empiezas), <i>o→ue</i> (puedo, duermes, vuelve), <i>e→i</i> (pido, repites, sirve). Запомни: <i>jugar</i> — единственный u→ue: <i>juego, juegas</i>.', [
      ['Normalmente vuelvo a casa a las seis.', 'Обычно я возвращаюсь домой в шесть.'],
      ['Nosotros empezamos a trabajar muy temprano.', 'Мы начинаем работать очень рано.']
    ]),
    R('Неправильная форма YO: hago, salgo, conozco', 'Многие частые глаголы неправильны только в форме <b>yo</b>: <i>hacer → hago, salir → salgo, poner → pongo, traer → traigo, conocer → conozco, saber → sé, dar → doy, ver → veo</i>. А <b>tener</b>, <b>venir</b>, <b>decir</b> сочетают и <i>-go</i>, и чередование: <i>tengo, tienes · vengo, vienes · digo, dices</i>.', [
      ['Los sábados salgo con mis amigos y hago deporte.', 'По субботам я гуляю с друзьями и занимаюсь спортом.'],
      ['No conozco a tu hermano, pero sé quién es.', 'Я не знаком с твоим братом, но знаю, кто он.']
    ]),
    R('Как рассказать о себе на A2: частота и длительность', 'Добавь в рассказ <b>частоту</b> (<i>siempre, a menudo, de vez en cuando, casi nunca, nunca</i>), привычку через <b>soler + infinitivo</b> (<i>suelo correr por la mañana</i>) и длительность: <b>Llevo + время + gerundio</b> или <b>desde hace + время</b>: <i>Llevo tres años trabajando aquí = Trabajo aquí desde hace tres años</i>.', [
      ['Llevo seis meses estudiando español.', 'Я учу испанский уже шесть месяцев.'],
      ['Los domingos suelo comer con mi familia.', 'По воскресеньям я обычно обедаю с семьёй.']
    ])
  ],
  visual: SW('Конструктор рассказа о себе', [
    ['💼 Работа', [['кем', 'Trabajo de / como', 'indigo'], ['где', 'en una empresa', 'sky']], 'Trabajo como programador en una empresa alemana.', 'Работаю программистом в немецкой компании.'],
    ['⏳ Длительность', [['уже… (время)', 'Llevo dos años', 'violet'], ['gerundio', 'viviendo aquí', 'emerald']], 'Llevo dos años viviendo en Fráncfort.', 'Я живу во Франкфурте уже два года.'],
    ['🔁 Привычка', [['обычно', 'Suelo', 'amber'], ['инфинитив', 'correr por la mañana', 'emerald']], 'Suelo correr por la mañana antes de trabajar.', 'Обычно я бегаю утром перед работой.'],
    ['🎸 Хобби', [['увлечён', 'Soy aficionado/a', 'rose'], ['a + сущ.', 'a la música', 'sky']], 'Soy aficionada a la música y toco la guitarra.', 'Я увлекаюсь музыкой и играю на гитаре.']
  ]),
  dialogue: [
    D('Lucía', '¡Hola! Soy Lucía, la nueva compañera. ¿Y tú? ¿A qué te dedicas?', 'Привет! Я Лусия, новая коллега. А ты? Чем занимаешься?'),
    D('Marco', 'Encantado. Soy Marco, trabajo de diseñador aquí desde hace tres años.', 'Очень приятно. Я Марко, работаю здесь дизайнером уже три года.'),
    D('Lucía', '¿Y qué sueles hacer en tu tiempo libre?', 'А что ты обычно делаешь в свободное время?'),
    D('Marco', 'Juego al pádel a menudo y de vez en cuando hago fotos de la ciudad.', 'Я часто играю в падел, а время от времени фотографирую город.')
  ],
  mistakes: [
    X('Yo conoco a tu hermana.', 'Yo conozco a tu hermana.', 'Глаголы на -cer/-cir в форме yo получают -zco: conozco, conduzco, traduzco.'),
    X('Sé a Pedro desde niño.', 'Conozco a Pedro desde niño.', 'Людей и места мы «conocemos», а факты и умения «sabemos».'),
    X('Estudio español desde dos años.', 'Estudio español desde hace dos años.', 'С промежутком времени нужно «desde hace»; «desde» без hace — с конкретной даты (desde 2023).')
  ],
  media: MED('👋 Первый день в новом офисе', ['Joseíto Fernández (trad.)', 'Guantanamera', 'Yo soy un hombre sincero de donde crece la palma.', 'Я человек искренний оттуда, где растёт пальма.', '«Yo soy… de donde…» — идеальная модель, чтобы рассказать о себе и о своём происхождении!', 'Guantanamera Celia Cruz'], ['📝😅', 'A1: «Me llamo Ana. Me gusta el café.»', 'A2: «Llevo tres años trabajando de diseñadora y suelo correr antes del café.»', 'A1: «Меня зовут Ана. Я люблю кофе». A2: «Я уже три года работаю дизайнером и обычно бегаю перед кофе»!']),
  summary: 'Ты повторил Presente со всеми типами неправильностей и умеешь подробно рассказывать о себе: работа, хобби, привычки и длительность (llevo… / desde hace…).',
  ex: [
    C('«Чем ты занимаешься?» (о профессии) — это…', ['¿A qué te dedicas?', '¿Qué te dedicas?', '¿A qué dedicas?', '¿Dónde te dedicas?'], 0, 'Глагол dedicarse требует предлога a и местоимения: ¿A qué te dedicas?'),
    C('Выбери форму: «Los fines de semana yo ___ con mis amigos». (salir)', ['salo', 'salgo', 'sale', 'salgo a'], 1, 'Salir в форме yo — salgo (неправильная форма -go).'),
    C('«Мы можем» — это…', ['puedemos', 'podemos', 'pueden', 'podimos'], 1, 'В nosotros чередования o→ue нет: podemos.'),
    L('Llevo cuatro años trabajando como profesora en un colegio.', 'Прослушай. Что мы узнали о говорящей?', ['Она учится в колледже четвёртый год', 'Она уже четыре года работает учительницей', 'Она будет работать в школе через 4 года', 'Она ищет работу учителя'], 1, 'Llevo cuatro años trabajando como profesora — уже четыре года работаю учительницей.'),
    C('Выбери верный глагол: «___ tocar el piano, pero no ___ a ningún pianista famoso».', ['Conozco / sé', 'Sé / conozco', 'Sé / sé', 'Conozco / conozco'], 1, 'Saber + инфинитив = уметь; conocer a + человек = быть знакомым.'),
    C('«Обычно я ужинаю в девять» — это…', ['Suelo cenar a las nueve.', 'Suelo ceno a las nueve.', 'Soy cenar a las nueve.', 'Suelo a cenar a las nueve.'], 0, 'Soler + инфинитив без предлога: suelo cenar.'),
    T('Напиши по-испански: «Я живу здесь уже пять лет» (начни с Vivo aquí…).', 'Vivo aquí desde hace + число', 'Vivo aquí desde hace cinco años', ['vivo aqui desde hace cinco anos', 'vivo aquí desde hace 5 años'], 'Длительность до сих пор: desde hace + промежуток времени.'),
    C('Какая форма jugar верна для «ты»?', ['jugas', 'juegas', 'jueges', 'juegues'], 1, 'Jugar — единственный глагол с u→ue: juego, juegas, juega…'),
    O('Собери: «Я почти никогда не смотрю телевизор»', 'Casi nunca veo la tele', 'Casi nunca стоит перед глаголом, поэтому no не нужно.'),
    C('«Время от времени» по-испански…', ['de vez en cuando', 'a veces de cuando', 'por vez', 'de tiempo a tiempo'], 0, 'De vez en cuando — устойчивое выражение «время от времени».'),
    M('Соедини глагол с его формой YO', [['hacer', 'hago'], ['conocer', 'conozco'], ['decir', 'digo'], ['dar', 'doy'], ['saber', 'sé']], 'Эти формы yo неправильные — их стоит выучить как слова.'),
    C('Ответ на «¿Eres aficionado al deporte?» — выбери естественный:', ['Sí, me encanta el baloncesto y lo veo a menudo.', 'Sí, soy deporte.', 'Sí, estoy aficionado.', 'Sí, tengo deporte mucho.'], 0, 'Естественный ответ с энтузиазмом: me encanta + a menudo.')
  ]
}),
lesson({
  id: 'a2m1l2', type: 'dialog', title: 'Начать и закончить разговор, обратиться, переспросить забытое', time: '20 мин',
  goal: 'Уметь начинать и заканчивать диалог, правильно обращаться к собеседнику (tú / usted) и спрашивать о забытом слове или вопросе.',
  intro: 'Живой разговор — это не только ответы на вопросы. Нужно <b>привлечь внимание</b> (<i>Perdona / Perdone, Oye / Oiga</i>), <b>начать</b> (<i>¿Qué tal todo?</i>), <b>удержать паузу</b> (<i>pues, a ver, bueno</i>), <b>переспросить забытое</b> (<i>¿Cómo se dice…? ¿Cómo era…? Se me ha olvidado…</i>) и <b>красиво закончить</b> (<i>Bueno, te dejo; Me tengo que ir; ¡Que vaya bien!</i>).',
  vocab: [
    V('Perdona / Perdone', 'Извини / Извините (привлечь внимание)', 'Excuse me (tú / usted)', 'Perdone, ¿sabe dónde está la estación?'),
    V('Oye / Oiga', 'Слушай / Послушайте', 'Hey / Excuse me', 'Oye, ¿tienes un momento?'),
    V('¿Qué tal todo?', 'Как всё? Как дела?', 'How is everything?', '¡Hola, Marta! ¿Qué tal todo?'),
    V('¡Cuánto tiempo!', 'Сколько лет, сколько зим!', 'Long time no see!', '¡Pablo! ¡Cuánto tiempo sin verte!'),
    V('se me ha olvidado', 'я забыл (у меня вылетело)', 'I have forgotten', 'Se me ha olvidado tu nombre, perdona.'),
    V('¿Cómo se dice…?', 'Как сказать…?', 'How do you say…?', '¿Cómo se dice «Schlüssel» en español?'),
    V('¿Cómo era…?', 'Как там было…? (вспоминаю)', 'What was it again…?', '¿Cómo era la palabra para «тарелка»?'),
    V('lo tengo en la punta de la lengua', 'вертится на языке', 'it is on the tip of my tongue', 'Espera, lo tengo en la punta de la lengua…'),
    V('¿Qué me decías?', 'Что ты говорил(а)?', 'What were you saying?', 'Perdona, ¿qué me decías?'),
    V('Bueno, te dejo', 'Ну, не буду тебя задерживать', 'Well, I will let you go', 'Bueno, te dejo, que tienes mucho trabajo.'),
    V('Me tengo que ir', 'Мне пора идти', 'I have to go', 'Uy, ¡qué tarde! Me tengo que ir.'),
    V('¡Que vaya bien!', 'Удачи! Пусть всё будет хорошо!', 'Hope it goes well!', '¡Que vaya bien el examen!'),
    V('Dale recuerdos a…', 'Передавай привет…', 'Say hi to…', 'Dale recuerdos a tu madre.')
  ],
  rules: [
    R('Обращение: tú или usted, Oye или Oiga', 'К друзьям, ровесникам и коллегам в Испании — <b>tú</b>: <i>Oye, perdona, ¿tienes hora?</i> К пожилым людям, в официальной обстановке, к незнакомым в Латинской Америке — <b>usted</b> (глагол в 3-м лице): <i>Oiga, perdone, ¿tiene hora?</i> Обращения: <i>señor, señora, joven</i>, а к группе — <i>chicos</i> (неформально) или <i>señores</i>.', [
      ['Oiga, perdone, ¿me puede ayudar?', 'Послушайте, извините, вы можете мне помочь?'],
      ['Oye, perdona, ¿sabes si este autobús va al centro?', 'Слушай, извини, не знаешь, этот автобус едет в центр?']
    ]),
    R('Как спросить о забытом: слово, вопрос, имя', 'Если слово «вылетело»: <b>¿Cómo se dice…?</b>, <b>¿Cómo era…?</b> (imperfecto звучит мягко: «как там было?»), <b>¿Cómo se llama eso que…?</b> Если забыл, о чём спрашивали: <b>Perdona, ¿qué me preguntabas?</b> / <b>¿Qué me decías?</b> Признаться: <b>Se me ha olvidado</b> (буквально «у меня забылось» — вежливее, чем he olvidado).', [
      ['¿Cómo se llama eso que usas para abrir una botella?', 'Как называется та штука, которой открывают бутылку?'],
      ['Perdona, se me ha olvidado tu nombre. ¿Cómo era?', 'Извини, я забыл твоё имя. Как тебя там?']
    ]),
    R('Начать и закончить: формулы-связки', 'Начало: <i>¡Hola! ¿Qué tal todo? · ¡Cuánto tiempo! · ¿Tienes un minuto?</i> Паузы-«мостики»: <i>pues…, a ver…, bueno…, o sea…</i>. Завершение в Испании редко бывает резким: <i>Bueno, te dejo · Me tengo que ir · Ya hablamos · Dale recuerdos a tu familia · ¡Que vaya bien! · ¡Hasta luego!</i>', [
      ['Bueno, me tengo que ir. ¡Ya hablamos!', 'Ну, мне пора. Созвонимся!'],
      ['¡Qué alegría verte! ¿Tienes un minuto para un café?', 'Как я рад тебя видеть! Есть минутка на кофе?']
    ])
  ],
  visual: SW('Карта разговора: от «привет» до «пока»', [
    ['🚪 Начать', [['внимание', 'Oye / Oiga', 'indigo'], ['вопрос', '¿tienes un minuto?', 'sky']], 'Oye, ¿tienes un minuto?', 'Слушай, есть минутка?'],
    ['🤔 Забыл слово', [['как было?', '¿Cómo era', 'violet'], ['слово', 'la palabra…?', 'amber']], '¿Cómo era la palabra? La tengo en la punta de la lengua.', 'Как там было слово? Вертится на языке.'],
    ['🔁 Потерял нить', [['извини', 'Perdona,', 'emerald'], ['imperfecto', '¿qué me decías?', 'sky']], 'Perdona, ¿qué me decías?', 'Извини, что ты говорил?'],
    ['👋 Закончить', [['мягко', 'Bueno, te dejo', 'rose'], ['пожелание', '¡Que vaya bien!', 'emerald']], 'Bueno, te dejo. ¡Que vaya bien la reunión!', 'Ну, не задерживаю. Удачи на встрече!']
  ]),
  dialogue: [
    D('Elena', '¡Javi! ¡Cuánto tiempo! ¿Qué tal todo?', 'Хави! Сколько лет! Как всё?'),
    D('Javi', '¡Elena! Muy bien. Oye, perdona, ¿cómo se llamaba tu perro? Se me ha olvidado.', 'Элена! Отлично. Слушай, извини, как звали твою собаку? Я забыл.'),
    D('Elena', 'Se llama Coco. Bueno, te dejo, que llego tarde a clase.', 'Его зовут Коко. Ну, не задерживаю, а то опаздываю на занятие.'),
    D('Javi', '¡Vale! Dale recuerdos a tu hermana. ¡Hasta luego!', 'Хорошо! Передавай привет сестре. Пока!')
  ],
  mistakes: [
    X('He olvidado la palabra… ¿cómo es?', 'Se me ha olvidado la palabra… ¿cómo era?', 'В живой речи забытое подают мягко: «se me ha olvidado» и «¿cómo era?».'),
    X('Oye, señor, ¿tiene hora?', 'Oiga, señor, ¿tiene hora?', 'Oye — для «ты», Oiga — для «вы» (usted). Форма должна совпадать с глаголом.'),
    X('Adiós. (и сразу уйти посреди разговора)', 'Bueno, me tengo que ir. ¡Hasta luego!', 'Испанцы завершают разговор плавно, с «мостиком» и пожеланием.')
  ],
  media: MED('☕ Случайная встреча на улице', ['Mecano', 'Me cuesta tanto olvidarte', 'Me cuesta tanto olvidarte.', 'Мне так трудно тебя забыть.', 'Олвидар — «забывать». А когда слово вылетело из головы, говорят «se me ha olvidado»!', 'Mecano Me cuesta tanto olvidarte'], ['🧠💨', 'Я: учу слово «sacacorchos» 20 минут.', 'Я в баре через 5 минут: «¿Cómo se llama eso… para abrir el vino?»', 'Учу слово «штопор» 20 минут. Через 5 минут в баре: «Как называется та штука… для вина?»']),
  summary: 'Ты умеешь начинать и заканчивать диалог по-испански, выбирать tú/usted (oye/oiga, perdona/perdone) и спасать разговор, когда забыл слово или вопрос.',
  ex: [
    C('Ты обращаешься к пожилому незнакомцу на улице. Что сказать?', ['Oye, perdona…', 'Oiga, perdone…', 'Eh, tú…', 'Hola, chico…'], 1, 'С usted используем формы 3-го лица: oiga, perdone.'),
    C('Слово вертится на языке. Как это сказать?', ['Lo tengo en la punta de la lengua.', 'Lo tengo en la boca.', 'Tengo la lengua larga.', 'Está en mi cabeza fuera.'], 0, 'Устойчивое выражение: tenerlo en la punta de la lengua.'),
    L('Perdona, ¿qué me decías? Es que me he distraído.', 'Прослушай. Что произошло?', ['Говорящий забыл имя собеседника', 'Говорящий отвлёкся и просит повторить', 'Говорящий прощается', 'Говорящий не знает слово'], 1, '«¿Qué me decías?» — «что ты говорил?»: говорящий отвлёкся (me he distraído).'),
    C('Как вежливо закончить разговор с другом?', ['Bueno, te dejo, que tienes prisa. ¡Hasta luego!', 'Fin.', 'No hablo más.', 'Ya está, adiós tú.'], 0, '«Bueno, te dejo» — мягкая испанская формула завершения разговора.'),
    C('«Я забыл твой номер» (естественно, разговорно) —', ['Se me ha olvidado tu número.', 'Me he olvidado tu número de mí.', 'Olvido tu número ayer.', 'Se olvidé tu número.'], 0, 'Se me ha olvidado — «у меня вылетело из головы».'),
    C('Какая фраза помогает спросить название предмета, если не знаешь слова?', ['¿Cómo se llama eso que sirve para…?', '¿Qué es tu nombre?', '¿Dónde está eso?', '¿Cuándo es eso?'], 0, '¿Cómo se llama eso que sirve para…? — описываешь функцию предмета.'),
    T('Напиши, как спросить: «Как сказать "ключ" по-испански?» (начни с ¿Cómo…)', '¿Cómo se dice…? + слово', '¿Cómo se dice «ключ» en español?', ['como se dice llave en espanol', 'como se dice ключ en espanol', 'como se dice «ключ» en español', 'como se dice ключ en español', 'como se dice ключ'], 'Универсальная формула: ¿Cómo se dice… en español?'),
    C('Друг уходит на экзамен. Что ему пожелать?', ['¡Que vaya bien!', '¡Que te vaya mal!', '¡Buen provecho!', '¡Salud!'], 0, '¡Que vaya bien! / ¡Que te vaya bien! — «удачи, пусть всё пройдёт хорошо».'),
    O('Собери: «Передавай привет своей маме»', 'Dale recuerdos a tu madre', 'Dar recuerdos a alguien — передать привет.'),
    C('Встретил старого друга. Самое естественное начало:', ['¡Cuánto tiempo! ¿Qué tal todo?', '¿Cuál es tu nombre?', 'Encantado de conocerte.', 'Buenas noches, adiós.'], 0, '¡Cuánto tiempo! — «сколько лет, сколько зим».'),
    M('Соедини ситуацию с фразой', [['Начать разговор', '¿Tienes un minuto?'], ['Забыл слово', '¿Cómo era…?'], ['Потерял нить', '¿Qué me decías?'], ['Уйти', 'Me tengo que ir.']], 'Эти четыре формулы покрывают весь цикл разговора.'),
    C('«Oye» и «Oiga» происходят от глагола…', ['oír (слышать)', 'ojo (глаз)', 'hoy (сегодня)', 'olvidar (забывать)'], 0, 'Это повелительное наклонение oír: oye (tú), oiga (usted) — «послушай(те)».')
  ]
})
];
