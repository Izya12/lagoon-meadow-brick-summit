package com.clockbridge.app

import android.app.Activity
import android.os.Bundle
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import com.clockbridge.app.platform.Prefs

class MainActivity : Activity() {
    private lateinit var prefs: Prefs

    override fun onCreate(savedInstanceState: Bundle?) {
        prefs = Prefs(this)
        setTheme(if (prefs.dark) R.style.Theme_Clockbridge_Dark else R.style.Theme_Clockbridge)
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        paint()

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
        val status = findViewById<TextView>(R.id.status)
        status.setTextColor(ink)
        status.text = if (ru) {
            "Язык уроков: русский\nТема: " + if (dark) "тёмная" else "светлая"
        } else {
            "Lesson language: English\nTheme: " + if (dark) "dark" else "light"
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
    }
}
