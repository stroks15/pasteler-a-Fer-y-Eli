# Purble Place (Android, WebView)

App independiente del juego Fábrica de Pasteles que vive en la raíz del repositorio.

- Paquete: `com.purbleplace.webview`
- Carga: `https://www.madkidgames.com/full/purble-place` (cambiar `GAME_URL` en `MainActivity.kt`)
- El juego lo aloja un sitio de terceros: necesita internet y puede cambiar sin aviso. Uso personal.
- `BLOCK_ADS` en `MainActivity.kt` bloquea dominios de anuncios. Si el juego no arranca, ponerlo en `false`.

## Compilar

Actions > **Compilar APK Purble Place** > artefacto `PurblePlace-Android-APK`.

No incluye Gradle Wrapper: el workflow instala Gradle 8.7. En local: `gradle assembleDebug` con JDK 17 y SDK 34.
