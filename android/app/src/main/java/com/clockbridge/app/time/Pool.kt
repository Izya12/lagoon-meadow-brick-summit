package com.clockbridge.app.time

import kotlin.random.Random

fun minutesFor(difficulty: String): List<Int> = when (difficulty) {
    "easy" -> listOf(0, 15, 30, 45)
    "medium" -> (0 until 60 step 5).toList()
    else -> (0 until 60).toList()
}

fun buildPool(difficulty: String, side: String = "all"): List<ClockTime> {
    val minutes = minutesFor(difficulty).filter { m ->
        when (side) {
            "past" -> m in 1..30
            "to" -> m in 31..59
            else -> true
        }
    }
    return buildList {
        for (h in 1..12) {
            for (m in minutes) add(ClockTime(h, m))
        }
    }
}

fun timeKey(t: ClockTime): String = "${t.h}:${t.m}"

private fun shuffleCopy(arr: List<ClockTime>, rnd: Random = Random.Default): MutableList<ClockTime> {
    val a = arr.toMutableList()
    for (i in a.lastIndex downTo 1) {
        val j = rnd.nextInt(i + 1)
        val tmp = a[i]
        a[i] = a[j]
        a[j] = tmp
    }
    return a
}

private fun sideOf(m: Int): String = when {
    m == 0 -> "hour"
    m <= 30 -> "past"
    else -> "to"
}

private fun circHour(a: Int, b: Int): Int {
    val d = kotlin.math.abs(a - b)
    return kotlin.math.min(d, 12 - d)
}

/** Shuffle pool, take [count], spread similar neighbours apart. */
fun selectGameTimes(pool: List<ClockTime>, count: Int, rnd: Random = Random.Default): List<ClockTime> {
    val copy = shuffleCopy(pool, rnd).take(count.coerceAtMost(pool.size)).map { ClockTime(it.h, it.m) }.toMutableList()
    if (copy.size <= 2) return copy
    val remain = shuffleCopy(copy, rnd)
    val out = mutableListOf(remain.removeAt(remain.lastIndex))
    while (remain.isNotEmpty()) {
        val prev = out.last()
        val prev2 = if (out.size > 1) out[out.size - 2] else null
        var bestI = 0
        var best = Double.NEGATIVE_INFINITY
        for (i in remain.indices) {
            val t = remain[i]
            var score = circHour(prev.h, t.h) * 4.0 + kotlin.math.min(kotlin.math.abs(prev.m - t.m), 30) / 5.0
            if (sideOf(prev.m) == sideOf(t.m)) score -= 3.2
            if (prev2 != null && sideOf(prev2.m) == sideOf(prev.m) && sideOf(prev.m) == sideOf(t.m)) score -= 3.0
            if (circHour(prev.h, t.h) == 0) score -= 5.0
            if (prev.m == t.m) score -= 2.0
            score += rnd.nextDouble() * 0.35
            if (score > best) {
                best = score
                bestI = i
            }
        }
        out.add(remain.removeAt(bestI))
    }
    return out
}