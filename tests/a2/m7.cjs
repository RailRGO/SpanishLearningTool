const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
{
  upgrade: 'a2u2l1', time: '22 мин',
  vocab: [
    V('tendré (tener)', 'у меня будет', 'I will have', 'El año que viene tendré más tiempo.'),
    V('haré (hacer)', 'я сделаю', 'I will do', 'Mañana haré la compra.'),
    V('podré (poder)', 'я смогу', 'I will be able', 'No sé si podré ir.'),
    V('saldré (salir)', 'я выйду', 'I will go out', 'Saldré de casa a las ocho.'),
    V('diré (decir)', 'я скажу', 'I will say', 'Te diré la verdad.'),
    V('vendré (venir)', 'я приду', 'I will come', 'Vendré a verte en verano.'),
    V('habrá', 'будет (наличие)', 'there will be', 'Habrá mucha gente en el concierto.'),
    V('dentro de + время', 'через (время)', 'in (time)', 'Dentro de dos años hablaré español perfectamente.'),
    V('algún día', 'когда-нибудь', 'someday', 'Algún día viviré junto al mar.')
  ],
  rules: [
    R('12 неправильных основ futuro', 'Окончания у всех одинаковые (<i>-é, -ás, -á, -emos, -éis, -án</i>), меняется только основа. Выпадает гласная: <i>poder → <b>podr-</b>, saber → <b>sabr-</b>, querer → <b>querr-</b>, haber → <b>habr-</b></i>. Появляется <b>d</b>: <i>tener → <b>tendr-</b>, poner → <b>pondr-</b>, salir → <b>saldr-</b>, venir → <b>vendr-</b></i>. Особые: <i>hacer → <b>har-</b>, decir → <b>dir-</b></i>.', [
      ['El año que viene tendré vacaciones en julio y haré un viaje a Perú.', 'В следующем году у меня будет отпуск в июле, и я съезжу в Перу.'],
      ['¿Vendrás a mi fiesta? Habrá música en directo.', 'Придёшь на мою вечеринку? Будет живая музыка.']
    ]),
    R('Futuro vs ir a + infinitivo; futuro предположения', '<b>Ir a + inf.</b> — план, решение, очевидное ближайшее будущее: <i>Voy a cenar con Ana</i>. <b>Futuro</b> — прогнозы, обещания, далёкое или неуверенное будущее: <i>Algún día viviré en España; Te prometo que te llamaré</i>. Бонус: futuro выражает <b>предположение о настоящем</b>: <i>¿Dónde está Juan? — Estará en casa</i> (наверное, он дома).', [
      ['Te prometo que no lo haré más.', 'Обещаю, я больше так не буду.'],
      ['—¿Qué hora es? —No sé, serán las diez.', '—Который час? —Не знаю, наверное, около десяти.']
    ])
  ],
  ex: [
    C('Futuro от TENER, yo —', ['teneré', 'tendré', 'tenré', 'tendría'], 1, 'Tener → tendr- + é.'),
    C('«Я тебе скажу завтра» —', ['Te deciré mañana.', 'Te diré mañana.', 'Te dirá mañana.', 'Te dijo mañana.'], 1, 'Decir → dir- + é.'),
    C('«Будет много людей» —', ['Habrá mucha gente.', 'Haberá mucha gente.', 'Habrán mucha gente.', 'Hay será mucha gente.'], 0, 'Haber → habrá (всегда ед. ч.).'),
    C('«¿Dónde está Ana? — Estará en el trabajo» означает…', ['Она будет на работе завтра', 'Наверное, она на работе', 'Она была на работе', 'Она хочет на работу'], 1, 'Futuro предположения о настоящем.'),
    C('«Через три года я буду говорить по-испански» —', ['Dentro de tres años hablaré español.', 'Hace tres años hablaré español.', 'En tres años hablaba español.', 'Desde tres años hablaré español.'], 0, 'Dentro de + время — «через».'),
    L('El próximo verano saldremos de viaje en coche y haremos el Camino de Santiago.', 'Прослушай. Что запланировано на следующее лето?', ['Полёт в Сантьяго', 'Поездка на машине и Путь Святого Иакова', 'Работа летом', 'Переезд в Сантьяго'], 1, 'Saldremos de viaje en coche y haremos el Camino.'),
    T('Напиши futuro глагола PODER для «nosotros».', 'podr- + emos', 'podremos', ['podremos.'], 'Poder → podremos.'),
    O('Собери: «Обещаю, что позвоню тебе»', 'Te prometo que te llamaré', 'Обещание — futuro simple.'),
    M('Соедини инфинитив и основу futuro', [['poner', 'pondr-'], ['saber', 'sabr-'], ['hacer', 'har-'], ['venir', 'vendr-'], ['querer', 'querr-']], 'Основы futuro = основы condicional!')
  ]
},
lesson({
  id: 'a2m7l2', type: 'grammar', title: 'Si + presente + futuro: условия и последствия', time: '22 мин',
  goal: 'Строить реальные условные предложения (Si llueve, nos quedaremos en casa), говорить о планах с условиями и делать прогнозы.',
  intro: 'Реальное условие: <b>Si + presente, futuro</b> (или presente / imperativo): <i>Si tengo tiempo, te ayudaré</i>. Главное правило: <b>после «si» никогда не ставится futuro</b>! Не «si tendré tiempo», а <b>si tengo tiempo</b>. Части можно менять местами: <i>Te ayudaré si tengo tiempo</i> (без запятой).',
  vocab: [
    V('si', 'если', 'if', 'Si llueve, no saldremos.'),
    V('sí', 'да', 'yes', 'Sí, vendré si puedo.'),
    V('en caso de que…', 'в случае если', 'in case', 'Llámame en caso de problema.'),
    V('aprobar el examen', 'сдать экзамен', 'to pass the exam', 'Si estudias, aprobarás el examen.'),
    V('suspender', 'провалить экзамен', 'to fail', 'Si no estudias, suspenderás.'),
    V('ahorrar', 'копить, экономить', 'to save', 'Si ahorro, me compraré un coche.'),
    V('perder el tren', 'опоздать на поезд', 'to miss the train', 'Si no te das prisa, perderemos el tren.'),
    V('darse prisa', 'торопиться', 'to hurry', '¡Date prisa!'),
    V('hacer buen tiempo', 'быть хорошей погоде', 'to be nice weather', 'Si hace buen tiempo, iremos a la playa.'),
    V('quedarse en casa', 'остаться дома', 'to stay home', 'Si llueve, nos quedaremos en casa.'),
    V('seguramente', 'наверняка', 'most likely', 'Seguramente lloverá mañana.'),
    V('el pronóstico', 'прогноз', 'forecast', 'Según el pronóstico, hará calor.')
  ],
  rules: [
    R('Формула реального условия', '<b>Si + presente</b> → <b>futuro</b> (результат): <i>Si hace sol, iremos a la playa</i>. Также возможно <b>presente</b> (общая истина: <i>Si calientas el agua a 100 grados, hierve</i>) или <b>imperativo</b> (совет: <i>Si tienes frío, ponte el abrigo</i>). Запятая нужна, когда si-часть стоит первой.', [
      ['Si terminamos pronto, iremos al cine.', 'Если закончим рано, пойдём в кино.'],
      ['Si estás cansado, descansa un poco.', 'Если ты устал, отдохни немного.']
    ]),
    R('Запрет: после SI — никакого futuro', 'Самая частая ошибка: <s>si lloverá</s>. После si (в значении «если») — только <b>presente</b>: <i>si llueve</i>. Не путай <b>si</b> (если) и <b>sí</b> (да, с ударением). Futuro может быть после si только в косвенном вопросе со значением «ли»: <i>No sé si vendrá</i> — «не знаю, придёт ли он».', [
      ['Si mañana llueve, cancelaremos la excursión.', 'Если завтра будет дождь, мы отменим экскурсию.'],
      ['No sé si Marta vendrá a la reunión.', 'Не знаю, придёт ли Марта на собрание.']
    ]),
    R('Прогнозы и планы с разной уверенностью', 'Прогноз: <i>Según el pronóstico, mañana lloverá</i>. С уверенностью: <i>Seguro que / Seguramente / Probablemente + futuro</i>; сомнение: <i>No sé si…</i>; цепочка последствий: <i>Si ahorro, compraré un coche; si compro un coche, iré al trabajo en coche…</i>', [
      ['Probablemente lloverá el fin de semana.', 'Вероятно, на выходных будет дождь.'],
      ['Si ahorro este año, viajaré a México en Navidad.', 'Если накоплю в этом году, поеду в Мексику на Рождество.']
    ])
  ],
  visual: SW('Если… → то…', [
    ['☀️ Погода', [['условие', 'Si hace sol,', 'amber'], ['futuro', 'iremos a la playa', 'emerald']], 'Si hace sol, iremos a la playa.', 'Если будет солнце, пойдём на пляж.'],
    ['📚 Учёба', [['условие', 'Si estudias,', 'indigo'], ['futuro', 'aprobarás', 'emerald']], 'Si estudias cada día, aprobarás el examen.', 'Если будешь заниматься каждый день, сдашь экзамен.'],
    ['🧥 Совет', [['условие', 'Si tienes frío,', 'sky'], ['imperativo', 'ponte el abrigo', 'violet']], 'Si tienes frío, ponte el abrigo.', 'Если тебе холодно, надень пальто.'],
    ['🚫 Ловушка', [['никогда', 'si lloverá ✗', 'rose'], ['верно', 'si llueve ✓', 'emerald']], 'Si llueve, nos quedaremos en casa.', 'Если пойдёт дождь, останемся дома.']
  ]),
  dialogue: [
    D('Nuria', '¿Qué hacemos el sábado?', 'Что будем делать в субботу?'),
    D('Óscar', 'Si hace buen tiempo, iremos de excursión a la sierra.', 'Если будет хорошая погода, поедем в горы.'),
    D('Nuria', '¿Y si llueve?', 'А если пойдёт дождь?'),
    D('Óscar', 'Si llueve, nos quedaremos en casa y veremos una peli. ¡Plan perfecto!', 'Если дождь — останемся дома и посмотрим фильм. Идеальный план!')
  ],
  mistakes: [
    X('Si tendré tiempo, te llamaré.', 'Si tengo tiempo, te llamaré.', 'После «si» (если) — только presente.'),
    X('Sí llueve, no salgo.', 'Si llueve, no salgo.', '«Si» без ударения = если; «sí» с ударением = да.'),
    X('Si vas a estudiar, aprobarás.', 'Si estudias, aprobarás.', 'Самая естественная форма условия — простой presente.')
  ],
  media: MED('⛰️ Планы на субботу', ['Los Panchos', 'Si tú me dices ven (Lodo)', 'Si tú me dices ven, lo dejo todo.', 'Если ты скажешь мне «приди», я брошу всё.', 'Si + presente (dices) → presente (dejo): реальное условие во всей красе!', 'Los Panchos Si tu me dices ven'], ['☔🤔', 'Si llueve, nos quedaremos en casa.', 'Si no llueve… también nos quedaremos en casa. Sofá > sierra.', 'Если пойдёт дождь — останемся дома. Если не пойдёт… тоже останемся. Диван > горы.']),
  summary: 'Ты строишь реальные условия Si + presente + futuro / presente / imperativo, никогда не ставишь futuro после si и различаешь si и sí.',
  ex: [
    C('«Если будет дождь, мы останемся дома» —', ['Si lloverá, nos quedamos en casa.', 'Si llueve, nos quedaremos en casa.', 'Si llovía, nos quedaremos en casa.', 'Sí llueve, quedaremos casa.'], 1, 'Si + presente → futuro.'),
    C('Какое предложение содержит ошибку?', ['Si puedo, iré.', 'Si tendré dinero, compraré un coche.', 'Si tienes hambre, come algo.', 'Te llamaré si llego tarde.'], 1, 'После si — не futuro: si tengo dinero.'),
    C('«Если ты устал, отдохни» —', ['Si estás cansado, descansa.', 'Si estarás cansado, descansa.', 'Si estás cansado, descansarás mañana ayer.', 'Sí estás cansado, descansa.'], 0, 'Si + presente → imperativo (совет).'),
    L('Si no te das prisa, perderemos el tren de las nueve y llegaremos tarde a la boda.', 'Прослушай. Что случится, если не поторопиться?', ['Они опоздают на поезд и на свадьбу', 'Они придут слишком рано', 'Свадьбу отменят', 'Поезд задержится'], 0, 'Perderemos el tren… llegaremos tarde a la boda.'),
    C('«Не знаю, придёт ли он» —', ['No sé si viene mañana o vendrá.', 'No sé si vendrá.', 'No sé sí vendrá.', 'No sé si vendría ayer.'], 1, 'В косвенном вопросе (ли) futuro после si возможен.'),
    C('Выбери: «Si ___ (ahorrar, yo), me compraré una moto».', ['ahorraré', 'ahorro', 'ahorraba', 'ahorre'], 1, 'Si + presente: ahorro.'),
    T('Закончи: «Si estudias, ___ el examen» (aprobar, futuro, tú).', 'aprobar → aprobar- + ás', 'aprobarás', ['aprobaras'], 'Futuro: aprobarás.'),
    C('Чем отличаются si и sí?', ['Ничем', 'si — если, sí — да', 'si — да, sí — если', 'sí — только в вопросах'], 1, 'Ударение меняет значение.'),
    O('Собери: «Если будет хорошая погода, мы пойдём на пляж»', 'Si hace buen tiempo, iremos a la playa', 'Si + presente, futuro.'),
    C('Общая истина: «Если смешать синий и жёлтый, получается зелёный» —', ['Si mezclas azul y amarillo, sale verde.', 'Si mezclarás azul y amarillo, saldrá verde.', 'Si mezclabas azul, salía verde.', 'Si mezclas azul y amarillo, saldría verde.'], 0, 'Общая истина: si + presente, presente.'),
    M('Соедини условие и последствие', [['Si tienes sed,', 'bebe agua.'], ['Si llueve,', 'cogeremos el paraguas.'], ['Si no estudias,', 'suspenderás.'], ['Si llego tarde,', 'te llamaré.']], 'Логика условия + правильное время.'),
    C('«Вероятно, завтра будет жарко» —', ['Probablemente mañana hará calor.', 'Probablemente mañana hace calor ayer.', 'Probable mañana hará calor.', 'Probablemente mañana hacerá calor.'], 0, 'Hacer → hará; прогноз — futuro.')
  ]
}),
{
  upgrade: 'a2u2l2', time: '22 мин', title: 'Желания, предпочтения и потребности: me gustaría, prefiero, necesito',
  goal: 'Выражать и спрашивать о желаниях, предпочтениях и нуждах: quiero, me gustaría, preferiría, prefiero, necesito, me hace falta — и вежливо просить через condicional.',
  vocab: [
    V('preferir (ie)', 'предпочитать', 'to prefer', 'Prefiero el té al café.'),
    V('¿Qué prefieres, … o …?', 'Что ты предпочитаешь, … или …?', 'Which do you prefer…?', '¿Qué prefieres, playa o montaña?'),
    V('preferiría', 'я бы предпочёл', 'I would prefer', 'Preferiría quedarme en casa.'),
    V('necesitar', 'нуждаться, нужно', 'to need', 'Necesito unas vacaciones.'),
    V('me hace falta', 'мне нужно (не хватает)', 'I need', 'Me hace falta un abrigo nuevo.'),
    V('tener ganas de', 'хотеть, иметь желание', 'to feel like', 'Tengo ganas de verte.'),
    V('soñar con', 'мечтать о', 'to dream of', 'Sueño con vivir en Barcelona.'),
    V('lo que más me gusta', 'что мне нравится больше всего', 'what I like the most', 'Lo que más me gusta es viajar.'),
    V('me da igual', 'мне всё равно', 'I don\'t mind', '—¿Pizza o pasta? —Me da igual.')
  ],
  rules: [
    R('Желания и предпочтения: от прямого к вежливому', 'Желание: <i>Quiero…</i> (прямо) → <b>Me gustaría / Quisiera…</b> (вежливо) → <b>Tengo ganas de…</b> (эмоционально, «так хочется») → <b>Sueño con…</b> (мечта). Предпочтение: <b>Prefiero A (a B)</b>, <b>Preferiría…</b> (мягче), спросить: <b>¿Qué prefieres, A o B?</b> Безразличие: <i>Me da igual · Como quieras</i>.', [
      ['—¿Qué prefieres, playa o montaña? —Prefiero la montaña, me agobia el calor.', '—Что ты предпочитаешь, пляж или горы? —Горы, меня угнетает жара.'],
      ['Tengo muchas ganas de ver a mis padres.', 'Мне очень хочется увидеть родителей.']
    ]),
    R('Потребности: necesito / me hace falta / hace falta', '<b>Necesitar + сущ./инф.</b>: <i>Necesito ayuda, necesito dormir</i>. <b>Hacer falta</b> строится как gustar: <i>Me hace falta un ordenador nuevo</i>, <i>Me hacen falta dos sillas</i> (мн. ч.!). Безлично: <i>No hace falta reservar</i> — не нужно бронировать. Спросить: <i>¿Necesitas algo? ¿Te hace falta algo?</i>', [
      ['¿Te hace falta algo para la fiesta? Puedo llevar hielo.', 'Тебе что-нибудь нужно для вечеринки? Могу принести лёд.'],
      ['Me hacen falta unas gafas nuevas.', 'Мне нужны новые очки.']
    ])
  ],
  media: MED('💭 Мечты о будущем и вежливые просьбы', ['Jarabe de Palo', 'La flaca', 'Por un beso de la flaca yo daría lo que fuera.', 'За поцелуй худышки я бы отдал что угодно.', '«Daría» — condicional от dar: «я бы отдал». Мечта и желание в одном слове!', 'Jarabe de Palo La flaca'], ['☕🙏', 'В кафе A1: «Quiero un café».', 'В кафе A2: «Hola, ¿me pondrías un café, por favor? Si no es molestia… me encantaría».', 'В кафе A1: «Хочу кофе». A2: «Здравствуйте, не могли бы вы сделать мне кофе? Если не трудно… было бы чудесно».']),
  ex: [
    C('«Я бы предпочёл остаться дома» —', ['Preferiría quedarme en casa.', 'Prefería quedarme en casa.', 'Preferiré quedar en casa.', 'Prefiero quedarme casa ayer.'], 0, 'Condicional от preferir: preferiría.'),
    C('«Мне нужны новые ботинки» (hacer falta) —', ['Me hace falta unas botas nuevas.', 'Me hacen falta unas botas nuevas.', 'Yo hago falta botas.', 'Me falta hacen botas.'], 1, 'Botas — мн. ч. → hacen falta.'),
    C('—¿Pizza o sushi? —___ (тебе всё равно)', ['Me da igual.', 'Me da lo mismo igual.', 'Soy igual.', 'Me igualo.'], 0, 'Me da igual — мне всё равно.'),
    C('«Мне так хочется тебя увидеть» —', ['Tengo muchas ganas de verte.', 'Tengo mucho ganas verte.', 'Estoy ganas de verte.', 'Tengo ganas a verte.'], 0, 'Tener ganas de + инфинитив.'),
    C('Как спросить о предпочтении?', ['¿Qué prefieres, té o café?', '¿Cuál prefieres té o café de?', '¿Qué preferir, té o café?', '¿Qué prefieres té y café?'], 0, '¿Qué prefieres, A o B?'),
    L('Me encantaría viajar por Sudamérica, pero ahora mismo necesito ahorrar porque me hace falta un coche.', 'Прослушай. Почему говорящий не едет в путешествие?', ['Не любит путешествовать', 'Ему нужно копить на машину', 'У него нет отпуска', 'Он боится летать'], 1, 'Necesito ahorrar porque me hace falta un coche.'),
    T('Напиши вежливо: «Мне бы хотелось столик на двоих» (Me gustaría…).', 'Me gustaría + una mesa para dos', 'Me gustaría una mesa para dos', ['me gustaria una mesa para dos', 'quisiera una mesa para dos', 'me gustaría una mesa para dos personas'], 'Me gustaría / Quisiera — вежливое желание.'),
    O('Собери: «Я мечтаю жить у моря»', 'Sueño con vivir junto al mar', 'Soñar con + инфинитив.'),
    M('Соедини фразу и функцию', [['Me gustaría…', 'вежливое желание'], ['Prefiero…', 'предпочтение'], ['Me hace falta…', 'потребность'], ['Me da igual', 'безразличие'], ['Sueño con…', 'мечта']], 'Полная палитра желаний A2.')
  ]
}
];
