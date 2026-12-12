package com.clockbridge.app.lesson

import com.clockbridge.app.time.phraseBare

data class LessonExample(val h: Int, val m: Int, val hintRu: String, val hintEn: String)

data class Lesson(
    val titleRu: String,
    val titleEn: String,
    val parasRu: List<String>,
    val parasEn: List<String>,
    val ruleRu: String,
    val ruleEn: String,
    val examples: List<LessonExample>,
    val askRu: String,
    val askEn: String,
    val optionsRu: List<String>,
    val optionsEn: List<String>,
    val answer: Int,
    val whyRu: String,
    val whyEn: String,
) {
    fun exampleLine(ex: LessonExample, ru: Boolean): String {
        val hint = if (ru) ex.hintRu else ex.hintEn
        return "${phraseBare(ex.h, ex.m)} — $hint"
    }
}

val LESSONS: List<Lesson> = listOf(
    Lesson(
        titleRu = "Две стрелки",
        titleEn = "The two hands",
        parasRu = listOf(
            "На английских часах две стрелки. Короткая — час, длинная — минуты. Полный круг длинной стрелки — 60 минут и один час.",
            "Цифра на циферблате: 1 — 5 мин, 2 — 10, 3 — 15, 6 — 30, 9 — 45, 12 — ноль.",
        ),
        parasEn = listOf(
            "An English clock has two hands. The short one is the hour; the long one is minutes. One full turn of the long hand is 60 minutes.",
            "Each number is a five-minute mark: 1 is 5, 2 is 10, 3 is 15, 6 is 30, 9 is 45, 12 is zero.",
        ),
        ruleRu = "Сначала минуты (длинная), потом час. Час не меняется, пока длинная не у 12.",
        ruleEn = "Read the long hand first, then the short. The hour does not change until the long hand reaches 12.",
        examples = listOf(
            LessonExample(3, 0, "Длинная на 12 — минут нет.", "The long hand is on 12 — no minutes."),
            LessonExample(3, 20, "Длинная на 4 → 20 минут.", "Long hand on 4 → 20 minutes."),
        ),
        askRu = "Сколько минут, если длинная на цифре 4?",
        askEn = "How many minutes is the long hand on 4?",
        optionsRu = listOf("4 минуты", "20 минут", "40 минут"),
        optionsEn = listOf("4 minutes", "20 minutes", "40 minutes"),
        answer = 1,
        whyRu = "Каждая цифра — 5 минут. 4 × 5 = 20.",
        whyEn = "Each number is 5 minutes. 4 × 5 = 20.",
    ),
    Lesson(
        titleRu = "Ровно час — o'clock",
        titleEn = "On the hour — o'clock",
        parasRu = listOf(
            "Если минут ноль: час + o'clock (сокращение of the clock).",
            "It's three o'clock — ровно три. Не three hours.",
        ),
        parasEn = listOf(
            "When there are no minutes, say the hour and o'clock.",
            "It's three o'clock means exactly three — not three hours.",
        ),
        ruleRu = "0 мин → час + o'clock.",
        ruleEn = "0 minutes → hour + o'clock.",
        examples = listOf(
            LessonExample(1, 0, "One, не a.", "One o'clock, not a."),
            LessonExample(7, 0, "Семь ровно.", "Exactly seven."),
            LessonExample(12, 0, "Twelve o'clock.", "Twelve o'clock."),
        ),
        askRu = "Как сказать 9:00?",
        askEn = "How do you say 9:00?",
        optionsRu = listOf("nine o'clock", "nine hours", "o'clock nine"),
        optionsEn = listOf("nine o'clock", "nine hours", "o'clock nine"),
        answer = 0,
        whyRu = "Сначала час, потом o'clock.",
        whyEn = "Hour first, then o'clock.",
    ),
    Lesson(
        titleRu = "После часа — past",
        titleEn = "After the hour — past",
        parasRu = listOf(
            "До 30 минут: минуты + past + этот час.",
            "Короткие слова: five, ten, twenty, twenty-five — без minutes.",
        ),
        parasEn = listOf(
            "Up to 30 minutes: minutes + past + this hour.",
            "Short words five, ten, twenty, twenty-five — usually drop minutes.",
        ),
        ruleRu = "минуты + past + час. Five past three = 3:05.",
        ruleEn = "minutes + past + hour. Five past three = 3:05.",
        examples = listOf(
            LessonExample(6, 5, "Пять минут седьмого.", "Five minutes after six."),
            LessonExample(6, 10, "Ten past six.", "Ten past six."),
            LessonExample(6, 25, "Twenty-five с дефисом.", "Twenty-five with a hyphen."),
        ),
        askRu = "Что значит ten past six?",
        askEn = "What does ten past six mean?",
        optionsRu = listOf("6:10", "10:06", "6:50"),
        optionsEn = listOf("6:10", "10:06", "6:50"),
        answer = 0,
        whyRu = "Ten — десять минут после шести = 6:10.",
        whyEn = "Ten minutes after six is 6:10.",
    ),
    Lesson(
        titleRu = "Четверть и половина",
        titleEn = "Quarter and half",
        parasRu = listOf(
            "15 мин — quarter; 30 мин — half.",
            "Half past three = 3:30, час в фразе — three.",
        ),
        parasEn = listOf(
            "15 minutes is quarter; 30 is half.",
            "Half past three is 3:30 — the hour stays three.",
        ),
        ruleRu = "quarter past = :15; half past = :30 того же часа.",
        ruleEn = "quarter past = :15; half past = :30 of the same hour.",
        examples = listOf(
            LessonExample(8, 15, "Quarter past eight.", "Quarter past eight."),
            LessonExample(8, 30, "Half past eight.", "Half past eight."),
        ),
        askRu = "Half past two — это…",
        askEn = "Half past two is…",
        optionsRu = listOf("2:30", "3:30", "2:15"),
        optionsEn = listOf("2:30", "3:30", "2:15"),
        answer = 0,
        whyRu = "Half past — тот же час: 2:30.",
        whyEn = "Half past stays on the same hour: 2:30.",
    ),
    Lesson(
        titleRu = "До часа — to",
        titleEn = "Before the next hour — to",
        parasRu = listOf(
            "После 30 мин: сколько осталось + to + следующий час.",
            "3:40 = twenty to four.",
        ),
        parasEn = listOf(
            "After 30 minutes: minutes left + to + next hour.",
            "3:40 is twenty to four.",
        ),
        ruleRu = "остаток + to + следующий час.",
        ruleEn = "minutes left + to + next hour.",
        examples = listOf(
            LessonExample(5, 40, "Twenty to six.", "Twenty to six."),
            LessonExample(5, 35, "Twenty-five to six.", "Twenty-five to six."),
            LessonExample(11, 50, "Ten to twelve.", "Ten to twelve."),
        ),
        askRu = "Twenty to seven — это…",
        askEn = "Twenty to seven is…",
        optionsRu = listOf("6:40", "7:20", "7:40"),
        optionsEn = listOf("6:40", "7:20", "7:40"),
        answer = 0,
        whyRu = "До семи 20 минут → 6:40.",
        whyEn = "Twenty minutes before seven is 6:40.",
    ),
    Lesson(
        titleRu = "Quarter to и 12",
        titleEn = "Quarter to and past twelve",
        parasRu = listOf(
            "45 мин = quarter to следующего часа. Quarter to four = 3:45.",
            "После 12 — one, не thirteen. Quarter to one = 12:45.",
        ),
        parasEn = listOf(
            "45 minutes is quarter to the next hour. Quarter to four is 3:45.",
            "After twelve comes one. Quarter to one is 12:45.",
        ),
        ruleRu = "quarter to + следующий час = :45.",
        ruleEn = "quarter to + next hour = :45.",
        examples = listOf(
            LessonExample(2, 45, "Quarter to three.", "Quarter to three."),
            LessonExample(12, 45, "Quarter to one.", "Quarter to one."),
            LessonExample(11, 55, "Five to twelve.", "Five to twelve."),
        ),
        askRu = "Quarter to one — это…",
        askEn = "Quarter to one is…",
        optionsRu = listOf("12:45", "1:45", "1:15"),
        optionsEn = listOf("12:45", "1:45", "1:15"),
        answer = 0,
        whyRu = "Без четверти one = 12:45.",
        whyEn = "A quarter before one is 12:45.",
    ),
    Lesson(
        titleRu = "It's",
        titleEn = "The full phrase — It's",
        parasRu = listOf(
            "Полная фраза: It's + время (it is).",
            "В викторине It's может опускаться.",
        ),
        parasEn = listOf(
            "Full sentence: It's + time.",
            "In the quiz, It's may be dropped.",
        ),
        ruleRu = "It's + время.",
        ruleEn = "It's + time.",
        examples = listOf(
            LessonExample(4, 30, "It's half past four.", "It's half past four."),
            LessonExample(11, 55, "It's five to twelve.", "It's five to twelve."),
            LessonExample(8, 15, "It's quarter past eight.", "It's quarter past eight."),
        ),
        askRu = "Как сказать 4:30?",
        askEn = "How to say 4:30?",
        optionsRu = listOf("It's half past four", "It's half to four", "It's four and a half"),
        optionsEn = listOf("It's half past four", "It's half to four", "It's four and a half"),
        answer = 0,
        whyRu = "Half past, не half to.",
        whyEn = "Half past the same hour — not half to.",
    ),
    Lesson(
        titleRu = "Любая минута",
        titleEn = "Any minute",
        parasRu = listOf(
            "Некруглые минуты: число + minute/minutes + past/to.",
            "One minute to two = 1:59.",
        ),
        parasEn = listOf(
            "Non-five-minute marks: number + minute/minutes + past/to.",
            "One minute to two is 1:59.",
        ),
        ruleRu = "1 → minute; 2+ → minutes.",
        ruleEn = "1 → minute; 2+ → minutes.",
        examples = listOf(
            LessonExample(1, 1, "One minute past one.", "One minute past one."),
            LessonExample(2, 21, "Twenty-one minutes past two.", "Twenty-one minutes past two."),
            LessonExample(4, 31, "Twenty-nine minutes to five.", "Twenty-nine minutes to five."),
        ),
        askRu = "One minute to two — это…",
        askEn = "One minute to two is…",
        optionsRu = listOf("1:59", "2:01", "1:01"),
        optionsEn = listOf("1:59", "2:01", "1:01"),
        answer = 0,
        whyRu = "До двух одна минута → 1:59.",
        whyEn = "One minute before two is 1:59.",
    ),
)