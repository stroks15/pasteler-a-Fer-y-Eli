package com.feryeli.purbleplace;

import android.content.Intent;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// Plugin Capacitor registrado ANTES de super.onCreate() en MainActivity.
// Así el puente existe cuando la página del selector termina de cargar;
// addJavascriptInterface después de la carga inicial no era visible para JS.
@CapacitorPlugin(name = "Juego2")
public class Juego2Plugin extends Plugin {
    @PluginMethod
    public void abrir(PluginCall call) {
        getActivity().runOnUiThread(() ->
            getActivity().startActivity(new Intent(getActivity(), Juego2Activity.class)));
        call.resolve();
    }

    @PluginMethod
    public void precargar(PluginCall call) {
        getActivity().runOnUiThread(() -> Juego2Activity.precargar(getActivity()));
        call.resolve();
    }
}
