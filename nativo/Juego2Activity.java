package com.feryeli.purbleplace;

// Juego 2: pantalla nativa WebView del proyecto de la rama
// agregar-purble-place/purble-place-android (com.purbleplace.webview),
// adaptada a Java para compilar dentro del proyecto Capacitor sin
// añadir el plugin de Kotlin. GAME_URL y BLOCK_ADS tal cual la rama.
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.view.ViewGroup;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import java.io.ByteArrayInputStream;
import java.util.Arrays;
import java.util.List;

public class Juego2Activity extends Activity {
    private static final String GAME_URL = "https://www.madkidgames.com/full/purble-place";
    private static final String SITE = "madkidgames.com";
    private static final boolean BLOCK_ADS = true;
    private static final List<String> AD_HOSTS = Arrays.asList(
        "doubleclick.net", "googlesyndication.com", "googleadservices.com",
        "adservice.google.com", "adnxs.com", "popads.net", "propellerads.com");


    // Pantalla completa extendida: sin franjas ni recorte, ocupa 100vw x 100vh.
    private static final String JS_PANTALLA_COMPLETA = "\n(function(){\n  if(window.__feryeliPantallaCompleta) { window.__feryeliPantallaCompleta(); return; }\n  var css=document.createElement('style');\n  css.textContent='html,body{margin:0!important;padding:0!important;width:100vw!important;height:100vh!important;overflow:hidden!important;background:linear-gradient(180deg,#f9b8d0,#f7c873)!important;}';\n  (document.head||document.documentElement).appendChild(css);\n  var meta=document.querySelector('meta[name=viewport]');\n  if(!meta){meta=document.createElement('meta');meta.name='viewport';(document.head||document.documentElement).appendChild(meta);}\n  meta.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';\n  function candidato(){\n    var lista=[].slice.call(document.querySelectorAll('canvas,iframe,embed,object'));\n    if(!lista.length) lista=[].slice.call(document.querySelectorAll('div'));\n    var mejor=null,area=0;\n    lista.forEach(function(el){\n      var r=el.getBoundingClientRect();\n      var a=r.width*r.height;\n      if(r.width>innerWidth*0.4&&r.height>innerHeight*0.4&&a>area){area=a;mejor=el;}\n    });\n    return mejor;\n  }\n  function ajustar(){\n    document.documentElement.style.cssText+='margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:#f7b1c8;';\n    if(document.body) document.body.style.cssText+='margin:0;padding:0;width:100vw;height:100vh;overflow:hidden;background:linear-gradient(180deg,#f9b8d0,#f7c873);';\n    var el=candidato(); if(!el) return;\n    if(!el.dataset.feryeliAncho){\n      var r0=el.getBoundingClientRect();\n      el.dataset.feryeliAncho=r0.width; el.dataset.feryeliAlto=r0.height;\n    }\n    var w=parseFloat(el.dataset.feryeliAncho), h=parseFloat(el.dataset.feryeliAlto);\n    if(!w||!h) return;\n    // Extendida completa: 100vw x 100vh exactos, sin recorte aunque estire.\n    el.style.position='fixed'; el.style.left='0'; el.style.top='0';\n    el.style.width='100vw'; el.style.height='100vh'; el.style.maxWidth='none'; el.style.maxHeight='none';\n    el.style.margin='0'; el.style.transformOrigin='center center';\n    el.style.transform='none';\n    el.style.zIndex='2147483646';\n  }\n  window.__feryeliPantallaCompleta=ajustar;\n  ajustar();\n  addEventListener('resize',ajustar); addEventListener('orientationchange',function(){setTimeout(ajustar,250);});\n  var obs=new MutationObserver(function(){if(window.__feryeliPendiente)return;window.__feryeliPendiente=true;requestAnimationFrame(function(){window.__feryeliPendiente=false;ajustar();if(document.querySelector('canvas,iframe'))obs.disconnect();});});obs.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){obs.disconnect();},8000);\n  var n=0, t=setInterval(function(){ajustar(); if(++n>12) clearInterval(t);},300);\n})();\n";

    private static WebView precargado;
    private static boolean precargaLista = false;
    private WebView webView;

    // Precarga al abrir el selector: calienta DNS/TLS/caché y deja el
    // WebView cargando para que Juego 2 abra casi al instante.
    public static void precargar(Context contexto) {
        if (precargado != null) return;
        precargado = new WebView(contexto.getApplicationContext());
        precargado.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        WebSettings s = precargado.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        precargado.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view, String url) {
                precargaLista = true;
                view.evaluateJavascript(JS_PANTALLA_COMPLETA, null);
            }
        });
        precargado.loadUrl(GAME_URL);
    }
    private ProgressBar progress;
    private TextView errorText;
    private boolean loadFailed = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams params = getWindow().getAttributes();
            params.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(params);
        }
        FrameLayout raiz = new FrameLayout(this);
        raiz.setBackgroundColor(Color.parseColor("#F7B1C8")); // cielo del juego, sin franjas azules/negras
        if (precargado != null) {
            webView = precargado;
            if (webView.getParent() instanceof ViewGroup) {
                ((ViewGroup) webView.getParent()).removeView(webView);
            }
        } else {
            webView = new WebView(this);
        }
        webView.setBackgroundColor(Color.parseColor("#F7B1C8"));
        raiz.addView(webView, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        progress = new ProgressBar(this);
        FrameLayout.LayoutParams pp = new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        pp.gravity = Gravity.CENTER;
        raiz.addView(progress, pp);
        errorText = new TextView(this);
        errorText.setText("No se pudo cargar el juego.\nRevisa tu internet y toca para reintentar.");
        errorText.setTextColor(Color.WHITE);
        errorText.setTextSize(18);
        errorText.setGravity(Gravity.CENTER);
        errorText.setBackgroundColor(Color.parseColor("#7A2E5A"));
        errorText.setVisibility(View.GONE);
        errorText.setOnClickListener(v -> {
            errorText.setVisibility(View.GONE);
            progress.setVisibility(View.VISIBLE);
            loadFailed = false;
            webView.loadUrl(GAME_URL);
        });
        raiz.addView(errorText, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(raiz);
        configureWebView();
        getWindow().setStatusBarColor(android.graphics.Color.TRANSPARENT);
        getWindow().setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
        }
        hideSystemBars();
        if (precargaLista) {
            progress.setVisibility(View.GONE);
            webView.evaluateJavascript(JS_PANTALLA_COMPLETA, null);
        } else if (webView.getUrl() == null
                && (savedInstanceState == null || webView.restoreState(savedInstanceState) == null)) {
            webView.loadUrl(GAME_URL);
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void configureWebView() {
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        webView.setInitialScale(100);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        s.setOffscreenPreRaster(true);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!request.isForMainFrame()) {
                    return !"https".equals(url.getScheme()) && !"about".equals(url.getScheme());
                }
                return !isGameUrl(url);
            }
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (BLOCK_ADS && isAdHost(request.getUrl().getHost())) {
                    return new WebResourceResponse("text/plain", "utf-8",
                        new ByteArrayInputStream(new byte[0]));
                }
                return null;
            }
            @Override
            public void onPageCommitVisible(WebView view, String url) {
                view.evaluateJavascript(JS_PANTALLA_COMPLETA, null);
            }
            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) {
                    loadFailed = true;
                    progress.setVisibility(View.GONE);
                    errorText.setVisibility(View.VISIBLE);
                }
            }
            @Override
            public void onPageFinished(WebView view, String url) {
                view.evaluateJavascript(JS_PANTALLA_COMPLETA, null);
                progress.setVisibility(View.GONE);
                if (!loadFailed) errorText.setVisibility(View.GONE);
            }
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                recreate();
                return true;
            }
        });
    }

    private boolean isGameUrl(Uri url) {
        String host = url.getHost();
        if (host == null) return false;
        boolean sameSite = host.equals(SITE) || host.endsWith("." + SITE);
        String path = url.getPath() == null ? "" : url.getPath();
        return "https".equals(url.getScheme()) && sameSite && path.contains("purble-place");
    }

    private boolean isAdHost(String host) {
        if (host == null) return false;
        for (String ad : AD_HOSTS) {
            if (host.equals(ad) || host.endsWith("." + ad)) return true;
        }
        return false;
    }

    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) webView.goBack();
        else finish(); // regresa al selector de la app
    }

    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    protected void onResume() {
        super.onResume();
        webView.onResume();
        webView.resumeTimers();
    }

    @Override
    protected void onPause() {
        webView.onPause();
        webView.pauseTimers();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView == precargado) {
            if (webView.getParent() instanceof ViewGroup) {
                ((ViewGroup) webView.getParent()).removeView(webView);
            }
        } else {
            webView.destroy();
        }
        super.onDestroy();
    }
}
