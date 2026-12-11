package com.clockbridge.app.game

import com.clockbridge.app.time.ClockTime
import com.clockbridge.app.time.addMinutes
import com.clockbridge.app.time.buildPool
import com.clockbridge.app.time.phraseBare
import com.clockbridge.app.time.timeKey
import kotlin.random.Random

fun gridFor(difficulty: String): String = when (difficulty) {
    "easy" -> "easy"
    "medium" -> "medium"
    else -> "hard"
}

private fun onGrid(m: Int, grid: String): Boolean = when (grid) {
    "easy" -> m == 0 || m == 15 || m == 30 || m == 45
    "medium" -> m % 5 == 0
    else -> m in 0..59
}

private fun mirrors(t: ClockTime): List<ClockTime> {
    val prev = if (t.h == 1) 12 else t.h - 1
    val next = if (t.h == 12) 1 else t.h + 1
    return if (t.m == 0) {
        listOf(
            ClockTime(t.h, 15),
            ClockTime(prev, 45),
            ClockTime(t.h, 30),
            ClockTime(next, 0),
            ClockTime(prev, 0),
        )
    } else if (t.m <= 30) {
        val toMin = (60 - t.m) % 60
        listOf(
            ClockTime(prev, toMin),
            ClockTime(t.h, toMin),
            ClockTime(next, t.m),
            ClockTime(prev, t.m),
        )
    } else {
        val x = 60 - t.m
        listOf(
            ClockTime(next, x),
            ClockTime(t.h, x),
            ClockTime(prev, t.m),
            ClockTime(next, t.m),
        )
    }
}

private fun shuffleTimes(arr: List<ClockTime>, rnd: Random = Random.Default): List<ClockTime> {
    val a = arr.toMutableList()
    for (i in a.lastIndex downTo 1) {
        val j = rnd.nextInt(i + 1)
        val tmp = a[i]
        a[i] = a[j]
        a[j] = tmp
    }
    return a
}

fun makeOptions(correct: ClockTime, n: Int, difficulty: String, rnd: Random = Random.Default): List<ClockTime> {
    val grid = gridFor(difficulty)
    val seen = mutableSetOf(timeKey(correct))
    val out = mutableListOf<ClockTime>()

    fun push(t: ClockTime?) {
        if (t == null || out.size >= n - 1) return
        if (!onGrid(t.m, grid)) return
        val k = timeKey(t)
        if (k in seen) return
        seen.add(k)
        out.add(t)
    }

    val deltas = intArrayOf(1, -1, 5, -5, 10, -10, 15, -15, 30, 60, -60)
    for (d in deltas) push(addMinutes(correct.h, correct.m, d))
    for (m in mirrors(correct)) push(m)
    val pool = shuffleTimes(buildPool(grid), rnd)
    for (t in pool) {
        if (out.size >= n - 1) break
        push(t)
    }

  return shuffleTimes(listOf(correct) + out.take(n - 1), rnd)
}

/** True if no distractor phrase equals the correct answer phrase. */
fun distractorsDistinct(correct: ClockTime, options: List<ClockTime>): Boolean {
    val ans = phraseBare(correct.h, correct.m)
    val wrong = options.filter { it.h != correct.h || it.m != correct.m }
    return wrong.none { phraseBare(it.h, it.m) == ans }
}