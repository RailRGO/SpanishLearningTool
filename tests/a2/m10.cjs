const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m10l1', type: 'grammar', title: 'Imperativo для TÚ: ven, haz, pon, dímelo', time: '22 мин',
  goal: 'Давать советы, инструкции и просьбы на «ты»: правильные формы (habla, come, escribe), 8 неправильных (ven, haz, pon, sal, ten, di, ve, sé) и местоимения в конце (siéntate, dímelo).',
  intro: 'Утвердительный императив для <b>tú</b> = форма <b>él/ella</b> в presente: <i>habla, come, escribe, cierra, vuelve, pide</i>. Восемь неправильных, которые надо знать наизусть: <b>ven</b> (venir), <b>haz</b> (hacer), <b>pon</b> (poner), <b>sal</b> (salir), <b>ten</b> (tener), <b>di</b> (decir), <b>ve</b> (ir), <b>sé</b> (ser). Местоимения — <b>в конце</b>: <i>siéntate, dímelo, ponlo</i>.',
  vocab: [
    V('¡Ven aquí!', 'Иди сюда!', 'Come here!', '¡Ven aquí, quiero enseñarte algo!'),
    V('¡Haz los deberes!', 'Сделай домашнее задание!', 'Do your homework!', 'Haz los deberes antes de cenar.'),
    V('¡Pon la mesa!', 'Накрой на стол!', 'Set the table!', 'Pon la mesa, que ya está la comida.'),
    V('¡Sal de ahí!', 'Выйди оттуда!', 'Get out of there!', '¡Sal de la ducha, que llegamos tarde!'),
    V('¡Ten cuidado!', 'Будь осторожен!', 'Be careful!', 'Ten cuidado con la moto.'),
    V('¡Dime!', 'Скажи мне! / Слушаю!', 'Tell me!', 'Dime la verdad.'),
    V('¡Vete!', 'Уходи!', 'Go away!', '¡Vete a dormir, es tardísimo!'),
    V('¡Sé bueno!', 'Будь хорошим (паинькой)!', 'Be good!', 'Sé bueno con tu hermana.'),
    V('¡Siéntate!', 'Садись!', 'Sit down!', 'Siéntate, por favor.'),
    V('¡Mira!', 'Смотри!', 'Look!', '¡Mira, un arcoíris!'),
    V('¡Oye!', 'Слушай!', 'Hey! Listen!', 'Oye, ¿tienes un minuto?'),
    V('¡Venga!', 'Давай! Ну же!', 'Come on!', '¡Venga, que tú puedes!'),
    V('¡No te preocupes!', 'Не волнуйся!', 'Don\'t worry!', 'No te preocupes, todo va a salir bien.')
  ],
  rules: [
    R('Правильный императив tú = presente él/ella', 'Берём форму 3-го лица ед. числа presente: <i>hablar → <b>habla</b>, comer → <b>come</b>, abrir → <b>abre</b></i>. Чередования сохраняются: <i>cerrar → <b>cierra</b>, volver → <b>vuelve</b>, pedir → <b>pide</b>, dormir → <b>duerme</b></i>. Это используется для советов, просьб и инструкций, а с <b>por favor</b> звучит вежливо: <i>Pásame la sal, por favor</i>.', [
      ['Abre la ventana, por favor, hace mucho calor.', 'Открой окно, пожалуйста, очень жарко.'],
      ['Si estás cansado, duerme un poco.', 'Если ты устал, поспи немного.']
    ]),
    R('Восемь неправильных: VEN, HAZ, PON, SAL, TEN, DI, VE, SÉ', 'Запоминалка: <b>Ven, Di, Sal, Haz, Ten, Ve, Pon, Sé</b>. <i>venir → ven, decir → di, salir → sal, hacer → haz, tener → ten, ir → ve, poner → pon, ser → sé</i>. Часто с местоимением: <i>vete</i> (уходи), <i>ponte</i> (надень), <i>hazlo</i> (сделай это), <i>dímelo</i> (скажи мне это).', [
      ['Ven a mi casa el sábado y haz tu famosa tortilla.', 'Приходи ко мне в субботу и сделай свою знаменитую тортилью.'],
      ['Ten cuidado, el suelo está mojado.', 'Осторожно, пол мокрый.']
    ]),
    R('Местоимения в конце + ударение; отрицание', 'В утвердительном императиве местоимения <b>присоединяются в конце</b>, и часто нужно письменное ударение, чтобы сохранить ударный слог: <i>sienta + te → <b>siéntate</b>, di + me + lo → <b>dímelo</b>, compra + lo → <b>cómpralo</b></i>. Отрицательный императив устроен иначе (через subjuntivo): <i>¡No hables! ¡No te preocupes!</i> — пока запоминай как готовые фразы.', [
      ['Siéntate aquí y cuéntame qué pasó.', 'Садись сюда и расскажи мне, что случилось.'],
      ['¿Te gusta? ¡Pues cómpratelo!', 'Тебе нравится? Ну так купи себе!']
    ])
  ],
  visual: SW('Императив TÚ: три типа', [
    ['✅ правильный', [['hablar → él habla', 'Habla', 'emerald'], ['продолжение', 'más despacio', 'sky']], 'Habla más despacio, por favor.', 'Говори медленнее, пожалуйста.'],
    ['⭐ неправильный', [['venir', 'Ven', 'rose'], ['hacer', 'haz', 'rose'], ['poner', 'pon', 'rose']], 'Ven, haz la cena y pon la mesa.', 'Приходи, приготовь ужин и накрой на стол.'],
    ['🔗 + местоимение', [['decir', 'Dí-', 'amber'], ['кому+что', '-melo', 'violet']], 'Dímelo ahora, no puedo esperar.', 'Скажи мне это сейчас, я не могу ждать.'],
    ['🙅 готовые «no»', [['не', 'No te', 'indigo'], ['subjuntivo', 'preocupes', 'sky']], 'No te preocupes, yo te ayudo.', 'Не волнуйся, я тебе помогу.']
  ]),
  dialogue: [
    D('Madre', 'Pablo, ven aquí. Pon la mesa, que vienen los abuelos.', 'Пабло, иди сюда. Накрой на стол, приходят бабушка с дедушкой.'),
    D('Pablo', 'Vale, pero ¿dónde están los platos buenos?', 'Ладно, а где хорошие тарелки?'),
    D('Madre', 'En el armario de arriba. Ten cuidado, que son de cristal.', 'В верхнем шкафу. Осторожно, они стеклянные.'),
    D('Pablo', 'Tranquila, mamá. ¡Y tú siéntate y descansa un poco!', 'Не волнуйся, мам. А ты садись и отдохни немного!')
  ],
  mistakes: [
    X('¡Hace los deberes!', '¡Haz los deberes!', 'Hacer в императиве tú — неправильный: haz.'),
    X('¡Sientate!', '¡Siéntate!', 'При присоединении местоимения ставим ударение, чтобы сохранить ударный слог.'),
    X('¡Venir aquí!', '¡Ven aquí!', 'Инфинитив не используется как приказ в разговоре с человеком — нужна форма ven.')
  ],
  media: MED('🍽️ Мама готовит семейный обед', ['Consuelo Velázquez', 'Bésame mucho', 'Bésame, bésame mucho, como si fuera esta noche la última vez.', 'Целуй меня, целуй меня крепко, как будто эта ночь — последняя.', '«Bésame» = besa (императив tú) + me, с ударением на É!', 'Besame mucho'], ['👩‍👦📢', 'Испанская мама в один вдох:', '«Ven, siéntate, come, no hables con la boca llena, ponte la chaqueta y llama a tu abuela».', 'Испанская мама на одном дыхании: «Иди сюда, садись, ешь, не говори с полным ртом, надень куртку и позвони бабушке».']),
  summary: 'Ты даёшь просьбы, советы и инструкции на «ты»: правильные формы, восемь неправильных (ven, haz, pon, sal, ten, di, ve, sé) и местоимения в конце с ударением.',
  ex: [
    C('Императив tú от HACER —', ['hace', 'haz', 'haga', 'hazte'], 1, 'Hacer → haz.'),
    C('Императив tú от CERRAR —', ['cerra', 'cierra', 'cierre', 'cierras'], 1, 'Cerrar (e→ie) → cierra (как él cierra).'),
    C('«Приходи завтра!» —', ['¡Viene mañana!', '¡Ven mañana!', '¡Venir mañana!', '¡Vienes mañana!'], 1, 'Venir → ven.'),
    C('«Садись» —', ['¡Siéntate!', '¡Te sienta!', '¡Sientate!', '¡Sentate tú!'], 0, 'Sienta + te → siéntate.'),
    L('Antes de salir, apaga las luces, cierra la puerta con llave y pon la alarma, por favor.', 'Прослушай. Что НЕ нужно делать перед выходом?', ['Выключить свет', 'Закрыть дверь на ключ', 'Включить сигнализацию', 'Полить цветы'], 3, 'Apaga las luces, cierra la puerta, pon la alarma — про цветы не было.'),
    C('«Скажи мне правду» —', ['¡Dime la verdad!', '¡Dice me la verdad!', '¡Decir la verdad!', '¡Dimé la verdad!'], 0, 'Decir → di + me = dime (ударение не нужно).'),
    T('Напиши императив tú от PONER + te («Надень куртку!»): «¡___ la chaqueta!»', 'pon + te', 'Ponte', ['ponte'], 'Poner → pon + te = ponte.'),
    C('Императив tú от IR —', ['va', 've', 'vaya', 'id'], 1, 'Ir → ve (vete — уходи).'),
    O('Собери: «Будь осторожен с собакой»', 'Ten cuidado con el perro', 'Tener → ten.'),
    C('«Купи его!» (el pan) —', ['¡Cómpralo!', '¡Lo compra!', '¡Compralo!', '¡Compra lo!'], 0, 'Compra + lo → cómpralo с ударением.'),
    M('Соедини инфинитив и императив tú', [['salir', 'sal'], ['tener', 'ten'], ['decir', 'di'], ['ser', 'sé'], ['poner', 'pon']], 'Неправильные формы — короткие и частые.'),
    C('«Не волнуйся!» (готовая фраза) —', ['¡No te preocupes!', '¡No preocúpate!', '¡No te preocupas!', '¡Preocúpate no!'], 0, 'Отрицательный императив — через subjuntivo: no te preocupes.')
  ]
}),
lesson({
  id: 'a2m10l2', type: 'grammar', title: 'Imperativo для USTED, USTEDES и VOSOTROS', time: '24 мин',
  goal: 'Давать инструкции и вежливые просьбы на «вы»: pase, siéntese, tome (usted), pasen (ustedes), pasad, venid (vosotros) — в ресторане, у врача, в рецептах.',
  intro: 'Для <b>usted / ustedes</b> окончания «меняются местами»: глаголы на <b>-ar</b> получают <b>-e / -en</b> (<i>pase, pasen</i>), на <b>-er/-ir</b> — <b>-a / -an</b> (<i>coma, escriban</i>). Основа берётся от <b>yo</b> presente: <i>tengo → tenga, hago → haga, digo → diga, vengo → venga</i>. Для <b>vosotros</b> всё проще: инфинитив <b>-r → -d</b>: <i>hablad, comed, venid, id</i>.',
  vocab: [
    V('Pase, pase', 'Проходите, проходите', 'Come in', 'Pase, por favor, siéntese.'),
    V('Siéntese', 'Садитесь (usted)', 'Sit down (formal)', 'Siéntese aquí, el doctor viene ahora.'),
    V('Tome', 'Возьмите / Принимайте', 'Take', 'Tome una pastilla cada ocho horas.'),
    V('Diga / Dígame', 'Слушаю / Говорите', 'Hello? / Tell me', '¿Dígame? —Hola, ¿está Ana?'),
    V('Perdone', 'Извините', 'Excuse me', 'Perdone, ¿la estación?'),
    V('Siga recto', 'Идите прямо', 'Go straight on', 'Siga recto y gire a la derecha.'),
    V('Gire a la izquierda', 'Поверните налево', 'Turn left', 'Gire a la izquierda en el semáforo.'),
    V('Espere un momento', 'Подождите минутку', 'Wait a moment', 'Espere un momento, por favor.'),
    V('Pasen, por favor', 'Проходите (ustedes)', 'Come in (plural)', 'Pasen, la mesa está lista.'),
    V('Venid / Sentaos', 'Приходите / Садитесь (vosotros)', 'Come / Sit down (you all)', '¡Venid, sentaos, que se enfría!'),
    V('Añada / Mezcle', 'Добавьте / Смешайте', 'Add / Mix', 'Añada sal y mezcle bien.'),
    V('Corte', 'Нарежьте', 'Cut', 'Corte las patatas en rodajas.'),
    V('No se preocupe', 'Не беспокойтесь', 'Don\'t worry (formal)', 'No se preocupe, no pasa nada.')
  ],
  rules: [
    R('USTED / USTEDES: «обмен гласных» от формы YO', 'Возьми форму <b>yo</b> presente, убери <b>-o</b> и добавь «противоположную» гласную: <b>-ar → -e / -en</b>: <i>hablo → hable, hablen</i>; <b>-er/-ir → -a / -an</b>: <i>como → coma, coman; abro → abra, abran</i>. Неправильности yo переходят: <i>tengo → tenga, pongo → ponga, salgo → salga, digo → diga, hago → haga, vengo → venga, pido → pida, vuelvo → vuelva</i>. Особые: <i>ir → vaya, ser → sea, saber → sepa, dar → dé, estar → esté</i>.', [
      ['Siga todo recto y tome la segunda calle a la derecha.', 'Идите прямо и сверните на вторую улицу направо.'],
      ['Pasen, pasen, señores. Siéntense donde quieran.', 'Проходите, проходите, господа. Садитесь куда хотите.']
    ]),
    R('VOSOTROS: -r → -d, а с «os» буква d исчезает', 'Для неформального «вы» (Испания) просто заменяем <b>-r</b> инфинитива на <b>-d</b>: <i>hablar → hablad, comer → comed, venir → venid, ir → id, hacer → haced</i>. С возвратным <b>os</b> буква d выпадает: <i>sentad + os → <b>sentaos</b>, levantad + os → <b>levantaos</b></i> (исключение: <i>idos</i>). В Латинской Америке вместо vosotros используют ustedes: <i>¡Vengan!</i>', [
      ['Chicos, venid a la mesa y lavaos las manos.', 'Ребята, идите к столу и помойте руки.'],
      ['Haced los deberes y luego id al parque.', 'Сделайте домашнее задание, а потом идите в парк.']
    ]),
    R('Где звучит формальный императив', 'Рецепты и инструкции: <i>corte, añada, mezcle, caliente</i>. Врач: <i>tome, respire hondo, abra la boca</i>. Улица: <i>siga recto, gire, cruce</i>. Телефон: <i>¿Dígame?</i> Магазин и ресторан: <i>pase, espere un momento, perdone</i>. Местоимения — в конце с ударением: <i>siéntese, dígame, tómelo</i>.', [
      ['Corte las patatas, añada aceite y fríalas a fuego medio.', 'Нарежьте картофель, добавьте масла и обжарьте на среднем огне.'],
      ['Abra la boca y diga «aaa», por favor.', 'Откройте рот и скажите «а-а-а», пожалуйста.']
    ])
  ],
  visual: CT('Одна просьба — три адресата', [
    ['TÚ', '¡Pasa y siéntate!', 'Друг, ребёнок, коллега', 'Pasa, pasa, siéntate en el sofá.', 'Проходи, садись на диван.'],
    ['USTED', '¡Pase y siéntese!', 'Вежливо, к незнакомому, старшему', 'Pase, señora, siéntese aquí.', 'Проходите, сеньора, садитесь здесь.'],
    ['VOSOTROS / USTEDES', '¡Pasad! / ¡Pasen!', 'Группа: друзья (Испания) / вежливо, Лат. Америка', 'Pasad, chicos, sentaos. / Pasen, siéntense.', 'Проходите, ребята, садитесь.']
  ]),
  dialogue: [
    D('Camarero', 'Buenas noches, pasen, pasen. Siéntense en esta mesa, por favor.', 'Добрый вечер, проходите, проходите. Садитесь за этот стол, пожалуйста.'),
    D('Cliente', 'Gracias. ¿Nos recomienda algún plato típico?', 'Спасибо. Порекомендуете нам какое-нибудь типичное блюдо?'),
    D('Camarero', 'Prueben el pulpo a la gallega, está buenísimo. Y no se preocupen, no tarda nada.', 'Попробуйте осьминога по-галисийски, он великолепен. И не беспокойтесь, это быстро.'),
    D('Cliente', 'Perfecto. Tráiganos también una botella de agua, por favor.', 'Отлично. Принесите нам также бутылку воды, пожалуйста.')
  ],
  mistakes: [
    X('Siéntase, por favor. (usted)', 'Siéntese, por favor.', 'Sentarse → yo me siento → (usted) siéntese: -ar меняет гласную на -e.'),
    X('Sentados, chicos. (vosotros)', 'Sentaos, chicos.', 'Sentad + os → sentaos: d выпадает перед os.'),
    X('Venga usted mañana… y tiene cuidado.', 'Venga usted mañana y tenga cuidado.', 'Все глаголы в цепочке должны быть в одной форме — usted: tenga.')
  ],
  media: MED('🍷 В ресторане в Галисии', ['Canción tradicional mexicana', 'Cielito lindo', 'Ay, ay, ay, ay, canta y no llores.', 'Ай-ай-ай, пой и не плачь.', '«Canta» — императив tú. А вежливо было бы «cante y no llore» (usted), а группе — «canten y no lloren» (ustedes)!', 'Cielito lindo'], ['🧑‍🍳📖', 'Рецепт бабушки: «Corte, añada, mezcle, fría».', 'Я: «Бабушка, а сколько соли?» Бабушка: «Ponga lo que le pida el corazón».', 'Рецепт бабушки: «Нарежьте, добавьте, смешайте, обжарьте». Я: «А сколько соли?» Бабушка: «Сколько сердце подскажет».']),
  summary: 'Ты образуешь императив для usted/ustedes (pase, tome, tenga, siéntese) и vosotros (pasad, venid, sentaos) и понимаешь инструкции в ресторане, у врача, на улице и в рецептах.',
  ex: [
    C('Императив usted от HABLAR —', ['habla', 'hable', 'hablad', 'hablen'], 1, '-ar → -e: hable.'),
    C('Императив usted от TENER —', ['tiene', 'tenga', 'tena', 'ten'], 1, 'Tengo → tenga.'),
    C('«Садитесь» (usted) —', ['Siéntase', 'Siéntese', 'Siéntate', 'Sentaos'], 1, 'Siente + se → siéntese.'),
    C('Императив vosotros от VENIR —', ['venid', 'vengan', 'ven', 'venís'], 0, '-r → -d: venid.'),
    L('Siga todo recto hasta el semáforo, gire a la izquierda y la farmacia está al lado del banco.', 'Прослушай. Где аптека?', ['Сразу направо за углом', 'Прямо до светофора, налево, рядом с банком', 'Напротив светофора', 'В банке'], 1, 'Siga recto… gire a la izquierda… al lado del banco.'),
    C('Официант группе посетителей (вежливо): «Проходите!» —', ['¡Pasa!', '¡Pasen!', '¡Pase!', '¡Pasáis!'], 1, 'Ustedes → pasen.'),
    T('Напиши, как отвечают на телефонный звонок в Испании (вежливый императив от decir + me).', 'Dí- + ga + me', '¿Dígame?', ['digame', 'dígame', 'diga', '¿diga?'], 'Классика испанского телефона: ¿Dígame? / ¿Diga?'),
    C('Ребятам (vosotros): «Садитесь!» —', ['¡Sentados!', '¡Sentaos!', '¡Sentadlos!', '¡Siéntense os!'], 1, 'Sentad + os → sentaos.'),
    O('Собери рецепт: «Добавьте соль и хорошо перемешайте»', 'Añada sal y mezcle bien', 'Рецепты пишут в форме usted.'),
    C('Императив usted от IR —', ['ve', 'vaya', 'id', 'iga'], 1, 'Ir → vaya (особая форма).'),
    M('Соедини tú и usted', [['pasa', 'pase'], ['come', 'coma'], ['ven', 'venga'], ['haz', 'haga'], ['di', 'diga']], 'Usted строится от формы yo presente.'),
    C('Врач пациенту: «Откройте рот» —', ['Abra la boca.', 'Abre la boca usted.', 'Abrid la boca.', 'Abre usted boca.'], 0, 'Abrir → abro → abra (usted).')
  ]
}),
{
  upgrade: 'a2u5l1', time: '20 мин', title: 'Мост к B1: quiero que…, ojalá, espero que + subjuntivo',
  goal: 'Понять, что формы pase, tenga, venga — это subjuntivo, и выражать пожелания другим: quiero que vengas, espero que te guste, ¡ojalá…!, ¡que te mejores!',
  vocab: [
    V('ojalá', 'хоть бы, дай бог', 'hopefully', '¡Ojalá haga sol mañana!'),
    V('¡Que te mejores!', 'Выздоравливай!', 'Get well soon!', 'Descansa. ¡Que te mejores!'),
    V('¡Que lo pases bien!', 'Хорошо тебе провести время!', 'Have a good time!', '¡Que lo pases bien en la fiesta!'),
    V('¡Que tengas suerte!', 'Удачи тебе!', 'Good luck!', '¡Que tengas suerte en la entrevista!'),
    V('¡Que aproveche!', 'Приятного аппетита!', 'Enjoy your meal!', '¡Que aproveche! —Gracias, igualmente.'),
    V('¡Que descanses!', 'Отдыхай! Спокойной ночи!', 'Rest well!', 'Buenas noches, ¡que descanses!'),
    V('necesito que…', 'мне нужно, чтобы…', 'I need you to…', 'Necesito que me ayudes.'),
    V('te pido que…', 'прошу тебя…', 'I ask you to…', 'Te pido que llegues a tiempo.'),
    V('espero que te guste', 'надеюсь, тебе понравится', 'I hope you like it', 'Es un regalo, espero que te guste.')
  ],
  rules: [
    R('Ты уже знаешь subjuntivo: это формы usted!', 'Формы императива usted — <i>hable, coma, tenga, venga, vaya</i> — это и есть <b>presente de subjuntivo</b>! Полное спряжение: <i>hable, hables, hable, hablemos, habléis, hablen</i>; <i>tenga, tengas, tenga, tengamos, tengáis, tengan</i>. Отрицательный императив tú тоже из subjuntivo: <i>no hables, no te preocupes</i>.', [
      ['Quiero que vengas a mi cumpleaños.', 'Я хочу, чтобы ты пришёл на мой день рождения.'],
      ['No te preocupes, todo va a salir bien.', 'Не волнуйся, всё будет хорошо.']
    ]),
    R('Пожелания: ¡Que + subjuntivo!', 'Испанцы постоянно желают друг другу что-то через <b>¡Que + subjuntivo!</b>: <i>¡Que te mejores! ¡Que lo pases bien! ¡Que tengas buen viaje! ¡Que aproveche! ¡Que descanses! ¡Que cumplas muchos más!</i> (на день рождения). И <b>¡Ojalá + subjuntivo!</b> — «хоть бы!»: <i>¡Ojalá apruebe!</i>', [
      ['¡Que tengas buen viaje y que lo pases genial!', 'Хорошей поездки и отлично провести время!'],
      ['¡Ojalá nos toque la lotería!', 'Хоть бы нам выпал выигрыш в лотерею!']
    ])
  ],
  ex: [
    C('«Хорошо тебе провести время!» —', ['¡Que lo pasas bien!', '¡Que lo pases bien!', '¡Que lo pasarás bien!', '¡Que pásalo bien!'], 1, '¡Que + subjuntivo!: pases.'),
    C('«Я хочу, чтобы ты пришёл» —', ['Quiero que vienes.', 'Quiero que vengas.', 'Quiero venir tú.', 'Quiero que vendrás.'], 1, 'Quiero que + subjuntivo (разные лица).'),
    C('Какая форма — subjuntivo?', ['tienes', 'tengas', 'tendrás', 'tenías'], 1, 'Tengo → tenga, tengas…'),
    C('Перед едой испанцы говорят…', ['¡Que aproveche!', '¡Que te mejores!', '¡Que descanses!', '¡Ojalá!'], 0, '¡Que aproveche! — приятного аппетита.'),
    C('«Надеюсь, тебе понравится» (о подарке) —', ['Espero que te gusta.', 'Espero que te guste.', 'Espero te gustará.', 'Espero que gustes.'], 1, 'Espero que + subjuntivo: guste.'),
    L('¡Feliz cumpleaños, cariño! ¡Que cumplas muchos más y que todos tus deseos se hagan realidad!', 'Прослушай. Что это?', ['Соболезнование', 'Поздравление с днём рождения', 'Приглашение на ужин', 'Извинение'], 1, '¡Feliz cumpleaños! ¡Que cumplas muchos más!'),
    T('Напиши пожелание больному другу (3 слова с ¡!): «¡Que te ___!»', 'mejorarse → subjuntivo tú', '¡Que te mejores!', ['que te mejores', 'que te mejores!'], '¡Que te mejores! — выздоравливай.'),
    O('Собери: «Мне нужно, чтобы ты мне помог»', 'Necesito que me ayudes', 'Necesito que + subjuntivo.'),
    M('Соедини ситуацию и пожелание', [['перед сном', '¡Que descanses!'], ['перед едой', '¡Que aproveche!'], ['перед экзаменом', '¡Que tengas suerte!'], ['перед вечеринкой', '¡Que lo pases bien!']], 'Формула ¡Que + subjuntivo! — сердце испанской вежливости.')
  ]
}
];
