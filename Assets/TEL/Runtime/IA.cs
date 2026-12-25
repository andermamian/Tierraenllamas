// Inteligencia artificial de los personajes: enemigos que patrullan, oyen los disparos, ven con línea de visión,
// buscan cubierta, disparan en ráfagas y caen heridos; aliados que siguen al jugador y combaten;
// civiles que huyen y gritan; rehenes que esperan ser liberados.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.AI;

namespace TEL
{
    public enum RolIA { Enemigo, Aliado, Civil, Rehen }

    public class IA : MonoBehaviour
    {
        public static readonly List<IA> Todos = new List<IA>();
        public RolIA rol; public Salud salud; public Arsenal arsenal; public Personaje cuerpo; public NavMeshAgent ag; public TipoEnemigo tipo;
        public string nombreJefe; public bool liberado, herido, alerta;
        Vector3 casa; public Vector3 ultimaPos; public Salud blanco; float tPensar, tRafaga, tMover, tGrito, precision = 1; int rafaga; public bool tieneUltima;
        CapsuleCollider capsula;
        static readonly float[] PRECISION = { 1.8f, 1.25f, 0.9f, 0.65f }, DANO = { 0.45f, 0.75f, 1.05f, 1.4f };

        public bool quieto; // aliados que se quedan en su puesto (p. ej. la tripulación de la Fuerza Aérea en la extracción)
        public static IA Crear(Vector3 pos, string faccion, RolIA rol, string tipoId = "fusilero", float multVida = 1, bool mujer = false, string variante = null)
        {
            if (NavMesh.SamplePosition(pos, out var nh, 8, NavMesh.AllAreas)) pos = nh.position;
            var go = new GameObject(rol + "_" + faccion); go.transform.position = pos; go.transform.rotation = Quaternion.Euler(0, Random.Range(0, 360), 0);
            var ia = go.AddComponent<IA>(); ia.rol = rol; ia.casa = pos;
            ia.capsula = go.AddComponent<CapsuleCollider>(); ia.capsula.height = 1.8f; ia.capsula.radius = 0.3f; ia.capsula.center = Vector3.up * 0.9f;
            ia.ag = go.AddComponent<NavMeshAgent>(); ia.ag.radius = 0.35f; ia.ag.height = 1.8f; ia.ag.angularSpeed = 360; ia.ag.acceleration = 10; ia.ag.stoppingDistance = 0.6f; ia.ag.avoidancePriority = Random.Range(30, 70);
            ia.salud = go.AddComponent<Salud>(); ia.salud.faccion = faccion; ia.salud.equipo = rol == RolIA.Enemigo ? "enemigo" : rol == RolIA.Aliado ? "jugador" : "civil";
            // mujeres en cada bando, en la proporción aproximada del conflicto (guerrilleras ~1/3, policías, soldadas, campesinas…)
            string facCuerpo = rol == RolIA.Civil || rol == RolIA.Rehen ? "Civiles" : faccion; string varCuerpo = variante ?? Personaje.Variante(facCuerpo, rol == RolIA.Aliado);
            float proporcion = varCuerpo == "Civil" ? 0.5f : varCuerpo == "FARC" || varCuerpo == "ELN" || varCuerpo == "EPL" ? 0.35f : varCuerpo == "Policia" ? 0.25f : varCuerpo == "FuerzaAerea" ? 0.15f : varCuerpo == "Ejercito" || varCuerpo == "GOES" || varCuerpo == "Sicario" ? 0.1f : 0.05f;
            ia.cuerpo = Personaje.Crear(go.transform, facCuerpo, mujer || Random.value < proporcion, varCuerpo, rol == RolIA.Aliado); ia.salud.cuerpo = ia.cuerpo;
            ia.arsenal = go.AddComponent<Arsenal>(); ia.arsenal.dueno = ia.salud; ia.arsenal.infinita = true;
            int dif = Mathf.Clamp(Juego.I.P.dificultad, 0, 3);
            if (rol == RolIA.Enemigo || rol == RolIA.Aliado)
            {
                ia.tipo = Datos.Tipos.TryGetValue(tipoId ?? "fusilero", out var t) ? t : new TipoEnemigo { id = "fusilero", arma = "ak47", hp = 100, velocidad = 3, alcance = 50, cd = 1, rafaga = 3 };
                ia.salud.max = ia.salud.hp = ia.tipo.hp * multVida;
                string arma = ia.tipo.arma; if (rol == RolIA.Aliado) { var ab = Bandos.Textos(ia.cuerpo.bando, "armas"); arma = ab.Count > 2 ? ab[2] : faccion == "FuerzaNacional" ? "galil" : "ak47"; }
                ia.arsenal.Dar(arma, true); ia.cuerpo.SetArma(arma);
                ia.ag.speed = ia.tipo.velocidad * 1.1f;
                ia.precision = rol == RolIA.Aliado ? 1.1f : PRECISION[dif]; ia.arsenal.multDano = rol == RolIA.Aliado ? 0.8f : DANO[dif];
            }
            else { ia.salud.max = ia.salud.hp = 60; ia.ag.speed = 2.2f; ia.cuerpo.armado = false; if (rol == RolIA.Rehen) ia.cuerpo.agachado = true; }
            ia.salud.alHerir += ia.AlHerir; ia.salud.alMorir += ia.AlMorir;
            Todos.Add(ia); return ia;
        }
        void OnDestroy() { Todos.Remove(this); }
        // ------------------------------------------------------------------ "¡Nos atacan!": se organizan y lo rodean
        // El primero que recibe disparos (o ve al jugador) avisa; los compañeros a menos de 110 m se reparten alrededor de
        // la posición del atacante (frente, flancos y retaguardia) y van a cercarlo, disparando de supresión mientras llegan.
        static float tAlarmaGlobal; Vector3? asalto; float tAsaltoFin, tSupresion; public List<Vector3> patrulla; int iPatrulla;
        public static void Alarma(IA quien, Vector3 posAtacante)
        {
            if (!quien || Time.time < tAlarmaGlobal) return; tAlarmaGlobal = Time.time + 10;
            Gritos.Decir(quien.salud.faccion, "nos_atacan", quien.transform.position, quien.GetInstanceID(), quien.mujer);
            var grupo = new List<IA>();
            foreach (var o in Todos) if (o && o.salud.vivo && o.rol == RolIA.Enemigo && !o.ley && (o.transform.position - quien.transform.position).sqrMagnitude < 110 * 110) grupo.Add(o);
            if (grupo.Count == 0) return;
            Vector3 centro = Vector3.zero; foreach (var o in grupo) centro += o.transform.position; centro /= grupo.Count;
            var desde = centro - posAtacante; desde.y = 0; if (desde.sqrMagnitude < 1) desde = Vector3.forward; float base0 = Mathf.Atan2(desde.x, desde.z) * Mathf.Rad2Deg;
            grupo.Sort((a, b) => (a.transform.position - posAtacante).sqrMagnitude.CompareTo((b.transform.position - posAtacante).sqrMagnitude));
            float[] angulos = { 0, -65, 65, -120, 120, -30, 30, 180, -90, 90 };
            for (int k = 0; k < grupo.Count; k++)
            {
                var o = grupo[k]; o.alerta = true; o.ultimaPos = posAtacante; o.tieneUltima = true;
                if (k == 0 && o.blanco) continue; // el que ya lo tiene a la vista sigue peleando
                float ang = base0 + angulos[k % angulos.Length]; float r = Random.Range(16f, 26f);
                var p = posAtacante + Quaternion.Euler(0, ang, 0) * Vector3.forward * r;
                if (NavMesh.SamplePosition(p, out var h, 8, NavMesh.AllAreas)) { o.asalto = h.position; o.tAsaltoFin = Time.time + 25; }
                if (k == 1) o.StartCoroutine(o.DecirLuego("flanqueo", 1.6f));
            }
        }
        System.Collections.IEnumerator DecirLuego(string cat, float t) { yield return new WaitForSeconds(t); if (salud.vivo) Gritos.Decir(salud.faccion, cat, transform.position, GetInstanceID(), mujer); }

        public static void Ruido(Vector3 p, float radio, Salud autor)
        {
            if (Mision.Presentacion) return; if (autor && autor.esJugador) Mision.RompeCalma(); float r2 = radio * radio; Animal.Ruido(p, radio * 0.8f); Conductor.Ruido(p, radio);
            foreach (var ia in Todos)
            {
                if (!ia.salud.vivo || (ia.transform.position - p).sqrMagnitude > r2) continue;
                if (ia.rol == RolIA.Civil) { ia.Huir(p); continue; }
                if (ia.rol == RolIA.Enemigo && autor && autor.equipo != "enemigo") { ia.alerta = true; ia.ultimaPos = autor.transform.position; ia.tieneUltima = true; if (autor.esJugador && !ia.ley) Alarma(ia, autor.transform.position); }
            }
        }
        public bool ley; // patrulla de la ley en el modo libre
        public IA charlaCon; public float conJugador; public int vecesHablado; public bool mujer => cuerpo && cuerpo.mujer; float tCalma;
        bool Hostil(Salud s)
        {
            if (!s || !s.vivo || s == salud) return false;
            if (rol == RolIA.Enemigo) return (s.equipo == "jugador" || s.esJugador) && (!ley || ModoLibre.Estrellas > 0); // la ley solo dispara si te buscan
            if (rol == RolIA.Aliado) return s.equipo == "enemigo";
            return false;
        }
        Vector3 Ojo => transform.position + Vector3.up * (cuerpo.agachado ? 1.1f : 1.6f);
        bool Ve(Salud s, float alcance)
        {
            Vector3 a = Ojo, b = s.transform.position + Vector3.up * 1.3f; Vector3 d = b - a; float dist = d.magnitude; if (dist > alcance) return false;
            if (!alerta && dist > 12 && Vector3.Angle(transform.forward, d) > 70) return false;
            if (!Arsenal.Golpe(a, d / dist, dist, salud, out var h)) return true;
            var vh = h.collider.GetComponentInParent<Vehiculo>(); if (vh && s.esJugador && Jugador.I && Jugador.I.vehiculo == vh) return true; // le disparan al vehículo
            return h.collider.GetComponentInParent<Salud>() == s || h.distance > dist - 0.6f;
        }
        void Pensar()
        {
            if (rol == RolIA.Civil || rol == RolIA.Rehen) return;
            if (Mision.Quieta) { blanco = null; return; } // en el video de la presentación siguen con su rutina: no atacan
            float alcance = (tipo != null ? tipo.alcance : 50) * (alerta ? 1.5f : 1.0f);
            Salud mejor = null; float md = 1e9f;
            void Probar(Salud s) { if (!Hostil(s)) return; float d = (s.transform.position - transform.position).sqrMagnitude; if (d < md && Ve(s, alcance)) { md = d; mejor = s; } }
            if (Jugador.I) Probar(Jugador.I.salud);
            foreach (var o in Todos) if (o != this) Probar(o.salud);
            if (mejor && !blanco) { alerta = true; Gritos.Decir(salud.faccion, "contacto", transform.position, GetInstanceID(), mujer); if (rol == RolIA.Enemigo && mejor.esJugador && !ley) Alarma(this, mejor.transform.position); }
            blanco = mejor; if (blanco) { ultimaPos = blanco.transform.position; tieneUltima = true; }
        }
        void Update()
        {
            if (!salud.vivo) return;
            cuerpo.velocidad = ag.enabled ? ag.velocity.magnitude : 0;
            if (rol == RolIA.Rehen && !liberado) { cuerpo.agachado = true; return; }
            tPensar -= Time.deltaTime;
            if (tPensar <= 0)
            {
                // piensa seguido en combate o cerca del jugador; los lejanos y tranquilos, de vez en cuando (ahorra mucho procesador)
                float dj = Jugador.I ? (Jugador.I.transform.position - transform.position).sqrMagnitude : 0;
                tPensar = (alerta || blanco ? 0.25f : dj > 120 * 120 ? 1.2f : 0.45f) + Random.value * 0.1f; Pensar();
            }
            if (herido) { if (ag.enabled && ag.isOnNavMesh) { ag.speed = 0.5f; if (!ag.hasPath) Ir(casa + Random.insideUnitSphere * 4); } cuerpo.herido = true; if (Time.time > tGrito) { tGrito = Time.time + Random.Range(4, 8); Gritos.Decir(salud.faccion, "herido", transform.position, GetInstanceID(), mujer); } return; }
            if (conJugador > Time.time && !alerta && !blanco && Jugador.I)
            {
                // hablando con el jugador: se detiene y lo mira
                if (ag.enabled && ag.isOnNavMesh && ag.hasPath) ag.ResetPath(); cuerpo.velocidad = 0; var jp = Jugador.I.transform.position;
                var mj = jp - transform.position; mj.y = 0; if (mj.sqrMagnitude > 0.1f) transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(mj), Time.deltaTime * 5);
                cuerpo.objetivoMirada = jp + Vector3.up * 1.6f; cuerpo.apuntando = false; return;
            }
            if (charlaCon && !alerta && !blanco)
            {
                if (ag.enabled && ag.isOnNavMesh && ag.hasPath) ag.ResetPath(); cuerpo.velocidad = 0;
                var mira = charlaCon.transform.position - transform.position; mira.y = 0; if (mira.sqrMagnitude > 0.1f) transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(mira), Time.deltaTime * 4);
                cuerpo.objetivoMirada = charlaCon.transform.position + Vector3.up * 1.6f; cuerpo.apuntando = false; return;
            }
            switch (rol)
            {
                case RolIA.Civil: Civil(); break;
                case RolIA.Rehen: Seguir(2.5f); break;
                default: Combatiente(); break;
            }
        }
        void Combatiente()
        {
            var j = Jugador.I;
            if (blanco)
            {
                Vector3 obj = blanco.transform.position + Vector3.up * (blanco.cuerpo && blanco.cuerpo.agachado ? 0.9f : 1.25f);
                Vector3 d = obj - Ojo; float dist = d.magnitude;
                Vector3 plano = new Vector3(d.x, 0, d.z); if (plano.sqrMagnitude > 0.01f) transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(plano), Time.deltaTime * 8);
                ag.updateRotation = false; cuerpo.objetivoMirada = obj; cuerpo.apuntando = true;
                tMover -= Time.deltaTime;
                if (tMover <= 0)
                {
                    tMover = Random.Range(2.5f, 5f);
                    float ideal = tipo != null && tipo.id == "francotirador" ? tipo.alcance * 0.9f : tipo != null && tipo.id == "escopetero" ? 10 : 22;
                    Vector3 p = dist > ideal ? transform.position + d.normalized * Mathf.Min(10, dist - ideal) : transform.position + Quaternion.Euler(0, Random.Range(-1, 2) * 90, 0) * plano.normalized * Random.Range(3, 7);
                    p = Cubierta(p, obj) ?? p; Ir(p); cuerpo.agachado = Random.value < 0.35f && dist > 10;
                    if (Random.value < 0.3f) { float r = Random.value; Gritos.Decir(salud.faccion, r < 0.4f ? "avance" : r < 0.7f ? "flanqueo" : "cobertura", transform.position, GetInstanceID(), mujer); }
                }
                tRafaga -= Time.deltaTime;
                if (tRafaga <= 0)
                {
                    if (rafaga <= 0) { rafaga = tipo != null ? Mathf.Max(1, tipo.rafaga + Random.Range(-1, 2)) : 3; }
                    float mover = (blanco.esJugador && j ? j.velocidadActual : 0) * 0.008f;
                    float disp = (0.035f + mover + dist * 0.0006f) * precision;
                    Vector3 apunte = (obj + Random.insideUnitSphere * dist * 0.02f * precision - Ojo).normalized;
                    if (arsenal.Disparar(Ojo, apunte, cuerpo.boca, disp))
                    {
                        rafaga--; Ruido(transform.position, 45, salud);
                        tRafaga = rafaga > 0 ? 60f / Mathf.Max(60, arsenal.Def.rpm) : (tipo != null ? tipo.cd : 1) * Random.Range(0.8f, 1.6f);
                    }
                    else if (arsenal.recargando && Random.value < 0.02f) Gritos.Decir(salud.faccion, "recarga", transform.position, GetInstanceID(), mujer);
                }
            }
            else
            {
                ag.updateRotation = true; cuerpo.apuntando = alerta; cuerpo.objetivoMirada = transform.position + transform.forward * 10 + Vector3.up * 1.5f;
                if (rol == RolIA.Aliado) { if (!quieto) Seguir(4); return; }
                if (alerta && asalto.HasValue && Time.time < tAsaltoFin)
                {
                    // va a su puesto en el cerco; si ve hacia dónde está el atacante, dispara ráfagas cortas de supresión
                    if (!ag.hasPath || (ag.destination - asalto.Value).sqrMagnitude > 4) Ir(asalto.Value);
                    if (Llego()) asalto = null; cuerpo.agachado = false;
                    tSupresion -= Time.deltaTime; var dS = ultimaPos + Vector3.up * 1.2f - Ojo;
                    if (tSupresion <= 0 && dS.magnitude < 70 && arsenal && arsenal.Def != null)
                    {
                        tSupresion = Random.Range(1.6f, 3.2f); var plano2 = new Vector3(dS.x, 0, dS.z); if (plano2.sqrMagnitude > 0.01f) transform.rotation = Quaternion.LookRotation(plano2);
                        cuerpo.apuntando = true; cuerpo.objetivoMirada = ultimaPos + Vector3.up * 1.2f;
                        if (arsenal.Disparar(Ojo, (dS + Random.insideUnitSphere * 2.5f).normalized, cuerpo.boca, 0.08f)) Ruido(transform.position, 45, salud);
                    }
                    return;
                }
                if (!alerta && patrulla != null && patrulla.Count > 1)
                {
                    // patrulla: camina entre los puestos y el caserío, con calma
                    ag.speed = tipo != null ? 2.2f : 2f; if (Llego()) { iPatrulla = (iPatrulla + 1) % patrulla.Count; Ir(patrulla[iPatrulla] + Random.insideUnitSphere * 4); }
                    cuerpo.agachado = false; return;
                }
                if (tieneUltima && alerta) { tCalma = 0; if (Llego()) { tieneUltima = false; Gritos.Decir(salud.faccion, "perdido", transform.position, GetInstanceID(), mujer); } else if (!ag.hasPath || (ag.destination - ultimaPos).sqrMagnitude > 9) Ir(ultimaPos); return; }
                if (alerta && !ley) { tCalma += Time.deltaTime; if (tCalma > 30) { tCalma = 0; alerta = false; Gritos.Decir(salud.faccion, "despejado", transform.position, GetInstanceID(), mujer); } }
                if (Llego()) { tMover -= Time.deltaTime; if (tMover <= 0) { tMover = Random.Range(3f, 9f); Ir(casa + Random.insideUnitSphere * (alerta ? 25 : 12)); } }
                cuerpo.agachado = false;
            }
        }
        Vector3? Cubierta(Vector3 cerca, Vector3 amenaza)
        {
            for (int i = 0; i < 6; i++)
            {
                Vector3 p = cerca + new Vector3(Random.Range(-5f, 5f), 0, Random.Range(-5f, 5f));
                if (!NavMesh.SamplePosition(p, out var h, 3, NavMesh.AllAreas)) continue;
                Vector3 o = h.position + Vector3.up * 1.0f, d = amenaza - o;
                if (Physics.Raycast(o, d.normalized, d.magnitude - 1, ~0, QueryTriggerInteraction.Ignore)) return h.position; // algo tapa entre la cubierta y la amenaza
            }
            return null;
        }
        void Civil()
        {
            cuerpo.objetivoMirada = transform.position + transform.forward * 5 + Vector3.up * 1.6f;
            if (Llego()) { tMover -= Time.deltaTime; if (tMover <= 0) { tMover = Random.Range(4f, 12f); ag.speed = 1.3f; Ir(casa + Random.insideUnitSphere * 10); } }
        }
        float tHuida;
        public void Huir(Vector3 desde)
        {
            if (rol != RolIA.Civil || !salud.vivo || Time.time < tHuida) return; tHuida = Time.time + 0.7f; // cada bala no recalcula la ruta
            if (charlaCon) { charlaCon.charlaCon = null; charlaCon = null; }
            Vector3 lejos = transform.position + (transform.position - desde).normalized * 25; ag.speed = 5.2f; Ir(lejos); tMover = 6;
            if (Time.time > tGrito) { tGrito = Time.time + Random.Range(3, 6); Gritos.Decir("Civiles", "miedo", transform.position, GetInstanceID(), mujer); }
        }
        void Seguir(float dist)
        {
            var j = Jugador.I; if (!j) return; Vector3 p = j.transform.position - j.transform.forward * dist + j.transform.right * ((GetInstanceID() % 3) - 1) * 2;
            ag.speed = Vector3.Distance(transform.position, j.transform.position) > 10 ? 5.5f : 3.6f; cuerpo.agachado = j.agachado && rol != RolIA.Rehen;
            if ((transform.position - j.transform.position).sqrMagnitude > dist * dist * 1.4f) Ir(p);
        }
        public void Liberar() { if (liberado) return; liberado = true; cuerpo.agachado = false; ag.speed = 3.6f; Gritos.Decir("Civiles", "rescate", transform.position, GetInstanceID(), mujer); }
        void Ir(Vector3 p) { if (ag.enabled && ag.isOnNavMesh && NavMesh.SamplePosition(p, out var h, 6, NavMesh.AllAreas)) ag.SetDestination(h.position); }
        bool Llego() => !ag.enabled || !ag.isOnNavMesh || (!ag.pathPending && ag.remainingDistance <= ag.stoppingDistance + 0.3f);

        void AlHerir(float d, Vector3 desde, bool cabeza, Salud atacante)
        {
            alerta = true; if (atacante) { ultimaPos = atacante.transform.position; tieneUltima = true; if (rol == RolIA.Enemigo && atacante.esJugador && !ley) Alarma(this, atacante.transform.position); }
            if (rol == RolIA.Civil) Huir(desde);
            if (salud.hp > 0 && salud.hp < salud.max * 0.3f && !herido && rol != RolIA.Rehen && Random.value < 0.4f) { herido = true; Gritos.Decir(salud.faccion, "herido", transform.position, GetInstanceID(), mujer); if (ag.isOnNavMesh) ag.ResetPath(); }
            else if (Random.value < 0.3f) Gritos.Decir(salud.faccion, "herido", transform.position, GetInstanceID(), mujer);
        }
        void AlMorir(Vector3 punto, Vector3 fuerza)
        {
            if (ag.isOnNavMesh) ag.ResetPath(); ag.enabled = false; capsula.enabled = false; string suya = cuerpo.armado ? arsenal.Id : null; cuerpo.Morir(punto, fuerza); Botin.DeCaido(cuerpo, suya, transform.position);
            foreach (var o in Todos) if (o != this && o.salud.vivo && o.salud.equipo == salud.equipo && (o.transform.position - transform.position).sqrMagnitude < 400) { Gritos.Decir(salud.faccion, "baja", o.transform.position, o.GetInstanceID(), o.mujer); break; }
            Ruido(transform.position, 30, null);
            Destroy(this, 0.1f);
        }
    }
}
