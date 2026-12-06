const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
{
  upgrade: 'a2u3l2', time: '22 мин',
  media: MED('🛍️ Шопинг с подругой', ['Enrique Iglesias', 'Bailando', 'Yo te miro y se me corta la respiración.', 'Я смотрю на тебя, и у меня перехватывает дыхание.', '«Te miro» — te = прямое дополнение: «смотрю (кого?) тебя»!', 'Enrique Iglesias Bailando'], ['🛒🔄', 'A1: «Compro el pan. Llevo el pan. Como el pan».', 'A2: «Lo compro, lo llevo y me lo como». Экономия слов: 100%.', 'A1: «Покупаю хлеб. Несу хлеб. Ем хлеб». A2: «Покупаю его, несу и съедаю». Экономия слов — 100%.']),
  vocab: [
    V('lo / la', 'его / её (предмет или человек)', 'him, it / her, it', '—¿Tienes el libro? —Sí, lo tengo.'),
    V('los / las', 'их', 'them', '—¿Y las llaves? —Las he perdido.'),
    V('buscar', 'искать', 'to look for', 'Busco mis gafas, ¿las has visto?'),
    V('probarse', 'примерять', 'to try on', '¿Puedo probármelo?'),
    V('llevarse', 'брать с собой, покупать', 'to take (buy)', 'Me lo llevo.'),
    V('invitar', 'приглашать', 'to invite', 'Nos invitan a cenar.'),
    V('esperar', 'ждать', 'to wait', 'Te espero en la puerta.'),
    V('lo sé / no lo sé', 'я знаю это / не знаю', 'I know (it) / I don\'t know', 'No lo sé, pregúntale a Ana.'),
    V('ayudar', 'помогать', 'to help', '¿Te ayudo? —Sí, gracias.')
  ],
  rules: [
    R('Lo, la, los, las — согласуем с заменяемым словом', 'Местоимение прямого дополнения отвечает на вопрос «кого? что?» и согласуется в роде и числе: <i>el vestido → <b>lo</b>, la camisa → <b>la</b>, los zapatos → <b>los</b>, las gafas → <b>las</b></i>. Для людей так же: <i>¿Conoces a Pedro? — Sí, <b>lo</b> conozco</i>. «Это» (вся ситуация) = <b>lo</b>: <i>No lo sé, Lo entiendo</i>.', [
      ['—¿Dónde están mis gafas? —Las tienes en la cabeza.', '—Где мои очки? —Они у тебя на голове.'],
      ['—¿Has visto a María? —Sí, la he visto esta mañana.', '—Ты видел Марию? —Да, видел её сегодня утром.']
    ]),
    R('Позиция: перед глаголом или в конце инфинитива/герундия', 'Перед спрягаемым глаголом: <i><b>Lo</b> compro</i>, <i><b>La</b> he visto</i>. С инфинитивом и герундием — два варианта: <i><b>Lo</b> voy a comprar = Voy a comprar<b>lo</b></i>; <i><b>La</b> estoy leyendo = Estoy leyéndo<b>la</b></i>. В утвердительном императиве — только в конце: <i>¡Cómpra<b>lo</b>!</i>', [
      ['Esta camisa me encanta. ¿Puedo probármela?', 'Эта рубашка мне очень нравится. Можно её примерить?'],
      ['—¿El pastel? —Lo estoy haciendo ahora.', '—Торт? —Я как раз его делаю.']
    ])
  ],
  ex: [
    C('—¿Compras las flores? —Sí, ___ compro.', ['lo', 'la', 'los', 'las'], 3, 'Las flores — ж. р. мн. ч. → las.'),
    C('—¿Conoces a Luis? —Sí, ___ conozco.', ['le lo', 'lo', 'la', 'se'], 1, 'Luis — м. р. ед. ч. → lo.'),
    C('Где местоимение стоит правильно?', ['Voy a lo comprar.', 'Voy a comprarlo.', 'Voy lo a comprar.', 'Comprarlo voy a.'], 1, 'К инфинитиву присоединяется в конце (или ставится перед voy).'),
    C('«Я не знаю» (это) —', ['No sé lo.', 'No lo sé.', 'Lo no sé.', 'No la sé.'], 1, 'Lo — «это», ставится перед глаголом.'),
    L('—¿Te gusta esta chaqueta? —Sí, me encanta. ¿Me la puedo probar? —Claro, el probador está allí.', 'Прослушай. Что хочет сделать покупатель?', ['Вернуть куртку', 'Примерить куртку', 'Купить две куртки', 'Найти кассу'], 1, '¿Me la puedo probar? — можно её примерить?'),
    T('Ответь, заменяя существительное: «¿Tienes el pasaporte?» — «Sí, ___ tengo».', 'el pasaporte → м. р. ед. ч.', 'lo', ['lo.'], 'El pasaporte → lo.'),
    O('Собери: «Я жду тебя у двери»', 'Te espero en la puerta', 'Te — прямое дополнение (кого? тебя).'),
    M('Соедини существительное и местоимение', [['el coche', 'lo'], ['la llave', 'la'], ['los billetes', 'los'], ['las maletas', 'las']], 'Род и число должны совпадать.'),
    C('«Посмотри это!» (императив) —', ['¡Lo mira!', '¡Míralo!', '¡Mira lo!', '¡Lo míralo!'], 1, 'Утвердительный императив: местоимение в конце + ударение.')
  ]
},
lesson({
  id: 'a2m9l2', type: 'grammar', title: 'Два местоимения: me lo, te la, se lo', time: '24 мин',
  goal: 'Использовать косвенные (me, te, le, nos, os, les) и прямые (lo, la, los, las) местоимения вместе, превращать le/les в se и правильно ставить их.',
  intro: 'Косвенное дополнение — <b>кому?</b> (me, te, <b>le</b>, nos, os, <b>les</b>), прямое — <b>что?</b> (lo, la, los, las). Вместе порядок всегда: <b>КОМУ + ЧТО</b>: <i>Me lo das</i> — ты мне это даёшь. Золотое правило: <b>le / les + lo / la / los / las → se</b>: <i>Le doy el libro → <b>Se lo</b> doy</i> (никогда «le lo»!).',
  vocab: [
    V('me lo / me la', 'мне его / мне её', 'it to me', 'Me lo ha regalado mi novio.'),
    V('te lo / te la', 'тебе его / тебе её', 'it to you', 'Te lo prometo.'),
    V('se lo', 'ему / ей / им / вам — его', 'it to him/her/them', 'Se lo he dicho a Ana.'),
    V('dar', 'давать', 'to give', '¿Me das la sal? —Sí, te la doy.'),
    V('regalar', 'дарить', 'to give as a present', 'Se lo regalé por su cumpleaños.'),
    V('prestar', 'одалживать', 'to lend', '¿Me prestas tu bici? —Sí, te la presto.'),
    V('devolver', 'возвращать', 'to give back', 'Te lo devuelvo mañana.'),
    V('enseñar', 'показывать; учить', 'to show; to teach', '¿Me enseñas las fotos?'),
    V('contar', 'рассказывать', 'to tell', 'Te lo cuento luego.'),
    V('mandar / enviar', 'отправлять', 'to send', 'Se lo mando por WhatsApp.'),
    V('pedir', 'просить', 'to ask for', 'Se lo pedí a mi jefe.'),
    V('explicar', 'объяснять', 'to explain', '¿Me lo explicas otra vez?')
  ],
  rules: [
    R('Порядок: КОМУ + ЧТО, и le → se', 'Два местоимения стоят вместе, сначала косвенное, потом прямое: <i><b>Me lo</b> dijo, <b>Te la</b> presto, <b>Nos los</b> enseñó</i>. Если косвенное — <b>le</b> или <b>les</b>, а за ним lo/la/los/las, то le/les превращается в <b>se</b>: <i>Le doy la carta → <b>Se la</b> doy; Les mando las fotos → <b>Se las</b> mando</i>. Чтобы уточнить, кому: <i>Se lo di <b>a Marta</b></i>.', [
      ['—¿Le has dado el regalo a tu madre? —Sí, se lo di ayer.', '—Ты отдал подарок маме? —Да, отдал ей вчера.'],
      ['—¿Me prestas tu coche? —Vale, te lo presto, pero devuélvemelo el lunes.', '—Одолжишь мне машину? —Ладно, одолжу, но верни её в понедельник.']
    ]),
    R('Позиция двух местоимений', 'Блок «кому+что» не разделяется. <b>Перед спрягаемым глаголом</b>: <i>Te lo voy a contar</i>, <i>Se lo he dicho</i>. <b>В конце инфинитива / герундия</b> (с ударением!): <i>Voy a contár<b>telo</b></i>, <i>Estoy explicándo<b>selo</b></i>. <b>В конце утвердительного императива</b>: <i>¡Dá<b>melo</b>! ¡Dí<b>selo</b>!</i>', [
      ['Es un secreto, pero voy a contártelo.', 'Это секрет, но я тебе его расскажу.'],
      ['¿Las llaves? Dáselas a Juan, por favor.', 'Ключи? Отдай их Хуану, пожалуйста.']
    ]),
    R('Дублирование и логика «кому»', 'В испанском косвенное местоимение часто дублирует существительное: <i><b>Le</b> di el libro <b>a Pedro</b></i> — это норма, не ошибка. Многие глаголы передачи работают с двумя дополнениями: <i>dar, regalar, prestar, devolver, enseñar, contar, decir, pedir, mandar, explicar</i>. Тренируй цепочку: <i>Le compro flores a mi madre → Se las compro.</i>', [
      ['Le compré unas flores a mi abuela y se las llevé al hospital.', 'Я купил бабушке цветы и отнёс их ей в больницу.'],
      ['¿Me lo explicas otra vez, por favor? No lo he entendido.', 'Объяснишь мне это ещё раз, пожалуйста? Я не понял.']
    ])
  ],
  visual: SW('Конструктор КОМУ + ЧТО', [
    ['🎁 me lo', [['кому', 'Me', 'indigo'], ['что', 'lo', 'emerald'], ['глагол', 'regaló', 'sky']], 'Me lo regaló mi hermana.', 'Мне его подарила сестра.'],
    ['🔁 le → se', [['le ✗ → se', 'Se', 'rose'], ['что', 'la', 'emerald'], ['глагол', 'di a Ana', 'sky']], 'Se la di a Ana ayer.', 'Я отдал её Ане вчера.'],
    ['➡️ инфинитив', [['глагол', 'Voy a contár-', 'sky'], ['кому+что', '-telo', 'violet']], 'Es largo, pero voy a contártelo.', 'Это долго, но я тебе расскажу.'],
    ['❗ императив', [['глагол', '¡Dá-', 'amber'], ['кому+что', '-melo!', 'violet']], '¡Dámelo, por favor!', 'Дай мне это, пожалуйста!']
  ]),
  dialogue: [
    D('Hija', 'Mamá, ¿me prestas tu vestido rojo para la boda?', 'Мам, одолжишь мне своё красное платье на свадьбу?'),
    D('Madre', 'Vale, te lo presto. Pero ¿le has devuelto los libros a tu prima?', 'Ладно, одолжу. А ты вернула книги кузине?'),
    D('Hija', 'Sí, se los devolví la semana pasada.', 'Да, вернула ей на прошлой неделе.'),
    D('Madre', 'Muy bien. Toma el vestido, y cuídamelo, ¿eh?', 'Молодец. Держи платье и береги его, ладно?')
  ],
  mistakes: [
    X('Le lo doy.', 'Se lo doy.', 'Le/les перед lo/la/los/las всегда превращается в se.'),
    X('Lo te doy.', 'Te lo doy.', 'Порядок неизменный: сначала «кому», потом «что».'),
    X('Voy a contartelo.', 'Voy a contártelo.', 'Когда к инфинитиву присоединяются два местоимения, ставится письменное ударение.')
  ],
  media: MED('👗 Платье на свадьбу', ['Luis Fonsi & Demi Lovato', 'Échame la culpa', 'Échame la culpa.', 'Вали всё на меня (свали на меня вину).', '«Échame» = echa + me: императив + косвенное местоимение «мне» — и ударение на É!', 'Luis Fonsi Demi Lovato Echame la culpa'], ['📚🔁', 'Учебник: «Le doy el libro a Juan → ???»', 'Испанский: «Se lo doy. Почему se? Потому что le lo звучит как песня Ла-ла-ленд».', 'Учебник: «Le doy el libro → ?» Испанский: «Se lo doy. Почему se? Потому что le lo звучит как ла-ла-ленд».']),
  summary: 'Ты соединяешь два местоимения в правильном порядке (кому + что), заменяешь le/les на se и ставишь блок перед глаголом или в конце инфинитива, герундия и императива.',
  ex: [
    C('«Я даю ему книгу» → заменяем: «___ doy».', ['Le lo', 'Se lo', 'Lo le', 'Se le'], 1, 'Le + lo → se lo.'),
    C('—¿Me prestas tu boli? —Sí, ___ presto.', ['te lo', 'lo te', 'se lo', 'me lo'], 0, 'Тебе (te) + его (lo).'),
    C('«Я расскажу тебе это завтра» —', ['Te lo voy a contar mañana.', 'Lo te voy a contar mañana.', 'Voy a te lo contar mañana.', 'Te voy lo a contar mañana.'], 0, 'Блок te lo перед voy (или contártelo).'),
    C('—¿Les has mandado las fotos a tus padres? —Sí, ___ he mandado.', ['les las', 'se las', 'se los', 'las les'], 1, 'Les + las → se las.'),
    C('«Дай мне это!» —', ['¡Me lo da!', '¡Dámelo!', '¡Damelo!', '¡Lo dame!'], 1, 'Утвердительный императив: dá + me + lo с ударением.'),
    L('—¿Y el regalo de Laura? —Se lo di ayer en su fiesta. Le encantó.', 'Прослушай. Что случилось с подарком?', ['Его ещё не купили', 'Его отдали Лауре вчера на вечеринке', 'Лаура его вернула', 'Его потеряли'], 1, 'Se lo di ayer — отдал ей вчера.'),
    T('Замени: «Le regalo flores» → «Se ___ regalo».', 'flores — ж. р. мн. ч.', 'las', ['las.'], 'Flores → las: se las regalo.'),
    C('Где правильное ударение?', ['Estoy explicandoselo.', 'Estoy explicándoselo.', 'Estoy explicandóselo.', 'Estoy éxplicandoselo.'], 1, 'Герундий + два местоимения → explicándoselo.'),
    O('Собери: «Я верну тебе это завтра»', 'Te lo devuelvo mañana', 'Te (кому) + lo (что) + глагол.'),
    C('«Объяснишь мне это ещё раз?» —', ['¿Me lo explicas otra vez?', '¿Lo me explicas otra vez?', '¿Me explicas lo otra vez?', '¿Se lo explicas otra vez a mí?'], 0, 'Me lo + глагол.'),
    M('Соедини фразу и её «сжатую» версию', [['Le doy el libro', 'Se lo doy'], ['Te presto la bici', 'Te la presto'], ['Nos enseña las fotos', 'Nos las enseña'], ['Les mando los billetes', 'Se los mando']], 'Кому + что, le/les → se.'),
    C('Почему «se» в «Se lo dije a mi jefe»?', ['Это возвратный глагол', 'Это le, превратившееся в se перед lo', 'Это безличная форма', 'Это ошибка'], 1, 'Le + lo → se lo.')
  ]
}),
lesson({
  id: 'a2m9l3', type: 'grammar', title: 'Прямая и косвенная речь: dice que…, me preguntó si…', time: '24 мин',
  goal: 'Передавать чужие слова: dice que…, me ha dicho que…, pregunta si…, quiere saber dónde…, и сдвигать время при dijo que….',
  intro: 'Прямая речь: <i>Ana dice: «Estoy cansada»</i>. Косвенная: <i>Ana dice <b>que</b> está cansada</i>. Меняются <b>лицо</b> (yo → ella), <b>местоимения</b> (mi → su) и иногда <b>время</b>. Вопросы: да/нет → <b>si</b> (ли): <i>Me pregunta <b>si</b> quiero café</i>; со словом-вопросом — оно сохраняется: <i>Me pregunta <b>dónde</b> vivo</i>.',
  vocab: [
    V('decir que', 'сказать, что', 'to say that', 'Dice que viene a las ocho.'),
    V('preguntar si', 'спросить, ли', 'to ask whether', 'Me pregunta si tengo hambre.'),
    V('contestar / responder', 'отвечать', 'to answer', 'Le contesté que no podía.'),
    V('comentar', 'упомянуть, сказать (между делом)', 'to mention', 'Me comentó que se cambia de piso.'),
    V('contar que', 'рассказать, что', 'to tell that', 'Me contó que se había casado.'),
    V('querer saber', 'хотеть знать', 'to want to know', 'Quiere saber cuándo llegas.'),
    V('explicar que', 'объяснить, что', 'to explain that', 'Explicó que estaba enfermo.'),
    V('el mensaje', 'сообщение', 'message', 'Te dejo un mensaje de Pedro.'),
    V('el recado', 'передать на словах (поручение)', 'message, errand', '¿Quieres dejarle un recado?'),
    V('según', 'по словам; согласно', 'according to', 'Según Marta, el examen es fácil.'),
    V('aquí → allí', 'здесь → там', 'here → there', 'Dijo que estaría allí.'),
    V('hoy → ese día', 'сегодня → в тот день', 'today → that day', 'Dijo que ese día no podía.')
  ],
  rules: [
    R('Передать утверждение: dice que + presente', 'Если вводный глагол в <b>presente</b> или <b>perfecto</b> (<i>dice, ha dicho, comenta</i>), время <b>не меняется</b>, меняются только лицо и местоимения: <i>«Tengo frío» → Dice que <b>tiene</b> frío</i>; <i>«Mi coche está roto» → Ha dicho que <b>su</b> coche está roto</i>. Это самый частый случай: передать сообщение, автоответчик, WhatsApp.', [
      ['Lucía dice que llega tarde porque hay mucho tráfico.', 'Лусия говорит, что опаздывает, потому что большие пробки.'],
      ['Mi jefe me ha dicho que mañana no tengo que venir.', 'Начальник сказал мне, что завтра мне не нужно приходить.']
    ]),
    R('Передать вопрос: si / qué / dónde / cuándo', 'Вопрос «да/нет» → <b>preguntar si</b>: <i>«¿Vienes?» → Me pregunta si voy</i>. Вопрос со словом → сохраняем его с ударением: <i>«¿Dónde vives?» → Quiere saber dónde vivo; «¿Qué hora es?» → Pregunta qué hora es</i>. Обрати внимание: <i>venir ↔ ir, traer ↔ llevar</i> меняются по смыслу!', [
      ['Mi madre me pregunta si voy a cenar a casa.', 'Мама спрашивает, приду ли я ужинать домой.'],
      ['El recepcionista quiere saber a qué hora salimos mañana.', 'Администратор хочет знать, во сколько мы выезжаем завтра.']
    ]),
    R('Прошлое: dijo que + imperfecto (сдвиг времени)', 'Если вводный глагол в <b>indefinido</b> (<i>dijo, preguntó, contestó</i>), то presente сдвигается в <b>imperfecto</b>, а futuro — в <b>condicional</b>: <i>«Estoy cansada» → Dijo que <b>estaba</b> cansada; «Iré mañana» → Dijo que <b>iría</b> al día siguiente</i>. Маркеры тоже меняются: <i>hoy → ese día, mañana → al día siguiente, aquí → allí</i>.', [
      ['Pablo me dijo que estaba enfermo y que no podía venir.', 'Пабло сказал мне, что болеет и не может прийти.'],
      ['Le pregunté si quería venir y me contestó que sí.', 'Я спросил её, хочет ли она пойти, и она ответила, что да.']
    ])
  ],
  visual: CT('Как «переезжают» чужие слова', [
    ['dice que', 'Dice que está cansada', 'Presente → время не меняется, только лицо', '«Estoy cansada» → Dice que está cansada.', '«Я устала» → Говорит, что устала.'],
    ['pregunta si', 'Pregunta si vienes', 'Вопрос да/нет → si («ли»)', '«¿Vienes?» → Pregunta si vienes.', '«Придёшь?» → Спрашивает, придёшь ли ты.'],
    ['dijo que', 'Dijo que estaba cansada', 'Indefinido → presente сдвигается в imperfecto', '«Estoy cansada» → Dijo que estaba cansada.', '«Я устала» → Сказала, что устала (тогда).']
  ]),
  dialogue: [
    D('Compañera', 'Oye, ha llamado tu hermano. Dice que hoy no puede recogerte.', 'Слушай, звонил твой брат. Говорит, что сегодня не может тебя забрать.'),
    D('Álex', '¿Y te ha dicho por qué?', 'А он сказал почему?'),
    D('Compañera', 'Me ha dicho que tiene una reunión hasta las ocho. Y pregunta si puedes llamarlo luego.', 'Сказал, что у него совещание до восьми. И спрашивает, можешь ли ты ему потом позвонить.'),
    D('Álex', 'Vale, gracias por el recado.', 'Хорошо, спасибо, что передала.')
  ],
  mistakes: [
    X('Me pregunta que si quiero café.', 'Me pregunta si quiero café.', 'В нейтральной речи достаточно «si»; «que si» — разговорное, на A2 лучше без него.'),
    X('Ana dijo que está enferma ayer.', 'Ana dijo que estaba enferma.', 'После «dijo» presente обычно сдвигается в imperfecto.'),
    X('Pregunta dónde vives tú? (с вопросительным порядком)', 'Pregunta dónde vives.', 'Косвенный вопрос — не вопрос: без знаков ¿? и с обычным порядком слов.')
  ],
  media: MED('📞 Передать сообщение коллеге', ['Bad Bunny', 'Tití me preguntó', 'Tití me preguntó si tengo muchas novias.', 'Тётя спросила меня, много ли у меня девушек.', '«Me preguntó si tengo…» — косвенный вопрос через si: «спросила, ЕСТЬ ЛИ у меня»!', 'Bad Bunny Titi me pregunto'], ['📱👵', 'Бабушка в WhatsApp: «¿Has comido?»', 'Я маме: «La abuela pregunta si he comido. Y dice que estoy muy delgado. Otra vez».', 'Бабушка: «Ты поел?» Я маме: «Бабушка спрашивает, поел ли я. И говорит, что я очень худой. Опять».']),
  summary: 'Ты передаёшь чужие слова и вопросы: dice que…, me ha dicho que…, pregunta si…, quiere saber dónde…, и сдвигаешь время после dijo que… (presente → imperfecto, futuro → condicional).',
  ex: [
    C('Ana: «Estoy cansada». → Ana dice que…', ['estoy cansada', 'está cansada', 'estaba cansado', 'esté cansada'], 1, 'Dice que + presente; лицо меняется: está.'),
    C('Pedro: «¿Vienes al cine?» → Pedro me pregunta…', ['que vienes al cine', 'si voy al cine', 'si vienes al cine?', 'dónde voy al cine'], 1, 'Вопрос да/нет → si; venir ↔ ir по смыслу.'),
    C('«¿Dónde vives?» → Quiere saber…', ['si vivo', 'dónde vivo', 'que dónde vives', 'donde vivía yo?'], 1, 'Вопросительное слово сохраняется: dónde vivo.'),
    C('Luis (вчера): «Tengo frío». → Luis dijo que…', ['tiene frío', 'tenía frío', 'tendrá frío', 'tuvo frío mañana'], 1, 'После dijo: presente → imperfecto.'),
    C('María: «Mi coche está roto». → María dice que…', ['mi coche está roto', 'su coche está roto', 'tu coche está roto', 'su coche estuvo roto'], 1, 'Mi → su при смене лица.'),
    L('Hola, soy Raquel. Dile a Carlos que mañana no puedo ir a clase porque tengo médico y que me mande los apuntes, por favor.', 'Прослушай сообщение. Что просит Ракель?', ['Перенести урок на послезавтра', 'Передать Карлосу, что она не придёт, и попросить конспекты', 'Записать её к врачу', 'Позвонить ей завтра'], 1, 'No puedo ir… que me mande los apuntes.'),
    T('Передай: «¿Tienes hambre?» → «Mi madre me pregunta ___ tengo hambre».', 'вопрос да/нет', 'si', ['si.'], 'Вопрос да/нет → si.'),
    C('Juan: «Iré mañana». → Juan dijo que…', ['irá mañana', 'iría al día siguiente', 'fue al día siguiente', 'va mañana'], 1, 'Futuro → condicional, mañana → al día siguiente.'),
    O('Собери: «Мой начальник говорит, что завтра совещание»', 'Mi jefe dice que mañana hay reunión', 'Dice que + presente.'),
    C('«Спроси его, во сколько он приходит» —', ['Pregúntale a qué hora viene.', 'Pregúntale si a qué hora viene.', 'Pregúntale que viene a qué hora?', 'Pregúntale cuándo si viene.'], 0, 'Вопросительное слово без si: a qué hora viene.'),
    M('Соедини прямую речь и косвенную (presente)', [['«Estoy bien»', 'Dice que está bien'], ['«¿Vienes?»', 'Pregunta si vienes'], ['«¿Qué hora es?»', 'Pregunta qué hora es'], ['«Me llamo Ana»', 'Dice que se llama Ana']], 'Лицо меняется, время при dice — нет.'),
    C('«Según Marta…» означает…', ['По словам Марты…', 'После Марты…', 'Вместо Марты…', 'Как Марта…'], 0, 'Según — по словам, согласно.')
  ]
})
];
