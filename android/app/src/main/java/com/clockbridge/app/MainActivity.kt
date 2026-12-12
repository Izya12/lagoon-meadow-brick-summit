package com.clockbridge.app

import android.app.Activity
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.GridLayout
import android.widget.LinearLayout
import android.widget.TextView
import com.clockbridge.app.game.AppMode
import com.clockbridge.app.game.GOAL
import com.clockbridge.app.game.GameSession
import com.clockbridge.app.game.RoundType
import com.clockbridge.app.game.computeStars
import com.clockbridge.app.game.decoyTime
import com.clockbridge.app.game.formatScore
import com.clockbridge.app.game.prepareRound
import com.clockbridge.app.game.questionSpeech
import com.clockbridge.app.game.registerAnswer
import com.clockbridge.app.game.startSession
import com.clockbridge.app.platform.Prefs
import com.clockbridge.app.platform.Sfx
import com.clockbridge.app.platform.Speech
import com.clockbridge.app.time.ClockTime
import com.clockbridge.app.time.addMinutes
import com.clockbridge.app.time.explainEn
import com.clockbridge.app.time.explainRu
import com.clockbridge.app.time.formatDigital
import com.clockbridge.app.time.meaningRu
import com.clockbridge.app.time.phraseBare
import com.clockbridge.app.time.spokenFrom
import com.clockbridge.app.lesson.LESSONS
import com.clockbridge.app.ui.BridgeView
import com.clockbridge.app.ui.ClockView

class MainActivity : Activity() {
    private lateinit var prefs: Prefs
    private lateinit var clock: ClockView
    private lateinit var bridge: BridgeView
    private lateinit var quizGrid: GridLayout
    private val handler = Handler(Looper.getMainLooper())
    private lateinit var speech: Speech
    private lateinit var sfx: Sfx

    private var mode = AppMode.EXPLORE
    private var session: GameSession? = null
    private var pendingAdvance: Runnable? = null
    private var lessonIndex = 0
    private var lessonPick: Int? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        prefs = Prefs(this)
        setTheme(if (prefs.dark) R.style.Theme_Clockbridge_Dark else R.style.Theme_Clockbridge)
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        speech = Speech(this)
        sfx = Sfx(this).apply { muted = prefs.muted }

        clock = findViewById(R.id.clock)
        bridge = findViewById(R.id.bridge)
        quizGrid = findViewById(R.id.quizGrid)
        clock.darkTheme = prefs.dark
        clock.snapMinutes = prefs.snap
        clock.setTime(ClockTime(10, 10))
        clock.onTimeChanged = { _, _ -> if (mode == AppMode.EXPLORE) refreshExplorePhrase() }

        findViewById<Button>(R.id.btnEn).setOnClickListener { prefs.lang = Prefs.LANG_EN; render() }
        findViewById<Button>(R.id.btnRu).setOnClickListener { prefs.lang = Prefs.LANG_RU; render() }
        findViewById<Button>(R.id.btnTheme).setOnClickListener { prefs.dark = !prefs.dark; recreate() }

        findViewById<Button>(R.id.btnExplore).setOnClickListener { goExplore() }
        findViewById<Button>(R.id.btnQuiz).setOnClickListener { goQuizSetup() }
        findViewById<Button>(R.id.btnSet).setOnClickListener { goSetSetup() }
        findViewById<Button>(R.id.btnLearn).setOnClickListener { goLearn() }
        findViewById<Button>(R.id.btnLessonPrev).setOnClickListener { stepLesson(-1) }
        findViewById<Button>(R.id.btnLessonNext).setOnClickListener { stepLesson(1) }

        findViewById<Button>(R.id.nudgeM5).setOnClickListener { nudge(-5) }
        findViewById<Button>(R.id.nudgeM1).setOnClickListener { nudge(-1) }
        findViewById<Button>(R.id.nudgeP1).setOnClickListener { nudge(1) }
        findViewById<Button>(R.id.nudgeP5).setOnClickListener { nudge(5) }
        findViewById<Button>(R.id.btnHear).setOnClickListener { speakCurrent() }
        findViewById<Button>(R.id.btnDigital).setOnClickListener {
            prefs.showDigital = !prefs.showDigital
            render()
        }
        findViewById<Button>(R.id.btnSnap5).setOnClickListener { setSnap(5) }
        findViewById<Button>(R.id.btnSnap1).setOnClickListener { setSnap(1) }

        findViewById<Button>(R.id.diffEasy).setOnClickListener { prefs.difficulty = Prefs.DIFF_EASY; render() }
        findViewById<Button>(R.id.diffMedium).setOnClickListener { prefs.difficulty = Prefs.DIFF_MEDIUM; render() }
        findViewById<Button>(R.id.diffHard).setOnClickListener { prefs.difficulty = Prefs.DIFF_HARD; render() }
        findViewById<Button>(R.id.btnStartGame).setOnClickListener { startGameFromSetup() }
        findViewById<Button>(R.id.btnCheckSet).setOnClickListener { checkSet() }
        findViewById<Button>(R.id.btnAgain).setOnClickListener {
            when (mode) {
                AppMode.QUIZ_END -> goQuizSetup()
                AppMode.SET_END -> goSetSetup()
                else -> {}
            }
        }

        render()
    }

    override fun onDestroy() {
        pendingAdvance?.let { handler.removeCallbacks(it) }
        speech.shutdown()
        sfx.release()
        super.onDestroy()
    }

    private fun ru() = prefs.lang == Prefs.LANG_RU

    private fun goExplore() {
        cancelPending()
        session = null
        mode = AppMode.EXPLORE
        speech.stop()
        render()
    }

    private fun goQuizSetup() {
        cancelPending()
        session = null
        mode = AppMode.QUIZ_SETUP
        speech.stop()
        render()
    }

    private fun goSetSetup() {
        cancelPending()
        session = null
        mode = AppMode.SET_SETUP
        speech.stop()
        render()
    }

    private fun goLearn() {
        cancelPending()
        session = null
        lessonPick = null
        mode = AppMode.LEARN
        speech.stop()
        render()
    }

    private fun stepLesson(delta: Int) {
        val next = lessonIndex + delta
        if (next in LESSONS.indices) {
            lessonIndex = next
            lessonPick = null
            render()
        }
    }

    private fun onLessonAnswer(i: Int) {
        if (mode != AppMode.LEARN || lessonPick != null) return
        lessonPick = i
        val lesson = LESSONS[lessonIndex]
        if (prefs.hear && i == lesson.answer) {
            speech.speak(if (ru()) "Верно" else "Correct")
        }
        render()
    }

    private fun startGameFromSetup() {
        val kind = when (mode) {
            AppMode.QUIZ_SETUP -> "quiz"
            AppMode.SET_SETUP -> "set"
            else -> return
        }
        session = startSession(kind, prefs.difficulty)
        prepareRound(session!!, prefs.difficulty)
        mode = if (kind == "quiz") AppMode.QUIZ_PLAY else AppMode.SET_PLAY
        if (kind == "set") {
            val round = session!!.current!!
            val decoy = decoyTime(round.correct, prefs.difficulty)
            clock.setTime(decoy)
        }
        render()
        beginRoundSpeech()
    }

    private fun beginRoundSpeech() {
        val round = session?.current ?: return
        if (prefs.hear) speech.speak(questionSpeech(round))
    }

    private fun nudge(by: Int) {
        if (mode != AppMode.EXPLORE && mode != AppMode.SET_PLAY) return
        if (session?.feedbackOk != null) return
        val t = addMinutes(clock.hour, clock.minute, by)
        clock.setTime(t)
        if (mode == AppMode.EXPLORE) {
            refreshExplorePhrase()
            if (prefs.hear) speech.speak(phraseBare(clock.hour, clock.minute))
        }
    }

    private fun setSnap(n: Int) {
        prefs.snap = n
        clock.snapMinutes = n
        if (n == 5) {
            val rounded = ((clock.minute + 2) / 5) * 5 % 60
            val t = addMinutes(clock.hour, clock.minute, rounded - clock.minute)
            clock.setTime(t)
        }
        render()
    }

    private fun speakCurrent() {
        when (mode) {
            AppMode.EXPLORE, AppMode.SET_PLAY ->
                speech.speak(spokenFrom(clock.hour, clock.minute))
            AppMode.QUIZ_PLAY -> session?.current?.let { speech.speak(questionSpeech(it)) }
            else -> {}
        }
    }

    private fun onPick(i: Int) {
        val game = session ?: return
        if (mode != AppMode.QUIZ_PLAY || game.feedbackOk != null) return
        val round = game.current ?: return
        val choice = round.options.getOrNull(i) ?: return
        val ok = choice.h == round.h && choice.m == round.m
        round.picked = i
        registerAnswer(game, ok, round)
        if (ok) sfx.correct() else sfx.wrong()
        game.feedbackOk = ok
        render()
        scheduleAdvance(ok)
    }

    private fun checkSet() {
        val game = session ?: return
        if (mode != AppMode.SET_PLAY || game.feedbackOk != null) return
        val round = game.current ?: return
        val ok = clock.hour == round.h && clock.minute == round.m
        registerAnswer(game, ok, round)
        if (ok) sfx.correct() else {
            sfx.wrong()
            clock.setTime(round.correct)
        }
        game.feedbackOk = ok
        render()
        scheduleAdvance(ok)
    }

    private fun scheduleAdvance(ok: Boolean) {
        cancelPending()
        val delay = if (ok) 780L else 1400L
        pendingAdvance = Runnable {
            val game = session ?: return@Runnable
            game.feedbackOk = null
            game.floatPts = 0
            if (game.finished) endGame()
            else {
                game.index += 1
                prepareRound(game, prefs.difficulty)
                if (game.kind == "set") {
                    val round = game.current!!
                    clock.setTime(decoyTime(round.correct, prefs.difficulty))
                }
                render()
                beginRoundSpeech()
            }
        }
        handler.postDelayed(pendingAdvance!!, delay)
    }

    private fun endGame() {
        val game = session ?: return
        game.stars = computeStars(game)
        game.reason = if (game.lives <= 0) "fail" else "clear"
        if (game.score > prefs.bestScore) prefs.bestScore = game.score
        mode = if (game.kind == "quiz") AppMode.QUIZ_END else AppMode.SET_END
        render()
    }

    private fun cancelPending() {
        pendingAdvance?.let { handler.removeCallbacks(it) }
        pendingAdvance = null
    }

    private fun refreshExplorePhrase() {
        findViewById<TextView>(R.id.phrase).text = phraseBare(clock.hour, clock.minute)
        val dig = findViewById<TextView>(R.id.digitalRead)
        if (prefs.showDigital) {
            dig.visibility = View.VISIBLE
            dig.text = formatDigital(clock.hour, clock.minute)
        } else {
            dig.visibility = View.GONE
        }
        val status = findViewById<TextView>(R.id.status)
        status.text = if (ru()) {
            "${meaningRu(clock.hour, clock.minute)}"
        } else {
            "It's ${phraseBare(clock.hour, clock.minute)}."
        }
    }

    private fun render() {
        val dark = prefs.dark
        val ink = if (dark) 0xFFF4EFE6.toInt() else 0xFF1C2430.toInt()
        val muted = if (dark) 0xFFB7B0A6.toInt() else 0xFF5C6570.toInt()
        val accent = if (dark) 0xFFE8A06A.toInt() else 0xFFC45C26.toInt()
        val good = if (dark) 0xFF7CB87F.toInt() else 0xFF2E7D32.toInt()
        val bad = if (dark) 0xFFE57373.toInt() else 0xFFC62828.toInt()

        findViewById<LinearLayout>(R.id.root).setBackgroundColor(if (dark) 0xFF12171B.toInt() else 0xFFF6F3EE.toInt())
        findViewById<TextView>(R.id.title).setTextColor(ink)
        findViewById<TextView>(R.id.best).apply {
            setTextColor(muted)
            text = if (ru()) "Рекорд: ${prefs.bestScore}" else "Best: ${formatScore(prefs.bestScore)}"
        }

        paintLangTheme(ink, muted, accent)

        clock.darkTheme = dark
        bridge.darkTheme = dark

        val explore = mode == AppMode.EXPLORE
        val learn = mode == AppMode.LEARN
        val quizPlay = mode == AppMode.QUIZ_PLAY
        val quizEnd = mode == AppMode.QUIZ_END
        val setPlay = mode == AppMode.SET_PLAY
        val setEnd = mode == AppMode.SET_END
        val setup = mode == AppMode.QUIZ_SETUP || mode == AppMode.SET_SETUP

        findViewById<View>(R.id.exploreBar).visibility = if (explore) View.VISIBLE else View.GONE
        findViewById<View>(R.id.lessonNav).visibility = if (learn) View.VISIBLE else View.GONE
        findViewById<View>(R.id.lessonChoices).visibility = if (learn) View.VISIBLE else View.GONE
        findViewById<View>(R.id.setupPanel).visibility = if (setup) View.VISIBLE else View.GONE
        findViewById<View>(R.id.hud).visibility = if (quizPlay || setPlay) View.VISIBLE else View.GONE
        findViewById<View>(R.id.bridge).visibility = if (quizPlay || quizEnd) View.VISIBLE else View.GONE
        findViewById<View>(R.id.quizGrid).visibility = if (quizPlay) View.VISIBLE else View.GONE
        findViewById<View>(R.id.btnCheckSet).visibility = if (setPlay) View.VISIBLE else View.GONE
        findViewById<View>(R.id.btnAgain).visibility = if (quizEnd || setEnd) View.VISIBLE else View.GONE

        clock.visibility = if (quizPlay) View.GONE else View.VISIBLE
        clock.draggable = explore || setPlay
        if (learn) clock.draggable = false
        val showFine = explore && prefs.snap == 1
        findViewById<Button>(R.id.nudgeM1).visibility = if (showFine) View.VISIBLE else View.GONE
        findViewById<Button>(R.id.nudgeP1).visibility = if (showFine) View.VISIBLE else View.GONE

        findViewById<TextView>(R.id.prompt).apply {
            setTextColor(muted)
            text = when (mode) {
                AppMode.EXPLORE -> if (ru()) "Потяните стрелку" else "Drag a hand"
                AppMode.LEARN -> if (ru()) "Урок ${lessonIndex + 1} из ${LESSONS.size}" else "Lesson ${lessonIndex + 1} of ${LESSONS.size}"
                AppMode.QUIZ_SETUP -> if (ru()) "Кот через мост — $GOAL раундов, 3 жизни" else "Help the cat — $GOAL rounds, 3 lives"
                AppMode.SET_SETUP -> if (ru()) "Поставьте стрелки по фразе" else "Set the hands to the phrase"
                else -> ""
            }
        }

        when (mode) {
            AppMode.EXPLORE -> {
                hideFeedback()
                refreshExplorePhrase()
            }
            AppMode.LEARN -> renderLearn(ink, muted, good, bad)
            AppMode.QUIZ_SETUP, AppMode.SET_SETUP -> renderSetup()
            AppMode.QUIZ_PLAY -> renderQuizPlay(ink, muted, good, bad)
            AppMode.SET_PLAY -> renderSetPlay(ink, muted, good, bad)
            AppMode.QUIZ_END, AppMode.SET_END -> renderEnd(ink, muted)
        }

        styleModeTab(R.id.btnExplore, explore)
        styleModeTab(R.id.btnQuiz, mode.name.startsWith("QUIZ"))
        styleModeTab(R.id.btnSet, mode.name.startsWith("SET"))
        styleModeTab(R.id.btnLearn, learn)
    }

    private fun renderLearn(ink: Int, muted: Int, good: Int, bad: Int) {
        hideFeedback()
        quizGrid.removeAllViews()
        val lesson = LESSONS[lessonIndex]
        val ru = ru()
        val ex = lesson.examples.firstOrNull()
        if (ex != null) clock.setTime(ClockTime(ex.h, ex.m))

        findViewById<TextView>(R.id.phrase).apply {
            setTextColor(ink)
            text = if (ru) lesson.titleRu else lesson.titleEn
        }

        val body = buildString {
            val paras = if (ru) lesson.parasRu else lesson.parasEn
            for (p in paras) append(p).append("\n\n")
            append(if (ru) lesson.ruleRu else lesson.ruleEn).append("\n\n")
            for (e in lesson.examples) {
                append("• ").append(lesson.exampleLine(e, ru)).append("\n")
            }
            append("\n").append(if (ru) lesson.askRu else lesson.askEn)
        }
        findViewById<TextView>(R.id.status).apply {
            setTextColor(muted)
            text = body
        }
        findViewById<TextView>(R.id.digitalRead).visibility = View.GONE

        val pips = findViewById<TextView>(R.id.lessonPips)
        pips.setTextColor(muted)
        pips.text = (1..LESSONS.size).joinToString(" ") { i ->
            if (i - 1 == lessonIndex) "●" else "○"
        }
        findViewById<Button>(R.id.btnLessonPrev).isEnabled = lessonIndex > 0
        findViewById<Button>(R.id.btnLessonNext).isEnabled = lessonIndex < LESSONS.lastIndex

        val choices = findViewById<LinearLayout>(R.id.lessonChoices)
        choices.removeAllViews()
        val opts = if (ru) lesson.optionsRu else lesson.optionsEn
        opts.forEachIndexed { i, label ->
            val b = Button(this).apply {
                text = label
                isAllCaps = false
                if (lessonPick != null) {
                    isEnabled = false
                    setTextColor(
                        when {
                            i == lesson.answer -> good
                            i == lessonPick -> bad
                            else -> muted
                        },
                    )
                } else {
                    setOnClickListener { onLessonAnswer(i) }
                }
            }
            choices.addView(b)
        }

        if (lessonPick != null) {
            findViewById<TextView>(R.id.feedback).apply {
                visibility = View.VISIBLE
                setTextColor(if (lessonPick == lesson.answer) good else bad)
                text = if (lessonPick == lesson.answer) {
                    if (ru) "Верно!" else "Correct!"
                } else {
                    if (ru) "Не совсем." else "Not quite."
                }
            }
            findViewById<TextView>(R.id.gloss).apply {
                visibility = View.VISIBLE
                setTextColor(muted)
                text = if (ru) lesson.whyRu else lesson.whyEn
            }
        } else {
            hideFeedback()
        }
    }

    private fun renderSetup() {
        hideFeedback()
        quizGrid.removeAllViews()
        findViewById<TextView>(R.id.phrase).text = ""
        findViewById<TextView>(R.id.digitalRead).visibility = View.GONE
        val lead = findViewById<TextView>(R.id.setupLead)
        lead.text = when (prefs.difficulty) {
            Prefs.DIFF_EASY -> if (ru()) "Лёгко: o'clock, quarter, half" else "Easy: o'clock, quarter, half"
            Prefs.DIFF_HARD -> if (ru()) "Сложно: любая минута" else "Hard: any minute"
            else -> if (ru()) "Средне: каждые 5 минут" else "Medium: every 5 minutes"
        }
        findViewById<Button>(R.id.btnStartGame).text =
            if (ru()) "Начать" else "Start"
        findViewById<TextView>(R.id.status).text = ""
    }

    private fun renderQuizPlay(ink: Int, muted: Int, good: Int, bad: Int) {
        val game = session ?: return
        val round = game.current ?: return
        findViewById<TextView>(R.id.lives).apply {
            setTextColor(if (game.lives > 1) ink else bad)
            text = "♥".repeat(game.lives.coerceAtLeast(0)) + "♡".repeat((3 - game.lives).coerceAtLeast(0))
        }
        findViewById<TextView>(R.id.roundLabel).apply {
            setTextColor(muted)
            text = "${game.index + 1} / ${game.rounds.size}"
        }
        findViewById<TextView>(R.id.scoreLabel).apply {
            setTextColor(ink)
            val extra = if (game.floatPts > 0) " +${game.floatPts}" else ""
            text = "${formatScore(game.score)}$extra"
        }
        bridge.totalPlanks = game.rounds.size
        bridge.answered = game.results.size
        bridge.results = game.results.toList()

        val shown = if (round.useIts) "It's ${round.bare}" else round.bare
        val phraseTv = findViewById<TextView>(R.id.phrase)
        val digTv = findViewById<TextView>(R.id.digitalRead)
        phraseTv.setTextColor(ink)
        when (round.type) {
            RoundType.TO_PHRASE -> {
                phraseTv.text = if (ru()) "Какая фраза?" else "Which phrase?"
                digTv.visibility = View.VISIBLE
                digTv.setTextColor(ink)
                digTv.text = formatDigital(round.h, round.m)
            }
            RoundType.TO_DIGITAL -> {
                digTv.visibility = View.GONE
                phraseTv.text = if (ru()) "Какое время?\n$shown" else "Which digital time?\n$shown"
            }
            else -> {
                digTv.visibility = View.GONE
                phraseTv.text = if (ru()) "Какие часы?\n$shown" else "Which clock?\n$shown"
            }
        }

        rebuildQuizGrid(round, game.feedbackOk != null, good, bad)
        showFeedback(game, round, good, bad)
    }

    private fun renderSetPlay(ink: Int, muted: Int, good: Int, bad: Int) {
        val game = session ?: return
        val round = game.current ?: return
        findViewById<TextView>(R.id.lives).apply {
            setTextColor(ink)
            text = "♥".repeat(game.lives) + "♡".repeat(3 - game.lives)
        }
        findViewById<TextView>(R.id.roundLabel).text = "${game.index + 1} / ${game.rounds.size}"
        findViewById<TextView>(R.id.scoreLabel).text = formatScore(game.score)
        bridge.visibility = View.GONE

        val shown = if (round.useIts) "It's ${round.bare}" else round.bare
        findViewById<TextView>(R.id.phrase).apply {
            setTextColor(ink)
            text = shown
        }
        findViewById<TextView>(R.id.digitalRead).visibility =
            if (prefs.showDigital) View.VISIBLE else View.GONE
        if (prefs.showDigital) {
            findViewById<TextView>(R.id.digitalRead).text = formatDigital(clock.hour, clock.minute)
        }
        findViewById<TextView>(R.id.status).text =
            if (ru()) "Поставьте стрелки и нажмите Check" else "Move the hands, then Check"
        showFeedback(game, round, good, bad)
    }

    private fun renderEnd(ink: Int, muted: Int) {
        val game = session ?: return
        hideFeedback()
        quizGrid.removeAllViews()
        clock.visibility = View.GONE
        val won = game.reason == "clear"
        findViewById<TextView>(R.id.phrase).apply {
            setTextColor(ink)
            text = when {
                won && ru() -> "Кот перешёл мост!"
                !won && ru() -> "Жизни кончились"
                won -> "The cat crossed the bridge!"
                else -> "Out of lives"
            }
        }
        findViewById<TextView>(R.id.digitalRead).visibility = View.VISIBLE
        findViewById<TextView>(R.id.digitalRead).apply {
            setTextColor(ink)
            text = "★".repeat(game.stars) + "  ${formatScore(game.score)}"
        }
        bridge.answered = game.results.size
        bridge.results = game.results.toList()
        findViewById<Button>(R.id.btnAgain).text = if (ru()) "Ещё раз" else "Play again"
        findViewById<TextView>(R.id.status).apply {
            setTextColor(muted)
            text = if (ru()) "${game.correct} из ${game.answered} верно" else "${game.correct} of ${game.answered} correct"
        }
    }

    private fun rebuildQuizGrid(round: com.clockbridge.app.game.Round, locked: Boolean, good: Int, bad: Int) {
        quizGrid.removeAllViews()
        val dp = resources.displayMetrics.density
        val size = (110 * dp).toInt()
        round.options.forEachIndexed { i, t ->
            val cell = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER
                setPadding(4, 4, 4, 4)
            }
            val label = TextView(this).apply {
                gravity = Gravity.CENTER
                textSize = 14f
            }
            if (round.type == RoundType.ANALOG) {
                val mini = ClockView(this).apply {
                    layoutParams = LinearLayout.LayoutParams(size, size)
                    darkTheme = prefs.dark
                    draggable = false
                    faceStyle = ClockView.FaceStyle.entries[round.faceStyleIndex % 4]
                    setTime(t)
                }
                cell.addView(mini)
                label.text = "${i + 1}"
            } else if (round.type == RoundType.TO_PHRASE) {
                label.text = "${i + 1}. ${phraseBare(t.h, t.m)}"
            } else {
                label.text = "${i + 1}. ${formatDigital(t.h, t.m)}"
            }
            cell.addView(label)
            val ok = t.h == round.h && t.m == round.m
            if (locked) {
                label.setTextColor(when {
                    ok -> good
                    round.picked == i -> bad
                    else -> 0xFF888888.toInt()
                })
            }
            if (!locked) {
                cell.setOnClickListener { onPick(i) }
            }
            val params = GridLayout.LayoutParams().apply {
                width = GridLayout.LayoutParams.MATCH_PARENT
                height = GridLayout.LayoutParams.WRAP_CONTENT
                columnSpec = GridLayout.spec(i % 2, 1f)
                rowSpec = GridLayout.spec(i / 2)
            }
            quizGrid.addView(cell, params)
        }
    }

    private fun showFeedback(game: GameSession, round: com.clockbridge.app.game.Round, good: Int, bad: Int) {
        val fb = findViewById<TextView>(R.id.feedback)
        val gloss = findViewById<TextView>(R.id.gloss)
        if (game.feedbackOk == null) {
            fb.visibility = View.GONE
            gloss.visibility = View.GONE
            return
        }
        fb.visibility = View.VISIBLE
        gloss.visibility = View.VISIBLE
        val ok = game.feedbackOk!!
        fb.setTextColor(if (ok) good else bad)
        fb.text = if (ok) {
            if (ru()) "Верно!" else "Yes — that's the one."
        } else {
            if (ru()) "Не совсем. ${round.bare}." else "Not quite. ${round.bare}."
        }
        gloss.setTextColor(if (prefs.dark) 0xFFB7B0A6.toInt() else 0xFF5C6570.toInt())
        gloss.text = if (ru()) explainRu(round.h, round.m) else explainEn(round.h, round.m)
    }

    private fun hideFeedback() {
        findViewById<TextView>(R.id.feedback).visibility = View.GONE
        findViewById<TextView>(R.id.gloss).visibility = View.GONE
    }

    private fun paintLangTheme(ink: Int, muted: Int, accent: Int) {
        val ru = ru()
        findViewById<Button>(R.id.btnEn).apply { isEnabled = ru; setTextColor(if (ru) muted else accent) }
        findViewById<Button>(R.id.btnRu).apply { isEnabled = !ru; setTextColor(if (ru) accent else muted) }
        findViewById<Button>(R.id.btnTheme).apply {
            setTextColor(ink)
            text = when {
                ru && prefs.dark -> "Светлая"
                ru -> "Тёмная"
                prefs.dark -> "Light"
                else -> "Dark"
            }
        }
        findViewById<Button>(R.id.btnHear).text = if (ru()) "Слушать" else "Hear"
        findViewById<Button>(R.id.btnDigital).text =
            if (prefs.showDigital) (if (ru()) "Скрыть цифры" else "Hide digital")
            else (if (ru()) "Цифры" else "Digital")
    }

    private fun styleModeTab(id: Int, on: Boolean) {
        findViewById<Button>(id).alpha = if (on) 1f else 0.55f
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when (mode) {
            AppMode.EXPLORE -> finish()
            AppMode.QUIZ_PLAY, AppMode.SET_PLAY -> {
                cancelPending()
                if (mode == AppMode.QUIZ_PLAY) goQuizSetup() else goSetSetup()
            }
            AppMode.QUIZ_END -> goQuizSetup()
            AppMode.SET_END -> goSetSetup()
            AppMode.QUIZ_SETUP, AppMode.SET_SETUP, AppMode.LEARN -> goExplore()
        }
    }
}