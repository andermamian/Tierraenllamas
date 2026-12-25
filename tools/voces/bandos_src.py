"""Discursos, misiones y dilemas de cada bando → Assets/TEL/Resources/Datos/bandos.json.   python tools/voces/bandos_src.py
Son personajes de ficción: cada jefe habla como hablaría en su mundo, con sus razones y sus contradicciones; el juego no le da la
razón a ninguno, y los civiles siempre pesan en la humanidad del jugador. Las líneas no llevan el nombre del lugar para que tengan voz."""
import json, os
B = {}
def bando(id, jefe, ayud, cap, mis, armas, enemigos=None, aliados=1, historia=False, faccion=None, radio=()):
    B[id] = dict(jefe=jefe, ayudante=ayud, discursos=cap, misiones=mis, armas=armas, enemigos=enemigos or {}, aliados=aliados, historia=historia, faccion=faccion, radio=list(radio))

bando('Ejercito', 'Sargento Ortega', 'Pecas Rojas', [
    ["Patria, honor y lealtad, soldado. Pero acuérdese: la patria es la señora que está hirviendo agua en ese rancho. A ella es que venimos a cuidar."],
    ["Aquí nadie ha dormido y nadie ha comido caliente. Igual vamos a caminar, porque si no llegamos nosotros, llegan los otros."],
    ["Un uniforme limpio no dice nada. Lo que se mira es cómo trata un soldado a un campesino cuando nadie lo está viendo."],
    ["El Ejército no pelea contra la gente. El que me toque a un civil responde ante mí y después ante un juez."],
    ["Llevamos muchos compañeros enterrados. Hoy terminamos esto derecho, para poder mirarle la cara a las mamás de ellos."]],
    {}, ['machete', 'beretta92', 'galil'], historia=True,
    radio=["Batallón a escuadra: mantengan disciplina de fuego. Hay población civil en el sector.", "Aquí puesto de mando. Relevo y víveres suben en la tarde.", "Escuadra, reporten posición y estado de la munición."])
bando('FARC', 'Comandante Araña', 'Marcos', [
    ["Aquí se entra por la tierra que nos quitaron y se queda por el compañero de al lado. Lo demás son discursos, y con discursos no se come."],
    ["Dicen que somos el pueblo en armas. Entonces respeten al pueblo: ni una gallina sin pagar, ni una amenaza sin razón."],
    ["Hubo un tiempo en que yo sabía explicar esta guerra. Ahora hay noches en que no me la creo ni yo."],
    ["El que dispare contra un rancho con niños adentro se las ve conmigo, sea quien sea. Para eso no me vine al monte."],
    ["Si algún día esto se acaba, que se acabe hablando. Pero hoy todavía nos están buscando para matarnos."]],
    {}, ['machete', 'beretta92', 'ak47'], historia=True,
    radio=["Frente a comisión: apaguen los radios de noche, nos están rastreando.", "Hay ranger en el caño. Crucen por la trocha de arriba.", "La enfermera pide sales y vendas. El que baje al pueblo, que pague lo que lleve."])

bando('Policia', 'Intendente Ramírez', 'Patrullera Suárez', [
    ["Dios y Patria. Somos policías, no soldados: a nosotros la gente nos conoce por el nombre, y eso se cuida más que el fusil.", "La orden es la misma de siempre: primero la vida, después la captura, y el informe bien escrito."],
    ["Esta estación la han atacado cuatro veces y cuatro veces la hemos vuelto a pintar. Mientras haya puerta, la puerta se abre.", "El que venga a poner un denuncio entra. Así estemos bajo fuego, entra."],
    ["En la ciudad el bandido se le esconde a uno detrás de la plata y de la corbata. Por eso la prueba vale más que la bala.", "Todo se graba, todo se marca, todo se firma. Un caso mal hecho es un delincuente en la calle."],
    ["Nos tienen miedo unos y desconfianza otros. Las dos cosas se quitan igual: llegando cuando llaman.", "Chaleco puesto, chapa a la vista. Que sepan quiénes somos."],
    ["Yo entré a la Policía a cuidar un parque. Mire en lo que terminamos. Pero el juramento es el mismo.", "Hoy se cumple la orden de un juez. Con la ley en la mano o no vamos."]],
    {}, ['machete', 'beretta92', 'galil'],
    radio=["Central a patrullas: ciudadana reporta hombres armados cerca del puente.", "Atención unidades, verifiquen placas en el retén de la entrada.", "Aquí central. El fiscal pregunta por la cadena de custodia."])

bando('GOES', 'Capitán Cárdenas', 'Operador Lince', [
    ["Somos el último grupo que llaman. Si llegamos nosotros es porque ya nadie más pudo entrar.", "Silencio, velocidad y puntería. En ese orden."],
    ["Allá adentro hay gente que lleva horas rezando. Nosotros somos la respuesta, así que no podemos fallar.", "Se identifica el blanco antes de disparar. Siempre. Una bala mal puesta y perdimos, aunque salgamos vivos."],
    ["En la ciudad las paredes no paran balas. Detrás de cada una puede haber una familia.", "Cuenten puertas, cuenten ventanas, cuenten respiraciones."],
    ["Entrenamos diez años para diez segundos. Hoy son esos diez segundos.", "El que dude, que respire. El que esté seguro, que respire dos veces."],
    ["A nosotros no nos van a poner en un cuadro. Nos basta con que la gente llegue a la casa.", "Última revisión de equipo. Capuchas abajo."]],
    {}, ['machete', 'beretta92', 'm4a1'], aliados=2,
    radio=["Equipo Alfa en posición. Esperando luz verde.", "Francotirador a base: dos centinelas, uno fuma.", "Silencio de radio en tres, dos, uno."])

bando('FuerzaAerea', 'Mayor Duarte', 'Teniente Abril', [
    ["Así se va a las estrellas, dice el escudo. Pero hoy nos toca con los pies en el barro, como a todo el mundo.", "Desde arriba este país se ve hermoso. Desde abajo se entiende."],
    ["Un helicóptero trae munición, sí. Pero también trae al médico. Que no se nos olvide cuál de los dos viajes vale más.", "Marquen la zona con humo y despejen los cables."],
    ["Desde el aire una persona es un punto. Por eso, antes de cualquier orden, se confirma quién es ese punto.", "Prefiero devolverme con las bombas que devolverme con una duda."],
    ["El mar y la llanura no perdonan un motor cansado. Revisen dos veces, vuelen una.", "Si nos toca caer, caemos cerca del agua y juntos."],
    ["He evacuado soldados, guerrilleros y niños en la misma camilla. La sangre no viene marcada con el bando.", "Última salida. Combustible justo y corazón completo."]],
    {}, ['machete', 'beretta92', 'm4a1'], aliados=2,
    radio=["Torre a halcón: techo de nubes bajo, aproximación por el río.", "Aquí ambulancia aérea. Dos pasajeros estables, gracias a Dios.", "Meteorología: tormenta en cuarenta minutos."])

bando('ELN', 'Comandante Páramo', 'Yesid', [
    ["A mí me trajo a esto un cura que hablaba de los pobres. Él ya no está, los pobres siguen, y yo ya no sé si ayudé.", "Caminen callados. En esta tierra hasta los perros informan."],
    ["El petróleo pasa por debajo de escuelas sin techo. Esa rabia es de verdad. Lo que hacemos con ella es lo que hay que pensar dos veces.", "Nada de tocar el agua de la gente. Un río envenenado no tiene bando."],
    ["Los comunicados los escribe gente que no carga heridos. Yo cargué dos anoche.", "La gente nos da comida con la mano y nos mira con los ojos. Aprendan a leer los ojos."],
    ["En Arauca he visto pelear guerrilla contra guerrilla por un caño. Ahí se me rompió algo.", "Si ven a un niño con fusil, no le disparan. Le quitan el fusil y lo mandan para la casa."],
    ["Hay una mesa de diálogo servida hace años y nadie se sienta con hambre.", "Hagamos lo de hoy sin ponerle más muertos a la cuenta."]],
    {}, ['machete', 'beretta92', 'ak47'],
    radio=["Compañía, no se acerquen a la escuela. Hay clases hoy.", "La comisión de la vereda pide hablar mañana temprano.", "Cuidado en el filo, se oye motor desde temprano."])

bando('EPL', 'Comandante Roble', 'Mireya', [
    ["Quedamos pocos. Los demás entregaron las armas y algunos hoy son profesores. No me burlo: a veces los envidio.", "Pocos y ordenados. Desorden es muerte."],
    ["En el Catatumbo la frontera es una raya que solo respetan los mapas. La gente cruza por comida, no por política.", "El que cobre por dejar pasar a una familia se devuelve a pie y sin fusil."],
    ["Nos dicen bandidos y otros nos dicen revolucionarios. Los campesinos no nos dicen nada. Ese silencio es el que me preocupa.", "Escuchen más de lo que hablan."],
    ["Yo aprendí a sembrar palma antes que a armar un fusil. El fusil no ha dado una sola cosecha.", "Crucen el sembrado por la orilla. Eso es la comida de alguien."],
    ["Si el camino es entregarse, que sea con la frente en alto y diciendo la verdad completa. Eso incluye lo malo.", "Hoy cuidamos la salida. Mañana hablamos."]],
    {}, ['machete', 'beretta92', 'galil'],
    radio=["Gente de Roble: crucen de a dos y sin linterna.", "La señora de la tienda dice que no pasen hoy por el puente.", "Se perdió una mula con la remesa, ojo en la cañada."])

bando('AUC', 'Comandante Zarpa', 'Alias Cuervo', [
    ["A mi papá lo secuestró la guerrilla y lo devolvieron en una caja. Por eso empezó todo esto. Lo que no le dicen a uno es en qué se convierte.", "Aquí se obedece. El que pregunta mucho, camina adelante."],
    ["Decimos que protegemos fincas. Fíjese bien cuántas fincas protegemos y cuántas terminan siendo nuestras.", "Ojos abiertos y boca cerrada."],
    ["Hay gente de corbata que nos llama héroes por teléfono y en la calle no nos conoce.", "La plata viene de arriba. La culpa se queda abajo, con uno."],
    ["Cuando entramos a un pueblo se cierran las ventanas. Al principio me parecía respeto.", "Hoy es contra gente armada. Al que me toque un campesino lo dejo amarrado para que le caiga la Fiscalía."],
    ["Dicen que nos vamos a desmovilizar y que hay que contarlo todo. Todo. Yo llevo noches escribiendo y no acabo.", "Terminemos esto. Después toca dar la cara."]],
    {}, ['machete', 'beretta92', 'ak47'], enemigos={'Halcones': 'FrenteAmazonico'}, faccion='Halcones',
    radio=["Punto uno a punto dos: movimiento en la quebrada.", "Que nadie pare buses. Repito, nadie para buses.", "Llegó gente de la Fiscalía al pueblo. Se quedan quietos."])

bando('Sicario', 'El Patrón Norte', 'Chucho', [
    ["En este negocio uno compra casa, carro y escolta. Lo que no puede comprar es dormir.", "Plata rápida, vida corta. Se lo digo ahora para que después no llore."],
    ["¿Ve a esos pelados de la esquina? Todos quieren ser usted. Ninguno ha ido a los entierros.", "Haga lo suyo y no hable por teléfono."],
    ["Al político se le paga, al policía se le paga y al socio se le vigila. Así se vive cuando uno no confía ni en la mamá.", "El que se quede con algo, paga. Usted verá."],
    ["Yo empecé llevando un paquete para pagar una operación de mi hermanita. Uno siempre empieza por algo bonito.", "Nada de tiros con gente alrededor. Eso trae cámaras y lágrimas."],
    ["Dicen que quieren entregarme. Que se apuren, que ya estoy cansado de mirar por la ventana.", "Última vuelta. Si puede, después piérdase y no vuelva."]],
    {}, ['machete', 'beretta92', 'mini_uzi'], enemigos={'CartelDelNorte': 'Halcones'}, faccion='CartelDelNorte',
    radio=["Quieto todo, hay tombos en la glorieta.", "El de la moto, bájele al ruido.", "Cambiaron la placa del blanco. Ojo."])

op = lambda t, nota, honor=0, hum=0, mod=None, **fac: dict(t=t, note=nota, honor=honor, hum=hum, mod=mod, fac=fac)
D = dict(
 legal=[("jefe", "Encontramos dinero sin dueño en el puesto. Nadie más lo vio. ¿Qué hacemos?", [op("Va completo al acta, con testigos.", "Reporté todo el dinero encontrado.", 8, 2, 'municion', FuerzaNacional=3), op("Que lo reciba la junta del pueblo, para el acueducto.", "Le dejé el dinero a la comunidad.", -2, 8, 'botiquin', Civiles=6), op("Nos lo repartimos callados.", "Me quedé con parte del dinero.", -12, -4, 'granadas', FuerzaNacional=-3)]),
        ("ayudante", "Hay un enemigo herido. Se entregó y está perdiendo sangre. El médico es uno solo.", [op("Atiéndalo ya. Es una persona.", "Mandé atender al enemigo herido.", 4, 9, 'botiquin', Civiles=3), op("Primero los nuestros, después él.", "El enemigo herido esperó su turno.", 3, 1, 'municion', FuerzaNacional=3), op("Sáquele información antes.", "Interrogué a un herido.", -5, -9, None, FuerzaNacional=2)]),
        ("jefe", "Un compañero disparó contra una casa vacía por miedo. El dueño pide una explicación.", [op("Se la doy yo, y se reparan los daños.", "Respondí por el error de un compañero.", 7, 6, 'botiquin', Civiles=6), op("Que lo cuente él mismo en el informe.", "Le pedí al compañero que dijera la verdad.", 6, 2, None, FuerzaNacional=1), op("Digamos que fue el enemigo.", "Encubrí un disparo contra una casa.", -12, -5, 'municion', FuerzaNacional=2, Civiles=-5)]),
        ("ayudante", "La gente nos ofrece quedarse a comer. Tienen poco, pero insisten.", [op("Nos sentamos y ponemos nuestras raciones en la mesa.", "Compartí la comida con la comunidad.", 3, 7, 'botiquin', Civiles=6), op("Gracias, pero seguimos. Hay camino.", "Seguimos la marcha.", 4, 0, 'municion'), op("Que nos den lo que tengan.", "Le quité comida a la gente.", -8, -10, None, Civiles=-8)])],
 guerrilla=[("jefe", "La vereda nos pide que nos vayamos. Dicen que con nosotros llegan los tiros. ¿Usted qué opina?", [op("Tienen razón. Nos vamos esta noche.", "Propuse salir de la vereda para protegerla.", 2, 10, 'botiquin', Civiles=8), op("Hablemos con ellos y que decida la junta.", "Le dejé la decisión a la comunidad.", 5, 5, None, Civiles=4), op("Aquí mandamos nosotros.", "Nos quedamos en contra de la gente.", -6, -9, 'municion', FrenteAmazonico=4, Civiles=-8)]),
            ("ayudante", "Uno de los capturados es un muchacho. Dice que lo reclutaron a la fuerza.", [op("Suéltelo y déle para el pasaje.", "Dejé libre a un muchacho reclutado.", 3, 10, 'botiquin', Civiles=6), op("Que lo entreguen a la Cruz Roja.", "Entregué al muchacho a la Cruz Roja.", 6, 7, None, Civiles=5), op("No es problema mío.", "Dejé al muchacho a su suerte.", -8, -10, None, Civiles=-5)]),
            ("jefe", "El comandante general ordena cobrarle a los finqueros. Hasta a los pequeños.", [op("Yo no le cobro a un campesino.", "Me negué a cobrar extorsión.", 3, 9, None, FrenteAmazonico=-4, Civiles=7), op("Cumplo, pero solo a los grandes.", "Cobré solo a los grandes.", 0, -3, 'municion', FrenteAmazonico=2), op("Orden es orden.", "Cobré extorsión a los pequeños.", -7, -10, 'granadas', FrenteAmazonico=5, Civiles=-8)]),
            ("ayudante", "Encontré una carta de una mamá buscando a su hijo. El hijo estuvo aquí. Ya no está.", [op("Le escribo yo, y le digo dónde quedó.", "Le conté la verdad a una madre.", 6, 9, 'botiquin', Civiles=5), op("Se la mandamos al que busca desaparecidos.", "Entregué la carta para que buscaran al hijo.", 5, 6, None, Civiles=4), op("Quémela.", "Mandé quemar la carta de una madre.", -9, -11, None, FrenteAmazonico=2)])],
 sombra=[("jefe", "En una casa quedaron unos viejos. Vieron las caras de todos. Unos dicen que hay que callarlos.", [op("Al que los toque, lo toco yo.", "Protegí a dos ancianos testigos.", 4, 11, 'botiquin', Civiles=7), op("Que se vayan lejos, con plata para el viaje.", "Saqué a los testigos del pueblo.", 0, 3, None, Civiles=1), op("Asústenlos para que no hablen.", "Amenacé a unos ancianos.", -9, -12, 'municion', Civiles=-9)]),
          ("ayudante", "Un pelado de quince quiere entrar. Dice que no tiene nada que perder.", [op("Tiene quince. Váyase a estudiar.", "Mandé a un muchacho para la casa.", 3, 10, 'botiquin', Civiles=6), op("Déle trabajo de mecánico, sin armas.", "Le busqué otro oficio a un muchacho.", 2, 5, None, Civiles=3), op("No es problema mío.", "Miré para otro lado.", -7, -10, None, Civiles=-5)]),
          ("jefe", "Un fiscal ofrece un trato: la verdad completa a cambio de menos años. ¿Usted qué haría?", [op("Hablar. Hay familias esperando.", "Dije que había que contar la verdad.", 9, 9, None, Civiles=6), op("Pensarlo.", "Dudé ante la oferta del fiscal.", 1, 1, 'botiquin'), op("El que habla, se muere.", "Escogí el silencio.", -9, -8, 'municion', CartelDelNorte=4)]),
          ("ayudante", "Sobró plata de la vuelta. Nadie la está contando.", [op("Déjela en el puesto de salud, sin nombre.", "Dejé plata en el puesto de salud.", 1, 8, 'botiquin', Civiles=6), op("La mitad para las familias de los muertos.", "Repartí plata entre las familias.", 2, 5, None, Civiles=3), op("Para nosotros. Nos la ganamos.", "Me quedé con todo.", -6, -5, 'granadas', CartelDelNorte=3)])])
# ---- campaña completa de cada bando (tools/voces/misiones/*.txt): 33 misiones propias, más dilemas y finales
AQUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'misiones'); ORDEN = "PUT CAQ GUV AMA VAU GUA NAR CAU VAC CHO HUI TOL QUI RIS CAL ANT COR MET CAS ARA VID SUC BOL ATL MAG CES LAG SAP NSA SAN BOY CUN DC".split()
def filas(n): return [l.rstrip('\n').split('|') for l in open(os.path.join(AQUI, n + '.txt'), encoding='utf-8') if l.strip() and l[0] != '#']
for i, b in B.items():
    if b['historia']: b['misiones'] = {}; continue
    b['misiones'] = {}
    for f in filas(i):
        m = dict(zip(('tipo', 'titulo', 'texto', 'jefe', 'ayudante', 'cierre'), f[1:7])); extra = f[7:]
        if extra and f[1] == 'jefe': m['blanco'] = extra[0]
        elif extra: m['etiqueta'], m['accion'] = extra
        assert m['tipo'] in ('eliminar', 'recuperar', 'sabotaje', 'rescatar', 'jefe', 'defender', 'extraccion') and all(m.values()), (i, f)
        b['misiones'][f[0]] = m
    assert list(b['misiones']) == ORDEN and len({m['titulo'] for m in b['misiones'].values()}) == 33, i
for g, q, t, *ops in filas('dilemas'):
    os_ = []
    for o in ops: tx, nota, hon, hum, mod = o.split(';'); os_.append(op(tx, nota, int(hon), int(hum), mod or None, **({'Civiles': int(hum) // 2} if abs(int(hum)) > 3 else {})))
    assert len(os_) == 3, t; D[g].append((q, t, os_))
FIN = {}
for f in filas('finales'): FIN.setdefault(f[0], {})[f[1]] = f[2:]
assert all(len(FIN[i]) == 5 for i in B if not B[i]['historia'])
for i in B: B[i]['dilemas'] = 'legal' if i in ('Ejercito', 'Policia', 'GOES', 'FuerzaAerea') else 'sombra' if i in ('AUC', 'Sicario') else 'guerrilla'
LUGAR = dict(
 PUT="Putumayo, al amanecer. La lluvia no cae: se queda colgada del aire.", CAQ="Caquetá. Potreros donde antes había selva, y selva donde antes hubo pueblos.", GUV="Guaviare. Una sola trocha y muchos ojos mirándola.",
 AMA="Amazonas. Tres países se miran por encima del mismo río, y ninguno manda del todo.", VAU="Vaupés. Aquí se llega en avioneta o en canoa, y la noticia llega después.", GUA="Guainía. Los cerros de piedra ya estaban antes de cualquier bandera.",
 NAR="Nariño. El volcán echa humo despacio, como quien fuma y espera.", CAU="Popayán, blanca y callada. Las campanas dan la hora como si no pasara nada.", VAC="Cali. Suena salsa en una esquina y en la otra se apagan las luces.",
 CHO="Chocó. El río es la calle, el patio y el cementerio.", HUI="Huila. El desierto de la Tatacoa guarda el calor hasta la medianoche.", TOL="Tolima. En Ibagué hay un piano en cada casa y una ausencia en muchas.",
 QUI="Quindío. Las palmas de cera son tan altas que parecen puestas ahí para vigilar.", RIS="Risaralda. Debajo del viaducto pasa todo lo que arriba no se quiere ver.", CAL="Caldas. Café, neblina y curvas donde no se ve al que viene.",
 ANT="Medellín. Las comunas prenden sus luces y desde lejos parecen un pesebre.", COR="Córdoba. Pastos planos, ganado blanco y cercas muy largas.", MET="Meta. El río se pinta de colores unos meses al año. Este es uno de esos.",
 CAS="Casanare. Los pozos de petróleo cabecean toda la noche sin dormir.", ARA="Arauca. Del otro lado del río es otro país, pero es la misma gente.", VID="Vichada. Llano hasta donde alcanza la vista, y después más llano.",
 SUC="Sucre. En la plaza están los nombres de los que faltan, pintados a mano.", BOL="Cartagena. Las murallas se hicieron contra los piratas. Estos entraron por la puerta.", ATL="Barranquilla. Hay carnaval, y con máscara todos se parecen.",
 MAG="La Sierra Nevada. Los mayores dicen que aquí queda el corazón del mundo.", CES="Cesar. Un acordeón suena lejos, y nadie baila.", LAG="La Guajira. El viento borra las huellas en una hora.",
 SAP="San Andrés. El mar tiene siete colores y los barcos sin luces prefieren el negro.", NSA="Norte de Santander. El puente está lleno de gente que cruza con la casa en una maleta.", SAN="Santander. El cañón devuelve cada disparo tres veces.",
 BOY="Boyacá. En este puente empezó el país. Hoy hay otra vez hombres armados en las dos orillas.", CUN="Cundinamarca. La laguna fue sagrada, y todavía hace callar a la gente.", DC="Bogotá. Llueve sobre el Capitolio y sobre los que duermen en la calle, por igual.")
sal = dict(lugares=LUGAR, finales=FIN, final_texto="Ya estamos aquí, y todo el país está mirando. ¿Cómo termina esto?", final_opciones=dict(verdad="Con la verdad completa, en público, caiga quien caiga.", orden="Con un juez y sin cámaras.", guerra="Con balas, como empezó.", precio="Estas pruebas valen una fortuna. Que paguen."), nota="Generado por tools/voces/bandos_src.py", bandos=B, dilemas={k: [dict(quien=q, text=t, opts=o) for q, t, o in v] for k, v in D.items()})
assert len(LUGAR) == 33
for i, b in B.items(): assert len(b['discursos']) == 5, i
assert all(len(v) == 16 for v in D.values()), {k: len(v) for k, v in D.items()}
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'Assets/TEL/Resources/Datos/bandos.json'); json.dump(sal, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('bandos.json:', len(B), 'bandos,', sum(len(x) for b in B.values() for x in b['discursos']) + sum(3 for b in B.values() for _ in b['misiones']), 'líneas de diálogo,', os.path.getsize(p) // 1024, 'KB')
