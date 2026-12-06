const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m5l1', type: 'grammar', title: 'Pretérito perfecto: hoy, ya, todavía no, alguna vez', time: '22 мин',
  goal: 'Рассказывать о недавних событиях и жизненном опыте через pretérito perfecto (he hecho, ha dicho) с маркерами hoy, esta semana, ya, todavía no, alguna vez.',
  intro: '<b>Pretérito perfecto</b> = <b>haber</b> (he, has, ha, hemos, habéis, han) + <b>participio</b> (-ado / -ido). В Испании его используют для прошлого, которое <b>связано с настоящим</b>: <i>hoy, esta mañana, esta semana, este año</i>, а также для <b>опыта</b> (<i>¿Has estado alguna vez en México?</i>) и с <i>ya / todavía no</i>. Неправильные причастия: <i>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto, descubierto</i>.',
  vocab: [
    V('hoy / esta mañana', 'сегодня / сегодня утром', 'today / this morning', 'Esta mañana he desayunado fuera.'),
    V('esta semana / este año', 'на этой неделе / в этом году', 'this week / this year', 'Este año he viajado mucho.'),
    V('ya', 'уже', 'already', 'Ya he terminado el informe.'),
    V('todavía no / aún no', 'ещё не', 'not yet', 'Todavía no he visto esa película.'),
    V('alguna vez', 'когда-нибудь (в жизни)', 'ever', '¿Has comido pulpo alguna vez?'),
    V('nunca', 'никогда', 'never', 'Nunca he estado en Cuba.'),
    V('últimamente', 'в последнее время', 'lately', 'Últimamente he dormido poco.'),
    V('hecho (hacer)', 'сделанный', 'done, made', '¿Qué has hecho hoy?'),
    V('dicho (decir)', 'сказанный', 'said', '¿Qué te ha dicho el médico?'),
    V('visto (ver)', 'увиденный', 'seen', 'He visto a tu hermano en el metro.'),
    V('escrito (escribir)', 'написанный', 'written', 'Ya he escrito el correo.'),
    V('vuelto (volver)', 'вернувшийся', 'returned', 'Papá todavía no ha vuelto.'),
    V('roto (romper)', 'сломанный', 'broken', '¡Ay! He roto un vaso.')
  ],
  rules: [
    R('Формула: haber + participio', 'Спрягается только <b>haber</b>: <i>he, has, ha, hemos, habéis, han</i>. Причастие неизменно: <b>-ar → -ado</b> (hablado), <b>-er/-ir → -ido</b> (comido, vivido). Ничего не ставится между haber и причастием: <i>Lo he visto</i>, <i>No he comido</i> — местоимения и no идут <b>перед</b> haber.', [
      ['Hoy hemos comido en casa de mis abuelos.', 'Сегодня мы обедали у бабушки с дедушкой.'],
      ['¿Has llamado a Laura? —No, todavía no la he llamado.', '—Ты звонил Лауре? —Нет, ещё не звонил.']
    ]),
    R('Неправильные причастия — запоминаем десятку', '<i>hacer → <b>hecho</b>, decir → <b>dicho</b>, ver → <b>visto</b>, escribir → <b>escrito</b>, poner → <b>puesto</b>, volver → <b>vuelto</b>, abrir → <b>abierto</b>, romper → <b>roto</b>, morir → <b>muerto</b>, descubrir → <b>descubierto</b></i>. Производные следуют за основой: <i>devolver → devuelto, describir → descrito, deshacer → deshecho</i>.', [
      ['¿Quién ha abierto la ventana? ¡Hace frío!', 'Кто открыл окно? Холодно!'],
      ['Todavía no hemos puesto la mesa.', 'Мы ещё не накрыли на стол.']
    ]),
    R('Когда perfecto: связь с настоящим и опыт', 'Используй perfecto: 1) с периодом, который <b>ещё не закончился</b>: <i>hoy, esta semana, este mes, este año</i>; 2) для <b>жизненного опыта</b> без даты: <i>alguna vez, nunca, tres veces</i>; 3) с <b>ya / todavía no</b>. Если есть конкретное законченное время (<i>ayer, el lunes pasado, en 2019</i>) — нужен indefinido (следующий урок).', [
      ['¿Has estado alguna vez en Argentina? —Sí, he estado dos veces.', '—Ты когда-нибудь был в Аргентине? —Да, дважды.'],
      ['Esta semana he trabajado muchísimo.', 'На этой неделе я очень много работал.']
    ])
  ],
  visual: SW('Pretérito perfecto: haber + participio', [
    ['📅 Сегодня', [['период не закончен', 'Hoy', 'indigo'], ['haber', 'he', 'violet'], ['participio', 'trabajado', 'emerald']], 'Hoy he trabajado ocho horas.', 'Сегодня я работал восемь часов.'],
    ['🌍 Опыт', [['haber', '¿Has', 'violet'], ['participio', 'estado', 'emerald'], ['когда-нибудь', 'alguna vez…?', 'amber']], '¿Has estado alguna vez en Perú?', 'Ты когда-нибудь был в Перу?'],
    ['✅ Уже', [['уже', 'Ya', 'sky'], ['haber', 'he', 'violet'], ['неправ.', 'hecho', 'rose']], 'Ya he hecho los deberes.', 'Я уже сделал домашнее задание.'],
    ['⏳ Ещё не', [['ещё не', 'Todavía no', 'amber'], ['haber', 'hemos', 'violet'], ['неправ.', 'visto', 'rose']], 'Todavía no hemos visto la nueva serie.', 'Мы ещё не смотрели новый сериал.']
  ]),
  dialogue: [
    D('Sofía', '¿Qué tal el día? ¿Qué has hecho?', 'Как день? Что ты делал?'),
    D('Diego', 'Uf, he tenido tres reuniones y todavía no he comido.', 'Уф, у меня было три совещания, и я ещё не обедал.'),
    D('Sofía', '¡Pobre! ¿Has probado alguna vez el restaurante peruano de la esquina?', 'Бедняга! Ты когда-нибудь пробовал перуанский ресторан на углу?'),
    D('Diego', 'No, nunca he comido comida peruana. ¡Vamos!', 'Нет, я никогда не ел перуанскую еду. Пошли!')
  ],
  mistakes: [
    X('He escribido un correo.', 'He escrito un correo.', 'Escribir имеет неправильное причастие: escrito.'),
    X('He lo visto.', 'Lo he visto.', 'Местоимение ставится перед haber, не между haber и причастием.'),
    X('Ayer he ido al cine.', 'Ayer fui al cine.', 'С законченным периодом (ayer) в Испании нужен indefinido.')
  ],
  media: MED('🍽️ После длинного рабочего дня', ['Shakira', 'Ciega, sordomuda', 'Ciega, sordomuda, tonta, torpe, testaruda, es todo lo que he sido.', 'Слепая, глухонемая, глупая, неуклюжая, упрямая — вот всё, чем я была.', '«He sido» — pretérito perfecto от ser: haber + participio sido!', 'Shakira Ciega sordomuda'], ['📋😮‍💨', 'Начальник: «¿Ya has terminado el informe?»', 'Я, открывая документ впервые: «Todavía no lo he terminado… del todo».', 'Начальник: «Уже закончил отчёт?» Я, впервые открывая файл: «Ещё не совсем…»']),
  summary: 'Ты строишь pretérito perfecto (haber + participio), знаешь 10 неправильных причастий и используешь его с hoy, esta semana, ya, todavía no, alguna vez, nunca.',
  ex: [
    C('«Сегодня я много работал» —', ['Hoy trabajé mucho.', 'Hoy he trabajado mucho.', 'Hoy he trabajo mucho.', 'Hoy ha trabajado yo mucho.'], 1, 'Hoy (период не закончен) → perfecto: he trabajado.'),
    C('Причастие от HACER —', ['hacido', 'hecho', 'hacho', 'hizo'], 1, 'Hacer → hecho (неправильное).'),
    C('«Ты когда-нибудь был в Мексике?» —', ['¿Estuviste nunca en México?', '¿Has estado alguna vez en México?', '¿Has sido alguna vez México?', '¿Estás alguna vez en México?'], 1, 'Опыт → perfecto + alguna vez.'),
    L('Todavía no he hecho la maleta y el avión sale a las seis.', 'Прослушай. Какая проблема у говорящего?', ['Он уже собрал чемодан', 'Он ещё не собрал чемодан', 'Он опоздал на самолёт', 'Он потерял чемодан'], 1, 'Todavía no he hecho la maleta — ещё не собрал чемодан.'),
    C('Где местоимение стоит правильно?', ['He lo comprado.', 'Lo he comprado.', 'He comprádolo.', 'Lo comprado he.'], 1, 'Местоимение — перед haber.'),
    C('Причастие от VOLVER —', ['volvido', 'vuelto', 'volto', 'volvió'], 1, 'Volver → vuelto.'),
    T('Напиши: «Я никогда не был в Кубе / на Кубе» (Nunca he…).', 'Nunca + he + estado + en Cuba', 'Nunca he estado en Cuba', ['nunca he estado en cuba.', 'yo nunca he estado en cuba'], 'Nunca + perfecto для опыта.'),
    C('Какой маркер требует perfecto (в Испании)?', ['ayer', 'el año pasado', 'esta semana', 'en 2010'], 2, 'Esta semana — период ещё длится.'),
    O('Собери: «Кто открыл окно?»', '¿Quién ha abierto la ventana?', 'Abrir → abierto.'),
    C('«Что тебе сказал врач?» —', ['¿Qué te ha decido el médico?', '¿Qué te ha dicho el médico?', '¿Qué te has dicho el médico?', '¿Qué te ha dicto el médico?'], 1, 'Decir → dicho; el médico → ha.'),
    M('Соедини инфинитив и причастие', [['poner', 'puesto'], ['ver', 'visto'], ['romper', 'roto'], ['escribir', 'escrito'], ['abrir', 'abierto']], 'Неправильные причастия — основа для perfecto.'),
    C('«Мы уже поужинали» —', ['Ya hemos cenado.', 'Ya habemos cenado.', 'Ya hemos cenada.', 'Hemos ya cenado.'], 0, 'Nosotros → hemos; причастие не меняется; ya — перед глаголом.')
  ]
}),
lesson({
  id: 'a2m5l2', type: 'grammar', title: 'Pretérito indefinido: неправильные глаголы и рассказ о прошлом', time: '24 мин',
  goal: 'Рассказывать о законченных событиях в прошлом с неправильными формами indefinido: fui, tuve, estuve, hice, pude, puse, vine, dije, quise.',
  intro: 'На A1 ты освоил правильный <b>indefinido</b> (hablé, comí, viví). Теперь главное — <b>неправильные</b>: у них особая основа и окончания <b>без ударения</b>: <i>-e, -iste, -o, -imos, -isteis, -ieron</i>. <b>tener → tuv-</b>, <b>estar → estuv-</b>, <b>poder → pud-</b>, <b>poner → pus-</b>, <b>saber → sup-</b>, <b>hacer → hic-</b> (hizo!), <b>querer → quis-</b>, <b>venir → vin-</b>, <b>decir → dij-</b> (dijeron!). А <b>ser</b> и <b>ir</b> совпадают: <i>fui, fuiste, fue…</i>',
  vocab: [
    V('ayer / anteayer', 'вчера / позавчера', 'yesterday / the day before yesterday', 'Anteayer fui al dentista.'),
    V('anoche', 'вчера вечером', 'last night', 'Anoche estuve en casa de Marta.'),
    V('el año pasado', 'в прошлом году', 'last year', 'El año pasado tuve mucho trabajo.'),
    V('hace dos días', 'два дня назад', 'two days ago', 'Hace dos días vino mi madre.'),
    V('en 2019', 'в 2019 году', 'in 2019', 'En 2019 hice un viaje a Chile.'),
    V('tuve (tener)', 'у меня было', 'I had', 'Ayer tuve un examen.'),
    V('estuve (estar)', 'я был (находился)', 'I was', 'Estuve dos semanas en Italia.'),
    V('hice / hizo (hacer)', 'я сделал / он сделал', 'I did / he did', '¿Qué hiciste el fin de semana?'),
    V('pude (poder)', 'я смог', 'I could, managed', 'No pude dormir en toda la noche.'),
    V('vine (venir)', 'я пришёл', 'I came', 'Vine a España hace tres años.'),
    V('dije / dijeron (decir)', 'я сказал / они сказали', 'I said / they said', 'Me dijeron que no.'),
    V('quise (querer)', 'я хотел (и попытался)', 'I wanted, tried', 'Quise llamarte, pero no tenía batería.'),
    V('de repente', 'вдруг', 'suddenly', 'De repente empezó a llover.'),
    V('luego / después', 'потом / после', 'then / afterwards', 'Luego fuimos a cenar.')
  ],
  rules: [
    R('Неправильная основа + окончания без ударения', 'Группа «сильных» глаголов получает новую основу и окончания <b>-e, -iste, -o, -imos, -isteis, -ieron</b> без письменного ударения: <i>tener → <b>tuve</b>, tuviste, tuvo, tuvimos, tuvisteis, tuvieron</i>. Так же: <i>estar → estuve, poder → pude, poner → puse, saber → supe, haber → hubo, hacer → hice (él <b>hizo</b>), querer → quise, venir → vine</i>.', [
      ['El sábado tuvimos una fiesta y vinieron todos mis amigos.', 'В субботу у нас была вечеринка, и пришли все мои друзья.'],
      ['¿Qué hiciste anoche? —Nada, estuve en casa.', '—Что ты делал вчера вечером? —Ничего, был дома.']
    ]),
    R('Основа на -j: dijeron, trajeron', 'Если основа заканчивается на <b>-j</b> (<i>decir → dij-, traer → traj-, conducir → conduj-, traducir → traduj-</i>), в 3-м лице мн. числа <b>-eron</b> вместо -ieron: <i>dijeron, trajeron, condujeron</i>. А <b>ser / ir</b> полностью совпадают: <i>fui, fuiste, fue, fuimos, fuisteis, fueron</i> — значение понятно из контекста. <b>Dar</b>: <i>di, diste, dio</i>.', [
      ['Mis padres me dijeron que fue una boda preciosa.', 'Родители сказали мне, что свадьба была чудесной.'],
      ['Fuimos a la playa y fue un día increíble.', 'Мы поехали на пляж, и это был невероятный день.']
    ]),
    R('Рассказ о прошлом: связки и маркеры', 'Indefinido — для <b>законченных</b> событий с конкретным временем: <i>ayer, anoche, el lunes, la semana pasada, el año pasado, hace dos años, en 2018</i>. Связки для рассказа: <i>primero → luego / después → más tarde → al final</i>; <i>de repente</i> (вдруг). Каждое событие — шаг вперёд в истории.', [
      ['Primero fuimos al museo, luego comimos tapas y al final vimos el atardecer.', 'Сначала мы пошли в музей, потом ели тапас, а в конце смотрели закат.'],
      ['Hace dos años vine a vivir a Valencia.', 'Два года назад я переехал жить в Валенсию.']
    ])
  ],
  visual: SW('Сильные глаголы indefinido', [
    ['TUV-', [['tener', 'tuv-', 'indigo'], ['окончание', '-e / -o / -ieron', 'sky']], 'Ayer tuve un día horrible.', 'Вчера у меня был ужасный день.'],
    ['HIC- / HIZ-', [['hacer', 'hic- / hiz-', 'violet'], ['él', 'hizo', 'rose']], '¿Qué hizo tu hermano en verano?', 'Что делал твой брат летом?'],
    ['DIJ- → -ERON', [['decir', 'dij-', 'amber'], ['ellos', '-eron!', 'rose']], 'Me dijeron que el examen fue fácil.', 'Мне сказали, что экзамен был лёгким.'],
    ['FUI = ser / ir', [['ser/ir', 'fui · fue · fueron', 'emerald']], 'Fui a Granada y fue maravilloso.', 'Я съездил в Гранаду, и это было чудесно.']
  ]),
  dialogue: [
    D('Andrés', '¿Qué hiciste el fin de semana?', 'Что ты делала на выходных?'),
    D('Marta', 'Fui a Toledo con mi novio. Estuvimos dos días allí.', 'Ездила в Толедо с парнем. Мы были там два дня.'),
    D('Andrés', '¡Qué bien! ¿Y pudisteis ver la catedral?', 'Здорово! И вы смогли посмотреть собор?'),
    D('Marta', 'Sí, pero de repente empezó a llover y tuvimos que volver al hotel.', 'Да, но вдруг пошёл дождь, и нам пришлось вернуться в отель.')
  ],
  mistakes: [
    X('Ayer tení un examen.', 'Ayer tuve un examen.', 'Tener в indefinido — неправильный: tuve.'),
    X('Él hació la cena.', 'Él hizo la cena.', 'Hacer в 3-м лице: hizo (c → z, чтобы сохранить звук).'),
    X('Ellos dijieron la verdad.', 'Ellos dijeron la verdad.', 'После основы на -j окончание -eron: dijeron, trajeron.')
  ],
  media: MED('🏰 Выходные в Толедо', ['Carlos Gardel', 'Volver', 'Volver, con la frente marchita, las nieves del tiempo platearon mi sien.', 'Вернуться с увядшим лбом — снега времени посеребрили мои виски.', '«Platearon» — indefinido (ellos): законченное действие времени над человеком.', 'Carlos Gardel Volver'], ['🤯📚', 'Испанский: «Ser и ir — это разные глаголы».', 'Также испанский в indefinido: «Fui. Fui. Догадайся сам».', 'Испанский: «Ser и ir — разные глаголы». Тот же испанский в indefinido: «Fui. Fui. Догадайся сам».']),
  summary: 'Ты используешь неправильный indefinido (tuve, estuve, hice/hizo, pude, puse, vine, dije/dijeron, quise, fui) и строишь связный рассказ о прошлом с маркерами и связками.',
  ex: [
    C('«Вчера у меня был экзамен» —', ['Ayer tení un examen.', 'Ayer tuve un examen.', 'Ayer he tenido un examen.', 'Ayer tuvé un examen.'], 1, 'Tener → tuve (без ударения).'),
    C('Hacer, él/ella —', ['hació', 'hizo', 'hico', 'hizó'], 1, 'Hacer → hizo.'),
    C('«Они мне сказали правду» —', ['Me dijieron la verdad.', 'Me dijeron la verdad.', 'Me decieron la verdad.', 'Me dijon la verdad.'], 1, 'Основа dij- + -eron.'),
    L('El verano pasado estuvimos en Galicia y fuimos a Santiago en bicicleta.', 'Прослушай. Что сделали говорящие прошлым летом?', ['Жили в Сантьяго весь год', 'Были в Галисии и доехали до Сантьяго на велосипеде', 'Ездили в Галисию на машине', 'Планируют поехать в Сантьяго'], 1, 'Estuvimos en Galicia, fuimos a Santiago en bicicleta.'),
    C('«Fui al cine» — какой глагол здесь?', ['ser', 'ir', 'estar', 'hacer'], 1, 'Fui + a + место = ir. Fui profesor = ser.'),
    C('«Я не смог прийти» —', ['No pude venir.', 'No podí venir.', 'No puedí venir.', 'No pudé venir.'], 0, 'Poder → pude.'),
    T('Напиши indefinido глагола ESTAR для «nosotros».', 'estuv- + imos', 'estuvimos', ['estuvimos.'], 'Estar → estuvimos.'),
    C('Какой маркер требует indefinido?', ['hoy', 'esta semana', 'hace tres años', 'alguna vez'], 2, 'Hace tres años — законченный момент в прошлом.'),
    O('Собери: «Что ты делал на выходных?»', '¿Qué hiciste el fin de semana?', 'Hacer, tú → hiciste.'),
    C('«Вдруг пошёл дождь» —', ['De repente empezó a llover.', 'De repente empezaba llover.', 'De pronto ha empezado llover.', 'Repente empezó llover.'], 0, 'De repente + indefinido: внезапное событие.'),
    M('Соедини инфинитив и форму «yo» в indefinido', [['poner', 'puse'], ['saber', 'supe'], ['venir', 'vine'], ['querer', 'quise'], ['traer', 'traje']], 'Сильные основы indefinido.'),
    C('«Мои родители приехали вчера» —', ['Mis padres vinieron ayer.', 'Mis padres venieron ayer.', 'Mis padres vinaron ayer.', 'Mis padres han venido ayer.'], 0, 'Venir → vinieron.')
  ]
}),
{
  upgrade: 'a2u1l1', time: '22 мин',
  vocab: [
    V('de pequeño/a', 'в детстве', 'as a child', 'De pequeña vivía con mis abuelos.'),
    V('antes', 'раньше', 'before, used to', 'Antes fumaba, pero ahora no.'),
    V('normalmente', 'обычно', 'usually', 'Normalmente cenábamos a las diez.'),
    V('a menudo', 'часто', 'often', 'Íbamos a la playa a menudo.'),
    V('iba (ir)', 'я ходил / ездил (бывало)', 'I used to go', 'Iba al colegio andando.'),
    V('veía (ver)', 'я смотрел / видел (бывало)', 'I used to watch', 'Veía dibujos animados cada tarde.'),
    V('hacía buen tiempo', 'была хорошая погода', 'the weather was nice', 'Hacía sol y hacía calor.'),
    V('tenía … años', 'мне было … лет', 'I was … years old', 'Cuando tenía diez años, aprendí a nadar.'),
    V('el pueblo', 'деревня, городок', 'village, small town', 'En el pueblo todo el mundo se conocía.')
  ],
  rules: [
    R('Когда Imperfecto: 5 функций', '1) <b>Привычки в прошлом</b>: <i>Antes iba al gimnasio todos los días</i>. 2) <b>Описание</b> людей, мест, вещей: <i>Mi abuela era alta y tenía el pelo blanco</i>. 3) <b>Возраст и время</b>: <i>Tenía ocho años. Eran las tres</i>. 4) <b>Погода и обстановка</b>: <i>Hacía frío y llovía</i>. 5) <b>Действие в процессе</b> (фон): <i>Mientras yo leía, él cocinaba</i>.', [
      ['Mi abuelo era pescador y tenía un barco pequeño.', 'Мой дедушка был рыбаком, и у него была маленькая лодка.'],
      ['Eran las once de la noche y hacía mucho frío.', 'Было одиннадцать вечера, и было очень холодно.']
    ]),
    R('Antes vs ahora — сравнение прошлого и настоящего', 'Классическая модель A2: <b>Antes + imperfecto</b>, <b>ahora + presente</b>: <i>Antes vivía en un pueblo, ahora vivo en la ciudad</i>. Слова-маркеры imperfecto: <i>antes, de pequeño, de joven, cuando era niño, siempre, normalmente, todos los días, a menudo, a veces</i>.', [
      ['Antes no me gustaba la verdura, pero ahora me encanta.', 'Раньше я не любил овощи, а теперь обожаю.'],
      ['De joven, mi madre tocaba la guitarra en un grupo.', 'В молодости мама играла на гитаре в группе.']
    ])
  ],
  media: MED('🚲 Воспоминания о детстве и летних каникулах', ['Canción tradicional mexicana', 'Las mañanitas', 'Estas son las mañanitas que cantaba el rey David.', 'Вот «утренние песенки», которые пел царь Давид.', '«Cantaba» — imperfecto: так «бывало, пел» — повторяющееся действие в прошлом!', 'Las mañanitas'], ['📼🚲', 'Испанская грамматика обычно: 47 неправильных глаголов.', 'Imperfecto всего с ТРЕМЯ исключениями (era, iba, veía): «De nada, descansa hoy».', 'Обычно испанская грамматика: 47 исключений. Imperfecto всего с тремя (era, iba, veía): «Не благодари, отдохни сегодня!»']),
  ex: [
    C('«Раньше я жил в деревне, а теперь в городе» —', ['Antes vivía en un pueblo, ahora vivo en la ciudad.', 'Antes viví en un pueblo, ahora vivía en la ciudad.', 'Antes vivo en un pueblo, ahora viví en la ciudad.', 'Antes he vivido en un pueblo, ahora vivo ciudad.'], 0, 'Antes + imperfecto, ahora + presente.'),
    C('Imperfecto от IR, yo —', ['iba', 'fui', 'voy', 'iría'], 0, 'Ir — один из трёх неправильных: iba.'),
    C('«Было три часа» —', ['Fueron las tres.', 'Eran las tres.', 'Estaban las tres.', 'Son las tres.'], 1, 'Время в прошлом — imperfecto: eran las tres.'),
    C('Какая функция у imperfecto в «Mi abuela era muy simpática»?', ['Внезапное событие', 'Описание человека', 'Будущее действие', 'Приказ'], 1, 'Описание людей — imperfecto.'),
    C('«Когда мне было десять лет…» —', ['Cuando tuve diez años…', 'Cuando tenía diez años…', 'Cuando era diez años…', 'Cuando tengo diez años…'], 1, 'Возраст в прошлом — tenía.'),
    L('De pequeño, mi hermano y yo veíamos los dibujos animados todas las tardes después del colegio.', 'Прослушай. Что делали братья в детстве?', ['Каждый день после школы смотрели мультфильмы', 'Один раз посмотрели мультфильм', 'Рисовали после школы', 'Ходили в кино по выходным'], 0, 'Veíamos… todas las tardes — привычка в прошлом.'),
    T('Напиши imperfecto глагола SER для «yo».', 'одно из трёх исключений', 'era', ['era.'], 'Ser → era, eras, era, éramos, erais, eran.'),
    O('Собери: «Было холодно и шёл дождь»', 'Hacía frío y llovía', 'Погода как фон — imperfecto.'),
    M('Соедини инфинитив с формой imperfecto (yo)', [['ser', 'era'], ['ir', 'iba'], ['ver', 'veía'], ['tener', 'tenía'], ['estar', 'estaba']], 'Только ser, ir, ver — неправильные; остальные по правилу.')
  ]
}
];
