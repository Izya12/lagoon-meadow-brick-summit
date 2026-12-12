package com.clockbridge.app.platform

import android.content.Context
import android.media.AudioManager
import android.media.ToneGenerator
import android.os.Build
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager

class Sfx(context: Context) {
    private val tones = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 70)
    private val vibrator: Vibrator? = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
        val mgr = context.getSystemService(VibratorManager::class.java)
        mgr?.defaultVibrator
    } else {
        @Suppress("DEPRECATION")
        context.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
    }

    var muted: Boolean = false

    fun correct() {
        if (muted) return
        tones.startTone(ToneGenerator.TONE_PROP_ACK, 120)
    }

    fun wrong() {
        if (muted) return
        tones.startTone(ToneGenerator.TONE_PROP_NACK, 160)
        val v = vibrator ?: return
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            v.vibrate(VibrationEffect.createOneShot(40, VibrationEffect.DEFAULT_AMPLITUDE))
        } else {
            @Suppress("DEPRECATION")
            v.vibrate(40)
        }
    }

    fun release() {
        tones.release()
    }
}