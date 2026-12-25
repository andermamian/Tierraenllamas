// Armas de un combatiente (jugador o IA): cargadores, reserva, cadencia real, recarga automática al vaciar,
// disparo instantáneo con dispersión y retroceso, perdigones, machete cuerpo a cuerpo, granadas y cohete RPG.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Arsenal : MonoBehaviour
    {
        public Salud dueno; public List<string> armas = new List<string>(); public int actual; public int granadas = 3;
        public readonly Dictionary<string, int> cargador = new Dictionary<string, int>(), reserva = new Dictionary<string, int>();
        public bool recargando, infinita; public float finRecarga, multDano = 1;
        float cd; public float calor; // calor = dispersión acumulada al disparar seguido
        public System.Action<ArmaDef> alDisparar, alRecargar; public System.Action<Salud, bool, bool> alAcertar; // (víctima, cabeza, mató)
        public string Id => armas.Count > 0 ? armas[Mathf.Clamp(actual, 0, armas.Count - 1)] : null;
        public ArmaDef Def => Id != null && Datos.Armas.TryGetValue(Id, out var d) ? d : null;
        public bool EsMelee => Def != null && (Def.tipo == "melee" || Def.cargador <= 0);
        public int Cargador => Id != null && cargador.TryGetValue(Id, out var c) ? c : 0;
        public int Reserva => Id != null && reserva.TryGetValue(Id, out var r) ? r : 0;

        public void Dar(string id, bool equipar = false)
        {
            if (!Datos.Armas.TryGetValue(id, out var d)) return;
            if (!armas.Contains(id)) armas.Add(id);
            cargador[id] = d.cargador; reserva[id] = (reserva.TryGetValue(id, out var r) ? r : 0) + d.reserva;
            if (equipar) actual = armas.IndexOf(id);
        }
        // arma recogida del suelo: nueva si no la tenía (queda en la mano), o sus balas si ya la tenía
        public bool Recoger(string id, int balas)
        {
            if (!Datos.Armas.TryGetValue(id, out var d)) return false; if (armas.Contains(id)) { reserva[id] = (reserva.TryGetValue(id, out var r) ? r : 0) + balas; return false; }
            armas.Add(id); cargador[id] = Mathf.Min(d.cargador, balas); reserva[id] = Mathf.Max(0, balas - d.cargador); Equipar(armas.Count - 1); return true;
        }
        public void Equipar(int i) { if (i < 0 || i >= armas.Count || i == actual) return; actual = i; recargando = false; cd = 0.35f; }
        public void Siguiente() { if (armas.Count > 1) Equipar((actual + 1) % armas.Count); }
        public void MejorArma() { int mejor = actual; float v = -1; for (int i = 0; i < armas.Count; i++) { var d = Datos.Armas[armas[i]]; float s = d.cargador <= 0 ? 0 : d.dano * d.rpm; if (s > v) { v = s; mejor = i; } } Equipar(mejor); }

        public void Recargar()
        {
            var d = Def; if (d == null || EsMelee || recargando || Cargador >= d.cargador) return;
            if (!infinita && Reserva <= 0) return;
            recargando = true; finRecarga = Time.time + d.recarga; alRecargar?.Invoke(d); Sfx.Recarga(d.id, d.recarga, transform.position);
        }
        void Update()
        {
            cd -= Time.deltaTime; calor = Mathf.MoveTowards(calor, 0, Time.deltaTime * 1.8f);
            if (recargando && Time.time >= finRecarga)
            {
                recargando = false; var d = Def; if (d == null) return;
                int falta = d.cargador - Cargador; int toma = infinita ? falta : Mathf.Min(falta, Reserva);
                cargador[d.id] = Cargador + toma; if (!infinita) reserva[d.id] = Reserva - toma;
            }
        }
        // Devuelve true si salió un disparo. origen y dir: desde el ojo/cámara (jugador) o la boca (IA).
        public bool Disparar(Vector3 origen, Vector3 dir, Transform boca, float dispersionExtra = 0, bool apuntando = false)
        {
            var d = Def; if (d == null || recargando || cd > 0) return false;
            if (EsMelee) { cd = 0.55f; Machete(origen, dir, d); return true; }
            if (Cargador <= 0) { Recargar(); if (!recargando) Sfx.En(Sfx.Clic("vacio", 2600, 0.04f), transform.position, 0.5f, 10); return false; }
            cd = 60f / Mathf.Max(30, d.rpm); cargador[d.id] = Cargador - 1;
            Vector3 desde = boca ? boca.position : origen;
            Sfx.Tiro(d.id, desde, d.tipo == "SniperRifle" ? 400 : 250);
            if (dueno && dueno.esJugador) IA.Ruido(desde, 75, dueno);
            Efectos.Fogonazo(boca);
            if (!d.proyectil && boca && d.tipo != "Shotgun") Efectos.Casquillo(boca.position - boca.forward * 0.25f, boca.right, dueno && dueno.esJugador);
            alDisparar?.Invoke(d);
            if (d.proyectil) { Cohete(desde + dir * 0.4f, dir); }
            else
            {
                float disp = d.dispersion * (apuntando ? 0.35f : 1) + calor * d.dispersion * 2 + dispersionExtra;
                for (int p = 0; p < Mathf.Max(1, d.perdigones); p++)
                {
                    Vector3 dd = (dir + Random.insideUnitSphere * disp).normalized;
                    Rayo(origen, dd, d.alcance * 1.5f, d.dano * multDano / Mathf.Max(1, d.perdigones) * (d.perdigones > 1 ? 1.6f : 1), desde);
                }
            }
            calor = Mathf.Min(1.5f, calor + d.retroceso * 6);
            if (Cargador <= 0) Recargar(); // recarga automática cuando se acaba la munición
            return true;
        }
        public static bool Golpe(Vector3 origen, Vector3 dir, float alcance, Salud ignorar, out RaycastHit h)
        {
            Vector3 o = origen;
            for (int i = 0; i < 5; i++)
            {
                if (!Physics.Raycast(o, dir, out h, alcance, ~0, QueryTriggerInteraction.Ignore)) return false;
                var s = h.collider.GetComponentInParent<Salud>();
                if (s && s == ignorar || h.collider.name == "vidrio") { o = h.point + dir * 0.05f; alcance -= h.distance; continue; }
                return true;
            }
            h = default; return false;
        }
        void Rayo(Vector3 origen, Vector3 dir, float alcance, float dano, Vector3 desdeVisual)
        {
            if (Golpe(origen, dir, alcance, dueno, out var h))
            {
                Efectos.Trazadora(desdeVisual, h.point);
                var s = h.collider.GetComponentInParent<Salud>();
                if (s && s.vivo)
                {
                    bool cabeza = s.cuerpo && h.point.y > s.transform.position.y + s.cuerpo.AlturaCabeza - 0.14f;
                    float caida = Mathf.Lerp(1, 0.55f, Mathf.InverseLerp(Def.alcance * 0.5f, Def.alcance * 1.5f, h.distance));
                    s.Herir(dano * caida * (cabeza ? 2.6f : 1), origen, h.point, cabeza, dueno);
                    alAcertar?.Invoke(s, cabeza, !s.vivo);
                }
                else
                {
                    Efectos.ImpactoSuelo(h.point, h.normal, h.collider is TerrainCollider);
                    if (h.rigidbody && !h.rigidbody.isKinematic) h.rigidbody.AddForceAtPosition(dir * 6, h.point, ForceMode.Impulse);
                    if (s && !s.vivo && h.rigidbody) h.rigidbody.AddForceAtPosition(dir * 25, h.point, ForceMode.Impulse);
                }
            }
            else Efectos.Trazadora(desdeVisual, origen + dir * alcance);
            // balas que pasan cerca de alguien: sonido de silbido y supresión
            var j = Jugador.I; if (j && dueno != j.salud)
            {
                Vector3 a = j.transform.position + Vector3.up * 1.5f; Vector3 v = a - origen; float t = Vector3.Dot(v, dir);
                if (t > 0 && (origen + dir * t - a).sqrMagnitude < 4) { j.Supresion(); Sfx.En(Sfx.Clic("silbido", 4200, 0.12f, 0.25f), a, 0.6f, 8); }
            }
        }
        void Machete(Vector3 origen, Vector3 dir, ArmaDef d)
        {
            Sfx.En(Sfx.Clic("swing", 600, 0.18f, 0.35f), transform.position, 0.6f, 15);
            foreach (var c in Physics.OverlapSphere(origen + dir * 1.1f, 0.9f, ~0, QueryTriggerInteraction.Ignore))
            {
                var s = c.GetComponentInParent<Salud>(); if (!s || s == dueno || !s.vivo) continue;
                s.Herir(d.dano * multDano, origen, c.ClosestPoint(origen), false, dueno); alAcertar?.Invoke(s, false, !s.vivo); break;
            }
        }
        public void LanzarGranada(Vector3 origen, Vector3 dir)
        {
            if (granadas <= 0) return; granadas--;
            var g = GameObject.CreatePrimitive(PrimitiveType.Sphere); g.name = "granada"; g.transform.position = origen + dir * 0.6f; g.transform.localScale = Vector3.one * 0.1f;
            g.GetComponent<Renderer>().material.color = new Color(0.25f, 0.3f, 0.2f);
            var rb = g.AddComponent<Rigidbody>(); rb.mass = 0.4f; rb.linearVelocity = (dir + Vector3.up * 0.25f).normalized * 17; rb.angularVelocity = Random.insideUnitSphere * 10;
            var gg = g.AddComponent<Detonador>(); gg.fusible = 2.6f; gg.radio = 9; gg.dano = 150; gg.autor = dueno;
            Sfx.En(Sfx.Clic("pin", 3400, 0.05f), origen, 0.6f, 10);
        }
        void Cohete(Vector3 origen, Vector3 dir)
        {
            var g = GameObject.CreatePrimitive(PrimitiveType.Capsule); g.name = "cohete"; g.transform.position = origen; g.transform.rotation = Quaternion.LookRotation(dir) * Quaternion.Euler(90, 0, 0); g.transform.localScale = new Vector3(0.09f, 0.3f, 0.09f);
            var rb = g.AddComponent<Rigidbody>(); rb.useGravity = false; rb.linearVelocity = dir * 70; rb.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
            var d = g.AddComponent<Detonador>(); d.alChocar = true; d.fusible = 4; d.radio = 8; d.dano = 220; d.autor = dueno;
            foreach (var c in dueno ? dueno.GetComponentsInChildren<Collider>() : new Collider[0]) Physics.IgnoreCollision(c, g.GetComponent<Collider>());
        }
    }

    public class Detonador : MonoBehaviour
    {
        public float fusible = 2.6f, radio = 9, dano = 150; public bool alChocar; public Salud autor; bool hecho;
        void Update() { fusible -= Time.deltaTime; if (fusible <= 0) Estallar(); }
        void OnCollisionEnter(Collision c) { if (alChocar) Estallar(); }
        void Estallar() { if (hecho) return; hecho = true; Efectos.Explosion(transform.position, radio, dano, autor); Destroy(gameObject); }
    }
}
