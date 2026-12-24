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
        public string texto = "Usar"; public float radio = 2.6f, duracion; public System.Action accion; public bool hecho;
    }

    public class Mision : MonoBehaviour
    {
        public static Mision I;
        public Nivel nivel; public bool terminada, enCurso;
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
            yield return null;
            Construir();
            HUD.Crear();
            Juego.I.AplicarCalidad();
            var brief = new List<Linea>(nivel.brief);
            if (brief.Count > 0) { Jugador.I.bloqueado = true; yield return Dialogos.Mostrar(brief); Jugador.I.bloqueado = false; }
            enCurso = true; HUD.I.Aviso(nivel.titulo, 4);
        }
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
            string miFaccion = nivel.esOperacion ? (nivel.bando == "Guerrilla" || nivel.bando == "FrenteAmazonico" ? "FrenteAmazonico" : "FuerzaNacional") : (P.rol == "soldado" ? "FuerzaNacional" : "FrenteAmazonico");
            Vector3 spawn = Suelo(Pos("Spawn", Vector3.zero)); var sp = M("Spawn");
            var j = Jugador.Crear(spawn, sp ? sp.eulerAngles.y : 0, miFaccion);
            // armas: las de la operación, o las del rol más las ganadas avanzando en la campaña
            List<string> armas = nivel.esOperacion && nivel.armas != null && nivel.armas.Count > 0 ? new List<string>(nivel.armas) : RolArmas(P.rol);
            if (!nivel.esOperacion) { var camp = Datos.Campana(P.rol); int idx = Mathf.Max(0, camp.IndexOf(nivel)); string[] extra = P.rol == "soldado" ? new[] { "m4a1", "remington870", "dragunov", "m60", "rpg7" } : new[] { "remington870", "mini_uzi", "dragunov", "m60", "rpg7" }; for (int i = 0; i < Mathf.Min(extra.Length, idx / 5); i++) armas.Add(extra[i]); }
            if (!armas.Contains("machete")) armas.Insert(0, "machete");
            foreach (var a in armas) j.arsenal.Dar(a); j.arsenal.MejorArma();
            extraccion = Suelo(Pos("Extraccion", spawn + new Vector3(60, 0, 60)));
            // enemigos en los puestos (campamentos, caseríos tomados, retenes)
            var puestos = Varios("Puesto"); if (puestos.Count == 0) puestos.Add(transform);
            float[] cuantos = { 0.7f, 1f, 1.3f, 1.6f };
            void Grupo(GrupoEnemigo g)
            {
                if (g == null) return; int n = Mathf.Max(1, Mathf.RoundToInt(g.n * cuantos[dif]));
                for (int i = 0; i < n; i++) { var pu = puestos[i % puestos.Count]; var ia = IA.Crear(Suelo(pu.position + new Vector3(Random.Range(-7f, 7f), 0, Random.Range(-7f, 7f))), g.faccion, RolIA.Enemigo, g.tipos.Count > 0 ? g.tipos[i % g.tipos.Count] : "fusilero"); Registrar(ia); }
            }
            Grupo(nivel.e); Grupo(nivel.e2); faccionEnemiga = nivel.e != null ? nivel.e.faccion : "Halcones";
            // tripulación de la Fuerza Aérea esperando en el punto de extracción (misiones de la Fuerza Pública)
            if (miFaccion == "FuerzaNacional") for (int i = 0; i < 2; i++) { var fac = IA.Crear(Suelo(extraccion + new Vector3(i * 3 - 1.5f, 0, 4)), miFaccion, RolIA.Aliado, "fusilero", 1, false, "FuerzaAerea"); fac.quieto = true; }
            // aliados junto al jugador
            for (int i = 0; i < nivel.aliados; i++) IA.Crear(spawn + j.transform.right * (i % 2 == 0 ? 2.5f : -2.5f) - j.transform.forward * (2 + i), miFaccion, RolIA.Aliado);
            // civiles en el caserío
            var caserios = Varios("Caserio"); if (caserios.Count == 0) caserios = puestos;
            for (int i = 0; i < nivel.civiles; i++) { var c = IA.Crear(Suelo(caserios[i % caserios.Count].position + new Vector3(Random.Range(-10f, 10f), 0, Random.Range(-10f, 10f))), "Civiles", RolIA.Civil); c.salud.alMorir += (p, f) => { civilesMuertos++; Juego.I.P.hum = Mathf.Max(0, Juego.I.P.hum - 4); HUD.I?.Aviso("Murió un civil. La gente lo va a recordar."); }; }
            // objetivo
            var o = nivel.obj; meta = Mathf.Max(1, o.n);
            switch (o.tipo)
            {
                case "recuperar": Colocar("Intel", meta, "Recoger documentos", 0, () => { hechos++; Sfx.Plano(Sfx.Clic("papel", 900, 0.2f, 0.3f)); }); break;
                case "sabotaje": Colocar("Objetivo", meta, "Poner carga explosiva", 3, null, true); break;
                case "rescatar":
                    var rs = Varios("Rehen"); for (int i = 0; i < meta; i++) { Vector3 p = rs.Count > 0 ? rs[i % rs.Count].position : puestos[i % puestos.Count].position + Vector3.right * 3; var r = IA.Crear(Suelo(p), "Civiles", RolIA.Rehen); rehenes.Add(r); var u = r.gameObject.AddComponent<Interactuable>(); u.texto = "Liberar rehén"; u.duracion = 1.5f; var rr = r; u.accion = () => { rr.Liberar(); hechos++; }; usables.Add(u); r.salud.alMorir += (pp, ff) => { Fallar("Mataron a un rehén."); }; }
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
            Actualizar();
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
                case "recuperar": t = hechos < meta ? "Recupera los documentos (" + hechos + "/" + meta + ")" : "Llega al punto de extracción"; irAExtraccion = hechos >= meta; break;
                case "sabotaje": t = hechos < meta ? "Sabotea los objetivos (" + hechos + "/" + meta + ")" : "Llega al punto de extracción"; irAExtraccion = hechos >= meta; break;
                case "rescatar": t = hechos < meta ? "Libera a los rehenes (" + hechos + "/" + meta + ")" : "Lleva a los rehenes a la extracción"; irAExtraccion = hechos >= meta; break;
                case "defender": t = "Resiste: " + Mathf.CeilToInt(Mathf.Max(0, tDefensa)) + " s"; if (tDefensa <= 0) Ganar(); break;
                default: t = "Llega al punto de extracción"; irAExtraccion = true; break;
            }
            if (!string.IsNullOrEmpty(o.texto) && hechos == 0 && bajasEnemigas == 0) t = o.texto + "\n" + t;
            textoObjetivo = t; if (haz) haz.SetActive(irAExtraccion);
            destino = irAExtraccion ? extraccion : (Vector3?)SiguienteUsable();
        }
        Vector3? SiguienteUsable() { foreach (var u in usables) if (u && !u.hecho) return u.transform.position; if (jefe && jefe.salud.vivo) return jefe.transform.position; return null; }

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
            var cerca = Cercano(Jugador.I.transform.position); HUD.I?.Indicacion(cerca ? (Entrada.Tactil ? "Toca USAR: " : "E: ") + cerca.texto : null);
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
            }
            HUD.I.Resultado(gano, porque, tiempo, bajasEnemigas, civilesMuertos);
        }
        void OnDestroy() { if (I == this) I = null; }
    }
}
