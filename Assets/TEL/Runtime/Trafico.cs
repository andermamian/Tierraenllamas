// Tráfico con inteligencia artificial: camionetas, motos y taxis manejados por gente del pueblo que van de un caserío
// a otro por los caminos, frenan si hay alguien adelante, pitan, esquivan obstáculos, se devuelven si se atascan y
// aceleran asustados cuando hay disparos. El jugador puede bajar al conductor (E) y quedarse con el carro.
// Pensado para el Ryzen 7 del portátil: pocos carros, un rayo por cuadro cada uno y nada de navegación pesada.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public partial class Conductor : MonoBehaviour
    {
        public static readonly List<Conductor> Todos = new List<Conductor>();
        Vehiculo v; Personaje cuerpo; bool mujer; Ruta r; int i, dir = 1; float tAtascado, tReversa, tPito, tPanico, tRayo, tPare; float giroEvita; Pare pareHecho; int atascos; float tQuieto;

        public static Conductor Crear(Vehiculo v, Ruta ruta, int indice, int sentido)
        {
            var c = v.gameObject.AddComponent<Conductor>(); c.v = v; c.r = ruta; c.i = indice; c.dir = sentido; c.mujer = Random.value < 0.4f;
            v.conIA = true; v.AlSubir();
            var silla = new GameObject("Chofer").transform; silla.SetParent(v.transform, false); silla.position = v.Asiento; silla.localRotation = Quaternion.identity;
            c.cuerpo = Personaje.Crear(silla, "Civiles", c.mujer, "Civil"); if (c.cuerpo) { c.cuerpo.sentado = true; if (c.cuerpo.arma) c.cuerpo.arma.SetActive(false); }
            if (v.salud) v.salud.alHerir += (d, desde, cab, at) => { if (c && c.v && !c.v.conductor) c.Bajarse(true); };
            Todos.Add(c); return c;
        }
        void OnDestroy() { Todos.Remove(this); }
        // disparos o explosiones cerca: el conductor se asusta y acelera
        public static void Ruido(Vector3 p, float r) { foreach (var c in Todos) if (c && (c.transform.position - p).sqrMagnitude < r * r) c.tPanico = 8; }

        // el conductor se baja solo: si el carro quedó atascado varias veces, si hay disparos y no puede avanzar,
        // o si le disparan al carro (antes se quedaban parados en las motos para siempre)
        public void Bajarse(bool asustado)
        {
            if (!v) { Destroy(this); return; }
            v.conIA = false; v.ControlIA(Vector2.zero, 1);
            var lado = v.transform.position - v.transform.right * 1.8f; var t = Terrain.activeTerrain; if (t) lado.y = t.SampleHeight(lado) + t.transform.position.y;
            var ia = IA.Crear(lado, "Civiles", RolIA.Civil, null, 1, mujer, "Civil"); ia.alerta = asustado;
            if (asustado) Habla.Decir("civil", "miedo", lado + Vector3.up * 1.6f, ia.GetInstanceID(), ia.mujer, true);
            if (cuerpo) Destroy(cuerpo.transform.parent.gameObject); Destroy(this);
        }
        // el jugador lo baja del carro: sale corriendo asustado
        public static void Bajarlo(Vehiculo v, Vector3 desde)
        {
            var c = v.GetComponent<Conductor>(); v.conIA = false; v.ControlIA(Vector2.zero, 1); if (!c) return;
            var lado = v.transform.position - v.transform.right * 1.8f; var t = Terrain.activeTerrain; if (t) lado.y = t.SampleHeight(lado) + t.transform.position.y;
            var ia = IA.Crear(lado, "Civiles", RolIA.Civil, null, 1, c.mujer, "Civil"); ia.alerta = true;
            Habla.Decir("civil", "miedo", lado + Vector3.up * 1.6f, ia.GetInstanceID(), ia.mujer, true);
            if (ModoLibre.I) ModoLibre.I.Delito(1, "Robaste un carro");
            if (c.cuerpo) Destroy(c.cuerpo.transform.parent.gameObject); Destroy(c);
        }

        void Update()
        {
            if (!v || v.destruido) { if (v) v.conIA = false; if (cuerpo) Destroy(cuerpo.transform.parent.gameObject); Destroy(this); return; }
            if (v.conductor) { Destroy(this); return; }
            var cam = Camera.main; bool lejos = cam && (cam.transform.position - transform.position).sqrMagnitude > 260 * 260;
            Vector3 p = transform.position, fw = transform.forward; fw.y = 0; fw.Normalize();
            // sigue la vía por su carril (a la derecha); en los cruces a veces voltea, y al final da la vuelta o toma otra vía
            var meta = Carril(r, i, dir); var d = meta - p; d.y = 0;
            if (d.sqrMagnitude < (r.pav ? 5f * 5f : 4f * 4f)) { Avanzar(); return; }
            float vel = v.rb ? Vector3.Dot(v.rb.linearVelocity, transform.forward) : 0;
            float ang = Vector3.SignedAngle(fw, d.normalized, Vector3.up);
            float giro = Mathf.Clamp(ang / 35f, -1, 1), acel = Mathf.Lerp(r.pav ? 0.62f : 0.42f, 0.22f, Mathf.Abs(ang) / 90f), freno = 0;
            if (vel > (r.pav ? 15f : 9f)) acel = 0; // velocidad de crucero: ~55 km/h en carretera, ~30 en trocha
            if (tPanico > 0) { tPanico -= Time.deltaTime; acel = 1; }
            // obstáculos: un rayo adelante (cada 0,1 s); si hay algo, frena y gira hacia el lado libre
            tRayo -= Time.deltaTime;
            if (tRayo <= 0 && !lejos)
            {
                tRayo = 0.1f; float largo = 6 + Mathf.Max(0, vel) * 0.9f; var o = p + Vector3.up * 0.8f + fw * 2.4f; giroEvita = 0;
                if (Physics.SphereCast(o, 0.9f, fw, out var h, largo, ~0, QueryTriggerInteraction.Ignore) && !h.collider.transform.IsChildOf(transform) && !(h.collider is TerrainCollider))
                {
                    bool persona = h.collider.GetComponentInParent<Jugador>() || h.collider.GetComponentInParent<IA>() || h.collider.GetComponentInParent<Animal>();
                    if (persona && Time.time > tPito) { tPito = Time.time + 3; Sfx.En(Sfx.Pito(), p, 1, 60); }
                    giroEvita = persona ? 0 : (Physics.Raycast(o, Quaternion.Euler(0, 35, 0) * fw, largo, ~0, QueryTriggerInteraction.Ignore) ? -1 : 1);
                    freno = h.distance < largo * 0.6f ? 1 : 0.4f;
                }
            }
            if (giroEvita != 0) giro = giroEvita;
            // semáforos (ciudad) y PARE (donde las trochas salen a la carretera)
            if (!lejos && tPanico <= 0)
            {
                foreach (var s in Semaforo.Todos)
                {
                    var ds = s.transform.position - p; ds.y = 0; float dd = ds.magnitude;
                    if (dd < 17 && dd > 5.5f && Vector3.Dot(ds / dd, fw) > 0.75f && !s.Pasa(fw)) { freno = dd < 13 ? 1 : Mathf.Max(freno, 0.5f); break; }
                }
                foreach (var pa in Pare.Todos)
                    if (pa != pareHecho && pa.AplicaA(p, fw, 9)) { freno = 1; if (Mathf.Abs(vel) < 0.6f) { tPare += Time.deltaTime; if (tPare > 1.5f) { pareHecho = pa; tPare = 0; } } break; }
            }
            // el jugador a pie adelante: para
            var j = Jugador.I; if (j && !j.vehiculo) { var dj = j.transform.position - p; dj.y = 0; if (dj.sqrMagnitude < 11 * 11 && Vector3.Dot(dj.normalized, fw) > 0.6f) { freno = 1; if (Time.time > tPito && tPanico <= 0) { tPito = Time.time + 4; Sfx.En(Sfx.Pito(), p, 1, 60); } } }
            // atascado: reversa un rato
            if (tReversa > 0) { tReversa -= Time.deltaTime; v.ControlIA(new Vector2(-giro, -0.6f), 0); return; }
            if (freno < 0.5f && Mathf.Abs(vel) < 0.6f) { tAtascado += Time.deltaTime; if (tAtascado > 3.5f) { tAtascado = 0; tReversa = 2f; if (++atascos >= 3) { Bajarse(false); return; } } } else { tAtascado = 0; if (Mathf.Abs(vel) > 3) atascos = 0; }
            // quieto mucho tiempo (alguien le tapa el paso, o un tiroteo cerca): se baja y sigue a pie
            if (Mathf.Abs(vel) < 0.5f) tQuieto += Time.deltaTime; else tQuieto = 0;
            if (tQuieto > (tPanico > 0 ? 2.5f : 25f)) { Bajarse(tPanico > 0); return; }
            v.ControlIA(new Vector2(giro, freno > 0.5f ? (vel > 1 ? -1 : 0) : acel * (1 - freno)), freno > 0.5f ? 1 : 0);
        }
    }

    public class Ruta { public List<Vector3> p = new List<Vector3>(); public bool pav; public float ancho; public List<(Ruta, int)>[] cruces; }

    public partial class Conductor
    {
        // punto del carril derecho en el índice k, mirando en el sentido de la marcha
        public static Vector3 Carril(Ruta r, int k, int sentido)
        {
            int a = Mathf.Clamp(k - sentido, 0, r.p.Count - 1), b = Mathf.Clamp(k + sentido, 0, r.p.Count - 1); var t = r.p[b] - r.p[a]; t.y = 0;
            if (t.sqrMagnitude < 0.01f) return r.p[k]; t.Normalize(); return r.p[k] + new Vector3(t.z, 0, -t.x) * Mathf.Min(1.9f, r.ancho / 4);
        }
        void Avanzar()
        {
            // en un cruce: 25 % de las veces toma la otra vía
            var cr = r.cruces != null ? r.cruces[i] : null;
            if (cr != null && cr.Count > 0 && Random.value < 0.25f) { var (o, k) = cr[Random.Range(0, cr.Count)]; Tomar(o, k); return; }
            int sig = i + dir;
            if (sig < 0 || sig >= r.p.Count)
            {
                if (cr != null && cr.Count > 0) { var (o, k) = cr[Random.Range(0, cr.Count)]; Tomar(o, k); }
                else dir = -dir; // fin de la vía: da la vuelta
                return;
            }
            i = sig;
        }
        void Tomar(Ruta o, int k)
        {
            r = o; i = k;
            dir = k <= 1 ? 1 : k >= o.p.Count - 2 ? -1 : (Random.value < 0.5f ? 1 : -1);
            i = Mathf.Clamp(i + dir, 0, o.p.Count - 1);
        }
    }

    public static class Trafico
    {
        public static readonly List<Ruta> Rutas = new List<Ruta>();
        // las vías vienen de los marcadores Via_<vía>_<P|D>_<punto> que deja el generador
        public static void Cargar(List<Transform> marcas)
        {
            Rutas.Clear(); var porVia = new SortedDictionary<string, List<Transform>>();
            foreach (var m in marcas) { var partes = m.name.Split('_'); if (partes.Length < 4) continue; string k = partes[1] + "_" + partes[2]; if (!porVia.TryGetValue(k, out var l)) porVia[k] = l = new List<Transform>(); l.Add(m); }
            foreach (var kv in porVia)
            {
                kv.Value.Sort((a, b) => string.CompareOrdinal(a.name, b.name)); bool pav = kv.Key.EndsWith("P");
                var r = new Ruta { pav = pav, ancho = pav ? 7f : 4f }; foreach (var t in kv.Value) r.p.Add(t.position); if (r.p.Count >= 2) Rutas.Add(r);
            }
            Cruces();
        }
        static void Cruces()
        {
            foreach (var r in Rutas) { r.cruces = new List<(Ruta, int)>[r.p.Count]; for (int i = 0; i < r.p.Count; i++) r.cruces[i] = new List<(Ruta, int)>(); }
            foreach (var a in Rutas) foreach (var b in Rutas)
            {
                if (a == b) continue;
                for (int i = 0; i < a.p.Count; i++) { int mejor = -1; float md = 7 * 7; for (int k = 0; k < b.p.Count; k++) { float d = (a.p[i] - b.p[k]).sqrMagnitude; if (d < md) { md = d; mejor = k; } } if (mejor >= 0) a.cruces[i].Add((b, mejor)); }
            }
        }
        // n carros con conductor por las carreteras y trochas (si la escena es vieja y no tiene vías: de caserío en caserío)
        public static void Crear(List<Vector3> puntos, int n)
        {
            if (Application.isMobilePlatform) n = Mathf.Max(1, n - 1);
            if (Rutas.Count == 0) { if (puntos.Count < 2) return; var r0 = new Ruta { ancho = 4 }; r0.p.AddRange(puntos); r0.p.Add(puntos[0]); Rutas.Add(r0); Cruces(); }
            var j = Jugador.I; int puestos = 0;
            for (int k = 0; k < n * 6 && puestos < n; k++)
            {
                var r = Rutas[Random.Range(0, Rutas.Count)]; if (r.p.Count < 4) continue; int i = Random.Range(1, r.p.Count - 1), dir = Random.value < 0.5f ? 1 : -1;
                var p = Conductor.Carril(r, i, dir); if (j && (j.transform.position - p).sqrMagnitude < 25 * 25) continue; // no aparecer encima del jugador
                var f = r.p[Mathf.Clamp(i + dir, 0, r.p.Count - 1)] - r.p[i]; float rot = Mathf.Atan2(f.x, f.z) * Mathf.Rad2Deg;
                var tipo = k % 3 == 0 ? TipoVehiculo.Moto : r.pav && k % 3 == 2 ? TipoVehiculo.Taxi : TipoVehiculo.Camioneta;
                var v = Mision.Poner(tipo, p, rot); if (v) { Conductor.Crear(v, r, Mathf.Clamp(i + dir, 0, r.p.Count - 1), dir); puestos++; }
            }
        }
    }
}
