// Misión de un departamento: lee el nivel (campaña u operación), coloca al jugador, enemigos, aliados, civiles,
// rehenes y objetivos en los marcadores de la escena, sigue el progreso y cierra con la decisión moral y el resultado.
using System.Collections;
using System.Collections.Generic;
using Unity.AI.Navigation;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace TEL
{
    public class Interactuable : MonoBehaviour
    {
        public string texto = "Usar"; public float radio = 2.6f, duracion; public System.Action accion; public bool hecho, botin; // botin: cosas del suelo, no son objetivo
    }

    public class Mision : MonoBehaviour
    {
        public static Mision I;
        public Nivel nivel; public bool terminada, enCurso; float tInicio;
        // mientras cargan, hablan y pasa el video de la presentación (y 3 segundos más) nadie ve a nadie ni dispara
        public static bool Presentacion => I && !I.terminada && !I.enCurso;
        public static bool Quieta => Presentacion || I && !I.terminada && Time.time < I.tInicio + 3;
        public static void RompeCalma() { if (I && I.enCurso) I.tInicio = -9; } // si el jugador dispara primero, se acaba la calma
        public int bajasEnemigas, civilesMuertos, totalEnemigos, hechos, meta; public float tiempo, tDefensa;
        public string textoObjetivo = ""; public Vector3? destino;
        Transform marcas; Vector3 extraccion; bool irAExtraccion; IA jefe; readonly List<IA> rehenes = new List<IA>();
        readonly List<Interactuable> usables = new List<Interactuable>(); Interactuable usando; float tUsando;
        float tOleada; string faccionEnemiga;

        void Awake() { I = this; Juego.Asegurar(); }
        IEnumerator Start()
        {
            nivel = Juego.I.nivelActual;
            if (nivel == null) { var camp = Datos.Campana(Juego.I.P.rol); nivel = camp.Find(n => n.id == SceneManager.GetActiveScene().name) ?? (camp.Count > 0 ? camp[0] : null); Juego.I.nivelActual = nivel; }
            if (nivel == null) { Debug.LogError("No hay datos de niveles. Ejecuta Tierra en Llamas → 1. Configurar proyecto."); yield break; }
            marcas = GameObject.Find("TEL_Marcadores")?.transform;
            foreach (var s in FindObjectsByType<NavMeshSurface>(FindObjectsSortMode.None)) if (s.navMeshData == null) Debug.LogWarning("Esta escena no tiene navegación guardada; repite el paso 3.");
            var ter = Terrain.activeTerrain; bool movil = Application.isMobilePlatform;
            if (ter) { ter.treeDistance = movil ? 130 : 300; ter.detailObjectDistance = movil ? 30 : 60; ter.treeMaximumFullLODCount = movil ? 60 : 150; ter.heightmapPixelError = movil ? 10 : 5; ter.basemapDistance = movil ? 60 : 150; if (movil) ter.detailObjectDensity = 0.5f; }
            var amb = FindAnyObjectByType<Ambiente>(); if (amb) { try { amb.Aplicar(nivel.hora, nivel.clima); } catch (System.Exception ex) { Debug.LogException(ex); } }
            // pantalla de carga: todo lo pesado pasa detrás de ella (antes se veía el juego "pegado" al empezar)
            var carga = UI.Lienzo("Carga", 999); UI.Panel(carga.transform, "fondo", Vector2.zero, Vector2.one, Color.black);
            var tCarga = UI.Texto(carga.transform, "Cargando " + nivel.titulo + "…", 34, TextAnchor.MiddleCenter, UI.Claro, new Vector2(0, 0.45f), new Vector2(1, 0.55f));
            yield return null; yield return null;
            Construir();
            try { SueloLejano(); } catch (System.Exception ex) { Debug.LogException(ex); }
            // las montañas de relleno del horizonte se veían grises y cortadas: el cielo real (HDRI) ya trae las montañas
            var hz = GameObject.Find("Horizonte"); if (hz) hz.SetActive(false);
            // el agua se ve también desde abajo (antes desaparecía al meterse al río) y se puede nadar
            Ambiente.NivelAgua = float.NegativeInfinity; Ambiente.Secar();
            foreach (var r in FindObjectsByType<MeshRenderer>(FindObjectsSortMode.None))
            {
                if (r.name != "Agua" && r.name != "Laguna") continue; foreach (var m in r.materials) m.SetFloat("_Cull", 0);
                if (r.name == "Agua") Ambiente.NivelAgua = r.transform.position.y; else Ambiente.Lagunas.Add((r.transform.position, r.transform.lossyScale.x / 2));
            }
            HUD.Crear();
            // después de dibujar el mapa: el bosque en grupos y las casas en pocas mallas (antes eran miles de dibujos por cuadro)
            Unificador.Hacer(); Bosque.Crear(ter);
            Juego.I.AplicarCalidad();
            var brief = new List<Linea>(nivel.brief);
            // calentamiento: la cámara mira a todos lados unos cuadros (compila los sombreadores y sube texturas a la gráfica),
            // y se cargan de una vez las voces de la presentación; así la película y la partida no se traban la primera vez
            tCarga.text = "Preparando gráficos…"; var camJ = Jugador.I ? Jugador.I.cam : Camera.main;
            if (camJ)
            {
                var pos0 = camJ.transform.position; var rot0 = camJ.transform.rotation; var focos = new List<Vector3> { pos0 };
                foreach (var t in Varios("Caserio")) focos.Add(t.position + Vector3.up * 25); foreach (var t in Varios("Puesto")) focos.Add(t.position + Vector3.up * 25);
                foreach (var f in focos) for (int i = 0; i < 6; i++) { camJ.transform.SetPositionAndRotation(f, Quaternion.Euler(i == 5 ? 60 : 12, i * 72, 0)); yield return null; }
                camJ.transform.SetPositionAndRotation(pos0, rot0);
            }
            foreach (var l in brief) Voces.Linea(l.quien, l.texto);
            Musica.Precargar();
            yield return null; Object.Destroy(carga.gameObject);
            if (HUD.VerControles) { Jugador.I.bloqueado = true; yield return HUD.I.Controles(); Jugador.I.bloqueado = false; }
            if (brief.Count > 0)
            {
                // presentación tipo película: la cámara recorre la zona (campamentos, caseríos, el objetivo) mientras hablan
                Jugador.I.bloqueado = true; HUD.I?.Cine(true); Jugador.I.EnEscena(true); cine = true; var rec = StartCoroutine(Recorrido());
                yield return Dialogos.Mostrar(brief);
                cine = false; StopCoroutine(rec); HUD.I?.Cine(false); Jugador.I.EnEscena(false); Jugador.I.bloqueado = false;
            }
            enCurso = true; tInicio = Time.time; HUD.I.Aviso(nivel.titulo, 4);
        }
        public static Vector3 SueloPublico(Vector3 p) => Suelo(p);
        bool cine;
        // Presentación: el pueblo, los campamentos y su gente. La cámara trabaja como un camarógrafo: bajita, dentro del claro (donde
        // no hay árboles), y antes de cada toma prueba varios sitios y descarta los que quedan tapados por un tronco, una copa o una pared.
        struct Toma { public Vector3 p0, p1, m0, m1; public float f0, f1, dur; public float nota; }
        IEnumerator Recorrido()
        {
            var cam = Jugador.I.cam; if (!cam) yield break; var ter = Terrain.activeTerrain; float Alto(Vector3 p) => ter ? ter.SampleHeight(p) + ter.transform.position.y : p.y;
            var cas = Varios("Caserio"); var pue = Varios("Puesto"); var jug = Jugador.I.transform; int nc = 0, np = 0;
            // orden de las tomas: P pueblo de lejos, C calle del pueblo, M campamento alrededor del fogón, G gente del campamento, J jugador
            string guion = cas.Count > 0 && pue.Count > 0 ? "PCMGCMPGMC" : cas.Count > 0 ? "PCCPCC" : pue.Count > 0 ? "MGMGMG" : "J"; int k = 0;
            Vector3 ultimo = Vector3.zero;
            while (cine)
            {
                char que = guion[k % guion.Length]; k++; bool pueblo = que == 'P' || que == 'C'; Vector3 sitio = que == 'J' ? jug.position : pueblo ? cas[(nc++ / 2) % cas.Count].position : pue[(np++ / 2) % pue.Count].position; sitio.y = Alto(sitio);
                var t = Encuadrar(que, sitio, Alto, ultimo); ultimo = t.p1; float x = 0;
                while (x < t.dur && cine)
                {
                    x += Time.deltaTime; float u = Mathf.Clamp01(x / t.dur), s = Mathf.Lerp(u, Mathf.SmoothStep(0, 1, u), 0.6f); var p = Vector3.Lerp(t.p0, t.p1, s); p.y = Mathf.Max(p.y, Alto(p) + 0.9f);
                    // respiración de cámara al hombro, casi imperceptible
                    float n = Time.time * 0.55f; var mira = Vector3.Lerp(t.m0, t.m1, s) + new Vector3(Mathf.PerlinNoise(n, 0) - 0.5f, Mathf.PerlinNoise(0, n) - 0.5f, Mathf.PerlinNoise(n, n) - 0.5f) * 0.14f;
                    cam.transform.SetPositionAndRotation(p, Quaternion.LookRotation(mira - p)); cam.fieldOfView = Mathf.Lerp(t.f0, t.f1, s); yield return null;
                }
            }
        }
        // la persona más cercana al sitio (para que la toma tenga vida)
        static IA Alguien(Vector3 c, float r, int salto)
        {
            var l = new List<IA>(); foreach (var ia in IA.Todos) if (ia && ia.salud.vivo && (ia.transform.position - c).sqrMagnitude < r * r) l.Add(ia); if (l.Count == 0) return null;
            l.Sort((a, b) => (a.transform.position - c).sqrMagnitude.CompareTo((b.transform.position - c).sqrMagnitude)); return l[Mathf.Min(salto, l.Count - 1)];
        }
        Toma Encuadrar(char que, Vector3 sitio, System.Func<Vector3, float> Alto, Vector3 anterior)
        {
            Toma mejor = default; mejor.nota = -1e9f; var ia = que == 'C' ? Alguien(sitio, 26, Random.Range(0, 4)) : que == 'G' ? Alguien(sitio, 15, Random.Range(0, 3)) : null;
            Vector3 foco = ia ? ia.transform.position : sitio; float a0 = Random.Range(0f, 360f);
            for (int i = 0; i < 22; i++)
            {
                float a = (a0 + i * 360f / 11 + (i >= 11 ? 16 : 0)) * Mathf.Deg2Rad, giro = (i % 2 == 0 ? 1 : -1); Vector3 P(float ang, float d, float h) { var q = foco + new Vector3(Mathf.Sin(ang), 0, Mathf.Cos(ang)) * d; q.y = Mathf.Max(Alto(q), Alto(foco) - 1) + h; return q; }
                Toma t; float ach = i >= 11 ? 0.75f : 1; // la segunda vuelta prueba más cerca
                switch (que)
                {
                    case 'P': t = new Toma { p0 = P(a, 27 * ach, 9.5f), p1 = P(a + giro * 0.45f, 17 * ach, 4.6f), m0 = foco + Vector3.up * 2.5f, m1 = foco + Vector3.up * 1.6f, f0 = 52, f1 = 46, dur = 6.5f }; break;       // grúa que baja sobre la plaza
                    case 'C': t = new Toma { p0 = P(a, 8.5f * ach, 1.7f), p1 = P(a + giro * 0.62f, 6 * ach, 1.55f), m0 = foco + Vector3.up * 1.25f, m1 = foco + Vector3.up * 1.35f, f0 = 44, f1 = 38, dur = 5.5f }; break;   // a la altura de los ojos, con la gente
                    case 'M': t = new Toma { p0 = P(a, 13 * ach, 3.6f), p1 = P(a + giro * 0.8f, 8 * ach, 1.9f), m0 = foco + Vector3.up * 1.2f, m1 = foco + Vector3.up * 0.9f, f0 = 48, f1 = 42, dur = 6f }; break;           // vuelta alrededor del fogón
                    case 'G': t = new Toma { p0 = P(a, 5.2f * ach, 1.5f), p1 = P(a + giro * 0.5f, 3.6f * ach, 1.45f), m0 = foco + Vector3.up * 1.2f, m1 = foco + Vector3.up * 1.4f, f0 = 42, f1 = 34, dur = 5f }; break;      // retrato de un combatiente
                    default: t = new Toma { p0 = P(a, 7, 3.2f), p1 = P(a + giro * 0.4f, 3.4f, 1.8f), m0 = foco + Vector3.up * 1.2f, m1 = foco + Vector3.up * 1.4f, f0 = 50, f1 = 44, dur = 5.5f }; break;
                }
                float nota = Random.value * 0.4f - (i >= 11 ? 0.6f : 0);
                for (int s = 0; s <= 4; s++)
                {
                    float u = s / 4f; var p = Vector3.Lerp(t.p0, t.p1, u); var m = Vector3.Lerp(t.m0, t.m1, u); var d = m - p; float largo = d.magnitude;
                    if (Physics.CheckSphere(p, 0.45f, ~0, QueryTriggerInteraction.Ignore)) nota -= 5;                                                                 // metida en una pared
                    if (Physics.Raycast(p, d / largo, out var h, largo - 0.9f, ~0, QueryTriggerInteraction.Ignore) && !(ia && h.collider.transform.IsChildOf(ia.transform))) nota -= 2.2f * (1 - h.distance / largo) + 0.8f; // algo tapa
                    if (Bosque.I) nota -= Bosque.I.Tapa(p, m) * 2.5f;                                                                                                  // copas o troncos delante
                }
                if (anterior != Vector3.zero) nota += Mathf.Min(1, (t.p0 - anterior).magnitude / 25) * 0.3f; var sol = RenderSettings.sun; if (sol) nota += Vector3.Dot((t.m0 - t.p0).normalized, -sol.transform.forward) * 0.35f; // un poco a contraluz se ve más cine
                t.nota = nota; if (nota > mejor.nota) mejor = t;
            }
            return mejor;
        }
        public void Usable(Interactuable u) { usables.RemoveAll(x => !x); usables.Add(u); }
        // armas, munición, granadas y botiquines tirados: dentro de las carpas y casas de los puestos, en sus alrededores y en el pueblo
        void RegarBotin(List<Transform> puestos, List<Transform> caserios, Jugador j)
        {
            int k = 0; foreach (var m in Varios("Botin")) if (k++ < 36) Botin.Azar(m.position, j.arsenal);
            foreach (var pu in puestos) for (int i = 0; i < 3; i++) { var c = Random.insideUnitCircle.normalized * Random.Range(4f, 12f); Botin.Azar(pu.position + new Vector3(c.x, 0, c.y), j.arsenal); }
            for (int i = 0; i < Mathf.Min(8, caserios.Count * 2); i++) { var c = Random.insideUnitCircle.normalized * Random.Range(6f, 16f); Botin.Azar(caserios[i % caserios.Count].position + new Vector3(c.x, 0, c.y), j.arsenal, true); }
        }
        public bool HayUsable(Vector3 p) => Cercano(p) != null;
        Transform M(string n) => marcas ? marcas.Find(n) : null;
        List<Transform> Varios(string prefijo) { var l = new List<Transform>(); if (marcas) foreach (Transform t in marcas) if (t.name.StartsWith(prefijo)) l.Add(t); return l; }
        Vector3 Pos(string n, Vector3 def) { var t = M(n); return t ? t.position : def; }
        // altura del suelo: la del terreno (sin caer encima de los árboles) o la de un piso cercano (palafitos, plazas)
        static Vector3 Suelo(Vector3 p)
        {
            var t = Terrain.activeTerrain; if (t) p.y = t.SampleHeight(p) + t.transform.position.y;
            if (Physics.Raycast(p + Vector3.up * 2.5f, Vector3.down, out var h, 5, ~0, QueryTriggerInteraction.Ignore)) p.y = h.point.y;
            else if (!t && Physics.Raycast(p + Vector3.up * 200, Vector3.down, out h, 400, ~0, QueryTriggerInteraction.Ignore)) p = h.point;
            return p;
        }

        void Construir()
        {
            var P = Juego.I.P; int dif = Mathf.Clamp(P.dificultad, 0, 3);
            string miFaccion = nivel.esOperacion ? (nivel.bando == "Guerrilla" || nivel.bando == "FrenteAmazonico" ? "FrenteAmazonico" : "FuerzaNacional") : Bandos.Faccion(P.rol);
            Vector3 spawn = Suelo(Pos("Spawn", Vector3.zero)); var sp = M("Spawn");
            var j = Jugador.Crear(spawn, sp ? sp.eulerAngles.y : 0, miFaccion);
            // armas: las de la operación, o las del rol más las ganadas avanzando en la campaña
            List<string> armas = nivel.esOperacion && nivel.armas != null && nivel.armas.Count > 0 ? new List<string>(nivel.armas) : Bandos.Textos(Bandos.Id(P.rol), "armas"); if (armas.Count == 0) armas = RolArmas(P.rol);
            if (!nivel.esOperacion) { var camp = Datos.Campana(P.rol); int idx = Mathf.Max(0, camp.FindIndex(x => x.id == nivel.id)); string[] extra = P.rol == "soldado" ? new[] { armas.Contains("m4a1") ? "galil" : "m4a1", "remington870", "dragunov", "m60", "rpg7" } : new[] { "remington870", "mini_uzi", "dragunov", "m60", "rpg7" }; for (int i = 0; i < Mathf.Min(extra.Length, idx / 5); i++) if (!armas.Contains(extra[i])) armas.Add(extra[i]); }
            if (!armas.Contains("machete")) armas.Insert(0, "machete");
            foreach (var a in armas) j.arsenal.Dar(a); j.arsenal.MejorArma();
            extraccion = Suelo(Pos("Extraccion", spawn + new Vector3(60, 0, 60)));
            // enemigos en los puestos (campamentos, caseríos tomados, retenes)
            var puestos = Varios("Puesto"); if (puestos.Count == 0) puestos.Add(transform);
            float[] cuantos = { 1.0f, 1.5f, 1.9f, 2.3f }; // más enemigos por misión (según la dificultad)
            void Grupo(GrupoEnemigo g)
            {
                if (g == null) return; int n = Mathf.Max(1, Mathf.RoundToInt(g.n * cuantos[dif]));
                for (int i = 0; i < n; i++) { var pu = puestos[i % puestos.Count]; var ia = IA.Crear(Suelo(pu.position + new Vector3(Random.Range(-7f, 7f), 0, Random.Range(-7f, 7f))), g.faccion, RolIA.Enemigo, g.tipos.Count > 0 ? g.tipos[i % g.tipos.Count] : "fusilero"); Registrar(ia); }
            }
            Grupo(nivel.e); Grupo(nivel.e2); faccionEnemiga = nivel.e != null ? nivel.e.faccion : "Halcones";
            // uno de cada cuatro enemigos patrulla entre los puestos y el caserío (en parejas, como en la realidad)
            var rondas = new List<Vector3>(); foreach (var pu in puestos) rondas.Add(Suelo(pu.position)); foreach (var c in Varios("Caserio")) rondas.Add(Suelo(c.position + new Vector3(25, 0, 0)));
            if (rondas.Count > 1) { int k = 0; foreach (var ia in IA.Todos) if (ia && ia.rol == RolIA.Enemigo && !ia.ley && ia != jefe && k++ % 4 == 0) { int ini = Random.Range(0, rondas.Count); ia.patrulla = rondas.GetRange(ini, rondas.Count - ini); ia.patrulla.AddRange(rondas.GetRange(0, ini)); } }
            // tripulación de la Fuerza Aérea esperando en el punto de extracción (misiones de la Fuerza Pública)
            if (miFaccion == "FuerzaNacional") for (int i = 0; i < 2; i++) { var fac = IA.Crear(Suelo(extraccion + new Vector3(i * 3 - 1.5f, 0, 4)), miFaccion, RolIA.Aliado, "fusilero", 1, false, "FuerzaAerea"); fac.quieto = true; }
            // aliados junto al jugador
            for (int i = 0; i < nivel.aliados; i++) IA.Crear(spawn + j.transform.right * (i % 2 == 0 ? 2.5f : -2.5f) - j.transform.forward * (2 + i), miFaccion, RolIA.Aliado);
            // civiles en el caserío
            var caserios = Varios("Caserio"); if (caserios.Count == 0) caserios = puestos;
            bool libre = nivel.obj != null && nivel.obj.tipo == "libre";
            for (int i = 0; i < nivel.civiles; i++) { var c = IA.Crear(Suelo(caserios[i % caserios.Count].position + new Vector3(Random.Range(-10f, 10f), 0, Random.Range(-10f, 10f))), "Civiles", RolIA.Civil); c.salud.alMorir += (p, f) => { civilesMuertos++; if (libre) { ModoLibre.I?.Delito(2, "Mataste a un civil"); return; } Juego.I.P.hum = Mathf.Max(0, Juego.I.P.hum - 4); HUD.I?.Aviso("Murió un civil. La gente lo va a recordar."); }; }
            Charlas.Crear(transform);
            // vehículos: los tuyos junto a ti, motos y camionetas en los caseríos, taxis en la ciudad, aeronaves
            PonerVehiculos(spawn, miFaccion, caserios, libre);
            // tráfico con conductor por los caminos y animales según la región
            var puntosRuta = new List<Vector3>(); foreach (var c in caserios) puntosRuta.Add(Suelo(c.position)); foreach (var pu in Varios("Puesto")) puntosRuta.Add(Suelo(pu.position));
            Trafico.Cargar(Varios("Via_")); Trafico.Crear(puntosRuta, libre ? 4 : 2);
            var abiertos = new List<Vector3>(); foreach (var cu in Varios("Cultivo")) abiertos.Add(cu.position); if (abiertos.Count == 0) foreach (var c in caserios) abiertos.Add(c.position + new Vector3(35, 0, 25));
            var casPos = new List<Vector3>(); foreach (var c in caserios) casPos.Add(c.position);
            try { Fauna.Poblar(nivel.bioma, nivel.hora, casPos, abiertos); } catch (System.Exception ex) { Debug.LogWarning("Fauna: " + ex.Message); }
            if (libre)
            {
                var pts = new List<Vector3>(); foreach (var c in caserios) pts.Add(c.position); foreach (var pu in puestos) if (pu != transform) pts.Add(pu.position); if (pts.Count == 0) pts.Add(spawn + j.transform.forward * 40);
                bool ciudad = false; foreach (var c in caserios) if (c.name == "Caserio_c") ciudad = true;
                ModoLibre.Iniciar(transform, pts, P.rol == "soldado", ciudad);
            }
            // objetivo
            var o = nivel.obj; meta = Mathf.Max(1, o.n);
            switch (o.tipo)
            {
                case "recuperar": Colocar("Intel", meta, o.accion ?? "Recoger documentos", 0, () => { hechos++; Sfx.Plano(Sfx.Clic("papel", 900, 0.2f, 0.3f)); }); break;
                case "sabotaje": Colocar("Objetivo", meta, o.accion ?? "Poner carga explosiva", 3, null, true); break;
                case "rescatar":
                    var rs = Varios("Rehen"); for (int i = 0; i < meta; i++) { Vector3 p = rs.Count > 0 ? rs[i % rs.Count].position : puestos[i % puestos.Count].position + Vector3.right * 3; var r = IA.Crear(Suelo(p), "Civiles", RolIA.Rehen); rehenes.Add(r); var u = r.gameObject.AddComponent<Interactuable>(); u.texto = o.accion ?? "Liberar rehén"; u.duracion = 1.5f; var rr = r; u.accion = () => { rr.Liberar(); hechos++; }; usables.Add(u); r.salud.alMorir += (pp, ff) => { Fallar("Mataron a un rehén."); }; }
                    break;
                case "jefe":
                    var pj = M("Jefe") ?? puestos[0]; string tipo = string.IsNullOrEmpty(nivel.jefeTipo) ? "ametrallador" : nivel.jefeTipo;
                    jefe = IA.Crear(Suelo(pj.position), faccionEnemiga, RolIA.Enemigo, tipo, Mathf.Max(2, (nivel.jefeHp > 0 ? nivel.jefeHp : 400) / 100f));
                    jefe.nombreJefe = string.IsNullOrEmpty(nivel.jefeNombre) ? (o.jefe ?? "el jefe") : nivel.jefeNombre; Registrar(jefe);
                    for (int i = 0; i < 3; i++) Registrar(IA.Crear(Suelo(pj.position + Random.insideUnitSphere * 5), faccionEnemiga, RolIA.Enemigo, "fusilero"));
                    break;
                case "defender": tDefensa = o.t > 0 ? o.t : 120; break;
            }
            MarcadorExtraccion(o.tipo == "extraccion");
            try { RegarBotin(puestos, caserios, j); } catch (System.Exception ex) { Debug.LogException(ex); }
            if (o.tipo == "libre") Destroy(haz);
            Actualizar();
        }
        // anillo de tierra alrededor del terreno hasta las montañas del horizonte: así no se ve el borde al volar
        static void SueloLejano()
        {
            var T = Terrain.activeTerrain; if (!T) return; Vector3 o = T.GetPosition(), tam = T.terrainData.size; float agua = -1e4f; var a = GameObject.Find("Agua"); if (a) agua = a.transform.position.y;
            const int N = 96; const float LEJOS = 900; var ver = new List<Vector3>(); var uv = new List<Vector2>(); var tri = new List<int>(); float suma = 0;
            var borde = new Vector3[N];
            for (int i = 0; i < N; i++)
            {
                float t = i / (float)N * 4; int lado = (int)t; float f = t - lado; Vector3 p;
                switch (lado) { case 0: p = new Vector3(f, 0, 0); break; case 1: p = new Vector3(1, 0, f); break; case 2: p = new Vector3(1 - f, 0, 1); break; default: p = new Vector3(0, 0, 1 - f); break; }
                p = o + new Vector3(p.x * tam.x, 0, p.z * tam.z); p.y = T.SampleHeight(p) + o.y - 0.05f; borde[i] = p; suma += p.y;
            }
            float medio = suma / N; Vector3 centro = o + new Vector3(tam.x / 2, 0, tam.z / 2);
            for (int i = 0; i < N; i++)
            {
                var p = borde[i]; var d = p - centro; d.y = 0; var q = centro + d.normalized * LEJOS; q.y = p.y < agua + 0.3f ? agua - 4 : Mathf.Min(p.y, medio) - 6f; // siempre baja hacia afuera: nunca queda una pared sobre el terreno
                ver.Add(p); ver.Add(q); uv.Add(new Vector2(p.x, p.z) / 8f); uv.Add(new Vector2(q.x, q.z) / 8f);
                int k = i * 2, n2 = ((i + 1) % N) * 2; tri.AddRange(new[] { k, k + 1, n2, n2, k + 1, n2 + 1 });
            }
            var malla = new Mesh { name = "SueloLejano" }; malla.SetVertices(ver); malla.SetUVs(0, uv); malla.SetTriangles(tri, 0); malla.RecalculateNormals(); malla.RecalculateBounds();
            if (malla.normals.Length > 0 && malla.normals[0].y < 0) { tri.Clear(); for (int i = 0; i < N; i++) { int k = i * 2, n2 = ((i + 1) % N) * 2; tri.AddRange(new[] { k, n2, k + 1, n2, n2 + 1, k + 1 }); } malla.SetTriangles(tri, 0); malla.RecalculateNormals(); }
            var go = new GameObject("SueloLejano"); go.AddComponent<MeshFilter>().sharedMesh = malla; var r = go.AddComponent<MeshRenderer>(); go.AddComponent<MeshCollider>().sharedMesh = malla;
            var m = new Material(Sombreadores.Lit); var capas = T.terrainData.terrainLayers;
            if (capas != null && capas.Length > 0 && capas[0] && capas[0].diffuseTexture) { m.mainTexture = capas[0].diffuseTexture; m.color = Color.Lerp(Color.white, new Color(0.7f, 0.75f, 0.6f), 0.3f); } else m.color = new Color(0.25f, 0.33f, 0.18f);
            m.SetFloat("_Smoothness", 0.05f); r.sharedMaterial = m; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
        }
        void PonerVehiculos(Vector3 spawn, string miFaccion, List<Transform> caserios, bool libre)
        {
            bool fp = miFaccion == "FuerzaNacional"; var jt = Jugador.I.transform; float yaw = jt.eulerAngles.y;
            Poner(fp ? TipoVehiculo.Jeep : TipoVehiculo.Camioneta, spawn + jt.right * 7 + jt.forward * 3, yaw, fp);
            Poner(fp ? TipoVehiculo.Camioneta : TipoVehiculo.Moto, spawn - jt.right * 6 + jt.forward * 3, yaw, fp);
            int k = 0;
            foreach (var c in caserios)
            {
                if (k++ >= 5) break; bool ciudad = c.name == "Caserio_c"; var off = Random.insideUnitCircle.normalized * Random.Range(12f, 20f);
                Poner(ciudad ? TipoVehiculo.Taxi : (k % 2 == 0 ? TipoVehiculo.Moto : TipoVehiculo.Camioneta), c.position + new Vector3(off.x, 0, off.y), Random.Range(0, 360));
                if (ciudad) { Poner(TipoVehiculo.Taxi, c.position + new Vector3(-off.x, 0, -off.y), Random.Range(0, 360)); Poner(TipoVehiculo.Moto, c.position + new Vector3(off.y, 0, -off.x), Random.Range(0, 360)); }
            }
            if (fp && !libre) Poner(TipoVehiculo.Helicoptero, extraccion + new Vector3(16, 0, -12), Random.Range(0, 360), true);
            if (libre)
            {
                Poner(TipoVehiculo.Avioneta, spawn + jt.forward * 40 + jt.right * 18, yaw);
                Poner(TipoVehiculo.HelicopteroCivil, spawn + jt.forward * 28 - jt.right * 22, yaw);
                Poner(TipoVehiculo.Avion, spawn + jt.forward * 60 - jt.right * 12, yaw, true);
                Poner(TipoVehiculo.Helicoptero, spawn - jt.forward * 30 + jt.right * 10, yaw, true);
            }
        }
        // busca un sitio libre (sin casas ni árboles encima) cerca del punto pedido
        public static Vehiculo Poner(TipoVehiculo t, Vector3 p, float rot, bool militar = false)
        {
            float r = t == TipoVehiculo.Helicoptero || t == TipoVehiculo.Avion || t == TipoVehiculo.Avioneta ? 7f : t == TipoVehiculo.HelicopteroCivil ? 5f : t == TipoVehiculo.Moto ? 1.2f : 2.8f;
            for (int i = 0; i < 12; i++)
            {
                var q = Suelo(p + (i == 0 ? Vector3.zero : new Vector3(Random.Range(-1f, 1f), 0, Random.Range(-1f, 1f)) * (6 + i * 3)));
                bool libreSitio = true; foreach (var c in Physics.OverlapSphere(q + Vector3.up * (r + 0.6f), r, ~0, QueryTriggerInteraction.Ignore)) if (!(c is TerrainCollider)) { libreSitio = false; break; }
                if (libreSitio) return Vehiculo.Crear(t, q, rot, militar);
            }
            return null;
        }
        static List<string> RolArmas(string rol)
        {
            var l = new List<string>(); var r = Json.D(Json.G(Datos.Roles, rol == "soldado" ? "soldado" : "guerrillero"));
            foreach (var a in Json.L(Json.G(r, "startWeapons"))) l.Add(a.ToString()); if (l.Count == 0) l.AddRange(new[] { "machete", "beretta92", "ak47" }); return l;
        }
        void Registrar(IA ia) { totalEnemigos++; ia.salud.alMorir += (p, f) => { bajasEnemigas++; if (ia == jefe) HUD.I?.Aviso("Cayó " + ia.nombreJefe + "."); Actualizar(); }; }
        void Colocar(string prefijo, int n, string texto, float dur, System.Action alHacer, bool carga = false)
        {
            var ms = Varios(prefijo); var puestos = Varios("Puesto");
            for (int i = 0; i < n; i++)
            {
                Vector3 p = ms.Count > 0 ? ms[i % ms.Count].position : (puestos.Count > 0 ? puestos[i % puestos.Count].position : Vector3.zero) + new Vector3(4, 0, 2);
                var go = carga ? Caja(Suelo(p), new Vector3(1.2f, 1.4f, 1.2f), new Color(0.3f, 0.32f, 0.25f)) : Caja(Suelo(p) + Vector3.up * 0.8f, new Vector3(0.35f, 0.08f, 0.25f), new Color(0.85f, 0.8f, 0.6f));
                if (!carga) { var mesa = Caja(Suelo(p) + Vector3.up * 0.38f, new Vector3(1, 0.76f, 0.6f), new Color(0.35f, 0.22f, 0.12f)); mesa.transform.SetParent(go.transform, true); }
                var luz = new GameObject("brillo").AddComponent<Light>(); luz.transform.SetParent(go.transform, false); luz.transform.localPosition = Vector3.up; luz.type = LightType.Point; luz.color = carga ? new Color(1, 0.4f, 0.2f) : new Color(1, 0.9f, 0.6f); luz.range = 3; luz.intensity = 1.2f; luz.shadows = LightShadows.None;
                var u = go.AddComponent<Interactuable>(); u.texto = texto; u.duracion = dur; var g = go;
                u.accion = carga ? (System.Action)(() => { hechos++; StartCoroutine(Volar(g, 5)); HUD.I?.Aviso("Carga puesta. ¡Aléjate!"); }) : () => { alHacer?.Invoke(); Destroy(g); };
                usables.Add(u);
            }
        }
        IEnumerator Volar(GameObject g, float t) { yield return new WaitForSeconds(t); if (g) { Efectos.Explosion(g.transform.position + Vector3.up, 10, 200, Jugador.I ? Jugador.I.salud : null); Destroy(g); } }
        static GameObject Caja(Vector3 p, Vector3 esc, Color c)
        {
            var g = GameObject.CreatePrimitive(PrimitiveType.Cube); g.transform.position = p + Vector3.up * esc.y * 0.5f * (esc.y > 0.5f ? 1 : 0); g.transform.localScale = esc;
            var m = new Material(Sombreadores.Lit); m.color = c; m.SetFloat("_Smoothness", 0.2f); g.GetComponent<Renderer>().sharedMaterial = m; return g;
        }
        GameObject haz;
        void MarcadorExtraccion(bool visible)
        {
            if (haz) Destroy(haz);
            haz = GameObject.CreatePrimitive(PrimitiveType.Cylinder); Destroy(haz.GetComponent<Collider>()); haz.name = "Extraccion"; haz.transform.position = extraccion + Vector3.up * 20; haz.transform.localScale = new Vector3(3, 20, 3);
            var m = new Material(Sombreadores.Unlit); m.SetFloat("_Surface", 1); m.SetInt("_SrcBlend", (int)UnityEngine.Rendering.BlendMode.SrcAlpha); m.SetInt("_DstBlend", (int)UnityEngine.Rendering.BlendMode.One); m.SetInt("_ZWrite", 0); m.renderQueue = 3000; m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT"); m.color = new Color(0.4f, 1f, 0.5f, 0.12f);
            haz.GetComponent<Renderer>().sharedMaterial = m; haz.GetComponent<Renderer>().shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; haz.SetActive(visible);
        }
        void Actualizar()
        {
            if (terminada) return; var o = nivel.obj; string t;
            switch (o.tipo)
            {
                case "eliminar": t = "Neutraliza a los enemigos (" + bajasEnemigas + "/" + totalEnemigos + ")"; if (bajasEnemigas >= totalEnemigos) Ganar(); break;
                case "jefe": t = "Elimina a " + (jefe ? jefe.nombreJefe : "el jefe"); if (jefe == null || !jefe.salud.vivo) Ganar(); break;
                case "recuperar": t = hechos < meta ? (o.etiqueta ?? "Recupera los documentos") + " (" + hechos + "/" + meta + ")" : "Llega al punto de extracción"; irAExtraccion = hechos >= meta; break;
                case "sabotaje": t = hechos < meta ? (o.etiqueta ?? "Sabotea los objetivos") + " (" + hechos + "/" + meta + ")" : "Llega al punto de extracción"; irAExtraccion = hechos >= meta; break;
                case "rescatar": t = hechos < meta ? (o.etiqueta ?? "Libera a los rehenes") + " (" + hechos + "/" + meta + ")" : "Llévalos al punto de extracción"; irAExtraccion = hechos >= meta; break;
                case "defender": t = "Resiste: " + Mathf.CeilToInt(Mathf.Max(0, tDefensa)) + " s"; if (tDefensa <= 0) Ganar(); break;
                case "libre": t = "Modo libre · " + nivel.dept + "\nE: subir o bajar de carros, motos, helicópteros y aviones"; irAExtraccion = false; break;
                default: t = "Llega al punto de extracción"; irAExtraccion = true; break;
            }
            if (!string.IsNullOrEmpty(o.texto) && hechos == 0 && bajasEnemigas == 0) t = o.texto + "\n" + t;
            textoObjetivo = t; if (haz) haz.SetActive(irAExtraccion);
            destino = irAExtraccion ? extraccion : (Vector3?)SiguienteUsable();
        }
        Vector3? SiguienteUsable() { foreach (var u in usables) if (u && !u.hecho && !u.botin) return u.transform.position; if (jefe && jefe.salud.vivo) return jefe.transform.position; return null; }

        void Update()
        {
            if (!enCurso || terminada || !Jugador.I) return;
            tiempo += Time.deltaTime; var o = nivel.obj;
            if (o.tipo == "defender")
            {
                tDefensa -= Time.deltaTime; tOleada -= Time.deltaTime;
                if (tOleada <= 0) { tOleada = 22; var ps = Varios("Puesto"); for (int i = 0; i < 3 + Juego.I.P.dificultad; i++) { var p = ps.Count > 0 ? ps[Random.Range(0, ps.Count)].position : Jugador.I.transform.position + Random.onUnitSphere * 50; var ia = IA.Crear(Suelo(p), faccionEnemiga, RolIA.Enemigo, i % 3 == 2 ? "ametrallador" : "fusilero"); ia.alerta = true; Registrar(ia); } }
                if (Mathf.FloorToInt(tDefensa) != Mathf.FloorToInt(tDefensa + Time.deltaTime)) Actualizar();
            }
            if (irAExtraccion && (Jugador.I.transform.position - extraccion).sqrMagnitude < 36)
            {
                bool todos = true; foreach (var r in rehenes) if (r && r.salud.vivo && (r.transform.position - extraccion).sqrMagnitude > 225) todos = false;
                if (todos) Ganar(); else HUD.I?.Aviso("Espera a que lleguen los rehenes.");
            }
            // interacción mantenida
            if (usando) { tUsando += Time.deltaTime; HUD.I?.Progreso(tUsando / usando.duracion); if ((usando.transform.position - Jugador.I.transform.position).sqrMagnitude > usando.radio * usando.radio * 1.5f) { usando = null; HUD.I?.Progreso(-1); } else if (tUsando >= usando.duracion) { var u = usando; usando = null; HUD.I?.Progreso(-1); Hacer(u); } }
            var cerca = Cercano(Jugador.I.transform.position); string ind = cerca ? cerca.texto : null;
            if (!cerca && !Jugador.I.vehiculo) { var vc = Jugador.Cercano(Jugador.I.transform.position); if (vc) ind = (vc.conIA ? "Quitar el carro: " : "Manejar: ") + vc.nombre; else { var cv = Conversar.Cercano(Jugador.I.transform.position); if (cv) ind = "Hablar con " + (cv.mujer ? "la vecina" : "el vecino"); } }
            HUD.I?.Indicacion(ind != null ? (Entrada.Tactil ? "Toca USAR: " : "E: ") + ind : null);
        }
        Interactuable Cercano(Vector3 p) { Interactuable mejor = null; float md = 1e9f; foreach (var u in usables) { if (!u || u.hecho) continue; float d = (u.transform.position - p).sqrMagnitude; if (d < u.radio * u.radio && d < md) { md = d; mejor = u; } } return mejor; }
        public void Usar(Jugador j) { var u = Cercano(j.transform.position); if (!u) return; if (u.duracion > 0) { usando = u; tUsando = 0; } else Hacer(u); }
        void Hacer(Interactuable u) { if (u.hecho) return; u.hecho = true; u.accion?.Invoke(); Actualizar(); }

        public void Ganar() { if (terminada) return; terminada = true; StartCoroutine(Cierre(true, null)); }
        public void Fallar(string porque) { if (terminada) return; terminada = true; StartCoroutine(Cierre(false, porque)); }
        IEnumerator Cierre(bool gano, string porque)
        {
            enCurso = false; yield return new WaitForSeconds(gano ? 1.5f : 2.5f);
            if (Jugador.I) Jugador.I.bloqueado = true; Cursor.lockState = CursorLockMode.None;
            if (gano)
            {
                if (nivel.eleccion != null && nivel.eleccion.opciones.Count > 0)
                {
                    int elegido = -1; yield return Dialogos.Elegir(nivel.eleccion, i => elegido = i);
                    if (elegido >= 0) Juego.I.AplicarOpcion(nivel, elegido);
                }
                if (nivel.outro.Count > 0) yield return Dialogos.Mostrar(nivel.outro);
                Juego.I.Completar(nivel);
                if (nivel.final && !nivel.esOperacion) { var fin = Juego.I.ElegirFinal(nivel); if (HUD.I) yield return HUD.I.Final(fin); }
            }
            HUD.I.Resultado(gano, porque, tiempo, bajasEnemigas, civilesMuertos);
        }
        void OnDestroy() { if (I == this) I = null; }
    }
}
