// Fauna de Colombia según la región: vacas, caballos, perros, gallinas y cerdos en fincas y caseríos; chigüiros y garzas
// en los Llanos y junto al agua; bandadas de loros y guacamayas en la selva y gallinazos dando vueltas en el cielo;
// mariposas de día y luciérnagas de noche. Los animales caminan, comen, huyen de los disparos y se les puede herir.
// Los modelos esculpidos están en AnimalReal.cs y su movimiento en CuerpoAnimal.cs; aquí está lo que hacen y el modelo sencillo
// de respaldo. Se actualizan menos cuando están lejos.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public enum Especie { Vaca, Caballo, Perro, Gallina, Cerdo, Chiguiro, Garza }

    public class Animal : MonoBehaviour
    {
        public static readonly List<Animal> Todos = new List<Animal>();
        public Especie especie; Vector3 casa, destino; float radio, vel, tPensar, fase, tHuir, tLadrar, tVoz = 5, tMuro; bool comiendo, muerto, dormido;
        readonly List<Transform> patas = new List<Transform>(); Transform cabeza, cola; Salud salud;
        CuerpoAnimal cuerpo; float velAct, tCaida, tAcum; static readonly System.Func<Vector3, float> terreno = Terreno;

        public static Animal Crear(Especie e, Vector3 pos, float radio)
        {
            var go = new GameObject(e.ToString()); go.transform.position = pos; go.transform.rotation = Quaternion.Euler(0, Random.Range(0, 360f), 0);
            var a = go.AddComponent<Animal>(); a.especie = e; a.casa = pos; a.radio = radio; a.destino = pos;
            try { a.cuerpo = AnimalReal.Armar(a); } catch (System.Exception ex) { Debug.LogWarning("Fauna: " + ex.Message); a.cuerpo = null; foreach (Transform h in go.transform) h.gameObject.SetActive(false); }
            if (a.cuerpo == null) ModeloAnimal.Armar(a);
            a.vel = e == Especie.Caballo ? 1.6f : e == Especie.Vaca ? 0.9f : e == Especie.Perro ? 2.2f : e == Especie.Gallina ? 0.8f : e == Especie.Garza ? 0.5f : 1.0f;
            a.salud = go.AddComponent<Salud>(); a.salud.max = a.salud.hp = e == Especie.Vaca || e == Especie.Caballo ? 250 : 60; a.salud.equipo = "animal"; a.salud.faccion = "Animales";
            a.salud.alMorir += (p, f) => a.Morir(); a.salud.alHerir += (d, desde, c, at) => a.Asustar(desde);
            Todos.Add(a); return a;
        }
        void OnDestroy() { Todos.Remove(this); }
        public void Registrar(Transform pata, Transform cab, Transform c) { if (pata) patas.Add(pata); if (cab) cabeza = cab; if (c) cola = c; }
        // disparos y explosiones: huyen (la garza y las gallinas salen volando/corriendo)
        public static void Ruido(Vector3 p, float r) { foreach (var a in Todos) if (a && !a.muerto && (a.transform.position - p).sqrMagnitude < r * r) a.Asustar(p); }
        void Asustar(Vector3 desde)
        {
            if (muerto) return; tHuir = 6; comiendo = false; var lejos = transform.position + (transform.position - desde).normalized * 25; destino = lejos;
            if (especie == Especie.Perro) Ladrar(); if (especie == Especie.Garza) { Bandada.Crear(transform.position + Vector3.up, 1, false, true); Destroy(gameObject); }
        }
        void Ladrar() { if (Time.time < tLadrar) return; tLadrar = Time.time + Random.Range(0.6f, 1.4f); Sfx.En(SonidosAnimales.Ladrido(), transform.position + Vector3.up * 0.5f, 0.8f, 45, Random.Range(0.9f, 1.15f)); }
        void Morir()
        {
            muerto = true; if (Juego.I) Juego.I.P.hum = Mathf.Max(0, Juego.I.P.hum - 1); if (cuerpo != null) { tCaida = 2.5f; foreach (var c in GetComponents<CapsuleCollider>()) { var q = c.center; q.y = c.radius; c.center = q; } return; }
            transform.rotation *= Quaternion.Euler(0, 0, 90); transform.position += Vector3.up * (especie == Especie.Vaca || especie == Especie.Caballo ? 0.4f : 0.1f);
        }
        static readonly RaycastHit[] topes = new RaycastHit[12]; bool Grande => especie == Especie.Vaca || especie == Especie.Caballo;
        static float Terreno(Vector3 p) { var t = Terrain.activeTerrain; return t ? t.SampleHeight(p) + t.transform.position.y : p.y; }
        // animales esculpidos: arrancan y frenan poco a poco, giran caminando (no de lado) y pisan el terreno
        void Vivir(float d2)
        {
            float dt = Time.deltaTime; if (muerto) { if (tCaida > 0) { tCaida -= dt; cuerpo.Mover(dt, 0, 0, false, false, true); } return; }
            if (d2 > 130 * 130) return; tPensar -= dt; tHuir -= dt; dormido = Ambiente.EsNoche && tHuir <= 0 && especie != Especie.Perro;
            tVoz -= dt; if (tVoz <= 0) { tVoz = Random.Range(8f, 22f); if (d2 < 35 * 35 && !dormido) { var c = SonidosAnimales.De(especie); if (c) Sfx.En(c, transform.position + Vector3.up, 0.7f, 40, Random.Range(0.9f, 1.1f)); } }
            if (tPensar <= 0 && !dormido)
            {
                tPensar = Random.Range(4f, 10f); if (tHuir <= 0) { comiendo = Random.value < (Grande ? 0.65f : 0.5f); if (!comiendo && Random.value < 0.8f) { var c = Random.insideUnitCircle * radio; destino = casa + new Vector3(c.x, 0, c.y); } }
                var j = Jugador.I; if (especie == Especie.Perro && j && (j.transform.position - transform.position).sqrMagnitude < 12 * 12) { Ladrar(); comiendo = false; var ha = j.transform.position - transform.position; destino = j.transform.position - ha.normalized * 2.2f; tPensar = 1.5f; }
            }
            var dir = destino - transform.position; dir.y = 0; bool camina = !dormido && !comiendo && dir.sqrMagnitude > (Grande ? 2.2f : 0.5f); float quiere = camina ? vel * (tHuir > 0 ? (Grande ? 4.2f : 3.2f) : 1) : 0, giro = 0;
            if (camina)
            {
                float falta = Vector3.SignedAngle(transform.forward, dir, Vector3.up), max = Mathf.Lerp(70, 150, Mathf.InverseLerp(2, 0.4f, transform.localScale.y * cuerpo.Alzada)) * (tHuir > 0 ? 1.6f : 1); giro = Mathf.Clamp(falta * 2.2f, -max, max); quiere *= Mathf.Lerp(1, 0.35f, Mathf.InverseLerp(35, 120, Mathf.Abs(falta)));
                transform.rotation = Quaternion.Euler(0, transform.eulerAngles.y + giro * dt, 0); tMuro -= dt;
                if (tMuro <= 0)
                {
                    tMuro = 0.2f; float alt = Grande ? 0.8f : 0.3f; int n = Physics.SphereCastNonAlloc(transform.position + Vector3.up * alt, alt * 0.35f, transform.forward, topes, alt * 1.9f + velAct * 0.3f, ~0, QueryTriggerInteraction.Ignore);
                    for (int i = 0; i < n; i++) { var hh = topes[i]; if (hh.distance > 0 && !(hh.collider is TerrainCollider) && !hh.collider.transform.IsChildOf(transform)) { destino = transform.position + Quaternion.Euler(0, Random.Range(100f, 260f), 0) * transform.forward * Random.Range(4f, 9f); velAct *= 0.3f; break; } }
                }
            }
            velAct = Mathf.MoveTowards(velAct, quiere, dt * (tHuir > 0 ? 6 : quiere > velAct ? 1.6f : 2.6f) * Mathf.Max(0.5f, vel));
            if (velAct > 0.01f)
            {
                var paso = transform.position + transform.forward * velAct * dt; paso.y = Terreno(paso);
                if (paso.y < Ambiente.NivelAgua - (especie == Especie.Garza ? 0.35f : 0.25f)) { destino = casa; velAct = 0; if ((casa - transform.position).sqrMagnitude < 4) comiendo = true; } else transform.position = paso;
            }
            // de cerca se mueve en cada cuadro; de lejos, uno de cada cuatro
            tAcum += dt; if (d2 > 70 * 70) return; if (d2 > 35 * 35 && (Time.frameCount + GetInstanceID()) % 4 != 0) return; cuerpo.suelo = d2 < 25 * 25 ? terreno : null; cuerpo.Mover(Mathf.Min(tAcum, 0.12f), velAct, giro, comiendo && !dormido, dormido, false); tAcum = 0;
        }
        void Update()
        {
            var cam = Camera.main; float d2 = cam ? (cam.transform.position - transform.position).sqrMagnitude : 0; if (cuerpo != null) { Vivir(d2); return; } if (muerto) return;
            if (d2 > 110 * 110) return;                                     // lejos: quieto (no se ve)
            bool anima = d2 < 55 * 55;                                      // patas y cabeza solo se animan cerca
            float dt = Time.deltaTime; tPensar -= dt; tHuir -= dt;
            // de noche duermen echados (menos las gallinas, que se suben a dormir) y no caminan
            if (Ambiente.EsNoche && tHuir <= 0 && especie != Especie.Perro)
            {
                if (!dormido) { dormido = true; foreach (var p in patas) p.localRotation = Quaternion.Euler(80, 0, 0); transform.position -= Vector3.up * (especie == Especie.Vaca || especie == Especie.Caballo ? 0.45f : 0.12f); }
                return;
            }
            if (dormido) { dormido = false; transform.position += Vector3.up * (especie == Especie.Vaca || especie == Especie.Caballo ? 0.45f : 0.12f); }
            // cada animal hace su sonido de vez en cuando si estás cerca
            tVoz -= dt; if (tVoz <= 0) { tVoz = Random.Range(8f, 22f); if (d2 < 35 * 35) { var c = SonidosAnimales.De(especie); if (c) Sfx.En(c, transform.position + Vector3.up, 0.7f, 40, Random.Range(0.9f, 1.1f)); } }
            if (tPensar <= 0)
            {
                tPensar = Random.Range(3f, 8f);
                if (tHuir <= 0) { comiendo = Random.value < 0.45f; if (!comiendo) { var c = Random.insideUnitCircle * radio; destino = casa + new Vector3(c.x, 0, c.y); } }
                // el perro le ladra a los extraños que se acercan
                var j = Jugador.I; if (especie == Especie.Perro && j && (j.transform.position - transform.position).sqrMagnitude < 12 * 12) { Ladrar(); destino = j.transform.position; tPensar = 1.5f; }
            }
            var dir = destino - transform.position; dir.y = 0; float rapido = tHuir > 0 ? 3.2f : 1;
            bool camina = !comiendo && dir.sqrMagnitude > 1.5f;
            if (camina)
            {
                var paso = transform.position + dir.normalized * vel * rapido * dt;
                // no atraviesan casas, cercas, carros ni troncos: si hay algo adelante, cambian de rumbo
                tMuro -= dt; if (tMuro <= 0)
                {
                    tMuro = 0.2f; float alt = especie == Especie.Vaca || especie == Especie.Caballo ? 0.8f : 0.3f; bool topa = false;
                    foreach (var hh in Physics.SphereCastAll(transform.position + Vector3.up * alt, alt * 0.35f, dir.normalized, alt * 1.6f + vel * rapido * 0.25f, ~0, QueryTriggerInteraction.Ignore)) if (hh.distance > 0 && !(hh.collider is TerrainCollider) && !hh.collider.transform.IsChildOf(transform)) { topa = true; break; }
                    if (topa) { destino = transform.position + Quaternion.Euler(0, Random.Range(90f, 270f), 0) * dir.normalized * Random.Range(4f, 9f); return; }
                }
                if (paso.y > Ambiente.NivelAgua - 0.2f || especie == Especie.Garza)
                {
                    var t = Terrain.activeTerrain; if (t) paso.y = t.SampleHeight(paso) + t.transform.position.y;
                    if (paso.y < Ambiente.NivelAgua - 0.3f && especie != Especie.Garza) { destino = casa; } else transform.position = paso;
                }
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(dir), dt * 3);
            }
            // patas, cabeza y cola (animación por código)
            fase += dt * (camina ? vel * rapido * 4 : 0); if (!anima) return;
            for (int i = 0; i < patas.Count; i++) patas[i].localRotation = Quaternion.Euler(camina ? Mathf.Sin(fase + (i % 2 == 0 ? 0 : Mathf.PI) + (i >= 2 ? Mathf.PI : 0)) * 28 : 0, 0, 0);
            if (cabeza) cabeza.localRotation = Quaternion.Slerp(cabeza.localRotation, Quaternion.Euler(comiendo ? (especie == Especie.Gallina ? 50 + Mathf.Sin(Time.time * 9) * 25 : 55) : 0, 0, 0), dt * 3);
            if (cola) cola.localRotation = Quaternion.Euler(20, Mathf.Sin(Time.time * 4) * 18, 0);
        }
    }

    // modelos de los animales con piezas sencillas (cuerpo, cabeza, patas, cola); el cuerpo se une en una malla
    public static class ModeloAnimal
    {
        static readonly Dictionary<string, Material> mats = new Dictionary<string, Material>();
        static Material M(string n, Color c, float liso = 0.2f) { if (mats.TryGetValue(n, out var m) && m) return m; m = new Material(Sombreadores.Lit); m.color = c; m.SetFloat("_Smoothness", liso); m.enableInstancing = true; mats[n] = m; return m; }
        static GameObject P(PrimitiveType t, Transform padre, Vector3 pos, Vector3 esc, Material m, Vector3 rot = default)
        {
            var g = GameObject.CreatePrimitive(t); Object.Destroy(g.GetComponent<Collider>()); g.transform.SetParent(padre, false); g.transform.localPosition = pos; g.transform.localScale = esc; g.transform.localEulerAngles = rot;
            g.GetComponent<Renderer>().sharedMaterial = m; return g;
        }
        static Transform Pivote(Transform padre, Vector3 pos, string n) { var t = new GameObject(n).transform; t.SetParent(padre, false); t.localPosition = pos; return t; }
        public static void Armar(Animal a)
        {
            var t = a.transform; var R = new System.Random(a.GetInstanceID());
            Material piel, oscuro = M("pezuna", new Color(0.12f, 0.1f, 0.08f));
            float L, alto, anchoC, pata, cuello; Vector3 cab; bool cuernos = false, crin = false;
            switch (a.especie)
            {
                case Especie.Vaca:
                    piel = R.Next(3) switch { 0 => M("vaca_blanca", new Color(0.85f, 0.83f, 0.78f)), 1 => M("vaca_parda", new Color(0.45f, 0.3f, 0.18f)), _ => M("vaca_negra", new Color(0.12f, 0.11f, 0.1f)) };
                    L = 1.9f; alto = 1.3f; anchoC = 0.75f; pata = 0.75f; cuello = 0.5f; cab = new Vector3(0.32f, 0.38f, 0.5f); cuernos = true; break;
                case Especie.Caballo:
                    piel = R.Next(2) == 0 ? M("caballo_castano", new Color(0.4f, 0.24f, 0.13f)) : M("caballo_moro", new Color(0.3f, 0.3f, 0.3f));
                    L = 1.8f; alto = 1.45f; anchoC = 0.55f; pata = 0.9f; cuello = 0.8f; cab = new Vector3(0.25f, 0.3f, 0.6f); crin = true; break;
                case Especie.Perro:
                    piel = R.Next(3) switch { 0 => M("perro_cafe", new Color(0.55f, 0.38f, 0.2f)), 1 => M("perro_negro", new Color(0.1f, 0.09f, 0.08f)), _ => M("perro_mono", new Color(0.82f, 0.68f, 0.45f)) };
                    L = 0.65f; alto = 0.55f; anchoC = 0.25f; pata = 0.32f; cuello = 0.2f; cab = new Vector3(0.16f, 0.17f, 0.26f); break;
                case Especie.Cerdo: piel = M("cerdo", new Color(0.88f, 0.66f, 0.6f)); L = 1.0f; alto = 0.65f; anchoC = 0.45f; pata = 0.25f; cuello = 0.1f; cab = new Vector3(0.28f, 0.26f, 0.3f); break;
                case Especie.Chiguiro: piel = M("chiguiro", new Color(0.45f, 0.33f, 0.22f)); L = 1.1f; alto = 0.55f; anchoC = 0.5f; pata = 0.22f; cuello = 0.05f; cab = new Vector3(0.24f, 0.3f, 0.36f); break;
                case Especie.Garza: piel = M("garza", new Color(0.95f, 0.95f, 0.93f), 0.3f); L = 0.4f; alto = 1.0f; anchoC = 0.2f; pata = 0.55f; cuello = 0.45f; cab = new Vector3(0.07f, 0.08f, 0.12f); oscuro = M("pata_garza", new Color(0.1f, 0.1f, 0.1f)); break;
                default: piel = R.Next(2) == 0 ? M("gallina_blanca", new Color(0.92f, 0.9f, 0.85f)) : M("gallina_roja", new Color(0.55f, 0.25f, 0.12f)); L = 0.28f; alto = 0.42f; anchoC = 0.2f; pata = 0.14f; cuello = 0.12f; cab = new Vector3(0.09f, 0.11f, 0.1f); oscuro = M("pata_gallina", new Color(0.9f, 0.7f, 0.2f)); break;
            }
            float yc = pata + (alto - pata) * 0.45f;
            var cuerpo = new GameObject("cuerpo").transform; cuerpo.SetParent(t, false);
            P(PrimitiveType.Sphere, cuerpo, new Vector3(0, yc, 0), new Vector3(anchoC, (alto - pata) * 0.9f, L), piel);
            if (a.especie == Especie.Vaca && R.Next(2) == 0) P(PrimitiveType.Sphere, cuerpo, new Vector3(anchoC * 0.3f, yc + 0.1f, 0.1f), new Vector3(anchoC * 0.5f, (alto - pata) * 0.6f, L * 0.4f), M("vaca_mancha", new Color(0.1f, 0.09f, 0.08f)));
            if (a.especie == Especie.Vaca) P(PrimitiveType.Sphere, cuerpo, new Vector3(0, yc + 0.32f, -L * 0.18f), new Vector3(0.3f, 0.3f, 0.35f), piel); // giba del cebú
            if (crin) P(PrimitiveType.Cube, cuerpo, new Vector3(0, yc + 0.55f, L * 0.42f), new Vector3(0.06f, 0.25f, 0.55f), M("crin", new Color(0.08f, 0.07f, 0.06f)), new Vector3(-50, 0, 0));
            // cabeza con su pivote en el cuello (baja a comer)
            var cbz = Pivote(t, new Vector3(0, yc + (alto - pata) * 0.25f, L * 0.42f), "cuello");
            if (cuello > 0.06f) P(PrimitiveType.Cylinder, cbz, new Vector3(0, cuello * 0.35f, cuello * 0.3f), new Vector3(anchoC * (a.especie == Especie.Garza ? 0.25f : 0.5f), cuello * 0.5f, anchoC * 0.5f), piel, new Vector3(-40, 0, 0));
            P(PrimitiveType.Sphere, cbz, new Vector3(0, cuello * 0.7f, cuello * 0.6f + cab.z * 0.4f), cab, piel);
            if (a.especie == Especie.Garza) P(PrimitiveType.Cylinder, cbz, new Vector3(0, cuello * 0.7f, cuello * 0.6f + 0.15f), new Vector3(0.02f, 0.09f, 0.02f), M("pico", new Color(0.9f, 0.75f, 0.2f)), new Vector3(90, 0, 0));
            if (a.especie == Especie.Gallina) P(PrimitiveType.Cube, cbz, new Vector3(0, cuello * 0.7f + 0.07f, cuello * 0.6f), new Vector3(0.015f, 0.05f, 0.06f), M("cresta", new Color(0.8f, 0.1f, 0.08f)));
            if (cuernos) foreach (var sx in new[] { -1, 1 }) P(PrimitiveType.Cylinder, cbz, new Vector3(sx * 0.13f, cuello * 0.7f + 0.17f, cuello * 0.6f), new Vector3(0.04f, 0.1f, 0.04f), M("cuerno", new Color(0.85f, 0.8f, 0.7f)), new Vector3(0, 0, sx * -40));
            if (a.especie != Especie.Gallina && a.especie != Especie.Garza) foreach (var sx in new[] { -1, 1 }) P(PrimitiveType.Sphere, cbz, new Vector3(sx * cab.x * 0.55f, cuello * 0.7f + cab.y * 0.45f, cuello * 0.6f), new Vector3(0.05f, 0.09f, 0.03f) * (cab.x * 4), piel); // orejas
            P(PrimitiveType.Sphere, cbz, new Vector3(0, cuello * 0.7f - cab.y * 0.15f, cuello * 0.6f + cab.z * 0.48f), new Vector3(cab.x * 0.7f, cab.y * 0.55f, cab.z * 0.25f), oscuro); // hocico
            a.Registrar(null, cbz, null);
            // patas con pivote en la cadera y el hombro
            foreach (var (x, z) in new[] { (anchoC * 0.32f, L * 0.32f), (-anchoC * 0.32f, L * 0.32f), (anchoC * 0.32f, -L * 0.32f), (-anchoC * 0.32f, -L * 0.32f) })
            {
                if ((a.especie == Especie.Gallina || a.especie == Especie.Garza) && z < 0) continue;
                var pv = Pivote(t, new Vector3(x, pata + 0.05f, (a.especie == Especie.Gallina || a.especie == Especie.Garza) ? 0 : z), "pata");
                float g = a.especie == Especie.Garza || a.especie == Especie.Gallina ? 0.025f : anchoC * 0.2f;
                P(PrimitiveType.Cylinder, pv, new Vector3(0, -pata / 2, 0), new Vector3(g, pata / 2, g), a.especie == Especie.Garza || a.especie == Especie.Gallina ? oscuro : piel);
                P(PrimitiveType.Cylinder, pv, new Vector3(0, -pata + 0.03f, 0.01f), new Vector3(g * 1.2f, 0.03f, g * 1.4f), oscuro);
                a.Registrar(pv, null, null);
            }
            if (a.especie != Especie.Chiguiro)
            {
                var cl = Pivote(t, new Vector3(0, yc + 0.05f, -L * 0.48f), "cola");
                P(PrimitiveType.Cylinder, cl, new Vector3(0, -0.2f * L, -0.05f), new Vector3(0.04f, 0.22f * L, 0.04f) * (a.especie == Especie.Gallina ? 3 : 1), a.especie == Especie.Caballo ? M("crin", new Color(0.08f, 0.07f, 0.06f)) : piel, new Vector3(25, 0, 0));
                a.Registrar(null, null, cl);
            }
            Unir(cuerpo); foreach (Transform h in t) if (h != cuerpo && h.childCount > 0) Unir(h); // cabeza, patas y cola: una malla por pieza
            bool chico = a.especie == Especie.Gallina || a.especie == Especie.Perro || a.especie == Especie.Garza || a.especie == Especie.Chiguiro;
            foreach (var r in t.GetComponentsInChildren<Renderer>()) { r.shadowCastingMode = chico ? UnityEngine.Rendering.ShadowCastingMode.Off : UnityEngine.Rendering.ShadowCastingMode.On; r.receiveShadows = !chico; }
            var col = t.gameObject.AddComponent<CapsuleCollider>(); col.direction = 2; col.radius = anchoC * 0.5f; col.height = L + 0.2f; col.center = new Vector3(0, yc, 0);
        }
        static void Unir(Transform raiz)
        {
            var grupos = new Dictionary<Material, List<CombineInstance>>(); var w2l = raiz.worldToLocalMatrix; var quitar = new List<GameObject>();
            foreach (Transform h in raiz) { var mf = h.GetComponent<MeshFilter>(); if (!mf) continue; var m = h.GetComponent<Renderer>().sharedMaterial; if (!grupos.TryGetValue(m, out var l)) grupos[m] = l = new List<CombineInstance>(); l.Add(new CombineInstance { mesh = mf.sharedMesh, transform = w2l * h.localToWorldMatrix }); quitar.Add(h.gameObject); }
            foreach (var g in quitar) { g.SetActive(false); Object.Destroy(g); }
            foreach (var kv in grupos) { var malla = new Mesh(); malla.CombineMeshes(kv.Value.ToArray(), true, true); var g = new GameObject("malla"); g.transform.SetParent(raiz, false); g.AddComponent<MeshFilter>().sharedMesh = malla; g.AddComponent<MeshRenderer>().sharedMaterial = kv.Key; }
        }
    }

    // aves en el cielo: gallinazos planeando en círculos, loros y guacamayas que cruzan en bandada, garzas que salen volando
    public class Bandada : MonoBehaviour
    {
        readonly List<Transform> aves = new List<Transform>(); readonly List<Transform[]> alas = new List<Transform[]>(); readonly List<AveVolando> reales = new List<AveVolando>(); int clase;
        Vector3 centro; float radio, altura, ang, vel; bool cruza, huye; Vector3 dirCruce; float vida = 60;
        public static Bandada Crear(Vector3 centro, int n, bool loros, bool garza = false)
        {
            var b = new GameObject(garza ? "GarzaVolando" : loros ? "Loros" : "Gallinazos").AddComponent<Bandada>(); b.centro = centro; b.cruza = loros || garza; b.huye = garza; b.clase = garza ? 2 : loros ? 1 : 0;
            b.radio = Random.Range(25f, 45f); b.altura = garza ? 0 : loros ? Random.Range(18f, 28f) : Random.Range(45f, 70f); b.vel = loros ? 12 : garza ? 6 : 0.12f; b.ang = Random.Range(0, 6.28f);
            b.dirCruce = Quaternion.Euler(0, Random.Range(0, 360f), 0) * Vector3.forward; if (b.cruza && !garza) b.centro -= b.dirCruce * 120;
            Color[] col = loros ? new[] { new Color(0.1f, 0.6f, 0.15f), new Color(0.85f, 0.12f, 0.08f), new Color(0.1f, 0.35f, 0.8f) } : garza ? new[] { Color.white } : new[] { new Color(0.05f, 0.05f, 0.05f) };
            for (int i = 0; i < n; i++)
            {
                var ave = new GameObject("ave").transform; ave.SetParent(b.transform, false);
                var real = AveVolando.Crear(garza ? "GarzaVuelo" : loros ? "Guacamaya" : "Gallinazo", ave); if (real != null) { ave.localPosition = garza ? Vector3.zero : Random.insideUnitSphere * (loros ? 6 : 12); ave.localRotation = Quaternion.Euler(0, 0, loros || garza ? 0 : -8); ave.localScale = Vector3.one * Random.Range(0.92f, 1.08f); b.reales.Add(real); continue; }
                var m = new Material(Sombreadores.Lit) { color = col[Random.Range(0, col.Length)] }; m.SetFloat("_Cull", 0);
                float e = loros ? 0.35f : garza ? 0.6f : 0.9f;
                var cu = GameObject.CreatePrimitive(PrimitiveType.Capsule); Object.Destroy(cu.GetComponent<Collider>()); cu.transform.SetParent(ave, false); cu.transform.localScale = new Vector3(0.15f, 0.3f, 0.15f) * e * 2; cu.transform.localRotation = Quaternion.Euler(90, 0, 0); cu.GetComponent<Renderer>().sharedMaterial = m;
                var al = new Transform[2];
                for (int s = 0; s < 2; s++)
                {
                    var pv = new GameObject("ala").transform; pv.SetParent(ave, false); var q = GameObject.CreatePrimitive(PrimitiveType.Quad); Object.Destroy(q.GetComponent<Collider>());
                    q.transform.SetParent(pv, false); q.transform.localPosition = new Vector3((s == 0 ? -1 : 1) * 0.5f * e, 0, 0); q.transform.localScale = new Vector3(1f * e, 0.35f * e, 1); q.transform.localRotation = Quaternion.Euler(90, 0, 0); q.GetComponent<Renderer>().sharedMaterial = m; al[s] = pv;
                }
                ave.localPosition = Random.insideUnitSphere * (loros ? 6 : 2); b.aves.Add(ave); b.alas.Add(al);
            }
            return b;
        }
        void Update()
        {
            float t = Time.time; vida -= Time.deltaTime;
            if (cruza) { centro += dirCruce * vel * Time.deltaTime + (huye ? Vector3.up * 3 * Time.deltaTime : Vector3.zero); transform.position = centro + Vector3.up * altura; transform.rotation = Quaternion.LookRotation(dirCruce); if (vida < 0) Destroy(gameObject); }
            else { ang += vel * Time.deltaTime; var p = centro + new Vector3(Mathf.Cos(ang), 0, Mathf.Sin(ang)) * radio + Vector3.up * altura; transform.rotation = Quaternion.LookRotation(p - transform.position + Vector3.forward * 0.001f); transform.position = p; }
            // el gallinazo planea con las alas en V y da unos aletazos de vez en cuando; guacamayas y garzas baten sin parar
            for (int i = 0; i < reales.Count; i++) { if (clase == 0) { float g = Mathf.Repeat(t * 0.09f + i * 0.37f, 1) < 0.12f ? 1 : 0; reales[i].Batir(t, g > 0 ? 2.2f : 0.25f, g > 0 ? 24 : 2.5f, 11); } else reales[i].Batir(t, clase == 1 ? 4.2f : 2.4f, clase == 1 ? 38 : 34, 6); }
            for (int i = 0; i < aves.Count; i++)
            {
                float aleteo = cruza ? Mathf.Sin(t * (huye ? 9 : 14) + i) * 45 : Mathf.Sin(t * 1.5f + i) * 6 + 5; // el gallinazo planea
                alas[i][0].localRotation = Quaternion.Euler(0, 0, aleteo); alas[i][1].localRotation = Quaternion.Euler(0, 0, -aleteo);
            }
        }
    }

    // mariposas de día (selva y campo) y luciérnagas de noche alrededor del jugador
    public class Insectos : MonoBehaviour
    {
        public static void Crear(bool noche)
        {
            var go = new GameObject(noche ? "Luciernagas" : "Mariposas"); var c = go.AddComponent<Insectos>(); var ps = go.AddComponent<ParticleSystem>(); ps.Stop();
            var m = ps.main; m.loop = true; m.startLifetime = noche ? 4 : 6; m.startSpeed = 0.4f; m.startSize = noche ? 0.06f : 0.12f; m.maxParticles = Application.isMobilePlatform ? 30 : 70; m.simulationSpace = ParticleSystemSimulationSpace.World;
            m.startColor = noche ? new ParticleSystem.MinMaxGradient(new Color(0.75f, 1f, 0.3f)) : new ParticleSystem.MinMaxGradient(new Color(1f, 0.75f, 0.1f), new Color(0.3f, 0.55f, 1f));
            var e = ps.emission; e.rateOverTime = noche ? 10 : 6; var s = ps.shape; s.shapeType = ParticleSystemShapeType.Box; s.scale = new Vector3(30, 2, 30);
            var n = ps.noise; n.enabled = true; n.strength = noche ? 0.6f : 1.2f; n.frequency = 0.6f;
            if (noche) { var col = ps.colorOverLifetime; col.enabled = true; var g = new Gradient(); g.SetKeys(new[] { new GradientColorKey(Color.white, 0), new GradientColorKey(Color.white, 1) }, new[] { new GradientAlphaKey(0, 0), new GradientAlphaKey(1, 0.3f), new GradientAlphaKey(0, 0.5f), new GradientAlphaKey(1, 0.75f), new GradientAlphaKey(0, 1) }); col.color = g; }
            var r = go.GetComponent<ParticleSystemRenderer>(); var baseM = Resources.Load<Material>(noche ? "Sombreadores/ParticulasAditivo" : "Sombreadores/Particulas"); var mat = baseM ? new Material(baseM) : new Material(Sombreadores.Particulas); mat.color = Color.white; mat.SetTexture("_BaseMap", Punto(noche)); r.sharedMaterial = mat;
            ps.Play();
        }
        void Update() { var j = Jugador.I; if (j) transform.position = j.transform.position + Vector3.up * 1.2f; }
        // punto suave (luciérnaga) o mariposa de dos alas, dibujados en código
        static Texture2D Punto(bool noche)
        {
            int n = 32; var t = new Texture2D(n, n, TextureFormat.RGBA32, false); t.wrapMode = TextureWrapMode.Clamp;
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++)
            {
                float u = (x + 0.5f) / n * 2 - 1, v = (y + 0.5f) / n * 2 - 1; float a;
                if (noche) a = Mathf.Clamp01(1 - Mathf.Sqrt(u * u + v * v)); else { float au = Mathf.Abs(u); a = au < 0.08f ? (Mathf.Abs(v) < 0.6f ? 1 : 0) : ((au - 0.5f) * (au - 0.5f) / 0.2f + (v - 0.15f) * (v - 0.15f) / 0.45f < 1 || (au - 0.4f) * (au - 0.4f) / 0.12f + (v + 0.45f) * (v + 0.45f) / 0.12f < 1 ? 1 : 0); }
                t.SetPixel(x, y, new Color(1, 1, 1, a));
            }
            t.Apply(); return t;
        }
    }

    public static class SonidosAnimales
    {
        static readonly Dictionary<Especie, AudioClip> voces = new Dictionary<Especie, AudioClip>();
        // mugido, relincho, cacareo, gruñido, chillido del chigüiro y graznido de la garza, sintetizados
        public static AudioClip De(Especie e)
        {
            if (e == Especie.Perro) return Ladrido(); if (voces.TryGetValue(e, out var c)) return c;
            int sr = 22050; float dur = e == Especie.Vaca ? 1.6f : e == Especie.Caballo ? 1.2f : e == Especie.Gallina ? 0.9f : e == Especie.Cerdo ? 0.5f : 0.4f; int n = (int)(sr * dur); var d = new float[n]; var R = new System.Random((int)e); float lp = 0;
            for (int i = 0; i < n; i++)
            {
                float t = i / (float)sr, u = t / dur, env = Mathf.Sin(Mathf.PI * Mathf.Clamp01(u * 1.05f)), y = 0; lp += ((float)R.NextDouble() * 2 - 1 - lp) * 0.25f;
                switch (e)
                {
                    case Especie.Vaca: { float f = 110 + 35 * Mathf.Sin(Mathf.PI * u); y = (Mathf.Sin(2 * Mathf.PI * f * t) + 0.5f * Mathf.Sin(4 * Mathf.PI * f * t) + 0.3f * Mathf.Sin(6 * Mathf.PI * f * t)) * 0.4f; break; }
                    case Especie.Caballo: { float f = 500 + 300 * Mathf.Sin(t * 45) * (1 - u); y = Mathf.Sin(2 * Mathf.PI * f * t) * 0.35f * (0.6f + 0.4f * Mathf.Sin(t * 60)); break; }
                    case Especie.Gallina: { float s = (t * 6) % 1; float f = 700 + (s > 0.6f ? 400 : 0); y = Mathf.Sin(2 * Mathf.PI * f * t) * (s < 0.35f || s > 0.6f ? 0.35f : 0) + lp * 0.1f; break; }
                    case Especie.Cerdo: { float f = 140; y = (Mathf.Sin(2 * Mathf.PI * f * t) * 0.3f + lp * 0.5f) * (0.6f + 0.4f * Mathf.Sin(t * 70)); break; }
                    case Especie.Chiguiro: { float f = 1100 - 500 * u; y = Mathf.Sin(2 * Mathf.PI * f * t) * 0.3f; break; }
                    default: { float f = 380; y = (Mathf.Sign(Mathf.Sin(2 * Mathf.PI * f * t)) * 0.15f + lp * 0.2f); break; }
                }
                d[i] = y * env;
            }
            c = AudioClip.Create("animal_" + e, n, 1, sr, false); c.SetData(d, 0); voces[e] = c; return c;
        }
        static AudioClip ladrido;
        public static AudioClip Ladrido()
        {
            if (ladrido) return ladrido; int sr = 22050, n = (int)(sr * 0.22f); var d = new float[n]; var R = new System.Random(9); float lp = 0;
            for (int i = 0; i < n; i++) { float t = i / (float)sr; float f = 520 - 900 * t; lp += ((float)R.NextDouble() * 2 - 1 - lp) * 0.3f; d[i] = (Mathf.Sin(2 * Mathf.PI * f * t) * 0.6f + Mathf.Sin(2 * Mathf.PI * f * 2.1f * t) * 0.3f + lp * 0.4f) * Mathf.Sin(Mathf.PI * Mathf.Min(1, t / 0.2f)); }
            ladrido = AudioClip.Create("ladrido", n, 1, sr, false); ladrido.SetData(d, 0); return ladrido;
        }
    }

    // Matorrales: al pasar entre helechos, heliconias y arbustos suenan las hojas (y los enemigos cercanos pueden oírlo)
    public class Matorrales : MonoBehaviour
    {
        readonly Dictionary<long, List<Vector3>> celdas = new Dictionary<long, List<Vector3>>(); float t, tSonido; static AudioClip hojas;
        static long Clave(int x, int z) => ((long)x << 32) ^ (uint)z;
        public static void Crear()
        {
            var ter = Terrain.activeTerrain; if (!ter) return; var td = ter.terrainData; var protos = td.treePrototypes; var bajo = new bool[protos.Length];
            for (int i = 0; i < protos.Length; i++) { var n = protos[i].prefab ? protos[i].prefab.name : ""; bajo[i] = n.Contains("helecho") || n.Contains("heliconia") || n.Contains("bromelia") || n.Contains("flores") || n.Contains("arbusto"); }
            var m = new GameObject("Matorrales").AddComponent<Matorrales>(); var o = ter.transform.position; var tam = td.size; int cuantos = 0;
            foreach (var ti in td.treeInstances)
            {
                if (ti.prototypeIndex >= bajo.Length || !bajo[ti.prototypeIndex]) continue; var p = o + Vector3.Scale(ti.position, tam);
                long k = Clave(Mathf.FloorToInt(p.x / 3), Mathf.FloorToInt(p.z / 3)); if (!m.celdas.TryGetValue(k, out var l)) m.celdas[k] = l = new List<Vector3>(); l.Add(p); cuantos++;
            }
            if (cuantos == 0) Destroy(m.gameObject);
        }
        static AudioClip Hojas()
        {
            if (hojas) return hojas; int sr = 22050, n = (int)(sr * 0.45f); var d = new float[n]; var R = new System.Random(4); float lp = 0, hp = 0;
            for (int i = 0; i < n; i++) { float x = (float)R.NextDouble() * 2 - 1; lp += (x - lp) * 0.5f; hp = x - lp; float u = i / (float)n; d[i] = hp * 0.5f * Mathf.Sin(Mathf.PI * u) * (0.6f + 0.4f * Mathf.PerlinNoise(i * 0.004f, 0)); }
            hojas = AudioClip.Create("hojas", n, 1, sr, false); hojas.SetData(d, 0); return hojas;
        }
        void Update()
        {
            t -= Time.deltaTime; if (t > 0) return; t = 0.2f; var j = Jugador.I; if (!j || j.vehiculo || j.velocidadActual < 1f || Time.time < tSonido) return;
            var p = j.transform.position; int cx = Mathf.FloorToInt(p.x / 3), cz = Mathf.FloorToInt(p.z / 3);
            for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++)
                if (celdas.TryGetValue(Clave(cx + a, cz + b), out var l)) foreach (var q in l) { var d = q - p; d.y = 0; if (d.sqrMagnitude < 1.4f * 1.4f) { tSonido = Time.time + 0.55f; Sfx.En(Hojas(), p + Vector3.up * 0.5f, 0.55f, 25, Random.Range(0.85f, 1.15f)); if (!j.agachado) IA.Ruido(p, 8, j.salud); return; } }
        }
    }

    // Reparte la fauna según la región: se llama al armar la misión
    public static class Fauna
    {
        public static void Poblar(string bioma, string hora, List<Vector3> caserios, List<Vector3> abiertos)
        {
            bool movil = Application.isMobilePlatform; float k = movil ? 0.4f : 0.6f; var t = Terrain.activeTerrain; // pocos pero bien hechos: cuidan los FPS
            try { Matorrales.Crear(); } catch (System.Exception e) { Debug.LogWarning("Matorrales: " + e.Message); }
            Vector3 S(Vector3 p) { if (t) p.y = t.SampleHeight(p) + t.transform.position.y; return p; }
            Vector3 Cerca(Vector3 c, float r) { var u = Random.insideUnitCircle * r; return S(c + new Vector3(u.x, 0, u.y)); }
            bool ganado = bioma == "llanos" || bioma == "cafetero" || bioma == "andes" || bioma == "caribe" || bioma == "paramo" || bioma == "desierto";
            foreach (var c in caserios)
            {
                for (int i = 0; i < Mathf.RoundToInt(2 * k); i++) Animal.Crear(Especie.Perro, Cerca(c, 10), 14);
                for (int i = 0; i < Mathf.RoundToInt(5 * k); i++) Animal.Crear(Especie.Gallina, Cerca(c, 8), 8);
                if (Random.value < 0.6f) Animal.Crear(Especie.Cerdo, Cerca(c, 12), 6);
            }
            foreach (var a in abiertos)
            {
                if (ganado) { for (int i = 0; i < Mathf.RoundToInt(5 * k); i++) Animal.Crear(Especie.Vaca, Cerca(a, 18), 25); if (Random.value < 0.7f) Animal.Crear(Especie.Caballo, Cerca(a, 15), 25); }
                if (bioma == "llanos") for (int i = 0; i < Mathf.RoundToInt(5 * k); i++) Animal.Crear(Especie.Chiguiro, Cerca(a, 15), 12);
            }
            // garzas junto al agua (busca puntos bajos cerca del nivel del agua)
            if (!float.IsInfinity(Ambiente.NivelAgua) && t)
                for (int i = 0, puestas = 0; i < 200 && puestas < (bioma == "llanos" || bioma == "caribe" || bioma == "pacifico" ? 6 : 3); i++)
                {
                    var p = S(new Vector3(Random.Range(-140f, 140f), 0, Random.Range(-140f, 140f)));
                    if (Mathf.Abs(p.y - Ambiente.NivelAgua) < 0.6f) { Animal.Crear(Especie.Garza, p, 4); puestas++; }
                }
            // cielo
            Vector3 centro = caserios.Count > 0 ? caserios[0] : Vector3.zero;
            Bandada.Crear(centro + new Vector3(30, 0, -20), Random.Range(2, 5), false);
            if (bioma == "selva" || bioma == "pacifico" || bioma == "llanos" || bioma == "caribe") Juego.I.StartCoroutine(Loros(centro));
            // insectos
            if (hora == "noche") { if (bioma != "paramo" && bioma != "ciudad") Insectos.Crear(true); }
            else if (bioma == "selva" || bioma == "pacifico" || bioma == "cafetero" || bioma == "llanos") Mariposas.Crear(movil ? 7 : 16);
        }
        static System.Collections.IEnumerator Loros(Vector3 centro)
        {
            while (Mision.I) { yield return new WaitForSeconds(Random.Range(25f, 60f)); if (!Mision.I) yield break; Bandada.Crear(centro, Random.Range(3, 7), true); }
        }
    }
}
