const { V, C, T, O, M, L, R, D, X, SW, CT, MED, lesson } = require('./lib.cjs');
module.exports = [
lesson({
  id: 'a2m2l1', type: 'grammar', title: 'SER и ESTAR: расширенные случаи и смена смысла', time: '22 мин',
  goal: 'Уверенно выбирать ser или estar в новых ситуациях: события, результаты, estar de…, и прилагательные, меняющие смысл.',
  intro: 'На A1 ты выучил базу: <b>ser</b> — суть (кто, какой, откуда), <b>estar</b> — состояние и место. На A2 добавляем: <b>ser</b> для <i>мероприятий</i> (<i>la fiesta es en mi casa</i>), <b>estar de + сущ.</b> (<i>estar de vacaciones, de pie, de buen humor</i>), <b>estar + participio</b> для результата (<i>la puerta está cerrada</i>) и прилагательные, которые <b>меняют смысл</b>: <i>ser listo</i> (умный) ≠ <i>estar listo</i> (готов).',
  vocab: [
    V('ser listo / estar listo', 'быть умным / быть готовым', 'to be clever / to be ready', '¿Estás listo? Nos vamos.'),
    V('ser aburrido / estar aburrido', 'быть скучным / скучать', 'to be boring / to be bored', 'La película es aburrida y yo estoy aburrido.'),
    V('ser rico / estar rico', 'быть богатым / быть вкусным', 'to be rich / to taste good', '¡La paella está riquísima!'),
    V('ser malo / estar malo', 'быть плохим / болеть, быть испорченным', 'to be bad / to be ill', 'Hoy no voy, estoy malo.'),
    V('ser abierto / estar abierto', 'быть открытым (характер) / быть открытым (о двери, магазине)', 'open-minded / open', 'Ana es muy abierta. La tienda está abierta.'),
    V('estar de vacaciones', 'быть в отпуске', 'to be on holiday', 'En agosto todo el mundo está de vacaciones.'),
    V('estar de buen / mal humor', 'быть в хорошем / плохом настроении', 'to be in a good / bad mood', 'Mi jefe está de mal humor hoy.'),
    V('estar de pie', 'стоять', 'to be standing', 'Llevo dos horas de pie.'),
    V('estar de acuerdo', 'быть согласным', 'to agree', 'Estoy de acuerdo contigo.'),
    V('estar embarazada', 'быть беременной', 'to be pregnant', 'Mi hermana está embarazada de cinco meses.'),
    V('estar roto/a', 'быть сломанным', 'to be broken', 'El ascensor está roto otra vez.'),
    V('ser + lugar (evento)', 'проходить где-то (о мероприятии)', 'to take place', 'El concierto es en el estadio.'),
    V('estar muerto de…', 'умирать от… (усталости, голода)', 'to be dying of…', 'Estoy muerto de hambre.')
  ],
  rules: [
    R('Где событие — SER, где предмет — ESTAR', 'Местоположение <b>предмета или человека</b> — <b>estar</b>: <i>el museo está en el centro</i>. Но место и время <b>мероприятия</b> (fiesta, concierto, reunión, boda, examen) — <b>ser</b>: <i>la boda es en Sevilla, el examen es a las diez</i>. Подсказка: если можно заменить на «проходит / состоится» — бери ser.', [
      ['La reunión es en la sala tres, no en mi despacho.', 'Встреча проходит в зале три, не в моём кабинете.'],
      ['Mi despacho está en la segunda planta.', 'Мой кабинет находится на втором этаже.']
    ]),
    R('Прилагательные-«оборотни»: смысл меняется', 'С <b>ser</b> прилагательное описывает характер или постоянное свойство, с <b>estar</b> — состояние сейчас: <i>ser listo</i> — умный / <i>estar listo</i> — готов; <i>ser aburrido</i> — скучный / <i>estar aburrido</i> — скучать; <i>ser rico</i> — богатый / <i>estar rico</i> — вкусный; <i>ser malo</i> — плохой / <i>estar malo</i> — больной; <i>ser verde</i> — зелёный / <i>estar verde</i> — незрелый, «зелёный» в чём-то.', [
      ['Mi primo es muy listo, pero nunca está listo a tiempo.', 'Мой кузен очень умный, но никогда не бывает готов вовремя.'],
      ['Este profesor no es aburrido, pero hoy los alumnos están aburridos.', 'Этот преподаватель не скучный, но сегодня ученики скучают.']
    ]),
    R('ESTAR de… и ESTAR + participio (результат)', '<b>Estar de + существительное</b> — временная ситуация или роль: <i>estar de vacaciones, de viaje, de pie, de buen humor, de camarero</i> (временно работать официантом). <b>Estar + participio</b> описывает результат действия и согласуется в роде и числе: <i>la ventana está abierta, las tiendas están cerradas, el ordenador está roto</i>.', [
      ['Este verano estoy de camarero en un hotel de Málaga.', 'Этим летом я работаю официантом в отеле в Малаге.'],
      ['Las tiendas están cerradas los domingos.', 'По воскресеньям магазины закрыты.']
    ])
  ],
  visual: CT('Одно прилагательное — два смысла', [
    ['SER = характер', 'Pablo es listo', 'Постоянное качество: умный, сообразительный', 'Pablo es muy listo: aprende todo rápido.', 'Пабло очень умный: всё схватывает быстро.'],
    ['ESTAR = состояние', 'Pablo está listo', 'Состояние сейчас: готов к выходу', 'Pablo ya está listo para salir.', 'Пабло уже готов выходить.'],
    ['SER = событие', 'La fiesta es en casa', 'Мероприятие «проходит» — всегда SER', 'La fiesta es en casa de Marta a las diez.', 'Вечеринка — у Марты дома в десять.']
  ]),
  dialogue: [
    D('Carmen', '¿Estás lista? La cena es a las nueve en casa de mis padres.', 'Ты готова? Ужин в девять у моих родителей.'),
    D('Sara', 'Casi. Oye, ¿tu padre está de buen humor hoy?', 'Почти. Слушай, твой папа сегодня в хорошем настроении?'),
    D('Carmen', 'Sí, tranquila. Es muy simpático y la comida de mi madre siempre está riquísima.', 'Да, не волнуйся. Он очень милый, а еда у моей мамы всегда очень вкусная.'),
    D('Sara', '¡Perfecto, porque estoy muerta de hambre!', 'Отлично, потому что я умираю с голоду!')
  ],
  mistakes: [
    X('La fiesta está en mi casa.', 'La fiesta es en mi casa.', 'Мероприятия «проходят» — для них используется ser.'),
    X('La sopa es muy rica hoy.', 'La sopa está muy rica hoy.', 'Вкус конкретного блюда — это впечатление сейчас: estar rico.'),
    X('Soy de acuerdo contigo.', 'Estoy de acuerdo contigo.', 'Быть согласным — всегда estar de acuerdo.')
  ],
  media: MED('🍽️ Ужин у родителей', ['Juanes', 'La camisa negra', 'Tengo la camisa negra, hoy mi amor está de luto.', 'На мне чёрная рубашка, сегодня моя любовь в трауре.', '«Está de luto» — классическая конструкция estar de + состояние: временная ситуация!', 'Juanes La camisa negra'], ['🥘🤑', 'Студент A1: «¡La paella es rica!»', 'Паэлья: «Я не богатая, я ВКУСНАЯ. Estoy rica, amigo».', 'Студент A1: «Паэлья богатая!» Паэлья: «Я не богатая — я ВКУСНАЯ!»']),
  summary: 'Ты различаешь ser и estar в продвинутых случаях: события (ser), estar de…, результаты (estar + participio) и прилагательные, меняющие смысл.',
  ex: [
    C('«Концерт проходит на стадионе» —', ['El concierto está en el estadio.', 'El concierto es en el estadio.', 'El concierto hay en el estadio.', 'El concierto tiene en el estadio.'], 1, 'Мероприятие — ser: el concierto es en…'),
    C('«Я готов!» —', ['¡Soy listo!', '¡Estoy listo!', '¡Tengo listo!', '¡Hay listo!'], 1, 'Готовность — состояние: estar listo. «Soy listo» = я умный.'),
    C('Что значит «Mi abuela está mala»?', ['Моя бабушка злая', 'Моя бабушка болеет', 'Моя бабушка плохо готовит', 'Моя бабушка старая'], 1, 'Estar malo/a — болеть, плохо себя чувствовать.'),
    L('Lo siento, este mes no puedo, estoy de viaje por trabajo en México.', 'Прослушай. Почему человек не может?', ['Он болеет', 'Он в командировке', 'Он в отпуске на пляже', 'Он работает официантом'], 1, 'Estar de viaje por trabajo — быть в командировке.'),
    C('Выбери: «Las ventanas ___ abiertas».', ['son', 'están', 'es', 'está'], 1, 'Результат действия: estar + participio, согласование: están abiertas.'),
    C('«Этот фильм скучный» —', ['Esta película está aburrida.', 'Esta película es aburrida.', 'Esta película tiene aburrida.', 'Esta película aburre es.'], 1, 'Свойство фильма — ser aburrido. Estar aburrido = скучать.'),
    T('Напиши по-испански: «Я согласна с тобой».', 'estar de acuerdo con + ti → contigo', 'Estoy de acuerdo contigo', ['estoy de acuerdo contigo.', 'yo estoy de acuerdo contigo'], 'Con + ti сливается в contigo.'),
    C('«Эти бананы ещё зелёные (неспелые)» —', ['Estos plátanos todavía son verdes.', 'Estos plátanos todavía están verdes.', 'Estos plátanos todavía hay verdes.', 'Estos plátanos son todavía verde.'], 1, 'Незрелость — временное состояние: estar verde.'),
    O('Собери: «Мой начальник сегодня в плохом настроении»', 'Mi jefe está de mal humor hoy', 'Estar de buen / mal humor — устойчивая конструкция.'),
    C('Выбери пару: «Ana ___ muy abierta, pero hoy la tienda ___ cerrada».', ['es / está', 'está / es', 'es / es', 'está / está'], 0, 'Характер — ser abierta; состояние магазина — está cerrada.'),
    M('Соедини фразу с переводом', [['Es rico', 'Он богатый'], ['Está rico', 'Это вкусно'], ['Es malo', 'Он плохой (человек)'], ['Está malo', 'Он болеет'], ['Es listo', 'Он умный']], 'Одно прилагательное — разный смысл с ser и estar.'),
    C('«Я умираю с голоду» —', ['Estoy muerto de hambre.', 'Soy muerto de hambre.', 'Tengo muerto hambre.', 'Muero hambre.'], 0, 'Estar muerto de hambre / cansancio / sueño — эмоциональное преувеличение.')
  ]
}),
lesson({
  id: 'a2m2l2', type: 'grammar', title: 'Глаголы как GUSTAR: doler, molestar, parecer, importar', time: '22 мин',
  goal: 'Строить фразы с глаголами типа gustar: me duele, me molesta, me parece, me importa, me interesa, me encanta.',
  intro: 'У <b>gustar</b> есть «родственники», устроенные так же: подлежащее — это <b>то, что</b> нравится, болит, мешает, а человек стоит в виде <b>me, te, le, nos, os, les</b>. Глагол согласуется с предметом: <i>me duele <b>la cabeza</b></i>, но <i>me duelen <b>los pies</b></i>. Новые глаголы: <b>doler</b> (болеть), <b>molestar</b> (раздражать, мешать), <b>parecer</b> (казаться), <b>importar</b> (быть важным), <b>interesar</b> (интересовать), <b>encantar</b> (обожать), <b>quedar</b> (сидеть — об одежде, оставаться).',
  vocab: [
    V('doler (ue)', 'болеть', 'to hurt', 'Me duele la espalda.'),
    V('molestar', 'мешать, раздражать', 'to bother', 'Me molesta el ruido de la calle.'),
    V('parecer', 'казаться', 'to seem', 'Me parece una idea genial.'),
    V('importar', 'быть важным; иметь значение', 'to matter', 'No me importa esperar.'),
    V('interesar', 'интересовать', 'to interest', 'Nos interesa mucho la historia.'),
    V('encantar', 'очень нравиться, обожать', 'to love', 'Me encantan las series coreanas.'),
    V('quedar bien / mal', 'сидеть хорошо / плохо (об одежде)', 'to suit / not suit', 'Esa chaqueta te queda muy bien.'),
    V('apetecer', 'хотеться (сейчас)', 'to feel like', '¿Te apetece un café?'),
    V('fastidiar', 'досаждать, бесить', 'to annoy', 'Me fastidia madrugar.'),
    V('a mí también / a mí tampoco', 'мне тоже / мне тоже нет', 'me too / me neither', '—No me gusta el frío. —A mí tampoco.'),
    V('a mí sí / a mí no', 'а мне да / а мне нет', 'I do / I do not', '—Me encanta bailar. —A mí no.'),
    V('el ruido', 'шум', 'noise', 'El ruido me molesta para dormir.')
  ],
  rules: [
    R('Схема: (A + кто) + me/te/le… + глагол + ЧТО', 'Глагол стоит в 3-м лице и согласуется с тем, ЧТО: единственное число или инфинитив → <b>duele, molesta, parece</b>; множественное → <b>duelen, molestan, parecen</b>. Для акцента или ясности добавляем <b>a mí, a ti, a él / a ella / a usted, a nosotros…</b>: <i>A mi madre le molesta el humo</i>. Не забудь: при «a + имя» местоимение le/les всё равно обязательно.', [
      ['A mi padre le duelen las rodillas cuando llueve.', 'У моего папы болят колени, когда идёт дождь.'],
      ['¿Os molesta si abro la ventana?', 'Вам не помешает, если я открою окно?']
    ]),
    R('PARECER и IMPORTAR — для мнения и отношения', '<b>¿Qué te parece…?</b> — «как тебе…? что ты думаешь о…?» Ответ: <i>Me parece bien / genial / fatal / caro</i>, <i>Me parece que…</i> (мне кажется, что…). <b>Importar</b>: <i>No me importa</i> (мне всё равно / не против), <i>¿Te importa si…?</i> — вежливая просьба разрешения: «ты не против, если…?»', [
      ['—¿Qué te parece el nuevo restaurante? —Me parece un poco caro.', '—Как тебе новый ресторан? —Мне кажется, немного дорогой.'],
      ['¿Le importa si me siento aquí?', 'Вы не против, если я сяду здесь?']
    ]),
    R('Реакции: a mí también / tampoco / sí / no', 'С глаголами типа gustar реагируем через <b>a mí</b>: согласие с утверждением — <b>a mí también</b>, с отрицанием — <b>a mí tampoco</b>; несогласие — <b>a mí no</b> (на утверждение) и <b>a mí sí</b> (на отрицание). Нельзя отвечать «yo también» на «me gusta»!', [
      ['—Me molesta la gente impuntual. —A mí también.', '—Меня раздражают непунктуальные люди. —Меня тоже.'],
      ['—No me interesa el fútbol. —¿No? A mí sí, me encanta.', '—Меня не интересует футбол. —Нет? А меня да, обожаю.']
    ])
  ],
  visual: SW('Формула: КОМУ + ГЛАГОЛ + ЧТО', [
    ['🤕 doler', [['кому', 'Me', 'indigo'], ['ед. ч.', 'duele', 'rose'], ['что', 'la cabeza', 'sky']], 'Me duele la cabeza desde esta mañana.', 'У меня болит голова с утра.'],
    ['🦶 duelen', [['кому', 'Me', 'indigo'], ['мн. ч.!', 'duelen', 'rose'], ['что', 'los pies', 'sky']], 'Después de la excursión me duelen los pies.', 'После похода у меня болят ноги.'],
    ['🙄 molestar', [['кому', 'A Luis le', 'violet'], ['глагол', 'molesta', 'amber'], ['что', 'el ruido', 'sky']], 'A Luis le molesta el ruido por la noche.', 'Луиса раздражает шум по ночам.'],
    ['🤔 parecer', [['кому', '¿Qué te', 'emerald'], ['глагол', 'parece', 'amber'], ['что', 'el plan?', 'sky']], '¿Qué te parece el plan para el sábado?', 'Как тебе план на субботу?']
  ]),
  dialogue: [
    D('Iván', '¿Qué te pasa? Tienes mala cara.', 'Что с тобой? Ты плохо выглядишь.'),
    D('Nora', 'Me duele la cabeza. Me molesta mucho el ruido de las obras.', 'У меня болит голова. Меня очень раздражает шум стройки.'),
    D('Iván', '¿Te parece bien si cerramos la ventana y ponemos música tranquila?', 'Как ты смотришь на то, чтобы закрыть окно и включить спокойную музыку?'),
    D('Nora', 'Me parece genial. ¡Gracias, eres un sol!', 'Отличная идея. Спасибо, ты солнце!')
  ],
  mistakes: [
    X('Me duelo la cabeza.', 'Me duele la cabeza.', 'Болит голова (она — подлежащее), поэтому duele в 3-м лице.'),
    X('Me duele los ojos.', 'Me duelen los ojos.', 'Ojos — множественное число, значит duelen.'),
    X('—Me encanta el mar. —Yo también.', '—Me encanta el mar. —A mí también.', 'С глаголами типа gustar реагируем через «a mí».')
  ],
  media: MED('🏗️ Шумные соседи и головная боль', ['Jarabe de Palo', 'Bonito', 'Bonito, todo me parece bonito.', 'Красиво, всё мне кажется красивым.', '«Todo me parece bonito» — parecer строится так же, как gustar: кому (me) + parece + что (todo)!', 'Jarabe de Palo Bonito'], ['🤕🔨', 'Сосед в 8 утра в субботу: *дрель*', 'Я: «Me duele la cabeza, me molesta el ruido y me parece fatal todo».', 'Сосед в 8 утра в субботу с дрелью. Я: «У меня болит голова, меня бесит шум, и мне всё кажется ужасным».']),
  summary: 'Ты строишь фразы с doler, molestar, parecer, importar, interesar, encantar и правильно реагируешь: a mí también / tampoco / sí / no.',
  ex: [
    C('«У меня болят зубы» —', ['Me duele los dientes.', 'Me duelen los dientes.', 'Me dolen los dientes.', 'Yo duelo los dientes.'], 1, 'Los dientes — мн. число → duelen (o→ue).'),
    C('«Как тебе эта идея?» —', ['¿Cómo te parece la idea?', '¿Qué te parece la idea?', '¿Qué parece tú la idea?', '¿Qué te pareces la idea?'], 1, 'Устойчивая формула мнения: ¿Qué te parece…?'),
    C('Заполни: «A mis padres ___ molesta el humo».', ['les', 'le', 'los', 'se'], 0, 'A mis padres (они) → les.'),
    L('A mí no me importa esperar, pero a mi hermana le molesta muchísimo.', 'Прослушай. Кого раздражает ожидание?', ['Говорящего', 'Сестру говорящего', 'Обоих', 'Никого'], 1, 'A mí no me importa (мне всё равно), a mi hermana le molesta (её раздражает).'),
    C('—No me gustan los lunes. —___ (Тебе тоже не нравятся).', ['A mí también.', 'A mí tampoco.', 'Yo tampoco.', 'A mí sí.'], 1, 'Согласие с отрицанием — a mí tampoco.'),
    C('«Тебе очень идёт это платье» —', ['Ese vestido te queda muy bien.', 'Ese vestido te está muy bien.', 'Ese vestido eres muy bien.', 'Tú quedas bien ese vestido.'], 0, 'Quedar bien — сидеть, идти (об одежде).'),
    T('Напиши: «У меня болит живот» (живот — el estómago).', 'Me + duele + el estómago', 'Me duele el estómago', ['me duele el estomago', 'me duele la barriga', 'me duele la tripa'], 'Единственное число → duele.'),
    C('«Вы не против, если я открою окно?» (usted) —', ['¿Le importa si abro la ventana?', '¿Te importas si abro la ventana?', '¿Usted importa abrir?', '¿Le importo si abro la ventana?'], 0, 'Usted → le importa; просьба разрешения: ¿Le importa si…?'),
    O('Собери: «Нас очень интересует история Испании»', 'Nos interesa mucho la historia de España', 'Nos (кому) + interesa (ед. ч.) + la historia.'),
    C('—Me encantan los perros. —___ Prefiero los gatos. (тебе нет)', ['A mí también.', 'A mí no.', 'A mí sí.', 'Yo no.'], 1, 'Несогласие с утверждением — a mí no.'),
    M('Соедини глагол с переводом', [['doler', 'болеть'], ['molestar', 'раздражать'], ['parecer', 'казаться'], ['importar', 'иметь значение'], ['apetecer', 'хотеться']], 'Все они строятся по схеме gustar.'),
    C('«Мне хочется (сейчас) мороженого» —', ['Me apetece un helado.', 'Apetezco un helado.', 'Me apetezco un helado.', 'Tengo apetecer helado.'], 0, 'Apetecer как gustar: me apetece + что.')
  ]
}),
lesson({
  id: 'a2m2l3', type: 'dialog', title: 'Мнение, согласие и степень уверенности', time: '20 мин',
  goal: 'Выражать и спрашивать мнение, соглашаться и спорить, показывать степень уверенности: seguro, probablemente, a lo mejor, no sé si…',
  intro: 'Мнение по-испански: <b>creo que, pienso que, me parece que, para mí, en mi opinión</b>. Спросить: <b>¿Qué opinas de…? ¿Tú qué crees? ¿Qué te parece?</b> Согласие и несогласие: <i>Tienes razón, Estoy de acuerdo, No estoy de acuerdo, Depende</i>. И <b>шкала уверенности</b>: от <i>Estoy seguro de que…</i> через <i>Seguramente / Probablemente</i> к <i>A lo mejor / Quizás</i> и <i>No estoy seguro / No tengo ni idea</i>.',
  vocab: [
    V('creo que / pienso que', 'я думаю, что', 'I think that', 'Creo que tienes razón.'),
    V('en mi opinión / para mí', 'по-моему', 'in my opinion', 'Para mí, Madrid es más divertida.'),
    V('¿Qué opinas de…?', 'Что ты думаешь о…?', 'What do you think of…?', '¿Qué opinas de la nueva ley?'),
    V('tener razón', 'быть правым', 'to be right', 'Tienes toda la razón.'),
    V('depende', 'смотря как, зависит', 'it depends', '—¿Te gusta el café? —Depende.'),
    V('estar seguro/a de que', 'быть уверенным, что', 'to be sure that', 'Estoy segura de que va a venir.'),
    V('seguramente', 'наверняка', 'surely, most likely', 'Seguramente está en casa.'),
    V('probablemente', 'вероятно', 'probably', 'Probablemente llegamos a las ocho.'),
    V('a lo mejor', 'может быть (+ indicativo)', 'maybe', 'A lo mejor vamos al cine.'),
    V('quizás / tal vez', 'возможно', 'perhaps', 'Quizás tiene otro plan.'),
    V('no tengo ni idea', 'понятия не имею', 'I have no idea', 'No tengo ni idea de dónde está.'),
    V('¡Qué va!', 'Да ну! Вовсе нет!', 'No way!', '—¿Es caro? —¡Qué va! Es baratísimo.'),
    V('Ni hablar', 'Ни в коем случае', 'No way', '¿Prestarle mi coche? ¡Ni hablar!')
  ],
  rules: [
    R('Выразить и спросить мнение', 'Утверждение: <b>Creo que / Pienso que / Me parece que + indicativo</b>: <i>creo que es buena idea</i>. Короче: <b>Para mí…</b>, <b>En mi opinión…</b>. Спросить: <b>¿Qué piensas de…?</b>, <b>¿Qué opinas de…?</b>, <b>¿Tú qué crees?</b>, <b>¿Qué te parece…?</b> Важно на A2: в отрицании (<i>no creo que…</i>) нужен subjuntivo — пока используй утвердительные формы.', [
      ['—¿Tú qué crees? —Pienso que es mejor ir en tren.', '—А ты как думаешь? —Думаю, лучше ехать на поезде.'],
      ['En mi opinión, el centro es demasiado caro para vivir.', 'По-моему, в центре жить слишком дорого.']
    ]),
    R('Согласие и несогласие — мягко и твёрдо', 'Согласиться: <i>Sí, tienes razón · Estoy de acuerdo · Claro · Exacto · Yo también lo creo</i>. Частично: <i>Depende · Sí, pero… · Bueno, no sé…</i> Не согласиться: <i>No estoy de acuerdo · Yo no lo veo así · ¡Qué va! · ¡Ni hablar!</i> (резко). Испанцы спорят эмоционально, но дружелюбно — это нормально.', [
      ['Sí, pero depende del precio, ¿no?', 'Да, но зависит от цены, нет?'],
      ['Yo no lo veo así, la verdad.', 'Я так не считаю, честно говоря.']
    ]),
    R('Шкала уверенности: от 100% до 0%', '100% — <b>Estoy seguro/a de que…</b>, <b>Seguro que…</b>. ~80% — <b>Seguramente</b>, <b>Probablemente</b>. ~50% — <b>A lo mejor</b> (всегда с indicativo!), <b>Quizás / Tal vez</b> (на A2 используй с indicativo). Сомнение — <b>No estoy seguro/a</b>, <b>No sé si…</b>. 0% — <b>No tengo ni idea</b>.', [
      ['A lo mejor Laura está enferma, no contesta al teléfono.', 'Может, Лаура заболела, она не берёт трубку.'],
      ['No sé si el museo abre los lunes.', 'Не знаю, открыт ли музей по понедельникам.']
    ])
  ],
  visual: SW('Шкала уверенности', [
    ['💯 100%', [['уверен', 'Estoy seguro de que', 'emerald'], ['indicativo', 'viene', 'sky']], 'Estoy seguro de que Pedro viene a la fiesta.', 'Я уверен, что Педро придёт на вечеринку.'],
    ['👍 80%', [['наверняка', 'Seguramente', 'indigo'], ['indicativo', 'está en casa', 'sky']], 'Seguramente está en casa, ya es tarde.', 'Наверняка он дома, уже поздно.'],
    ['🤷 50%', [['может', 'A lo mejor', 'amber'], ['indicativo!', 'llueve', 'sky']], 'A lo mejor llueve mañana, lleva paraguas.', 'Может, завтра будет дождь, возьми зонт.'],
    ['❓ 0%', [['понятия не имею', 'No tengo ni idea', 'rose']], 'No tengo ni idea de dónde están mis llaves.', 'Понятия не имею, где мои ключи.']
  ]),
  dialogue: [
    D('Raúl', '¿Qué opinas del nuevo jefe?', 'Что ты думаешь о новом начальнике?'),
    D('Inés', 'Me parece muy profesional, pero creo que es un poco serio.', 'Мне кажется, он очень профессиональный, но, думаю, немного серьёзный.'),
    D('Raúl', '¿Tú crees que va a cambiar los horarios?', 'Ты думаешь, он поменяет график?'),
    D('Inés', 'No tengo ni idea. A lo mejor los cambia en septiembre.', 'Понятия не имею. Может, поменяет в сентябре.')
  ],
  mistakes: [
    X('Estoy de acuerdo a ti.', 'Estoy de acuerdo contigo.', 'Estar de acuerdo con alguien — с предлогом con (contigo).'),
    X('A lo mejor venga mañana.', 'A lo mejor viene mañana.', '«A lo mejor» всегда требует изъявительного наклонения.'),
    X('Tengo razón contigo.', 'Tienes razón.', 'Tener razón — «быть правым»: прав тот, кто говорит; con здесь не нужен.')
  ],
  media: MED('🗳️ Обсуждение нового начальника', ['Osvaldo Farrés', 'Quizás, quizás, quizás', 'Siempre que te pregunto que cuándo, cómo y dónde, tú siempre me respondes: quizás, quizás, quizás.', 'Каждый раз, когда я спрашиваю тебя когда, как и где, ты всегда отвечаешь: может быть, может быть…', '«Quizás» — средняя степень уверенности: ни да, ни нет!', 'Quizás quizás quizás'], ['🤷‍♀️📊', 'Друг: «¿Vienes el sábado?»', 'Я, испанец уровня A2: «A lo mejor… quizás… depende… ¡ya veremos!»', 'Друг: «Придёшь в субботу?» Я: «Может… возможно… зависит… посмотрим!»']),
  summary: 'Ты выражаешь и спрашиваешь мнение (creo que, me parece que, ¿qué opinas?), соглашаешься и споришь, и показываешь степень уверенности от «estoy seguro» до «no tengo ni idea».',
  ex: [
    C('Как спросить мнение о фильме?', ['¿Qué opinas de la película?', '¿Qué opinión película?', '¿Cómo opinas la película?', '¿Qué piensas a la película?'], 0, 'Opinar de algo / pensar de algo: ¿Qué opinas de…?'),
    C('Какая фраза выражает самую высокую уверенность?', ['A lo mejor', 'Quizás', 'Estoy segura de que', 'No sé si'], 2, 'Estar seguro/a de que — 100%.'),
    C('«Может, они опоздают» —', ['A lo mejor llegan tarde.', 'A lo mejor lleguen tarde.', 'A mejor llegan tarde.', 'Lo mejor llegan tarde.'], 0, 'A lo mejor + indicativo.'),
    L('—¿Es caro ese hotel? —¡Qué va! Es baratísimo y está en el centro.', 'Прослушай. Что сказали об отеле?', ['Он дорогой, но в центре', 'Он очень дешёвый и в центре', 'Он далеко от центра', 'Он закрыт'], 1, '¡Qué va! — «вовсе нет»; baratísimo — очень дешёвый.'),
    C('Ты частично согласен. Что сказать?', ['¡Ni hablar!', 'Depende…', 'Exacto.', 'Tienes toda la razón.'], 1, 'Depende / Sí, pero… — частичное согласие.'),
    C('«Ты прав» —', ['Eres razón.', 'Tienes razón.', 'Estás razón.', 'Haces razón.'], 1, 'Tener razón — быть правым.'),
    T('Напиши: «Я понятия не имею» (4 слова).', 'No + tengo + ni + idea', 'No tengo ni idea', ['no tengo ni idea.', 'yo no tengo ni idea'], 'Устойчивое выражение: no tengo ni idea.'),
    C('«Наверняка он на работе» —', ['Seguramente está en el trabajo.', 'Seguro de está en el trabajo.', 'Seguramente es en el trabajo.', 'Seguro está trabajo.'], 0, 'Seguramente — высокая вероятность; местоположение — estar.'),
    O('Собери: «Я не согласен с тобой»', 'No estoy de acuerdo contigo', 'Estar de acuerdo con + ti = contigo.'),
    C('«По-моему, это слишком дорого» —', ['Para mí, es demasiado caro.', 'Por mí, es demasiado caro.', 'A mí opinión, es caro.', 'En mi parece, es caro.'], 0, 'Para mí / En mi opinión — по-моему.'),
    M('Соедини выражение с уровнем уверенности', [['Estoy seguro', '100%'], ['Seguramente', '≈80%'], ['A lo mejor', '≈50%'], ['No tengo ni idea', '0%']], 'Шкала помогает говорить точнее и вежливее.'),
    C('Друг предлагает одолжить его машину незнакомцу. Резкий отказ:', ['¡Ni hablar!', 'Quizás sí.', 'Depende.', 'Me parece bien.'], 0, '¡Ni hablar! — категорическое «ни за что».')
  ]
})
];
