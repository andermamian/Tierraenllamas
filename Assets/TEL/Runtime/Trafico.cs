// Tráfico con inteligencia artificial: camionetas, motos y taxis manejados por gente del pueblo que van de un caserío
// a otro por los caminos, frenan si hay alguien adelante, pitan, esquivan obstáculos, se devuelven si se atascan y
// aceleran asustados cuando hay disparos. El jugador puede bajar al conductor (E) y quedarse con el carro.
// Pensado para el Ryzen 7 del portátil: pocos carros, un rayo por cuadro cada uno y nada de navegación pesada.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Conductor : MonoBehaviour
    {
        public static readonly List<Conductor> Todos = new List<Conductor>();
        Vehiculo v; Personaje cuerpo; bool mujer; List<Vector3> ruta; int i; float tAtascado, tReversa, tPito, tPanico, tRayo; float giroEvita;

        public static Conductor Crear(Vehiculo v, List<Vector3> ruta)
        {
            var c = v.gameObject.AddComponent<Conductor>(); c.v = v; c.ruta = ruta; c.i = Random.Range(0, ruta.Count); c.mujer = Random.value < 0.4f;
            v.conIA = true; v.AlSubir();
            var silla = new GameObject("Chofer").transform; silla.SetParent(v.transform, false); silla.position = v.Asiento; silla.localRotation = Quaternion.identity;
            c.cuerpo = Personaje.Crear(silla, "Civiles", c.mujer, "Civil"); if (c.cuerpo) { c.cuerpo.sentado = true; if (c.cuerpo.arma) c.cuerpo.arma.SetActive(false); }
            Todos.Add(c); return c;
        }
        void OnDestroy() { Todos.Remove(this); }
        // disparos o explosiones cerca: el conductor se asusta y acelera
        public static void Ruido(Vector3 p, float r) { foreach (var c in Todos) if (c && (c.transform.position - p).sqrMagnitude < r * r) c.tPanico = 8; }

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
            var meta = ruta[i]; var d = meta - p; d.y = 0;
            if (d.sqrMagnitude < 12 * 12) { i = (i + 1) % ruta.Count; return; }
            float vel = v.rb ? Vector3.Dot(v.rb.linearVelocity, transform.forward) : 0;
            float ang = Vector3.SignedAngle(fw, d.normalized, Vector3.up);
            float giro = Mathf.Clamp(ang / 35f, -1, 1), acel = Mathf.Lerp(0.55f, 0.25f, Mathf.Abs(ang) / 90f), freno = 0;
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
            // el jugador a pie adelante: para
            var j = Jugador.I; if (j && !j.vehiculo) { var dj = j.transform.position - p; dj.y = 0; if (dj.sqrMagnitude < 11 * 11 && Vector3.Dot(dj.normalized, fw) > 0.6f) { freno = 1; if (Time.time > tPito && tPanico <= 0) { tPito = Time.time + 4; Sfx.En(Sfx.Pito(), p, 1, 60); } } }
            // atascado: reversa un rato
            if (tReversa > 0) { tReversa -= Time.deltaTime; v.ControlIA(new Vector2(-giro, -0.6f), 0); return; }
            if (freno < 0.5f && Mathf.Abs(vel) < 0.6f) { tAtascado += Time.deltaTime; if (tAtascado > 3.5f) { tAtascado = 0; tReversa = 2f; } } else tAtascado = 0;
            v.ControlIA(new Vector2(giro, freno > 0.5f ? (vel > 1 ? -1 : 0) : acel * (1 - freno)), freno > 0.5f ? 1 : 0);
        }
    }

    public static class Trafico
    {
        // n carros con conductor que recorren los puntos (caseríos, puestos) de la zona
        public static void Crear(List<Vector3> puntos, int n)
        {
            if (puntos.Count < 2) return; if (Application.isMobilePlatform) n = Mathf.Max(1, n - 1);
            var t = Terrain.activeTerrain;
            for (int k = 0; k < n; k++)
            {
                var ruta = new List<Vector3>(puntos); for (int a = ruta.Count - 1; a > 0; a--) { int b = Random.Range(0, a + 1); var x = ruta[a]; ruta[a] = ruta[b]; ruta[b] = x; }
                var p0 = ruta[0] + new Vector3(Random.Range(-6f, 6f), 0, Random.Range(-6f, 6f)); if (t) p0.y = t.SampleHeight(p0) + t.transform.position.y;
                var dir = ruta[1] - ruta[0]; float rot = Mathf.Atan2(dir.x, dir.z) * Mathf.Rad2Deg;
                var tipo = k % 3 == 0 ? TipoVehiculo.Moto : k % 3 == 1 ? TipoVehiculo.Camioneta : TipoVehiculo.Taxi;
                if (Juego.I && Juego.I.nivelActual != null && Juego.I.nivelActual.id != null && tipo == TipoVehiculo.Taxi && Random.value < 0.5f) tipo = TipoVehiculo.Camioneta;
                var v = Mision.Poner(tipo, p0, rot); if (v) Conductor.Crear(v, ruta);
            }
        }
    }
}
