// Exporta los datos de diseño del juego web a JSON para el proyecto Unity (StreamingAssets).
// Uso: node tools/export-unity-data.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { FACTIONS, START_FACTIONS, CHARACTERS, WEAPONS, START_WEAPONS, GRENADES, DIFFICULTIES, BIOMES, LEVELS, ENDINGS, ENDING_ORDER, CHAPTERS, ENEMY_TYPES, OPERATIONS, OP_FACTIONS, ROLES, levelsFor, ENDINGS_SOLDADO, ENDING_ORDER_SOLDADO, MUNICIPIOS } from '../src/data.js';
import { GEO } from '../src/geo.js';

const out = new URL('../../Assets/StreamingAssets/Data/Campaign/', import.meta.url);
mkdirSync(out, { recursive: true });
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const conv = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && /color|skin|top|pants|hair|hatColor|vest|sky|fog|grass/i.test(k) && Number.isInteger(v) && v > 255) ? hex(v) : v));
const save = (name, data) => { writeFileSync(new URL(name, out), JSON.stringify(conv(data), null, 2) + '\n'); console.log('✔', name); };

const REQ = {
  la_paz_imperfecta: 'Elegir la mesa de paz en Bogotá con Humanidad ≥ 60 y Honor ≥ 50',
  el_hombre_del_estado: 'Elegir al Estado en Bogotá con Fuerza Nacional ≥ 60 y Honor ≥ 45',
  la_selva_lo_reclamo: 'Elegir la justicia del Frente con Frente Amazónico ≥ 65 y Humanidad < 60',
  el_senor_del_norte: 'Elegir a El Patrón con Cartel del Norte ≥ 55 y Honor < 45',
  la_ceniza: 'Cualquier elección final cuyos requisitos no se cumplan',
};
save('factions.json', { factions: FACTIONS, start_reputation: START_FACTIONS });
save('characters.json', { characters: CHARACTERS });
save('weapons_campaign.json', { start_weapons: START_WEAPONS, weapons: WEAPONS, grenades: GRENADES, enemy_types: ENEMY_TYPES });
save('difficulty.json', { difficulties: DIFFICULTIES });
save('biomes.json', { biomes: BIOMES });
save('chapters.json', { chapters: CHAPTERS });
save('operations.json', { note: 'Operaciones históricas del conflicto armado: fichas de memoria con fuentes; las jugables traen la configuración de la misión en game.', factions: OP_FACTIONS, operations: OPERATIONS });
save('levels.json', { note: 'Un nivel por departamento (32) + Bogotá D.C. en orden de campaña. brief/outro: [hablante, texto]. choice.opts: efectos en honor, hum (humanidad), fac (facciones) y mod (modificador de jugabilidad).', levels: LEVELS });
save('municipios.json', { note: 'Caserío principal de cada departamento: [nombre, texto de la placa de memoria o null].', municipios: MUNICIPIOS });
save('roles.json', { note: 'El jugador elige bando al crear su personaje. Cada rol tiene facciones iniciales, armas y campaña propias.', roles: ROLES });
save('levels_soldado.json', { note: 'Campaña del soldado: misma geografía, misiones, enemigos y diálogos propios.', levels: levelsFor('soldado') });
save('endings_soldado.json', { order: ENDING_ORDER_SOLDADO, endings: Object.fromEntries(Object.entries(ENDINGS_SOLDADO).map(([k, e]) => [k, { name: e.name, tone: e.tone, color: e.color, text: e.text }])) });
save('endings.json', { order: ENDING_ORDER, endings: Object.fromEntries(Object.entries(ENDINGS).map(([k, e]) => [k, { name: e.name, tone: e.tone, color: e.color, requirements: REQ[k], text: e.text }])) });
// geometría simplificada (lon, lat) de los departamentos — fuente: Natural Earth (dominio público)
const fc = { type: 'FeatureCollection', features: Object.entries(GEO).map(([code, rings]) => ({ type: 'Feature', properties: { code, level: LEVELS.find(l => l.id === code)?.dept }, geometry: { type: 'MultiPolygon', coordinates: rings.map(r => [[...r, r[0]]]) } })) };
writeFileSync(new URL('colombia_departamentos.geojson', out), JSON.stringify(fc)); console.log('✔ colombia_departamentos.geojson');
