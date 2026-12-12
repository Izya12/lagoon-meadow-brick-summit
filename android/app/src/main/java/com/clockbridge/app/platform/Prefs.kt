package com.clockbridge.app.platform

import android.content.Context

class Prefs(context: Context) {
    private val sp = context.applicationContext.getSharedPreferences(FILE, Context.MODE_PRIVATE)

    var lang: String
        get() = sp.getString(KEY_LANG, LANG_EN) ?: LANG_EN
        set(value) { sp.edit().putString(KEY_LANG, value).apply() }

    var dark: Boolean
        get() = sp.getBoolean(KEY_DARK, false)
        set(value) { sp.edit().putBoolean(KEY_DARK, value).apply() }

    var bestScore: Int
        get() = sp.getInt(KEY_BEST, 0)
        set(value) { sp.edit().putInt(KEY_BEST, value).apply() }

    var difficulty: String
        get() = sp.getString(KEY_DIFF, DIFF_MEDIUM) ?: DIFF_MEDIUM
        set(value) { sp.edit().putString(KEY_DIFF, value).apply() }

    var hear: Boolean
        get() = sp.getBoolean(KEY_HEAR, true)
        set(value) { sp.edit().putBoolean(KEY_HEAR, value).apply() }

    var muted: Boolean
        get() = sp.getBoolean(KEY_MUTED, false)
        set(value) { sp.edit().putBoolean(KEY_MUTED, value).apply() }

    var snap: Int
        get() = if (sp.getInt(KEY_SNAP, 5) == 1) 1 else 5
        set(value) { sp.edit().putInt(KEY_SNAP, if (value == 1) 1 else 5).apply() }

    var showDigital: Boolean
        get() = sp.getBoolean(KEY_DIGITAL, false)
        set(value) { sp.edit().putBoolean(KEY_DIGITAL, value).apply() }

    companion object {
        const val LANG_EN = "en"
        const val LANG_RU = "ru"
        const val DIFF_EASY = "easy"
        const val DIFF_MEDIUM = "medium"
        const val DIFF_HARD = "hard"

        private const val FILE = "clockbridge"
        private const val KEY_LANG = "lang"
        private const val KEY_DARK = "theme_dark"
        private const val KEY_BEST = "best_score"
        private const val KEY_DIFF = "difficulty"
        private const val KEY_HEAR = "hear"
        private const val KEY_MUTED = "muted"
        private const val KEY_SNAP = "snap"
        private const val KEY_DIGITAL = "show_digital"
    }
}