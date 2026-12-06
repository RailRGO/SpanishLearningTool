const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m3l1', type: 'vocab', title: 'Здоровье и симптомы: у врача и в аптеке', time: '22 мин',
  goal: 'Рассказать о самочувствии и симптомах, спросить собеседника о здоровье, понять советы врача и купить лекарство в аптеке.',
  intro: 'На A1 ты выучил части тела и «estoy cansado». Теперь — полноценный разговор о здоровье: <b>¿Qué te pasa? ¿Cómo te encuentras?</b> Симптомы тремя способами: <b>me duele…</b> (боль), <b>tengo…</b> (fiebre, tos, gripe, dolor de…), <b>estoy…</b> (resfriado, mareado, enfermo). И советы: <b>tienes que / debes / es mejor + инфинитив</b>.',
  vocab: [
    V('¿Qué te pasa?', 'Что с тобой?', 'What is wrong?', '¿Qué te pasa? Estás pálido.'),
    V('¿Cómo te encuentras?', 'Как ты себя чувствуешь?', 'How are you feeling?', '¿Cómo te encuentras hoy? ¿Mejor?'),
    V('tener fiebre', 'иметь температуру', 'to have a fever', 'Tengo fiebre desde ayer.'),
    V('tener tos', 'кашлять', 'to have a cough', 'Tengo mucha tos por las noches.'),
    V('tener gripe', 'болеть гриппом', 'to have the flu', 'Mi hijo tiene gripe.'),
    V('estar resfriado/a', 'быть простуженным', 'to have a cold', 'Estoy resfriada, no puedo respirar bien.'),
    V('estar mareado/a', 'испытывать головокружение / тошноту', 'to feel dizzy', 'En el barco siempre estoy mareado.'),
    V('el dolor de garganta', 'боль в горле', 'sore throat', 'Tengo dolor de garganta.'),
    V('la receta', 'рецепт', 'prescription', 'Para este antibiótico necesita receta.'),
    V('la pastilla', 'таблетка', 'pill', 'Tome una pastilla cada ocho horas.'),
    V('el jarabe', 'сироп', 'syrup', 'Este jarabe es para la tos.'),
    V('la cita (médica)', 'запись (к врачу)', 'appointment', 'Quiero pedir cita con el médico.'),
    V('ponerse bien / mejorarse', 'поправиться', 'to get better', '¡Que te mejores pronto!'),
    V('¡Que te mejores!', 'Выздоравливай!', 'Get well soon!', 'Descansa mucho. ¡Que te mejores!')
  ],
  rules: [
    R('Три способа описать симптом: me duele / tengo / estoy', '<b>Me duele + часть тела</b> (как gustar!): <i>me duele la garganta, me duelen los oídos</i>. <b>Tengo + существительное</b>: <i>tengo fiebre, tos, gripe, náuseas, dolor de cabeza</i>. <b>Estoy + прилагательное</b> — состояние: <i>estoy resfriado, mareado, enfermo, agotado</i>. Обрати внимание: в испанском при частях тела используется артикль, а не притяжательное: <i>me duele <b>la</b> espalda</i>, а не «mi espalda».', [
      ['Me duele la garganta y tengo un poco de fiebre.', 'У меня болит горло и небольшая температура.'],
      ['Estoy resfriado desde el lunes.', 'Я простужен с понедельника.']
    ]),
    R('Спросить о здоровье и посочувствовать', 'Вопросы: <b>¿Qué te pasa?</b> (что с тобой?), <b>¿Cómo te encuentras?</b> (как самочувствие?), <b>¿Desde cuándo…?</b> (с какого времени?), <b>¿Te duele algo?</b> Сочувствие: <i>¡Pobrecito/a! · ¡Vaya! · ¡Qué pena!</i> Пожелание: <b>¡Que te mejores!</b> (на «вы» — <i>¡Que se mejore!</i>).', [
      ['—¿Desde cuándo tienes fiebre? —Desde anoche.', '—С какого времени у тебя температура? —Со вчерашнего вечера.'],
      ['¡Pobrecita! Descansa y que te mejores pronto.', 'Бедняжка! Отдыхай и поскорее выздоравливай.']
    ]),
    R('У врача и в аптеке: советы и инструкции', 'Врач советует: <b>Tiene que</b> descansar · <b>Debe</b> beber mucha agua · <b>Es mejor</b> no salir · <b>No debe</b> fumar. Инструкции по приёму: <i>una pastilla cada ocho horas, después de las comidas, durante cinco días</i>. В аптеке: <i>¿Tiene algo para la tos? · ¿Necesito receta?</i> В Испании аптеку узнаёшь по зелёному кресту.', [
      ['¿Tiene algo para el dolor de cabeza?', 'У вас есть что-нибудь от головной боли?'],
      ['Tiene que tomar este jarabe tres veces al día.', 'Вам нужно принимать этот сироп три раза в день.']
    ])
  ],
  visual: SW('Три формулы симптома', [
    ['🤕 ME DUELE', [['кому', 'Me', 'indigo'], ['болит', 'duele', 'rose'], ['что', 'la garganta', 'sky']], 'Me duele la garganta cuando hablo.', 'У меня болит горло, когда я говорю.'],
    ['🌡️ TENGO', [['имею', 'Tengo', 'amber'], ['симптом', 'fiebre / tos / gripe', 'rose']], 'Tengo fiebre y mucha tos.', 'У меня температура и сильный кашель.'],
    ['🤧 ESTOY', [['состояние', 'Estoy', 'emerald'], ['прил.', 'resfriado / mareado', 'violet']], 'Estoy resfriada y un poco mareada.', 'Я простужена и у меня немного кружится голова.'],
    ['💊 АПТЕКА', [['вопрос', '¿Tiene algo', 'indigo'], ['от чего', 'para la tos?', 'sky']], '¿Tiene algo para la tos? ¿Necesito receta?', 'У вас есть что-нибудь от кашля? Нужен рецепт?']
  ]),
  dialogue: [
    D('Médica', 'Buenos días. ¿Qué le pasa?', 'Добрый день. Что вас беспокоит?'),
    D('Paciente', 'Me duele mucho la garganta y tengo fiebre desde ayer.', 'У меня сильно болит горло и температура со вчерашнего дня.'),
    D('Médica', 'Tiene una infección. Tiene que tomar estas pastillas cada ocho horas y debe descansar.', 'У вас инфекция. Нужно принимать эти таблетки каждые восемь часов, и вам следует отдыхать.'),
    D('Paciente', 'Muchas gracias, doctora. ¿Puedo ir a trabajar mañana?', 'Большое спасибо, доктор. Могу я завтра идти на работу?'),
    D('Médica', 'Mejor no. Quédese en casa dos días. ¡Que se mejore!', 'Лучше нет. Останьтесь дома два дня. Выздоравливайте!')
  ],
  mistakes: [
    X('Me duele mi cabeza.', 'Me duele la cabeza.', 'С частями тела используют артикль: «me» уже показывает, чья голова.'),
    X('Soy resfriado.', 'Estoy resfriado.', 'Простуда — временное состояние, поэтому estar.'),
    X('Tengo dolor en la cabeza.', 'Tengo dolor de cabeza.', 'Устойчивая модель: dolor de + часть тела (dolor de muelas, de espalda).')
  ],
  media: MED('🏥 На приёме у врача', ['Mecano', 'Hoy no me puedo levantar', 'Hoy no me puedo levantar, el fin de semana me dejó fatal.', 'Сегодня я не могу встать, выходные меня совсем добили.', '«Me dejó fatal» — состояние после выходных. А «no me puedo levantar» — модальный poder + возвратный глагол!', 'Mecano Hoy no me puedo levantar'], ['🤧📱', 'Я гуглю симптомы: «me duele un poco la cabeza».', 'Интернет: «Tiene usted tres días de vida».', 'Я гуглю: «немного болит голова». Интернет: «Вам осталось жить три дня».']),
  summary: 'Ты описываешь симптомы тремя способами (me duele / tengo / estoy), спрашиваешь о самочувствии, понимаешь советы врача и покупаешь лекарства в аптеке.',
  ex: [
    C('«У меня болят уши» —', ['Me duele los oídos.', 'Me duelen los oídos.', 'Tengo duelen los oídos.', 'Estoy los oídos.'], 1, 'Los oídos — мн. ч. → duelen.'),
    C('Как спросить друга о самочувствии?', ['¿Cómo te encuentras?', '¿Dónde te encuentras?', '¿Qué encuentras?', '¿Cómo eres?'], 0, '¿Cómo te encuentras? — «как ты себя чувствуешь?»'),
    C('«Я простужена» —', ['Soy resfriada.', 'Tengo resfriada.', 'Estoy resfriada.', 'Me duele resfriada.'], 2, 'Временное состояние — estar resfriado/a.'),
    L('Tome una pastilla cada ocho horas, después de las comidas, durante cinco días.', 'Прослушай инструкцию. Как принимать таблетки?', ['Одну таблетку в день пять дней', 'Каждые 8 часов после еды, 5 дней', 'Каждые 5 часов до еды', 'Восемь таблеток после еды'], 1, 'Cada ocho horas — каждые 8 часов; después de las comidas — после еды; durante cinco días — 5 дней.'),
    C('В аптеке: «У вас есть что-нибудь от кашля?» —', ['¿Tiene algo para la tos?', '¿Tiene algo por la tos?', '¿Hay algo de tos?', '¿Tiene la tos?'], 0, 'Лекарство «от» чего-то — para: algo para la tos.'),
    C('Другу плохо. Что сказать в конце разговора?', ['¡Que te mejores!', '¡Que aproveche!', '¡Enhorabuena!', '¡Felicidades!'], 0, '¡Que te mejores! — «выздоравливай!»'),
    T('Напиши: «У меня температура» (2 слова).', 'tener + fiebre', 'Tengo fiebre', ['tengo fiebre.', 'yo tengo fiebre', 'tengo temperatura'], 'В испанском «температура» как симптом — tener fiebre.'),
    C('Совет врача: «Вам нужно отдыхать» (usted) —', ['Tiene que descansar.', 'Tiene descansar.', 'Debe de descansa.', 'Tiene que descansa.'], 0, 'Tener que + инфинитив — необходимость.'),
    O('Собери: «Я хочу записаться к врачу»', 'Quiero pedir cita con el médico', 'Pedir cita — записаться на приём.'),
    C('«С какого времени у вас кашель?» —', ['¿Desde cuándo tiene tos?', '¿Cuándo desde tiene tos?', '¿Desde hace tos?', '¿Cuánto tiene tos?'], 0, '¿Desde cuándo…? — «с какого времени…?»'),
    M('Соедини симптом с переводом', [['tengo tos', 'я кашляю'], ['estoy mareado', 'у меня кружится голова'], ['tengo gripe', 'у меня грипп'], ['me duele la espalda', 'болит спина'], ['tengo dolor de muelas', 'болит зуб']], 'Три модели: tengo / estoy / me duele.'),
    C('Что значит «¿Necesito receta?»', ['Мне нужен рецепт?', 'Мне нужна запись?', 'Это рецепт блюда?', 'Мне нужно лекарство?'], 0, 'La receta — рецепт врача (и рецепт блюда — по контексту).')
  ]
}),
lesson({
  id: 'a2m3l2', type: 'grammar', title: 'Poder, deber, tener que: разрешение, запрет, обязанность', time: '22 мин',
  goal: 'Использовать модальные глаголы poder, deber, tener que, hay que; спрашивать разрешение и вежливо отказывать.',
  intro: 'Модальные глаголы + инфинитив: <b>poder</b> (мочь, разрешение), <b>deber</b> (следует — совет, моральный долг), <b>tener que</b> (нужно — личная обязанность), <b>hay que</b> (надо всем — безлично). А для разрешения: <b>¿Puedo…? ¿Se puede…? ¿Te importa si…?</b> и ответы: <i>Claro, Por supuesto, Sí, sí, adelante</i> / <i>Lo siento, no se puede · Mejor no · Es que…</i>',
  vocab: [
    V('poder (ue)', 'мочь', 'can, may', '¿Puedo abrir la ventana?'),
    V('deber', 'следует, должен', 'should, must', 'Debes dormir más.'),
    V('tener que', 'быть должным, нужно', 'to have to', 'Tengo que trabajar el sábado.'),
    V('hay que', 'надо (всем, безлично)', 'one must', 'Hay que reciclar la basura.'),
    V('¿Se puede…?', 'Можно…? (разрешено ли)', 'Is it allowed…?', '¿Se puede fumar aquí?'),
    V('¿Te importa si…?', 'Ты не против, если…?', 'Do you mind if…?', '¿Te importa si uso tu cargador?'),
    V('claro / por supuesto', 'конечно', 'of course', '—¿Puedo pasar? —Claro, adelante.'),
    V('adelante', 'проходите, вперёд, давай', 'go ahead', 'Sí, sí, adelante.'),
    V('está prohibido', 'запрещено', 'it is forbidden', 'Está prohibido aparcar aquí.'),
    V('no se puede', 'нельзя', 'it is not allowed', 'Aquí no se puede hacer fotos.'),
    V('es que…', 'дело в том, что…', 'the thing is…', 'Lo siento, es que lo necesito yo.'),
    V('mejor no', 'лучше не надо', 'better not', '—¿Llamo a Pedro? —Mejor no.'),
    V('no hace falta', 'не нужно', 'there is no need', 'No hace falta traer nada.')
  ],
  rules: [
    R('Tener que, deber и hay que — в чём разница', '<b>Tener que + inf.</b> — конкретная необходимость, обстоятельства заставляют: <i>tengo que ir al banco</i>. <b>Deber + inf.</b> — совет или моральный долг: <i>debes llamar a tu madre</i>. <b>Hay que + inf.</b> — безличная обязанность для всех: <i>hay que llevar mascarilla en el hospital</i>. Отрицание: <i>no tienes que</i> = не обязан; <i>no debes</i> = не следует (запрет); <i>no hace falta</i> = не нужно.', [
      ['Mañana tengo que levantarme a las seis.', 'Завтра мне нужно встать в шесть.'],
      ['No debes conducir si estás cansado.', 'Не следует садиться за руль, если ты устал.']
    ]),
    R('Попросить разрешение: три уровня вежливости', 'Просто: <b>¿Puedo + inf.?</b> — <i>¿Puedo pasar?</i> Разрешено ли вообще: <b>¿Se puede + inf.?</b> — <i>¿Se puede pagar con tarjeta?</i> Очень вежливо: <b>¿Te / Le importa si + presente?</b> — <i>¿Le importa si abro la ventana?</i> Внимание: на «¿Te importa…?» ответ «No, no» означает разрешение («нет, не против»)!', [
      ['—¿Te importa si cierro la puerta? —No, no, ciérrala.', '—Ты не против, если я закрою дверь? —Нет-нет, закрывай.'],
      ['¿Se puede entrar con perro en este bar?', 'Можно ли войти с собакой в этот бар?']
    ]),
    R('Разрешить и отказать вежливо', 'Разрешить: <i>Claro · Por supuesto · Sí, sí, adelante · Sin problema · Cómo no</i>. Отказать мягко: <b>Lo siento, pero…</b> / <b>Es que…</b> (объяснение причины обязательно!) / <i>Mejor no</i>. Запрет: <i>No se puede · Está prohibido</i>. Голое «No» звучит в Испании грубо — добавь причину.', [
      ['Lo siento, es que ahora mismo necesito el coche.', 'Извини, просто машина мне сейчас самому нужна.'],
      ['Aquí está prohibido hacer fotos con flash.', 'Здесь запрещено фотографировать со вспышкой.']
    ])
  ],
  visual: CT('Три вида «надо»', [
    ['TENGO QUE', 'Tengo que trabajar', 'Личная необходимость: обстоятельства заставляют', 'Hoy tengo que trabajar hasta tarde.', 'Сегодня мне нужно работать допоздна.'],
    ['DEBES', 'Debes descansar', 'Совет или моральный долг', 'Debes descansar más, estás agotado.', 'Тебе следует больше отдыхать, ты вымотан.'],
    ['HAY QUE', 'Hay que esperar', 'Безлично: правило для всех', 'En el museo hay que hablar bajo.', 'В музее надо говорить тихо.']
  ]),
  dialogue: [
    D('Estudiante', 'Perdone, ¿se puede usar el móvil durante el examen?', 'Извините, можно пользоваться телефоном во время экзамена?'),
    D('Profesora', 'No, lo siento, está prohibido. Hay que dejarlo en la mochila.', 'Нет, к сожалению, это запрещено. Нужно оставить его в рюкзаке.'),
    D('Estudiante', 'Vale. ¿Y le importa si abro un poco la ventana?', 'Хорошо. А вы не против, если я немного открою окно?'),
    D('Profesora', 'No, claro que no. Adelante.', 'Нет, конечно нет. Пожалуйста.')
  ],
  mistakes: [
    X('Tengo trabajar mañana.', 'Tengo que trabajar mañana.', 'Tener que — обязательно с que перед инфинитивом.'),
    X('Debo de ir al médico (= я обязан).', 'Debo ir al médico.', 'Обязанность — deber + инфинитив без de; «deber de» выражает предположение.'),
    X('—¿Te importa si me siento? —Sí, siéntate.', '—¿Te importa si me siento? —No, no, siéntate.', '«¿Te importa?» = «ты против?» — разрешая, отвечаем «no».')
  ],
  media: MED('📝 Правила на экзамене', ['Celia Cruz', 'La vida es un carnaval', 'Ay, no hay que llorar, que la vida es un carnaval.', 'Ах, не надо плакать, ведь жизнь — это карнавал.', '«No hay que llorar» — безличная форма hay que: совет для всех на свете!', 'Celia Cruz La vida es un carnaval'], ['🙋‍♂️🚫', 'Я в Испании: «No.»', 'Испанец: «Lo siento muchísimo, es que… mira… no se puede, de verdad, ¡qué pena!»', 'Я: «Нет». Испанец отказывает: «Мне ужасно жаль, понимаешь… нельзя, правда, как жаль!»']),
  summary: 'Ты различаешь tener que, deber и hay que, просишь разрешения тремя способами и умеешь вежливо разрешать и отказывать.',
  ex: [
    C('«Мне нужно позвонить в банк» —', ['Tengo que llamar al banco.', 'Tengo llamar al banco.', 'Hay que llamo al banco.', 'Debo de llamo al banco.'], 0, 'Личная необходимость: tener que + инфинитив.'),
    C('Совет другу: «Тебе следует меньше работать» —', ['Debes trabajar menos.', 'Hay que trabajas menos.', 'Tienes trabajar menos.', 'Puedes trabajas menos.'], 0, 'Совет — deber + инфинитив.'),
    C('Правило для всех: «В библиотеке надо молчать» —', ['En la biblioteca hay que estar en silencio.', 'En la biblioteca tengo que silencio.', 'En la biblioteca hay estar callado.', 'En la biblioteca debe silencio.'], 0, 'Безличная обязанность — hay que + инфинитив.'),
    L('—¿Se puede pagar con tarjeta? —Lo siento, aquí solo en efectivo.', 'Прослушай. Можно ли платить картой?', ['Да, только картой', 'Нет, только наличными', 'Да, любым способом', 'Только по телефону'], 1, 'Solo en efectivo — только наличными.'),
    C('Ответ «разрешаю» на «¿Te importa si uso tu boli?»:', ['No, no, cógelo.', 'Sí, me importa, cógelo.', 'Sí, mucho.', 'Está prohibido.'], 0, 'На «ты против?» разрешение звучит как «No, no…».'),
    C('«Не нужно ничего приносить» —', ['No hace falta traer nada.', 'No hay que traigo nada.', 'No falta nada traer.', 'No tiene traer nada.'], 0, 'No hace falta + инфинитив — «нет необходимости».'),
    T('Напиши: «Можно войти?» (одно слово-вопрос + инфинитив: ¿Se puede…?)', '¿Se puede + entrar?', '¿Se puede entrar?', ['se puede entrar', 'puedo entrar', '¿puedo entrar?', 'se puede pasar', 'puedo pasar'], 'Классика у двери: ¿Se puede? / ¿Puedo pasar?'),
    C('Вежливый отказ одолжить машину:', ['Lo siento, es que la necesito hoy.', 'No.', 'Ni idea.', 'Claro que sí.'], 0, 'Отказ + причина через «es que…» звучит естественно.'),
    O('Собери: «Здесь нельзя фотографировать»', 'Aquí no se puede hacer fotos', 'No se puede + инфинитив — безличный запрет.'),
    C('«No tienes que venir» означает…', ['Тебе нельзя приходить', 'Ты не обязан приходить', 'Ты не можешь прийти', 'Ты должен прийти'], 1, 'No tener que = нет обязанности, а не запрет.'),
    M('Соедини глагол с его функцией', [['tener que', 'личная необходимость'], ['deber', 'совет'], ['hay que', 'правило для всех'], ['poder', 'возможность, разрешение']], 'Четыре модальных инструмента A2.'),
    C('Очень вежливо: «Вы не против, если я сяду?» —', ['¿Le importa si me siento?', '¿Te importas si siento?', '¿Puedes sentarte?', '¿Me siento usted?'], 0, 'Usted → le importa; si + presente.')
  ]
})
];
