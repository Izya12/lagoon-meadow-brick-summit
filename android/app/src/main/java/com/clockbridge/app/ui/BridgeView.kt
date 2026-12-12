package com.clockbridge.app.ui

import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.util.AttributeSet
import android.view.View
import kotlin.math.min

class BridgeView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
) : View(context, attrs) {

    var totalPlanks: Int = 20
        set(v) { field = v; invalidate() }
    var answered: Int = 0
        set(v) { field = v; invalidate() }
    var results: List<Boolean> = emptyList()
        set(v) { field = v; invalidate() }
    var darkTheme: Boolean = false
        set(v) { field = v; invalidate() }

    private val water = Paint(Paint.ANTI_ALIAS_FLAG)
    private val plank = Paint(Paint.ANTI_ALIAS_FLAG)
    private val cat = Path()

    init {
        cat.moveTo(0f, 0f)
        cat.cubicTo(8f, -6f, 18f, -4f, 22f, 2f)
        cat.cubicTo(26f, 8f, 22f, 16f, 12f, 18f)
        cat.cubicTo(4f, 16f, -4f, 10f, 0f, 0f)
        cat.close()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        val railY = h * 0.55f
        water.color = if (darkTheme) 0xFF1A3A52.toInt() else 0xFF6BA3C7.toInt()
        canvas.drawRect(0f, railY + 8f, w, h, water)

        val n = totalPlanks.coerceAtLeast(1)
        val gap = w / (n + 1)
        for (i in 0 until n) {
            val cx = gap * (i + 1)
            plank.color = when {
                i < results.size && results[i] -> if (darkTheme) 0xFF5A8F5E.toInt() else 0xFF4A9B50.toInt()
                i < results.size && !results[i] -> if (darkTheme) 0xFF8B4545.toInt() else 0xFFB84A4A.toInt()
                i == answered && answered < n -> if (darkTheme) 0xFFE8A06A.toInt() else 0xFFC45C26.toInt()
                else -> if (darkTheme) 0xFF4A4038.toInt() else 0xFFB8A898.toInt()
            }
            canvas.drawRoundRect(cx - 12f, railY - 6f, cx + 12f, railY + 10f, 4f, 4f, plank)
        }

        val ratio = if (n == 0) 0f else answered.toFloat() / n
        val catX = ratio * (w - 48f)
        canvas.save()
        canvas.translate(catX, railY - 22f)
        val catPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = if (darkTheme) 0xFFE8C99A.toInt() else 0xFF2C2218.toInt()
        }
        canvas.drawPath(cat, catPaint)
        canvas.restore()
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val w = MeasureSpec.getSize(widthMeasureSpec)
        val h = (min(w / 4f, resources.displayMetrics.density * 56)).toInt().coerceAtLeast(48)
        setMeasuredDimension(w, h)
    }
}