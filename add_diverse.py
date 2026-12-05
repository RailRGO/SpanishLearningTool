#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Add diverse exercise types to A1 lessons: type / order / match / listen.
Keeps existing 8 choice exercises first (progress compatibility), appends 4 new.
"""
import json

def T(q, answer, accept, why, why_ru, hint=""):
    return {"type": "type", "q": q, "answer": answer, "accept": accept, "hint": hint, "why": why, "why_ru": why_ru}

def O(q, words, why, why_ru):
    return {"type": "order", "q": q, "words": words, "why": why, "why_ru": why_ru}

def M(q, pairs, why, why_ru):
    return {"type": "match", "q": q, "pairs": pairs, "why": why, "why_ru": why_ru}

def L(q, audio, opts, a, why, why_ru):
    return {"type": "listen", "q": q, "audio": audio, "opts": opts, "a": a, "why": why, "why_ru": why_ru}

NEW = {
 "a1u1l1": [
  T("Напиши по-испански: «Доброе утро»", "buenos días", ["buenos días", "buenos dias"], "Buenos días = good morning.", "Buenos días = доброе утро.", "Подсказка: два слова, первое — buenos."),
  O("Собери предложение: «Спасибо большое за твою помощь»", ["Muchas", "gracias", "por", "tu", "ayuda"], "Muchas gracias por tu ayuda.", "Muchas gracias por tu ayuda = Спасибо большое за помощь."),
  M("Сопоставь испанское слово с переводом", [{"left": "hola", "right": "привет"}, {"left": "gracias", "right": "спасибо"}, {"left": "por favor", "right": "пожалуйста (просьба)"}, {"left": "adiós", "right": "до свидания"}], "hola = hello, gracias = thank you, por favor = please, adiós = goodbye.", "hola = привет, gracias = спасибо, por favor = пожалуйста, adiós = до свидания."),
  L("Послушай и выбери перевод", "Buenas tardes, ¿qué tal?", ["Добрый день, как дела?", "Доброе утро", "Спокойной ночи", "До свидания"], 0, "Buenas tardes = good afternoon, ¿qué tal? = how is it going?", "Buenas tardes = добрый день, ¿qué tal? = как дела?"),
 ],
 "a1u1l2": [
  T("Напиши по-испански: «Меня зовут Анна»", "me llamo ana", ["me llamo ana"], "Me llamo Ana = My name is Ana.", "Me llamo Ana = Меня зовут Анна."),
  O("Собери: «Я из Нидерландов»", ["Soy", "de", "los", "Países", "Bajos"], "Soy de los Países Bajos.", "Soy de los Países Bajos = Я из Нидерландов."),
  M("Сопоставь", [{"left": "me llamo", "right": "меня зовут"}, {"left": "soy de", "right": "я из"}, {"left": "vivo en", "right": "я живу в"}, {"left": "encantado", "right": "приятно познакомиться (мужчина)"}], "me llamo = my name is, soy de = I am from, vivo en = I live in.", "me llamo = меня зовут, soy de = я из, vivo en = я живу в."),
  L("Послушай и выбери перевод", "¿Cómo te llamas?", ["Как тебя зовут?", "Откуда ты?", "Где ты живёшь?", "Как ты?"], 0, "¿Cómo te llamas? = What is your name? (informal)", "¿Cómo te llamas? = Как тебя зовут? (неформально)"),
 ],
 "a1u1l3": [
  T("Напиши по-испански: «Очень хорошо, спасибо»", "muy bien gracias", ["muy bien gracias", "muy bien, gracias"], "Muy bien, gracias = Very well, thanks.", "Muy bien, gracias = Очень хорошо, спасибо."),
  O("Собери: «Меня зовут Анна, а тебя?»", ["Me", "llamo", "Ana", "¿y", "tú?"], "Me llamo Ana, ¿y tú?", "Me llamo Ana, ¿y tú? = Меня зовут Анна, а тебя?"),
  M("Сопоставь реплики диалога", [{"left": "¿Cómo estás?", "right": "Как ты?"}, {"left": "Muy bien, gracias", "right": "Очень хорошо, спасибо"}, {"left": "¿Y tú?", "right": "А ты?"}, {"left": "Hasta luego", "right": "До встречи"}], "Standard exchange: greeting, answer, ask back, goodbye.", "Стандартный обмен: приветствие, ответ, вопрос в ответ, прощание."),
  L("Послушай и выбери перевод", "Encantado de conocerte.", ["Приятно познакомиться (говорит мужчина)", "До свидания", "Спасибо большое", "Как дела?"], 0, "Encantado de conocerte = Nice to meet you (male speaker).", "Encantado de conocerte = Приятно познакомиться (мужчина)."),
 ],
 "a1u2l1": [
  T("Напиши по-испански: «Сейчас три часа»", "son las tres", ["son las tres"], "Son las tres = It is three o'clock.", "Son las tres = Сейчас три часа."),
  O("Собери: «Сейчас половина четвёртого» (3:30)", ["Son", "las", "tres", "y", "media"], "Son las tres y media = It is half past three.", "Son las tres y media = Сейчас половина четвёртого."),
  M("Сопоставь число и слово", [{"left": "treinta y uno", "right": "31"}, {"left": "cuarenta y dos", "right": "42"}, {"left": "noventa y nueve", "right": "99"}, {"left": "cien", "right": "100"}], "treinta y uno = 31, cuarenta y dos = 42, noventa y nueve = 99, cien = 100.", "treinta y uno = 31, cuarenta y dos = 42, noventa y nueve = 99, cien = 100."),
  L("Послушай и выбери перевод", "Es la una de la tarde.", ["Сейчас час дня", "Сейчас три часа", "Сейчас половина первого", "Сейчас час ночи"], 0, "Es la una = It is one o'clock, de la tarde = in the afternoon.", "Es la una = сейчас час, de la tarde = днём."),
 ],
 "a1u2l2": [
  T("Напиши по-испански: «Моя сестра высокая»", "mi hermana es alta", ["mi hermana es alta"], "Mi hermana es alta = My sister is tall.", "Mi hermana es alta = Моя сестра высокая."),
  O("Собери: «У меня два брата»", ["Tengo", "dos", "hermanos"], "Tengo dos hermanos = I have two brothers/siblings.", "Tengo dos hermanos = У меня два брата."),
  M("Сопоставь", [{"left": "el padre", "right": "отец"}, {"left": "la madre", "right": "мать"}, {"left": "el hermano", "right": "брат"}, {"left": "la hermana", "right": "сестра"}], "el padre = father, la madre = mother, el hermano = brother, la hermana = sister.", "el padre = отец, la madre = мать, el hermano = брат, la hermana = сестра."),
  L("Послушай и выбери перевод", "Estoy cansado hoy.", ["Я сегодня устал", "Я высокий", "Я милый по характеру", "Я дома"], 0, "Estoy cansado = I am tired (temporary state, estar).", "Estoy cansado = Я устал (временное состояние, estar)."),
 ],
 "a1u3l1": [
  T("Напиши по-испански: «Я изучаю испанский»", "estudio español", ["estudio español", "yo estudio español"], "Yo estudio español = I study Spanish.", "Yo estudio español = Я изучаю испанский."),
  O("Собери: «Они работают много»", ["Ellos", "trabajan", "mucho"], "Ellos trabajan mucho = They work a lot.", "Ellos trabajan mucho = Они много работают."),
  M("Сопоставь глагол и перевод", [{"left": "hablar", "right": "говорить"}, {"left": "estudiar", "right": "учиться"}, {"left": "trabajar", "right": "работать"}, {"left": "comprar", "right": "покупать"}], "hablar = to speak, estudiar = to study, trabajar = to work, comprar = to buy.", "hablar = говорить, estudiar = учиться, trabajar = работать, comprar = покупать."),
  L("Послушай и выбери перевод", "Siempre estudio.", ["Я всегда учусь", "Я никогда не учусь", "Иногда я учусь", "Я учусь много"], 0, "Siempre = always, estudio = I study.", "Siempre = всегда, estudio = я учусь."),
 ],
 "a1u3l2": [
  T("Напиши по-испански: «Я голоден»", "tengo hambre", ["tengo hambre"], "Tengo hambre = I am hungry.", "Tengo hambre = Я голоден."),
  O("Собери: «Я в доме»", ["Estoy", "en", "casa"], "Estoy en casa = I am at home.", "Estoy en casa = Я дома."),
  M("Сопоставь глагол и значение", [{"left": "tener", "right": "иметь"}, {"left": "ser", "right": "быть (кто/что)"}, {"left": "estar", "right": "быть (где/как)"}, {"left": "ir", "right": "идти / ехать"}], "tener = to have, ser = to be (identity), estar = to be (state/place), ir = to go.", "tener = иметь, ser = быть (кто), estar = быть (где/как), ir = идти."),
  L("Послушай и выбери перевод", "Tengo treinta años.", ["Мне тридцать лет", "Я тридцать раз", "У меня тридцать вещей", "Я живу тридцать лет"], 0, "Tengo treinta años = I am thirty years old (age uses tener).", "Tengo treinta años = Мне тридцать лет (возраст через tener)."),
 ],
 "a1u4l1": [
  T("Напиши по-испански: «Кофе, пожалуйста»", "un café por favor", ["un café por favor", "quiero un café por favor"], "Un café, por favor = A coffee, please.", "Un café, por favor = Кофе, пожалуйста."),
  O("Собери: «Счёт, пожалуйста»", ["La", "cuenta", "por", "favor"], "La cuenta, por favor = The bill, please.", "La cuenta, por favor = Счёт, пожалуйста."),
  M("Сопоставь блюдо и перевод", [{"left": "el pan", "right": "хлеб"}, {"left": "el agua", "right": "вода"}, {"left": "la ensalada", "right": "салат"}, {"left": "el pollo", "right": "курица"}], "el pan = bread, el agua = water, la ensalada = salad, el pollo = chicken.", "el pan = хлеб, el agua = вода, la ensalada = салат, el pollo = курица."),
  L("Послушай и выбери перевод", "¿Cuánto cuesta?", ["Сколько стоит?", "Который час?", "Где находится?", "Как дела?"], 0, "¿Cuánto cuesta? = How much does it cost?", "¿Cuánto cuesta? = Сколько стоит?"),
 ],
 "a1u4l2": [
  T("Напиши по-испански: «В доме есть стол»", "hay una mesa", ["hay una mesa"], "Hay una mesa = There is a table.", "Hay una mesa = В доме есть стол."),
  O("Собери: «Мне нужна помощь»", ["Necesito", "ayuda"], "Necesito ayuda = I need help.", "Necesito ayuda = Мне нужна помощь."),
  M("Сопоставь", [{"left": "la cocina", "right": "кухня"}, {"left": "el baño", "right": "ванная"}, {"left": "la mesa", "right": "стол"}, {"left": "la cama", "right": "кровать"}], "la cocina = kitchen, el baño = bathroom, la mesa = table, la cama = bed.", "la cocina = кухня, el baño = ванная, la mesa = стол, la cama = кровать."),
  L("Послушай и выбери перевод", "Busco un regalo.", ["Я ищу подарок", "Мне нужен подарок", "Я хочу подарок", "Есть подарок"], 0, "Busco = I am looking for…", "Busco = Я ищу…"),
 ],
 "a1u5l1": [
  T("Напиши по-испански: «Мне нравится кофе»", "me gusta el café", ["me gusta el café"], "Me gusta el café = I like coffee.", "Me gusta el café = Мне нравится кофе."),
  O("Собери: «Мне нравятся фрукты»", ["Me", "gustan", "las", "frutas"], "Me gustan las frutas = I like fruits.", "Me gustan las frutas = Мне нравятся фрукты."),
  M("Сопоставь", [{"left": "me gusta", "right": "мне нравится (один)"}, {"left": "me gustan", "right": "мне нравятся (несколько)"}, {"left": "me encanta", "right": "обожаю"}, {"left": "no me gusta", "right": "мне не нравится"}], "me gusta (one), me gustan (several), me encanta (I love it), no me gusta (I do not like).", "me gusta (один), me gustan (несколько), me encanta (обожаю), no me gusta (не нравится)."),
  L("Послушай и выбери перевод", "Me gusta leer.", ["Мне нравится читать", "Мне нравятся книги", "Я читаю книги", "Мне нравится книга"], 0, "Me gusta leer = I like reading (infinitive takes gusta).", "Me gusta leer = Мне нравится читать (инфинитив с gusta)."),
 ],
 "a1u5l2": [
  T("Напиши по-испански: «Я умею плавать»", "puedo nadar", ["puedo nadar"], "Puedo nadar = I can swim.", "Puedo nadar = Я умею плавать."),
  O("Собери: «Я знаю испанский»", ["Sé", "español"], "Sé español = I know Spanish (saber).", "Sé español = Я знаю испанский (saber)."),
  M("Сопоставь глагол и значение", [{"left": "poder", "right": "мочь"}, {"left": "querer", "right": "хотеть"}, {"left": "saber", "right": "знать (факты, языки)"}, {"left": "conocer", "right": "знать (людей, места)"}], "poder = can, querer = want, saber = know facts, conocer = know people/places.", "poder = мочь, querer = хотеть, saber = знать факты, conocer = знать людей."),
  L("Послушай и выбери перевод", "Conozco a María.", ["Я знаю Марию (знаком)", "Я знаю испанский", "Я умею плавать", "Я хочу Марию"], 0, "Conozco a María = I know María (person, conocer + a).", "Conozco a María = Я знаю Марию (человек, conocer + a)."),
 ],
 "a1u6l1": [
  T("Напиши по-испански: «Я собираюсь путешествовать»", "voy a viajar", ["voy a viajar"], "Voy a viajar = I am going to travel.", "Voy a viajar = Я собираюсь путешествовать."),
  O("Собери: «Мы собираемся есть»", ["Vamos", "a", "comer"], "Vamos a comer = We are going to eat.", "Vamos a comer = Мы собираемся есть."),
  M("Сопоставь", [{"left": "voy a", "right": "я собираюсь"}, {"left": "vas a", "right": "ты собираешься"}, {"left": "vamos a", "right": "мы собираемся"}, {"left": "van a", "right": "они собираются"}], "voy a = I am going to, vas a = you are going to, vamos a = we are going to, van a = they are going to.", "voy a = я собираюсь, vas a = ты собираешься, vamos a = мы собираемся, van a = они собираются."),
  L("Послушай и выбери перевод", "Mañana voy a trabajar.", ["Завтра я собираюсь работать", "Вчера я работал", "Я работаю каждый день", "Завтра я буду работать (будущее)"], 0, "Mañana voy a trabajar = Tomorrow I am going to work.", "Mañana voy a trabajar = Завтра я собираюсь работать."),
 ],
 "a1u6l2": [
  T("Напиши по-испански: «Вчера я купил хлеб»", "ayer compré pan", ["ayer compré pan"], "Ayer compré pan = Yesterday I bought bread.", "Ayer compré pan = Вчера я купил хлеб."),
  O("Собери: «Вчера я ходил на рынок»", ["Ayer", "fui", "al", "mercado"], "Ayer fui al mercado = Yesterday I went to the market.", "Ayer fui al mercado = Вчера я ходил на рынок."),
  M("Сопоставь форму pretérito и перевод", [{"left": "compré", "right": "я купил"}, {"left": "hablé", "right": "я говорил"}, {"left": "comí", "right": "я ел"}, {"left": "fui", "right": "я был / я пошёл"}], "compré = I bought, hablé = I spoke, comí = I ate, fui = I was / I went.", "compré = я купил, hablé = я говорил, comí = я ел, fui = я был / пошёл."),
  L("Послушай и выбери перевод", "Ayer vi una película.", ["Вчера я смотрел фильм", "Я смотрю фильм каждый день", "Завтра я посмотрю фильм", "Я видел фильм (давно, фон)"], 0, "Ayer vi una película = Yesterday I saw a film (pretérito).", "Ayer vi una película = Вчера я смотрел фильм (pretérito)."),
 ],
}

txt = open('/home/user/assets/course-data.js', encoding='utf-8').read()
data = json.loads(txt.split('=', 1)[1].strip().rstrip(';'))
for lev in data['curriculum']:
    if lev['level'] != 'A1':
        continue
    for u in lev['units']:
        for l in u['lessons']:
            if l['id'] in NEW:
                # avoid double-adding on re-run
                existing_types = [e.get('type', 'choice') for e in l['exercises']]
                if 'type' in existing_types:
                    print(l['id'], "already has diverse, skip")
                    continue
                l['exercises'].extend(NEW[l['id']])
                print(l['id'], "now", len(l['exercises']), "exercises")
out = "window.RUTA_DATA = " + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ";\n"
open('/home/user/assets/course-data.js', 'w', encoding='utf-8').write(out)
print("done")
