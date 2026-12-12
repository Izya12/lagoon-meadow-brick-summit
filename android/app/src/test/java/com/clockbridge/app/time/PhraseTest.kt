package com.clockbridge.app.time

import com.clockbridge.app.game.distractorsDistinct
import com.clockbridge.app.game.makeOptions
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import com.clockbridge.app.lesson.LESSONS
import org.junit.Test

class PhraseTest {
    @Test fun oclock() {
        assertEquals("three o'clock", phraseBare(3, 0))
    }

    @Test fun quarterPast() {
        assertEquals("quarter past nine", phraseBare(9, 15))
    }

    @Test fun twentyTo() {
        assertEquals("twenty to three", phraseBare(2, 40))
    }

    @Test fun mediumPoolSize() {
        val pool = buildPool("medium")
        assertEquals(144, pool.size)
        assertEquals(144, pool.map { phraseBare(it.h, it.m) }.toSet().size)
    }

    @Test fun selectTwentyUnique() {
        val pool = buildPool("medium")
        val times = selectGameTimes(pool, 20, rnd = kotlin.random.Random(42))
        assertEquals(20, times.size)
        assertEquals(20, times.map { timeKey(it) }.toSet().size)
    }

    @Test fun eightLessons() {
        assertEquals(8, LESSONS.size)
        LESSONS.forEach { assertTrue(it.optionsEn.size == it.optionsRu.size) }
    }

    @Test fun wrongOptionNeverEqualsAnswer() {
        val correct = ClockTime(3, 15)
        repeat(50) { i ->
            val opts = makeOptions(correct, 4, "medium", rnd = kotlin.random.Random(i))
            assertTrue(distractorsDistinct(correct, opts))
            for (o in opts) {
                if (o.h != correct.h || o.m != correct.m) {
                    assertNotEquals(phraseBare(correct.h, correct.m), phraseBare(o.h, o.m))
                }
            }
        }
    }
}