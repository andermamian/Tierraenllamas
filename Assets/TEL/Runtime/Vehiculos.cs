// Vehículos manejables: camioneta, jeep militar, taxi, moto, helicóptero de guerra UH-60 de la Fuerza Aérea,
// helicóptero civil, avión de combate A-29 Super Tucano y avioneta civil. Física arcade estable (suspensión por rayos,
// agarre lateral, sustentación según velocidad), daño y explosión, ametralladora y cohetes en los aparatos de guerra,
// sonido de motor y rotor, y un helicóptero enemigo con piloto automático para el modo libre.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.AI;

namespace TEL
{
    public enum TipoVehiculo { Camioneta, Jeep, Taxi, Moto, Helicoptero, HelicopteroCivil, Avion, Avioneta }

    public class Vehiculo : MonoBehaviour
    {
        public static readonly List<Vehiculo> Todos = new List<Vehiculo>();
        public TipoVehiculo tipo; public string nombre; public Rigidbody rb; public Salud salud; public Jugador conductor; public bool enemigoIA; public bool conIA; // conIA: lo maneja un civil (Trafico.cs)
        public float acelerador; public bool destruido;
        readonly List<Transform> ruedas = new List<Transform>(), ruedasDir = new List<Transform>(); readonly List<Vector3> montajes = new List<Vector3>();
        Transform rotor, rotorCola, helice; AudioSource motor; float rpm, cdArma, cdCohete, giroRueda, radioRueda = 0.38f;
        public bool Aereo => tipo == TipoVehiculo.Helicoptero || tipo == TipoVehiculo.HelicopteroCivil || tipo == TipoVehiculo.Avion || tipo == TipoVehiculo.Avioneta;
        public bool Helicoptero => tipo == TipoVehiculo.Helicoptero || tipo == TipoVehiculo.HelicopteroCivil;
        public bool Armado => tipo == TipoVehiculo.Helicoptero || tipo == TipoVehiculo.Avion;
        public float DistanciaCamara => Aereo ? (tipo == TipoVehiculo.Avioneta || tipo == TipoVehiculo.HelicopteroCivil ? 11 : 16) : tipo == TipoVehiculo.Moto ? 4.5f : 7;
        // pies del conductor sentado (con el cuerpo agachado la cadera queda a ~0,55 m: en el asiento)
        public Vector3 Asiento => transform.TransformPoint(tipo == TipoVehiculo.Moto ? new Vector3(0, 0.42f, -0.25f) : tipo == TipoVehiculo.Helicoptero ? new Vector3(-0.45f, 0.75f, 2.4f) : tipo == TipoVehiculo.HelicopteroCivil ? new Vector3(-0.3f, 0.5f, 1.3f)
            : tipo == TipoVehiculo.Avion ? new Vector3(0, 1.55f, 1.2f) : tipo == TipoVehiculo.Avioneta ? new Vector3(-0.3f, 0.95f, 0.6f) : tipo == TipoVehiculo.Jeep ? new Vector3(-0.45f, 0.55f, 0.2f) : new Vector3(-0.42f, 0.5f, 0.45f));
        public float VelocidadKmh => rb ? rb.linearVelocity.magnitude * 3.6f : 0;
        public float Altura => Physics.Raycast(transform.position, Vector3.down, out var h, 2000, ~0, QueryTriggerInteraction.Ignore) ? h.distance : 999;

        public static Vehiculo Crear(TipoVehiculo t, Vector3 pos, float rotY, bool militar = false)
        {
            var go = new GameObject(t.ToString()); go.transform.SetPositionAndRotation(pos + Vector3.up * (t == TipoVehiculo.Moto ? 0.6f : 1.0f), Quaternion.Euler(0, rotY, 0));
            var v = go.AddComponent<Vehiculo>(); v.tipo = t; VehiculoModelo.Armar(v, militar);
            v.rb = go.AddComponent<Rigidbody>(); v.rb.interpolation = RigidbodyInterpolation.Interpolate; v.rb.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
            v.rb.mass = t == TipoVehiculo.Moto ? 260 : t == TipoVehiculo.Helicoptero ? 7000 : t == TipoVehiculo.HelicopteroCivil ? 1400 : t == TipoVehiculo.Avion ? 4500 : t == TipoVehiculo.Avioneta ? 1100 : t == TipoVehiculo.Jeep ? 2400 : 1700;
            v.rb.linearDamping = 0.05f; v.rb.angularDamping = v.Aereo ? 2f : 1.2f; v.rb.centerOfMass = new Vector3(0, v.Aereo ? 0.4f : -0.35f, 0);
            v.salud = go.AddComponent<Salud>(); v.salud.max = v.salud.hp = t == TipoVehiculo.Moto ? 150 : t == TipoVehiculo.Helicoptero ? 900 : t == TipoVehiculo.Jeep ? 600 : 400; v.salud.equipo = "vehiculo"; v.salud.faccion = militar ? "FuerzaNacional" : "Civiles";
            v.salud.alMorir += (p, f) => v.Explotar();
            var obs = go.AddComponent<NavMeshObstacle>(); obs.carving = true; obs.carveOnlyStationary = true; var bc = go.GetComponent<BoxCollider>(); if (bc) { obs.shape = NavMeshObstacleShape.Box; obs.center = bc.center; obs.size = bc.size; }
            v.motor = go.AddComponent<AudioSource>(); v.motor.clip = Sfx.Motor(v.Helicoptero ? "rotor" : v.Aereo ? "helice" : t == TipoVehiculo.Moto ? "moto" : "carro"); v.motor.loop = true; v.motor.spatialBlend = 1; v.motor.minDistance = 4; v.motor.maxDistance = v.Aereo ? 400 : 120; v.motor.rolloffMode = AudioRolloffMode.Linear; v.motor.volume = 0;
            v.motor.Play(); Todos.Add(v); return v;
        }
        void OnDestroy() { Todos.Remove(this); }
        public void RegistrarRueda(Transform visual, Vector3 montaje, bool direccional, float radio) { ruedas.Add(visual); montajes.Add(montaje); if (direccional) ruedasDir.Add(visual); radioRueda = radio; }
        public void RegistrarRotores(Transform principal, Transform cola, Transform h) { rotor = principal; rotorCola = cola; helice = h; }

        // ------------------------------------------------------------------ entradas
        Vector2 mover; float subir;
        // el jugador pasa sus controles cada cuadro (mover: dirección/acelerador; subir: +1/-1; giro: grados de giro de la cámara)
        public void Controlar(Vector2 m, float s, float g) { if (destruido) { m = Vector2.zero; s = 0; g = 0; } mover = m; subir = s; if (Helicoptero && rpm > 0.5f) yaw += g; }
        public void ControlIA(Vector2 m, float frenoMano) { if (destruido) { m = Vector2.zero; } mover = m; subir = frenoMano; }
        public void AlSubir() { yaw = transform.eulerAngles.y; if (rb) rb.isKinematic = false; quieto = 0; }
        float quieto; // segundos parado sin conductor: después se queda fijo (no rueda solo por las lomas)
        void Update()
        {
            if (!conductor && !enemigoIA && !conIA) { mover = Vector2.zero; subir = 0; }
            float objetivo = destruido ? 0 : conductor || enemigoIA || conIA ? 1 : 0; rpm = Mathf.MoveTowards(rpm, objetivo, Time.deltaTime * (Aereo ? 0.35f : 1.5f));
            if (rotor) rotor.Rotate(0, rpm * 1500 * Time.deltaTime, 0, Space.Self); if (rotorCola) rotorCola.Rotate(rpm * 2400 * Time.deltaTime, 0, 0, Space.Self); if (helice) helice.Rotate(0, 0, (rpm * 0.4f + acelerador) * 2000 * Time.deltaTime, Space.Self);
            float vel = rb ? rb.linearVelocity.magnitude : 0;
            if (motor) { motor.volume = Mathf.Lerp(motor.volume, rpm * (Aereo ? 0.9f : 0.55f), Time.deltaTime * 3); motor.pitch = Aereo ? 0.6f + rpm * 0.5f + acelerador * 0.3f : 0.7f + Mathf.Clamp01(vel / 30f) * 1.1f + Mathf.Abs(mover.y) * 0.15f; }
            giroRueda += vel * Time.deltaTime / radioRueda * Mathf.Rad2Deg * Mathf.Sign(Vector3.Dot(rb ? rb.linearVelocity : Vector3.zero, transform.forward));
            for (int i = 0; i < ruedas.Count; i++) { float dir = ruedasDir.Contains(ruedas[i]) ? mover.x * 30 : 0; ruedas[i].localRotation = Quaternion.Euler(giroRueda, dir, 0); }
            cdArma -= Time.deltaTime; cdCohete -= Time.deltaTime;
            if (enemigoIA && !destruido) PilotoEnemigo();
            Extras(vel);
        }
        // ------------------------------------------------------------------ detalles de manejo: pito, luces, humo, frenada
        Light farosLuz; ParticleSystem humoMotor; float tChirrido;
        void Extras(float vel)
        {
            if (Aereo || destruido) { if (farosLuz) farosLuz.enabled = false; return; }
            // pito: H en el teclado, botón del stick izquierdo en el control
            if (conductor)
            {
                var k = UnityEngine.InputSystem.Keyboard.current; var gp = UnityEngine.InputSystem.Gamepad.current;
                if ((k != null && k.hKey.wasPressedThisFrame) || (gp != null && gp.leftStickButton.wasPressedThisFrame)) { Sfx.En(Sfx.Pito(), transform.position, 1, 80); IA.Ruido(transform.position, 25, null); }
                // frenada brusca: chirrido de llantas
                if (vel > 9 && mover.y < -0.5f && Time.time > tChirrido && tipo != TipoVehiculo.Moto) { tChirrido = Time.time + 1.2f; Sfx.En(Sfx.Chirrido(), transform.position, 0.7f, 50); }
            }
            // faros: de noche, el carro que maneja el jugador alumbra la vía (solo ese, las luces cuestan)
            bool prender = Ambiente.EsNoche && conductor;
            if (prender && !farosLuz)
            {
                farosLuz = new GameObject("Faros").AddComponent<Light>(); farosLuz.transform.SetParent(transform, false); farosLuz.transform.localPosition = new Vector3(0, 0.9f, 2.2f); farosLuz.transform.localRotation = Quaternion.Euler(8, 0, 0);
                farosLuz.type = LightType.Spot; farosLuz.spotAngle = 70; farosLuz.range = 38; farosLuz.intensity = 3.2f; farosLuz.color = new Color(1f, 0.96f, 0.85f); farosLuz.shadows = LightShadows.None;
            }
            if (farosLuz) farosLuz.enabled = prender;
            // humo del motor cuando está muy golpeado
            if (salud && salud.hp < salud.max * 0.4f && !humoMotor)
            {
                var go = new GameObject("HumoMotor"); go.transform.SetParent(transform, false); go.transform.localPosition = new Vector3(0, tipo == TipoVehiculo.Moto ? 0.7f : 1.1f, tipo == TipoVehiculo.Moto ? 0.4f : 1.6f);
                humoMotor = go.AddComponent<ParticleSystem>(); humoMotor.Stop(); var m = humoMotor.main; m.startLifetime = 2.2f; m.startSpeed = 1.2f; m.startSize = new ParticleSystem.MinMaxCurve(0.4f, 1f); m.maxParticles = 40;
                m.startColor = new Color(0.25f, 0.25f, 0.25f, 0.5f); m.simulationSpace = ParticleSystemSimulationSpace.World; var e = humoMotor.emission; e.rateOverTime = 12;
                var sh = humoMotor.shape; sh.shapeType = ParticleSystemShapeType.Cone; sh.angle = 12; sh.rotation = new Vector3(-90, 0, 0);
                var mat = Resources.Load<Material>("Sombreadores/Particulas"); var r = go.GetComponent<ParticleSystemRenderer>(); r.sharedMaterial = mat ? mat : new Material(Sombreadores.Particulas); humoMotor.Play();
            }
        }
        void FixedUpdate()
        {
            if (!rb || destruido || enemigoIA || rb.isKinematic) return;
            if (!conductor && !conIA)
            {
                // sin conductor: freno de mano y, cuando ya está quieto, se queda fijo
                if (ruedasEnSuelo > 0) { var v = rb.linearVelocity; rb.linearVelocity = new Vector3(v.x * 0.85f, v.y, v.z * 0.85f); rb.angularVelocity *= 0.85f; }
                quieto = rb.linearVelocity.sqrMagnitude < 0.04f && ruedasEnSuelo > 0 ? quieto + Time.fixedDeltaTime : 0;
                if (quieto > 1.2f && Mathf.Abs(Vector3.Dot(transform.up, Vector3.up)) > 0.7f) { rb.isKinematic = true; return; }
            }
            if (Aereo) { if (Helicoptero) FisicaHelicoptero(); else FisicaAvion(); RuedasSuspension(0.6f); }
            else FisicaTierra();
        }

        // ------------------------------------------------------------------ carro y moto: suspensión por rayos, motor, agarre lateral
        int ruedasEnSuelo;
        void RuedasSuspension(float agarre)
        {
            ruedasEnSuelo = 0; float m = rb.mass / Mathf.Max(1, montajes.Count); float resorte = m * 9.81f * 3.2f, amort = m * 9.81f * 0.35f, largo = 0.45f;
            for (int i = 0; i < montajes.Count; i++)
            {
                Vector3 p = transform.TransformPoint(montajes[i]); Vector3 arriba = transform.up;
                if (!Physics.Raycast(p, -arriba, out var h, largo + radioRueda, ~0, QueryTriggerInteraction.Ignore) || h.collider.attachedRigidbody == rb) { if (i < ruedas.Count) ruedas[i].position = p - arriba * (largo + radioRueda - radioRueda); continue; }
                ruedasEnSuelo++; float comp = (largo + radioRueda - h.distance) / largo; Vector3 velP = rb.GetPointVelocity(p);
                rb.AddForceAtPosition(arriba * (comp * resorte - Vector3.Dot(velP, arriba) * amort), p);
                // agarre lateral
                Vector3 adelante = transform.forward; if (i < ruedas.Count && ruedasDir.Contains(ruedas[i])) adelante = Quaternion.AngleAxis(mover.x * 30, arriba) * adelante;
                Vector3 lado = Vector3.Cross(arriba, adelante); float lat = Vector3.Dot(velP, lado);
                rb.AddForceAtPosition(-lado * lat * m * agarre * 10, p);
                if (i < ruedas.Count) ruedas[i].position = h.point + arriba * radioRueda;
            }
        }
        void FisicaTierra()
        {
            bool moto = tipo == TipoVehiculo.Moto; RuedasSuspension(moto ? 1.1f : 0.9f);
            float fuerza = moto ? 3200 : tipo == TipoVehiculo.Jeep ? 13000 : 10000, max = moto ? 38 : tipo == TipoVehiculo.Taxi ? 36 : 32;
            float vAd = Vector3.Dot(rb.linearVelocity, transform.forward);
            if (ruedasEnSuelo > 0)
            {
                if (mover.y > 0.05f && vAd < max) rb.AddForce(transform.forward * mover.y * fuerza);
                else if (mover.y < -0.05f) rb.AddForce(transform.forward * (vAd > 1 ? mover.y * fuerza * 1.6f : mover.y * fuerza * 0.5f));
                else rb.AddForce(-rb.linearVelocity.normalized * Mathf.Min(rb.linearVelocity.magnitude, 1) * rb.mass * 0.8f); // rozamiento al soltar
                if (subir > 0) rb.AddForce(-transform.forward * vAd * rb.mass * 0.9f); // freno de mano
                // giro (más rápido con más velocidad, hasta un límite)
                float giroDeseado = mover.x * Mathf.Clamp(vAd / 6f, -1, 1) * (moto ? 1.8f : 1.3f);
                var av = rb.angularVelocity; av.y = Mathf.Lerp(av.y, giroDeseado, Time.fixedDeltaTime * 6); rb.angularVelocity = av;
            }
            if (moto)
            {
                // la moto se mantiene derecha y se inclina en las curvas
                float inclinacion = -mover.x * Mathf.Clamp01(vAd / 15f) * 25;
                var objetivo = Quaternion.Euler(transform.eulerAngles.x, transform.eulerAngles.y, inclinacion);
                rb.MoveRotation(Quaternion.Slerp(rb.rotation, objetivo, Time.fixedDeltaTime * 6));
            }
            else if (Vector3.Dot(transform.up, Vector3.up) < 0.3f && rb.linearVelocity.magnitude < 2) // volcado: se endereza solo
                rb.MoveRotation(Quaternion.Slerp(rb.rotation, Quaternion.Euler(0, transform.eulerAngles.y, 0), Time.fixedDeltaTime * 2));
        }

        // ------------------------------------------------------------------ helicóptero
        float yaw;
        void FisicaHelicoptero()
        {
            float g = 9.81f; bool civil = tipo == TipoVehiculo.HelicopteroCivil;
            if (enemigoIA == false && !conductor) { if (rpm < 0.3f) return; }
            float sust = rpm * (1 + subir * 0.55f); if (subir <= 0 && Altura < 2.2f) sust = Mathf.Min(sust, 0.95f); rb.AddForce(Vector3.up * rb.mass * g * sust);
            Vector3 plano = new Vector3(transform.forward.x, 0, transform.forward.z).normalized, ladoP = new Vector3(transform.right.x, 0, transform.right.z).normalized;
            float empuje = civil ? 12 : 16; rb.AddForce((plano * mover.y + ladoP * mover.x * 0.7f) * rb.mass * empuje * rpm * 0.35f);
            var vh = new Vector3(rb.linearVelocity.x, 0, rb.linearVelocity.z); rb.AddForce(-vh * rb.mass * 0.25f); rb.AddForce(Vector3.up * -rb.linearVelocity.y * rb.mass * 0.6f * rpm);
            yaw = Mathf.Repeat(conductor ? yaw : transform.eulerAngles.y, 360);
            float cabeceo = mover.y * 18, alabeo = -mover.x * 15;
            if (Altura < 1.5f && rpm < 0.9f) { cabeceo = 0; alabeo = 0; }
            rb.MoveRotation(Quaternion.Slerp(rb.rotation, Quaternion.Euler(cabeceo, yaw, alabeo), Time.fixedDeltaTime * 3));
        }
        // ------------------------------------------------------------------ avión
        void FisicaAvion()
        {
            bool combate = tipo == TipoVehiculo.Avion; float g = 9.81f;
            acelerador = Mathf.Clamp01(acelerador + subir * Time.fixedDeltaTime * 0.4f);
            if (!conductor) acelerador = Mathf.MoveTowards(acelerador, 0, Time.fixedDeltaTime * 0.3f);
            float empuje = (combate ? 1.2f : 0.7f) * g * rb.mass * acelerador * rpm; rb.AddForce(transform.forward * empuje * 0.5f);
            float v = Vector3.Dot(rb.linearVelocity, transform.forward), vDespegue = combate ? 26 : 20;
            float sust = Mathf.Clamp01((v - vDespegue * 0.6f) / (vDespegue * 0.6f)); rb.AddForce(transform.up * rb.mass * g * sust * 1.05f);
            rb.AddForce(-rb.linearVelocity * rb.mass * 0.0015f * rb.linearVelocity.magnitude); // arrastre: crucero ~220 km/h el A-29, ~170 la avioneta
            bool enAire = ruedasEnSuelo == 0 && v > vDespegue * 0.8f;
            float control = Mathf.Clamp01(v / vDespegue);
            Vector3 local = new Vector3(mover.y * 1.4f * control, 0, -mover.x * 2.2f * control);
            if (enAire)
            {
                // viraje coordinado: al inclinarse, el avión gira hacia ese lado
                local.y = -transform.right.y * 1.1f; // ala derecha abajo → gira a la derecha
                rb.angularVelocity = transform.TransformDirection(local);
                rb.linearVelocity = Vector3.Lerp(rb.linearVelocity, transform.forward * rb.linearVelocity.magnitude, Time.fixedDeltaTime * 1.5f);
            }
            else
            {
                var av = rb.angularVelocity; av.y = Mathf.Lerp(av.y, mover.x * 0.8f * Mathf.Clamp01(v / 8), Time.fixedDeltaTime * 4); rb.angularVelocity = av;
                if (v > vDespegue * 0.8f && mover.y < -0.2f) rb.AddTorque(transform.right * -rb.mass * 2);
            }
            // límite del mapa: si se aleja demasiado, gira de vuelta
            const float lim = 400; // más allá están las montañas del horizonte
            if (Mathf.Abs(transform.position.x) > lim || Mathf.Abs(transform.position.z) > lim) { rb.angularVelocity += Vector3.up * 0.6f; if (conductor) HUD.I?.Aviso("Fuera de la zona: regresa"); }
        }

        // ------------------------------------------------------------------ armas de los aparatos de guerra
        public void Disparar(Vector3 dir)
        {
            if (cdArma > 0) return; cdArma = tipo == TipoVehiculo.Avion ? 0.06f : 0.07f;
            Vector3 o = transform.TransformPoint(tipo == TipoVehiculo.Avion ? new Vector3(Random.value < 0.5f ? -2.2f : 2.2f, 0.3f, 2.5f) : new Vector3(1.2f, 0.6f, 3.2f));
            Vector3 d = tipo == TipoVehiculo.Avion ? transform.forward : dir; d = (d + Random.insideUnitSphere * 0.015f).normalized;
            Efectos.Fogonazo(null); Sfx.Tiro("m60", o, 400);
            var quien = conductor ? conductor.salud : salud;
            if (Rayo(o, d, out var h))
            {
                Efectos.Trazadora(o, h.point); var s = h.collider.GetComponentInParent<Salud>();
                if (s && s != salud && s.vivo) s.Herir(28, o, h.point, false, quien); else Efectos.ImpactoSuelo(h.point, h.normal, h.collider is TerrainCollider);
            }
            else Efectos.Trazadora(o, o + d * 600);
            IA.Ruido(o, 120, quien);
        }
        // primer impacto que no sea el propio aparato (ni su piloto)
        bool Rayo(Vector3 o, Vector3 d, out RaycastHit mejor)
        {
            mejor = default; float md = 1e9f; bool algo = false;
            foreach (var h in Physics.RaycastAll(o, d, 600, ~0, QueryTriggerInteraction.Ignore))
            {
                if (h.collider.transform.IsChildOf(transform) || (conductor && h.collider.transform.IsChildOf(conductor.transform))) continue;
                if (h.distance < md) { md = h.distance; mejor = h; algo = true; }
            }
            return algo;
        }
        public void Cohete(Vector3 dir)
        {
            if (cdCohete > 0) return; cdCohete = 0.7f;
            Vector3 o = transform.TransformPoint(new Vector3(Random.value < 0.5f ? -1.8f : 1.8f, 0.2f, 2.5f)); Vector3 d = tipo == TipoVehiculo.Avion ? transform.forward : dir;
            var g = GameObject.CreatePrimitive(PrimitiveType.Capsule); g.name = "cohete"; g.transform.position = o + d * 2; g.transform.rotation = Quaternion.LookRotation(d) * Quaternion.Euler(90, 0, 0); g.transform.localScale = new Vector3(0.12f, 0.4f, 0.12f);
            var r = g.AddComponent<Rigidbody>(); r.useGravity = false; r.linearVelocity = d * 90 + rb.linearVelocity; r.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
            var det = g.AddComponent<Detonador>(); det.alChocar = true; det.fusible = 5; det.radio = 9; det.dano = 260; det.autor = conductor ? conductor.salud : salud;
            foreach (var c in GetComponentsInChildren<Collider>()) Physics.IgnoreCollision(c, g.GetComponent<Collider>());
            Sfx.En(Sfx.Explosion(), o, 0.5f, 300, 1.8f);
        }

        // ------------------------------------------------------------------ helicóptero enemigo (modo libre con 5 estrellas)
        float angIA, tRafaga;
        void PilotoEnemigo()
        {
            var j = Jugador.I; if (!j || !rb) return; rpm = 1;
            angIA += Time.deltaTime * 0.25f; Vector3 meta = j.transform.position + new Vector3(Mathf.Cos(angIA) * 35, 28, Mathf.Sin(angIA) * 35);
            Vector3 dif = meta - transform.position; rb.useGravity = false;
            rb.linearVelocity = Vector3.Lerp(rb.linearVelocity, Vector3.ClampMagnitude(dif, 18), Time.deltaTime);
            var mira = j.transform.position - transform.position; mira.y = 0; if (mira.sqrMagnitude > 1) rb.MoveRotation(Quaternion.Slerp(rb.rotation, Quaternion.LookRotation(mira) * Quaternion.Euler(10, 0, 0), Time.deltaTime * 2));
            tRafaga -= Time.deltaTime;
            if (tRafaga < 0 && mira.magnitude < 90) { if (tRafaga < -1.2f) tRafaga = Random.Range(2f, 4f); var objetivo = j.transform.position + Vector3.up * 1.2f + Random.insideUnitSphere * 2.5f; Disparar((objetivo - transform.TransformPoint(new Vector3(1.2f, 0.6f, 3.2f))).normalized); }
        }

        // ------------------------------------------------------------------ choques, daño y explosión
        void OnCollisionEnter(Collision c)
        {
            float imp = c.relativeVelocity.magnitude; if (imp < 9) return;
            salud.Herir((imp - 9) * (Aereo ? 25 : 8), transform.position + c.relativeVelocity, c.contacts[0].point, false, null);
            Sfx.En(Sfx.Impacto(), c.contacts[0].point, Mathf.Clamp01(imp / 20), 60, 0.5f);
            var s = c.collider.GetComponentInParent<Salud>(); if (s && s != salud && s.vivo && !(s.equipo == "vehiculo")) s.Herir(imp * 12, transform.position, c.contacts[0].point, false, conductor ? conductor.salud : null);
            if (conductor) conductor.Sacudir(Mathf.Clamp01(imp / 25));
        }
        public void Explotar()
        {
            if (destruido) return; destruido = true; rpm = 0; if (rb) rb.isKinematic = false;
            Efectos.Explosion(transform.position + Vector3.up, Aereo ? 12 : 8, 180, null);
            foreach (var r in GetComponentsInChildren<Renderer>()) { var mats = r.materials; foreach (var m in mats) m.color = new Color(0.08f, 0.07f, 0.06f); }
            var f = new GameObject("fuego"); f.transform.SetParent(transform, false); f.transform.localPosition = Vector3.up; f.AddComponent<Fogata>();
            rb.useGravity = true; rb.linearDamping = 0.3f;
            if (conductor) { var j = conductor; j.Bajar(); j.salud.Herir(999, transform.position, j.transform.position, false, null); }
        }
    }

    // ------------------------------------------------------------------ modelos de los vehículos (piezas reales combinadas)
    public static class VehiculoModelo
    {
        static Material Mat(string n, Color c, float met, float liso)
        {
            var r = Resources.Load<Material>("Sombreadores/" + n); var m = new Material(r ? r : new Material(Sombreadores.Lit)); if (!r) { m.SetFloat("_Metallic", met); m.SetFloat("_Smoothness", liso); }
            m.color = c; return m;
        }
        static Transform raiz; static Material pintura, vidrio, llanta, cromo, negro, faro;
        static GameObject Pz(PrimitiveType t, float x, float y, float z, float sx, float sy, float sz, Material m, float rx = 0, float ry = 0, float rz = 0, Transform padre = null)
        {
            var g = GameObject.CreatePrimitive(t); Object.Destroy(g.GetComponent<Collider>()); g.transform.SetParent(padre ? padre : raiz, false);
            g.transform.localPosition = new Vector3(x, y, z); g.transform.localScale = new Vector3(sx, sy, sz); g.transform.localEulerAngles = new Vector3(rx, ry, rz); g.GetComponent<Renderer>().sharedMaterial = m; return g;
        }
        static void C(float x, float y, float z, float sx, float sy, float sz, Material m, float rx = 0, float ry = 0, float rz = 0) => Pz(PrimitiveType.Cube, x, y, z, sx, sy, sz, m, rx, ry, rz);
        static Transform Rueda(Vehiculo v, float x, float y, float z, float r, float ancho, bool dir)
        {
            var piv = new GameObject("rueda").transform; piv.SetParent(raiz, false); piv.localPosition = new Vector3(x, y, z);
            Pz(PrimitiveType.Cylinder, 0, 0, 0, r * 2, ancho / 2, r * 2, llanta, 0, 0, 90, piv);
            float lado = Mathf.Sign(x == 0 ? 1 : x), cara = ancho / 2 + 0.005f;
            Pz(PrimitiveType.Cylinder, lado * 0.004f, 0, 0, r * 1.25f, ancho / 2 + 0.002f, r * 1.25f, cromo, 0, 0, 90, piv);              // rin
            Pz(PrimitiveType.Cylinder, lado * cara, 0, 0, r * 0.45f, 0.02f, r * 0.45f, negro, 0, 0, 90, piv);                            // tapa
            for (int k = 0; k < 5; k++) Pz(PrimitiveType.Cube, lado * cara, 0, 0, 0.02f, r * 1.1f, r * 0.16f, cromo, k * 72, 0, 0, piv);  // radios
            for (int k = 0; k < 12; k++) Pz(PrimitiveType.Cube, 0, 0, 0, ancho * 1.02f, r * 2.02f, r * 0.12f, llanta, k * 15, 0, 0, piv);  // labrado de la llanta
            v.RegistrarRueda(piv, new Vector3(x, y + 0.45f, z), dir, r); return piv;
        }
        static Material placa, stop;
        static void Detalles(float ancho, float largo, float alturaVentana, float zParabrisas, float yParachoque, bool placas = true)
        {
            float x = ancho / 2;
            foreach (var s in new[] { -1, 1 })
            {
                C(s * (x + 0.06f), alturaVentana - 0.1f, zParabrisas - 0.15f, 0.12f, 0.1f, 0.05f, negro);               // espejos
                C(s * (x + 0.012f), alturaVentana - 0.32f, zParabrisas - 0.55f, 0.02f, 0.03f, 0.14f, cromo);            // manijas
                C(s * (x + 0.006f), alturaVentana - 0.4f, zParabrisas - 0.95f, 0.008f, 0.6f, 0.01f, negro);             // junta de puertas
                C(s * (x - 0.15f), yParachoque + 0.12f, -largo / 2 + 0.02f, 0.25f, 0.12f, 0.04f, stop);                  // stops
            }
            C(0.25f, alturaVentana - 0.12f, zParabrisas + 0.12f, 0.5f, 0.015f, 0.02f, negro, 30); C(-0.25f, alturaVentana - 0.12f, zParabrisas + 0.12f, 0.5f, 0.015f, 0.02f, negro, 30); // limpiabrisas
            if (placas) { C(0, yParachoque, largo / 2 + 0.03f, 0.34f, 0.11f, 0.01f, placa); C(0, yParachoque + 0.1f, -largo / 2 - 0.03f, 0.34f, 0.11f, 0.01f, placa); }
        }
        // carrocería hecha en Blender (tools/vehiculos/construir_vehiculos.py): se le ponen los materiales del carro por nombre
        static bool Cuerpo(string archivo)
        {
            var pf = Resources.Load<GameObject>("Vehiculos/" + archivo); if (!pf) return false;
            var g = Object.Instantiate(pf, raiz, false); g.name = "carroceria";
            foreach (var r in g.GetComponentsInChildren<Renderer>())
            {
                var ms = r.sharedMaterials;
                for (int i = 0; i < ms.Length; i++)
                {
                    string n = ms[i] ? ms[i].name : "";
                    ms[i] = n.StartsWith("Vidrio") ? vidrio : n.StartsWith("Plastico") ? negro : n.StartsWith("Cromo") ? cromo : n.StartsWith("Faro") ? faro : n.StartsWith("Stop") ? stop : n.StartsWith("Placa") ? placa
                        : n.StartsWith("Llanta") ? llanta : n.StartsWith("Letrero") ? Mat("Letrero", Color.white, 0, 0.5f) : n.StartsWith("FranjaTaxi") ? Mat("FranjaTaxi", new Color(0.1f, 0.1f, 0.1f), 0, 0.4f)
                        : n.StartsWith("Franja") ? Mat("Franja", new Color(0.7f, 0.1f, 0.08f), 0.2f, 0.6f) : n.StartsWith("Bidon") ? Mat("Bidon", new Color(0.25f, 0.3f, 0.18f), 0.2f, 0.4f) : pintura;
                }
                r.sharedMaterials = ms;
            }
            return true;
        }
        public static void Armar(Vehiculo v, bool militar)
        {
            raiz = v.transform; var R = new System.Random(v.GetInstanceID());
            Color[] colores = { new Color(0.75f, 0.1f, 0.08f), new Color(0.9f, 0.9f, 0.88f), new Color(0.12f, 0.22f, 0.45f), new Color(0.15f, 0.15f, 0.16f), new Color(0.55f, 0.56f, 0.58f), new Color(0.2f, 0.35f, 0.22f) };
            Color oliva = new Color(0.28f, 0.32f, 0.2f), gris = new Color(0.42f, 0.45f, 0.47f);
            Color c = v.tipo == TipoVehiculo.Taxi ? new Color(0.95f, 0.78f, 0.1f) : v.tipo == TipoVehiculo.Jeep || militar && !v.Aereo ? oliva : v.tipo == TipoVehiculo.Helicoptero ? oliva : v.tipo == TipoVehiculo.Avion ? gris : colores[R.Next(colores.Length)];
            pintura = Mat("Pintura", c, 0.4f, 0.65f); vidrio = Mat("Vidrio", new Color(0.05f, 0.07f, 0.09f), 0.6f, 0.95f); llanta = Mat("Llanta", new Color(0.06f, 0.06f, 0.06f), 0, 0.15f);
            cromo = Mat("Cromo", new Color(0.7f, 0.7f, 0.72f), 1, 0.85f); placa = Mat("Placa", new Color(0.95f, 0.78f, 0.1f), 0, 0.5f);
            stop = Mat("Stop", new Color(0.7f, 0.05f, 0.04f), 0, 0.9f); stop.EnableKeyword("_EMISSION"); stop.SetColor("_EmissionColor", new Color(0.35f, 0.01f, 0.01f)); negro = Mat("Plastico", new Color(0.05f, 0.05f, 0.05f), 0, 0.3f); faro = Mat("Faro", new Color(1f, 0.95f, 0.8f), 0, 0.95f); faro.EnableKeyword("_EMISSION"); faro.SetColor("_EmissionColor", new Color(0.8f, 0.75f, 0.6f));
            var col = v.gameObject.AddComponent<BoxCollider>();
            switch (v.tipo)
            {
                case TipoVehiculo.Moto:
                    v.nombre = "Moto"; if (Cuerpo("Moto")) { Rueda(v, 0, 0.33f, 0.72f, 0.32f, 0.10f, true); Rueda(v, 0, 0.33f, -0.7f, 0.32f, 0.12f, false); col.center = new Vector3(0, 0.8f, 0); col.size = new Vector3(0.5f, 0.9f, 2.0f); break; }
                    C(0, 0.55f, 0, 0.1f, 0.12f, 1.1f, negro, -8); C(0, 0.85f, 0.25f, 0.28f, 0.22f, 0.5f, pintura); C(0, 0.85f, -0.3f, 0.26f, 0.1f, 0.55f, negro);
                    C(0, 1.05f, 0.62f, 0.62f, 0.04f, 0.04f, cromo); C(0, 0.8f, 0.68f, 0.05f, 0.5f, 0.05f, cromo, -20); C(0, 0.92f, 0.78f, 0.14f, 0.12f, 0.1f, faro);
                    C(0.12f, 0.45f, -0.35f, 0.06f, 0.06f, 0.7f, cromo); C(0, 0.5f, 0.0f, 0.24f, 0.26f, 0.32f, cromo);
                    Rueda(v, 0, 0.33f, 0.72f, 0.32f, 0.12f, true); Rueda(v, 0, 0.33f, -0.7f, 0.32f, 0.14f, false);
                    C(0, 0.72f, 0.72f, 0.12f, 0.03f, 0.35f, pintura, 12); C(0, 0.68f, -0.62f, 0.12f, 0.03f, 0.45f, pintura, -10);     // guardabarros
                    foreach (var sx in new[] { -1, 1 }) { C(sx * 0.3f, 1.12f, 0.62f, 0.02f, 0.14f, 0.02f, cromo); C(sx * 0.3f, 1.2f, 0.62f, 0.07f, 0.05f, 0.02f, negro); } // espejos
                    C(0, 0.6f, -0.95f, 0.2f, 0.12f, 0.01f, placa); C(0, 0.78f, -0.9f, 0.08f, 0.04f, 0.04f, stop);                   // placa y stop
                    C(0.1f, 0.32f, 0.1f, 0.06f, 0.04f, 0.25f, negro); C(-0.1f, 0.32f, 0.1f, 0.06f, 0.04f, 0.25f, negro);              // reposapiés
                    col.center = new Vector3(0, 0.8f, 0); col.size = new Vector3(0.5f, 0.9f, 2.0f); break;
                case TipoVehiculo.Taxi:
                    v.nombre = "Taxi";
                    if (Cuerpo("Taxi")) { for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.78f : -0.78f, 0.34f, i % 2 == 0 ? 1.35f : -1.35f, 0.33f, 0.22f, i % 2 == 0); col.center = new Vector3(0, 0.9f, 0); col.size = new Vector3(1.75f, 1.2f, 4.3f); break; }
                    C(0, 0.65f, 0, 1.72f, 0.55f, 4.2f, pintura); C(0, 1.12f, -0.2f, 1.55f, 0.45f, 2.1f, pintura); C(0, 1.12f, 0.88f, 1.5f, 0.42f, 0.05f, vidrio, -35); C(0, 1.12f, -1.27f, 1.5f, 0.4f, 0.05f, vidrio, 30);
                    C(0.78f, 1.12f, -0.2f, 0.02f, 0.36f, 1.9f, vidrio); C(-0.78f, 1.12f, -0.2f, 0.02f, 0.36f, 1.9f, vidrio); C(0, 1.42f, -0.2f, 0.5f, 0.12f, 0.25f, Mat("Letrero", Color.white, 0, 0.5f));
                    C(0, 0.55f, 2.12f, 1.7f, 0.2f, 0.08f, cromo); C(0, 0.55f, -2.12f, 1.7f, 0.2f, 0.08f, cromo); C(0.6f, 0.72f, 2.11f, 0.3f, 0.12f, 0.04f, faro); C(-0.6f, 0.72f, 2.11f, 0.3f, 0.12f, 0.04f, faro);
                    for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.78f : -0.78f, 0.34f, i % 2 == 0 ? 1.35f : -1.35f, 0.33f, 0.22f, i % 2 == 0);
                    Detalles(1.72f, 4.2f, 1.3f, 0.95f, 0.55f); C(0, 0.92f, 1.9f, 1.6f, 0.04f, 0.5f, pintura, 6); C(0, 0.7f, 2.11f, 0.9f, 0.14f, 0.03f, negro); // capó y rejilla
                    C(0, 0.72f, 0.2f, 1.74f, 0.05f, 0.5f, Mat("FranjaTaxi", new Color(0.1f, 0.1f, 0.1f), 0, 0.4f)); // franja del taxi
                    col.center = new Vector3(0, 0.9f, 0); col.size = new Vector3(1.75f, 1.2f, 4.3f); break;
                case TipoVehiculo.Jeep:
                    v.nombre = "Jeep militar";
                    if (Cuerpo("Jeep"))
                    {
                        for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.95f : -0.95f, 0.42f, i % 2 == 0 ? 1.5f : -1.5f, 0.42f, 0.32f, i % 2 == 0);
                        Pz(PrimitiveType.Cylinder, 0, 1.9f, -1.3f, 0.06f, 0.35f, 0.06f, negro); C(0, 2.25f, -1.1f, 0.1f, 0.12f, 0.9f, negro); // ametralladora montada
                        C(-0.8f, 1.6f, -1.9f, 0.02f, 1.4f, 0.02f, negro);                                                               // antena de radio
                        col.center = new Vector3(0, 1.0f, 0); col.size = new Vector3(2.0f, 1.4f, 4.7f); break;
                    }
                    C(0, 0.85f, 0, 2.0f, 0.7f, 4.6f, pintura); C(0, 1.25f, 1.2f, 1.95f, 0.15f, 1.4f, pintura); C(0, 1.55f, 0.45f, 1.85f, 0.6f, 0.06f, vidrio, -15);
                    C(0.95f, 1.6f, -0.5f, 0.06f, 0.6f, 0.06f, negro); C(-0.95f, 1.6f, -0.5f, 0.06f, 0.6f, 0.06f, negro); C(0, 1.9f, -0.5f, 1.95f, 0.06f, 0.06f, negro); // barra antivuelco
                    C(0, 0.75f, 2.35f, 1.9f, 0.4f, 0.15f, negro); for (int i = 0; i < 6; i++) C(-0.5f + i * 0.2f, 0.95f, 2.33f, 0.05f, 0.3f, 0.04f, cromo);
                    Pz(PrimitiveType.Cylinder, 0, 1.25f, -2.4f, 0.75f, 0.1f, 0.75f, llanta, 90); C(0.6f, 1.05f, 2.31f, 0.25f, 0.18f, 0.04f, faro); C(-0.6f, 1.05f, 2.31f, 0.25f, 0.18f, 0.04f, faro);
                    Pz(PrimitiveType.Cylinder, 0, 1.9f, -1.3f, 0.06f, 0.35f, 0.06f, negro); C(0, 2.25f, -1.1f, 0.1f, 0.12f, 0.9f, negro); // ametralladora montada
                    for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.95f : -0.95f, 0.42f, i % 2 == 0 ? 1.5f : -1.5f, 0.42f, 0.32f, i % 2 == 0);
                    Detalles(2.0f, 4.6f, 1.75f, 0.45f, 0.75f, false);
                    var bidon = Mat("Bidon", new Color(0.25f, 0.3f, 0.18f), 0.2f, 0.4f); C(0.75f, 1.05f, -2.38f, 0.35f, 0.45f, 0.15f, bidon);       // bidón de gasolina
                    C(-0.8f, 1.6f, -1.9f, 0.02f, 1.4f, 0.02f, negro);                                                              // antena de radio
                    foreach (var sx in new[] { -1, 1 }) C(sx * 0.98f, 0.95f, 1.5f, 0.12f, 0.08f, 0.95f, pintura);                 // guardabarros
                    C(0, 0.95f, 2.4f, 0.35f, 0.1f, 0.01f, Mat("PlacaEjercito", new Color(0.9f, 0.9f, 0.88f), 0, 0.4f));            // placa militar
                    col.center = new Vector3(0, 1.0f, 0); col.size = new Vector3(2.0f, 1.4f, 4.7f); break;
                case TipoVehiculo.Helicoptero:
                case TipoVehiculo.HelicopteroCivil:
                {
                    bool guerra = v.tipo == TipoVehiculo.Helicoptero; v.nombre = guerra ? "UH-60 Black Hawk (Fuerza Aérea)" : "Helicóptero civil";
                    float L = guerra ? 1 : 0.65f; bool hecho = Cuerpo(guerra ? "BlackHawk" : "HeliCivil");
                    if (!hecho) {
                    C(0, 1.5f * L, 0, 2.2f * L, 1.8f * L, 5.5f * L, pintura); Pz(PrimitiveType.Sphere, 0, 1.45f * L, 2.9f * L, 2.1f * L, 1.7f * L, 2.2f * L, guerra ? pintura : vidrio);
                    C(0, 1.75f * L, 3.4f * L, 1.6f * L, 0.8f * L, 0.05f, vidrio, -40); C(1.1f * L, 1.8f * L, 2.6f * L, 0.04f, 0.6f * L, 0.9f * L, vidrio); C(-1.1f * L, 1.8f * L, 2.6f * L, 0.04f, 0.6f * L, 0.9f * L, vidrio);
                    Pz(PrimitiveType.Cylinder, 0, 1.9f * L, -5f * L, 0.6f * L, 2.6f * L, 0.6f * L, pintura, 90); C(0, 2.7f * L, -7.4f * L, 0.12f, 1.8f * L, 1.1f * L, pintura, -20); C(0, 1.9f * L, -6.8f * L, 2.6f * L, 0.08f, 0.6f * L, pintura);
                    C(0, 2.55f * L, 0.2f, 1.3f * L, 0.5f * L, 2.2f * L, pintura); // motores
                    }
                    var rot = new GameObject("rotor").transform; rot.SetParent(raiz, false); rot.localPosition = new Vector3(0, 3.0f * L, 0.2f); Pz(PrimitiveType.Cylinder, 0, 0, 0, 0.35f, 0.2f, 0.35f, negro, 0, 0, 0, rot);
                    int palas = guerra ? 4 : 2; for (int i = 0; i < palas; i++) Pz(PrimitiveType.Cube, 0, 0.05f, 0, 0.35f, 0.04f, 15f * L, negro, 0, i * 180f / palas, 0, rot);
                    var cola = new GameObject("rotorCola").transform; cola.SetParent(raiz, false); cola.localPosition = hecho ? (guerra ? new Vector3(0.30f, 3.05f, -7.45f) : new Vector3(0.18f, 1.30f, -4.75f)) : new Vector3(0.25f, 3.1f * L, -7.6f * L); if (hecho && !guerra) cola.localScale = Vector3.one * 0.62f; for (int i = 0; i < 2; i++) Pz(PrimitiveType.Cube, 0, 0, 0, 0.05f, 2.6f * L, 0.2f, negro, i * 90, 0, 0, cola);
                    v.RegistrarRotores(rot, cola, null);
                    if (guerra && !hecho) { C(1.3f, 1.2f, 1.0f, 0.12f, 0.12f, 1.0f, negro); C(-1.3f, 1.2f, 1.0f, 0.12f, 0.12f, 1.0f, negro); C(2.0f, 1.5f, 0.0f, 1.6f, 0.08f, 0.5f, pintura); C(-2.0f, 1.5f, 0.0f, 1.6f, 0.08f, 0.5f, pintura);
                        foreach (var sx in new[] { 2.6f, -2.6f }) { Pz(PrimitiveType.Cylinder, sx, 1.35f, 0.2f, 0.4f, 0.7f, 0.4f, negro, 90); } // lanzacohetes
                        C(0, 1.3f, 3.0f, 0.9f, 0.3f, 0.05f, Mat("Bandera", new Color(0.98f, 0.82f, 0.1f), 0, 0.4f)); }
                    if (guerra) { Rueda(v, 1.2f, 0.42f, 2.2f, 0.4f, 0.25f, false); Rueda(v, -1.2f, 0.42f, 2.2f, 0.4f, 0.25f, false); Rueda(v, 0, 0.3f, -6.5f, 0.28f, 0.15f, false); }
                    else { if (!hecho) foreach (var sx in new[] { 0.9f, -0.9f }) { C(sx, 0.15f, 0, 0.1f, 0.1f, 3.2f, cromo); C(sx, 0.55f, 0.6f, 0.06f, 0.8f, 0.06f, cromo); C(sx, 0.55f, -0.6f, 0.06f, 0.8f, 0.06f, cromo); } foreach (var p in new[] { new Vector3(0.9f, 0.55f, 1.2f), new Vector3(-0.9f, 0.55f, 1.2f), new Vector3(0.9f, 0.55f, -1.2f), new Vector3(-0.9f, 0.55f, -1.2f) }) { var pt = new GameObject("patin").transform; pt.SetParent(raiz, false); pt.localPosition = p; v.RegistrarRueda(pt, p, false, 0.12f); } }
                    col.center = new Vector3(0, 1.5f * L, -0.5f * L); col.size = new Vector3(2.3f * L, 2.0f * L, 8f * L); break;
                }
                case TipoVehiculo.Avion:
                case TipoVehiculo.Avioneta:
                {
                    bool guerra = v.tipo == TipoVehiculo.Avion; v.nombre = guerra ? "A-29 Super Tucano (Fuerza Aérea)" : "Avioneta Cessna";
                    if (Cuerpo(guerra ? "Tucano" : "Cessna")) { }
                    else if (guerra)
                    {
                        Pz(PrimitiveType.Cylinder, 0, 1.6f, 0.5f, 1.2f, 5.0f, 1.3f, pintura, 90); Pz(PrimitiveType.Sphere, 0, 1.6f, 5.2f, 1.1f, 1.1f, 1.6f, pintura); Pz(PrimitiveType.Sphere, 0, 1.65f, -4.4f, 0.8f, 0.9f, 2.0f, pintura);
                        Pz(PrimitiveType.Sphere, 0, 2.25f, 1.5f, 0.85f, 0.8f, 3.6f, vidrio); C(0, 1.3f, 0.6f, 11f, 0.15f, 2.0f, pintura); C(0, 1.8f, -4.6f, 4.2f, 0.1f, 1.2f, pintura); C(0, 2.6f, -4.6f, 0.1f, 1.7f, 1.4f, pintura, 0, 0, 0);
                        foreach (var sx in new[] { 3.2f, -3.2f }) { C(sx, 1.0f, 0.8f, 0.2f, 0.3f, 1.8f, negro); Pz(PrimitiveType.Cylinder, sx * 0.6f, 1.05f, 1.2f, 0.3f, 0.9f, 0.3f, negro, 90); } // cohetes y ametralladoras alares
                        C(0, 1.4f, 6.25f, 0.4f, 0.4f, 0.2f, negro);
                    }
                    else
                    {
                        Pz(PrimitiveType.Cylinder, 0, 1.5f, 0.3f, 1.2f, 2.6f, 1.4f, pintura, 90); Pz(PrimitiveType.Sphere, 0, 1.45f, 2.9f, 1.2f, 1.1f, 1.4f, pintura); C(0, 1.75f, -3.3f, 0.5f, 0.6f, 2.6f, pintura, 6);
                        C(0, 2.3f, 0.7f, 11f, 0.12f, 1.5f, pintura); C(0, 1.9f, 1.4f, 1.15f, 0.55f, 0.05f, vidrio, -35); C(0.62f, 1.8f, 0.5f, 0.04f, 0.5f, 1.3f, vidrio); C(-0.62f, 1.8f, 0.5f, 0.04f, 0.5f, 1.3f, vidrio);
                        C(0, 1.9f, -4.4f, 3.4f, 0.08f, 0.9f, pintura); C(0, 2.5f, -4.5f, 0.08f, 1.2f, 1.0f, pintura); C(0, 1.4f, 0.3f, 1.25f, 0.12f, 2.6f, Mat("Franja", new Color(0.7f, 0.1f, 0.08f), 0.2f, 0.6f));
                        foreach (var sx in new[] { 1.8f, -1.8f }) C(sx, 1.8f, 0.6f, 0.05f, 1.0f, 0.05f, cromo, 0, 0, sx > 0 ? -35 : 35);
                    }
                    var h = new GameObject("helice").transform; h.SetParent(raiz, false); h.localPosition = new Vector3(0, guerra ? 1.6f : 1.45f, guerra ? 6.4f : 3.65f);
                    for (int i = 0; i < (guerra ? 4 : 2); i++) Pz(PrimitiveType.Cube, 0, 0, 0, 0.18f, 2.4f, 0.04f, negro, 0, 0, i * (guerra ? 90 : 180), h);
                    Pz(PrimitiveType.Sphere, 0, 0, -0.1f, 0.35f, 0.35f, 0.4f, cromo, 0, 0, 0, h);
                    v.RegistrarRotores(null, null, h);
                    Rueda(v, 0, 0.32f, guerra ? 4.2f : 2.4f, 0.3f, 0.15f, true); Rueda(v, 1.3f, 0.36f, 0.2f, 0.34f, 0.18f, false); Rueda(v, -1.3f, 0.36f, 0.2f, 0.34f, 0.18f, false);
                    col.center = new Vector3(0, 1.6f, 0.4f); col.size = new Vector3(guerra ? 10.5f : 10.5f, 1.4f, guerra ? 11f : 8f); break;
                }
                default: // camioneta (pick-up)
                    v.nombre = militar ? "Camioneta del Ejército" : "Camioneta";
                    if (Cuerpo("Camioneta"))
                    {
                        for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.88f : -0.88f, 0.38f, i % 2 == 0 ? 1.6f : -1.55f, 0.38f, 0.28f, i % 2 == 0);
                        if (militar) { C(0, 1.85f, -1.45f, 1.85f, 0.06f, 0.06f, negro); foreach (var sx in new[] { -1, 1 }) C(sx * 0.9f, 1.55f, -1.45f, 0.06f, 0.6f, 0.06f, negro); }
                        col.center = new Vector3(0, 1.05f, 0); col.size = new Vector3(1.9f, 1.4f, 5.1f); break;
                    }
                    C(0, 0.8f, 0, 1.85f, 0.6f, 5.0f, pintura); C(0, 1.4f, 0.55f, 1.8f, 0.7f, 1.9f, pintura); C(0, 1.42f, 1.52f, 1.7f, 0.6f, 0.05f, vidrio, -25); C(0, 1.42f, -0.42f, 1.6f, 0.5f, 0.05f, vidrio);
                    C(0.91f, 1.45f, 0.55f, 0.02f, 0.5f, 1.6f, vidrio); C(-0.91f, 1.45f, 0.55f, 0.02f, 0.5f, 1.6f, vidrio);
                    C(0.9f, 1.25f, -1.45f, 0.06f, 0.35f, 2.0f, pintura); C(-0.9f, 1.25f, -1.45f, 0.06f, 0.35f, 2.0f, pintura); C(0, 1.25f, -2.45f, 1.85f, 0.35f, 0.06f, pintura); // platón
                    C(0, 0.65f, 2.52f, 1.85f, 0.22f, 0.1f, cromo); C(0, 0.65f, -2.52f, 1.85f, 0.2f, 0.1f, cromo); C(0.65f, 0.95f, 2.51f, 0.32f, 0.14f, 0.04f, faro); C(-0.65f, 0.95f, 2.51f, 0.32f, 0.14f, 0.04f, faro);
                    C(0, 0.95f, 2.5f, 0.7f, 0.25f, 0.04f, negro);
                    for (int i = 0; i < 4; i++) Rueda(v, i < 2 ? 0.88f : -0.88f, 0.38f, i % 2 == 0 ? 1.6f : -1.55f, 0.38f, 0.28f, i % 2 == 0);
                    Detalles(1.85f, 5.0f, 1.65f, 1.52f, 0.62f);
                    for (int k = 0; k < 5; k++) C(0, 0.98f + k * 0.05f, 2.51f, 0.66f, 0.012f, 0.03f, cromo);                       // rejilla
                    foreach (var sx in new[] { -1, 1 }) { C(sx * 0.93f, 0.55f, 1.6f, 0.1f, 0.25f, 0.95f, negro); C(sx * 0.93f, 0.55f, -1.55f, 0.1f, 0.25f, 0.95f, negro); } // guardabarros
                    foreach (var sx in new[] { -1, 1 }) C(sx * 0.98f, 0.5f, 0.05f, 0.1f, 0.06f, 1.9f, negro);                     // estribos
                    if (militar) { C(0, 1.75f, -1.45f, 1.85f, 0.06f, 0.06f, negro); foreach (var sx in new[] { -1, 1 }) C(sx * 0.9f, 1.5f, -1.45f, 0.06f, 0.5f, 0.06f, negro); } // barra antivuelco
                    col.center = new Vector3(0, 1.05f, 0); col.size = new Vector3(1.9f, 1.4f, 5.1f); break;
            }
            // cabina: asientos con cabecera, timón, tablero y palanca (se ven por las ventanas y en el jeep abierto)
            if (v.tipo == TipoVehiculo.Jeep || v.tipo == TipoVehiculo.Camioneta || v.tipo == TipoVehiculo.Taxi)
            {
                var a = v.transform.InverseTransformPoint(v.Asiento); var tela = Mat("Tapiceria", v.tipo == TipoVehiculo.Jeep ? new Color(0.2f, 0.22f, 0.15f) : new Color(0.12f, 0.11f, 0.1f), 0, 0.2f);
                foreach (var sx in new[] { 1, -1 })
                {
                    float x = a.x * sx; C(x, a.y + 0.48f, a.z - 0.05f, 0.5f, 0.12f, 0.5f, tela); C(x, a.y + 0.85f, a.z - 0.33f, 0.5f, 0.65f, 0.12f, tela, -10); C(x, a.y + 1.25f, a.z - 0.38f, 0.26f, 0.18f, 0.1f, tela, -10);
                }
                Pz(PrimitiveType.Cylinder, a.x, a.y + 1.0f, a.z + 0.48f, 0.38f, 0.012f, 0.38f, negro, -60); Pz(PrimitiveType.Cylinder, a.x, a.y + 0.95f, a.z + 0.62f, 0.05f, 0.18f, 0.05f, negro, -60); // timón y columna
                C(0, a.y + 0.9f, a.z + 0.78f, 1.6f, 0.22f, 0.3f, negro); C(a.x, a.y + 1.03f, a.z + 0.66f, 0.3f, 0.1f, 0.02f, Mat("Tablero", new Color(0.2f, 0.45f, 0.6f), 0, 0.8f)); // tablero
                C(0, a.y + 0.6f, a.z + 0.2f, 0.04f, 0.25f, 0.04f, cromo, 15);                                                         // palanca de cambios
            }
            Combinar(v.transform);
        }
        // une las piezas fijas en una malla por material; cada rueda, rotor y hélice se une aparte para poder girar
        static void Combinar(Transform root)
        {
            foreach (Transform h in root) if (h.name == "rueda" || h.name == "rotor" || h.name == "rotorCola" || h.name == "helice") Unir(h, null);
            Unir(root, n => n == "rueda" || n == "rotor" || n == "rotorCola" || n == "helice" || n == "patin");
        }
        static void Unir(Transform root, System.Func<string, bool> saltar)
        {
            var grupos = new Dictionary<Material, List<CombineInstance>>(); var quitar = new List<GameObject>(); var w2l = root.worldToLocalMatrix;
            foreach (Transform h in root)
            {
                if (saltar != null && saltar(h.name)) continue;
                // cada pieza puede traer varios materiales (las carrocerías traen pintura, vidrio, cromo...): se junta submalla por submalla
                bool puso = false;
                foreach (var mf in h.GetComponentsInChildren<MeshFilter>())
                {
                    var rr = mf.GetComponent<Renderer>(); if (!rr || !mf.sharedMesh) continue; var ms = rr.sharedMaterials;
                    for (int sm = 0; sm < mf.sharedMesh.subMeshCount; sm++)
                    {
                        var m = ms[Mathf.Min(sm, ms.Length - 1)]; if (!m) continue;
                        if (!grupos.TryGetValue(m, out var l)) grupos[m] = l = new List<CombineInstance>();
                        l.Add(new CombineInstance { mesh = mf.sharedMesh, subMeshIndex = sm, transform = w2l * mf.transform.localToWorldMatrix }); puso = true;
                    }
                }
                if (puso) quitar.Add(h.gameObject);
            }
            foreach (var g in quitar) { g.SetActive(false); Object.Destroy(g); }
            foreach (var kv in grupos)
            {
                var malla = new Mesh(); malla.indexFormat = UnityEngine.Rendering.IndexFormat.UInt32; malla.CombineMeshes(kv.Value.ToArray(), true, true);
                var g = new GameObject("pieza"); g.transform.SetParent(root, false); g.AddComponent<MeshFilter>().sharedMesh = malla; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = kv.Key;
            }
        }
    }
}
