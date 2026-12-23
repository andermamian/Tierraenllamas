// ============================================================================
// TIERRA EN LLAMAS — Datos de diseño (fuente única para el juego web y Unity)
// Personajes, facciones, armas, dificultad, biomas, 33 niveles (32 departamentos
// + Bogotá D.C.), diálogos con decisiones y los 5 finales.
// ============================================================================

export const FACTIONS = {
  FrenteAmazonico: { name: 'Frente Amazónico', color: 0x3f6b2a, css: '#4f8a34', desc: 'Guerrilla ideológica de la selva. Disciplina férrea y un código propio.' },
  FuerzaNacional: { name: 'Fuerza Nacional', color: 0x2f4f7a, css: '#3d6fb0', desc: 'Ejército del Estado. Entre ellos hay oficiales honestos y otros que no lo son.' },
  Halcones:       { name: 'Los Halcones', color: 0x6b6b6b, css: '#9a9a9a', desc: 'Paramilitares de uniforme gris. Siembran terror para quedarse con la tierra.' },
  CartelDelNorte: { name: 'Cartel del Norte', color: 0x8a2222, css: '#c43b3b', desc: 'Narcotráfico, minería ilegal y contrabando. Todo tiene precio.' },
  Civiles:        { name: 'Civiles y ONG', color: 0xc9a227, css: '#e0b52c', desc: 'Campesinos, comunidades indígenas y afro, maestros y médicos. Los que siempre ponen los muertos.' },
};

export const START_FACTIONS = { FrenteAmazonico: 60, FuerzaNacional: 20, Halcones: 0, CartelDelNorte: 30, Civiles: 40 };

// ---------------------------------------------------------------------------
// PERSONAJES — apariencia usada por el generador procedural de modelos 3D
// ---------------------------------------------------------------------------
export const CHARACTERS = [
  { id: 'protagonista', name: 'Tú — “Ceniza”', age: 24, origin: 'Caquetá', faction: 'FrenteAmazonico', role: 'Protagonista',
    desc: 'Hijo de campesinos del Caquetá. La noche que quemaron la finca familiar perdió a sus padres y a su hermana Lucía desapareció. Despierta con fiebre en un campamento del Frente Amazónico sin recordar cómo llegó. Lo llaman “Ceniza” porque lo encontraron entre los escombros.',
    look: { uniform: 'guerrilla', boots: 'caucho', skin: 0x8d5a3b, hat: 'panoleta', hatColor: 0x7a1f1f, hair: 0x1a1410 } },
  { id: 'lucia', name: 'Lucía Ríos', age: 16, origin: 'Caquetá', faction: 'Civiles', role: 'Hermana desaparecida',
    desc: 'La hermana menor del protagonista. Vio quién ordenó quemar la finca. Por eso se la llevaron. Su rastro cruza todo el país.',
    look: { skin: 0x8d5a3b, top: 0xd9c9a0, pants: 0x3b4a6b, hat: 'none', hair: 0x1a1410, longHair: true, female: true } },
  { id: 'comandante_arana', name: 'Comandante Araña', age: 45, origin: 'Meta', faction: 'FrenteAmazonico', role: 'Mentor / antagonista potencial',
    desc: 'Veinte años de guerra en la selva. Pragmático, despiadado y con un código de honor propio. Te salvó la vida, y espera que se la pagues.',
    look: { uniform: 'guerrilla', boots: 'caucho', skin: 0x7a4b30, hat: 'boina', hatColor: 0x1d1d1d, hair: 0x2a2a2a, beard: true, extra: 'canana' } },
  { id: 'marcos', name: 'Marcos “El Flaco”', age: 19, origin: 'Putumayo', faction: 'FrenteAmazonico', role: 'Compañero',
    desc: 'Tu mejor amigo en el campamento. Impulsivo, chistoso y leal hasta los huesos. Sueña con ser futbolista cuando acabe la guerra.',
    look: { uniform: 'guerrilla', boots: 'caucho', plainTop: true, top: 0x4e5a34, skin: 0x9a6644, hat: 'gorra', hatColor: 0x3a4428, hair: 0x14100c, slim: true } },
  { id: 'la_doctora', name: 'Dra. Inés Caicedo', age: 32, origin: 'Bogotá', faction: 'Civiles', role: 'Aliada (ONG)',
    desc: 'Médica de una ONG que atiende a todos los heridos sin preguntar el bando. Valiente e idealista. Si alguien puede llevar la verdad a la mesa de paz, es ella.',
    look: { skin: 0xc99b76, top: 0xf2f2f2, pants: 0x4a5a7a, hat: 'none', hair: 0x3a2516, longHair: true, female: true, extra: 'cruz' } },
  { id: 'capitana_restrepo', name: 'Capitana Sofía Restrepo', age: 34, origin: 'Antioquia', faction: 'FuerzaNacional', role: 'Aliada potencial',
    desc: 'Oficial de la Fuerza Nacional que investiga la corrupción dentro de su propia institución. Desconfía de ti, pero necesita lo que tú sabes.',
    look: { uniform: 'ejercito', vestOn: true, boots: 'cuero', bootColor: 0x2a2018, patch: true, skin: 0xb5845e, hat: 'casco', hair: 0x2a1a10, female: true } },
  { id: 'coronel_vargas', name: 'Coronel Vargas', age: 50, origin: 'Boyacá', faction: 'FuerzaNacional', role: 'Antagonista',
    desc: 'Oficial de inteligencia que no distingue entre guerrilleros y civiles. Cobra en secreto al Senador Vélez por mirar hacia otro lado.',
    look: { uniform: 'ejercito', boots: 'cuero', bootColor: 0x2a2018, patch: true, skin: 0xc29270, hat: 'quepis', hatColor: 0x3e4a32, hair: 0x8a8a8a, mustache: true } },
  { id: 'buitre_salcedo', name: 'Comandante “Buitre” Salcedo', age: 47, origin: 'Córdoba', faction: 'Halcones', role: 'Antagonista',
    desc: 'Jefe militar de Los Halcones. Frío, metódico, siempre con gafas oscuras. Fue él quien quemó tu finca.',
    look: { uniform: 'paramilitar', boots: 'cuero', bootColor: 0x161616, armband: 0x111111, skin: 0xb07a55, hat: 'gorra', hatColor: 0x111111, hair: 0x111111, beard: true, glasses: true } },
  { id: 'el_patron', name: 'Don Aurelio “El Patrón”', age: 55, origin: 'Antioquia', faction: 'CartelDelNorte', role: 'Antagonista / aliado potencial',
    desc: 'Jefe del Cartel del Norte. Carismático, generoso con los suyos y brutal con todos los demás. Te ofrecerá riqueza a cambio de lealtad.',
    look: { skin: 0xcf9f7a, top: 0xf0e8d8, pants: 0xd8d0bf, hat: 'aguadeno', hatColor: 0xe8dcc0, hair: 0x555555, mustache: true, extra: 'cadena', heavy: true } },
  { id: 'senador_velez', name: 'Senador Esteban Vélez', age: 61, origin: 'Bogotá', faction: 'Halcones', role: 'Villano final',
    desc: 'Político respetado en Bogotá. Detrás de su discurso de paz financia a Los Halcones y lava el dinero de El Patrón. Quiere sabotear el acuerdo para quedarse con las tierras de los desplazados.',
    look: { skin: 0xd9b08c, top: 0x1d2433, pants: 0x1d2433, hat: 'none', hair: 0xb0b0b0, extra: 'corbata', heavy: true } },
  { id: 'taita_uriel', name: 'Taita Uriel', age: 70, origin: 'Amazonas', faction: 'Civiles', role: 'Guía',
    desc: 'Sabedor indígena del Amazonas. Conoce cada río y cada trocha. Te recuerda que la selva no tiene bando.',
    look: { skin: 0x7a5232, top: 0xd8c08a, pants: 0x8a6a3a, hat: 'corona', hatColor: 0xd04020, hair: 0x101010, longHair: true } },
  { id: 'profe_yolanda', name: 'Profe Yolanda', age: 41, origin: 'Chocó', faction: 'Civiles', role: 'Aliada',
    desc: 'Maestra de una escuela palafítica en el Atrato. Protege a sus estudiantes del reclutamiento como una leona.',
    look: { skin: 0x4a2c1c, top: 0xf0c040, pants: 0x2a3a6a, hat: 'turbante', hatColor: 0xd06030, hair: 0x0a0a0a, female: true } },
  { id: 'sargento_ortega', name: 'Sargento Ortega', age: 44, origin: 'Huila', faction: 'FuerzaNacional', role: 'Mentor (campaña del soldado)',
    desc: 'Veinticinco años en el Ejército, tres heridas de guerra y ningún ascenso. Cree en la ley y en sus muchachos, no en los coroneles de escritorio.',
    look: { uniform: 'ejercito', vestOn: true, boots: 'cuero', bootColor: 0x2a2018, patch: true, skin: 0x8d5a3b, hat: 'casco', hair: 0x3a3a3a, mustache: true, heavy: true } },
  { id: 'soldado_rojas', name: 'Soldado “Pecas” Rojas', age: 20, origin: 'Boyacá', faction: 'FuerzaNacional', role: 'Compañero (campaña del soldado)',
    desc: 'Prestó servicio militar y se quedó como soldado profesional para mandarle plata a su mamá. Habla sin parar y le tiene pánico a las culebras.',
    look: { uniform: 'ejercito', vestOn: true, boots: 'cuero', bootColor: 0x2a2018, patch: true, skin: 0xd9b08c, hat: 'casco', hair: 0x6a3a1a, slim: true } },
];

// ---------------------------------------------------------------------------
// ARMAS — valores tomados de weapons_config.json y adaptados a escala de juego
// slot: 1 cuerpo a cuerpo, 2 pistola, 3+ principales
// ---------------------------------------------------------------------------
export const WEAPONS = {
  machete:     { name: 'Machete', type: 'Melee', slot: 1, damage: 60, rpm: 90, mag: 0, reserve: 0, reload: 0, range: 2.6, spread: 0, auto: false, pellets: 1, desc: 'Herramienta y arma de la selva. Silencioso y letal de cerca.', color: 0x9aa0a6 },
  beretta92:   { name: 'Beretta 92', type: 'Pistol', slot: 2, damage: 25, rpm: 300, mag: 15, reserve: 60, reload: 1.5, range: 60, spread: 0.018, auto: false, pellets: 1, recoil: 0.018, desc: 'Pistola semiautomática. Arma secundaria estándar.', color: 0x2a2a2a },
  ak47:        { name: 'AK-47', type: 'AssaultRifle', slot: 3, damage: 35, rpm: 600, mag: 30, reserve: 120, reload: 2.5, range: 140, spread: 0.028, auto: true, pellets: 1, recoil: 0.022, desc: 'Fusil de asalto soviético. Confiable en cualquier condición.', color: 0x5a3a22 },
  remington870:{ name: 'Remington 870', type: 'Shotgun', slot: 4, damage: 16, rpm: 70, mag: 7, reserve: 28, reload: 3.2, range: 30, spread: 0.09, auto: false, pellets: 8, recoil: 0.06, desc: 'Escopeta de bombeo. Devastadora a corta distancia.', color: 0x4a3020 },
  galil:       { name: 'Galil ACE', type: 'AssaultRifle', slot: 5, damage: 38, rpm: 680, mag: 35, reserve: 140, reload: 2.3, range: 160, spread: 0.022, auto: true, pellets: 1, recoil: 0.018, desc: 'Fusil estándar de las Fuerzas Militares. Preciso y moderno.', color: 0x2b2b2b },
  mini_uzi:    { name: 'Mini Uzi', type: 'SMG', slot: 6, damage: 22, rpm: 950, mag: 32, reserve: 128, reload: 1.8, range: 50, spread: 0.045, auto: true, pellets: 1, recoil: 0.014, desc: 'Subfusil compacto. Favorito de sicarios y escoltas.', color: 0x1f1f1f },
  dragunov:    { name: 'SVD Dragunov', type: 'SniperRifle', slot: 7, damage: 95, rpm: 45, mag: 10, reserve: 40, reload: 3.0, range: 320, spread: 0.002, auto: false, pellets: 1, recoil: 0.08, scope: true, desc: 'Rifle de francotirador. Preciso a larga distancia. Mantén apuntado para usar la mira.', color: 0x5a3a22 },
  m4a1:        { name: 'M4A1', type: 'AssaultRifle', slot: 8, damage: 33, rpm: 720, mag: 30, reserve: 150, reload: 2.1, range: 150, spread: 0.017, auto: true, pellets: 1, recoil: 0.014, desc: 'Carabina ligera y precisa, usada por fuerzas especiales.', color: 0x2a2a28 },
  m60:         { name: 'M60', type: 'MachineGun', slot: 9, damage: 40, rpm: 550, mag: 100, reserve: 200, reload: 5.0, range: 150, spread: 0.04, auto: true, pellets: 1, recoil: 0.02, desc: 'Ametralladora pesada. Fuego de supresión incansable, pero lenta de recargar.', color: 0x2a2a28 },
  rpg7:        { name: 'RPG-7', type: 'Launcher', slot: 10, damage: 300, rpm: 12, mag: 1, reserve: 4, reload: 4.0, range: 200, spread: 0.01, auto: false, pellets: 1, recoil: 0.1, projectile: true, splash: 8, desc: 'Lanzacohetes. Destruye vehículos, helicópteros y posiciones fortificadas.', color: 0x4a5a3a },
};
export const START_WEAPONS = ['machete', 'beretta92', 'ak47'];

export const GRENADES = {
  frag:    { name: 'Granada de fragmentación', damage: 150, radius: 9, fuse: 2.6, key: 'G' },
  molotov: { name: 'Cóctel molotov', damage: 20, radius: 5, fuse: 0, dps: 22, duration: 7, key: 'G' },
};

// ---------------------------------------------------------------------------
// DIFICULTAD (de game_config.json)
// ---------------------------------------------------------------------------
export const DIFFICULTIES = [
  { id: 0, name: 'Explorador', desc: 'Disfruta la historia sin frustración.', enemyDmg: 0.45, playerDmg: 1.5, enemyAcc: 0.35, aimAssist: 0.8, decisionTime: 2.0, res: 1.5, count: 0.75 },
  { id: 1, name: 'Guerrillero', desc: 'Experiencia balanceada. Combate desafiante con narrativa rica.', enemyDmg: 1.0, playerDmg: 1.0, enemyAcc: 0.6, aimAssist: 0.4, decisionTime: 1.0, res: 1.0, count: 1.0 },
  { id: 2, name: 'Veterano', desc: 'Para jugadores experimentados. Cada bala cuenta.', enemyDmg: 1.5, playerDmg: 0.85, enemyAcc: 0.75, aimAssist: 0.1, decisionTime: 0.7, res: 0.65, count: 1.25 },
  { id: 3, name: 'Realista', desc: 'Un par de disparos te matan. Sin HUD de ayuda. Sin piedad.', enemyDmg: 2.5, playerDmg: 0.6, enemyAcc: 0.85, aimAssist: 0.0, decisionTime: 0.5, res: 0.35, count: 1.4, noHud: true },
];

// ---------------------------------------------------------------------------
// BIOMAS — paletas y parámetros del generador de mapas 3D
// ---------------------------------------------------------------------------
export const BIOMES = {
  selva:    { name: 'Selva amazónica', ground: [0x2f4a1e, 0x3e5e26, 0x4a3a22], sky: 0x9fc4a8, fog: 0x7d9c84, fogDensity: 0.016, hills: 6, trees: 520, treeKinds: ['ceiba', 'palma', 'arbusto'], water: 'rio', grass: 0x3e6a2a },
  pacifico: { name: 'Selva del Pacífico', ground: [0x2a4a24, 0x35552a, 0x3a3020], sky: 0x8a9ea0, fog: 0x6f8584, fogDensity: 0.02, hills: 5, trees: 460, treeKinds: ['ceiba', 'palma', 'arbusto'], water: 'rio', grass: 0x356024, stilts: true },
  andes:    { name: 'Montaña andina', ground: [0x4a6a34, 0x5d7a3c, 0x6a5a40], sky: 0xa8c4dc, fog: 0x9fb4c4, fogDensity: 0.011, hills: 22, trees: 260, treeKinds: ['pino', 'arbusto', 'cafeto'], water: 'quebrada', grass: 0x5a7a34 },
  cafetero: { name: 'Eje cafetero', ground: [0x4f7a30, 0x5f8a38, 0x6a5038], sky: 0xa9cde6, fog: 0xa9c4d4, fogDensity: 0.012, hills: 18, trees: 300, treeKinds: ['palma_cera', 'cafeto', 'cafeto', 'platano', 'guadua'], water: 'quebrada', grass: 0x5a8a34 },
  paramo:   { name: 'Páramo', ground: [0x6a7048, 0x7a7a50, 0x5a5a48], sky: 0xb8c4cc, fog: 0xb0b8bc, fogDensity: 0.022, hills: 16, trees: 380, treeKinds: ['frailejon', 'arbusto'], water: 'laguna', grass: 0x707a48 },
  llanos:   { name: 'Llanos orientales', ground: [0x6e7e2c, 0x7e8c36, 0x6a5a32], sky: 0xa6d0f0, fog: 0xc6d8e0, fogDensity: 0.007, hills: 1.5, trees: 160, treeKinds: ['moriche', 'arbusto'], water: 'rio', grass: 0x7c8a30 },
  caribe:   { name: 'Costa Caribe', ground: [0x9a9a50, 0xb0a060, 0xd8c890], sky: 0x8ccbf0, fog: 0xc0e0f0, fogDensity: 0.006, hills: 3, trees: 200, treeKinds: ['coco', 'arbusto', 'platano'], water: 'mar', grass: 0x8a9a40 },
  desierto: { name: 'Desierto', ground: [0xc89a5a, 0xd8b070, 0xb07a40], sky: 0xa8d4f0, fog: 0xe0d0b0, fogDensity: 0.007, hills: 4, trees: 140, treeKinds: ['cactus', 'trupillo'], water: 'none', grass: 0xb09050 },
  ciudad:   { name: 'Ciudad', ground: [0x5a5a58, 0x6a6a66, 0x4a4a48], sky: 0x8a96a8, fog: 0x7a8494, fogDensity: 0.012, hills: 2, trees: 60, treeKinds: ['arbol_urbano'], water: 'none', grass: 0x4a6a34, urban: true },
  isla:     { name: 'Isla caribeña', ground: [0x9aa050, 0xc0b070, 0xe8dcb0], sky: 0x7cc8f4, fog: 0xbfe6f6, fogDensity: 0.005, hills: 3, trees: 180, treeKinds: ['coco', 'arbusto'], water: 'mar', grass: 0x8aa040 },
};

export const OBJECTIVE_TEXT = {
  libre:      (o) => `Modo libre: recorre el departamento, maneja y explora. Si cometes delitos, la ley te buscará`,
  eliminar:   (o) => `Neutraliza a todos los hostiles`,
  rescatar:   (o) => o.n === 1 ? 'Libera a Lucía (USAR) y llévala a la extracción' : `Libera a ${o.n} rehenes (USAR) y llévalos a la extracción`,
  sabotaje:   (o) => `Sabotea ${o.n} objetivos (mantén USAR)`,
  recuperar:  (o) => `Recupera ${o.n} documentos de inteligencia`,
  defender:   (o) => `Defiende la posición durante ${o.t} s`,
  extraccion: (o) => `Llega al punto de extracción`,
  jefe:       (o) => `Derrota a ${o.boss}`,
};

export const CHAPTERS = [
  { id: 1, name: 'La Selva No Perdona', region: 'Amazonía' },
  { id: 2, name: 'Ríos de Sangre', region: 'Pacífico y Macizo' },
  { id: 3, name: 'Luces y Sombras', region: 'Antioquia y Eje Cafetero' },
  { id: 4, name: 'Fuego en la Llanura y el Mar', region: 'Orinoquía, Caribe e Insular' },
  { id: 5, name: 'Cenizas', region: 'Andes nororientales y la Capital' },
];

// ---------------------------------------------------------------------------
// NIVELES — uno por departamento (orden de campaña)
// e: [facción, cantidad, tipos]   e2: segunda facción enemiga (se pelean entre sí)
// mods de opción: aliado | menos | municion | botiquin | alerta | granadas
// ---------------------------------------------------------------------------
const A = 'Comandante Araña', M = 'Marcos', N = 'Narrador', D = 'Dra. Inés', R = 'Capitana Restrepo',
  P = 'Don Aurelio', T = 'Taita Uriel', Y = 'Profe Yolanda', V = 'Coronel Vargas', B = 'Buitre Salcedo',
  S = 'Senador Vélez', L = 'Lucía', C = 'Ceniza';

export const LEVELS = [
  // ============================ CAPÍTULO 1 ==================================
  { id: 'PUT', dept: 'Putumayo', capital: 'Mocoa', chapter: 1, biome: 'selva', time: 'amanecer', weather: 'lluvia', landmark: 'campamento', skull: 1,
    title: 'Despertar en la Selva', obj: { type: 'eliminar' }, e: ['Halcones', 5, ['fusilero', 'fusilero', 'escopetero']], civ: 0, allies: 1, tutorial: true,
    brief: [[A, 'Al fin despertaste, hermano. Tres días con fiebre... pensamos que la selva te iba a tragar.'], [A, 'Aquí no hay hospital ni mamá que te cuide. Aquí sobrevives o te pudres. Así de simple.'], [M, '¡Comandante! ¡Paracos en la orilla! ¡Vienen hacia el campamento!']],
    choice: { who: A, text: 'Te necesito operativo. ¿Estás listo?', opts: [
      { t: 'Estoy listo, Comandante. Cuente conmigo.', honor: 5, fac: { FrenteAmazonico: 5 }, mod: 'municion', note: 'Mostré lealtad al Comandante Araña.' },
      { t: '¿Qué pasó mientras estuve inconsciente?', note: 'Pedí información antes de comprometerme.', mod: 'botiquin' },
      { t: 'No sé si esto es lo que quiero...', honor: -5, hum: 5, fac: { FrenteAmazonico: -3 }, note: 'Expresé dudas sobre mi lugar en la guerrilla.' }] },
    outro: [[M, '¡Eso, Ceniza! Pensé que te habías olvidado de disparar.'], [A, 'No está mal para un muerto. Mañana salimos río abajo, hacia el Caquetá. Dicen que allá alguien pregunta por ti.']] },

  { id: 'CAQ', dept: 'Caquetá', capital: 'Florencia', chapter: 1, biome: 'selva', time: 'atardecer', weather: 'claro', landmark: 'finca_quemada', skull: 1,
    title: 'Las Cenizas de Casa', obj: { type: 'recuperar', n: 3 }, e: ['Halcones', 8, ['fusilero', 'fusilero', 'escopetero']], civ: 2, allies: 1, unlock: 'remington870',
    brief: [[N, 'La finca de tu familia. O lo que queda de ella. Las vigas negras todavía huelen a humo.'], [C, '(interno) Aquí jugaba con Lucía... aquí nos escondíamos de los aguaceros.'], [M, 'Hay Halcones vigilando las ruinas. ¿Por qué cuidarían una casa quemada?']],
    choice: { who: M, text: 'Un campesino dice que vio todo esa noche. Está muerto del miedo.', opts: [
      { t: 'Háblale con calma. Nadie le va a hacer daño.', hum: 6, fac: { Civiles: 6 }, mod: 'menos', note: 'Protegí al testigo. Me contó por dónde patrullan.' },
      { t: 'Que hable ya o que se atenga.', honor: 2, hum: -6, fac: { Civiles: -6 }, mod: 'municion', note: 'Amenacé a un campesino asustado.' }] },
    outro: [[N, 'Entre los papeles quemados aparece una foto: Lucía, viva, subida a un camión de Los Halcones. Al reverso, una firma: “B. Salcedo”.'], [C, 'Está viva. Lucía está viva.']] },

  { id: 'GUV', dept: 'Guaviare', capital: 'San José del Guaviare', chapter: 1, biome: 'selva', time: 'dia', weather: 'niebla', landmark: 'trocha', skull: 2,
    title: 'Emboscada en la Trocha', obj: { type: 'eliminar' }, e: ['FuerzaNacional', 9, ['fusilero', 'fusilero', 'ametrallador']], civ: 0, allies: 2,
    brief: [[A, 'Un convoy de la Fuerza Nacional sube por la trocha. Traen pertrechos y un oficial de inteligencia.'], [A, 'Los emboscamos en la curva del caño. Nadie dispara antes de mi orden.'], [M, 'Hermano... yo nunca he disparado contra soldados. ¿Tú sí?']],
    choice: { who: A, text: 'Cuando caigan, ¿qué hacemos con los heridos?', opts: [
      { t: 'Los heridos se respetan. Se les deja agua y se les deja ir.', hum: 8, honor: 3, fac: { FuerzaNacional: 6, FrenteAmazonico: -4 }, note: 'Pedí respetar a los soldados heridos.' },
      { t: 'Usted da las órdenes, Comandante.', honor: 4, fac: { FrenteAmazonico: 5 }, mod: 'aliado', note: 'Obedecí sin cuestionar.' },
      { t: 'Ni uno debe quedar para contarlo.', hum: -10, fac: { FrenteAmazonico: 6, FuerzaNacional: -12 }, mod: 'granadas', note: 'Pedí no dejar testigos.' }] },
    outro: [[N, 'Entre los documentos del convoy hay una lista: nombres de campesinos señalados como “colaboradores”. La firma un tal Coronel Vargas.'], [A, 'Vargas... ese perro sigue vivo. Guarda esa lista, Ceniza.']] },

  { id: 'AMA', dept: 'Amazonas', capital: 'Leticia', chapter: 1, biome: 'selva', time: 'dia', weather: 'lluvia', landmark: 'rio_amazonas', skull: 2,
    title: 'El Río de los Tres Países', obj: { type: 'rescatar', n: 3 }, e: ['CartelDelNorte', 9, ['fusilero', 'sicario', 'escopetero']], civ: 2, allies: 0,
    brief: [[T, 'Los del Norte se llevaron a tres de nuestros jóvenes para cargar su mercancía por el río.'], [T, 'La selva no tiene bando, muchacho. Pero tú sí. Escoge bien.'], [C, 'Los traeré de vuelta, Taita.']],
    choice: { who: T, text: 'Te ofrezco medicina de la selva para el camino. ¿La aceptas?', opts: [
      { t: 'La acepto con respeto, Taita.', hum: 4, fac: { Civiles: 6 }, mod: 'botiquin', note: 'Acepté la medicina del Taita Uriel.' },
      { t: 'No necesito rezos, necesito balas.', honor: 2, fac: { Civiles: -4 }, mod: 'municion', note: 'Rechacé la ayuda del Taita.' }] },
    outro: [[T, 'Los muchachos están en casa. La selva te lo va a recordar.'], [T, 'Uno de ellos vio a una muchacha de Caquetá en una lancha gris. Iba hacia el norte... hacia el Vaupés.']] },

  { id: 'VAU', dept: 'Vaupés', capital: 'Mitú', chapter: 1, biome: 'selva', time: 'atardecer', weather: 'niebla', landmark: 'aldea', skull: 2,
    title: 'La Aldea Silenciosa', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 10, ['fusilero', 'fusilero', 'escopetero', 'francotirador']], civ: 3, allies: 1,
    brief: [[N, 'La aldea no ha respondido por radio en tres días. Ni un perro ladra.'], [N, 'Un anciano sale de entre las malocas con las manos arriba: “¡No dispare! Somos gente de paz.”'], [N, '“Vinieron los hombres de gris. Se llevaron a los jóvenes. Dijeron que volverían a quemar todo si hablábamos con la guerrilla.”']],
    choice: { who: N, text: 'El anciano tiembla. Sabe dónde están los Halcones.', opts: [
      { t: 'No le vamos a hacer daño, abuelo. Ayúdenos a ayudarlos.', hum: 8, fac: { Civiles: 8 }, mod: 'menos', note: 'Calmé al anciano. Me mostró la ruta sin vigilancia.' },
      { t: 'Necesito saber dónde están. Ahora.', hum: -2, mod: 'alerta', note: 'Presioné al anciano. Los Halcones oyeron el escándalo.' },
      { t: '¿Y cómo sé que ustedes no son informantes?', hum: -8, honor: 2, fac: { Civiles: -10 }, note: 'Traté a la aldea como enemiga.' }] },
    outro: [[N, 'Los rehenes vuelven a sus malocas. Uno de los Halcones capturados habla antes de huir:'], [N, '“La muchacha de Caquetá... Salcedo la mandó al Guainía, a las dragas de oro. Allá trabajan para El Patrón.”']] },

  { id: 'GUA', dept: 'Guainía', capital: 'Inírida', chapter: 1, biome: 'selva', time: 'noche', weather: 'claro', landmark: 'cerros_mavecure', skull: 2,
    title: 'Los Cerros de Mavecure', obj: { type: 'sabotaje', n: 3 }, e: ['CartelDelNorte', 11, ['fusilero', 'sicario', 'ametrallador']], civ: 0, allies: 1,
    brief: [[A, 'Las dragas de oro del Cartel envenenan el río con mercurio. Quiero esas tres máquinas hundidas.'], [M, 'Dicen que esos cerros tienen espíritus. Yo no les tengo miedo... casi.'], [A, 'Pon las cargas y sal de ahí. Sin heroísmos.']],
    choice: { who: M, text: 'Hay mineros obligados a trabajar en las dragas. ¿Los sacamos primero?', opts: [
      { t: 'Primero la gente. Después las máquinas.', hum: 8, honor: 2, fac: { Civiles: 6, CartelDelNorte: -6 }, mod: 'alerta', note: 'Saqué a los mineros antes de sabotear.' },
      { t: 'No hay tiempo. Que corran cuando suene.', hum: -4, honor: 3, mod: 'menos', note: 'Prioricé la misión sobre los mineros.' }] },
    outro: [[N, 'Las dragas arden bajo los cerros. En la cabina de una aparece un registro: “Carga especial — Lucía R. — trasladada a Nariño”.'], [A, 'Se acabó la selva para ti, Ceniza. Te vas al sur, con la ONG. Y no me preguntes por qué.']] },

  // ============================ CAPÍTULO 2 ==================================
  { id: 'NAR', dept: 'Nariño', capital: 'Pasto', chapter: 2, biome: 'andes', time: 'dia', weather: 'niebla', landmark: 'volcan', skull: 2,
    title: 'La Frontera del Volcán', obj: { type: 'extraccion' }, e: ['CartelDelNorte', 10, ['fusilero', 'sicario', 'francotirador']], e2: ['Halcones', 5, ['fusilero']], civ: 2, allies: 0,
    brief: [[D, 'Soy Inés Caicedo, médica. Araña dice que eres de fiar. Yo no estoy tan segura.'], [D, 'El Cartel y Los Halcones se pelean esta frontera. Mi brigada quedó atrapada al otro lado del volcán.'], [D, 'Llega a la camioneta de la ONG. Si los dos bandos se matan entre ellos, mejor para nosotros.']],
    choice: { who: D, text: '¿Por qué un guerrillero ayuda a una ONG?', opts: [
      { t: 'Porque busco a mi hermana. Y porque usted cura a todos.', hum: 6, fac: { Civiles: 8 }, mod: 'botiquin', note: 'Le conté a Inés la verdad sobre Lucía.' },
      { t: 'Porque me lo ordenaron.', honor: 4, fac: { FrenteAmazonico: 3 }, mod: 'municion', note: 'Fui frío con la Dra. Inés.' }] },
    outro: [[D, 'Llegamos. Gracias... Ceniza. Vi un nombre en los registros de mis pacientes: Lucía Ríos. Pasó por mi clínica en Popayán hace un mes.']] },

  { id: 'CAU', dept: 'Cauca', capital: 'Popayán', chapter: 2, biome: 'andes', time: 'atardecer', weather: 'claro', landmark: 'ciudad_blanca', skull: 3,
    title: 'La Ciudad Blanca', obj: { type: 'defender', t: 120 }, e: ['Halcones', 14, ['fusilero', 'escopetero', 'ametrallador']], civ: 3, allies: 2, unlock: 'galil',
    brief: [[D, 'Los Halcones vienen por la clínica. Saben que guardamos las historias clínicas de las víctimas.'], [D, 'Ahí están las pruebas de lo que hicieron. Si las queman, nadie nos creerá nunca.'], [N, 'A lo lejos, camionetas grises suben por la calle empedrada.']],
    choice: { who: D, text: 'Mis enfermeros quieren ayudar a pelear. ¿Les das armas?', opts: [
      { t: 'Sí. Que defiendan lo suyo.', honor: 3, hum: -2, mod: 'aliado', note: 'Armé a los enfermeros de la clínica.' },
      { t: 'No. Ustedes curan, nosotros peleamos.', hum: 6, fac: { Civiles: 6 }, mod: 'botiquin', note: 'Protegí a los enfermeros de la pelea.' }] },
    outro: [[D, 'Las historias siguen a salvo. Y encontré la de Lucía: la trataron por una herida leve y la llevaron a Cali. Un tal Don Aurelio pagó la cuenta.'], [C, 'El Patrón. ¿Qué quiere El Patrón con mi hermana?']] },

  { id: 'VAC', dept: 'Valle del Cauca', capital: 'Cali', chapter: 2, biome: 'ciudad', time: 'noche', weather: 'claro', landmark: 'bodegas', skull: 3,
    title: 'Salsa y Plomo', obj: { type: 'recuperar', n: 3 }, e: ['CartelDelNorte', 13, ['sicario', 'sicario', 'fusilero', 'escopetero']], civ: 4, allies: 0, unlock: 'mini_uzi',
    brief: [[N, 'Cali de noche: salsa en cada esquina y bodegas del Cartel junto al río.'], [D, 'Los contadores de El Patrón guardan memorias USB en tres bodegas. Ahí está el rastro del dinero.'], [D, 'Hay rumba cerca. Cuidado con los civiles.']],
    choice: { who: N, text: 'Un sicario joven te reconoce y baja el arma: “Yo no quiero morir por esto, parce.”', opts: [
      { t: 'Vete. Y no vuelvas a esta vida.', hum: 8, fac: { CartelDelNorte: -2 }, mod: 'menos', note: 'Dejé ir a un sicario arrepentido.' },
      { t: 'Dime dónde están las USB y vivirás.', honor: 3, mod: 'municion', note: 'Usé a un sicario como informante.' },
      { t: 'Trabajas para El Patrón. Eso basta.', hum: -10, fac: { CartelDelNorte: -6 }, note: 'Ejecuté a un sicario que se rendía.' }] },
    outro: [[N, 'Las memorias muestran transferencias entre El Patrón, Los Halcones y una cuenta en Bogotá: “E. Vélez”.'], [D, 'Vélez... el senador que da discursos de paz en la televisión. Dios mío.']] },

  { id: 'CHO', dept: 'Chocó', capital: 'Quibdó', chapter: 2, biome: 'pacifico', time: 'dia', weather: 'tormenta', landmark: 'escuela_palafito', skull: 3,
    title: 'La Escuela sobre el Río', obj: { type: 'defender', t: 150 }, e: ['CartelDelNorte', 15, ['fusilero', 'sicario', 'escopetero']], civ: 4, allies: 1,
    brief: [[Y, 'Soy la profe Yolanda. Ayer vinieron en lancha a llevarse a mis muchachos para “trabajar”.'], [Y, 'Hoy vuelven. Y mis muchachos no se van. Primero me llevan a mí.'], [C, 'Nadie se lleva a sus estudiantes, profe.']],
    choice: { who: Y, text: '¿Me ayuda a esconder a los niños en la iglesia o se quedan en el salón?', opts: [
      { t: 'A la iglesia. Que no vean nada de esto.', hum: 8, fac: { Civiles: 8 }, note: 'Escondí a los niños lejos del combate.' },
      { t: 'Que se queden. Así sé dónde están.', honor: 2, hum: -3, mod: 'aliado', note: 'Mantuve a los niños cerca del combate.' }] },
    outro: [[Y, 'Ninguno se fue. Ninguno. Que Dios se lo pague, mijo.'], [Y, 'Los lancheros hablaban de un francotirador de Los Halcones en la Tatacoa, “El Búho”. Dicen que él custodió a una muchacha de Caquetá.']] },

  { id: 'HUI', dept: 'Huila', capital: 'Neiva', chapter: 2, biome: 'desierto', time: 'atardecer', weather: 'claro', landmark: 'tatacoa', skull: 3,
    title: 'El Desierto de la Tatacoa', obj: { type: 'jefe', boss: '“El Búho”' }, e: ['Halcones', 10, ['francotirador', 'fusilero', 'fusilero']], civ: 0, allies: 0, unlock: 'dragunov', boss: { name: 'El Búho', type: 'francotirador', hp: 450 },
    brief: [[N, 'Laberintos de arcilla roja y gris. En algún lugar, una mira te observa.'], [M, '(radio) Ceniza, me mandaron a cubrirte. Si ves un destello en las rocas... agáchate.'], [N, 'Toma el rifle de un francotirador caído. Vas a necesitarlo.']],
    choice: { who: M, text: '¿Lo quieres vivo o muerto?', opts: [
      { t: 'Vivo. Sabe dónde está Lucía.', hum: 4, honor: 4, note: 'Quise capturar al Búho con vida.' },
      { t: 'Muerto. Que pague.', hum: -6, honor: 2, mod: 'municion', note: 'Fui a matar al Búho.' }] },
    outro: [[N, 'El Búho, herido, escupe arena: “La muchacha está en el Tolima... con la gente de Salcedo. Pero ya no importa: el Senador va a firmar la paz encima de sus tumbas.”']] },

  // ============================ CAPÍTULO 3 ==================================
  { id: 'TOL', dept: 'Tolima', capital: 'Ibagué', chapter: 3, biome: 'cafetero', time: 'dia', weather: 'claro', landmark: 'antenas', skull: 3,
    title: 'La Capital Musical', obj: { type: 'sabotaje', n: 3 }, e: ['Halcones', 13, ['fusilero', 'ametrallador', 'francotirador']], civ: 2, allies: 1,
    brief: [[M, '¡Ceniza! Araña me mandó contigo. Dice que no confía en que vuelvas solo.'], [M, 'Los Halcones tienen tres antenas en esas montañas. Así coordinan sus patrullas.'], [M, 'Sin antenas, quedan sordos. Y los sordos se pierden.']],
    choice: { who: M, text: 'Araña dice que estás cambiando, que la doctora te ablandó. ¿Es cierto?', opts: [
      { t: 'Estoy abriendo los ojos, Flaco. Esta guerra se come a los pobres.', hum: 6, fac: { FrenteAmazonico: -4, Civiles: 4 }, note: 'Le confesé mis dudas a Marcos.' },
      { t: 'Sigo siendo del Frente. Hasta el final.', honor: 5, fac: { FrenteAmazonico: 6 }, mod: 'aliado', note: 'Reafirmé mi lealtad al Frente.' }] },
    outro: [[N, 'Las antenas caen. En la radio muerta queda una última transmisión: “Paquete Ríos trasladado a Medellín. Lo recibe El Patrón.”']] },

  { id: 'QUI', dept: 'Quindío', capital: 'Armenia', chapter: 3, biome: 'cafetero', time: 'amanecer', weather: 'niebla', landmark: 'cocora', skull: 3,
    title: 'Las Palmas de Cocora', obj: { type: 'extraccion' }, e: ['FuerzaNacional', 12, ['fusilero', 'fusilero', 'francotirador']], civ: 0, allies: 0,
    brief: [[N, 'Palmas de cera más altas que edificios entre la niebla. Hermoso... y lleno de soldados.'], [V, '(radio interceptada) Todas las unidades: el guerrillero “Ceniza” cruza el valle. Lo quiero en una bolsa.'], [C, 'Vargas me está cazando. Tengo que cruzar el valle hasta el puente.']],
    choice: { who: N, text: 'Un soldado joven se separó de su patrulla y está perdido en la niebla.', opts: [
      { t: 'Esquivarlo. Él no es el enemigo.', hum: 6, fac: { FuerzaNacional: 6 }, mod: 'menos', note: 'Evité a un soldado perdido.' },
      { t: 'Quitarle el radio para escuchar a Vargas.', honor: 3, fac: { FuerzaNacional: -3 }, mod: 'alerta', note: 'Robé el radio de un soldado.' }] },
    outro: [[R, '(por el radio robado) Aquí Capitana Restrepo. Sé quién eres. Y sé que Vargas trabaja para alguien. Cuando quieras hablar, búscame en el Meta.']] },

  { id: 'RIS', dept: 'Risaralda', capital: 'Pereira', chapter: 3, biome: 'ciudad', time: 'noche', weather: 'lluvia', landmark: 'viaducto', skull: 3,
    title: 'El Viaducto', obj: { type: 'eliminar' }, e: ['CartelDelNorte', 14, ['sicario', 'fusilero', 'escopetero', 'ametrallador']], civ: 3, allies: 1,
    brief: [[M, 'Una célula del Cartel cobra “vacunas” a todo el barrio bajo el viaducto.'], [M, 'Si los sacamos, El Patrón va a saber que vamos por él. Y nos va a llamar.'], [C, 'Que llame.']],
    choice: { who: M, text: 'Los comerciantes ofrecen pagarte por limpiar el barrio.', opts: [
      { t: 'No cobramos por proteger a la gente.', hum: 5, honor: 4, fac: { Civiles: 8 }, note: 'Rechacé el pago de los comerciantes.' },
      { t: 'Acepto. La guerra no se paga sola.', honor: -6, fac: { Civiles: -4, CartelDelNorte: 2 }, mod: 'municion', note: 'Cobré a los comerciantes.' }] },
    outro: [[N, 'Suena un celular en el bolsillo de un sicario caído. Una voz tranquila: “Muchacho, soy Aurelio. Ven a Medellín. Tu hermana te manda saludos.”']] },

  { id: 'CAL', dept: 'Caldas', capital: 'Manizales', chapter: 3, biome: 'paramo', time: 'dia', weather: 'niebla', landmark: 'nevado', skull: 3,
    title: 'Entre Nevados', obj: { type: 'recuperar', n: 4 }, e: ['FuerzaNacional', 12, ['fusilero', 'ametrallador', 'francotirador']], civ: 0, allies: 1,
    brief: [[A, '(radio) Un avión nuestro cayó en el páramo del nevado. Lleva cuatro cajas: munición y medicinas.'], [A, 'Recupéralas antes que el ejército. Y Ceniza... no vayas a Medellín. Es una trampa.'], [C, '(interno) Si es una trampa, ella está ahí.']],
    choice: { who: A, text: '¿Me vas a obedecer?', opts: [
      { t: 'Iré a Medellín, Comandante. Es mi hermana.', hum: 4, fac: { FrenteAmazonico: -6 }, note: 'Desobedecí a Araña por Lucía.' },
      { t: 'Haré lo que el Frente necesite.', honor: 6, fac: { FrenteAmazonico: 6 }, mod: 'municion', note: 'Prometí obediencia a Araña.' }] },
    outro: [[N, 'El frío cala hasta los huesos. Entre las medicinas del avión hay vacunas con el sello de la ONG de la Dra. Inés. Robadas.']] },

  { id: 'ANT', dept: 'Antioquia', capital: 'Medellín', chapter: 3, biome: 'ciudad', time: 'noche', weather: 'claro', landmark: 'metrocable', skull: 4,
    title: 'Luces y Sombras', obj: { type: 'jefe', boss: 'los escoltas de El Patrón' }, e: ['CartelDelNorte', 16, ['sicario', 'sicario', 'fusilero', 'escopetero', 'ametrallador']], civ: 4, allies: 0, boss: { name: 'Jefe de escoltas “Tornillo”', type: 'escopetero', hp: 520 },
    brief: [[P, 'Bienvenido a Medellín, muchacho. Siéntate. ¿Aguardientico?'], [P, 'Tu hermana está bien. Yo la saqué de las manos de Salcedo. Ese hombre es un animal.'], [P, 'Te la devuelvo. Solo te pido una cosa: trabaja para mí. Con tu cabeza y mi plata, este país es nuestro.']],
    choice: { who: P, text: '¿Qué me dices, muchacho?', opts: [
      { t: 'Acepto, Don Aurelio. Por ahora.', honor: -8, fac: { CartelDelNorte: 20, FrenteAmazonico: -8 }, mod: 'menos', note: 'Acepté trabajar para El Patrón.' },
      { t: 'Mi hermana no es mercancía. No hay trato.', honor: 6, hum: 4, fac: { CartelDelNorte: -15 }, note: 'Rechacé a El Patrón en su propia casa.' },
      { t: 'Déjeme pensarlo... (buscar una salida)', honor: -2, mod: 'alerta', note: 'Intenté engañar a El Patrón.' }] },
    outro: [[P, 'Eres terco como tu papá. Tu hermana ya no está aquí: Salcedo la recuperó anoche. Se la llevó a Córdoba.'], [P, 'Si cambias de idea, ya sabes dónde encontrarme.']] },

  { id: 'COR', dept: 'Córdoba', capital: 'Montería', chapter: 3, biome: 'llanos', time: 'atardecer', weather: 'claro', landmark: 'hacienda', skull: 4,
    title: 'El Río Sinú', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 15, ['fusilero', 'escopetero', 'ametrallador', 'francotirador']], civ: 2, allies: 1,
    brief: [[N, 'La hacienda de Salcedo a orillas del Sinú. Ganado, palmas... y una casa donde encierran campesinos.'], [M, 'No veo a Lucía, hermano. Pero hay cuatro personas amarradas en el corral.'], [C, 'Las sacamos a todas.']],
    choice: { who: M, text: 'Podríamos quemar la hacienda para distraerlos.', opts: [
      { t: 'No. Hay animales y peones que no tienen la culpa.', hum: 6, fac: { Civiles: 4 }, note: 'Me negué a quemar la hacienda.' },
      { t: 'Que arda. Es de Salcedo.', hum: -6, honor: 2, fac: { Halcones: -6 }, mod: 'menos', note: 'Quemé la hacienda de Salcedo.' }] },
    outro: [[N, 'Uno de los rescatados era capataz de Salcedo: “La muchacha se la llevaron a los Llanos. Al Meta. Allá Salcedo se reúne con un coronel del ejército.”']] },

  // ============================ CAPÍTULO 4 ==================================
  { id: 'MET', dept: 'Meta', capital: 'Villavicencio', chapter: 4, biome: 'llanos', time: 'dia', weather: 'claro', landmark: 'cano_cristales', skull: 4,
    title: 'Caño Cristales', obj: { type: 'eliminar' }, e: ['Halcones', 15, ['fusilero', 'fusilero', 'ametrallador', 'francotirador']], civ: 0, allies: 2, unlock: 'm4a1',
    brief: [[R, 'Así que tú eres Ceniza. Más flaco de lo que pensaba.'], [R, 'Vargas y Salcedo se reúnen junto al Caño Cristales. Si los atrapamos juntos, tengo cómo probar la corrupción.'], [R, 'No me caes bien. Pero hoy peleamos del mismo lado.']],
    choice: { who: R, text: 'Mis superiores dicen que te arreste después. ¿Confías en mí?', opts: [
      { t: 'Confío en usted, Capitana. Hagámoslo bien.', honor: 4, fac: { FuerzaNacional: 12 }, mod: 'aliado', note: 'Me alié con la Capitana Restrepo.' },
      { t: 'Confío en mi fusil. Usted cubra el flanco.', fac: { FuerzaNacional: 3 }, mod: 'municion', note: 'Cooperé con Restrepo, con distancia.' }] },
    outro: [[R, 'Vargas escapó. Pero encontramos esto: un contrato. Tierras de desplazados en Casanare y Arauca, a nombre de una empresa del Senador Vélez.'], [R, 'Esto es más grande de lo que pensaba.']] },

  { id: 'CAS', dept: 'Casanare', capital: 'Yopal', chapter: 4, biome: 'llanos', time: 'atardecer', weather: 'claro', landmark: 'pozos', skull: 4,
    title: 'Oro Negro', obj: { type: 'sabotaje', n: 3 }, e: ['CartelDelNorte', 15, ['fusilero', 'sicario', 'ametrallador']], civ: 2, allies: 1,
    brief: [[R, 'El Cartel roba combustible de los oleoductos para procesar droga. Tres válvulas ilegales.'], [R, 'Ciérralas sin hacer volar todo el Llano, por favor.'], [M, 'Uy, qué olor a gasolina... nadie prenda un cigarrillo.']],
    choice: { who: R, text: 'Los trabajadores de las válvulas son campesinos endeudados con el Cartel.', opts: [
      { t: 'Avisémosles para que se vayan antes.', hum: 6, fac: { Civiles: 6 }, mod: 'alerta', note: 'Avisé a los trabajadores endeudados.' },
      { t: 'Si están ahí, es su problema.', hum: -5, mod: 'menos', note: 'Ignoré a los trabajadores.' }] },
    outro: [[N, 'Las válvulas cerradas. En la oficina del Cartel, un mapa marca un punto en Arauca, en la frontera: “Entrega Ríos”.']] },

  { id: 'ARA', dept: 'Arauca', capital: 'Arauca', chapter: 4, biome: 'llanos', time: 'dia', weather: 'claro', landmark: 'rio_frontera', skull: 4,
    title: 'La Frontera Caliente', obj: { type: 'eliminar' }, e: ['CartelDelNorte', 10, ['sicario', 'fusilero', 'ametrallador']], e2: ['Halcones', 10, ['fusilero', 'escopetero', 'ametrallador']], civ: 2, allies: 1, unlock: 'm60',
    brief: [[N, 'En la frontera, el Cartel y Los Halcones se disputan un cargamento. Y a una prisionera.'], [M, 'Se están matando entre ellos, hermano. Dejemos que se cansen.'], [C, 'Y cuando se cansen, entramos.']],
    choice: { who: M, text: '¿Apoyamos a un bando para inclinar la pelea?', opts: [
      { t: 'Que se destruyan solos.', honor: 3, note: 'Dejé que Cartel y Halcones se desangraran.' },
      { t: 'Ayudemos al Cartel. El Patrón me debe una.', honor: -4, fac: { CartelDelNorte: 10, Halcones: -10 }, mod: 'menos', note: 'Ayudé al Cartel en la frontera.' }] },
    outro: [[N, 'Entre los cajones hay una ametralladora M60. Y una celda vacía con unas iniciales rayadas en la pared: “L.R. — mar”.'], [C, 'El mar... se la llevan a la costa.']] },

  { id: 'VID', dept: 'Vichada', capital: 'Puerto Carreño', chapter: 4, biome: 'llanos', time: 'dia', weather: 'claro', landmark: 'tuparro', skull: 4,
    title: 'El Tuparro', obj: { type: 'recuperar', n: 4 }, e: ['Halcones', 14, ['fusilero', 'francotirador', 'ametrallador']], civ: 0, allies: 1,
    brief: [[R, 'Una avioneta de Vélez se estrelló en el Tuparro. Lleva documentos que lo hunden.'], [R, 'Los Halcones ya están allá. Recupera las cuatro cajas.'], [T, '(por radio, desde lejos) Cuida las rocas sagradas, muchacho.']],
    choice: { who: R, text: 'Si los documentos son reales, ¿a quién se los damos?', opts: [
      { t: 'A la Dra. Inés. Que lleguen a la mesa de paz.', hum: 6, fac: { Civiles: 8 }, note: 'Decidí que las pruebas irían a la mesa de paz.' },
      { t: 'A usted, Capitana. Que el Estado limpie su casa.', honor: 4, fac: { FuerzaNacional: 10 }, note: 'Confié las pruebas al Estado.' },
      { t: 'Me las quedo. Valen mucho.', honor: -6, fac: { CartelDelNorte: 6 }, mod: 'municion', note: 'Me quedé con las pruebas para negociar.' }] },
    outro: [[N, 'Los papeles son claros: Vélez financia a Los Halcones para sabotear la paz y quedarse con millones de hectáreas.']] },

  { id: 'SUC', dept: 'Sucre', capital: 'Sincelejo', chapter: 4, biome: 'caribe', time: 'dia', weather: 'claro', landmark: 'sabana', skull: 4,
    title: 'Sabanas de Sucre', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 15, ['fusilero', 'escopetero', 'ametrallador']], civ: 3, allies: 1,
    brief: [[N, 'Sabanas calientes, sombreros vueltiaos y el olor del mar cerca.'], [D, 'Los Halcones tienen a cuatro líderes sociales encerrados en una finca. Los van a “desaparecer” esta noche.'], [C, 'No esta noche.']],
    choice: { who: D, text: 'Uno de los líderes es el que denunció a tu Frente por reclutamiento.', opts: [
      { t: 'No importa. Lo saco igual.', hum: 8, honor: 4, fac: { Civiles: 8, FrenteAmazonico: -4 }, note: 'Rescaté también al líder que denunció al Frente.' },
      { t: 'Que lo saque otro.', hum: -8, fac: { FrenteAmazonico: 4, Civiles: -8 }, mod: 'menos', note: 'Me negué a rescatar al denunciante.' }] },
    outro: [[N, 'Los líderes llegan a salvo. Uno de ellos te da la mano: “Su hermana pasó por aquí. La embarcaron en Cartagena.”']] },

  { id: 'BOL', dept: 'Bolívar', capital: 'Cartagena', chapter: 4, biome: 'caribe', time: 'atardecer', weather: 'claro', landmark: 'murallas', skull: 4,
    title: 'La Ciudad Amurallada', obj: { type: 'recuperar', n: 3 }, e: ['CartelDelNorte', 16, ['sicario', 'fusilero', 'escopetero', 'ametrallador']], civ: 4, allies: 0, unlock: 'rpg7',
    brief: [[N, 'Murallas de piedra, balcones de colores y un puerto lleno de contenedores del Cartel.'], [D, 'Los manifiestos de carga prueban el lavado de dinero. Están en tres oficinas del puerto.'], [P, '(llamada) Muchacho... en Cartagena no te puedo proteger. Aquí mandan los de Vélez.']],
    choice: { who: P, text: 'Te ofrezco un lanzacohetes a cambio de que no toques mi contenedor.', opts: [
      { t: 'Trato hecho, Don Aurelio.', honor: -5, fac: { CartelDelNorte: 10 }, mod: 'municion', note: 'Hice un trato con El Patrón en Cartagena.' },
      { t: 'Sus contenedores se hunden con todo lo demás.', honor: 4, fac: { CartelDelNorte: -10, Civiles: 4 }, note: 'Rechacé el trato de El Patrón.' }] },
    outro: [[N, 'Los manifiestos muestran un yate: “Esperanza”, rumbo a San Andrés. Pasajera: Lucía Ríos.']] },

  { id: 'ATL', dept: 'Atlántico', capital: 'Barranquilla', chapter: 4, biome: 'ciudad', time: 'dia', weather: 'claro', landmark: 'carnaval', skull: 4,
    title: 'Carnaval de Pólvora', obj: { type: 'eliminar' }, e: ['Halcones', 14, ['sicario', 'fusilero', 'escopetero']], civ: 8, allies: 1,
    brief: [[N, 'Barranquilla en Carnaval: marimondas, cumbia y miles de personas en la calle.'], [R, 'Hay un comando de Halcones disfrazado entre la gente. Quieren matar a un fiscal que investiga a Vélez.'], [R, 'Mucho cuidado: hay civiles por todas partes. Cada bala cuenta.']],
    choice: { who: R, text: '¿Evacuamos la calle o seguimos ocultos?', opts: [
      { t: 'Evacuar. Las vidas primero.', hum: 8, fac: { Civiles: 6 }, mod: 'alerta', note: 'Ordené evacuar el Carnaval.' },
      { t: 'Ocultos. Si nos ven, el fiscal muere.', honor: 3, mod: 'menos', note: 'Peleé oculto entre la multitud.' }] },
    outro: [[R, 'El fiscal está vivo. Y nos dio una pista: Vélez tiene una “casa de descanso” en la Sierra Nevada, donde guarda a los testigos.']] },

  { id: 'MAG', dept: 'Magdalena', capital: 'Santa Marta', chapter: 4, biome: 'selva', time: 'amanecer', weather: 'niebla', landmark: 'sierra_nevada', skull: 4,
    title: 'La Sierra Nevada', obj: { type: 'rescatar', n: 3 }, e: ['Halcones', 15, ['fusilero', 'francotirador', 'ametrallador', 'escopetero']], civ: 2, allies: 0,
    brief: [[N, 'Terrazas de piedra antiguas, ríos fríos y bosque de niebla. La Sierra es el corazón del mundo, dicen sus pueblos.'], [N, 'Un mamo te detiene en el camino: “Aquí no se derrama sangre sin pagar el precio.”'], [C, 'Vengo por tres testigos, abuelo. Solo eso.']],
    choice: { who: N, text: 'El mamo te pide dejar las armas pesadas fuera de la tierra sagrada.', opts: [
      { t: 'Respeto su tierra. Entro solo con lo necesario.', hum: 6, fac: { Civiles: 8 }, mod: 'menos', note: 'Respeté la tierra sagrada de la Sierra.' },
      { t: 'Lo siento, abuelo. No puedo.', honor: 2, fac: { Civiles: -6 }, mod: 'municion', note: 'Entré armado a la tierra sagrada.' }] },
    outro: [[N, 'Uno de los testigos rescatados era el piloto del yate “Esperanza”: “La muchacha no fue a San Andrés. Fue un señuelo. Pero en la isla está el libro contable de Vélez.”']] },

  { id: 'CES', dept: 'Cesar', capital: 'Valledupar', chapter: 4, biome: 'caribe', time: 'atardecer', weather: 'claro', landmark: 'acordeones', skull: 4,
    title: 'Tierra de Acordeones', obj: { type: 'sabotaje', n: 3 }, e: ['Halcones', 16, ['fusilero', 'ametrallador', 'escopetero', 'francotirador']], civ: 3, allies: 1,
    brief: [[M, '¡Ceniza! Hay festival vallenato en el pueblo. Hasta la guerra se detiene por un acordeón.'], [M, 'Pero los Halcones no. Tienen tres camiones con armas para el golpe en Bogotá.'], [C, 'Entonces esos camiones no llegan a Bogotá.']],
    choice: { who: M, text: 'Hermano... cuando esto acabe, ¿me vas a ayudar a ser futbolista?', opts: [
      { t: 'Te voy a ver jugar en el Campín, Flaco. Te lo juro.', hum: 6, mod: 'aliado', note: 'Le prometí a Marcos verlo jugar.' },
      { t: 'Concéntrate. No hay “después” en la guerra.', honor: 4, mod: 'municion', note: 'Le corté el sueño a Marcos.' }] },
    outro: [[N, 'Los camiones arden. Marcos toca un acordeón abandonado, desafinado, y por un momento todos se ríen.']] },

  { id: 'LAG', dept: 'La Guajira', capital: 'Riohacha', chapter: 4, biome: 'desierto', time: 'dia', weather: 'claro', landmark: 'molinos', skull: 5,
    title: 'El Viento del Desierto', obj: { type: 'extraccion' }, e: ['CartelDelNorte', 17, ['sicario', 'fusilero', 'ametrallador', 'francotirador']], civ: 2, allies: 0,
    brief: [[N, 'Dunas, molinos de viento y el mar más azul que has visto. Tierra wayuu.'], [N, 'Los contrabandistas del Cartel controlan las trochas al Cabo de la Vela. Ahí te espera una lancha a San Andrés.'], [N, 'Una mujer wayuu teje a la sombra de una enramada: “El viento ve todo, alijuna. Cuídate de él.”']],
    choice: { who: N, text: 'La mujer ofrece guiarte por un camino escondido si compartes tu agua.', opts: [
      { t: 'Le doy mi agua. Gracias, señora.', hum: 6, fac: { Civiles: 6 }, mod: 'menos', note: 'Compartí mi agua con una tejedora wayuu.' },
      { t: 'Necesito mi agua. Iré por la trocha.', honor: 2, mod: 'municion', note: 'Seguí solo por el desierto.' }] },
    outro: [[N, 'La lancha arranca hacia el norte. Atrás, el Cabo de la Vela se tiñe de naranja.']] },

  { id: 'SAP', dept: 'San Andrés y Providencia', capital: 'San Andrés', chapter: 4, biome: 'isla', time: 'dia', weather: 'claro', landmark: 'mar_siete_colores', skull: 4,
    title: 'El Mar de Siete Colores', obj: { type: 'jefe', boss: 'el contador “Gringo” Lemaitre' }, e: ['CartelDelNorte', 14, ['sicario', 'sicario', 'fusilero', 'escopetero']], civ: 4, allies: 0, boss: { name: 'Contador “Gringo” Lemaitre', type: 'ametrallador', hp: 600 },
    brief: [[N, 'Agua de siete azules, música kriol y un yate de lujo atracado en el muelle.'], [N, 'El contador de Vélez y El Patrón guarda el libro contable en su villa. Él sabe a dónde llevaron a Lucía.'], [C, 'Después de esto, se acaba el escondite, Senador.']],
    choice: { who: N, text: 'El contador ofrece una fortuna en dólares por tu silencio.', opts: [
      { t: 'Guárdese su plata.', honor: 6, hum: 2, fac: { CartelDelNorte: -8 }, note: 'Rechacé el soborno del contador.' },
      { t: 'Acepto la plata... y el libro también.', honor: -10, fac: { CartelDelNorte: 12 }, mod: 'municion', note: 'Acepté el soborno del contador.' }] },
    outro: [[N, 'El libro tiene todo: nombres, fechas, cuentas. Y una nota: “Testigo L. Ríos — base Guatavita. Eliminar tras la firma.”'], [C, 'Guatavita... Cundinamarca. Voy por ti, Lucía.']] },

  // ============================ CAPÍTULO 5 ==================================
  { id: 'NSA', dept: 'Norte de Santander', capital: 'Cúcuta', chapter: 5, biome: 'ciudad', time: 'atardecer', weather: 'claro', landmark: 'puente_frontera', skull: 5,
    title: 'El Puente de la Frontera', obj: { type: 'eliminar' }, e: ['Halcones', 18, ['fusilero', 'escopetero', 'ametrallador', 'francotirador', 'sicario']], civ: 4, allies: 2,
    brief: [[A, 'Ceniza. Volví por ti. Los Halcones se reagrupan en Cúcuta antes de subir a Bogotá.'], [A, 'Sé que hablas con la Capitana. Sé que la doctora te cambió. No importa: hoy peleamos juntos.'], [A, 'Después de esto... tendremos que hablar.']],
    choice: { who: A, text: '¿Sigues siendo de los nuestros, Ceniza?', opts: [
      { t: 'Siempre fui del Frente, Comandante.', honor: 6, fac: { FrenteAmazonico: 10 }, mod: 'aliado', note: 'Le dije a Araña que seguía con el Frente.' },
      { t: 'Soy de mi gente, Comandante. No de un bando.', hum: 6, fac: { FrenteAmazonico: -6, Civiles: 6 }, note: 'Le dije a Araña que ya no tenía bando.' }] },
    outro: [[A, 'Peleaste bien. Mañana, Santander. El cañón es el único camino que Vargas no vigila.']] },

  { id: 'SAN', dept: 'Santander', capital: 'Bucaramanga', chapter: 5, biome: 'andes', time: 'dia', weather: 'claro', landmark: 'chicamocha', skull: 5,
    title: 'El Cañón del Chicamocha', obj: { type: 'extraccion' }, e: ['FuerzaNacional', 17, ['fusilero', 'francotirador', 'ametrallador']], e2: ['Halcones', 6, ['fusilero']], civ: 0, allies: 1,
    brief: [[N, 'El cañón: kilómetros de roca dorada cayendo hacia el río. Un error y no hay regreso.'], [V, '(radio) Ceniza... sé que tienes el libro. Entrégamelo y te dejo vivir.'], [R, '(radio) No le creas. Vargas ya no tiene nada que perder.']],
    choice: { who: V, text: '¿Qué me respondes, guerrillero?', opts: [
      { t: 'Venga a buscarlo, Coronel.', honor: 6, fac: { FuerzaNacional: -4 }, mod: 'alerta', note: 'Desafié a Vargas por radio.' },
      { t: '(silencio de radio y avanzar escondido)', honor: 1, mod: 'menos', note: 'Ignoré a Vargas y avancé en silencio.' }] },
    outro: [[R, 'Lo lograste. Vargas se replegó a Boyacá, al puente histórico. Quiere cerrarte el paso a Bogotá.']] },

  { id: 'BOY', dept: 'Boyacá', capital: 'Tunja', chapter: 5, biome: 'paramo', time: 'amanecer', weather: 'niebla', landmark: 'puente_boyaca', skull: 5,
    title: 'El Puente de Boyacá', obj: { type: 'jefe', boss: 'el Coronel Vargas' }, e: ['FuerzaNacional', 16, ['fusilero', 'ametrallador', 'francotirador', 'escopetero']], civ: 0, allies: 1, boss: { name: 'Coronel Vargas', type: 'fusilero', hp: 650, char: 'coronel_vargas' },
    brief: [[N, 'Niebla sobre el páramo y un pequeño puente de piedra donde una vez se ganó la independencia.'], [V, 'Aquí empezó este país, guerrillero. Y aquí se acaba tu historia.'], [R, 'Ceniza, mis soldados no saben que Vargas es corrupto. No los mates si puedes evitarlo.']],
    choice: { who: R, text: 'Si capturamos a Vargas vivo, puede declarar contra Vélez.', opts: [
      { t: 'Lo quiero vivo. Que hable en un juicio.', hum: 6, honor: 6, fac: { FuerzaNacional: 10 }, note: 'Decidí entregar a Vargas a la justicia.' },
      { t: 'Vargas firmó la lista de mi pueblo. Se acaba hoy.', hum: -6, fac: { FrenteAmazonico: 6, FuerzaNacional: -6 }, mod: 'municion', note: 'Fui a matar a Vargas.' }] },
    outro: [[V, '(herido) Vélez... me va a matar de todas formas... La muchacha... está en Guatavita... con Salcedo. Corran.']] },

  { id: 'CUN', dept: 'Cundinamarca', capital: 'Bogotá (sede)', chapter: 5, biome: 'paramo', time: 'noche', weather: 'lluvia', landmark: 'guatavita', skull: 5,
    title: 'La Laguna Sagrada', obj: { type: 'rescatar', n: 1 }, e: ['Halcones', 18, ['fusilero', 'escopetero', 'ametrallador', 'francotirador']], civ: 0, allies: 1, rescueLucia: true, boss: { name: 'Buitre Salcedo', type: 'escopetero', hp: 700, char: 'buitre_salcedo' },
    brief: [[N, 'La laguna de Guatavita, redonda como un espejo negro bajo la lluvia. En la orilla, una base de Los Halcones.'], [B, '(megáfono) ¡Ceniza! Tu hermana está aquí. Ven por ella... si te atreves.'], [M, 'Hermano, es una trampa. Lo sé. Pero voy contigo.']],
    choice: { who: M, text: 'Si las cosas salen mal... ¿a quién salvo primero, a Lucía o a ti?', opts: [
      { t: 'A Lucía. Siempre a Lucía.', hum: 6, honor: 4, mod: 'aliado', note: 'Le pedí a Marcos salvar primero a Lucía.' },
      { t: 'Nadie se queda atrás. Ni tú, Flaco.', honor: 6, mod: 'botiquin', note: 'Prometí que nadie se quedaba atrás.' }] },
    outro: [[L, '¿...Hermano? ¡Hermano! Sabía que vendrías. Yo los vi, esa noche. Vi al Senador en la finca, dando la orden.'], [C, 'Ya pasó, Lucía. Ya pasó. Ahora vamos a Bogotá. Todo el país lo va a saber.']] },

  { id: 'DC', dept: 'Bogotá D.C.', capital: 'Bogotá', chapter: 5, biome: 'ciudad', time: 'atardecer', weather: 'lluvia', landmark: 'monserrate', skull: 5, final: true,
    title: 'La Capital Gris', obj: { type: 'jefe', boss: 'la guardia del Senador Vélez' }, e: ['Halcones', 20, ['fusilero', 'escopetero', 'ametrallador', 'francotirador', 'sicario']], civ: 5, allies: 2, heli: true, boss: { name: 'Senador Vélez (guardia blindada)', type: 'ametrallador', hp: 900, char: 'senador_velez' },
    brief: [[N, 'Bogotá. Lluvia fría, cerros envueltos en niebla y la mesa de paz instalada en el centro.'], [D, 'Tenemos el libro, los documentos y a Lucía. Si llegamos a la mesa, Vélez cae.'], [S, '(televisión) “Colombia merece paz. Y yo, Esteban Vélez, la voy a firmar.”'], [R, 'Su guardia privada y un helicóptero de Los Halcones cubren el edificio. Es ahora o nunca.']],
    choice: { who: N, text: 'Antes de entrar, todos te miran: Araña, Inés, Restrepo, Lucía. Y tu teléfono suena: es El Patrón.', opts: [
      { t: 'Llevar las pruebas a la mesa de paz, a la vista de todo el país.', hum: 15, honor: 10, fac: { Civiles: 15 }, final: 'la_paz_imperfecta', note: 'Elegí llevar la verdad a la mesa de paz.' },
      { t: 'Entregar todo a la Capitana Restrepo y a la justicia del Estado.', honor: 12, fac: { FuerzaNacional: 25 }, final: 'el_hombre_del_estado', note: 'Elegí entregar todo al Estado.' },
      { t: 'Hacer justicia a la manera del Frente: Vélez no sale vivo.', hum: -12, fac: { FrenteAmazonico: 25 }, final: 'la_selva_lo_reclamo', note: 'Elegí la justicia del Frente.' },
      { t: 'Contestar a El Patrón: con el libro, el país es nuestro.', honor: -15, fac: { CartelDelNorte: 30 }, final: 'el_senor_del_norte', note: 'Elegí el poder de El Patrón.' }] },
    outro: [[N, 'El helicóptero cae envuelto en humo sobre los cerros. Vélez, rodeado, ya no tiene a dónde huir.']] },
];

// ---------------------------------------------------------------------------
// FINALES (de game_config.json) — condición evaluada al terminar Bogotá
// ---------------------------------------------------------------------------
export const ENDINGS = {
  la_paz_imperfecta: { name: 'La Paz Imperfecta', tone: 'Esperanzador pero agridulce', color: '#e0b52c',
    test: (s) => s.hum >= 60 && s.honor >= 50,
    text: ['Las pruebas se leen en voz alta frente a las cámaras. El Senador Vélez sale esposado del recinto mientras la lluvia lava las escalinatas.',
      'El acuerdo se firma meses después. No es perfecto: hay quienes no lo cumplen y la tierra tarda en volver a sus dueños. Pero hay pueblos donde por primera vez en décadas los niños duermen sin oír disparos.',
      'Lucía declara ante la Comisión de la Verdad. La Dra. Inés abre una clínica en el Caquetá. La profe Yolanda te manda una foto: todos sus muchachos, graduados.',
      'Tú siembras cacao en la tierra de tus padres. Cuando te preguntan tu nombre, ya no dices “Ceniza”.'] },
  el_hombre_del_estado: { name: 'El Hombre del Estado', tone: 'Autoritario, frío', color: '#3d6fb0',
    test: (s) => s.fac.FuerzaNacional >= 60 && s.honor >= 45,
    text: ['Entregas todo a la Capitana Restrepo. Vélez cae, pero el juicio es a puerta cerrada y la verdad completa nunca llega al público.',
      'Te ofrecen un indulto a cambio de servir como informante. Aceptas. Con los años, Restrepo asciende a general y tú te vuelves su sombra.',
      'Hay orden en las carreteras. También hay silencio. Lucía vive protegida bajo otro nombre, lejos de ti.',
      'A veces, en las noches frías de Bogotá, te preguntas si cambiaste de bando... o solo de uniforme.'] },
  la_selva_lo_reclamo: { name: 'La Selva lo Reclamó', tone: 'Trágico, inevitable', color: '#4f8a34',
    test: (s) => s.fac.FrenteAmazonico >= 65 && s.hum < 60,
    text: ['Vélez muere en las escalinatas del Capitolio. El país entero lo ve. La mesa de paz se rompe esa misma noche.',
      'El Comandante Araña cae meses después en un bombardeo. Los muchachos te miran a ti. Ahora el comandante eres tú.',
      'Lucía no te habla. Inés tampoco. Marcos guarda un balón desinflado en su equipo, por si acaso.',
      'La selva te recibe como a uno de los suyos. Y como a todos los suyos, algún día te va a tragar.'] },
  el_senor_del_norte: { name: 'El Señor del Norte', tone: 'Oscuro, corrupto', color: '#c43b3b',
    test: (s) => s.fac.CartelDelNorte >= 55 && s.honor < 45,
    text: ['Con el libro contable en tus manos, Vélez se arrodilla. Y El Patrón sonríe: ahora el Senador trabaja para ustedes.',
      'Las rutas del Pacífico, las dragas del Guainía, los puertos de Cartagena. Todo es tuyo cuando Don Aurelio muere “de un infarto”.',
      'Tienes fincas, helicópteros y guardaespaldas. Lucía se fue al extranjero y no contesta tus llamadas.',
      'En el espejo de tu mansión en Medellín ya no ves a un muchacho del Caquetá. Ves a El Patrón.'] },
  la_ceniza: { name: 'La Ceniza', tone: 'Nihilista, devastador', color: '#888888',
    test: () => true,
    text: ['Nadie confía en ti. El Frente te llama traidor, el Estado te busca, El Patrón te puso precio.',
      'Las pruebas desaparecen en un “incendio” en un archivo. Vélez da otro discurso sobre la paz.',
      'Te encuentran en una trocha del Caquetá, cerca de la finca donde todo empezó. Solo. Sin bando. Sin causa.',
      'Lucía sobrevive. Ella sí cuenta la historia. Y en su historia, tú no eres un villano: eres una víctima más de una guerra que se come a sus hijos.'] },
};
export const ENDING_ORDER = ['la_paz_imperfecta', 'el_hombre_del_estado', 'la_selva_lo_reclamo', 'el_senor_del_norte', 'la_ceniza'];

// Tipos de enemigo (stats base; el arma decide el daño)
export const ENEMY_TYPES = {
  fusilero:      { name: 'Fusilero', hp: 100, weapon: 'ak47', speed: 3.2, range: 55, burst: 4, cd: 1.1 },
  escopetero:    { name: 'Escopetero', hp: 130, weapon: 'remington870', speed: 3.8, range: 16, burst: 1, cd: 1.2 },
  ametrallador:  { name: 'Ametrallador', hp: 170, weapon: 'm60', speed: 2.4, range: 60, burst: 6, cd: 1.9 },
  francotirador: { name: 'Francotirador', hp: 80, weapon: 'dragunov', speed: 2.6, range: 140, burst: 1, cd: 3.2 },
  sicario:       { name: 'Sicario', hp: 85, weapon: 'mini_uzi', speed: 4.2, range: 28, burst: 6, cd: 0.9 },
};
// Armas que usan las facciones (sustituyen a la del tipo cuando aplica)
export const FACTION_RIFLE = { FrenteAmazonico: 'ak47', FuerzaNacional: 'galil', Halcones: 'ak47', CartelDelNorte: 'ak47' };

// ===========================================================================
// OPERACIONES HISTÓRICAS DEL CONFLICTO ARMADO (modo "Operaciones")
// Fichas de memoria con datos públicos verificados. Las jugables son
// recreaciones simplificadas: no aparecen personas reales como personajes, y
// en los ataques contra la población o contra bases el jugador protege,
// evacúa o defiende. Los hechos con víctimas civiles o crímenes investigados
// por la justicia quedan como fichas de memoria, sin misión de combate.
// ===========================================================================
export const OP_FACTIONS = {
  Ejercito:      { name: 'Ejército', css: '#6b8a4a', look: { uniform: 'ejercito', vestOn: true, boots: 'cuero', bootColor: 0x2a2018, patch: true, hat: 'casco' }, weapon: 'galil' },
  Policia:       { name: 'Policía', css: '#3f7a4a', look: { uniform: 'policia', vestPat: 'chaleco', vest: 0xc8e030, hat: 'gorra', hatColor: 0x2a3a2a, boots: 'cuero', bootColor: 0x111111 }, weapon: 'galil' },
  Guerrilla:     { name: 'Guerrilla', css: '#8a7a3a', look: { uniform: 'guerrilla', boots: 'caucho', hat: 'boina', hatColor: 0x1d1d1d, extra: 'canana' }, weapon: 'ak47' },
  Paramilitares: { name: 'Paramilitares', css: '#7a7a7a', look: { uniform: 'paramilitar', boots: 'cuero', bootColor: 0x161616, armband: 0x111111, hat: 'gorra', hatColor: 0x111111 }, weapon: 'ak47' },
  Rescate:       { name: 'Brigada de rescate', css: '#e07020', look: { top: 0xe07020, pants: 0x2a3a5a, pantsPat: 'liso', hat: 'casco', hatColor: 0xf0f0f0, boots: 'cuero', bootColor: 0x2a2018 }, weapon: 'beretta92' },
  Humanitaria:   { name: 'Misión “humanitaria”', css: '#f0f0f0', look: { top: 0xf2f2f2, pants: 0x3a4a6a, hat: 'gorra', hatColor: 0xf2f2f2, extra: 'cruz', boots: 'cuero', bootColor: 0x3a2a1a }, weapon: 'beretta92' },
};

const NAR_ = 'Narrador';
export const OPERATIONS = [
  // ----------------------------------------------------------- jugables
  { id: 'delicias', dept: 'PUT', name: 'Toma de la base de Las Delicias', date: '30 de agosto de 1996', place: 'Base militar Las Delicias, La Tagua, Puerto Leguízamo (Putumayo)', kind: 'Ataque guerrillero', playable: true,
    summary: 'Hacia las 7 de la noche, mientras la tropa estaba en formación, el Bloque Sur de las FARC atacó la base militar de Las Delicias. Muchos soldados llevaban apenas meses de servicio. Fue el primero de una serie de grandes ataques de esa guerrilla en los años noventa y el inicio del largo pulso por el “canje” de uniformados secuestrados.',
    toll: 'El Consejo de Estado registra 27 soldados muertos, 17 heridos y 60 secuestrados (otras fuentes hablan de hasta 31 muertos). La justicia condenó a la Nación por fallas de planeación y seguridad.',
    memory: 'Los soldados secuestrados fueron liberados tiempo después en un acuerdo humanitario. Los sobrevivientes y sus familias siguen reclamando reparación.',
    sources: ['https://www.colombia.com/actualidad/nacionales/sdi/11898/estado-debe-pagar-millonaria-indemnizacion-por-toma-de-base-militar-en-1996', 'https://www.bluradio.com/nacion/estado-debe-pagar-mas-de-800-millones-a-un-soldado-y-su-familia-por-toma-de-las-delicias-rg10'],
    game: { side: 'Ejercito', biome: 'selva', time: 'noche', weather: 'lluvia', landmark: 'base_militar', obj: { type: 'rescatar', n: 5, who: 'Soldado herido', hostageFaction: 'Ejercito', text: 'Rescata a 5 soldados heridos (USAR) y llévalos a la lancha' }, allies: 4, enemies: ['Guerrilla', 26, ['fusilero', 'fusilero', 'ametrallador', 'escopetero']], civ: 0, loadout: ['machete', 'beretta92', 'galil'], skull: 3,
      intro: [[NAR_, 'Putumayo, 30 de agosto de 1996. Cae la noche y la base está siendo rodeada.'], [NAR_, 'Recreación: eres parte de la patrulla de refuerzo. Rescata a los soldados heridos y llévalos a la lancha de evacuación.']] } },

  { id: 'billar', dept: 'CAQ', name: 'Batalla de El Billar', date: '1 al 3 de marzo de 1998', place: 'Quebrada El Billar, Cartagena del Chairá (Caquetá)', kind: 'Ataque guerrillero', playable: true,
    summary: 'El Batallón de Contraguerrillas n.° 52 de la Brigada Móvil n.° 3 fue atacado por varias estructuras de las FARC cerca de la quebrada El Billar. Es recordada como una de las mayores derrotas militares del Ejército. Los análisis posteriores señalaron falta de apoyo aéreo, de inteligencia y de material de guerra.',
    toll: 'Según el Ejército, 64 soldados murieron, 19 resultaron heridos y 43 fueron secuestrados (otras fuentes judiciales citan 61 muertos). Algunos secuestrados permanecieron más de una década en cautiverio.',
    memory: 'Ante la JEP, excomandantes de las FARC reconocieron su responsabilidad por los secuestros de El Billar.',
    sources: ['https://www.cgfm.mil.co/fr/node/14954', 'https://www.elespectador.com/judicial/el-billar-caqueta-grave-error-operacional-article-514605/'],
    game: { side: 'Ejercito', biome: 'selva', time: 'dia', weather: 'niebla', landmark: 'trocha', obj: { type: 'extraccion', text: 'Rompe el cerco y llega con tu escuadra a la extracción' }, allies: 7, enemies: ['Guerrilla', 32, ['fusilero', 'fusilero', 'ametrallador', 'francotirador', 'escopetero']], civ: 0, loadout: ['machete', 'beretta92', 'galil', 'm60'], skull: 4,
      intro: [[NAR_, 'Caquetá, marzo de 1998. El batallón está rodeado en la selva, sin apoyo aéreo.'], [NAR_, 'Recreación: abre paso con tu escuadra hasta el punto de extracción.']] } },

  { id: 'jaque', dept: 'GUV', name: 'Operación Jaque', date: '2 de julio de 2008', place: 'Selva del Guaviare, cerca del río Apaporis', kind: 'Operación de la Fuerza Pública', playable: true, stealth: true,
    summary: 'Tras infiltrar las comunicaciones de las FARC, el Ejército montó una falsa misión humanitaria: dos helicópteros pintados como de una ONG llegaron a recoger a los secuestrados como si fuera un traslado ordenado por la propia guerrilla. Un hombre y una mujer se hicieron pasar por médico y enfermera. El rescate duró 22 minutos y se hizo sin disparar.',
    toll: 'Fueron liberadas 15 personas: Íngrid Betancourt, tres contratistas estadounidenses y once militares y policías. No hubo muertos.',
    memory: 'Algunos rescatados llevaban más de diez años secuestrados. La operación se cita como ejemplo de que la inteligencia puede salvar más vidas que la fuerza.',
    sources: ['https://www.elpais.com.co/colombia/operacion-jaque-18-anos-de-la-historica-liberacion-de-15-secuestrados-0223.html', 'https://www.noticiasrcn.com/colombia/operacion-jaque-recuento-del-2-de-julio-de-2008-449119'],
    game: { side: 'Humanitaria', biome: 'selva', time: 'dia', weather: 'claro', landmark: 'none', obj: { type: 'rescatar', n: 5, who: 'Secuestrado', text: 'Guía a 5 secuestrados (USAR) al helicóptero sin disparar' }, allies: 0, enemies: ['Guerrilla', 16, ['fusilero', 'fusilero', 'ametrallador']], civ: 0, loadout: ['beretta92'], skull: 3, heliExtract: true,
      intro: [[NAR_, 'Guaviare, 2 de julio de 2008. Llegas en un helicóptero pintado de blanco, con chaleco de “misión humanitaria”.'], [NAR_, 'Recreación de sigilo: nadie debe descubrir el engaño. Si disparas, la operación fracasa. Guía a los secuestrados hasta el helicóptero.']] } },

  { id: 'mitu', dept: 'VAU', name: 'Toma de Mitú y Operación Vuelo de Ángel', date: '1 al 4 de noviembre de 1998', place: 'Mitú, capital del Vaupés', kind: 'Ataque guerrillero y retoma', playable: true,
    summary: 'Antes del amanecer, cerca de 1.500 guerrilleros de las FARC atacaron Mitú con fusiles y cilindros bomba. Unos 120 policías resistieron en su estación hasta quedarse sin munición. El Ejército retomó la ciudad días después en la llamada Operación Vuelo de Ángel.',
    toll: 'Murieron 16 policías, 14 militares y 11 civiles según Blu Radio (otras cifras llegan a 43 muertos). Decenas de policías fueron secuestrados, entre ellos su comandante, que pasó cerca de 12 años en cautiverio.',
    memory: 'La justicia condenó al Estado por no proteger a la población. Las víctimas de Mitú aún piden verdad y reparación.',
    sources: ['https://www.bluradio.com/nacion/se-cumplen-28-anos-de-la-toma-de-las-farc-a-mitu-que-se-extendio-por-tres-dias-y-dejo-41-muertos-rg10', 'https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/'],
    game: { side: 'Policia', biome: 'selva', time: 'amanecer', weather: 'niebla', landmark: 'pueblo', obj: { type: 'defender', t: 150, text: 'Resiste en la estación de Policía (zona azul)' }, allies: 6, enemies: ['Guerrilla', 34, ['fusilero', 'fusilero', 'ametrallador', 'escopetero', 'francotirador']], civ: 8, loadout: ['machete', 'beretta92', 'galil', 'remington870'], skull: 4,
      intro: [[NAR_, 'Mitú, 1 de noviembre de 1998, 4:30 a. m. Las primeras explosiones despiertan al pueblo.'], [NAR_, 'Recreación: resiste con los policías en la estación hasta que llegue el Ejército. Protege a los civiles.']] } },

  { id: 'patascoy', dept: 'NAR', name: 'Ataque al cerro de Patascoy', date: '21 de diciembre de 1997', place: 'Base de comunicaciones del Ejército, cerro Patascoy (límites de Nariño y Putumayo)', kind: 'Ataque guerrillero', playable: true,
    summary: 'De madrugada, en un cerro frío y nublado, cerca de 300 guerrilleros de las FARC atacaron a los soldados que custodiaban la estación de comunicaciones del Ejército. Casi todos eran jóvenes que prestaban servicio militar.',
    toll: 'Murieron 10 militares y 18 fueron secuestrados. Uno de ellos, Libio José Martínez, pasó 14 años secuestrado y murió en cautiverio en 2011.',
    memory: 'El secuestro del cabo Pablo Emilio Moncayo inspiró las largas caminatas de su padre, el “profesor Moncayo”, por la liberación de los secuestrados.',
    sources: ['https://www.elespectador.com/colombia/mas-regiones/libio-jose-martinez-espero-14-anos-su-libertad-article-136226/', 'https://diariodelsur.com.co/noticias/patascoy-la-memoria-escrita-de-1-286-dias-de-secuestro-en-la-selva'],
    game: { side: 'Ejercito', biome: 'paramo', time: 'noche', weather: 'niebla', landmark: 'base_militar', antenas: true, obj: { type: 'defender', t: 120, text: 'Defiende la estación de comunicaciones (zona azul)' }, allies: 4, enemies: ['Guerrilla', 26, ['fusilero', 'fusilero', 'ametrallador', 'escopetero']], civ: 0, loadout: ['machete', 'beretta92', 'galil'], skull: 4,
      intro: [[NAR_, 'Cerro Patascoy, 21 de diciembre de 1997, 2 de la madrugada. Frío, niebla y un estallido.'], [NAR_, 'Recreación: defiende la estación de comunicaciones hasta el amanecer.']] } },

  { id: 'libertad1', dept: 'CUN', name: 'Operación Libertad I', date: 'Junio a diciembre de 2003', place: 'La Palma, Yacopí, Caparrapí y otros municipios de Cundinamarca', kind: 'Operación de la Fuerza Pública', playable: true, defuse: true,
    summary: 'Ofensiva de más de 8.000 militares para recuperar municipios de Cundinamarca disputados entre las FARC y las AUC, y frenar el cerco que la guerrilla montaba alrededor de Bogotá. Los soldados avanzaron entre campos minados.',
    toll: 'En sus primeras semanas el Ejército desactivó cerca de 160 minas antipersonal, algunas de las cuales ya habían dejado víctimas. En seis meses quedaron fuera de combate cinco jefes de frentes guerrilleros.',
    memory: 'Las minas antipersonal siguen siendo una de las heridas más duraderas del conflicto para campesinos y soldados.',
    sources: ['https://www.semana.com/noticias/articulo/libertad-uno-batalla-contra-farc/59347-3', 'https://www.eluniverso.com/2004/04/26/0001/14/C91F86B86703445EBCD0BA9DD3DF4B9B.html'],
    game: { side: 'Ejercito', biome: 'andes', time: 'dia', weather: 'claro', landmark: 'none', obj: { type: 'sabotaje', n: 4, label: 'Desactivar mina (mantén)', text: 'Desactiva 4 minas antipersonal (mantén USAR)' }, allies: 8, enemies: ['Guerrilla', 20, ['fusilero', 'francotirador', 'ametrallador']], e2: ['Paramilitares', 10, ['fusilero', 'escopetero']], civ: 4, loadout: ['machete', 'beretta92', 'galil', 'dragunov'], skull: 4,
      intro: [[NAR_, 'Cundinamarca, 2003. El campo está sembrado de minas y dos grupos armados se disputan las veredas.'], [NAR_, 'Recreación: desactiva las minas para abrir el paso a los campesinos y a tu batallón.']] } },

  { id: 'sodoma', dept: 'MET', name: 'Operación Sodoma', date: '22 y 23 de septiembre de 2010', place: 'Vereda La Escalera, serranía de La Macarena (Meta)', kind: 'Operación de la Fuerza Pública', playable: true, airstrike: true,
    summary: 'Tras meses de inteligencia de la Policía, la Fuerza Pública bombardeó durante unas dos horas el campamento del jefe militar de las FARC y luego desembarcó tropas en medio de varios combates. Fue el mayor despliegue de su tipo hasta entonces.',
    toll: 'Participaron unos 400 integrantes de fuerzas especiales y 56 aeronaves. Murió el jefe militar de las FARC junto con otros guerrilleros, y dos uniformados perdieron la vida.',
    memory: 'Para los habitantes de La Macarena, el fin de la presencia guerrillera no trajo por sí solo el desarrollo prometido.',
    sources: ['https://www.noticiasrcn.com/nacional/operacion-sodoma-10-anos-despues-del-operativo-que-puso-fin-la-leyenda-del-mono-jojoy', 'https://www.lafm.com.co/judicial/el-dia-en-que-el-mono-jojoy-cayo-por-sus-zapatos'],
    game: { side: 'Ejercito', biome: 'selva', time: 'amanecer', weather: 'claro', landmark: 'none', obj: { type: 'eliminar', text: 'Asegura el campamento tras el bombardeo' }, allies: 9, enemies: ['Guerrilla', 28, ['fusilero', 'fusilero', 'ametrallador', 'escopetero', 'francotirador']], civ: 0, loadout: ['machete', 'beretta92', 'm4a1', 'm60'], skull: 4,
      intro: [[NAR_, 'La Macarena, septiembre de 2010. Primero vienen los aviones. Después, tú.'], [NAR_, 'Recreación: tras el bombardeo, asegura el campamento con tu escuadra de fuerzas especiales.']] } },

  { id: 'odiseo', dept: 'CAU', name: 'Operación Odiseo', date: '4 de noviembre de 2011', place: 'Vereda El Chirriadero, Suárez (Cauca)', kind: 'Operación de la Fuerza Pública', playable: true, helis: true,
    summary: 'Tras meses de persecución por Tolima, Huila, Valle y Cauca, Ejército, Fuerza Aérea y Policía cercaron al máximo jefe de las FARC en las montañas de Suárez. Las tropas descendieron de helicópteros en menos de un minuto y combatieron durante horas.',
    toll: 'Participaron entre 800 y 1.000 uniformados con decenas de helicópteros. Murieron el máximo comandante de las FARC y otros dos guerrilleros. Un soldado resultó herido.',
    memory: 'Un año después comenzaron en La Habana los diálogos de paz que llevaron al acuerdo de 2016.',
    sources: ['https://www.vanguardia.com/colombia/2011/11/06/vea-las-imagenes-de-la-primera-fase-de-la-operacion-odiseo/', 'https://www.ecoi.net/de/dokument/1056747.html'],
    game: { side: 'Ejercito', biome: 'andes', time: 'dia', weather: 'niebla', landmark: 'none', obj: { type: 'jefe', boss: 'el comandante de la columna', text: 'Encuentra y neutraliza al comandante de la columna' }, boss: { name: 'Comandante de la columna (personaje ficticio)', type: 'fusilero', hp: 500 }, allies: 9, enemies: ['Guerrilla', 24, ['fusilero', 'fusilero', 'ametrallador', 'francotirador']], civ: 0, loadout: ['machete', 'beretta92', 'm4a1', 'dragunov'], skull: 4,
      intro: [[NAR_, 'Suárez, Cauca, noviembre de 2011. Los helicópteros te dejan en una ladera cubierta de niebla.'], [NAR_, 'Recreación: persigue a la columna guerrillera y captura o neutraliza a su comandante.']] } },

  { id: 'bojaya', dept: 'CHO', name: 'Masacre de Bojayá', date: '2 de mayo de 2002', place: 'Bellavista, Bojayá (Chocó), a orillas del río Atrato', kind: 'Crimen contra la población civil', playable: true, humanitarian: true,
    summary: 'Durante combates entre las FARC y paramilitares de las AUC dentro del pueblo, cientos de habitantes se refugiaron en la iglesia de San Pablo Apóstol. Un cilindro bomba lanzado por las FARC cayó dentro de la iglesia.',
    toll: 'Murieron al menos 79 personas, entre ellas 48 menores de edad, según el registro oficial citado por RCN; otras fuentes hablan de hasta 119 víctimas. Miles de personas fueron desplazadas.',
    memory: 'El 2 de mayo es el Día Conmemorativo de las Víctimas de Bojayá. La comunidad dice que está dispuesta a perdonar, pero no a olvidar.',
    sources: ['https://www.noticiasrcn.com/colombia/asi-va-reparacion-a-victimas-de-la-masacre-de-bojaya-689457', 'https://www.unidadvictimas.gov.co/wp-content/uploads/2021/04/paperbojayaimpresion.pdf'],
    game: { side: 'Rescate', biome: 'pacifico', time: 'dia', weather: 'lluvia', landmark: 'pueblo', obj: { type: 'rescatar', n: 6, who: 'Habitante', evac: true, text: 'Guía a 6 habitantes (USAR) lejos del fuego cruzado' }, allies: 3, allyFaction: 'Ejercito', enemies: ['Guerrilla', 12, ['fusilero', 'fusilero', 'ametrallador']], e2: ['Paramilitares', 12, ['fusilero', 'escopetero', 'ametrallador']], civ: 6, loadout: ['beretta92'], skull: 3,
      intro: [[NAR_, 'Bojayá, 2002. Dos grupos armados combaten en medio de las casas. La gente no tiene a dónde huir.'], [NAR_, 'Misión humanitaria inspirada en los hechos: guía a los habitantes lejos del fuego cruzado, hasta las lanchas.']] } },

  // ----------------------------------------------------------- fichas de memoria
  { id: 'granada', dept: 'ANT', name: 'Toma de Granada', date: '6 y 7 de diciembre de 2000', place: 'Casco urbano de Granada, oriente de Antioquia', kind: 'Ataque guerrillero a un pueblo', playable: true,
    summary: 'Un mes después de una masacre paramilitar que dejó una veintena de muertos en el pueblo, cientos de guerrilleros de las FARC entraron a Granada. Hicieron estallar un carro bomba con unos 400 kilos de explosivos frente al comando de Policía, donde un puñado de agentes resistió durante horas.',
    toll: 'Un tribunal reconoció 19 personas muertas, 21 heridas y unos 200 inmuebles destruidos; otros conteos hablan de 20 a 25 víctimas mortales, entre ellas cinco policías. Más de la mitad del pueblo terminó desplazado.',
    memory: 'Granada se reconstruyó sobre sus ruinas. El Salón del Nunca Más guarda la memoria de sus víctimas, y en ese pueblo exguerrilleros pidieron perdón a la población y a la Policía.',
    sources: ['https://www.elcolombiano.com/colombia/paz-y-derechos-humanos/por-toma-de-las-farc-a-granada-antioquia-condenan-a-la-nacion-MH7458608', 'https://centrodememoriahistorica.gov.co/wp-content/uploads/2020/01/granada-guerra-resistencia-reconstruccion.pdf'],
    game: { side: 'Policia', biome: 'cafetero', time: 'atardecer', weather: 'claro', landmark: 'pueblo', obj: { type: 'defender', t: 160, text: 'Resiste en el comando de Policía y protege a los civiles (zona azul)' }, allies: 5,
      enemies: ['Guerrilla', 30, ['fusilero', 'fusilero', 'ametrallador', 'escopetero', 'francotirador']], civ: 10, loadout: ['machete', 'beretta92', 'galil'], skull: 4,
      intro: [['Narrador', 'Granada, Antioquia, 6 de diciembre de 2000. El pueblo todavía llora a los muertos de noviembre cuando se oyen los primeros disparos.'], ['Narrador', 'Recreación: resiste con los policías del comando y ayuda a que los civiles se resguarden. No hay que ganar: hay que sobrevivir.']] } },
  { id: 'toribio', dept: 'CAU', name: 'Ataque a Toribío', date: '9 de julio de 2011', place: 'Casco urbano de Toribío, norte del Cauca', kind: 'Ataque guerrillero a un pueblo', playable: true,
    summary: 'Era sábado de mercado. Hacia las diez y media de la mañana una chiva cargada de explosivos estalló frente a la estación de Policía de Toribío, municipio nasa del norte del Cauca. Ese mismo día hubo ataques en Corinto, Caldono, Jambaló y otros municipios cercanos.',
    toll: 'El balance de la alcaldía fue de 3 muertos y más de 100 heridos; unas 460 casas quedaron dañadas. Toribío había sufrido más de una decena de ataques en años anteriores.',
    memory: 'La Guardia Indígena y la comunidad nasa se han opuesto a todos los actores armados en su territorio, y reclaman que la guerra salga de sus pueblos.',
    sources: ['https://www.elpais.com.co/judicial/atentado-de-las-farc-en-toribio-cauca-deja-460-casas-destruidas.html', 'https://www.wola.org/?p=2637'],
    game: { side: 'Rescate', biome: 'andes', time: 'dia', weather: 'claro', landmark: 'pueblo', obj: { type: 'rescatar', n: 6, who: 'Herido', evac: true, text: 'Saca a 6 heridos (USAR) de entre los escombros y llévalos al puesto de salud' }, allies: 3, allyFaction: 'Policia',
      enemies: ['Guerrilla', 14, ['fusilero', 'fusilero', 'francotirador']], civ: 10, loadout: ['beretta92'], skull: 3,
      intro: [['Narrador', 'Toribío, Cauca, 9 de julio de 2011, día de mercado. Una explosión sacude el centro del pueblo.'], ['Narrador', 'Misión humanitaria inspirada en los hechos: busca a los heridos entre los escombros y llévalos al puesto de salud mientras siguen los hostigamientos.']] } },
  { id: 'marquetalia', dept: 'TOL', name: 'Operación Marquetalia', date: 'Mayo de 1964', place: 'Marquetalia, Planadas (Tolima)', kind: 'Operación de la Fuerza Pública', playable: false,
    summary: 'El Gobierno lanzó una gran ofensiva militar para recuperar la región de Marquetalia, donde se había asentado un núcleo de autodefensa campesina armada. El Ejército la presentó como una acción cívico-militar; los campesinos la denunciaron como una agresión. Sus combatientes escaparon.',
    toll: 'Las fuentes coinciden en que había 48 hombres armados entre una población de cerca de mil habitantes. El número de soldados es objeto de debate.',
    memory: 'Los sobrevivientes fundaron las FARC ese mismo año. Marquetalia sigue siendo un punto central en el debate sobre el origen del conflicto.',
    sources: ['https://www.semana.com/especiales/articulo/mayo-27-1964brel-huevo-serpiente/65764-3/', 'https://www.semana.com/nacion/galeria/fotos-ineditas-de-las-farc-53-anos-en-marquetalia/526706'] },
  { id: 'palacio', dept: 'DC', name: 'Toma y retoma del Palacio de Justicia', date: '6 y 7 de noviembre de 1985', place: 'Plaza de Bolívar, Bogotá', kind: 'Ataque guerrillero y retoma militar', playable: false,
    summary: 'Un comando del M-19 tomó por la fuerza el Palacio de Justicia con más de cien personas adentro. El Ejército respondió con una retoma militar que duró unas 28 horas. El edificio ardió.',
    toll: 'Murieron decenas de personas, entre ellas magistrados de la Corte Suprema, empleados, visitantes, soldados y guerrilleros; aún no hay certeza sobre la cifra final. Varias personas que salieron con vida desaparecieron.',
    memory: 'En 2014 la Corte Interamericana declaró al Estado responsable por los desaparecidos y las torturas tras la retoma.',
    sources: ['https://www.comisiondelaverdad.co/sites/default/files/2022-08/Caso%20Palacio%20de%20Justicia-pdf-676kb.pdf', 'https://www.elheraldo.co/nacional/dos-dias-que-estremecieron-colombia-226785'] },
  { id: 'orion', dept: 'ANT', name: 'Operación Orión', date: '16 y 17 de octubre de 2002', place: 'Comuna 13 (San Javier), Medellín', kind: 'Operación con graves crímenes investigados', playable: false,
    summary: 'Más de 2.000 uniformados del Ejército y la Policía entraron a la Comuna 13 con el propósito declarado de expulsar a las milicias urbanas de las FARC y el ELN. Después vinieron capturas arbitrarias y desapariciones, y la JEP investiga la alianza con paramilitares.',
    toll: 'La JEP registra 459 víctimas de desaparición en la Comuna 13 entre 1978 y 2016, cerca de 200 de ellas en 2002. En La Escombrera se buscan restos.',
    memory: 'Las madres de la Comuna 13 siguen buscando a sus hijos. La JEP ha imputado a militares y policías por estos hechos.',
    sources: ['https://cambiocolombia.com/conflicto-armado-en-colombia/articulo/2022/11/asi-sera-la-busqueda-de-desaparecidos-en-la-escombrera-de-la-comuna-13-de', 'https://www.publimetro.co/medellin/2026/10/30/operacion-orion-vuelve-a-sacudir-a-medellin-jep-imputa-a-12-militares-y-policias-por-graves-crimenes-en-la-comuna-13/'] },
  { id: 'berlin', dept: 'SAN', name: 'Operación Berlín', date: 'Noviembre de 2000 a enero de 2001', place: 'Páramo de Berlín y Suratá (Santander)', kind: 'Operación con graves crímenes investigados', playable: false,
    summary: 'La Quinta Brigada del Ejército enfrentó a la columna móvil Arturo Ruiz de las FARC, que había salido de la zona de distensión hacia los Santanderes. Gran parte de esa columna eran niños reclutados.',
    toll: 'Se habla de cerca de 70 menores muertos, aunque la cifra exacta nunca se ha establecido. La Unidad de Búsqueda ha exhumado cuerpos de menores en el cementerio de Bucaramanga.',
    memory: 'Es una herida doble: el reclutamiento de menores por las FARC y los abusos denunciados contra la tropa. No es una misión jugable.',
    sources: ['https://www.vanguardia.com/area-metropolitana/bucaramanga/2024/08/16/unidad-de-busqueda-intervendra-en-el-cementerio-municipal-de-bucaramanga-para-identificar-desaparecidos-de-la-operacion-berlin/', 'https://www.noticiascaracol.com/los-informantes/operacion-berlin-desvelando-la-barbarie-que-acabo-con-la-vida-de-cerca-de-70-menores-pr30'] },
  { id: 'miraflores', dept: 'GUV', name: 'Toma de Miraflores', date: '3 y 4 de agosto de 1998', place: 'Miraflores (Guaviare)', kind: 'Ataque guerrillero', playable: false,
    summary: 'Unos mil guerrilleros del Bloque Oriental de las FARC atacaron la base antinarcóticos de Miraflores, defendida por menos de 200 soldados y policías, usando cilindros bomba. Con la toma, las FARC consolidaron su control sobre el municipio.',
    toll: '1998 fue el año con más tomas guerrilleras registradas: 58, de las cuales 44 fueron de las FARC.',
    memory: 'Meses después, la misma guerrilla atacó Mitú.',
    sources: ['https://datospaz.unidadvictimas.gov.co/wp-content/uploads/2026/08/ESPECIAL-MIRAFLORES.pdf', 'https://www.semana.com/nacion/articulo/toma-de-mitu-20-anos-despues/589108/'] },
  { id: 'camaleon', dept: 'GUV', name: 'Operación Camaleón', date: '13 de junio de 2010', place: 'Selva del Guaviare', kind: 'Operación de la Fuerza Pública', playable: false,
    summary: 'A unos 28 kilómetros del lugar de la Operación Jaque, la Fuerza Pública rescató a cuatro uniformados secuestrados por las FARC, entre ellos el oficial que comandaba la Policía en Mitú durante la toma de 1998.',
    toll: 'Fueron rescatados un general de la Policía, dos coroneles y un sargento del Ejército. Algunos llevaban casi 12 años secuestrados.',
    memory: 'Aún quedaban entonces 19 uniformados en poder de las FARC.',
    sources: ['https://www.elespectador.com/?p=2959954', 'https://www.libertaddigital.com/mundo/una-operacion-historica-1276402621/'] },
];

// Un objetivo puede traer su propio texto (operaciones históricas)
for (const k of Object.keys(OBJECTIVE_TEXT)) { const f = OBJECTIVE_TEXT[k]; OBJECTIVE_TEXT[k] = (o) => o.text || f(o); }

// ===========================================================================
// ROLES — el jugador decide si es guerrillero o soldado; la campaña cambia.
// ===========================================================================
export const ROLES = {
  guerrillero: { name: 'Guerrillero del Frente Amazónico', short: 'Guerrillero', faction: 'FrenteAmazonico', uniform: 'guerrilla',
    desc: 'Eres “Ceniza”, un campesino del Caquetá que despierta en un campamento guerrillero. Buscas a tu hermana Lucía y descubres el Pacto de las Cenizas desde la selva.',
    startWeapons: ['machete', 'beretta92', 'ak47'], startFactions: { FrenteAmazonico: 60, FuerzaNacional: 20, Halcones: 0, CartelDelNorte: 30, Civiles: 40 } },
  soldado: { name: 'Soldado profesional de la Fuerza Nacional', short: 'Soldado', faction: 'FuerzaNacional', uniform: 'ejercito',
    desc: 'Eres un soldado profesional del Batallón de Selva. Tu unidad recibe órdenes extrañas de un coronel; con la Capitana Restrepo descubres que el enemigo también viste uniforme.',
    startWeapons: ['machete', 'beretta92', 'galil'], startFactions: { FrenteAmazonico: 10, FuerzaNacional: 60, Halcones: 10, CartelDelNorte: 20, Civiles: 40 } },
};

const O = 'Sargento Ortega', PE = 'Pecas Rojas';
// Campaña del soldado: misma geografía, misiones, enemigos y diálogos propios.
export const SOLDIER = {
  PUT: { title: 'Bautismo de Fuego', obj: { type: 'eliminar' }, e: ['FrenteAmazonico', 5, ['fusilero', 'fusilero', 'escopetero']], allies: 1, tutorial: true,
    brief: [[O, 'Bienvenido al Batallón de Selva, soldado {nombre}. Aquí no hay héroes: hay soldados vivos y soldados muertos.'], [PE, '¡Mi sargento! Disparos en el caserío del río. Dicen que es el Frente Amazónico.'], [O, 'Pues vamos. Usted va detrás de mí y no dispara a nada que no le dispare primero.']],
    choice: { who: O, text: 'Antes de salir: ¿por qué se metió al Ejército?', opts: [
      { t: 'Para proteger a la gente, mi sargento.', hum: 4, fac: { Civiles: 4 }, mod: 'botiquin', note: 'Le dije al sargento que me enlisté para proteger a la gente.' },
      { t: 'Por el sueldo. En mi pueblo no hay más.', honor: 2, mod: 'municion', note: 'Fui honesto: me enlisté por necesidad.' },
      { t: 'Para acabar con la guerrilla.', hum: -4, honor: 3, fac: { FuerzaNacional: 4 }, mod: 'granadas', note: 'Dije que vine a acabar con la guerrilla.' }] },
    outro: [[O, 'Nada mal. Ahora escuche: el coronel Vargas nos manda al Caquetá a “verificar” una finca quemada. Raro que le interese.']] },
  CAQ: { title: 'El Informe Falso', obj: { type: 'recuperar', n: 3 }, e: ['Halcones', 8, ['fusilero', 'fusilero', 'escopetero']], allies: 2, unlock: 'remington870',
    brief: [[N, 'Una finca quemada en el Caquetá. El informe oficial dice que fue la guerrilla.'], [PE, 'Mi sargento... estos casquillos no son de fusiles de la guerrilla. Y hay hombres de gris vigilando.'], [O, 'Halcones. Recojan todo lo que encuentren. Y nadie habla de esto por radio.']],
    choice: { who: PE, text: 'Un niño del caserío dice que vio quién quemó la finca.', opts: [
      { t: 'Que hable tranquilo. Nadie lo va a tocar.', hum: 6, fac: { Civiles: 6 }, mod: 'menos', note: 'Protegí al niño testigo.' },
      { t: 'Que no hable. Es peligroso para él.', honor: 3, mod: 'municion', note: 'Le pedí al niño guardar silencio por su seguridad.' }] },
    outro: [[N, 'Entre las cenizas: una foto de una muchacha subida a un camión gris y una orden firmada “Cnel. Vargas”.'], [O, 'Esto no lo vio nadie, {nombre}. Guárdelo. Si Vargas sabe que lo tenemos, estamos muertos.']] },
  GUV: { title: 'El Convoy', obj: { type: 'defender', t: 120 }, e: ['FrenteAmazonico', 12, ['fusilero', 'fusilero', 'ametrallador']], allies: 3,
    brief: [[O, 'Escoltamos un convoy de víveres por la trocha. El Frente del Comandante Araña ronda la zona.'], [PE, '¿Y por qué el convoy lleva cajas selladas que dicen “medicinas” y pesan como plomo?'], [O, 'Porque no es asunto suyo, soldado. Todavía.']],
    choice: { who: O, text: 'Capturamos a un guerrillero joven, herido. Dice llamarse Marcos.', opts: [
      { t: 'Atiéndanlo y entréguenlo a la justicia.', hum: 8, honor: 3, fac: { FrenteAmazonico: 4 }, note: 'Ordené atender al guerrillero herido.' },
      { t: 'Interróguenlo aquí. Necesitamos saber dónde está Araña.', honor: 2, hum: -3, mod: 'aliado', note: 'Interrogamos a Marcos en el terreno.' },
      { t: 'Que lo trate como él trata a los nuestros.', hum: -10, fac: { FrenteAmazonico: -8 }, mod: 'granadas', note: 'Pedí mano dura con el prisionero.' }] },
    outro: [[N, 'Las cajas selladas no tienen medicinas: tienen fusiles nuevos. Destino: “Halcones — Hacienda Montería”.'], [O, 'El Ejército armando paramilitares... Que Dios nos ampare.']] },
  AMA: { title: 'La Frontera de los Tres Países', obj: { type: 'rescatar', n: 3 }, e: ['CartelDelNorte', 9, ['fusilero', 'sicario', 'escopetero']], allies: 2, civ: 2,
    brief: [[T, 'Soldado. Los del Norte se llevaron a tres muchachos de mi comunidad para cargar su mercancía.'], [T, 'Ustedes casi nunca vienen. Hoy vinieron. Demuestren que sirven para algo.'], [O, 'Los traemos de vuelta, Taita. Palabra de soldado.']],
    choice: { who: T, text: '¿Me permite guiarlos? Conozco la trocha.', opts: [
      { t: 'Será un honor, Taita.', hum: 4, fac: { Civiles: 6 }, mod: 'menos', note: 'Acepté que el Taita Uriel nos guiara.' },
      { t: 'Es muy peligroso para usted. Quédese.', honor: 2, mod: 'botiquin', note: 'Protegí al Taita dejándolo en la comunidad.' }] },
    outro: [[T, 'Usted es distinto, muchacho. Un consejo: el que firma las órdenes en Bogotá no es el que se muere aquí.']] },
  VAU: { title: 'La Aldea', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 10, ['fusilero', 'fusilero', 'escopetero', 'francotirador']], allies: 2, civ: 3,
    brief: [[N, 'Una aldea indígena del Vaupés sin señal desde hace tres días.'], [PE, 'Mi sargento, la orden del coronel dice “no intervenir”. ¿No intervenir en qué?'], [O, 'En lo que sea que estén haciendo sus amigos de gris. Vamos a intervenir.']],
    choice: { who: O, text: 'Esto es desobedecer una orden directa. ¿Está conmigo?', opts: [
      { t: 'Con usted, mi sargento. La gente primero.', hum: 8, honor: 2, fac: { Civiles: 8, FuerzaNacional: -4 }, mod: 'aliado', note: 'Desobedecí a Vargas para salvar la aldea.' },
      { t: 'Cumplo órdenes, pero no voy a dejar morir a nadie.', honor: 4, mod: 'municion', note: 'Seguí al sargento sin desafiar abiertamente al coronel.' }] },
    outro: [[N, 'Un Halcón capturado confiesa: “Vargas nos paga. Llevamos a una muchacha de Caquetá a las dragas del Guainía. Es testigo de algo grande.”']] },
  GUA: { title: 'Las Dragas de Mercurio', obj: { type: 'sabotaje', n: 3 }, e: ['CartelDelNorte', 11, ['fusilero', 'sicario', 'ametrallador']], allies: 2,
    brief: [[O, 'Tres dragas ilegales del Cartel en el río Inírida. Envenenan el agua con mercurio.'], [PE, 'Esos cerros parecen gigantes dormidos, mi sargento.'], [O, 'Pues no los despierte. Cargas en las dragas y salimos.']],
    choice: { who: PE, text: 'Hay mineros esclavizados en las dragas.', opts: [
      { t: 'Los sacamos primero.', hum: 8, fac: { Civiles: 6, CartelDelNorte: -4 }, mod: 'alerta', note: 'Liberé a los mineros antes de volar las dragas.' },
      { t: 'Les avisamos y que corran. No hay tiempo.', hum: -2, honor: 3, mod: 'menos', note: 'Prioricé la misión sobre los mineros.' }] },
    outro: [[N, 'En una draga: el registro de “carga especial — L. Ríos”, trasladada al sur. Y un sobre con dólares a nombre de Vargas.'], [O, 'Me trasladaron a Bogotá, muchacho. Usted queda con una capitana nueva: Restrepo. Confíe en ella.']] },
  NAR: { title: 'Escolta en el Volcán', obj: { type: 'extraccion' }, e: ['CartelDelNorte', 10, ['fusilero', 'sicario', 'francotirador']], e2: ['Halcones', 5, ['fusilero']], allies: 1,
    brief: [[R, 'Capitana Sofía Restrepo. Usted es {nombre}, el que encontró la orden de Vargas. Bien: ahora es mi problema también.'], [R, 'Hay una médica de una ONG atrapada al otro lado del volcán. Tiene historias clínicas de víctimas de los Halcones.'], [R, 'La sacamos viva. Esas historias son pruebas.']],
    choice: { who: R, text: '¿Por qué le importa esto a un soldado raso?', opts: [
      { t: 'Porque el uniforme no es para tapar crímenes.', hum: 4, honor: 6, fac: { FuerzaNacional: 6 }, mod: 'botiquin', note: 'Le dije a Restrepo que el uniforme no tapa crímenes.' },
      { t: 'Porque si Vargas cae, yo quedo libre de sospecha.', honor: -2, mod: 'municion', note: 'Fui pragmático con Restrepo.' }] },
    outro: [[D, 'Inés Caicedo. Gracias, soldado. Atendí a una muchacha llamada Lucía Ríos en Popayán. Estaba asustada: decía haber visto a un senador en una finca quemada.']] },
  CAU: { title: 'La Clínica de Popayán', obj: { type: 'defender', t: 120 }, e: ['Halcones', 14, ['fusilero', 'escopetero', 'ametrallador']], allies: 3, civ: 3, unlock: 'ak47',
    brief: [[D, 'Los Halcones vienen por mi clínica. Quieren quemar los archivos de las víctimas.'], [R, 'Defendemos la clínica. Sin permiso del coronel, claro.'], [PE, 'Ya nos acostumbramos a desobedecer, mi capitana.']],
    choice: { who: D, text: 'Mis enfermeros quieren ayudar. ¿Les damos armas?', opts: [
      { t: 'No. Ustedes curan, nosotros peleamos.', hum: 6, fac: { Civiles: 6 }, mod: 'botiquin', note: 'Mantuve a los enfermeros fuera del combate.' },
      { t: 'Que se cubran detrás de nosotros y pasen munición.', honor: 3, mod: 'municion', note: 'Organicé a los enfermeros como apoyo.' }] },
    outro: [[D, 'Los archivos están a salvo. Lucía pasó por aquí y la sacaron hacia Cali. Pagó su cuenta un tal Don Aurelio.'], [R, 'El Patrón. El dinero de Vargas viene de algún lado.']] },
  VAC: { title: 'Las Bodegas de Cali', obj: { type: 'recuperar', n: 3 }, e: ['CartelDelNorte', 13, ['sicario', 'sicario', 'fusilero', 'escopetero']], allies: 1, civ: 4, unlock: 'mini_uzi',
    brief: [[R, 'Allanamiento a tres bodegas del Cartel junto al río Cali. Buscamos memorias USB de su contador.'], [R, 'Hay rumba en el barrio. Un tiro mal puesto y salimos en las noticias por las razones equivocadas.'], [PE, 'Uy, mi capitana, ¿y si después nos tomamos un champús?']],
    choice: { who: N, text: 'Un sicario adolescente tira el arma y llora: “No me mate, soldado”.', opts: [
      { t: 'Esposado y a Bienestar Familiar. Es un niño.', hum: 8, fac: { CartelDelNorte: -2 }, mod: 'menos', note: 'Entregué al sicario menor de edad a Bienestar Familiar.' },
      { t: '¿Dónde están las USB? Hable y le va mejor.', honor: 3, mod: 'municion', note: 'Usé al muchacho como informante.' }] },
    outro: [[N, 'Las USB muestran transferencias entre El Patrón, los Halcones, una cuenta de “Cnel. Vargas” y otra de “E. Vélez”.'], [R, 'El Senador Vélez. El de los discursos de paz. Si esto sale mal, nos fusilan a los dos.']] },
  CHO: { title: 'La Escuela del Atrato', obj: { type: 'defender', t: 150 }, e: ['CartelDelNorte', 15, ['fusilero', 'sicario', 'escopetero']], allies: 2, civ: 4,
    brief: [[Y, 'Soy la profe Yolanda. Ustedes son los primeros soldados que vienen a cuidar y no a requisar.'], [Y, 'Hoy vienen en lancha a llevarse a mis muchachos “a trabajar”. No se van.'], [R, 'No se va nadie, profe.']],
    choice: { who: Y, text: '¿Escondo a los niños en la iglesia o los dejo en el salón?', opts: [
      { t: 'A la iglesia, lejos del combate.', hum: 8, fac: { Civiles: 8 }, note: 'Escondí a los niños lejos del combate.' },
      { t: 'En el salón, donde los podamos ver.', honor: 2, hum: -3, mod: 'aliado', note: 'Mantuve a los niños cerca de la línea de defensa.' }] },
    outro: [[Y, 'Ninguno se fue. Dios le pague, mijo. Unos lancheros hablan de un francotirador de los Halcones en la Tatacoa que cuidó a una muchacha de Caquetá.']] },
  HUI: { title: 'El Búho', obj: { type: 'jefe', boss: '“El Búho”' }, e: ['Halcones', 10, ['francotirador', 'fusilero', 'fusilero']], allies: 1, unlock: 'dragunov', boss: { name: 'El Búho', type: 'francotirador', hp: 450 },
    brief: [[R, 'Un francotirador de los Halcones mató a dos soldados nuestros. Vargas dijo que fue la guerrilla.'], [PE, 'Mi capitana, en ese desierto hasta las piedras le apuntan a uno.'], [R, 'Atento a los destellos. Tome el Dragunov del primer francotirador que caiga.']],
    choice: { who: R, text: '¿Vivo o muerto?', opts: [
      { t: 'Vivo. Tiene que declarar contra Vargas.', hum: 4, honor: 6, fac: { FuerzaNacional: 4 }, note: 'Quise capturar al Búho para que declarara.' },
      { t: 'Mató a dos de los nuestros. Que caiga.', hum: -6, honor: 2, mod: 'municion', note: 'Fui por la cabeza del Búho.' }] },
    outro: [[N, 'El Búho, herido: “Vargas me paga... la muchacha está con Salcedo... en el Tolima... El senador va a firmar la paz sobre las tumbas”.']] },
  TOL: { title: 'Sordos y Ciegos', obj: { type: 'sabotaje', n: 3 }, e: ['Halcones', 13, ['fusilero', 'ametrallador', 'francotirador']], allies: 2,
    brief: [[R, 'Los Halcones tienen tres antenas en la cordillera, conectadas con la oficina de inteligencia de Vargas.'], [R, 'Si las tumbamos, Vargas queda sordo y nosotros ganamos tiempo.'], [PE, 'Me encanta cuando la capitana dice “tumbar”.']],
    choice: { who: PE, text: 'Mi cabo... ¿usted cree que nos van a meter presos por esto?', opts: [
      { t: 'Si hacemos lo correcto, que nos juzguen.', honor: 6, hum: 2, fac: { FuerzaNacional: 4 }, note: 'Le dije a Pecas que lo correcto vale el riesgo.' },
      { t: 'No si nadie se entera. Cero fotos, cero radio.', honor: -2, mod: 'menos', note: 'Le pedí a Pecas sigilo absoluto.' }] },
    outro: [[N, 'Última transmisión interceptada: “Paquete Ríos a Medellín. Lo recibe El Patrón”.']] },
  QUI: { title: 'La Trampa del Coronel', obj: { type: 'extraccion' }, e: ['Halcones', 12, ['fusilero', 'fusilero', 'francotirador']], allies: 1,
    brief: [[V, '(radio) Cabo {nombre}, felicitaciones por su servicio. Lo espero en el valle de Cocora para condecorarlo.'], [R, '(radio privada) Es una trampa. Ese valle está lleno de Halcones con uniformes prestados.'], [N, 'Palmas de cera entre la niebla. Hermosas. Y llenas de miras.']],
    choice: { who: R, text: 'Vargas espera que usted llegue al puente. ¿Qué hace?', opts: [
      { t: 'Voy por el camino largo, sin pelear si puedo.', hum: 4, mod: 'menos', note: 'Evité la emboscada de Vargas por el camino largo.' },
      { t: 'Que vengan. Grabo todo con la cámara del casco.', honor: 4, mod: 'alerta', note: 'Me dejé emboscar para grabar a los Halcones.' }] },
    outro: [[R, 'Si sigues vivo es porque Vargas tiene miedo. Desde hoy eres “desertor” en los papeles. Bienvenido a la clandestinidad, cabo.']] },
  RIS: { title: 'Bajo el Viaducto', obj: { type: 'eliminar' }, e: ['CartelDelNorte', 14, ['sicario', 'fusilero', 'escopetero', 'ametrallador']], allies: 1, civ: 3,
    brief: [[R, 'Una célula del Cartel cobra vacunas bajo el viaducto de Pereira. Sus celulares conectan con El Patrón.'], [R, 'Sin uniforme y sin apoyo oficial. Solo nosotros.'], [PE, 'Me fui con ustedes, mi capitana. Si me van a echar, que sea por algo bueno.']],
    choice: { who: PE, text: 'Los comerciantes ofrecen plata por limpiar el barrio.', opts: [
      { t: 'No cobramos por hacer nuestro trabajo.', hum: 4, honor: 5, fac: { Civiles: 8 }, note: 'Rechacé el pago de los comerciantes.' },
      { t: 'Acepto. Estamos sin sueldo y sin apoyo.', honor: -6, fac: { Civiles: -4 }, mod: 'municion', note: 'Acepté el dinero de los comerciantes.' }] },
    outro: [[P, '(celular) Soldadito {nombre}... soy Aurelio. Usted me cae bien. Venga a Medellín, hablemos como gente decente.']] },
  CAL: { title: 'Entre Nevados', obj: { type: 'recuperar', n: 4 }, e: ['FrenteAmazonico', 12, ['fusilero', 'ametrallador', 'francotirador']], allies: 2,
    brief: [[R, 'Un avión con medicinas robadas a la ONG de Inés cayó en el páramo. El Frente Amazónico ya va por las cajas.'], [A, '(radio interceptada) Muchachos: cajas primero, soldados después.'], [PE, 'Mi capitana, aquí hace un frío que ni las culebras.']],
    choice: { who: R, text: 'Podemos negociar con el Frente: las medicinas son para todos.', opts: [
      { t: 'Intentemos hablar antes de disparar.', hum: 6, honor: 2, fac: { FrenteAmazonico: 6 }, mod: 'menos', note: 'Intenté negociar con el Frente las medicinas.' },
      { t: 'No se negocia con la guerrilla.', honor: 4, fac: { FrenteAmazonico: -6, FuerzaNacional: 4 }, mod: 'municion', note: 'Me negué a negociar con el Frente.' }] },
    outro: [[A, '(radio) Soldado... soy Araña. Usted tiene algo de mi gente: un muchacho, Marcos. Y yo sé dónde está la hermana del que usted busca. Hablemos en Medellín.']] },
  ANT: { title: 'La Casa del Patrón', obj: { type: 'jefe', boss: 'los escoltas de El Patrón' }, e: ['CartelDelNorte', 16, ['sicario', 'sicario', 'fusilero', 'escopetero', 'ametrallador']], civ: 4, allies: 0, boss: { name: 'Jefe de escoltas “Tornillo”', type: 'escopetero', hp: 520 },
    brief: [[P, 'Siéntese, soldado. ¿Aguardientico? Usted y yo queremos lo mismo: ver caer a Vargas.'], [P, 'Vargas me robó. Le doy todas las pruebas contra él... si usted olvida mi nombre en el informe.'], [P, 'La muchacha Ríos ya no está aquí. Salcedo se la llevó a Córdoba.']],
    choice: { who: P, text: '¿Trato hecho?', opts: [
      { t: 'Acepto las pruebas. Y su nombre también va al informe.', honor: 8, hum: 2, fac: { CartelDelNorte: -15 }, note: 'Rechacé el trato de El Patrón.' },
      { t: 'Trato hecho, Don Aurelio.', honor: -10, fac: { CartelDelNorte: 20, FuerzaNacional: -6 }, mod: 'menos', note: 'Acepté el trato de El Patrón.' }] },
    outro: [[P, 'Terco como todos los soldados honrados. Por eso los entierran jóvenes. Salga por la puerta de atrás... si puede.']] },
  COR: { title: 'La Hacienda del Sinú', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 15, ['fusilero', 'escopetero', 'ametrallador', 'francotirador']], allies: 2, civ: 2,
    brief: [[R, 'La hacienda de Salcedo a orillas del Sinú. Ahí llegaron los fusiles de aquel convoy.'], [PE, 'Veo cuatro campesinos amarrados en el corral. A Lucía no la veo.'], [R, 'Los sacamos a todos y nos llevamos las pruebas.']],
    choice: { who: R, text: 'Podríamos llamar a la Fiscalía y esperar. O entrar ya.', opts: [
      { t: 'Llamemos a la Fiscalía y entramos con ellos al terminar.', honor: 6, fac: { FuerzaNacional: 6 }, mod: 'alerta', note: 'Llamé a la Fiscalía antes del asalto.' },
      { t: 'Entramos ya. Esa gente no aguanta otra noche.', hum: 6, mod: 'menos', note: 'Entré de inmediato para salvar a los campesinos.' }] },
    outro: [[N, 'Un capataz liberado: “La muchacha la movieron a los Llanos, al Meta. Salcedo y un coronel se reúnen junto al río rojo”.']] },
  MET: { title: 'El Río de Cinco Colores', obj: { type: 'eliminar' }, e: ['Halcones', 15, ['fusilero', 'fusilero', 'ametrallador', 'francotirador']], allies: 3, unlock: 'm4a1',
    brief: [[R, 'Vargas y Salcedo se reúnen junto a Caño Cristales. Fuerzas especiales leales a la Fiscalía nos apoyan.'], [R, 'Si los capturamos juntos, el caso queda sellado.'], [PE, 'Qué belleza de río, mi cabo. Lástima que hoy vamos a ensuciarlo.']],
    choice: { who: R, text: 'Hay guardias de Vargas que son soldados engañados. ¿Qué hacemos con ellos?', opts: [
      { t: 'Que se rindan. Son de los nuestros.', hum: 6, honor: 4, fac: { FuerzaNacional: 10 }, mod: 'aliado', note: 'Ofrecí rendición a los soldados engañados por Vargas.' },
      { t: 'El que dispare contra nosotros es enemigo.', honor: 2, mod: 'municion', note: 'Traté a todos los guardias de Vargas como enemigos.' }] },
    outro: [[R, 'Vargas escapó otra vez. Pero tenemos el contrato: tierras de desplazados en Casanare y Arauca para una empresa de Vélez.']] },
  CAS: { title: 'Oro Negro', obj: { type: 'sabotaje', n: 3 }, e: ['CartelDelNorte', 15, ['fusilero', 'sicario', 'ametrallador']], allies: 2, civ: 2,
    brief: [[R, 'El Cartel roba combustible del oleoducto para sus laboratorios. Tres válvulas ilegales.'], [PE, 'Huele a gasolina. Nadie fume, por favor, que quiero conocer el mar.'], [R, 'Ciérrelas sin incendiar el Llano.']],
    choice: { who: R, text: 'Los trabajadores de las válvulas son campesinos endeudados.', opts: [
      { t: 'Avisémosles para que se vayan.', hum: 6, fac: { Civiles: 6 }, mod: 'alerta', note: 'Avisé a los trabajadores endeudados.' },
      { t: 'Los capturamos: pueden declarar.', honor: 4, mod: 'menos', note: 'Capturé a los trabajadores como testigos.' }] },
    outro: [[N, 'En la oficina del Cartel: un mapa con un punto en Arauca, en la frontera. “Entrega Ríos”.']] },
  ARA: { title: 'La Frontera Caliente', obj: { type: 'eliminar' }, e: ['CartelDelNorte', 10, ['sicario', 'fusilero', 'ametrallador']], e2: ['FrenteAmazonico', 10, ['fusilero', 'escopetero', 'ametrallador']], allies: 3, unlock: 'm60',
    brief: [[N, 'En la frontera, el Cartel y el Frente Amazónico se disputan un cargamento y una prisionera.'], [PE, 'Se están matando entre ellos, mi capitana.'], [R, 'Y cuando se cansen, entramos nosotros.']],
    choice: { who: R, text: 'Araña ofrece por radio una tregua de una hora para sacar a la prisionera.', opts: [
      { t: 'Aceptamos. Primero la vida de la muchacha.', hum: 6, fac: { FrenteAmazonico: 8 }, mod: 'menos', note: 'Acepté una tregua con Araña para salvar a la prisionera.' },
      { t: 'No hay treguas con la guerrilla.', honor: 3, fac: { FrenteAmazonico: -6 }, note: 'Rechacé la tregua de Araña.' }] },
    outro: [[N, 'La celda está vacía. En la pared, rayado: “L.R. — mar”.'], [A, '(radio) Se la llevaron a la costa, soldado. Esta vez no fui yo.']] },
  VID: { title: 'La Avioneta del Senador', obj: { type: 'recuperar', n: 4 }, e: ['Halcones', 14, ['fusilero', 'francotirador', 'ametrallador']], allies: 2,
    brief: [[R, 'Una avioneta de Vélez cayó en el Tuparro con documentos de la compra de tierras.'], [R, 'Los Halcones ya están allá. Cuatro cajas.'], [T, '(radio) Cuiden las piedras sagradas, muchachos.']],
    choice: { who: R, text: 'Cuando las tengamos, ¿a quién se las damos?', opts: [
      { t: 'A la Fiscalía y a la Comisión de la Verdad.', hum: 6, honor: 4, fac: { Civiles: 8 }, note: 'Decidí que las pruebas irían a la Fiscalía y a la Comisión.' },
      { t: 'Al alto mando. Que el Ejército limpie su casa.', honor: 4, fac: { FuerzaNacional: 10 }, note: 'Decidí entregar las pruebas al alto mando.' }] },
    outro: [[N, 'Los papeles son claros: Vélez financia a los Halcones para sabotear la paz y quedarse con millones de hectáreas.']] },
  SUC: { title: 'Líderes Sociales', obj: { type: 'rescatar', n: 4 }, e: ['Halcones', 15, ['fusilero', 'escopetero', 'ametrallador']], allies: 2, civ: 3,
    brief: [[D, 'Los Halcones tienen a cuatro líderes sociales en una finca. Los van a desaparecer esta noche.'], [R, 'No esta noche.'], [PE, 'Mi capitana, uno de ellos es el que denunció a nuestro batallón por un falso positivo.']],
    choice: { who: PE, text: '¿Lo sacamos igual?', opts: [
      { t: 'Claro que sí. Y lo protegemos para que declare.', hum: 8, honor: 6, fac: { Civiles: 8, FuerzaNacional: -4 }, note: 'Rescaté también al líder que denunció al batallón.' },
      { t: 'Lo sacamos, pero que no hable del batallón.', honor: -4, fac: { FuerzaNacional: 4 }, mod: 'menos', note: 'Le pedí al líder callar lo del batallón.' }] },
    outro: [[N, 'El líder te da la mano: “Usted no es como los otros”. Y agrega: “A la muchacha la embarcaron en Cartagena”.']] },
  BOL: { title: 'El Puerto', obj: { type: 'recuperar', n: 3 }, e: ['CartelDelNorte', 16, ['sicario', 'fusilero', 'escopetero', 'ametrallador']], allies: 1, civ: 4, unlock: 'rpg7',
    brief: [[R, 'Manifiestos de carga del Cartel en tres oficinas del puerto. Ahí está el lavado de dinero.'], [N, 'Murallas color miel, balcones de colores y buganvilias. Y contenedores llenos de lo que no se ve.'], [P, '(llamada) Soldadito, en Cartagena no lo puedo proteger. Aquí mandan los de Vélez.']],
    choice: { who: P, text: 'Le cambio un lanzacohetes por no tocar mi contenedor.', opts: [
      { t: 'Su contenedor también va al informe.', honor: 6, fac: { CartelDelNorte: -10, Civiles: 4 }, note: 'Rechacé el soborno de El Patrón en Cartagena.' },
      { t: 'Trato hecho.', honor: -6, fac: { CartelDelNorte: 10 }, mod: 'municion', note: 'Hice un trato con El Patrón en Cartagena.' }] },
    outro: [[N, 'Los manifiestos muestran un yate, “Esperanza”, rumbo a San Andrés. Pasajera: Lucía Ríos.']] },
  ATL: { title: 'Carnaval de Pólvora', obj: { type: 'eliminar' }, e: ['Halcones', 14, ['sicario', 'fusilero', 'escopetero']], allies: 2, civ: 8,
    brief: [[R, 'Un comando de Halcones disfrazado en el Carnaval quiere matar a un fiscal que investiga a Vélez.'], [PE, '¡Marimondas, mi capitana! Si salgo vivo me disfrazo de marimonda.'], [R, 'Cuidado: miles de civiles. Cada bala cuenta.']],
    choice: { who: R, text: '¿Evacuamos la calle o seguimos encubiertos?', opts: [
      { t: 'Evacuar. Las vidas primero.', hum: 8, fac: { Civiles: 6 }, mod: 'alerta', note: 'Ordené evacuar el Carnaval.' },
      { t: 'Encubiertos. Si nos ven, el fiscal muere.', honor: 3, mod: 'menos', note: 'Peleé encubierto entre la multitud.' }] },
    outro: [[N, 'El fiscal sobrevive y entrega una pista: Vélez guarda testigos en una casa de la Sierra Nevada.']] },
  MAG: { title: 'La Sierra Nevada', obj: { type: 'rescatar', n: 3 }, e: ['Halcones', 15, ['fusilero', 'francotirador', 'ametrallador', 'escopetero']], allies: 1, civ: 2,
    brief: [[N, 'Terrazas de piedra, ríos fríos y bosque de niebla. El corazón del mundo, dicen sus pueblos.'], [N, 'Un mamo te detiene: “Aquí no se derrama sangre sin pagar el precio”.'], [R, 'Venimos por tres testigos, abuelo. Nada más.']],
    choice: { who: N, text: 'El mamo pide dejar las armas pesadas fuera de la tierra sagrada.', opts: [
      { t: 'Respetamos su tierra.', hum: 6, fac: { Civiles: 8 }, mod: 'menos', note: 'Respeté la tierra sagrada de la Sierra.' },
      { t: 'Lo siento, abuelo. No podemos.', honor: 2, fac: { Civiles: -6 }, mod: 'municion', note: 'Entré armado a la tierra sagrada.' }] },
    outro: [[N, 'Un testigo es el piloto del yate: “La muchacha no fue a San Andrés: fue un señuelo. Pero en la isla está el libro contable de Vélez”.']] },
  CES: { title: 'Tierra de Acordeones', obj: { type: 'sabotaje', n: 3 }, e: ['Halcones', 16, ['fusilero', 'ametrallador', 'escopetero', 'francotirador']], allies: 2, civ: 3,
    brief: [[PE, '¡Festival vallenato, mi cabo! Hasta la guerra se detiene por un acordeón.'], [R, 'Los Halcones no. Tres camiones con armas para el golpe en Bogotá.'], [PE, 'Pues esos camiones no llegan a Bogotá.']],
    choice: { who: PE, text: 'Mi cabo, cuando esto acabe, ¿me acompaña a ver a mi mamá en Boyacá?', opts: [
      { t: 'Hecho, Pecas. Le llevo almojábanas.', hum: 6, mod: 'aliado', note: 'Le prometí a Pecas visitar a su mamá.' },
      { t: 'Concéntrese. Primero sobrevivir.', honor: 4, mod: 'municion', note: 'Le pedí a Pecas concentrarse.' }] },
    outro: [[N, 'Los camiones arden. Pecas toca un acordeón abandonado, desafinado, y por un momento todos se ríen.']] },
  LAG: { title: 'El Viento de la Guajira', obj: { type: 'extraccion' }, e: ['CartelDelNorte', 17, ['sicario', 'fusilero', 'ametrallador', 'francotirador']], allies: 1, civ: 2,
    brief: [[N, 'Dunas, molinos de viento y el mar más azul que has visto. Tierra wayuu.'], [R, 'Una lancha de la Armada nos espera en el Cabo de la Vela para ir a San Andrés.'], [N, 'Una tejedora wayuu: “El viento ve todo, alijuna. Cuídate de él”.']],
    choice: { who: N, text: 'La tejedora ofrece un camino escondido si compartes tu agua.', opts: [
      { t: 'Le doy mi agua. Gracias, señora.', hum: 6, fac: { Civiles: 6 }, mod: 'menos', note: 'Compartí mi agua con una tejedora wayuu.' },
      { t: 'Necesito el agua. Vamos por la trocha.', honor: 2, mod: 'municion', note: 'Seguí por el desierto sin ayuda.' }] },
    outro: [[N, 'La lancha arranca hacia el norte. Atrás, el Pilón de Azúcar se tiñe de naranja.']] },
  SAP: { title: 'El Mar de Siete Colores', obj: { type: 'jefe', boss: 'el contador “Gringo” Lemaitre' }, e: ['CartelDelNorte', 14, ['sicario', 'sicario', 'fusilero', 'escopetero']], allies: 1, civ: 4, boss: { name: 'Contador “Gringo” Lemaitre', type: 'ametrallador', hp: 600 },
    brief: [[N, 'Agua de siete azules, música kriol y un yate de lujo en el muelle.'], [R, 'El contador de Vélez guarda el libro contable en su villa. Sabe dónde está Lucía.'], [PE, 'Mi capitana, ¿se puede ser soldado y turista al mismo tiempo?']],
    choice: { who: N, text: 'El contador ofrece una fortuna en dólares por tu silencio.', opts: [
      { t: 'Guárdese su plata.', honor: 6, hum: 2, fac: { CartelDelNorte: -8 }, note: 'Rechacé el soborno del contador.' },
      { t: 'Acepto la plata... y el libro también.', honor: -10, fac: { CartelDelNorte: 12 }, mod: 'municion', note: 'Acepté el soborno del contador.' }] },
    outro: [[N, 'El libro tiene todo. Y una nota: “Testigo L. Ríos — base Guatavita. Eliminar tras la firma”.']] },
  NSA: { title: 'El Puente de la Frontera', obj: { type: 'eliminar' }, e: ['Halcones', 18, ['fusilero', 'escopetero', 'ametrallador', 'francotirador', 'sicario']], allies: 3, civ: 4,
    brief: [[O, '¡{nombre}! Volví. Me sacaron de Bogotá por hacer preguntas. Los Halcones se reagrupan en Cúcuta.'], [R, 'Sargento Ortega, bienvenido a la unidad de los “desertores”.'], [O, 'Es un honor desertar con gente decente.']],
    choice: { who: O, text: 'Algunos soldados del batallón de Vargas quieren pasarse a nuestro lado.', opts: [
      { t: 'Que vengan. Necesitamos a cada soldado honesto.', honor: 4, fac: { FuerzaNacional: 8 }, mod: 'aliado', note: 'Acepté a los soldados que dejaron a Vargas.' },
      { t: 'No confío. Pueden ser espías.', honor: 2, mod: 'municion', note: 'Rechacé a los soldados de Vargas por desconfianza.' }] },
    outro: [[O, 'Mañana, Santander. El cañón es el único camino que Vargas no vigila.']] },
  SAN: { title: 'El Cañón del Chicamocha', obj: { type: 'extraccion' }, e: ['Halcones', 17, ['fusilero', 'francotirador', 'ametrallador']], e2: ['FrenteAmazonico', 6, ['fusilero']], allies: 2,
    brief: [[N, 'Kilómetros de roca dorada cayendo hacia el río. Un error y no hay regreso.'], [V, '(radio) Cabo {nombre}, entrégueme el libro y le devuelvo su carrera.'], [R, '(radio) No le crea. Vargas ya no tiene nada que perder.']],
    choice: { who: V, text: '¿Qué me responde, soldado?', opts: [
      { t: 'Le respondo en el juicio, mi coronel.', honor: 6, fac: { FuerzaNacional: 4 }, mod: 'alerta', note: 'Desafié a Vargas por radio.' },
      { t: '(silencio de radio y avanzar)', honor: 1, mod: 'menos', note: 'Ignoré a Vargas y avancé en silencio.' }] },
    outro: [[R, 'Vargas se atrincheró en el Puente de Boyacá. Quiere cerrarnos el paso a Bogotá.']] },
  BOY: { title: 'El Puente de Boyacá', obj: { type: 'jefe', boss: 'el Coronel Vargas' }, e: ['Halcones', 16, ['fusilero', 'ametrallador', 'francotirador', 'escopetero']], allies: 3, boss: { name: 'Coronel Vargas', type: 'fusilero', hp: 650, char: 'coronel_vargas' },
    brief: [[N, 'Niebla sobre el páramo y un puente de piedra donde se ganó la independencia.'], [V, 'Aquí nació la patria, cabo {nombre}. Y aquí se muere su carrera.'], [O, 'No, mi coronel. Aquí se acaba la suya.']],
    choice: { who: R, text: 'Si capturamos a Vargas vivo, declara contra Vélez.', opts: [
      { t: 'Vivo. Que lo juzgue un tribunal.', hum: 6, honor: 6, fac: { FuerzaNacional: 10 }, note: 'Decidí entregar a Vargas a la justicia.' },
      { t: 'Vargas mandó a matar soldados. Se acaba hoy.', hum: -6, fac: { FuerzaNacional: -4 }, mod: 'municion', note: 'Fui a matar a Vargas.' }] },
    outro: [[V, '(herido) Vélez... me va a matar igual... La muchacha está en Guatavita... con Salcedo. Corran.']] },
  CUN: { title: 'La Laguna Sagrada', obj: { type: 'rescatar', n: 1 }, e: ['Halcones', 18, ['fusilero', 'escopetero', 'ametrallador', 'francotirador']], allies: 2, rescueLucia: true, boss: { name: 'Buitre Salcedo', type: 'escopetero', hp: 700, char: 'buitre_salcedo' },
    brief: [[N, 'La laguna de Guatavita, redonda como un espejo negro bajo la lluvia.'], [B, '(megáfono) ¡Soldadito {nombre}! La testigo está aquí. Venga por ella.'], [PE, 'Mi cabo... vamos juntos. Como siempre.']],
    choice: { who: PE, text: 'Si algo sale mal, ¿a quién salvo primero, a la muchacha o a usted?', opts: [
      { t: 'A Lucía. Ella es la verdad de todo esto.', hum: 6, honor: 4, mod: 'aliado', note: 'Le pedí a Pecas salvar primero a Lucía.' },
      { t: 'Nadie se queda atrás.', honor: 6, mod: 'botiquin', note: 'Prometí que nadie se quedaba atrás.' }] },
    outro: [[L, '¿Usted es {nombre}, el soldado que me buscaba? Yo vi al Senador en la finca, dando la orden de quemar todo.'], [C, 'Ya pasó, Lucía. Ahora lo va a saber todo el país.']] },
  DC: { title: 'La Capital Gris', obj: { type: 'jefe', boss: 'la guardia del Senador Vélez' }, e: ['Halcones', 20, ['fusilero', 'escopetero', 'ametrallador', 'francotirador', 'sicario']], allies: 3, civ: 5, heli: true, final: true, boss: { name: 'Senador Vélez (guardia blindada)', type: 'ametrallador', hp: 900, char: 'senador_velez' },
    brief: [[N, 'Bogotá. Lluvia fría y la mesa de paz instalada en el centro.'], [R, 'Tenemos el libro, los documentos, a Lucía y a Vargas detenido. Usted decide cómo termina esto, {nombre}.'], [S, '(televisión) “Colombia merece paz. Y yo la voy a firmar.”'], [O, 'Su guardia privada y un helicóptero de los Halcones cubren el edificio.']],
    choice: { who: N, text: 'Antes de entrar, todos te miran: Ortega, Restrepo, Pecas, Lucía. Tu celular suena: es El Patrón.', opts: [
      { t: 'Llevar a Lucía y las pruebas a la mesa de paz, ante el país.', hum: 15, honor: 10, fac: { Civiles: 15 }, final: 'sold_verdad', note: 'Elegí llevar la verdad a la mesa de paz.' },
      { t: 'Entregar todo al alto mando y a la Fiscalía, sin cámaras.', honor: 12, fac: { FuerzaNacional: 25 }, final: 'sold_uniforme', note: 'Elegí la justicia institucional.' },
      { t: 'Vélez mandó a matar a mis compañeros. Justicia propia.', hum: -12, honor: -4, final: 'sold_venganza', note: 'Elegí la venganza.' },
      { t: 'Contestar a El Patrón: el libro vale una fortuna.', honor: -15, fac: { CartelDelNorte: 30 }, final: 'sold_precio', note: 'Elegí venderme a El Patrón.' }] },
    outro: [[N, 'El helicóptero cae envuelto en humo sobre los cerros. Vélez, rodeado, ya no tiene a dónde huir.']] },
};

export const ENDINGS_SOLDADO = {
  sold_verdad: { name: 'La Verdad del Uniforme', tone: 'Esperanzador', color: '#e0b52c', test: (s) => s.hum >= 60 && s.honor >= 50,
    text: ['Lucía declara frente a las cámaras. Detrás de ella, un soldado de uniforme sostiene el libro contable. Vélez sale esposado entre la lluvia.', 'Te dan de baja por insubordinación. Una semana después, la Comisión de la Verdad te pide declarar. Cientos de soldados te escriben: “Gracias por recordarnos para qué juramos”.', 'Pecas visita a su mamá en Boyacá, con almojábanas. El Sargento Ortega por fin recibe su ascenso, ya retirado.', 'Tú vuelves al Caquetá, a la finca de Lucía, a ayudar a sembrar. Ya no llevas fusil. Sigues siendo soldado.'] },
  sold_uniforme: { name: 'El Uniforme Limpio', tone: 'Institucional, agridulce', color: '#3d6fb0', test: (s) => s.fac.FuerzaNacional >= 65 && s.honor >= 45,
    text: ['Entregas todo al alto mando. Vélez cae en un juicio a puerta cerrada; la mitad de la verdad nunca se publica.', 'La Capitana Restrepo es ascendida a coronel y te nombra su segundo. El batallón de Vargas se disuelve en silencio.', 'Hay orden. También hay archivos clasificados por cincuenta años. Lucía vive protegida, lejos, con otro nombre.', 'Cada noviembre recibes una carta sin remitente: “Gracias, soldado. Pero el país merecía saberlo todo”.'] },
  sold_venganza: { name: 'Fuego Amigo', tone: 'Trágico', color: '#a83a3a', test: (s) => s.hum < 55,
    text: ['Vélez cae en las escalinatas del Capitolio, frente a las cámaras. El país entero lo ve. La mesa de paz se rompe esa misma noche.', 'Te juzga un consejo de guerra. Restrepo declara a tu favor; no alcanza.', 'Desde la cárcel ves en la televisión cómo los Halcones cambian de nombre y vuelven a los Llanos.', 'Pecas te visita cada mes. Nunca te reprocha nada. Eso es lo que más duele.'] },
  sold_precio: { name: 'El Precio', tone: 'Oscuro, corrupto', color: '#c43b3b', test: (s) => s.fac.CartelDelNorte >= 50 && s.honor < 45,
    text: ['Con el libro en tus manos, Vélez se arrodilla. Y El Patrón sonríe: ahora el Senador trabaja para ustedes.', 'Te ascienden rápido: alguien paga cada ascenso. Tienes escoltas, fincas y amigos que no te miran a los ojos.', 'Restrepo te arresta cinco años después. Ortega se niega a saludarte en el juicio.', 'En la celda, recuerdas al muchacho que se enlistó para proteger a la gente. No sabes en qué momento lo perdiste.'] },
  sold_ceniza: { name: 'Soldado Desconocido', tone: 'Nihilista', color: '#888888', test: () => true,
    text: ['Nadie te cree. El Ejército te llama desertor; el Cartel te pone precio; los Halcones te buscan.', 'Las pruebas desaparecen en un incendio de un archivo. Vélez da otro discurso sobre la paz.', 'Te encuentran en una trocha del Caquetá, cerca de la finca donde empezó todo.', 'Lucía sobrevive y cuenta la historia. En su historia eres el soldado que la buscó cuando nadie más lo hizo.'] },
};

// Niveles según el rol: misma geografía; misiones, enemigos y diálogos según el bando
export function levelsFor(role = 'guerrillero') {
  if (role !== 'soldado') return LEVELS;
  return LEVELS.map(L => {
    const S = SOLDIER[L.id]; if (!S) return L;
    const m = { ...L, ...S };
    if (!('e2' in S)) delete m.e2;
    if (!('boss' in S)) delete m.boss;
    if (!('heli' in S)) delete m.heli;
    if (!('rescueLucia' in S)) delete m.rescueLucia;
    if (!('unlock' in S)) delete m.unlock;
    if (!('tutorial' in S)) delete m.tutorial;
    if (!('final' in S)) delete m.final;
    if (S.civ === undefined) m.civ = L.civ;
    return m;
  });
}
export function endingsFor(role) { return role === 'soldado' ? ENDINGS_SOLDADO : ENDINGS; }
export const ENDING_ORDER_SOLDADO = ['sold_verdad', 'sold_uniforme', 'sold_venganza', 'sold_precio', 'sold_ceniza'];

// Municipios marcados por el conflicto armado: el caserío principal de cada nivel lleva su nombre
// y, cuando aplica, una placa en memoria de las víctimas.
export const MUNICIPIOS = {
  PUT: ['Puerto Leguízamo', 'A los soldados y a las familias de la toma de la base de Las Delicias (1996).'],
  CAQ: ['Cartagena del Chairá', 'A las víctimas de El Billar (1998) y de la guerra en el Caguán.'],
  GUV: ['Miraflores', 'A las víctimas de la toma de Miraflores (1998).'],
  VAU: ['Mitú', 'A los policías, militares y civiles de la toma de Mitú (1998).'],
  AMA: ['Puerto Nariño', null], GUA: ['Barrancominas', null], VID: ['Cumaribo', null],
  MET: ['Mapiripán', 'A las víctimas de la masacre de Mapiripán (1997).'],
  CAU: ['Toribío', 'A las víctimas de los ataques a Toribío y a la resistencia del pueblo nasa.'],
  NAR: ['Barbacoas', null],
  CHO: ['Bojayá', 'A las víctimas de la masacre de Bojayá, 2 de mayo de 2002.'],
  ANT: ['Granada', 'A las víctimas de la masacre de noviembre y de la toma de diciembre de 2000.'],
  BOL: ['El Carmen de Bolívar', 'A las víctimas de la masacre de El Salado (2000).'],
  SUC: ['Ovejas', 'A las víctimas de la masacre de Chengue (2001).'],
  COR: ['Tierralta', null],
  NSA: ['Tibú', 'A las víctimas de la masacre de La Gabarra (1999).'],
  ARA: ['Saravena', null], CAS: ['Hato Corozal', null],
  TOL: ['Planadas', 'Marquetalia, donde en 1964 empezó la guerra con las FARC.'],
  HUI: ['Algeciras', null], CUN: ['La Palma', null], BOY: ['Otanche', null],
  SAN: ['Barrancabermeja', 'A las víctimas de la masacre del 16 de mayo de 1998.'],
  VAC: ['Trujillo', 'A las víctimas de la masacre de Trujillo (1986–1994).'],
  RIS: ['Mistrató', null], CAL: ['Samaná', null], QUI: ['Génova', null],
  CES: ['Pueblo Bello', null], MAG: ['Ciénaga', null], LAG: ['Uribia', null], ATL: ['Sabanalarga', null],
};
