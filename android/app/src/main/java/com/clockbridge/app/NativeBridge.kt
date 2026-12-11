package com.clockbridge.app

import android.os.VibrationEffect
import android.os.Vibrator
import android.speech.tts.TextToSpeech
import android.webkit.JavascriptInterface
import java.util.Locale

/** On-device speech, haptics, and system-bar theme. Calls arrive off the UI thread. */
class NativeBridge(private val activity: MainActivity) {
    private var tts: TextToSpeech? = null
    @Volatile private var ready = false

    fun start() {
        tts = TextToSpeech(activity) { status ->
            if (status != TextToSpeech.SUCCESS) return@TextToSpeech
            val engine = tts ?: return@TextToSpeech
            val uk = engine.setLanguage(Locale.UK)
            if (uk == TextToSpeech.LANG_MISSING_DATA || uk == TextToSpeech.LANG_NOT_SUPPORTED) {
                engine.language = Locale.ENGLISH
            }
            engine.setSpeechRate(0.92f)
            ready = true
        }
    }

    @JavascriptInterface
    fun speak(text: String) {
        if (text.isBlank()) return
        activity.runOnUiThread {
            if (!ready) return@runOnUiThread
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "clockbridge")
        }
    }

    @JavascriptInterface
    fun stop() {
        activity.runOnUiThread { tts?.stop() }
    }

    @JavascriptInterface
    fun setTheme(theme: String) {
        activity.runOnUiThread { activity.applyChrome(theme) }
    }

    @JavascriptInterface
    fun buzz(kind: String) {
        activity.runOnUiThread {
            val vib = activity.getSystemService(Vibrator::class.java) ?: return@runOnUiThread
            if (!vib.hasVibrator()) return@runOnUiThread
            val effect = if (kind == "ok") VibrationEffect.EFFECT_CLICK else VibrationEffect.EFFECT_DOUBLE_CLICK
            vib.vibrate(VibrationEffect.createPredefined(effect))
        }
    }

    fun shutdown() {
        ready = false
        tts?.stop()
        tts?.shutdown()
        tts = null
    }
}
