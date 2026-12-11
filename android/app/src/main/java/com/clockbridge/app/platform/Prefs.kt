package com.clockbridge.app.platform

import android.content.Context

class Prefs(context: Context) {
    private val sp = context.applicationContext.getSharedPreferences(FILE, Context.MODE_PRIVATE)

    var lang: String
        get() = sp.getString(KEY_LANG, LANG_EN) ?: LANG_EN
        set(value) {
            sp.edit().putString(KEY_LANG, value).apply()
        }

    var dark: Boolean
        get() = sp.getBoolean(KEY_DARK, false)
        set(value) {
            sp.edit().putBoolean(KEY_DARK, value).apply()
        }

    companion object {
        const val LANG_EN = "en"
        const val LANG_RU = "ru"

        private const val FILE = "clockbridge"
        private const val KEY_LANG = "lang"
        private const val KEY_DARK = "theme_dark"
    }
}
