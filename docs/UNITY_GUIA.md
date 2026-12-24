# Tierra en Llamas en Unity 6: guía para gráficos realistas (PC y Android)

La versión del navegador (`web/`) sigue funcionando igual. Esta es la versión en **Unity 6 (URP)**. Usa:

- texturas escaneadas de verdad,
- cielos HDRI reales,
- sombras suaves, oclusión ambiental y posprocesado de cine,
- personajes humanos de Mixamo con animaciones y física de cuerpo (ragdoll).

Todo el código está en `Assets/TEL`. Tus scripts viejos de `Assets/Scripts` quedaron guardados en `Assets/Antiguo~/Scripts`. Unity ignora las carpetas que terminan en `~`, así que esos scripts ya no causan errores.

## 1. Instalar Unity en Linux Mint

Abre una terminal y pega estos comandos uno por uno (te pedirá tu contraseña):

```bash
wget -qO - https://hub.unity3d.com/linux/keys/public | gpg --dearmor | sudo tee /usr/share/keyrings/Unity_Technologies_ApS.gpg > /dev/null
sudo sh -c 'echo "deb [signedBy=/usr/share/keyrings/Unity_Technologies_ApS.gpg] https://hub.unity3d.com/linux/repos/deb stable main" > /etc/apt/sources.list.d/unityhub.list'
sudo apt update
sudo apt install unityhub
```

Después, en Unity Hub:

1. Entra con tu cuenta de Unity (la licencia Personal es gratis).
2. Ve a **Installs → Install Editor** e instala **Unity 6 (6000.0.32f1** o la 6000.0 más reciente**)**.
3. Marca estos módulos:
   - **Linux Build Support** (ya viene incluido).
   - **Android Build Support**, con **OpenJDK** y **Android SDK & NDK Tools**.

## 2. Bajar el proyecto y abrirlo

```bash
cd ~/Descargas/TierraEnLlamas-nuevo
git pull
git checkout juego-web-jugable
```

En Unity Hub, pulsa **Add → Add project from disk** y elige la carpeta `TierraEnLlamas-nuevo`. La primera vez tarda varios minutos.

- Si Unity pregunta si quieres activar el nuevo sistema de entrada (*Input System*), responde **Yes**. Unity se reinicia.
- Si aparece el aviso de **Safe Mode**, elige **Ignore** y mira la consola. Copia los errores en rojo y mándamelos.

## 3. El menú "Tierra en Llamas" (arriba, en la barra de Unity)

| Paso | Qué hace | Tiempo |
|---|---|---|
| **1. Configurar proyecto** | Crea los gráficos URP: PC con sombras 4K, SSAO y Forward+; Android con menos carga. Crea el posprocesado (tonos ACES, bloom, viñeta, grano de película). También ajusta Android (ARM64, Vulkan, horizontal), copia los datos del juego, extrae las voces dobladas y crea el menú. | 1–3 min |
| **2. Descargar texturas, cielos y plantas reales** | Descarga de **Poly Haven** (gratis, licencia CC0): 13 texturas escaneadas, 4 cielos HDRI (día, atardecer, noche, nublado), árboles, plantas y rocas escaneados. Con eso crea los materiales con relieve y las capas del terreno. | 10–30 min según tu internet (~400 MB) |
| **4. Preparar personajes por bando** | Crea los personajes realistas que ya vienen incluidos, con el uniforme de cada bando: Ejército (camuflado pixelado y casco), Policía (chaleco "POLICÍA"), GOES (negro), Fuerza Aérea, FARC-EP, ELN, EPL, AUC, sicarios y campesinos. Si pusiste personajes de Mixamo, usa esos. | 1–2 min |
| **3. Generar los 33 departamentos** | Crea una escena por departamento con su contenido (lista debajo de esta tabla). | 10–25 min |
| **Hacer todo (pasos 1 a 4)** | Lo anterior en orden. | |

El paso 3 genera, en cada escena:

- terreno de 300 × 300 m con relieve según el bioma;
- ríos, mar o lagunas;
- miles de árboles y pasto;
- el **caserío del municipio** golpeado por el conflicto, con su letrero y su **placa de memoria**;
- campamentos guerrilleros (cambuches, caletas, trincheras, fogón), bases militares y fincas;
- el lugar emblemático del departamento;
- la navegación para la IA.

Haz el paso 4 **antes** del 3 si ya tienes personajes. Si cambias algo, repite solo el paso que corresponda. También puedes usar **Regenerar un departamento...** para rehacer uno solo.

## 4. Personajes: ya vienen incluidos (Mixamo es opcional)

El proyecto trae un humano realista con el uniforme, el casco o la gorra, el brazalete y la insignia de cada bando. Así se distingue de lejos quién es quién; además, al apuntarle a alguien aparece su bando debajo de la mira. Si quieres otros cuerpos, sigue estos pasos con Mixamo.

1. Entra a <https://www.mixamo.com> con una cuenta de Adobe (es gratis).
2. En **Characters**, elige un personaje por facción. Pulsa **Download** con estas opciones:
   - *Format*: **FBX for Unity (.fbx)**
   - *Pose*: **T-pose**
3. Guarda cada FBX en su carpeta:

| Carpeta en `Assets/TEL/Realista/Personajes/` | Qué buscar en Mixamo |
|---|---|
| `Ejercito`, `FuerzaAerea` | "soldier", "military", "pilot" |
| `FARC`, `ELN`, `EPL` | personajes con ropa de campo o camuflaje, con botas |
| `AUC` | "mercenary", "commando" |
| `Policia`, `GOES` | "police", "swat" |
| `Sicario` | ropa urbana: "casual", "hoodie" |
| `Civil` | campesinos y gente común: "casual", "farmer", "worker" |

   Si el nombre del archivo tiene la palabra `mujer`, el juego lo usa como la versión femenina de esa facción. Por ejemplo: `guerrillera_mujer.fbx`.

4. En **Animations**, baja estas animaciones con la opción *Skin* en **Without Skin**. Guárdalas en `Assets/TEL/Realista/Personajes/Animaciones/` con el nombre que trae Mixamo:
   - Idle, Walking, Running
   - Rifle Idle, Rifle Walk (o Walking With Rifle), Rifle Run
   - Crouch Idle (o Crouching Idle), Crouched Walking
   - Injured Idle (para los heridos)

   Marca **In Place** cuando Mixamo lo ofrezca.
5. En Unity, ejecuta **Tierra en Llamas → 4** y después **3**.

Si una facción no tiene modelo, el juego usa un maniquí temporal para que puedas jugar igual.

**Armas realistas:** si consigues modelos 3D de armas, ponlos como prefab en `Assets/TEL/Resources/Armas/<id>.prefab`. Los nombres posibles son `ak47`, `galil`, `m4a1`, `beretta92`, `remington870`, `mini_uzi`, `dragunov`, `m60`, `rpg7` y `machete`. El juego los usa en lugar de los modelos hechos por código. El cañón debe apuntar hacia +Z y el origen debe quedar en la empuñadura.

## 5. Jugar

Abre `Assets/TEL/Escenas/Menu.unity` y pulsa **Play** (▶). En el menú:

- crea tu personaje: guerrillero o soldado, tu nombre (aparece en los diálogos) y la dificultad;
- juega la campaña por departamentos o las operaciones históricas.

**Controles en PC:**

| Tecla | Acción |
|---|---|
| WASD | moverse |
| Ratón | mirar |
| Clic izquierdo | disparar |
| Clic derecho | apuntar |
| R | recargar (también recarga sola cuando se vacía el cargador) |
| Shift | correr |
| C | agacharse |
| Espacio | saltar |
| G | granada |
| F | machete |
| Q o 1–6 | cambiar de arma |
| E | usar o liberar |
| H | vendarse cuando sangras |
| V | primera o tercera persona |
| Esc | pausa |

El mando de Xbox o PlayStation también funciona.

**Mapa:** minimapa arriba a la derecha y mapa grande con **M** (o el botón MAPA en el celular): muestra el objetivo, la extracción, los aliados, los civiles y los enemigos que ya viste.

**Vehículos:** acércate a un carro, moto, helicóptero o avión y pulsa **E** (o USAR en el celular) para subirte o bajarte.
- Carros y motos: **W/S** acelerar y frenar, **A/D** girar, **Espacio** freno de mano.
- Helicópteros (UH-60 Black Hawk de la Fuerza Aérea y civil): **Espacio** subir, **C** bajar, **W/A/S/D** avanzar y de lado, el ratón gira.
- Aviones (A-29 Super Tucano y avioneta Cessna): **Espacio/C** acelerador, **W/S** cabeceo, **A/D** alabeo; despega corriendo por un claro.
- Black Hawk y Super Tucano: **clic** ametralladora, **G** cohetes.
- En el celular: SALTAR/SUBIR y AGACHAR/BAJAR se mantienen pulsados.

**Modo libre:** en el menú principal. Eliges un departamento y ruedas libre: civiles, patrullas de Policía y Ejército, y un nivel de búsqueda de 1 a 5 estrellas si cometes delitos (Policía, luego Ejército, con 5 estrellas un helicóptero artillado). Si nadie te ve durante unos segundos, las estrellas bajan.

**Finales:** al ganar el capítulo final ves uno de los 10 finales según tus decisiones, honor, humanidad y facciones; los descubiertos quedan en el Diario.

**Voces con acento colombiano:** los personajes ya no gritan frases de juego: se dan órdenes y reportes ("Primera escuadra avanza, segunda cubre"), conversan cuando están tranquilos (puedes oír a los enemigos antes de que te vean), la gente saluda con los modismos de su región y la radio de tu bando da novedades. Todo sale también como subtítulo. Para generar las voces (una sola vez, con internet, unos 10-15 minutos):

```
sudo apt install -y python3-venv
python3 -m venv ~/venv_voces && ~/venv_voces/bin/pip install edge-tts
cd ~/Descargas/tierraenllamas && ~/venv_voces/bin/python tools/voces/voces_colombia.py
```
Paisas, rolos, santandereanos, vallunos, opitas, caucanos y amazónicos usan voces colombianas; la costa, el Pacífico, los Llanos y Nariño usan el acento vecino más parecido (Panamá, República Dominicana, Venezuela y Ecuador). Después repite el paso 1 y crea el juego.

**Música y sonidos:** bambuco en el menú, currulao con marimba al explorar, cumbia en el modo libre, 6/8 con tambora en combate y pasillo al final; cambia sola cuando empieza o termina la pelea. Disparos con eco del monte (se oyen apagados cuando son lejanos), y fondo de selva, páramo, llano, costa o ciudad según el lugar y la hora. Volumen de la música en Opciones.

**Gráficos y FPS:** Opciones → Gráficos: Automático, Baja, Media, Alta o Ultra. En Automático el juego baja o sube la resolución interna para mantenerse fluido. También puedes mostrar el contador de FPS.

**En Android:** joystick a la izquierda y arrastre a la derecha para mirar. El botón DISPARAR también deja mirar mientras lo mantienes, como en los shooters de celular.

## 6. Crear el juego

- **PC (Linux):** *File → Build Profiles → Linux → Build*.
- **Android:**
  1. *File → Build Profiles → Android → Switch Platform*.
  2. Activa la **depuración USB** en tu celular y conéctalo.
  3. Pulsa **Build And Run**.

El juego elige solo la calidad **Alta** en PC y **Media** en Android. Se puede cambiar en *Opciones → Gráficos*.

## 7. Si algo falla

- **Materiales rosados:** repite el paso 1. Es el pipeline URP, que no quedó asignado.
- **Terreno de un solo color:** no se descargaron las texturas. Repite el paso 2 con internet y luego el 3.
- **Los enemigos no se mueven:** repite el paso 3, que crea la navegación de la IA.
- **Errores en rojo en la consola:** cópialos y mándamelos. El código Unity se escribió sin poder abrir Unity aquí, así que puede haber algún detalle por corregir en tu computador.
