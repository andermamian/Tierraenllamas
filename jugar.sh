#!/usr/bin/env bash
# Tierra en Llamas — lanzador para Linux (Linux Mint, Ubuntu…)
# Uso: ./jugar.sh   (abre el juego en tu navegador)
cd "$(dirname "$0")/web" || exit 1
PUERTO=8080
while ss -ltn 2>/dev/null | grep -q ":$PUERTO "; do PUERTO=$((PUERTO+1)); done
python3 -m http.server "$PUERTO" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVIDOR=$!
trap 'kill $SERVIDOR 2>/dev/null' EXIT INT TERM
sleep 1
URL="http://127.0.0.1:$PUERTO/index.html"
xdg-open "$URL" >/dev/null 2>&1 || echo "Abre en tu navegador: $URL"
echo "Tierra en Llamas está corriendo en $URL"
echo "Deja esta ventana abierta mientras juegas. Para cerrar: Ctrl+C"
wait $SERVIDOR
