package com.clockbridge.app

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import kotlin.math.roundToInt

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView
    private lateinit var bridge: NativeBridge

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        applyChrome("light")

        webView = WebView(this)
        setContentView(webView)
        webView.setBackgroundColor(Color.parseColor("#F3ECDF"))
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = true
            allowContentAccess = false
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            useWideViewPort = true
            loadWithOverviewMode = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            if (Build.VERSION.SDK_INT >= 33) {
                isAlgorithmicDarkeningAllowed = false
            } else {
                @Suppress("DEPRECATION")
                forceDark = WebSettings.FORCE_DARK_OFF
            }
        }
        webView.isLongClickable = false
        webView.setOnLongClickListener { true }
        bridge = NativeBridge(this)
        bridge.start()
        webView.addJavascriptInterface(bridge, "ClockbridgeNative")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                return request.url?.scheme != "file"
            }
        }
        ViewCompat.setOnApplyWindowInsetsListener(webView) { _, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val density = resources.displayMetrics.density.coerceAtLeast(1f)
            fun css(px: Int) = (px / density).roundToInt().coerceAtLeast(0)
            webView.evaluateJavascript(
                "document.documentElement.style.setProperty('--safe-top','${css(bars.top)}px');" +
                    "document.documentElement.style.setProperty('--safe-right','${css(bars.right)}px');" +
                    "document.documentElement.style.setProperty('--safe-bottom','${css(bars.bottom)}px');" +
                    "document.documentElement.style.setProperty('--safe-left','${css(bars.left)}px');",
                null
            )
            insets
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (!::webView.isInitialized) { finish(); return }
                webView.evaluateJavascript(
                    "(function(){try{return !!(window.clockbridgeBack&&window.clockbridgeBack());}catch(e){return false;}})()"
                ) { raw -> if (raw != "true") finish() }
            }
        })
        if (savedInstanceState != null) webView.restoreState(savedInstanceState)
        else webView.loadUrl("file:///android_asset/www/index.html")
    }

    fun applyChrome(theme: String) {
        val dark = theme == "dark"
        val bg = if (dark) Color.parseColor("#12171B") else Color.parseColor("#F3ECDF")
        if (::webView.isInitialized) webView.setBackgroundColor(bg)
        window.navigationBarColor = Color.TRANSPARENT
        window.statusBarColor = Color.TRANSPARENT
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        controller.isAppearanceLightStatusBars = !dark
        controller.isAppearanceLightNavigationBars = !dark
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        if (::webView.isInitialized) webView.saveState(outState)
    }
    override fun onPause() {
        if (::webView.isInitialized) webView.onPause()
        super.onPause()
    }
    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) webView.onResume()
    }
    override fun onDestroy() {
        if (::bridge.isInitialized) bridge.shutdown()
        if (::webView.isInitialized) {
            webView.removeJavascriptInterface("ClockbridgeNative")
            webView.destroy()
        }
        super.onDestroy()
    }
}
