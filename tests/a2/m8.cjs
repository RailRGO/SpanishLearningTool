const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
{
  upgrade: 'a2u4l1', time: '22 мин', title: 'Сравнение: más/menos… que, tan… como, tanto como, el más…',
  goal: 'Сравнивать людей, предметы, места и ситуации: больше/меньше, такой же, столько же, самый; использовать mejor, peor, mayor, menor и -ísimo.',
  vocab: [
    V('mejor / peor', 'лучше / хуже', 'better / worse', 'Este café es mejor que el otro.'),
    V('mayor / menor', 'старше / младше', 'older / younger', 'Mi hermana es mayor que yo.'),
    V('tanto/a/os/as … como', 'столько же … сколько', 'as much/many … as', 'Tengo tantos libros como tú.'),
    V('tanto como', 'так же много, как', 'as much as', 'Trabajo tanto como mi jefe.'),
    V('igual de … que', 'такой же … как', 'just as … as', 'Es igual de caro que el otro.'),
    V('el / la más … de', 'самый … из / в', 'the most … in', 'Es la ciudad más bonita de España.'),
    V('-ísimo/a', 'очень-очень (абсолютная степень)', 'extremely', 'La película es buenísima.'),
    V('barato / caro', 'дешёвый / дорогой', 'cheap / expensive', 'El tren es más barato que el avión.'),
    V('tranquilo / ruidoso', 'спокойный / шумный', 'quiet / noisy', 'Mi barrio es más tranquilo que el centro.')
  ],
  rules: [
    R('Неправильные сравнения и -ísimo', '<b>bueno → mejor</b>, <b>malo → peor</b>, <b>grande (возраст) → mayor</b>, <b>pequeño (возраст) → menor</b>. Нельзя «más bueno» в значении качества: <i>Este vino es <b>mejor</b></i>. Абсолютная степень: <b>-ísimo</b>: <i>caro → carísimo, fácil → facilísimo, rico → riquísimo, largo → larguísimo</i>. Превосходная: <b>el/la/los/las + más + прил. + de</b>: <i>el edificio más alto <b>de</b> la ciudad</i> (не «en»!).', [
      ['Mi hermano es dos años menor que yo, pero es mucho más alto.', 'Мой брат на два года младше меня, но гораздо выше.'],
      ['Es el mejor restaurante de la ciudad y la comida está riquísima.', 'Это лучший ресторан в городе, и еда очень вкусная.']
    ]),
    R('Равенство: tan / tanto / igual de', 'С прилагательным или наречием — <b>tan … como</b>: <i>tan alto como</i>. С существительным — <b>tanto/a/os/as … como</b> (согласуется!): <i>tanta paciencia como, tantos amigos como</i>. С глаголом — <b>verbo + tanto como</b>: <i>Duermo tanto como tú</i>. Разговорное: <b>igual de + прил. + que</b>: <i>Es igual de caro que el otro</i>.', [
      ['Madrid no es tan grande como Londres, pero tiene tantos museos como París.', 'Мадрид не такой большой, как Лондон, но в нём столько же музеев, сколько в Париже.'],
      ['Mi hijo come tanto como yo.', 'Мой сын ест столько же, сколько я.']
    ])
  ],
  media: MED('🏙️ Какой город выбрать для жизни?', ['Nino Bravo', 'Libre', 'Libre, como el sol cuando amanece, yo soy libre como el mar.', 'Свободный, как солнце на рассвете, я свободен, как море.', '«Libre como el mar» — сравнение через como: «такой же…, как…»!', 'Nino Bravo Libre'], ['🏆🍕', 'Испанец о своём городе: «Es la ciudad más bonita del mundo».', 'Испанец о городе соседа: «Bueno… no es tan bonita como la mía, ¿eh?»', 'Испанец о своём городе: «Самый красивый в мире». О городе соседа: «Ну… не такой красивый, как мой, да?»']),
  ex: [
    C('«Этот ресторан лучше, чем тот» —', ['Este restaurante es más bueno que ese.', 'Este restaurante es mejor que ese.', 'Este restaurante es más mejor que ese.', 'Este restaurante es tan mejor como ese.'], 1, 'Bueno → mejor.'),
    C('«Моя сестра старше меня» —', ['Mi hermana es más vieja de mí.', 'Mi hermana es mayor que yo.', 'Mi hermana es mayor de yo.', 'Mi hermana es más mayor que mí.'], 1, 'Возраст — mayor que yo.'),
    C('«У меня столько же друзей, сколько у тебя» —', ['Tengo tan amigos como tú.', 'Tengo tantos amigos como tú.', 'Tengo tanto amigos que tú.', 'Tengo tantas amigos como tú.'], 1, 'С существительным: tantos (м. р. мн. ч.).'),
    C('«Самый высокий дом в городе» —', ['el edificio más alto en la ciudad', 'el edificio más alto de la ciudad', 'el edificio alto más de la ciudad', 'el más edificio alto de la ciudad'], 1, 'Превосходная степень + de.'),
    C('Абсолютная степень от FÁCIL —', ['facílisimo', 'facilísimo', 'muy fácilísimo', 'fácilsimo'], 1, 'Fácil → facilísimo.'),
    L('El piso del centro es más caro, pero el del barrio es igual de grande y mucho más tranquilo.', 'Прослушай. Чем лучше квартира в районе?', ['Она больше и дороже', 'Такая же большая, но гораздо спокойнее', 'Она в центре', 'Она меньше и шумнее'], 1, 'Igual de grande y mucho más tranquilo.'),
    T('Напиши: «Я работаю столько же, сколько ты» (Trabajo…).', 'verbo + tanto como', 'Trabajo tanto como tú', ['trabajo tanto como tu', 'yo trabajo tanto como tú'], 'С глаголом — tanto como (неизменяемое).'),
    O('Собери: «Поезд дешевле, чем самолёт»', 'El tren es más barato que el avión', 'Más + прил. + que.'),
    M('Соедини прилагательное и его сравнительную форму', [['bueno', 'mejor'], ['malo', 'peor'], ['joven (возраст)', 'menor'], ['viejo (возраст)', 'mayor']], 'Четыре неправильных сравнения.')
  ]
},
{
  upgrade: 'a2u3l1', time: '20 мин',
  vocab: [
    V('por la tarde / por la noche', 'днём / ночью (время суток)', 'in the afternoon / at night', 'Estudio por la noche.'),
    V('pasear por', 'гулять по', 'to walk around', 'Paseamos por el centro.'),
    V('por teléfono / por correo', 'по телефону / по почте', 'by phone / by email', 'Te lo mando por correo.'),
    V('gracias por', 'спасибо за', 'thanks for', 'Gracias por todo.'),
    V('para + inf.', 'чтобы', 'in order to', 'Estudio para trabajar en España.'),
    V('para mí', 'для меня; по-моему', 'for me; in my opinion', 'Para mí, es demasiado caro.'),
    V('por eso', 'поэтому', 'that\'s why', 'Llovía, por eso no salimos.'),
    V('por fin', 'наконец-то', 'finally', '¡Por fin es viernes!'),
    V('por ciento', 'процент', 'percent', 'Un diez por ciento de descuento.')
  ],
  rules: [
    R('PARA: цель, получатель, срок, мнение, направление', '<b>Para</b> смотрит «вперёд», к цели: <b>цель</b> (<i>para aprender</i>), <b>получатель</b> (<i>un regalo para ti</i>), <b>срок</b> (<i>para el lunes</i>), <b>направление</b> (<i>el tren para Sevilla</i>), <b>мнение</b> (<i>para mí</i>), <b>назначение предмета</b> (<i>una taza para el café</i>).', [
      ['Necesito el informe para el viernes.', 'Мне нужен отчёт к пятнице.'],
      ['Ahorro para comprarme una moto.', 'Я коплю, чтобы купить себе мотоцикл.']
    ]),
    R('POR: причина, обмен, средство, путь, время суток', '<b>Por</b> смотрит «назад», на причину и путь: <b>причина</b> (<i>gracias por tu ayuda, por la lluvia</i>), <b>обмен / цена</b> (<i>lo compré por 20 euros</i>), <b>средство</b> (<i>por teléfono, por correo</i>), <b>движение через / по</b> (<i>paseo por el parque</i>), <b>время суток</b> (<i>por la mañana</i>). Выражения: <i>por eso, por fin, por favor, por ejemplo, por supuesto</i>.', [
      ['Compré esta chaqueta por treinta euros en las rebajas.', 'Я купил эту куртку за тридцать евро на распродаже.'],
      ['Llamé a mi madre por teléfono para felicitarla.', 'Я позвонил маме по телефону, чтобы поздравить её.']
    ])
  ],
  ex: [
    C('«Я купил это за 10 евро» —', ['Lo compré para diez euros.', 'Lo compré por diez euros.', 'Lo compré de diez euros.', 'Lo compré en diez euros.'], 1, 'Цена/обмен — por.'),
    C('«Я учу испанский, чтобы работать в Испании» —', ['Estudio español por trabajar en España.', 'Estudio español para trabajar en España.', 'Estudio español a trabajar en España.', 'Estudio español de trabajar en España.'], 1, 'Цель — para + инфинитив.'),
    C('«Мы гуляли по парку» —', ['Paseamos para el parque.', 'Paseamos por el parque.', 'Paseamos en por el parque.', 'Paseamos a el parque.'], 1, 'Движение по/через — por.'),
    C('«Поезд на Валенсию» —', ['el tren por Valencia', 'el tren para Valencia', 'el tren de Valencia para', 'el tren en Valencia'], 1, 'Направление (пункт назначения) — para.'),
    C('«Шёл дождь, поэтому мы не вышли» —', ['Llovía, para eso no salimos.', 'Llovía, por eso no salimos.', 'Llovía, por qué no salimos.', 'Llovía, porque eso no salimos.'], 1, 'Por eso — поэтому.'),
    L('Gracias por el regalo. Es para mi colección y por fin la tengo completa.', 'Прослушай. За что благодарит говорящий?', ['За помощь с переездом', 'За подарок, который дополнил коллекцию', 'За деньги', 'За приглашение'], 1, 'Gracias por el regalo… por fin la tengo completa.'),
    T('Вставь предлог: «Te lo envío ___ correo electrónico».', 'средство связи', 'por', ['por.'], 'Средство — por.'),
    O('Собери: «Этот подарок для твоей мамы»', 'Este regalo es para tu madre', 'Получатель — para.'),
    M('Соедини фразу с функцией предлога', [['por la mañana', 'время суток'], ['para el lunes', 'срок'], ['por la lluvia', 'причина'], ['para ti', 'получатель'], ['por teléfono', 'средство']], 'Por — причина и путь; para — цель и адресат.')
  ]
}
];
