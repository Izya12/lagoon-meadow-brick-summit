package com.clockbridge.app.time

private val ONES = arrayOf(
    "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
)

fun numWord(n: Int): String {
    if (n < 20) return ONES[n]
    val tens = if (n / 10 == 2) "twenty" else "thirty"
    val ones = n % 10
    return if (ones == 0) tens else "$tens-${ONES[ones]}"
}

/** British English time phrase without leading "It's". */
fun phraseBare(h: Int, m: Int): String {
    val hName = hourName(h)
    val next = nextHourName(h)
    return when (m) {
        0 -> "$hName o'clock"
        15 -> "quarter past $hName"
        30 -> "half past $hName"
        45 -> "quarter to $next"
        5 -> "five past $hName"
        10 -> "ten past $hName"
        20 -> "twenty past $hName"
        25 -> "twenty-five past $hName"
        35 -> "twenty-five to $next"
        40 -> "twenty to $next"
        50 -> "ten to $next"
        55 -> "five to $next"
        else -> if (m < 30) {
            val unit = if (m == 1) " minute" else " minutes"
            "${numWord(m)}$unit past $hName"
        } else {
            val left = 60 - m
            val unit = if (left == 1) " minute" else " minutes"
            "${numWord(left)}$unit to $next"
        }
    }
}

fun spokenFrom(h: Int, m: Int): String = "It's ${phraseBare(h, m)}."

fun digitalSpoken(h: Int, m: Int): String {
    val hour = hourName(h)
    return when {
        m == 0 -> "$hour o'clock"
        m < 10 -> "$hour oh ${numWord(m)}"
        else -> "$hour ${numWord(m)}"
    }
}