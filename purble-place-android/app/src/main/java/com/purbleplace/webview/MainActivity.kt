package com.purbleplace.webview

import android.annotation.SuppressLint
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.View
import android.view.WindowManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.ProgressBar
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import java.io.ByteArrayInputStream

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var progress: ProgressBar
    private lateinit var errorText: TextView
    private lateinit var portada: View
    private var loadFailed = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            val params = window.attributes
            params.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            window.attributes = params
        }
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.statusBarColor = Color.TRANSPARENT
        window.navigationBarColor = Color.TRANSPARENT

        setContentView(R.layout.activity_main)
        webView = findViewById(R.id.webView)
        progress = findViewById(R.id.progress)
        errorText = findViewById(R.id.errorText)
        portada = findViewById(R.id.portada)
        // Portada Fer y Eli: se retira al cargar o a los 4 s, lo primero.
        portada.postDelayed({ portada.visibility = View.GONE }, 4000)

        errorText.setOnClickListener {
            errorText.visibility = View.GONE
            progress.visibility = View.VISIBLE
            loadFailed = false
            webView.loadUrl(GAME_URL)
        }

        configureWebView()
        configureBackButton()
        hideSystemBars()

        if (savedInstanceState == null || webView.restoreState(savedInstanceState) == null) {
            webView.loadUrl(GAME_URL)
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        webView.setBackgroundColor(Color.parseColor("#F7B1C8")) // cielo del juego, sin franjas
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            @Suppress("DEPRECATION")
            databaseEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
            mediaPlaybackRequiresUserGesture = false
            useWideViewPort = true
            loadWithOverviewMode = true
            textZoom = 100
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            javaScriptCanOpenWindowsAutomatically = false
            setSupportMultipleWindows(false)
            allowFileAccess = false
            allowContentAccess = false
        }

        webView.setInitialScale(100)
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null)
        webView.settings.offscreenPreRaster = true
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                // Los iframes del juego pueden cargar; la ventana principal solo puede ver el juego.
                if (!request.isForMainFrame) return url.scheme != "https" && url.scheme != "about"
                return !isGameUrl(url)
            }

            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                if (BLOCK_ADS && isAdHost(request.url.host)) {
                    return WebResourceResponse("text/plain", "utf-8", ByteArrayInputStream(ByteArray(0)))
                }
                return null
            }

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (request.isForMainFrame) {
                    loadFailed = true
                    progress.visibility = View.GONE
                    errorText.visibility = View.VISIBLE
                }
            }

            override fun onPageCommitVisible(view: WebView, url: String) {
                view.evaluateJavascript(JS_PANTALLA_COMPLETA, null)
            }

            override fun onPageFinished(view: WebView, url: String) {
                view.evaluateJavascript(JS_PANTALLA_COMPLETA, null)
                progress.visibility = View.GONE
                portada.visibility = View.GONE
                if (!loadFailed) errorText.visibility = View.GONE
            }

            override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
                // Sin esto, un fallo de memoria del juego cerraria toda la app.
                recreate()
                return true
            }
        }
    }

    private fun isGameUrl(url: Uri): Boolean {
        val host = url.host ?: return false
        val sameSite = host == SITE || host.endsWith(".$SITE")
        return url.scheme == "https" && sameSite && url.path.orEmpty().contains("purble-place")
    }

    private fun isAdHost(host: String?): Boolean =
        host != null && AD_HOSTS.any { host == it || host.endsWith(".$it") }

    private fun configureBackButton() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    AlertDialog.Builder(this@MainActivity)
                        .setMessage(R.string.exit_question)
                        .setPositiveButton(R.string.exit_yes) { _, _ -> finish() }
                        .setNegativeButton(R.string.exit_no, null)
                        .setOnDismissListener { hideSystemBars() }
                        .show()
                }
            }
        })
    }

    private fun hideSystemBars() {
        WindowInsetsControllerCompat(window, window.decorView).apply {
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            hide(WindowInsetsCompat.Type.systemBars())
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        webView.resumeTimers()
    }

    override fun onPause() {
        webView.onPause()
        webView.pauseTimers()
        super.onPause()
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }

    private companion object {
        const val GAME_URL = "https://www.madkidgames.com/full/purble-place"
        const val SITE = "madkidgames.com"
        const val BLOCK_ADS = true

        // Pantalla completa extendida: sin franjas ni recorte, ocupa 100vw x 100vh.
        const val JS_PANTALLA_COMPLETA = """
(function(){
  if(window.__feryeliPantallaCompleta) { window.__feryeliPantallaCompleta(); return; }
  var css=document.createElement('style');
  css.textContent='html,body{margin:0!important;padding:0!important;width:100vw!important;height:100vh!important;overflow:hidden!important;background:linear-gradient(180deg,#f9b8d0,#f7c873)!important;}';
  (document.head||document.documentElement).appendChild(css);
  var meta=document.querySelector('meta[name=viewport]');
  if(!meta){meta=document.createElement('meta');meta.name='viewport';(document.head||document.documentElement).appendChild(meta);}
  meta.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
  function candidato(){
    var lista=[].slice.call(document.querySelectorAll('canvas,iframe,embed,object'));
    if(!lista.length) lista=[].slice.call(document.querySelectorAll('div'));
    var mejor=null,area=0;
    lista.forEach(function(el){
      var r=el.getBoundingClientRect();
      var a=r.width*r.height;
      if(r.width>innerWidth*0.4&&r.height>innerHeight*0.4&&a>area){area=a;mejor=el;}
    });
    return mejor;
  }
  function ajustar(){
    document.documentElement.style.cssText+='margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:#f7b1c8;';
    if(document.body) document.body.style.cssText+='margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:linear-gradient(180deg,#f9b8d0,#f7c873);';
    var el=candidato(); if(!el) return;
    if(!el.dataset.feryeliAncho){
      var r0=el.getBoundingClientRect();
      el.dataset.feryeliAncho=r0.width; el.dataset.feryeliAlto=r0.height;
    }
    var w=parseFloat(el.dataset.feryeliAncho), h=parseFloat(el.dataset.feryeliAlto);
    if(!w||!h) return;
    // Extendida completa: 100vw x 100vh exactos, sin recorte aunque estire.
    el.style.position='fixed'; el.style.left='0'; el.style.top='0';
    el.style.width='100vw'; el.style.height='100vh'; el.style.maxWidth='none'; el.style.maxHeight='none';
    el.style.margin='0'; el.style.transformOrigin='center center';
    el.style.transform='none';
    el.style.zIndex='2147483646';
  }
  window.__feryeliPantallaCompleta=ajustar;
  ajustar();
  addEventListener('resize',ajustar); addEventListener('orientationchange',function(){setTimeout(ajustar,250);});
  var obs=new MutationObserver(function(){if(window.__feryeliPendiente)return;window.__feryeliPendiente=true;requestAnimationFrame(function(){window.__feryeliPendiente=false;ajustar();if(document.querySelector('canvas,iframe'))obs.disconnect();});});obs.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){obs.disconnect();},8000);
  var n=0, t=setInterval(function(){ajustar(); if(++n>12) clearInterval(t);},300);
})();
"""
        val AD_HOSTS = listOf(
            "doubleclick.net",
            "googlesyndication.com",
            "googleadservices.com",
            "adservice.google.com",
            "adnxs.com",
            "popads.net",
            "propellerads.com"
        )
    }
}
