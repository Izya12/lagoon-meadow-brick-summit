package com.clockbridge.app.time

data class ClockTime(val h: Int, val m: Int) {
    init {
        require(h in 1..12) { "hour must be 1..12" }
        require(m in 0..59) { "minute must be 0..59" }
    }
}

fun formatDigital(h: Int, m: Int): String = "$h:${m.toString().padStart(2, '0')}"

fun hourName(h: Int): String = HOUR_NAMES[h % 12]

fun nextHourName(h: Int): String = HOUR_NAMES[(h % 12 + 1) % 12]

fun addMinutes(h: Int, m: Int, delta: Int): ClockTime {
    var total = (h % 12) * 60 + m + delta
    total %= 720
    if (total < 0) total += 720
    val hh = total / 60
    return ClockTime(if (hh == 0) 12 else hh, total % 60)
}

private val HOUR_NAMES = arrayOf(
    "twelve", "one", "two", "three", "four", "five", "six",
    "seven", "eight", "nine", "ten", "eleven",
)