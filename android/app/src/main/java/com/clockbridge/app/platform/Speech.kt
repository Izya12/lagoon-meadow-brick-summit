package com.clockbridge.app.platform

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import java.util.Locale

class Speech(context: Context) : TextToSpeech.OnInitListener {
    private var tts: TextToSpeech? = null
    private var ready = false
    private val appContext = context.applicationContext
    private val handler = Handler(Looper.getMainLooper())

    init {
        tts = TextToSpeech(appContext, this)
    }

    override fun onInit(status: Int) {
        val engine = tts ?: return
        if (status != TextToSpeech.SUCCESS) return
        var ok = engine.setLanguage(Locale.UK) >= TextToSpeech.LANG_AVAILABLE
        if (!ok) ok = engine.setLanguage(Locale.US) >= TextToSpeech.LANG_AVAILABLE
        ready = ok
    }

    fun speak(text: String, flush: Boolean = true) {
        if (!ready) return
        val engine = tts ?: return
        handler.post {
            if (flush) engine.stop()
            engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, "cb-${System.nanoTime()}")
        }
    }

    fun stop() {
        tts?.stop()
    }

    fun shutdown() {
        tts?.shutdown()
        tts = null
        ready = false
    }
}