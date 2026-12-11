package com.clockbridge.app.ui

import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.util.AttributeSet
import android.view.MotionEvent
import android.view.View
import com.clockbridge.app.time.ClockTime
import com.clockbridge.app.time.phraseBare
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

class ClockView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
) : View(context, attrs) {

    enum class FaceStyle { SCHOOL, MINIMAL, BOLD, NIGHT }

    var hour: Int = 10
        set(v) {
            field = v.coerceIn(1, 12)
            invalidate()
        }

    var minute: Int = 10
        set(v) {
            field = v.coerceIn(0, 59)
            invalidate()
        }

    var faceStyle: FaceStyle = FaceStyle.SCHOOL
    var darkTheme: Boolean = false
    var snapMinutes: Int = 5
    var draggable: Boolean = true

    var onTimeChanged: ((h: Int, m: Int) -> Unit)? = null

    private val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val strokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
    private val handPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { strokeCap = Paint.Cap.ROUND }
    private val hubPaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val tickPaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val numPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        textAlign = Paint.Align.CENTER
    }

    private var dragTarget: Char? = null
    private var cx = 0f
    private var cy = 0f
    private var radius = 0f

    fun setTime(t: ClockTime) {
        hour = t.h
        minute = t.m
    }

    fun currentPhrase(): String = phraseBare(hour, minute)

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        cx = w / 2f
        cy = h / 2f
        radius = min(w, h) * 0.42f

        when (faceStyle) {
            FaceStyle.SCHOOL -> drawSchoolFace(canvas)
            FaceStyle.MINIMAL -> drawMinimalFace(canvas)
            FaceStyle.BOLD -> drawBoldFace(canvas)
            FaceStyle.NIGHT -> drawNightFace(canvas)
        }

        val minAng = minute * 6f
        val hrAng = (hour % 12) * 30f + minute * 0.5f

        drawHand(canvas, minAng, radius * 0.88f, handPaint.strokeWidth * 1.1f, handPaint.color)
        drawHand(canvas, hrAng, radius * 0.58f, handPaint.strokeWidth * 1.8f, handPaint.color)

        hubPaint.color = handPaint.color
        canvas.drawCircle(cx, cy, handPaint.strokeWidth * 2.2f, hubPaint)
    }

    private fun drawSchoolFace(canvas: Canvas) {
        val face = if (darkTheme) 0xFFF4EFE6.toInt() else 0xFFFFFDF8.toInt()
        val rim = if (darkTheme) 0xFF5C4A38.toInt() else 0xFF8B6B4A.toInt()
        fillPaint.color = face
        strokePaint.color = rim
        strokePaint.strokeWidth = radius * 0.06f
        canvas.drawCircle(cx, cy, radius, fillPaint)
        canvas.drawCircle(cx, cy, radius, strokePaint)
        tickPaint.color = if (darkTheme) 0xFF2A2218.toInt() else 0xFF3D3228.toInt()
        numPaint.color = tickPaint.color
        numPaint.textSize = radius * 0.14f
        drawTicks(canvas, majorLen = 0.12f, minorLen = 0.06f, showNumbers = true)
    }

    private fun drawMinimalFace(canvas: Canvas) {
        val face = if (darkTheme) 0xFF1E2830.toInt() else 0xFFFAFAFA.toInt()
        val accent = if (darkTheme) 0xFF90A4AE.toInt() else 0xFF607D8B.toInt()
        fillPaint.color = face
        strokePaint.color = accent
        strokePaint.strokeWidth = radius * 0.012f
        canvas.drawCircle(cx, cy, radius, fillPaint)
        canvas.drawCircle(cx, cy, radius, strokePaint)
        tickPaint.color = accent
        numPaint.color = accent
        numPaint.textSize = radius * 0.12f
        drawTicks(canvas, majorLen = 0.08f, minorLen = 0.04f, showNumbers = false)
    }

    private fun drawBoldFace(canvas: Canvas) {
        val face = if (darkTheme) 0xFF263238.toInt() else 0xFFFFFFFF.toInt()
        val rim = if (darkTheme) 0xFFE8A06A.toInt() else 0xFFC45C26.toInt()
        fillPaint.color = face
        strokePaint.color = rim
        strokePaint.strokeWidth = radius * 0.09f
        canvas.drawCircle(cx, cy, radius, fillPaint)
        canvas.drawCircle(cx, cy, radius, strokePaint)
        tickPaint.color = rim
        numPaint.color = rim
        numPaint.textSize = radius * 0.16f
        handPaint.color = rim
        drawTicks(canvas, majorLen = 0.14f, minorLen = 0.05f, showNumbers = true)
    }

    private fun drawNightFace(canvas: Canvas) {
        fillPaint.color = 0xFF0D1520.toInt()
        strokePaint.color = 0xFF4A6FA5.toInt()
        strokePaint.strokeWidth = radius * 0.02f
        canvas.drawCircle(cx, cy, radius, fillPaint)
        canvas.drawCircle(cx, cy, radius, strokePaint)
        tickPaint.color = 0xFF8EB4E8.toInt()
        numPaint.color = 0xFFB8D4F8.toInt()
        numPaint.textSize = radius * 0.13f
        handPaint.color = 0xFFE8F2FF.toInt()
        drawTicks(canvas, majorLen = 0.1f, minorLen = 0.05f, showNumbers = true)
        val star = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0x66FFFFFF }
        canvas.drawCircle(cx + radius * 0.35f, cy - radius * 0.4f, radius * 0.025f, star)
    }

    private fun drawTicks(canvas: Canvas, majorLen: Float, minorLen: Float, showNumbers: Boolean) {
        handPaint.strokeWidth = radius * 0.035f
        handPaint.color = when (faceStyle) {
            FaceStyle.BOLD -> if (darkTheme) 0xFFE8A06A.toInt() else 0xFFC45C26.toInt()
            FaceStyle.NIGHT -> 0xFFE8F2FF.toInt()
            else -> if (darkTheme) 0xFF2A2218.toInt() else 0xFF1C2430.toInt()
        }
        for (i in 0 until 60) {
            val ang = Math.toRadians((i * 6 - 90).toDouble())
            val isMajor = i % 5 == 0
            val len = if (isMajor) majorLen else minorLen
            val x0 = cx + cos(ang).toFloat() * radius * (1f - len)
            val y0 = cy + sin(ang).toFloat() * radius * (1f - len)
            val x1 = cx + cos(ang).toFloat() * radius * 0.98f
            val y1 = cy + sin(ang).toFloat() * radius * 0.98f
            tickPaint.strokeWidth = if (isMajor) radius * 0.018f else radius * 0.008f
            canvas.drawLine(x0, y0, x1, y1, tickPaint)
            if (showNumbers && isMajor) {
                val n = if (i == 0) 12 else i / 5
                val nx = cx + cos(ang).toFloat() * radius * 0.78f
                val ny = cy + sin(ang).toFloat() * radius * 0.78f + numPaint.textSize * 0.35f
                canvas.drawText(n.toString(), nx, ny, numPaint)
            }
        }
    }

    private fun drawHand(canvas: Canvas, degrees: Float, length: Float, width: Float, color: Int) {
        handPaint.color = color
        handPaint.strokeWidth = width
        val ang = Math.toRadians((degrees - 90).toDouble())
        val x = cx + cos(ang).toFloat() * length
        val y = cy + sin(ang).toFloat() * length
        canvas.drawLine(cx, cy, x, y, handPaint)
    }

    override fun onTouchEvent(event: MotionEvent): Boolean {
        if (!draggable) return super.onTouchEvent(event)
        when (event.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                dragTarget = pickHand(event.x, event.y)
                return dragTarget != null
            }
            MotionEvent.ACTION_MOVE -> {
                if (dragTarget != null) {
                    applyDrag(event.x, event.y, dragTarget!!)
                    return true
                }
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                dragTarget = null
            }
        }
        return super.onTouchEvent(event)
    }

    private fun pickHand(x: Float, y: Float): Char? {
        val dx = x - cx
        val dy = y - cy
        val dist = sqrt(dx * dx + dy * dy)
        if (dist > radius * 1.1f) return null
        val touchAng = normalizeDegrees(Math.toDegrees(atan2(dy.toDouble(), dx.toDouble())).toFloat() + 90f)
        val minAng = minute * 6f
        val hrAng = (hour % 12) * 30f + minute * 0.5f
        val dMin = angularDist(touchAng, minAng)
        val dHr = angularDist(touchAng, hrAng)
        return if (dMin < dHr) 'm' else 'h'
    }

    private fun applyDrag(x: Float, y: Float, target: Char) {
        val dx = x - cx
        val dy = y - cy
        var deg = normalizeDegrees(Math.toDegrees(atan2(dy.toDouble(), dx.toDouble())).toFloat() + 90f)
        if (target == 'm') {
            var m = kotlin.math.round(deg / 6f).toInt() % 60
            if (snapMinutes == 5) m = ((m + 2) / 5) * 5 % 60
            if (m != minute) {
                minute = m
                onTimeChanged?.invoke(hour, minute)
            }
        } else {
            var h = kotlin.math.round(deg / 30f).toInt() % 12
            if (h == 0) h = 12
            val snappedM = if (snapMinutes == 5) ((minute + 2) / 5) * 5 % 60 else minute
            if (h != hour || snappedM != minute) {
                hour = h
                minute = snappedM
                onTimeChanged?.invoke(hour, minute)
            }
        }
    }

    private fun normalizeDegrees(d: Float): Float {
        var x = d % 360f
        if (x < 0) x += 360f
        return x
    }

    private fun angularDist(a: Float, b: Float): Float {
        var d = kotlin.math.abs(a - b) % 360f
        if (d > 180f) d = 360f - d
        return d
    }
}