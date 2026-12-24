# Fuente de Assets/TEL/Resources/Datos/dialogos.json: órdenes, reportes y conversaciones con modismos regionales
import json
D = {}
D["regiones"] = {
 "ANT":"paisa","CAL":"paisa","RIS":"paisa","QUI":"paisa",
 "DC":"rolo","CUN":"rolo","BOY":"rolo",
 "SAN":"santandereano","NSA":"santandereano",
 "ATL":"costeno","BOL":"costeno","SUC":"costeno","COR":"costeno","CES":"costeno","MAG":"costeno","LAG":"costeno","SAP":"costeno",
 "VAC":"valluno","TOL":"opita","HUI":"opita","CAU":"caucano","NAR":"pastuso","CHO":"pacifico",
 "ARA":"llanero","CAS":"llanero","MET":"llanero","VID":"llanero",
 "AMA":"amazonico","CAQ":"amazonico","GUA":"amazonico","GUV":"amazonico","PUT":"amazonico","VAU":"amazonico"}
# familia de voz de cada región (la voz neuronal más cercana al acento)
D["familias"] = {"paisa":"co","rolo":"co","santandereano":"co","valluno":"co","opita":"co","caucano":"co","amazonico":"co",
 "costeno":"pa","pacifico":"do","llanero":"ve","pastuso":"ec"}
D["nombres"] = {"ejercito":"Soldado","policia":"Patrullero","guerrilla":"Guerrillero","paramilitar":"Paraco","sicario":"Sicario","civil":"Vecino"}
D["nombresM"] = {"ejercito":"Soldado","policia":"Patrullera","guerrilla":"Guerrillera","paramilitar":"Paraca","sicario":"Sicaria","civil":"Vecina"}
# ------------------------------------------------------------------ combate: órdenes y reportes entre compañeros
D["combate"] = {
 "ejercito": {
  "contacto": ["Contacto a las doce, como a cien metros. Al suelo y fuego de cobertura.", "Mi cabo, tengo movimiento en la línea de árboles, a la derecha.", "Hay contacto. Todos a cubierto y esperen orden."],
  "avance": ["Primera escuadra avanza, segunda cubre. Por saltos.", "Adelante hasta ese barranco y se me cubren.", "Sigan avanzando despacio, en línea, sin amontonarse."],
  "flanqueo": ["Rodríguez, se va con dos por la izquierda y los rodea.", "Los vamos a flanquear por la quebrada. Ustedes los mantienen ocupados.", "Abran el abanico, que nos están metiendo por el frente."],
  "cobertura": ["Fuego de cobertura, que voy a cruzar.", "Cúbranme, me muevo a la piedra.", "Los tengo fijados. Aprovechen y avancen."],
  "recarga": ["Cambio proveedor, cúbranme.", "Me quedé sin munición en el fusil, estoy cambiando.", "Proveedor vacío. Deme un segundo."],
  "herido": ["Me dieron en la pierna. Necesito al enfermero.", "Estoy herido, mi cabo. Todavía puedo disparar.", "Me pegaron en el hombro, no siento el brazo."],
  "baja": ["Tenemos un herido grave. Pidan la evacuación.", "Cayó Pérez. Saquémoslo de ahí.", "Hombre abajo. Enfermero, acá."],
  "perdido": ["Perdimos el contacto. Revisen esa zona con cuidado.", "Se nos escondieron. Nadie se adelanta solo.", "No los veo. Mantengan la posición y escuchen."],
  "despejado": ["Zona despejada. Den la novedad.", "Sin novedad por este lado, mi cabo.", "Despejado. Reagrupémonos y contemos la gente."],
  "apoyo": ["Recargue tranquilo, yo lo cubro.", "Lo tengo cubierto, cambie proveedor.", "Siga, yo vigilo este lado."],

  "alto": ["¡Alto! Ejército Nacional. Deje el arma en el suelo.", "Quieto ahí. Identifíquese, despacio."],
  "saludo": ["Sin novedad en el sector, mi cabo.", "Nos reportaron movimiento por el río.", "Cuídese, que por aquí han puesto minas."],
 },
 "policia": {
  "contacto": ["Central, tenemos personal armado disparando. Solicitamos apoyo.", "¡Policía Nacional! Bajen las armas.", "Atención, nos están disparando desde esa casa."],
  "avance": ["Avanzamos por la acera, pegados a la pared.", "Yo voy primero, ustedes me siguen a tres metros.", "Movámonos hasta la esquina y aseguramos."],
  "flanqueo": ["Compañero, dé la vuelta por la cuadra de atrás.", "Le cerramos la salida por el callejón.", "Ustedes por la izquierda, nosotros por el frente."],
  "cobertura": ["Le doy cobertura, muévase.", "Cúbrame que voy a la patrulla.", "Lo tengo, cruce ya."],
  "recarga": ["Estoy recargando, cúbrame.", "Me quedé sin tiros, cambio el cargador.", "Cargador vacío, un segundo."],
  "herido": ["Central, tenemos un uniformado herido.", "Me dieron, compañero. Estoy bien, sigo.", "Estoy herido. Necesito una ambulancia."],
  "baja": ["Uniformado caído. Central, envíen ambulancia ya.", "Le dieron a mi compañero. Acérquenme el botiquín.", "Tenemos un compañero caído."],
  "perdido": ["Central, perdimos de vista al sospechoso.", "Se fue por esa calle. Revisemos casa por casa.", "Nadie entra solo. Esperamos el apoyo."],
  "despejado": ["Central, la zona está asegurada.", "Despejado. Acordonen el sector.", "Todo controlado. Revisen a los heridos."],
  "apoyo": ["Recargue, compañero, yo lo cubro.", "Tranquilo, lo tengo cubierto.", "Cambie el cargador, yo vigilo."],

  "alto": ["¡Alto! Policía Nacional. Suelte el arma y ponga las manos donde las vea.", "Quieto ahí. Muéstreme la cédula, despacio."],
  "saludo": ["Buenas. Todo tranquilo por el cuadrante.", "Pilas, que hubo un hurto en la plaza.", "Buenas tardes. Cualquier cosa, nos avisa."],
 },
 "guerrilla": {
  "contacto": ["Camaradas, la tropa por la loma. Todos a sus puestos.", "Contacto por el frente. No gasten munición, tiro a tiro.", "Llegaron. Aguanten la posición hasta que dé la orden."],
  "avance": ["Bajemos por el caño, en fila, sin hacer ruido.", "Avancen de a dos, por entre el monte.", "Ganemos la loma antes de que nos cierren."],
  "flanqueo": ["Usted y Julián se abren por la derecha y les caen por detrás.", "Rodéenlos por el cultivo, que por ahí no miran.", "Ábranse en cuña, no nos dejemos encerrar."],
  "cobertura": ["Cúbrame, camarada, voy a cambiar de posición.", "Fuego, fuego, que se mueve el compañero.", "Le tengo la espalda, muévase."],
  "recarga": ["Recargando, compañero. Cúbrame.", "Se me acabó el proveedor. Deme un momento.", "Estoy cargando. No me deje solo este lado."],
  "herido": ["Me dieron, camarada. Ayúdeme a salir de aquí.", "Estoy herido en el costado. Todavía aguanto.", "Me pegaron. Llévense mi fusil si no puedo."],
  "baja": ["Cayó la compañera. Recojan el armamento.", "Mataron a Gustavo. No se queden mirando, sigan.", "Tenemos un caído. Hay que sacarlo antes de irnos."],
  "perdido": ["Se escondieron. Nadie se mueva hasta que el mando diga.", "No se ven. Pueden estar rodeando, ojo atrás.", "Silencio. Escuchen el monte."],
  "despejado": ["Ya se fueron. Retirada ordenada al punto de encuentro.", "Despejado. Recojan todo y no dejen rastro.", "Se replegaron. Cuenten la gente y la munición."],
  "apoyo": ["Recargue, camarada, yo le cuido.", "Tranquilo, yo tengo este lado.", "Cargue, que yo lo cubro."],
 },
 "paramilitar": {
  "contacto": ["Allá están, en la casa del fondo. Ciérrenles la salida.", "Muchachos, nos están disparando desde el potrero.", "Contacto. Nadie corre, todos a la cerca."],
  "avance": ["Entremos por el patio, de a uno.", "Arrímense a la pared y vamos avanzando.", "Avancen hasta el tanque de agua y esperan."],
  "flanqueo": ["Usted con el Mono se van por detrás del corral.", "Rodéenlos por el camino viejo.", "Que no se vayan por el río, ciérrenles ese lado."],
  "cobertura": ["Hágame cobertura que voy a cruzar.", "Dispárele a esa ventana para que no se asome.", "Lo cubro, muévase."],
  "recarga": ["Me quedé sin tiros, estoy recargando.", "Cúbrame, hermano, cambio el proveedor.", "Recargando. No dejen que se acerquen."],
  "herido": ["Me dieron, hermano. Sáquenme de aquí.", "Estoy herido en la mano. Ayúdeme a amarrarla.", "Me pegaron. No puedo correr."],
  "baja": ["Le dieron al Mono. Recójanlo.", "Tenemos un muerto. Avísenle al comandante.", "Cayó uno de los nuestros."],
  "perdido": ["Se escondió. Revisen las casas.", "No lo veo. Pilas con el monte.", "Se fue por el cañaduzal. Nadie entra solo."],
  "despejado": ["Ya no hay nadie. Recojan y nos vamos.", "Despejado. Dígale al comandante.", "Listo, todo quieto por aquí."],
  "apoyo": ["Recargue, hermano, yo lo cubro.", "Tranquilo, yo vigilo.", "Cargue rápido, yo tengo este lado."],
 },
 "sicario": {
  "contacto": ["Parce, ahí está. Dele que se va.", "Nos cayeron. Todos atrás del carro.", "Pilas, que vienen por la esquina."],
  "avance": ["Arrímese por la pared, despacio.", "Vamos hasta la tienda y lo esperamos ahí.", "Muévase conmigo, sin correr."],
  "flanqueo": ["Usted dé la vuelta por la cuadra y le sale de frente.", "Ciérrele el callejón, que por ahí se vuela.", "Abrámonos, que nos tiene a todos juntos."],
  "cobertura": ["Cúbrame que voy a la moto.", "Dispárele a esa ventana, parce.", "Lo cubro, corra."],
  "recarga": ["Me quedé sin tiros, parce. Cúbrame.", "Estoy cambiando el proveedor.", "Espere, que recargo."],
  "herido": ["Me dieron, parce. Me dieron.", "Estoy herido. Lléveme a una clínica.", "Me pegaron en la pierna, no puedo."],
  "baja": ["Mataron al Flaco. Avísele a la oficina.", "Cayó uno, parce. Nos tenemos que abrir.", "Le dieron al socio."],
  "perdido": ["Se perdió. Mire por los techos.", "No lo veo, parce. Pilas atrás.", "Se metió en esa casa. Nadie entra solo."],
  "despejado": ["Ya está. Abrámonos antes de que lleguen los tombos.", "Listo, parce. Vámonos.", "Ya no hay nadie. Recojan todo."],
  "apoyo": ["Recargue, parce, yo lo cubro.", "Tranquilo, yo vigilo.", "Cargue, que yo tengo la esquina."],
 },
}
# mujeres combatientes (guerrilla y policía tienen voz femenina además de la masculina)
# "nos atacan": quien recibe el primer disparo avisa por radio o a gritos y organiza el cerco
NOS_ATACAN = {
 "ejercito": ["¡Nos atacan! ¡Nos atacan! Primera escuadra por la izquierda, segunda por la derecha, ¡rodéenlo!", "¡Me están disparando! Todos a cubierto y abran en abanico.", "Central, contacto armado. Vamos a cercarlo, cambio."],
 "policia": ["¡Nos están disparando! Patrullas, ciérrenle las salidas.", "¡Agresión armada! Todas las unidades a mi ubicación.", "¡Disparos! Rodeen la cuadra, que no se vuele."],
 "guerrilla": ["¡Nos atacan, camaradas! Ábranse y caigámosle por los lados.", "¡Me dispararon! Todos a sus puestos y rodéenlo.", "¡Ataque! Que la escuadra de Julián le corte la retirada."],
 "paramilitar": ["¡Nos están dando plomo! Rodéenlo por el potrero.", "¡Ataque, muchachos! Ciérrenle el paso por los dos lados.", "¡Me dispararon, hermano! Abran y caigámosle."],
 "sicario": ["¡Parce, nos están dando bala! Rodéenlo.", "¡Me dispararon! Ciérrenle la salida, que no se vuele.", "¡Llegó la ley! Abran por los lados y denle."],
}
for b, lineas in NOS_ATACAN.items(): D["combate"][b]["nos_atacan"] = lineas

D["conVozMujer"] = ["guerrilla","policia"]
# ------------------------------------------------------------------ conversaciones ambientales de los grupos armados (cuando están tranquilos)
D["charlas"] = {
 "ejercito": [
  [["A","¿Qué hubo de la remesa? Ya no queda sino arroz."],["B","Dijeron que el helicóptero sube el jueves, si el clima deja."],["A","Eso dijeron la semana pasada también."]],
  [["A","Mi cabo, ¿a qué hora es el cambio de guardia?"],["B","A las diez. Usted entra con Gómez."],["A","Listo. Voy a dormir un rato entonces."]],
  [["A","Hablé con mi mamá antes de subir. Está preocupada."],["B","Todas están así. Dígale que aquí estamos bien."],["A","Le dije que estábamos en la base. No quiero que sepa."]],
  [["A","Revise bien por dónde pisa. Ayer encontraron una mina en la trocha."],["B","¿En la de la escuela?"],["A","Esa misma. Vamos por el filo mejor."]],
 ],
 "policia": [
  [["A","Central dice que hubo un hurto en la plaza."],["B","Pasemos por allá en la ronda."],["A","Listo. Después tomamos un tinto."]],
  [["A","¿Ya revisaste los documentos del señor de la moto?"],["B","Sí, todo en regla. Lo dejé seguir."],["A","Bien. Pilas con las motos sin placa."]],
  [["A","Hoy me toca doble turno otra vez."],["B","A mí también. Esta semana ha estado pesada."],["A","Ojalá llegue el refuerzo del otro cuadrante."]],
 ],
 "guerrilla": [
  [["A","Camarada, ¿quién tiene la guardia esta noche?"],["B","Me toca a mí, del primer turno."],["A","Pilas con el río, que por ahí se escucha todo."]],
  [["A","La rancha está lista. Hoy hay fríjol."],["B","Por fin. Llevo dos días con panela y agua."],["A","Coma rápido que el mando quiere reunión."]],
  [["A","¿Usted ha vuelto a saber de su familia?"],["B","Nada. Desde que me vine no he podido mandar razón."],["A","Algún día va a poder volver."],["B","Eso dicen todos."]],
  [["A","Dicen que la tropa está subiendo por el otro filo."],["B","Hay que mover la caleta antes de que amanezca."],["A","Avíseles a los de la guardia."]],
 ],
 "paramilitar": [
  [["A","El comandante dijo que nadie sale del pueblo esta noche."],["B","¿Y la gente qué?"],["A","Que se quede en la casa. Así no hay problema."]],
  [["A","Hermano, ¿cuándo pagan?"],["B","El patrón dijo que el viernes."],["A","Eso dijo el viernes pasado."]],
  [["A","Pilas con la carretera, que dicen que viene el Ejército."],["B","Ponga a dos muchachos en la curva."],["A","Ya los mando."]],
 ],
 "sicario": [
  [["A","Parce, ¿ya llegó la plata de la vuelta?"],["B","Dicen que mañana. Hay que esperar."],["A","Eso siempre es mañana."]],
  [["A","Hay mucho tombo por la avenida hoy."],["B","Entonces nos quedamos quietos aquí."],["A","Sí, mejor. No vale la pena."]],
  [["A","Mi mamá me preguntó otra vez en qué trabajo."],["B","¿Y qué le dijo?"],["A","Que en un taller. ¿Qué más le iba a decir?"]],
 ],
}
# ------------------------------------------------------------------ radio (voz por radio, con filtro), según tu bando
D["radio"] = {
 "s": ["Base a patrulla, reporten novedad cada treinta minutos.", "Atención unidades: posible presencia de grupo armado en el sector norte.", "Se reportan disparos hacia el río. Verifiquen con precaución.", "El apoyo aéreo está a quince minutos. Marquen su posición con humo.", "Cuidado con campo minado cerca de la escuela vieja.", "Patrulla, la comunidad reporta hombres armados en la vereda de arriba."],
 "g": ["Camaradas, la tropa entró por la quebrada. Muévanse al punto dos.", "Atención: hay avión sobrevolando. Apaguen todo y no se muevan.", "El mando pide que nadie baje al pueblo hoy.", "Hay retén en la carretera. No pasen por ahí.", "La comisión de abastecimiento llega mañana por el río.", "Cambio de frecuencia a las seis. Nadie hable nombres por radio."],
}
# ------------------------------------------------------------------ civiles por región: saludos (a guerrillero o soldado), miedo y conversaciones
C = {}
C["paisa"] = {
 "saludo_s": ["Buenas, mi soldado. ¿Qué más pues? ¿Les provoca un tintico?", "Ave María, qué bueno verlos por acá. Anoche se oyeron tiros por la quebrada.", "Vea, mijo, por esa trocha no se vaya, que está muy fea."],
 "saludo_g": ["Buenas. Aquí no queremos problemas, ¿sí me entiende?", "Vea, por aquí pasó el Ejército esta mañana. Tenga cuidado.", "Mijo, ¿usted no ha visto a mi muchacho? Se fue pal monte hace dos años."],
 "miedo": ["¡Ave María, métanse pa la casa, que están dando bala!", "¡Los niños, entren a los niños!", "¡No disparen, por Dios, que aquí hay gente!", "¡Corran pal cafetal, rápido!"],
 "charlas": [
  [["h","¿Qué más pues, Arturo? ¿Cómo le fue con la cosecha?"],["h2","Ahí vamos, pues. El café está a buen precio pero la broca me dañó una parte."],["h","Uy, qué pesar. Aplique lo que le dijo el del comité."]],
  [["m","¿Supo que cerraron la escuela otra vez?"],["m2","Sí, mija. La profesora se fue por las amenazas."],["m","¿Y ahora los niños qué? Ave María, qué pesar."]],
  [["h","Vea, mañana bajo al pueblo a vender el plátano."],["m","Tráigame una libra de panela y el remedio de la tos."],["h","Listo, pues. Si no hay retén, vuelvo temprano."]],
 ]}
C["rolo"] = {
 "saludo_s": ["Buenas tardes, sumercé. Qué pena, ¿se le ofrece algo?", "Buenos días, mi soldado. Anoche se oyeron carros por la carretera de arriba.", "Sumercé, por el páramo no se vaya de noche, que hace un frío tremendo."],
 "saludo_g": ["Buenas, sumercé. Aquí uno no ve nada ni oye nada.", "Qué pena con sumercé, pero aquí no queremos problemas.", "Esta mañana pasó la tropa, sumercé. Váyase con cuidado."],
 "miedo": ["¡Uy no, Dios mío, métanse!", "¡Sumercé, no dispare, por favor!", "¡Los chinos, entren a los chinos a la casa!", "¡Virgen santísima, ayúdenos!"],
 "charlas": [
  [["m","¿Sumercé ya ordeñó?"],["h","Sí, señora. Ya mandé las cantinas pa la vía."],["m","Bueno. Hoy dicen que va a llover duro."]],
  [["h","¿Qué tal la papa este año?"],["h2","Barata, sumercé. No alcanza ni pa pagar el abono."],["h","Así no se puede. Toca hablar con la asociación."]],
  [["m","Mi chino quiere irse a estudiar a Bogotá."],["m2","Déjelo, sumercé. Aquí no hay futuro pa los muchachos."],["m","Eso pienso yo también. Pero me da tristeza."]],
 ]}
C["santandereano"] = {
 "saludo_s": ["¿Qué hubo, mano? Bienvenidos. Aquí se ha visto mucho movimiento raro.", "Mano, por el cañón no se metan de noche.", "Buenas. ¿Les provoca un guarapo? Está fresquito."],
 "saludo_g": ["¿Qué hubo? Mano, aquí no queremos líos.", "Ojo, mano, que el Ejército pasó hace un rato.", "Váyase por la otra trocha, que por esta pasa la tropa."],
 "miedo": ["¡Mano, al suelo, al suelo!", "¡No sean así, aquí hay niños!", "¡Métanse, que vienen disparando!", "¡Ay, Dios mío, corran!"],
 "charlas": [
  [["h","Mano, ¿cómo va el tabaco?"],["h2","Bien, mano. Este año la hoja salió buena."],["h","Hágale, que el precio está bueno."]],
  [["m","¿Supo que el bus no volvió a subir?"],["m2","Dicen que por el paro y los retenes."],["m","Toca bajar caminando, qué berraquera."]],
 ]}
C["costeno"] = {
 "saludo_s": ["¿Qué más, compa? Ajá, bienvenidos. ¿Quieren un tinto?", "Ey, mi soldado, anoche se oyó una lancha por la ciénaga.", "Ajá, por el arroyo no se vayan, que crece rapidito."],
 "saludo_g": ["Ajá, compa. Aquí uno no se mete en nada.", "Erda, tenga cuidado, que la tropa pasó esta mañana.", "Compa, aquí no queremos problemas, ¿oíste?"],
 "miedo": ["¡Nojoda, métanse, que están dando plomo!", "¡Erda, corran, corran!", "¡Ay, mi madre, no disparen!", "¡Los pelaos, métanlos a la casa!"],
 "charlas": [
  [["h","¿Qué más, compadre? ¿Cómo estuvo la pesca?"],["h2","Flojita, compa. El río está muy bajito."],["h","Ajá, esperemos que llueva pronto."]],
  [["m","¿Viste que la niña de Carmen se graduó?"],["m2","Ajá, y con honores. Esa pelaita es una berraca."],["m","Ojalá le salga la beca pa la universidad."]],
  [["h","Mañana voy pal pueblo a vender el pescado."],["m","Tráeme el hielo y la yuca, no se te olvide."],["h","Tranquila, mija, no se me olvida."]],
 ]}
C["valluno"] = {
 "saludo_s": ["¿Qué hubo, pues, ve? Bienvenidos. ¿Quieren un cholao?", "Mirá, por la loma de arriba se vieron unos manes armados.", "Ve, no se metan por el cañaduzal, que ahí no se ve nada."],
 "saludo_g": ["Ve, aquí no queremos líos, ¿oís?", "Mirá, la tropa pasó esta mañana. Pilas.", "Hacé el favor y no te quedés por acá, que nos ponés en peligro."],
 "miedo": ["¡Ve, métanse, que están disparando!", "¡Ay, Dios mío, los niños!", "¡No disparen, por favor, ve!", "¡Corré, corré!"],
 "charlas": [
  [["h","Ve, ¿cómo te fue en la zafra?"],["h2","Bien, pero el ingenio paga poquito."],["h","Así es siempre, ve. Toca aguantar."]],
  [["m","¿Vas a ir a la fiesta del pueblo el sábado?"],["m2","Si no hay problemas, sí. Quiero bailar salsa."],["m","Ay, yo también. Hace rato no salimos."]],
 ]}
C["opita"] = {
 "saludo_s": ["¡Quiubo, pues! Bienvenidos. ¿Gustan un tamal?", "Mi soldado, por el lado del río se vio gente rara anoche.", "Vaya con cuidado por la loma, que el sol está berraco."],
 "saludo_g": ["Quiubo. Aquí no queremos problemas.", "Tenga cuidado, que la tropa pasó esta mañana.", "Váyase por el otro camino, se lo digo por su bien."],
 "miedo": ["¡Métanse, métanse, que están disparando!", "¡Ay, Virgen santa, los muchachos!", "¡No disparen, aquí hay familias!", "¡Corran pal río!"],
 "charlas": [
  [["h","¿Cómo va el arroz este año?"],["h2","Regular. El agua no alcanza pa tanto cultivo."],["h","Toca hablar con los del distrito de riego."]],
  [["m","Ya estoy preparando la lechona pa las fiestas de San Pedro."],["m2","Ay, qué rico. ¿Va a haber sanjuanero?"],["m","Claro, si Dios quiere y no hay problemas."]],
 ]}
C["caucano"] = {
 "saludo_s": ["Buenas tardes. Bienvenidos a la vereda.", "Por la carretera de arriba se vieron hombres armados anoche.", "Vaya con cuidado, que la neblina baja temprano."],
 "saludo_g": ["Buenas. Aquí somos gente de paz, no queremos problemas.", "La tropa pasó esta mañana por el puente. Cuidado.", "Hágame el favor y no se quede en la vereda."],
 "miedo": ["¡Métanse, métanse!", "¡No disparen, aquí hay niños!", "¡Dios mío, ayúdenos!", "¡Corran a la escuela!"],
 "charlas": [
  [["h","¿Cómo va el café en la finca?"],["h2","Bien, gracias a Dios. Ya casi empieza la cosecha."],["h","Me avisa, que necesito recolectores."]],
  [["m","El cabildo citó a reunión el domingo."],["m2","¿Por lo de las tierras?"],["m","Sí. Hay que ir todos."]],
 ]}
C["pastuso"] = {
 "saludo_s": ["Buenas, joven. ¡Achichay, qué frío hace hoy!", "Por el volcán se vio gente rara, joven. Cuídese.", "¿Gusta un hervido? Pa que se le quite el frío."],
 "saludo_g": ["Buenas. Aquí no queremos problemas, joven.", "Por el puente pasó la tropa. Váyase con cuidado.", "Hágame el favor, no se quede por aquí."],
 "miedo": ["¡Ay, Diosito, métanse!", "¡No disparen, aquí hay guaguas!", "¡Corran, corran!", "¡Virgen de las Lajas, ayúdenos!"],
 "charlas": [
  [["h","¿Cómo le fue en el mercado?"],["h2","La papa la pagaron baratísima, vecino."],["h","Así no se puede. Toca juntarse."]],
  [["m","¿Ya preparó lo del carnaval?"],["m2","Sí, vecina. Este año el carro va bien bonito."],["m","¡Ay, qué alegría! Ya quiero que llegue enero."]],
 ]}
C["pacifico"] = {
 "saludo_s": ["¿Qué hubo, primo? Bienvenidos al río.", "Anoche pasó una lancha sin luces, primo. Rarísimo.", "Cuidado con el río, que crece de un momento a otro."],
 "saludo_g": ["Primo, aquí no queremos problemas.", "La tropa pasó en lancha esta mañana.", "Váyase, primo, que nos pone en peligro."],
 "miedo": ["¡Ombe, métanse, que están disparando!", "¡Los pelaos, al monte!", "¡No disparen, por Dios!", "¡Corran pa la canoa!"],
 "charlas": [
  [["h","Primo, ¿cómo estuvo la pesca?"],["h2","Buena, pariente. Saqué unos pargos grandes."],["h","Guárdeme uno pal sancocho del domingo."]],
  [["m","¿Supo que el médico no volvió a venir?"],["m2","Sí, mija. Toca bajar a Quibdó pa todo."],["m","Ojalá arreglen ese puesto de salud."]],
 ]}
C["llanero"] = {
 "saludo_s": ["¡Epa, camarita! Bienvenidos al hato.", "Compadre, anoche se oyó una camioneta por el caño.", "Cuidado con el sol de la sabana, cuñao. Lleve agua."],
 "saludo_g": ["Compadre, aquí somos gente de trabajo.", "La tropa pasó esta mañana por el estero, camarita.", "Váyase, cuñao, que aquí no queremos problemas."],
 "miedo": ["¡Epa, métanse, que están disparando!", "¡Al suelo, compadre!", "¡No disparen, aquí hay familia!", "¡Corran pal monte!"],
 "charlas": [
  [["h","Compadre, ¿cómo va el ganado?"],["h2","Bien, camarita. Ya empezó a llover y hay pasto."],["h","Hay que vacunar antes del verano."]],
  [["m","¿Va a ir al coleo del sábado?"],["m2","Claro, si mi marido monta."],["m","Ay, qué bueno. Llevamos joropo pa la noche."]],
 ]}
C["amazonico"] = {
 "saludo_s": ["Buenas, vecino. Bienvenidos.", "Por el río bajaron unas lanchas anoche, vecino.", "Cuidado con la trocha, que está muy pantanosa."],
 "saludo_g": ["Vecino, aquí somos gente de la chagra, no queremos problemas.", "Pasó la tropa por el río esta mañana.", "Váyase, vecino, por favor."],
 "miedo": ["¡Métanse, métanse!", "¡No disparen, aquí hay niños!", "¡Al monte, rápido!", "¡Dios mío, ayúdenos!"],
 "charlas": [
  [["h","¿Cómo va la chagra?"],["h2","Bien, vecino. La yuca está bonita."],["h","Me guarda unas matas pa sembrar."]],
  [["m","El abuelo dice que este año el río va a crecer mucho."],["m2","Él sabe. Hay que subir las cosas."],["m","Mañana empezamos."]],
 ]}
# pistas: al hablar con la gente (tecla E) a veces cuentan dónde vieron a los armados; se marcan en el mapa un rato
P = {
 "paisa": (["Vea, mijo, por allá arriba vi unos manes armados hace un rato. Pilas pues.", "Ave María, esta mañana pasaron unos tipos con fusil por la loma. Cuidado, mijo."], ["Mijo, la tropa anda por allá, hacia la quebrada. Yo no le dije nada, ¿oyó?", "Por allá vi uniformados hace un ratico. Váyase por el otro lado."]),
 "rolo": (["Sumercé, por allá vi unos hombres armados. Yo no le he dicho nada, ¿sí?", "Qué pena, sumercé, pero esta mañana pasaron unos con fusil por la loma."], ["Sumercé, por allá anda la tropa. Cuídese mucho.", "Vi unos uniformados por allá, sumercé. Váyase con cuidado."]),
 "santandereano": (["Mano, por allá vi unos tipos con fierros. Ojo pues.", "Hace un rato pasaron unos armados por el cañón, mano."], ["Mano, la tropa anda por allá. No se meta por ese lado.", "Vi soldados por allá arriba, mano. Ojo."]),
 "costeno": (["Ajá, compa, por allá vi unos manes armados. Pilas, ¿oíste?", "Erda, esta mañana pasaron unos con fusil por allá."], ["Compa, la tropa anda por allá. No vayas por ese lado.", "Ajá, vi unos soldados por allá hace un rato."]),
 "valluno": (["Ve, por allá vi unos manes armados, ¿oíste? Pilas.", "Mirá, hace un rato pasaron unos con fusil por allá."], ["Ve, la tropa anda por allá. Andá con cuidado.", "Mirá, vi unos soldados por allá hace un ratico."]),
 "opita": (["Vea, por allá vi unos armados. Cuidado, pues.", "Esta mañana pasaron unos con fusil por la loma, oiga."], ["La tropa anda por allá, oiga. No se vaya por ahí.", "Vi uniformados por allá hace un rato."]),
 "caucano": (["Vea, por allá vi unos señores armados. Tenga cuidado.", "Hace un rato pasaron unos con armas por la loma, mijito."], ["Mijito, por allá anda el Ejército. Váyase por otro lado.", "Vi soldados por allá hace un rato."]),
 "pastuso": (["Ve, por allá vi unos armados, achichay. Cuidado.", "Esta mañanita pasaron unos con fusil por la loma, ve."], ["Ve, la tropa anda por allá. Váyase con cuidado.", "Vi uniformados por allá hace un ratito."]),
 "pacifico": (["Mire, mi hermano, por allá vi unos armados. Cuidado, ¿oyó?", "Hace un rato pasaron unos con fusil por el estero."], ["Mi hermano, la tropa anda por allá. No se vaya por ahí.", "Vi soldados por allá hace un ratico, mi hermano."]),
 "llanero": (["Compadre, por allá vi unos armados. Pilas, pues.", "Hace un rato pasaron unos con fusil por la mata de monte."], ["Compadre, la tropa anda por allá. Váyase por el otro lado.", "Vi soldados por allá en la sabana, compadre."]),
 "amazonico": (["Mire, por allá en el monte vi unos armados. Tenga cuidado.", "Hace un rato pasaron unos con fusil por la orilla del río."], ["La tropa anda por allá, por el río. No se vaya por ahí.", "Vi soldados por allá hace un rato."]),
}
for reg, (s_, g_) in P.items(): C[reg]["pista_s"] = s_; C[reg]["pista_g"] = g_
D["nada"] = ["No, yo no he visto nada. Siga tranquilo.", "Aquí todo ha estado calmado, gracias a Dios.", "Yo no sé nada de eso. Cuídese mucho."]
D["civiles"] = C
D["rescate"] = ["Gracias. Pensé que no salía de aquí.", "Dios le pague. Sáqueme de aquí, por favor.", "Gracias. Mi familia debe estar preocupada."]
json.dump(D, open('/home/claude/tierraenllamas/Assets/TEL/Resources/Datos/dialogos.json','w'), ensure_ascii=False, indent=1)
n=sum(len(x) for b in D["combate"].values() for x in b.values())
print("combate", n, "charlas armadas", sum(len(c) for b in D["charlas"].values() for c in b), "civiles", sum(len(r["saludo_s"])+len(r["saludo_g"])+len(r["miedo"])+sum(len(c) for c in r["charlas"]) for r in C.values()))
