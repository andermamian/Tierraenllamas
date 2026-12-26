#!/usr/bin/env bash
# Tierra en Llamas — lanzador para Linux (Linux Mint, Ubuntu…)
#
#   ./jugar.sh              abre el juego de Unity (si todavía no está creado, ofrece crearlo)
#   ./jugar.sh actualizar   descarga lo nuevo de GitHub, prepara todo y crea el juego (pasos 1, 4, 3 y Linux)
#   ./jugar.sh descargar    solo descarga los archivos que cambiaron
#   ./jugar.sh crear        crea el juego de Linux con lo que ya tiene el proyecto
#   ./jugar.sh apk          crea el APK para Android
#   ./jugar.sh celular      crea el APK si hace falta y lo instala en el celular conectado por USB
#   ./jugar.sh voces        genera las voces con acento colombiano (necesita internet)
#   ./jugar.sh web          abre la versión de navegador
#   ./jugar.sh registro     muestra el final del registro del juego (para ver errores)
set -u
P="$(cd "$(dirname "$0")" && pwd)"
JUEGO="$P/Builds/Linux/TierraEnLlamas.x86_64"
APK="$P/Builds/Android/TierraEnLlamas.apk"
RAMA="https://raw.githubusercontent.com/andermamian/Tierraenllamas/juego-web-jugable"
LOGS="$HOME/tierraenllamas_logs"; mkdir -p "$LOGS"

verde() { printf '\033[1;32m%s\033[0m\n' "$*"; }
rojo()  { printf '\033[1;31m%s\033[0m\n' "$*"; }
info()  { printf '\033[1;33m%s\033[0m\n' "$*"; }

buscar_unity() {
  for u in "${UNITY:-}" "$HOME/Unity/Hub/Editor/6000.0.32f1/Editor/Unity" "$HOME"/Unity/Hub/Editor/6000*/Editor/Unity; do
    [ -n "$u" ] && [ -x "$u" ] && { echo "$u"; return 0; }
  done
  return 1
}

# Corre un paso de Unity en modo consola, muestra el avance y se detiene si hay errores de código
errores() { grep -iE "error|exception|FAILED|What went wrong|No space" "$1" | grep -vE "GLX?_|Licensing|Gtk-|LogAssemblyErrors|[Ee]rrors: 0" | cut -c1-300 | sort -u | tail -25; }
paso() {
  local todo=("$@") nombre="$1" metodo="$2" log="$LOGS/$3.log"; shift 3
  local U; U="$(buscar_unity)" || { rojo "No encontré Unity 6000.0.32f1 en ~/Unity/Hub/Editor."; exit 1; }
  pkill -9 -f "Editor/Unity" 2>/dev/null; sleep 2; rm -f "$P/Temp/UnityLockfile"
  info "▶ $nombre…  (registro: $log)"
  local inicio=$SECONDS; case " $* " in *" -buildTarget "*) ;; *) set -- "$@" -buildTarget Linux64 ;; esac  # después de un APK vuelve a Linux
  "$U" -batchmode -quit -projectPath "$P" -executeMethod "$metodo" -logFile "$log" "$@" &
  local pid=$!
  while kill -0 "$pid" 2>/dev/null; do
    printf '\r   %d min %02d s  ' $(((SECONDS-inicio)/60)) $(((SECONDS-inicio)%60)); sleep 5
  done
  wait "$pid"; echo
  if grep -q "error CS" "$log"; then
    rojo "Hay errores de código en este paso:"; grep "error CS" "$log" | sort -u | head -20
    rojo "Pégale esto a Claude para corregirlo."; exit 1
  fi
  # si Unity se cortó a la mitad la vez pasada, su caché de compilación queda dañada: se borra (se vuelve a hacer sola) y se intenta otra vez
  if grep -qE "Internal build system error|Bad mmap size|Aborting batchmode due to failure" "$log"; then
    if [ -z "${REPARADO:-}" ]; then
      info "La caché de compilación de Unity quedó dañada. La borro y lo intento otra vez…"
      cp "$log" "${log%.log}_dañado.log"; rm -rf "$P/Library/Bee" "$P/Library/ScriptAssemblies"
      REPARADO=1; paso "${todo[@]}"; REPARADO=; return
    fi
    rojo "Unity no pudo terminar este paso:"; errores "$log"; df -h "$P" | tail -1
    rojo "Pégale esto a Claude para corregirlo."; exit 1
  fi
  if grep -q "PERSONAJES MAL" "$log"; then
    rojo "Los personajes quedarían sin moverse, así que me detuve aquí (tu juego anterior sigue igual)."
    grep "PERSONAJES MAL" "$log" | sort -u | head -6; grep -A3 "Avatar creation failed" "$log" | sort -u | head -8
    rojo "Pégale esto a Claude para corregirlo."; exit 1
  fi
  grep -E "No compiló el shader|Esqueleto de|Movimientos:|Personajes preparados|JUEGO CREADO|APK CREADO|Voces nuevas" "$log" | tail -5
  verde "✔ $nombre listo ($(((SECONDS-inicio)/60)) min)"
}

crear_linux() { paso "Crear el juego para Linux" TEL.Editor.Construir.Linux build; }

# Crea el APK y comprueba que de verdad quedó hecho
crear_apk() {
  local U; U="$(buscar_unity)" || { rojo "No encontré Unity 6000.0.32f1 en ~/Unity/Hub/Editor."; exit 1; }
  if [ ! -d "$(dirname "$U")/Data/PlaybackEngines/AndroidPlayer" ]; then
    rojo "A Unity le falta el módulo de Android."; echo "Unity Hub → Installs → 6000.0.32f1 → Add modules → Android Build Support (con OpenJDK y Android SDK & NDK Tools)"; exit 1
  fi
  local libre; libre=$(df -Pk "$P" | awk 'NR==2{print int($4/1048576)}'); [ "$libre" -lt 12 ] && info "Ojo: solo quedan $libre GB libres; el APK puede necesitar unos 12."
  local marca; marca="$(mktemp)"; info "La primera vez convierte todas las texturas para celular: puede tardar más de una hora."
  paso "Crear el APK para Android" TEL.Editor.Construir.APK apk -buildTarget Android
  if [ ! "$APK" -nt "$marca" ]; then
    rojo "El APK no se creó. Esto dice el registro:"; errores "$LOGS/apk.log"
    rojo "Pégale esto a Claude para corregirlo."; rm -f "$marca"; exit 1
  fi
  rm -f "$marca"; verde "APK listo: $APK ($(du -h "$APK" | cut -f1))"
}
buscar_adb() {
  local U; U="$(buscar_unity)" && [ -x "$(dirname "$U")/Data/PlaybackEngines/AndroidPlayer/SDK/platform-tools/adb" ] && { echo "$(dirname "$U")/Data/PlaybackEngines/AndroidPlayer/SDK/platform-tools/adb"; return 0; }
  command -v adb
}
celular() {
  # se vuelve a crear si no existe o si el código es más nuevo que el APK
  if [ ! -f "$APK" ] || [ -n "$(find "$P/Assets/TEL" "$P/ProjectSettings" -type f \( -name '*.cs' -o -name '*.shader' -o -name '*.fbx' -o -name '*.json' -o -name '*.mp3' \) -newer "$APK" -print -quit 2>/dev/null)" ]; then crear_apk; fi
  local A; A="$(buscar_adb)" || { info "No encontré adb. Copia este archivo al celular y ábrelo allá para instalarlo:"; echo "$APK"; return 0; }
  local e; e="$("$A" devices 2>/dev/null | awk 'NR>1 && NF{print $2; exit}')"
  case "$e" in
    device) info "Instalando en el celular… (si el celular pregunta, acepta)"; if "$A" install -r "$APK"; then "$A" shell monkey -p com.tierraenllamas.juego 1 >/dev/null 2>&1; verde "✔ Instalado y abierto en el celular"; else rojo "El celular no dejó instalar."; echo "En Xiaomi: Opciones de desarrollador → activa «Instalar vía USB». O copia al celular este archivo y ábrelo allá:"; echo "$APK"; return 1; fi ;;
    unauthorized) rojo "El celular está conectado pero falta darle permiso: desbloquéalo, acepta «Permitir depuración USB» y repite ./jugar.sh celular"; return 1 ;;
    *) info "No veo el celular por USB. El APK ya está hecho; cópialo al celular y ábrelo allá para instalarlo:"; echo "$APK" ;;
  esac
}

# Baja de GitHub solo los archivos distintos a los de este computador (tools/lista.txt trae la huella de cada uno).
# Primero se bajan y se revisan todos; si alguno falla no se cambia nada.
descargar() {
  local T n=0 huella f; T="$(mktemp -d)"; info "Buscando cambios en GitHub…"
  curl -fsSL --retry 3 -o "$T/lista.txt" "$RAMA/tools/lista.txt?$(date +%s)" || { rm -rf "$T"; return 1; }
  while read -r huella f; do
    [ -n "$f" ] || continue
    [ -f "$P/$f" ] && [ "$(sha1sum "$P/$f" | cut -d' ' -f1)" = "$huella" ] && continue
    mkdir -p "$T/n/$(dirname "$f")"
    curl -fsSL --retry 3 -o "$T/n/$f" "$RAMA/$f?$huella" || { rojo "Falló la descarga de $f"; rm -rf "$T"; return 1; }
    [ "$(sha1sum "$T/n/$f" | cut -d' ' -f1)" = "$huella" ] || { rojo "Llegó incompleto $f (si acabo de subirlo, espera 5 minutos y repite)"; rm -rf "$T"; return 1; }
    n=$((n+1)); echo "   $f"
  done < "$T/lista.txt"
  if [ "$n" -gt 0 ]; then cp -rf "$T/n/." "$P/" || return 1; chmod +x "$P/jugar.sh"; verde "✔ $n archivos nuevos"; else verde "✔ Ya tienes todo al día"; fi
  rm -rf "$T"
}

actualizar() {
  descargar || { rojo "No pude descargar lo nuevo. Revisa el internet y repite: ./jugar.sh actualizar"; exit 1; }
  # caché de compilación limpio: Unity a veces no ve los archivos nuevos del parche
  pkill -9 -f "Editor/Unity" 2>/dev/null; rm -rf "$P/Library/Bee" "$P/Library/ScriptAssemblies"
  paso "Paso 1: configurar el proyecto" TEL.Editor.Configuracion.Configurar paso1
  paso "Paso 4: preparar los personajes" TEL.Editor.Personajes.Preparar paso4
  paso "Paso 3: generar los departamentos (es el más largo)" TEL.Editor.Generador.GenerarTodos paso3
  crear_linux
}

jugar() {
  if [ ! -x "$JUEGO" ]; then
    info "El juego todavía no está creado."
    read -r -p "¿Lo creo ahora? Tarda un buen rato. [s/N] " r
    case "$r" in s|S|si|sí|SI) actualizar ;; *) echo "Puedes abrir la versión de navegador con: ./jugar.sh web"; exit 0 ;; esac
  fi
  verde "Abriendo Tierra en Llamas…"
  "$JUEGO"; codigo=$?
  if [ $codigo -ne 0 ]; then rojo "El juego se cerró con un error ($codigo). Final del registro:"; registro; fi
}

registro() {
  local log; log="$(ls -t "$HOME"/.config/unity3d/*/*/Player.log 2>/dev/null | head -1)"
  if [ -n "$log" ]; then tail -60 "$log"; echo; info "Registro completo: $log"; else echo "Todavía no hay registro del juego."; fi
}

voces() {
  local VENV="$HOME/venv_voces"
  if [ ! -x "$VENV/bin/python" ]; then
    info "Instalando el generador de voces (edge-tts)…"; python3 -m venv "$VENV" && "$VENV/bin/pip" install -q edge-tts || { rojo "No pude instalar edge-tts. Prueba: sudo apt install -y python3-venv"; exit 1; }
  fi
  (cd "$P" && "$VENV/bin/python" tools/voces/voces_colombia.py)
  info "Después de generar las voces, corre: ./jugar.sh crear  (o ./jugar.sh actualizar)"
}

web() {
  cd "$P/web" || exit 1
  local PUERTO=8080
  while ss -ltn 2>/dev/null | grep -q ":$PUERTO "; do PUERTO=$((PUERTO+1)); done
  python3 -m http.server "$PUERTO" --bind 127.0.0.1 >/dev/null 2>&1 &
  local SERVIDOR=$!
  trap 'kill $SERVIDOR 2>/dev/null' EXIT INT TERM
  sleep 1
  local URL="http://127.0.0.1:$PUERTO/index.html"
  xdg-open "$URL" >/dev/null 2>&1 || echo "Abre en tu navegador: $URL"
  echo "Tierra en Llamas (navegador) está corriendo en $URL"
  echo "Deja esta ventana abierta mientras juegas. Para cerrar: Ctrl+C"
  wait $SERVIDOR
}

case "${1:-jugar}" in
  jugar|"")    jugar ;;
  actualizar)  actualizar && jugar ;;
  descargar)   descargar ;;
  crear)       crear_linux && jugar ;;
  apk)         crear_apk ;;
  celular)     celular ;;
  voces)       voces ;;
  web)         web ;;
  registro)    registro ;;
  *)           sed -n '3,12p' "$0" | sed 's/^# \{0,1\}//' ;;
esac; exit $?  # exit en la misma línea: el parche puede reemplazar este archivo mientras corre
