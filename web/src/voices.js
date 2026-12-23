// Voces: diálogos doblados (archivos mp3 generados con TTS neuronal) y gritos de combate.
// Clave de cada línea = hash(hablante|texto original); assets/voz/index.json la relaciona con su archivo.
export function voiceKey(spk, text) {
  let h = 0x811c9dc5; const s = spk + '|' + text;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
// Gritos de combate por grupo de voz
export const BARKS = {
  ejercito: {
    ayuda: ['¡Médico! ¡Necesito un médico!', '¡Ayúdenme, me estoy desangrando!', 'No me deje morir, por favor.'],
    gracias: ['Gracias... gracias, hermano.', 'Dios se lo pague.'],
    contacto: ['¡Contacto al frente!', '¡Enemigo a la vista!', '¡Allá están, allá!', '¡Fuego, fuego!'],
    recarga: ['¡Recargando!', '¡Cúbranme, recargo!'],
    granada: ['¡Granada!', '¡Al suelo, granada!'],
    herido: ['¡Me dieron!', '¡Ay, mi pierna!', '¡Estoy herido!'],
    rendirse: ['¡No dispare, me rindo!', '¡Está bien, me entrego!'],
    baja: ['¡Hombre abajo!', '¡Cayó uno!'],
    buscar: ['Algo se movió por allá.', 'Revisen ese sector.'],
  },
  guerrilla: {
    ayuda: ['¡Camarada, ayúdeme!', '¡Me estoy desangrando!', 'Por favor... no me deje aquí.'],
    gracias: ['Gracias... no se me olvida.', 'Usted no es como dicen.'],
    contacto: ['¡Ahí vienen los chulos!', '¡Plomo, muchachos!', '¡Contacto, contacto!', '¡Por allá, camaradas!'],
    recarga: ['¡Recargo, compa!', '¡Cúbrame, que recargo!'],
    granada: ['¡Granada, abran!', '¡Cuidado, granada!'],
    herido: ['¡Me pegaron!', '¡Ay, Dios!', '¡Estoy herido, camarada!'],
    rendirse: ['¡No dispare! ¡Me rindo!', '¡Me entrego, no me mate!'],
    baja: ['¡Mataron a uno de los nuestros!', '¡Cayó un compañero!'],
    buscar: ['¿Quién anda ahí?', 'Ojo, que algo se movió.'],
  },
  paramilitar: {
    ayuda: ['¡Ayúdeme, hermano!', '¡Me voy a morir, ayúdeme!'],
    gracias: ['Gracias, hermano... gracias.'],
    contacto: ['¡Allá, allá, dele!', '¡Quiubo, plomo con esos!', '¡Ahí está el man!'],
    recarga: ['¡Recargando, cúbrame!', '¡Me quedé sin tiros!'],
    granada: ['¡Granada, pilas!', '¡Agáchese, granada!'],
    herido: ['¡Me dieron, hermano!', '¡Ay, jueputa!'],
    rendirse: ['¡Ya, ya, me rindo!', '¡No me mate, patrón!'],
    baja: ['¡Le dieron al compa!', '¡Cayó el Mono!'],
    buscar: ['¿Quién es? ¡Salga!', 'Por aquí hay alguien.'],
  },
  sicario: {
    ayuda: ['¡Parce, ayúdeme, por favor!', '¡Me muero, parce!'],
    gracias: ['Gracias, parce... de verdad.'],
    contacto: ['¡Parce, ahí viene!', '¡Dele, dele!', '¡Llegó la ley, mijo!'],
    recarga: ['¡Recargo, parce!', '¡Pásenme un proveedor!'],
    granada: ['¡Uy, granada!', '¡Abran, abran!'],
    herido: ['¡Me dieron, parce!', '¡Ay, mamá!'],
    rendirse: ['¡Tranquilo, tranquilo, me rindo!', '¡No me mate, pelao!'],
    baja: ['¡Mataron al Flaco!', '¡Cayó uno, parce!'],
    buscar: ['¿Quién está ahí, parce?', 'Pilas, que algo suena.'],
  },
  policia: {
    ayuda: ['¡Agente herido, necesito ayuda!'],
    gracias: ['Gracias, compañero.'],
    contacto: ['¡Alto, Policía Nacional!', '¡Quieto ahí!'],
    recarga: ['¡Recargando!'], granada: ['¡Granada!'], herido: ['¡Agente herido!'], rendirse: ['¡Me rindo!'], baja: ['¡Compañero caído!'], buscar: ['¿Quién está ahí? ¡Identifíquese!'],
  },
  civil: {
    miedo: ['¡Ayuda! ¡Ayuda!', '¡No dispare, por favor!', '¡Corran, corran!', '¡Dios mío!', '¡Mis hijos, mis hijos!', '¡No, por favor!'],
    rescate: ['¡Gracias, gracias!', '¡Dios le pague, mijo!', 'Sáqueme de aquí, por favor.'],
  },
  // modo libre: lo que dice la gente según tu bando
  civil_g: { saludo: ['Buenas, compa. Aquí no queremos problemas.', 'Por aquí pasó el Ejército esta mañana. Tenga cuidado.', 'Mi muchacho se fue para el monte hace dos años... ¿usted no lo ha visto?', 'Aquí uno no ve, no oye y no habla, ¿me entiende?', 'Lleve agua, que la trocha está larga.'] },
  civil_s: { saludo: ['Buenos días, mi soldado.', 'Anoche vimos gente armada por la vereda de arriba.', 'Aquí la gente tiene miedo de hablar, ¿sabe?', 'Que Dios los acompañe, muchachos.', 'Ojalá esta vez sí se queden, que cuando se van vuelven los otros.'] },
  patrulla_g: { alto: ['¡Alto! ¡Suelte el arma y ponga las manos donde las vea!', '¡Quieto ahí! ¿Usted de dónde es? ¡Muestre la cédula!'] },
  patrulla_s: { saludo: ['¿Todo en orden, mi cabo?', 'Sin novedad en el sector.', 'Nos reportaron movimientos por el río.', 'Cuídese, que por aquí ponen minas.'] },
  radio_g: { radio: ['(radio) Camaradas, el Ejército entró por la quebrada. Muévanse al punto dos.', '(radio) Atención: avión fantasma sobrevolando. Apaguen todo.', '(radio) El comandante pide que nadie baje al pueblo hoy.', '(radio) Hay retén en la carretera. No pasen por ahí.'] },
  radio_s: { radio: ['(radio) Atención unidades: posible presencia de grupo armado en el sector norte.', '(radio) Base a patrulla: reporten novedad cada treinta minutos.', '(radio) Cuidado con campo minado cerca de la escuela.', '(radio) Se escucharon disparos hacia el río. Verifiquen.'] },
  jugador_g: { recarga: ['¡Recargando!'], granada: ['¡Granada!'], herido: ['¡Ah!'] },
  jugador_s: { recarga: ['¡Recargando!'], granada: ['¡Granada va!'], herido: ['¡Ah!'] },
};
