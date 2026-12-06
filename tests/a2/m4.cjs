const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m4l1', type: 'grammar', title: 'ESTAR + gerundio: что происходит прямо сейчас', time: '20 мин',
  goal: 'Описывать действия в процессе (estoy hablando), образовывать неправильные герундии и отличать estar + gerundio от presente.',
  intro: '<b>Estar + gerundio</b> — действие <b>в процессе</b>, прямо сейчас или в этот период: <i>¿Qué estás haciendo? — Estoy cocinando</i>. Герундий: <b>-ar → -ando</b> (hablando), <b>-er/-ir → -iendo</b> (comiendo, viviendo). Неправильные: <i>leer → leyendo, ir → yendo, dormir → durmiendo, pedir → pidiendo, decir → diciendo, venir → viniendo</i>.',
  vocab: [
    V('¿Qué estás haciendo?', 'Что ты сейчас делаешь?', 'What are you doing?', '¿Qué estás haciendo? —Estoy estudiando.'),
    V('ahora mismo', 'прямо сейчас', 'right now', 'Ahora mismo estoy en una reunión.'),
    V('en este momento', 'в данный момент', 'at this moment', 'En este momento no puede atenderle.'),
    V('estos días', 'в эти дни', 'these days', 'Estos días estoy trabajando mucho.'),
    V('leyendo', 'читая (leer)', 'reading', 'Estoy leyendo una novela de Zafón.'),
    V('durmiendo', 'спя (dormir)', 'sleeping', 'No hagas ruido, el bebé está durmiendo.'),
    V('diciendo', 'говоря (decir)', 'saying', '¿Qué estás diciendo?'),
    V('pidiendo', 'прося, заказывая (pedir)', 'ordering, asking', 'Estamos pidiendo la cena.'),
    V('oyendo', 'слыша (oír)', 'hearing', '¿Me estás oyendo?'),
    V('seguir + gerundio', 'продолжать делать', 'to keep doing', 'Sigo viviendo en el mismo piso.'),
    V('cocinar', 'готовить', 'to cook', 'Mi padre está cocinando paella.'),
    V('ducharse', 'принимать душ', 'to shower', 'No puede contestar, se está duchando.')
  ],
  rules: [
    R('Как образовать герундий', '<b>-ar → -ando</b>: hablar → hablando, trabajar → trabajando. <b>-er / -ir → -iendo</b>: comer → comiendo, escribir → escribiendo. Если перед окончанием гласная, <b>-iendo → -yendo</b>: leer → leyendo, oír → oyendo, ir → yendo, traer → trayendo. Глаголы -ir с чередованием: <b>e→i</b> (pedir → pidiendo, decir → diciendo, sentir → sintiendo, venir → viniendo), <b>o→u</b> (dormir → durmiendo, morir → muriendo).', [
      ['Mi hermana está leyendo y mi padre está durmiendo.', 'Сестра читает, а папа спит.'],
      ['¿Qué estás diciendo? No te oigo bien.', 'Что ты говоришь? Я тебя плохо слышу.']
    ]),
    R('Estar + gerundio против Presente', '<b>Presente</b> — привычка, факт: <i>Trabajo en un banco</i> (я работаю в банке вообще). <b>Estar + gerundio</b> — действие в процессе или временный период: <i>Estoy trabajando</i> (прямо сейчас), <i>Estos días estoy trabajando en casa</i> (временно). В испанском прогрессив используют реже, чем в английском: <i>¿Vienes? — Sí, voy</i> (а не «estoy yendo»).', [
      ['Normalmente trabajo en la oficina, pero esta semana estoy trabajando en casa.', 'Обычно я работаю в офисе, но на этой неделе работаю из дома.'],
      ['—¿Dónde estás? —Estoy esperando el autobús.', '—Где ты? —Жду автобус.']
    ]),
    R('Местоимения и возвратные глаголы с герундием', 'Местоимение можно поставить <b>перед estar</b> или <b>присоединить к герундию</b> (тогда появляется письменное ударение): <i>Me estoy duchando = Estoy duchándome</i>; <i>Lo estoy leyendo = Estoy leyéndolo</i>. <b>Seguir + gerundio</b> — «всё ещё, продолжать»: <i>Sigo estudiando español</i>.', [
      ['Ahora no puedo, me estoy vistiendo.', 'Сейчас не могу, я одеваюсь.'],
      ['¿El informe? Estoy terminándolo ahora mismo.', 'Отчёт? Я его прямо сейчас заканчиваю.']
    ])
  ],
  visual: SW('Фабрика герундиев', [
    ['-AR → -ANDO', [['estar', 'Estoy', 'indigo'], ['hablar', 'hablando', 'emerald']], 'Estoy hablando por teléfono con mi madre.', 'Я разговариваю по телефону с мамой.'],
    ['-ER/-IR → -IENDO', [['estar', 'Estamos', 'indigo'], ['comer', 'comiendo', 'sky']], 'Estamos comiendo en una terraza.', 'Мы обедаем на террасе.'],
    ['гласная → -YENDO', [['estar', 'Está', 'indigo'], ['leer', 'leyendo', 'amber']], 'Mi hijo está leyendo un cómic.', 'Мой сын читает комикс.'],
    ['e→i · o→u', [['estar', 'Están', 'indigo'], ['dormir / pedir', 'durmiendo / pidiendo', 'rose']], 'Los niños están durmiendo, habla bajo.', 'Дети спят, говори тише.']
  ]),
  dialogue: [
    D('Mamá', '¡Hola, cariño! ¿Qué estás haciendo?', 'Привет, дорогой! Что делаешь?'),
    D('Hugo', 'Estoy preparando la cena. Y Ana se está duchando.', 'Готовлю ужин. А Ана принимает душ.'),
    D('Mamá', '¿Y los niños?', 'А дети?'),
    D('Hugo', 'Están durmiendo, por fin. ¿Te llamo luego?', 'Наконец-то спят. Я тебе потом перезвоню?')
  ],
  mistakes: [
    X('Estoy leiendo un libro.', 'Estoy leyendo un libro.', 'Между гласными -iendo превращается в -yendo: leyendo, oyendo, cayendo.'),
    X('Está dormiendo.', 'Está durmiendo.', 'Dormir в герундии меняет o→u: durmiendo.'),
    X('Mañana estoy yendo a Madrid.', 'Mañana voy a Madrid.', 'В испанском прогрессив не используется для будущих планов — берём presente или ir a.')
  ],
  media: MED('📞 Звонок маме в разгар вечера', ['Joan Manuel Serrat', 'Mediterráneo', 'Quizás porque mi niñez sigue jugando en tu playa.', 'Может быть, потому что моё детство всё ещё играет на твоём пляже.', '«Sigue jugando» — seguir + gerundio: действие продолжается до сих пор!', 'Serrat Mediterráneo'], ['📱🛋️', 'Мама: «¿Qué estás haciendo?»', 'Я, лёжа на диване 3 часа: «Estoy estudiando subjuntivo… mentalmente».', 'Мама: «Что делаешь?» Я на диване третий час: «Изучаю subjuntivo… мысленно».']),
  summary: 'Ты образуешь герундий (включая leyendo, durmiendo, pidiendo), описываешь действия в процессе через estar + gerundio и не используешь его вместо presente там, где не нужно.',
  ex: [
    C('Герундий от LEER —', ['leiendo', 'leyendo', 'leendo', 'liendo'], 1, 'Между гласными: leyendo.'),
    C('«Ребёнок спит» —', ['El niño está dormiendo.', 'El niño está durmiendo.', 'El niño es durmiendo.', 'El niño duerme ando.'], 1, 'Dormir → durmiendo (o→u).'),
    C('Что ты делаешь прямо сейчас? — «Я готовлю ужин».', ['Cocino la cena siempre.', 'Estoy cocinando la cena.', 'Soy cocinando la cena.', 'Estoy cocino la cena.'], 1, 'Действие в процессе: estar + gerundio.'),
    L('Ahora mismo no puede ponerse, está en una reunión y luego se va al aeropuerto.', 'Прослушай. Почему человек не может подойти к телефону?', ['Он спит', 'Он на совещании', 'Он в душе', 'Он уже в аэропорту'], 1, 'Está en una reunión — на совещании.'),
    C('Герундий от PEDIR —', ['pediendo', 'pidiendo', 'pidando', 'pedindo'], 1, 'Pedir → pidiendo (e→i).'),
    C('Выбери вариант с правильным ударением:', ['Estoy duchandome.', 'Estoy duchándome.', 'Estoy duchandomé.', 'Estoy dúchandome.'], 1, 'При присоединении местоимения ставим ударение: duchándome.'),
    T('Напиши герундий глагола DECIR.', 'e → i + -iendo', 'diciendo', ['diciendo.'], 'Decir → diciendo.'),
    C('«Я всё ещё живу в Мадриде» —', ['Sigo viviendo en Madrid.', 'Sigo vivir en Madrid.', 'Estoy siguiendo vivo Madrid.', 'Sigo a vivir en Madrid.'], 0, 'Seguir + gerundio — продолжать делать.'),
    O('Собери: «Что ты говоришь?»', '¿Qué estás diciendo?', 'Estar + diciendo.'),
    C('Где estar + gerundio НЕ уместно?', ['Ahora estoy comiendo.', 'Mañana estoy viajando a Roma.', 'Estos días estoy trabajando mucho.', '¿Qué estás haciendo?'], 1, 'Для будущего в испанском используют presente или ir a + inf.: Mañana viajo a Roma.'),
    M('Соедини инфинитив и герундий', [['ir', 'yendo'], ['oír', 'oyendo'], ['venir', 'viniendo'], ['dormir', 'durmiendo'], ['sentir', 'sintiendo']], 'Эти герундии — неправильные, их стоит запомнить.'),
    C('«Я тебя сейчас не слышу. — Ты меня слышишь?» →', ['¿Me estás oyendo?', '¿Me estás oiendo?', '¿Me oyes estando?', '¿Estás me oyendo?'], 0, 'Oír → oyendo; местоимение перед estar.')
  ]
}),
lesson({
  id: 'a2m4l2', type: 'dialog', title: 'Предложить, пригласить, согласиться или отказаться', time: '20 мин',
  goal: 'Предлагать совместные занятия и приглашать, угощать и предлагать что-либо, принимать или отклонять предложения с объяснением.',
  intro: 'Предложить план: <b>¿Te apetece…? ¿Quieres…? ¿Por qué no…? ¿Qué tal si…? ¿Vamos a…?</b> Пригласить: <b>Te invito a…</b> (и в Испании это часто значит «я плачу»!). Угостить: <b>¿Quieres un poco más? ¿Te pongo algo?</b> Принять: <i>¡Vale! ¡Genial! ¡Me encantaría!</i> Отказаться — <b>всегда с причиной</b>: <i>Lo siento, es que… · Me encantaría, pero… · ¿Lo dejamos para otro día?</i>',
  vocab: [
    V('¿Te apetece…?', 'Тебе хочется…? Не хочешь…?', 'Do you fancy…?', '¿Te apetece ir al cine esta noche?'),
    V('¿Qué tal si…?', 'Как насчёт того, чтобы…?', 'How about…?', '¿Qué tal si cenamos fuera?'),
    V('¿Por qué no…?', 'Почему бы не…?', 'Why don\'t we…?', '¿Por qué no vamos a la playa?'),
    V('quedar', 'договориться встретиться', 'to meet up', '¿Quedamos el viernes a las ocho?'),
    V('te invito', 'я угощаю / приглашаю', 'my treat / I invite you', 'Hoy pago yo, te invito.'),
    V('me encantaría', 'я бы с удовольствием', 'I would love to', '¡Me encantaría ir contigo!'),
    V('¡Vale! / ¡Genial!', 'Ладно! / Отлично!', 'OK! / Great!', '—¿Vamos? —¡Vale!'),
    V('es que…', 'дело в том, что…', 'the thing is…', 'Es que tengo que trabajar.'),
    V('otro día', 'в другой раз', 'another day', '¿Lo dejamos para otro día?'),
    V('¿Te viene bien…?', 'Тебе удобно…?', 'Does … suit you?', '¿Te viene bien el sábado?'),
    V('¿Te pongo algo?', 'Тебе что-нибудь налить / положить?', 'Can I get you something?', '¿Te pongo algo de beber?'),
    V('¿Un poco más?', 'Ещё немного?', 'A little more?', '¿Quieres un poco más de tarta?'),
    V('no, gracias, estoy lleno/a', 'нет, спасибо, я сыт(а)', 'no thanks, I am full', 'No, gracias, estoy llena.')
  ],
  rules: [
    R('Предложить совместный план', '<b>¿Te apetece + inf./сущ.?</b> — самое испанское: <i>¿Te apetece un café?</i> <b>¿Qué tal si + presente?</b> — <i>¿Qué tal si vamos al Retiro?</i> <b>¿Por qué no + presente?</b> — <i>¿Por qué no pedimos pizza?</i> <b>¿Vamos a + inf.?</b> — <i>¿Vamos a tomar algo?</i> Договориться: <b>quedar</b> — <i>¿Quedamos a las ocho en la plaza?</i>, <i>¿Te viene bien el jueves?</i>', [
      ['¿Qué tal si quedamos el domingo para hacer una paella?', 'Как насчёт встретиться в воскресенье и сделать паэлью?'],
      ['¿Te viene bien a las siete en la puerta del cine?', 'Тебе удобно в семь у входа в кинотеатр?']
    ]),
    R('Принять или отказаться (правило причины)', 'Принять: <i>¡Vale! · ¡Genial! · ¡Perfecto! · ¡Me apunto!</i> (я в деле), <i>¡Me encantaría!</i> Отказ в испанской культуре почти всегда смягчают и объясняют: <b>Lo siento, es que…</b>, <b>Me encantaría, pero…</b>, <b>Esta vez no puedo</b>, и предлагают альтернативу: <b>¿Lo dejamos para otro día? · ¿Y si quedamos el lunes?</b>', [
      ['¡Me apunto! ¿Llevo algo de beber?', 'Я в деле! Мне принести что-нибудь выпить?'],
      ['Me encantaría, pero es que mañana tengo un examen. ¿Lo dejamos para el sábado?', 'С удовольствием бы, но завтра у меня экзамен. Перенесём на субботу?']
    ]),
    R('Предложить и угостить: te invito, ¿te pongo…?', '<b>Te invito (a un café)</b> — значит «я плачу». Дома хозяин предлагает: <b>¿Te pongo algo de beber? ¿Quieres un poco más?</b> Испанская вежливость: часто предлагают <i>dos veces</i> — первый отказ могут принять за скромность. Твёрдо, но мило: <i>No, de verdad, muchas gracias, estoy lleno.</i>', [
      ['Venga, hoy te invito yo a la cena.', 'Давай, сегодня ужин за мной.'],
      ['—¿Un poco más de tortilla? —No, de verdad, gracias, estoy llena.', '—Ещё немного тортильи? —Нет, правда, спасибо, я сыта.']
    ])
  ],
  visual: SW('Предложение → ответ', [
    ['☕ Предложить', [['хочется?', '¿Te apetece', 'indigo'], ['что', 'un café?', 'sky']], '¿Te apetece un café después de clase?', 'Не хочешь кофе после занятия?'],
    ['💡 План', [['как насчёт', '¿Qué tal si', 'violet'], ['presente', 'vamos al cine?', 'sky']], '¿Qué tal si vamos al cine el viernes?', 'Как насчёт кино в пятницу?'],
    ['✅ Да', [['я в деле', '¡Me apunto!', 'emerald']], '¡Me apunto! ¿A qué hora quedamos?', 'Я в деле! Во сколько встречаемся?'],
    ['❌ Нет + причина', [['жаль', 'Lo siento,', 'rose'], ['причина', 'es que trabajo', 'amber']], 'Lo siento, es que trabajo hasta tarde. ¿Otro día?', 'Извини, я работаю допоздна. В другой раз?']
  ]),
  dialogue: [
    D('Pablo', 'Oye, ¿te apetece venir a mi cumpleaños el sábado? Hacemos una barbacoa.', 'Слушай, хочешь прийти на мой день рождения в субботу? Будет барбекю.'),
    D('Clara', '¡Me encantaría! Pero es que el sábado por la mañana trabajo. ¿A qué hora es?', 'С удовольствием! Но в субботу утром я работаю. Во сколько?'),
    D('Pablo', 'A partir de las cinco. ¿Te viene bien?', 'С пяти. Тебе удобно?'),
    D('Clara', '¡Perfecto, me apunto! ¿Llevo algo? ¿Un postre?', 'Идеально, я в деле! Мне что-нибудь принести? Десерт?')
  ],
  mistakes: [
    X('No. (на приглашение, без объяснения)', 'Lo siento, es que no puedo. ¿Otro día?', 'Отказ без причины звучит в Испании холодно; добавь «es que…».'),
    X('¿Qué tal si vamos a ir al cine?', '¿Qué tal si vamos al cine?', 'После «¿Qué tal si…?» просто presente — без лишнего ir a.'),
    X('Te invito, pero pagas tú.', 'Te invito (= pago yo).', '«Te invito» в Испании означает, что платит пригласивший.')
  ],
  media: MED('🎉 Приглашение на барбекю', ['Ricky Martin & Maluma', 'Vente pa\' ca', 'Vente pa\' ca.', 'Иди сюда (давай ко мне)!', '«Vente pa\' ca» — разговорное «ven para acá»: самое короткое приглашение в мире!', 'Ricky Martin Vente pa ca'], ['🙅‍♂️📅', 'Немец: «Nein.»', 'Испанец: «¡Uf, me encantaría! Pero es que… mi primo… el perro… ¿lo dejamos para otro día?»', 'Немец: «Нет». Испанец: «Ох, с радостью бы! Но понимаешь… мой кузен… собака… давай в другой раз?»']),
  summary: 'Ты предлагаешь планы (¿te apetece…? ¿qué tal si…?), приглашаешь и угощаешь (te invito, ¿te pongo algo?), принимаешь (¡me apunto!) и вежливо отказываешь с причиной (es que…).',
  ex: [
    C('Как предложить другу сходить на пляж?', ['¿Por qué no vamos a la playa?', '¿Por qué vamos a la playa?', '¿Porque no vamos playa?', '¿Para qué no vamos a la playa?'], 0, '¿Por qué no + presente? — предложение «почему бы не…».'),
    C('Какой ответ означает «я в деле!»?', ['¡Me apunto!', '¡Me apunta!', '¡Ni hablar!', '¡Qué pena!'], 0, 'Apuntarse — записаться, присоединиться.'),
    C('Вежливый отказ:', ['Me encantaría, pero es que tengo que estudiar.', 'No quiero.', 'No me apetece nada contigo.', 'Vale, no.'], 0, 'Me encantaría, pero… + причина — идеальный мягкий отказ.'),
    L('¿Quedamos el jueves a las ocho en la puerta del teatro? Yo compro las entradas.', 'Прослушай. О чём договариваются?', ['Встретиться в четверг в 8 у театра', 'Пойти в театр в субботу в 8', 'Купить билеты в кино на четверг', 'Встретиться у кинотеатра в 7'], 0, 'El jueves a las ocho en la puerta del teatro.'),
    C('«Тебе удобно в пятницу?» —', ['¿Te viene bien el viernes?', '¿Vienes bien el viernes?', '¿Te va bien viernes de?', '¿Estás bien el viernes?'], 0, 'Venir bien a alguien — быть удобным.'),
    C('Хозяйка предлагает: «¿Te pongo algo de beber?» Это значит…', ['Тебе что-нибудь налить?', 'Где ты поставил напиток?', 'Ты поставишь напиток?', 'Ты пьёшь?'], 0, 'Poner в барах и дома — «налить, положить, подать».'),
    T('Напиши: «Сегодня я угощаю» (Hoy + te invito).', 'Hoy te invito (yo)', 'Hoy te invito yo', ['hoy te invito', 'hoy te invito yo.', 'hoy invito yo', 'hoy pago yo'], 'Te invito — «я угощаю, я плачу».'),
    C('«Как насчёт того, чтобы поужинать вне дома?» —', ['¿Qué tal si cenamos fuera?', '¿Qué tal cenar si fuera?', '¿Cómo si cenamos fuera?', '¿Qué tal si cenaremos fuera?'], 0, '¿Qué tal si + presente?'),
    O('Собери: «Перенесём на другой день?»', '¿Lo dejamos para otro día?', 'Dejar algo para otro día — перенести.'),
    C('Ты сыт и отказываешься от добавки:', ['No, de verdad, gracias, estoy lleno.', 'No, estoy completo.', 'No, soy lleno.', 'No tengo lleno.'], 0, 'Estar lleno/a — быть сытым.'),
    M('Соедини фразу и функцию', [['¿Te apetece…?', 'предложить'], ['¡Me apunto!', 'согласиться'], ['Es que…', 'объяснить отказ'], ['Te invito', 'угостить'], ['¿Quedamos…?', 'назначить встречу']], 'Полный цикл приглашения.'),
    C('Что значит «quedar» в «¿Quedamos a las ocho?»', ['Встретиться (договориться)', 'Остаться дома', 'Подходить по размеру', 'Закончиться'], 0, 'Quedar (con alguien) — договориться о встрече.')
  ]
})
];
