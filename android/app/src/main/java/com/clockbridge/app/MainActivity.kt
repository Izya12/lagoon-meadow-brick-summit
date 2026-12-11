package com.clockbridge.app

import android.app.Activity
import android.os.Bundle
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import com.clockbridge.app.platform.Prefs
import com.clockbridge.app.time.formatDigital
import com.clockbridge.app.time.meaningRu
import com.clockbridge.app.ui.ClockView

class MainActivity : Activity() {
    private lateinit var prefs: Prefs
    private lateinit var clock: ClockView

    override fun onCreate(savedInstanceState: Bundle?) {
        prefs = Prefs(this)
        setTheme(if (prefs.dark) R.style.Theme_Clockbridge_Dark else R.style.Theme_Clockbridge)
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        clock = findViewById(R.id.clock)
        clock.darkTheme = prefs.dark
        clock.setTime(com.clockbridge.app.time.ClockTime(10, 10))
        clock.onTimeChanged = { _, _ -> refreshPhrase() }

        findViewById<Button>(R.id.btnEn).setOnClickListener {
            prefs.lang = Prefs.LANG_EN
            paint()
        }
        findViewById<Button>(R.id.btnRu).setOnClickListener {
            prefs.lang = Prefs.LANG_RU
            paint()
        }
        findViewById<Button>(R.id.btnTheme).setOnClickListener {
            prefs.dark = !prefs.dark
            recreate()
        }

        paint()
    }

    private fun paint() {
        val ru = prefs.lang == Prefs.LANG_RU
        val dark = prefs.dark
        val bg = if (dark) 0xFF12171B.toInt() else 0xFFF6F3EE.toInt()
        val ink = if (dark) 0xFFF4EFE6.toInt() else 0xFF1C2430.toInt()
        val muted = if (dark) 0xFFB7B0A6.toInt() else 0xFF5C6570.toInt()
        val accent = if (dark) 0xFFE8A06A.toInt() else 0xFFC45C26.toInt()

        findViewById<LinearLayout>(R.id.root).setBackgroundColor(bg)
        findViewById<TextView>(R.id.title).setTextColor(ink)

        val bestTv = findViewById<TextView>(R.id.best)
        bestTv.setTextColor(muted)
        bestTv.text = if (ru) "Рекорд: ${prefs.bestScore}" else "Best: ${prefs.bestScore}"

        val status = findViewById<TextView>(R.id.status)
        status.setTextColor(muted)
        status.text = if (ru) {
            "Этап 2: перетащите стрелки (шаг 5 мин).\nЯзык уроков: русский · тема: " +
                if (dark) "тёмная" else "светлая"
        } else {
            "Stage 2: drag the hands (5‑minute snap).\nLesson language: English · theme: " +
                if (dark) "dark" else "light"
        }

        val en = findViewById<Button>(R.id.btnEn)
        val ruBtn = findViewById<Button>(R.id.btnRu)
        val theme = findViewById<Button>(R.id.btnTheme)
        en.isEnabled = ru
        ruBtn.isEnabled = !ru
        en.setTextColor(if (ru) muted else accent)
        ruBtn.setTextColor(if (ru) accent else muted)
        theme.setTextColor(ink)
        theme.text = when {
            ru && dark -> "Светлая"
            ru -> "Тёмная"
            dark -> "Light"
            else -> "Dark"
        }

        clock.darkTheme = dark
        refreshPhrase()
    }

    private fun refreshPhrase() {
        val ru = prefs.lang == Prefs.LANG_RU
        val ink = if (prefs.dark) 0xFFF4EFE6.toInt() else 0xFF1C2430.toInt()
        val phraseTv = findViewById<TextView>(R.id.phrase)
        phraseTv.setTextColor(ink)
        val bare = clock.currentPhrase()
        val digital = formatDigital(clock.hour, clock.minute)
        phraseTv.text = if (ru) {
            "$bare\n$digital · ${meaningRu(clock.hour, clock.minute)}"
        } else {
            "$bare · $digital"
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        finish()
    }
}