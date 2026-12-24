# Tierra en Llamas — Documento de diseño v3.0 (versión jugable)

**Colombia: Selva, Ciudad y Conflicto** · Acción en tercera persona con narrativa ramificada.
Esta versión agrega el juego **100 % jugable** en 3D para navegador (PC y Android) dentro de la carpeta `web/`, y exporta todos los datos de diseño en JSON para el proyecto Unity (`Assets/StreamingAssets/Data/Campaign/`).

> Obra de ficción. Las facciones, los personajes y los hechos son inventados. El juego busca mostrar el costo humano del conflicto: perdonar, proteger civiles y decir la verdad tiene peso en la historia.

---

## 1. Historia

Un joven campesino del Caquetá despierta con fiebre en un campamento del **Frente Amazónico**, en el Putumayo. Lo llaman **“Ceniza”** porque lo encontraron entre los escombros de la finca de su familia, quemada por **Los Halcones**. Sus padres murieron. Su hermana menor, **Lucía**, desapareció: ella vio quién dio la orden.

Siguiendo el rastro de Lucía, Ceniza recorre los **32 departamentos y Bogotá D.C.** y descubre el **Pacto de las Cenizas**: el **Senador Esteban Vélez** financia a Los Halcones del **“Buitre” Salcedo** y lava el dinero de **Don Aurelio “El Patrón”** (Cartel del Norte), con la complicidad del **Coronel Vargas**, para sabotear el acuerdo de paz y quedarse con las tierras de los desplazados.

Arco por capítulos:

1. **La Selva No Perdona** (Amazonía): el despertar, la finca quemada, la foto de Lucía, las dragas de oro del Guainía.
2. **Ríos de Sangre** (Pacífico y Macizo): la Dra. Inés Caicedo, la clínica de Popayán, las USB de Cali, la escuela del Atrato, el francotirador de la Tatacoa.
3. **Luces y Sombras** (Antioquia y Eje Cafetero): Marcos, la caza del Coronel Vargas en Cocora, la oferta de El Patrón en Medellín.
4. **Fuego en la Llanura y el Mar** (Orinoquía, Caribe e Insular): la alianza con la Capitana Restrepo, los documentos del Tuparro, Cartagena, el Carnaval, la Sierra Nevada, la Guajira y el libro contable de San Andrés.
5. **Cenizas** (Andes nororientales y la capital): Cúcuta, el Chicamocha, el Puente de Boyacá, el rescate de Lucía en Guatavita y el enfrentamiento final en Bogotá.

## 2. Personajes

| Personaje | Rol | Facción | Descripción |
|---|---|---|---|
| Tú — “Ceniza” | Protagonista | Frente Amazónico | Hijo de campesinos del Caquetá. La noche que quemaron la finca familiar perdió a sus padres y a su hermana Lucía desapareció. Despierta con fiebre en un campamento del Frente Amazónico sin recordar cómo llegó. Lo llaman “Ceniza” porque lo encontraron entre los escombros. |
| Lucía Ríos | Hermana desaparecida | Civiles y ONG | La hermana menor del protagonista. Vio quién ordenó quemar la finca. Por eso se la llevaron. Su rastro cruza todo el país. |
| Comandante Araña | Mentor / antagonista potencial | Frente Amazónico | Veinte años de guerra en la selva. Pragmático, despiadado y con un código de honor propio. Te salvó la vida, y espera que se la pagues. |
| Marcos “El Flaco” | Compañero | Frente Amazónico | Tu mejor amigo en el campamento. Impulsivo, chistoso y leal hasta los huesos. Sueña con ser futbolista cuando acabe la guerra. |
| Dra. Inés Caicedo | Aliada (ONG) | Civiles y ONG | Médica de una ONG que atiende a todos los heridos sin preguntar el bando. Valiente e idealista. Si alguien puede llevar la verdad a la mesa de paz, es ella. |
| Capitana Sofía Restrepo | Aliada potencial | Fuerza Nacional | Oficial de la Fuerza Nacional que investiga la corrupción dentro de su propia institución. Desconfía de ti, pero necesita lo que tú sabes. |
| Coronel Vargas | Antagonista | Fuerza Nacional | Oficial de inteligencia que no distingue entre guerrilleros y civiles. Cobra en secreto al Senador Vélez por mirar hacia otro lado. |
| Comandante “Buitre” Salcedo | Antagonista | Los Halcones | Jefe militar de Los Halcones. Frío, metódico, siempre con gafas oscuras. Fue él quien quemó tu finca. |
| Don Aurelio “El Patrón” | Antagonista / aliado potencial | Cartel del Norte | Jefe del Cartel del Norte. Carismático, generoso con los suyos y brutal con todos los demás. Te ofrecerá riqueza a cambio de lealtad. |
| Senador Esteban Vélez | Villano final | Los Halcones | Político respetado en Bogotá. Detrás de su discurso de paz financia a Los Halcones y lava el dinero de El Patrón. Quiere sabotear el acuerdo para quedarse con las tierras de los desplazados. |
| Taita Uriel | Guía | Civiles y ONG | Sabedor indígena del Amazonas. Conoce cada río y cada trocha. Te recuerda que la selva no tiene bando. |
| Profe Yolanda | Aliada | Civiles y ONG | Maestra de una escuela palafítica en el Atrato. Protege a sus estudiantes del reclutamiento como una leona. |

El jugador personaliza al protagonista (nombre de guerra, tono de piel, ropa y sombrero, incluido el **sombrero vueltiao**).
Todos los modelos 3D son procedurales (low-poly, `web/src/models.js`): cada personaje tiene su silueta, ropa, sombrero y accesorios (boina y canana de Araña, gafas del Buitre, aguadeño y cadena de El Patrón, corbata del Senador, corona de plumas del Taita).

## 3. Armas

| Arma | Tipo | Daño | Cadencia (dpm) | Cargador | Alcance | Se obtiene en |
|---|---|---|---|---|---|---|
| Machete | Melee | 60 | 90 | — | 2.6 m | Inicio |
| Beretta 92 | Pistol | 25 | 300 | 15 | 60 m | Inicio |
| AK-47 | AssaultRifle | 35 | 600 | 30 | 140 m | Inicio |
| Remington 870 | Shotgun | 16 ×8 | 70 | 7 | 30 m | Caquetá |
| Galil ACE | AssaultRifle | 38 | 680 | 35 | 160 m | Cauca |
| Mini Uzi | SMG | 22 | 950 | 32 | 50 m | Valle del Cauca |
| SVD Dragunov | SniperRifle | 95 | 45 | 10 | 320 m | Huila |
| M4A1 | AssaultRifle | 33 | 720 | 30 | 150 m | Meta |
| M60 | MachineGun | 40 | 550 | 100 | 150 m | Arauca |
| RPG-7 | Launcher | 300 | 12 | 1 | 200 m | Bolívar |

Además: **granadas de fragmentación** (G), **machetazo rápido** (F) y **eliminación silenciosa** con machete contra enemigos que no te han visto.
La mira (clic derecho / 🎯) reduce la dispersión; el Dragunov activa la mira telescópica.

## 4. Mapas: un nivel por departamento

Cada departamento es un mapa 3D de 200 × 200 m generado con su bioma, clima, hora del día y monumento característico. Algunos ejemplos: el campamento del Putumayo, la finca quemada del Caquetá, las malocas del Vaupés, los cerros de Mavecure, el volcán de Nariño, la Ciudad Blanca (Popayán), las escuelas palafíticas del Atrato, el desierto de la Tatacoa, las palmas de cera de Cocora, el metrocable de Medellín, Caño Cristales con su río rojo, los pozos petroleros del Casanare, las murallas de Cartagena, el Carnaval de Barranquilla, los molinos de viento de la Guajira, el mar de siete colores de San Andrés, el cañón del Chicamocha, el Puente de Boyacá, la laguna de Guatavita y Monserrate en Bogotá.

El **mapa de campaña** es un mapa 3D de Colombia con los 33 territorios extruidos (geometría simplificada de Natural Earth, dominio público).

| # | Departamento | Misión | Cap. | Bioma | Hora / clima | Objetivo | Enemigos (base) | Dificultad | Desbloquea |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Putumayo | Despertar en la Selva | 1 | Selva amazónica | Amanecer, lluvia | Neutraliza a todos los hostiles | Los Halcones (5) | ☠ | — |
| 2 | Caquetá | Las Cenizas de Casa | 1 | Selva amazónica | Atardecer, claro | Recupera 3 documentos de inteligencia | Los Halcones (8) | ☠ | Remington 870 |
| 3 | Guaviare | Emboscada en la Trocha | 1 | Selva amazónica | Día, niebla | Neutraliza a todos los hostiles | Fuerza Nacional (9) | ☠☠ | — |
| 4 | Amazonas | El Río de los Tres Países | 1 | Selva amazónica | Día, lluvia | Libera a 3 rehenes  y llévalos a la extracción | Cartel del Norte (9) | ☠☠ | — |
| 5 | Vaupés | La Aldea Silenciosa | 1 | Selva amazónica | Atardecer, niebla | Libera a 4 rehenes  y llévalos a la extracción | Los Halcones (10) | ☠☠ | — |
| 6 | Guainía | Los Cerros de Mavecure | 1 | Selva amazónica | Noche, claro | Sabotea 3 objetivos | Cartel del Norte (11) | ☠☠ | — |
| 7 | Nariño | La Frontera del Volcán | 2 | Montaña andina | Día, niebla | Llega al punto de extracción | Cartel del Norte (10) + Los Halcones (5) | ☠☠ | — |
| 8 | Cauca | La Ciudad Blanca | 2 | Montaña andina | Atardecer, claro | Defiende la posición durante 120 s | Los Halcones (14) | ☠☠☠ | Galil ACE |
| 9 | Valle del Cauca | Salsa y Plomo | 2 | Ciudad | Noche, claro | Recupera 3 documentos de inteligencia | Cartel del Norte (13) | ☠☠☠ | Mini Uzi |
| 10 | Chocó | La Escuela sobre el Río | 2 | Selva del Pacífico | Día, tormenta | Defiende la posición durante 150 s | Cartel del Norte (15) | ☠☠☠ | — |
| 11 | Huila | El Desierto de la Tatacoa | 2 | Desierto | Atardecer, claro | Derrota a “El Búho” | Los Halcones (10) | ☠☠☠ | SVD Dragunov |
| 12 | Tolima | La Capital Musical | 3 | Eje cafetero | Día, claro | Sabotea 3 objetivos | Los Halcones (13) | ☠☠☠ | — |
| 13 | Quindío | Las Palmas de Cocora | 3 | Eje cafetero | Amanecer, niebla | Llega al punto de extracción | Fuerza Nacional (12) | ☠☠☠ | — |
| 14 | Risaralda | El Viaducto | 3 | Ciudad | Noche, lluvia | Neutraliza a todos los hostiles | Cartel del Norte (14) | ☠☠☠ | — |
| 15 | Caldas | Entre Nevados | 3 | Páramo | Día, niebla | Recupera 4 documentos de inteligencia | Fuerza Nacional (12) | ☠☠☠ | — |
| 16 | Antioquia | Luces y Sombras | 3 | Ciudad | Noche, claro | Derrota a los escoltas de El Patrón | Cartel del Norte (16) | ☠☠☠☠ | — |
| 17 | Córdoba | El Río Sinú | 3 | Llanos orientales | Atardecer, claro | Libera a 4 rehenes  y llévalos a la extracción | Los Halcones (15) | ☠☠☠☠ | — |
| 18 | Meta | Caño Cristales | 4 | Llanos orientales | Día, claro | Neutraliza a todos los hostiles | Los Halcones (15) | ☠☠☠☠ | M4A1 |
| 19 | Casanare | Oro Negro | 4 | Llanos orientales | Atardecer, claro | Sabotea 3 objetivos | Cartel del Norte (15) | ☠☠☠☠ | — |
| 20 | Arauca | La Frontera Caliente | 4 | Llanos orientales | Día, claro | Neutraliza a todos los hostiles | Cartel del Norte (10) + Los Halcones (10) | ☠☠☠☠ | M60 |
| 21 | Vichada | El Tuparro | 4 | Llanos orientales | Día, claro | Recupera 4 documentos de inteligencia | Los Halcones (14) | ☠☠☠☠ | — |
| 22 | Sucre | Sabanas de Sucre | 4 | Costa Caribe | Día, claro | Libera a 4 rehenes  y llévalos a la extracción | Los Halcones (15) | ☠☠☠☠ | — |
| 23 | Bolívar | La Ciudad Amurallada | 4 | Costa Caribe | Atardecer, claro | Recupera 3 documentos de inteligencia | Cartel del Norte (16) | ☠☠☠☠ | RPG-7 |
| 24 | Atlántico | Carnaval de Pólvora | 4 | Ciudad | Día, claro | Neutraliza a todos los hostiles | Los Halcones (14) | ☠☠☠☠ | — |
| 25 | Magdalena | La Sierra Nevada | 4 | Selva amazónica | Amanecer, niebla | Libera a 3 rehenes  y llévalos a la extracción | Los Halcones (15) | ☠☠☠☠ | — |
| 26 | Cesar | Tierra de Acordeones | 4 | Costa Caribe | Atardecer, claro | Sabotea 3 objetivos | Los Halcones (16) | ☠☠☠☠ | — |
| 27 | La Guajira | El Viento del Desierto | 4 | Desierto | Día, claro | Llega al punto de extracción | Cartel del Norte (17) | ☠☠☠☠☠ | — |
| 28 | San Andrés y Providencia | El Mar de Siete Colores | 4 | Isla caribeña | Día, claro | Derrota a el contador “Gringo” Lemaitre | Cartel del Norte (14) | ☠☠☠☠ | — |
| 29 | Norte de Santander | El Puente de la Frontera | 5 | Ciudad | Atardecer, claro | Neutraliza a todos los hostiles | Los Halcones (18) | ☠☠☠☠☠ | — |
| 30 | Santander | El Cañón del Chicamocha | 5 | Montaña andina | Día, claro | Llega al punto de extracción | Fuerza Nacional (17) + Los Halcones (6) | ☠☠☠☠☠ | — |
| 31 | Boyacá | El Puente de Boyacá | 5 | Páramo | Amanecer, niebla | Derrota a el Coronel Vargas | Fuerza Nacional (16) | ☠☠☠☠☠ | — |
| 32 | Cundinamarca | La Laguna Sagrada | 5 | Páramo | Noche, lluvia | Libera a Lucía  y llévala a la extracción | Los Halcones (18) | ☠☠☠☠☠ | — |
| 33 | Bogotá D.C. | La Capital Gris | 5 | Ciudad | Atardecer, lluvia | Derrota a la guardia del Senador Vélez | Los Halcones (20) | ☠☠☠☠☠ | — |

### Tipos de objetivo
- **Eliminar**: neutralizar a todos los hostiles (rendidos cuentan).
- **Rescatar**: liberar rehenes (USAR) y escoltarlos a la extracción verde.
- **Sabotaje**: mantener USAR para colocar cargas; alejarse antes de la explosión; luego extracción.
- **Recuperar**: recoger documentos de inteligencia; luego extracción.
- **Defender**: permanecer en la zona azul mientras llegan oleadas.
- **Extracción**: cruzar el mapa hasta el punto verde.
- **Jefe**: derrotar a un enemigo único con barra de vida (El Búho, Tornillo, Lemaitre, Vargas, Salcedo, la guardia de Vélez y el helicóptero de Los Halcones).

## 5. Dificultad

| Nivel | Daño enemigo | Daño del jugador | Puntería enemiga | Asistencia de apuntado | Recursos | Enemigos |
|---|---|---|---|---|---|---|
| Explorador | ×0,45 | ×1,5 | 35 % | Alta | ×1,5 | ×0,75 |
| Guerrillero | ×1,0 | ×1,0 | 60 % | Media | ×1,0 | ×1,0 |
| Veterano | ×1,5 | ×0,85 | 75 % | Baja | ×0,65 | ×1,25 |
| Realista | ×2,5 | ×0,6 | 85 % | Ninguna | ×0,35 | ×1,4 (sin HUD ni regeneración) |

Cada misión además tiene una dificultad propia (☠ a ☠☠☠☠☠) que sube con la campaña: más enemigos, francotiradores con láser de aviso, ametralladores, segunda facción enemiga, jefes y helicóptero.

**Estrellas por misión**: ★ cumplirla · ★ sin civiles heridos ni ejecuciones · ★ terminar rápido o jugar en Veterano o superior.

## 6. IA enemiga
Máquina de estados: **patrulla → sospecha (?) → alerta (!) → combate → búsqueda**. En combate los enemigos se acercan, buscan cobertura detrás de obstáculos, flanquean, disparan en ráfagas, lanzan granadas si pierden la vista y alertan a su escuadra. La visión depende de la distancia, el ángulo, la noche, la niebla y si el jugador está agachado. Algunos enemigos heridos **se rinden** (⚑): el jugador puede perdonarlos.
Facciones enemigas distintas se atacan entre sí (Nariño, Arauca, Santander).
Aliados (Marcos, la Capitana Restrepo y otros) siguen al jugador, pelean y quedan heridos en vez de morir.

## 7. Karma, facciones y los 5 finales
- **Honor** (lealtad, palabra) y **Humanidad** (compasión) de 0 a 100, empiezan en 50.
- Reputación con 5 facciones: Frente Amazónico, Fuerza Nacional, Los Halcones, Cartel del Norte y Civiles.
- Cada misión empieza con una **decisión con temporizador** que cambia el karma y la jugabilidad (más aliados, menos enemigos, munición, botiquines, enemigos en alerta).
- Durante el combate: perdonar a un rendido (+Humanidad), ejecutarlo (−), herir civiles (−).
- El **diario** registra cada decisión.

En Bogotá, la decisión final y tu karma deciden el final:

| Final | Requisito |
|---|---|
| La Paz Imperfecta | Mesa de paz · Humanidad ≥ 60 y Honor ≥ 50 |
| El Hombre del Estado | Entregar todo al Estado · Fuerza Nacional ≥ 60 y Honor ≥ 45 |
| La Selva lo Reclamó | Justicia del Frente · Frente Amazónico ≥ 65 y Humanidad < 60 |
| El Señor del Norte | Aliarse con El Patrón · Cartel del Norte ≥ 55 y Honor < 45 |
| La Ceniza | Si no cumples los requisitos de tu elección |

## 8. Controles

**Teclado y ratón**: WASD moverse · Ratón apuntar · Clic izq. disparar · Clic der. mira · Shift correr · C agacharse · Espacio saltar · R recargar · E usar · F machete · G granada · H botiquín · 1–0 / Q / rueda cambiar arma · V cambiar hombro · Tab/M objetivos · Esc/P pausa.

**Táctil (Android)**: joystick izquierdo (al borde = correr) · arrastrar a la derecha para mirar · 🔥 disparar (se puede arrastrar para apuntar) · 🎯 mira · ⟳ recargar · ⤒ saltar · ⤓ agacharse · ✋ usar · 💣 granada · 🔪 machete · ⇄ arma · 🩹 botiquín · ❚❚ pausa · 📋 objetivos. Asistencia de apuntado activa en táctil.

## 9. Modo Operaciones históricas

Cada departamento puede tener fichas de **operaciones reales** del conflicto (botón en la tarjeta del departamento y pestaña del Códice). Cada ficha trae fecha, lugar, qué pasó, cifras, nota de memoria y fuentes periodísticas o judiciales.

| Operación | Departamento | Tipo | En el juego |
|---|---|---|---|
| Toma de Las Delicias (1996) | Putumayo | Ataque guerrillero | Ejército: rescatar 5 soldados heridos de noche |
| Batalla de El Billar (1998) | Caquetá | Ataque guerrillero | Ejército: romper el cerco hasta la extracción |
| Operación Jaque (2008) | Guaviare | Fuerza Pública | Sigilo: sacar a 5 secuestrados sin disparar |
| Toma de Mitú / Vuelo de Ángel (1998) | Vaupés | Ataque y retoma | Policía: resistir en la estación protegiendo civiles |
| Cerro de Patascoy (1997) | Nariño | Ataque guerrillero | Ejército: defender la estación de comunicaciones |
| Operación Libertad I (2003) | Cundinamarca | Fuerza Pública | Ejército: desactivar minas entre dos grupos armados |
| Operación Sodoma (2010) | Meta | Fuerza Pública | Fuerzas especiales: bombardeo y asalto al campamento |
| Operación Odiseo (2011) | Cauca | Fuerza Pública | Inserción en helicóptero y persecución del comandante |
| Masacre de Bojayá (2002) | Chocó | Crimen contra civiles | Brigada de rescate: evacuar habitantes del fuego cruzado |
| Marquetalia (1964), Palacio de Justicia (1985), Orión (2002), Berlín (2000), Miraflores (1998), Camaleón (2010) | Tolima, Bogotá, Antioquia, Santander, Guaviare | Varios | Solo ficha de memoria |

Criterios: ningún personaje representa a una persona real; en los ataques contra la población o contra bases el jugador protege, evacúa o defiende; los hechos con víctimas civiles masivas, desapariciones o menores reclutados quedan como fichas de memoria sin combate.

**Más bots en todo el juego**: escuadras aliadas que avanzan o defienden, enemigos de varias facciones (guerrilla, paramilitares, ejército, cartel), patrullas neutrales de Policía en las ciudades (atacarlas baja tu karma) y población civil variada (campesinos, indígenas, maestras, periodistas, médicos).

## 10. Arquitectura del juego web

```
web/
├── index.html            # Interfaz, HUD, menús y controles táctiles
├── game.js               # Compilado (esbuild) — lo que carga el navegador
├── package.json
├── src/
│   ├── main.js           # Estados de la app y bucle principal
│   ├── data.js           # FUENTE ÚNICA de diseño: personajes, armas, niveles, diálogos, finales
│   ├── geo.js            # Polígonos simplificados de los 33 territorios
│   ├── map3d.js          # Mapa 3D de campaña
│   ├── world.js          # Generador de mapas por bioma y monumento + colisiones
│   ├── game.js           # Jugador, cámara, armas, IA, objetivos, efectos
│   ├── models.js         # Modelos 3D procedurales (personajes, armas, vegetación, vehículos)
│   ├── ui.js             # Menús, diálogos, HUD, códice, resultados y finales
│   ├── input.js          # Teclado/ratón y táctil
│   ├── audio.js          # Sonido sintetizado (WebAudio): disparos, ambiente, cumbia
│   └── save.js           # Guardado local
└── tools/export-unity-data.mjs   # Exporta data.js → JSON para Unity
```

- **Jugar en Linux Mint**: `./jugar.sh` en la raíz del repo (abre el navegador con un servidor local de Python).
- **Jugar en otros sistemas**: sirve la carpeta `web/` (GitHub Pages o `npx serve web`).
- **Compilar tras editar**: `cd web && npm install && npm run build`.
- **Actualizar los JSON de Unity**: `npm run export-unity`.

## Roles (v4): Guerrillero o Soldado
Al crear el personaje el jugador elige bando. Cambian: uniforme, armas iniciales, facciones, aliados, enemigos, misiones, diálogos y finales.

| | Guerrillero | Soldado |
|---|---|---|
| Uniforme | Verde oliva liso, botas de caucho, pañoleta/boina, canana | Camuflado pixelado, casco, chaleco, botas de cuero, bandera |
| Armas iniciales | Machete, Beretta 92, AK-47 | Machete, Beretta 92, Galil ACE |
| Aliados | Comandante Araña, Marcos | Sargento Ortega, Pecas Rojas, Capitana Restrepo |
| Antagonistas | Ejército corrupto, Halcones, Cartel | Frente Amazónico, Halcones, Cartel, Coronel Vargas, Senador Vélez |
| Finales | 5 (`endings.json`) | 5 (`endings_soldado.json`) |

Las 33 misiones del soldado están en `levels_soldado.json`; usan la misma geografía con objetivos propios.

## Jugabilidad (v4)
- Recarga automática al vaciar el cargador, incluso mientras caminas o apuntas.
- Munición de reserva ilimitada por defecto (Ajustes → Munición de reserva → Realista para desactivarla). El HUD muestra ∞.
- Apuntar caminando: con el clic derecho apuntas mientras te mueves (velocidad 3.9 m/s). Disparar durante un sprint te devuelve a caminar apuntando.
- Paisajes: Tatacoa ocre y gris, Caño Cristales con lecho rojo/verde/amarillo, Cocora con palmas de cera, Cartagena con murallas, Torre del Reloj y casas coloniales, Guajira con mar y Pilón de Azúcar, Monserrate con su iglesia, cielo físico y pasto animado por el viento.

## Humanos realistas (v5)
Todos los personajes usan una malla humana con esqueleto (`web/src/humans.js`):
- Animaciones de Mixamo (reposo, caminar y correr) adaptadas al esqueleto del avatar, con la velocidad de reproducción ajustada a la velocidad real de desplazamiento.
- Los brazos sostienen el arma con IK de dos huesos: la mano derecha va a la empuñadura y la izquierda al guardamanos. El torso se inclina con la mira.
- Las poses de agachado, de rodillas, rendición (manos arriba) y protección se construyen sobre la animación.
- Los uniformes se repintan sobre la textura original, conservando arrugas y costuras: camuflado pixelado del Ejército, camuflado de selva de la guerrilla, gris paramilitar y verde policía.
- La ropa de civiles es lisa o de jean. Piel, pelo, barba y pelo largo son configurables.
- Rendimiento: los personajes a más de 40 m se animan a 1/4 de frecuencia y sin IK. Solo el cuerpo proyecta sombra.
- En Ajustes → Personajes se puede elegir "Simples" para equipos lentos (vuelven los modelos procedurales).
- Los retratos de los diálogos se renderizan en 3D desde el mismo modelo.

## Sonido y voces (v6)
- **Diálogos doblados:** todas las líneas de las dos campañas (brief, decisiones, respuestas del jugador y desenlaces), las fichas de las 15 operaciones y los 10 finales tienen voz. Son 15 personajes con voces distintas. La radio, el megáfono, la televisión y el celular suenan con su filtro.
- **Gritos de combate** en 3D por bando: Ejército, guerrilla, paramilitares, sicarios, policía y civiles. Dicen contacto, recarga, granada, herido, rendición, compañero caído, búsqueda, miedo y gracias al ser rescatados. El jugador también grita al recargar, al lanzar granadas y cuando está herido.
- **Armas:** disparo por capas (chasquido supersónico, cuerpo, golpe grave) con eco que depende del entorno (valle, cañón o ciudad). Las armas tienen recarga mecánica propia, la escopeta se carga cartucho a cartucho y se oyen los casquillos al caer.
- **Combate:** se oyen las balas que pasan cerca y los impactos en tierra, roca, madera, metal, agua y cuerpos. Las explosiones sueltan escombros, la granada suena al quitarle el seguro y el helicóptero tiene un rotor 3D. Con poca vida se oye el latido.
- **Pasos** según el suelo: pasto, tierra, arena, agua o concreto; al correr suenan más fuerte.
- **Ambientes:**
  - Selva: chicharras, aves, monos aulladores, tucanes y ranas de noche.
  - Llanos: viento, ganado y aves.
  - Caribe: olas y gaviotas.
  - Ciudad: tráfico, bocinas, perros, campanas y motos.
  - Páramo y desierto: viento en ráfagas.
  - Ríos, lluvia y tormenta.
- **Ajustes:** volumen de efectos, música y voces por separado.

## Estilo Call of Duty y GTA (v7)
**Muertes y heridas realistas**
- **Muertes:** el cuerpo cae según de dónde vino el disparo: hacia atrás, de frente, de rodillas, de lado o se desploma con un tiro en la cabeza. Las piernas se doblan y los brazos quedan flojos. El arma cae junto al cuerpo y debajo se forma un charco de sangre que crece.
- **Impactos:** cada impacto hace que el cuerpo se sacuda y deja salpicaduras de sangre en el suelo.
- **Heridos:** un enemigo herido de gravedad cae sentado, se tapa la herida, se arrastra y pide ayuda.
  - Si lo auxilias con un torniquete, gana Humanidad.
  - Si lo rematas, pierde Humanidad.
  - Si nadie lo ayuda, se desangra.
- **Tus heridas:** puedes sangrar (pierdes vida hasta vendarte con el botiquín) y un tiro en la pierna te hace cojear. La pantalla se mancha de sangre y con poca vida se oye el latido.

**Primera persona (estilo CoD)**
- Brazos con la manga del uniforme: guantes tácticos para el soldado, manos desnudas para el guerrillero.
- Apuntar con la mira (ADS); el arma se balancea, tiene inercia, retroceso, animación de recarga y baja al correr.
- Tecla V o botón 👁 para cambiar entre primera y tercera persona.

**Controles de celular (estilo CoD Mobile)**
- Disparo a ambos lados, mira, agacharse, saltar, recargar, granada, machete, usar, cambiar arma y cambiar vista.
- Disparo automático opcional. Pantalla completa y horizontal.

**App instalable (PWA):** manifest, íconos y service worker; funciona sin internet una vez instalada.
  - Para instalarla en Android se necesita HTTPS, por ejemplo con GitHub Pages.

**Estilo GTA**
- **Vehículos:** camioneta 4x4, moto y lancha. Física arcade sobre el relieve, freno de mano, choques y daño; explotan al destruirse.
  - Puedes atropellar gente.
  - Cámara de persecución y sonido del motor con marchas.
- **Modo libre** (🚙 en cada departamento): sin misión, con más civiles, patrullas y vehículos.
- **Estrellas de búsqueda (1 a 5)** por delitos. Primero llega la Policía y, con 3 estrellas o más, el Ejército. Escondido unos 16 segundos bajas una estrella.

## Realismo y mundo vivo (v8)
- **Selva nueva** (`foliage.js`):
  - Plantas: ceibas emergentes con raíces de tabla, ramas y lianas; árboles medianos; palmas (moriche y coco); plátano y heliconia; helechos y arbustos.
  - Hojas pintadas por código con nervaduras y transparencia; sombras con la forma de las hojas, algo de luz que atraviesa las hojas y viento.
  - Reemplaza a los árboles de bloques en la selva, el Pacífico, los Andes, la zona cafetera, el Caribe y los Llanos.
- **Asentamientos** (`settlements.js`):
  - Cada departamento rural tiene un caserío con el nombre de un municipio marcado por el conflicto: plaza con pila, iglesia (maloca en la Amazonía), escuela, puesto de salud, tienda, cancha, chiva, casas según la región (bahareque y teja, zinc, palafitos, palma), ropa colgada, letrero de bienvenida y, cuando aplica, una placa en memoria de las víctimas.
  - Hay fincas dispersas con platanera y corral, y campamentos guerrilleros en el monte: cambuches con plástico, rancha, hamacas, trinchera y antena.
  - Los caseríos tienen habitantes.
- **Mapa más grande:** 300 × 300 m, antes 200 × 200 m.
- **Operaciones en pueblos:** Toma de Granada (Antioquia, 2000), defendiendo el comando de Policía, y Ataque a Toribío (Cauca, 2011), una misión humanitaria de sacar heridos.
- **Tu nombre en los diálogos:** el nombre que eliges aparece en las dos campañas. La voz omite el nombre, porque lo escribe el usuario, y el texto en pantalla sí lo muestra.
- **Tu cara en el personaje:** en el creador eliges una foto y alineas ojos y boca con la guía. La cara se pinta sobre la cabeza 3D y el tono de piel se toma de la foto. La foto se queda solo en el dispositivo.
- **Modo libre según el bando:**
  - Los campesinos te hablan distinto si eres guerrillero o soldado.
  - Al guerrillero, las patrullas le piden "¡Alto!": si sigue con el fusil en la mano, lo reconocen y lo persiguen.
  - El soldado se cruza con patrullas amigas y hay presencia guerrillera hostil.
  - La radio da avisos distintos para cada bando.

## Versión Unity 6 con gráficos realistas (v9)

- Motor: Unity 6 + URP. Hay dos perfiles: PC (Forward+, sombras 4K en 4 cascadas, SSAO, HDR, TAA, desenfoque de movimiento) y Android (Forward, sombras de 1K, escala 0,85, FXAA, Vulkan).
- Posprocesado: tonos ACES, bloom, ajuste de color, balance de blancos, viñeta y grano de película.
- Recursos reales libres (CC0, Poly Haven), descargados en el editor:
  - texturas escaneadas con normal, rugosidad, oclusión y altura;
  - cielos HDRI para cada hora;
  - árboles, plantas y rocas escaneados.
- Mundo: una escena por departamento (300 × 300 m) con:
  - terreno por bioma, ríos, valles, mar, lagunas y cañón;
  - capas de suelo según pendiente, agua y trochas;
  - árboles con LOD y pasto que se mueve con el viento;
  - el caserío del municipio con su letrero, placa de memoria, iglesia y escuela, y palafitos y malocas donde corresponde;
  - campamentos guerrilleros, bases militares, fincas y el lugar emblemático.
- Personas: humanoides de Mixamo con controlador de animación, cinemática inversa en las manos y la mirada, y ragdoll al morir. Los heridos se arrastran y gritan.
- Jugabilidad portada del juego web:
  - campaña de guerrillero y de soldado, y operaciones históricas;
  - siete tipos de objetivo;
  - decisiones con karma y el nombre del jugador en los diálogos;
  - voces dobladas y gritos de combate;
  - recarga automática, sangrado y botiquín, cojera;
  - controles táctiles y de mando.
- Guía: `docs/UNITY_GUIA.md`.
