package com.clockbridge.app.time

private val ORD_GEN = arrayOf(
    "двенадцатого", "первого", "второго", "третьего", "четвёртого", "пятого", "шестого",
    "седьмого", "восьмого", "девятого", "десятого", "одиннадцатого",
)

private val NEXT_NOM = arrayOf(
    "час", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять",
    "одиннадцать", "двенадцать",
)

fun nextOrd(h: Int): String = ORD_GEN[(h % 12 + 1) % 12]

fun nextNom(h: Int): String = NEXT_NOM[h % 12]

private fun oclockRu(h: Int): String {
    val hr = h % 12
    if (hr == 0) return "двенадцать часов ровно"
    if (hr == 1) return "час ровно"
    val nom = arrayOf("", "", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать")
    return when (hr) {
        in 2..4 -> "${nom[hr]} часа ровно"
        else -> "${nom[hr]} часов ровно"
    }
}

private fun minuteTail(n: Int): String {
    val n10 = n % 10
    val n100 = n % 100
    return when {
        n10 == 1 && n100 != 11 -> "минута"
        n10 in 2..4 && (n100 < 12 || n100 > 14) -> "минуты"
        else -> "минут"
    }
}

private fun afterRu(m: Int): String = when (m) {
    1 -> "одна минута"
    21 -> "двадцать одна минута"
    2 -> "две минуты"
    3 -> "три минуты"
    4 -> "четыре минуты"
    22 -> "двадцать две минуты"
    23 -> "двадцать три минуты"
    24 -> "двадцать четыре минуты"
    else -> "$m ${minuteTail(m)}"
}

private fun toRu(left: Int): String = when (left) {
    15 -> "без четверти"
    1 -> "без одной минуты"
    21 -> "без двадцати одной минуты"
    5 -> "без пяти"
    10 -> "без десяти"
    20 -> "без двадцати"
    25 -> "без двадцати пяти"
    29 -> "без двадцати девяти"
    else -> if (left % 10 == 1 && left % 100 != 11) "без $left минуты" else "без $left минут"
}

fun meaningRu(h: Int, m: Int): String {
    if (m == 0) return oclockRu(h)
    if (m == 15) return "четверть ${nextOrd(h)}"
    if (m == 30) return "половина ${nextOrd(h)}"
    if (m == 45) return "без четверти ${nextNom(h)}"
    if (m < 30) {
        return when (m) {
            5 -> "пять минут ${nextOrd(h)}"
            10 -> "десять минут ${nextOrd(h)}"
            20 -> "двадцать минут ${nextOrd(h)}"
            25 -> "двадцать пять минут ${nextOrd(h)}"
            else -> "${afterRu(m)} ${nextOrd(h)}"
        }
    }
    return "${toRu(60 - m)} ${nextNom(h)}"
}

fun explainRu(h: Int, m: Int): String {
    val line = "${phraseBare(h, m)} — ${formatDigital(h, m)}, ${meaningRu(h, m)}. "
    return when {
        m == 0 -> line + "Ноль минут: название часа и o'clock."
        m == 15 -> line + "15 минут — это quarter past и тот же час."
        m == 30 -> line + "Half past — половина того же часа, не следующего."
        m == 45 -> line + "45 минут — это quarter to следующего часа."
        m < 30 && (m == 1 || m % 5 != 0) ->
            line + "Минут меньше 30, число некруглое: minute или minutes + past и этот час."
        m < 30 -> line + "Минут меньше 30: считаем past от текущего часа."
        (60 - m) == 1 || (60 - m) % 5 != 0 ->
            line + "Считаем, сколько осталось до следующего часа, и говорим minutes to."
        else -> line + "Минут больше 30: считаем, сколько осталось to до следующего часа."
    }
}

fun explainEn(h: Int, m: Int): String {
    val line = "${phraseBare(h, m)} is ${formatDigital(h, m)}. "
    return when {
        m == 0 -> line + "No minutes: say the hour, then o'clock."
        m == 15 -> line + "Fifteen minutes is quarter past the same hour."
        m == 30 -> line + "Half past stays on this hour, not the next one."
        m == 45 -> line + "Forty-five minutes is quarter to the next hour."
        m < 30 && (m == 1 || m % 5 != 0) ->
            line + "Under thirty minutes, use minute or minutes + past and this hour."
        m < 30 -> line + "Under thirty minutes: count past from the current hour."
        (60 - m) == 1 || (60 - m) % 5 != 0 ->
            line + "Count how many minutes remain until the next hour, then minutes to."
        else -> line + "Over thirty minutes: count what's left to the next hour."
    }
}