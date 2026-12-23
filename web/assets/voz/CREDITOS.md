# Voces

Los 797 audios de los paquetes de esta carpeta (diálogos de las dos campañas, fichas de operaciones, finales y gritos de combate) se generaron sin conexión con voces neuronales Piper ejecutadas con sherpa-onnx. Las escenas usan `tools/voces/` (`lines.mjs` extrae las líneas y `gen.py` las genera).

| Voz | Personajes | Licencia |
|---|---|---|
| es_MX-ald-medium | Ceniza, Marcos, Don Aurelio, Sargento Ortega, gritos | Unlicense |
| es_ES-davefx-medium | Narrador, Comandante Araña, Senador Vélez, Pecas Rojas, gritos | CC0 |
| es_ES-sharvard-medium | Capitana Restrepo, Coronel Vargas, Buitre Salcedo, soldado jugador, gritos | CC BY 3.0 (Sharvard corpus) |
| es_MX-claude-high | Dra. Inés, civiles | Apache 2.0 |
| es_AR-daniela-high | Profe Yolanda, Lucía, civiles | CC BY-SA 4.0 |
| es_ES-carlfm-x_low | Taita Uriel | Dominio público |

Cada personaje tiene su tono y su velocidad (desplazamiento de tono con ffmpeg). Las líneas de radio, megáfono y televisión se filtran en el juego.
Para regenerar: `node tools/voces/lines.mjs && python3 tools/voces/gen.py && python3 tools/voces/bundle.py web/assets/voz /tmp/vozgen/lines.json`. Los audios se empaquetan en 4 archivos: guerrilla.bin, soldado.bin, combate.bin y memoria.bin. Requiere sherpa-onnx < 1.13 y los modelos `vits-piper-*` de las versiones de k2-fsa/sherpa-onnx.
