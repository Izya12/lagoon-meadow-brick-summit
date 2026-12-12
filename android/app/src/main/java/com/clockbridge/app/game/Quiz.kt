package com.clockbridge.app.game

import com.clockbridge.app.time.ClockTime
import com.clockbridge.app.time.buildPool
import com.clockbridge.app.time.digitalSpoken
import com.clockbridge.app.time.phraseBare
import com.clockbridge.app.time.selectGameTimes
import com.clockbridge.app.time.spokenFrom
import kotlin.random.Random

const val GOAL = 20

enum class AppMode {
    EXPLORE, LEARN,
    QUIZ_SETUP, QUIZ_PLAY, QUIZ_END,
    SET_SETUP, SET_PLAY, SET_END,
}

enum class RoundType { ANALOG, TO_PHRASE, TO_DIGITAL, SET }

data class Round(
    val h: Int,
    val m: Int,
    val type: RoundType = RoundType.ANALOG,
    var options: List<ClockTime> = emptyList(),
    var faceStyleIndex: Int = 0,
    var useIts: Boolean = false,
    var picked: Int = -1,
    var peeked: Boolean = false,
    var startedAt: Long = 0L,
    var points: Int = 0,
) {
    val correct: ClockTime get() = ClockTime(h, m)
    val bare: String get() = phraseBare(h, m)
}

data class GameSession(
    val kind: String,
    val rounds: List<Round>,
    var index: Int = 0,
    var lives: Int = 3,
    var score: Int = 0,
    var streak: Int = 0,
    var bestStreak: Int = 0,
    var correct: Int = 0,
    var answered: Int = 0,
    val results: MutableList<Boolean> = mutableListOf(),
    var feedbackOk: Boolean? = null,
    var floatPts: Int = 0,
    var stars: Int = 0,
    var reason: String? = null,
) {
    val current: Round? get() = rounds.getOrNull(index)
    val finished: Boolean get() = lives <= 0 || answered >= rounds.size
}

fun formatScore(n: Int): String = "%,d".format(java.util.Locale.UK, n)

fun optionCount(type: RoundType, difficulty: String): Int {
    if (type != RoundType.ANALOG) return 4
    if (difficulty == "easy") return 4
    return 4
}

fun assignTypes(times: List<ClockTime>, difficulty: String, rnd: Random = Random.Default): List<Round> {
    if (difficulty != "expert") {
        return times.map { Round(it.h, it.m, RoundType.ANALOG) }
    }
    val n = times.size
    var nPhrase = maxOf(1, (n * 0.25).toInt())
    var nDigital = maxOf(1, (n * 0.25).toInt())
    var nAnalog = n - nPhrase - nDigital
    if (nAnalog < 1) nAnalog = 1
    val types = mutableListOf<RoundType>()
    repeat(nAnalog) { types.add(RoundType.ANALOG) }
    repeat(nPhrase) { types.add(RoundType.TO_PHRASE) }
    repeat(nDigital) { types.add(RoundType.TO_DIGITAL) }
    while (types.size < n) types.add(RoundType.ANALOG)
    while (types.size > n) types.removeAt(types.lastIndex)
    shuffleTypes(types, rnd)
    for (pass in 0 until 6) {
        for (i in 2 until types.size) {
            if (types[i] == types[i - 1] && types[i] == types[i - 2]) {
                val j = (i + 1 until types.size).firstOrNull { types[it] != types[i] } ?: continue
                val tmp = types[i]
                types[i] = types[j]
                types[j] = tmp
            }
        }
    }
    return times.mapIndexed { idx, t -> Round(t.h, t.m, types.getOrElse(idx) { RoundType.ANALOG }) }
}

private fun shuffleTypes(types: MutableList<RoundType>, rnd: Random) {
    for (i in types.lastIndex downTo 1) {
        val j = rnd.nextInt(i + 1)
        val tmp = types[i]
        types[i] = types[j]
        types[j] = tmp
    }
}

fun startSession(
    kind: String,
    difficulty: String,
    side: String = "all",
    rnd: Random = Random.Default,
): GameSession {
    val pool = buildPool(difficulty, side)
    val picked = selectGameTimes(pool, GOAL, rnd)
    val rounds = if (kind == "set") {
        picked.map { Round(it.h, it.m, RoundType.SET) }
    } else {
        assignTypes(picked, difficulty, rnd)
    }
    return GameSession(kind, rounds)
}

fun questionSpeech(round: Round): String = when (round.type) {
    RoundType.TO_PHRASE -> digitalSpoken(round.h, round.m)
    else -> spokenFrom(round.h, round.m)
}

fun prepareRound(session: GameSession, difficulty: String, rnd: Random = Random.Default) {
    val round = session.current ?: return
    round.useIts = rnd.nextBoolean()
    round.picked = -1
    round.peeked = false
    round.startedAt = System.currentTimeMillis()
    if (session.kind == "quiz") {
        round.faceStyleIndex = session.index % 4
        round.options = makeOptions(round.correct, optionCount(round.type, difficulty), difficulty, rnd)
    }
}

fun awardPoints(elapsedMs: Long, streak: Int, peeked: Boolean): Int {
    val speed = maxOf(0, (90 - elapsedMs / 100).toInt())
    val bonus = maxOf(0, minOf(streak, 8) - 1) * 15
    var pts = 100 + speed + bonus
    if (peeked) pts = (pts / 2.0).toInt()
    return pts
}

fun registerAnswer(session: GameSession, ok: Boolean, round: Round) {
    val elapsed = System.currentTimeMillis() - round.startedAt
    session.answered += 1
    session.results.add(ok)
    if (ok) {
        session.streak += 1
        if (session.streak > session.bestStreak) session.bestStreak = session.streak
        session.correct += 1
        val pts = awardPoints(elapsed, session.streak, round.peeked)
        round.points = pts
        session.score += pts
        session.floatPts = pts
    } else {
        session.streak = 0
        round.points = 0
        session.floatPts = 0
        session.lives -= 1
    }
}

fun computeStars(session: GameSession): Int {
    val played = maxOf(1, session.answered)
    val acc = session.correct.toDouble() / played
    val finished = session.lives > 0 && session.answered >= session.rounds.size
    if (finished && acc >= 0.9) return 3
    if (finished && acc >= 0.6) return 2
    if (!finished && session.correct >= 12 && acc >= 0.75) return 2
    return 1
}

fun decoyTime(answer: ClockTime, difficulty: String, rnd: Random = Random.Default): ClockTime {
    val grid = gridFor(difficulty)
    val pool = buildPool(grid).filter { it.h != answer.h || it.m != answer.m }
    return pool[rnd.nextInt(pool.size)]
}