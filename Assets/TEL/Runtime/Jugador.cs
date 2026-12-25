// Jugador: primera persona estilo Call of Duty (arma en pantalla, apuntar con mira) o tercera persona (V).
// Caminar y apuntar a la vez, correr, agacharse, saltar, recarga automática, granadas, machete,
// heridas reales: sangrado (se cura con botiquín), cojera con poca vida, golpes que sacuden la cámara.
using UnityEngine;
using UnityEngine.Rendering.Universal;

namespace TEL
{
    [RequireComponent(typeof(CharacterController))]
    public class Jugador : MonoBehaviour
    {
        public static Jugador I;
        public Salud salud; public Arsenal arsenal; public Personaje cuerpo; public Camera cam;
        public bool primeraPersona = true, agachado, sangrando, apuntando; public int botiquines = 3;
        // con el jugador bloqueado (presentación, controles, resultado) el arma de la pantalla se guarda: es solo el video
        public bool bloqueado { get => bloq; set { if (bloq == value) return; bloq = value; if (value) { if (vista) vista.SetActive(false); } else if (!vehiculo) AplicarVista(); } } bool bloq;
        // en la película de la presentación se ve el cuerpo completo del jugador (en primera persona solo dejaba su sombra)
        public void EnEscena(bool si) { if (!si) { AplicarVista(); return; } if (vista) vista.SetActive(false); foreach (var r in cuerpo.GetComponentsInChildren<Renderer>(true)) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On; if (cuerpo.arma) cuerpo.arma.SetActive(true); }
        public float velocidadActual; float pared; // pared: qué tan cerca está algo del cañón (0 lejos, 1 pegado)
        CharacterController cc; Transform pivote; float yaw, pitch, vy, fovBase = 72, sacudida, supresion, retroceso, balanceo, curando, ultimoPaso;
        GameObject vista; Transform vistaBoca; string vistaId; Vector3 vistaRecoil; bool disparoAntes;
        public float Supresiones => supresion;

        public static Jugador Crear(Vector3 pos, float rumbo, string faccion)
        {
            var go = new GameObject("Jugador"); go.transform.position = pos; go.transform.rotation = Quaternion.Euler(0, rumbo, 0);
            var cc = go.AddComponent<CharacterController>(); cc.height = 1.8f; cc.radius = 0.32f; cc.center = Vector3.up * 0.9f; cc.stepOffset = 0.45f; cc.slopeLimit = 50;
            var j = go.AddComponent<Jugador>(); j.yaw = rumbo;
            var ob = go.AddComponent<UnityEngine.AI.NavMeshObstacle>(); ob.shape = UnityEngine.AI.NavMeshObstacleShape.Capsule; ob.radius = 0.4f; ob.height = 1.8f; ob.center = Vector3.up * 0.9f; ob.carving = false; // los demás lo rodean en vez de atravesarlo
            j.salud = go.AddComponent<Salud>(); j.salud.esJugador = true; j.salud.faccion = faccion; j.salud.equipo = faccion;
            j.arsenal = go.AddComponent<Arsenal>(); j.arsenal.dueno = j.salud; j.arsenal.infinita = Juego.I.P.municionInfinita;
            // el cuerpo es el del bando que eligió el jugador, si es del mismo lado de esta misión (en las operaciones históricas
            // del otro lado se usa el uniforme de ese lado); mujer u hombre y el tono de piel elegidos
            var P = Juego.I.P; string vb = P.bando; bool legal = vb == "Ejercito" || vb == "Policia" || vb == "GOES" || vb == "FuerzaAerea";
            if (string.IsNullOrEmpty(vb) || legal != (faccion == "FuerzaNacional")) vb = null;
            j.cuerpo = Personaje.Crear(go.transform, faccion, P.mujer, vb, true); j.salud.cuerpo = j.cuerpo; j.cuerpo.primeraPersona = true; j.cuerpo.PonerPiel(P.tonoPiel);
            j.primeraPersona = Juego.I.P.primeraPersona; return j;
        }
        void Awake() { I = this; cc = GetComponent<CharacterController>(); }
        void Start()
        {
            foreach (var c in FindObjectsByType<Camera>(FindObjectsSortMode.None)) if (c != cam) c.gameObject.SetActive(false);
            pivote = new GameObject("Pivote").transform; pivote.SetParent(transform, false); pivote.localPosition = new Vector3(0, 1.62f, 0);
            var cgo = new GameObject("Camara Jugador"); cgo.tag = "MainCamera"; cam = cgo.AddComponent<Camera>(); cgo.AddComponent<AudioListener>();
            cam.nearClipPlane = 0.03f; cam.farClipPlane = Application.isMobilePlatform ? 450 : 900; cam.fieldOfView = fovBase;
            var ucd = cam.GetUniversalAdditionalCameraData(); ucd.renderPostProcessing = true; ucd.antialiasing = Application.isMobilePlatform ? AntialiasingMode.FastApproximateAntialiasing : AntialiasingMode.TemporalAntiAliasing;
            ucd.renderShadows = true;
            salud.alHerir += (d, desde, cabeza, at) => { HUD.I?.Danio(desde); sacudida += Mathf.Min(0.8f, d / 40); if (!sangrando && d > 12 && Random.value < 0.45f) { sangrando = true; HUD.I?.Aviso("Estás sangrando. Usa el botiquín (H)."); } Sfx.Plano(Sfx.Impacto(), 0.8f); };
            salud.alMorir += (p, f) => { cuerpo.Morir(p, f); Mision.I?.Fallar("Caíste en combate."); };
            arsenal.alDisparar += d => { retroceso += d.retroceso * (apuntando ? 0.6f : 1); vistaRecoil += new Vector3(0, 0, -d.retroceso * 2.2f); HUD.I?.Disparo(); };
            arsenal.alAcertar += (v, cabeza, mato) => HUD.I?.Acierto(cabeza, mato);
            AplicarVista();
            if (!Entrada.Tactil) Cursor.lockState = CursorLockMode.Locked;
        }
        // color de la manga según el bando que eligió el jugador, y su tono de piel
        static Color ColorManga()
        {
            string b = Juego.I ? Juego.I.P.bando : "";
            switch (b)
            {
                case "Policia": return new Color(0.22f, 0.3f, 0.22f); case "GOES": return new Color(0.12f, 0.12f, 0.13f); case "FuerzaAerea": return new Color(0.3f, 0.33f, 0.38f);
                case "AUC": return new Color(0.25f, 0.28f, 0.2f); case "Sicario": return new Color(0.15f, 0.16f, 0.2f); case "ELN": return new Color(0.28f, 0.27f, 0.2f);
                case "EPL": return new Color(0.26f, 0.29f, 0.19f); case "FARC": return new Color(0.27f, 0.3f, 0.2f);
                default: return Juego.I && Juego.I.P.rol == "soldado" ? new Color(0.3f, 0.34f, 0.24f) : new Color(0.27f, 0.3f, 0.2f);
            }
        }
        static Color TonoPiel() { int t = Juego.I ? Juego.I.P.tonoPiel : 2; Color[] c = { new Color(0.86f, 0.7f, 0.58f), new Color(0.72f, 0.55f, 0.43f), new Color(0.56f, 0.41f, 0.31f), new Color(0.42f, 0.3f, 0.23f) }; return c[Mathf.Clamp(t, 0, 3)]; }
        float tSalto; // el salto se recuerda un instante: aunque los FPS bajen o el suelo sea disparejo, no se pierde
        public void AplicarVista()
        {
            cuerpo.primeraPersona = primeraPersona;
            foreach (var r in cuerpo.GetComponentsInChildren<Renderer>()) if (!cuerpo.arma || !r.transform.IsChildOf(cuerpo.arma.transform)) r.shadowCastingMode = primeraPersona ? UnityEngine.Rendering.ShadowCastingMode.ShadowsOnly : UnityEngine.Rendering.ShadowCastingMode.On;
            if (cuerpo.arma) cuerpo.arma.SetActive(!primeraPersona);
            if (vista) vista.SetActive(primeraPersona && !bloq);
        }
        void ArmarVista()
        {
            if (vistaId == arsenal.Id) return; vistaId = arsenal.Id;
            if (vista) Destroy(vista); cuerpo.SetArma(vistaId); if (cuerpo.arma) cuerpo.arma.SetActive(!primeraPersona);
            if (string.IsNullOrEmpty(vistaId)) return;
            vista = new GameObject("ArmaEnPantalla"); vista.transform.SetParent(cam.transform, false);
            var m = ArmaModelo.Crear(vistaId); m.transform.SetParent(vista.transform, false); vistaBoca = m.transform.Find("Boca");
            foreach (var r in m.GetComponentsInChildren<Renderer>()) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            // brazos completos en primera persona: manga del uniforme desde fuera de la pantalla hasta la muñeca, puño, guante o mano
            // con dedos cerrados sobre la empuñadura y la otra mano sobre el guardamanos (antes parecía un arma flotando sola)
            var piel = new Material(Sombreadores.Lit); piel.color = TonoPiel(); piel.SetFloat("_Smoothness", 0.35f);
            var manga = new Material(piel.shader); manga.color = ColorManga(); manga.SetFloat("_Smoothness", 0.15f);
            var guante = new Material(piel.shader); guante.color = new Color(0.1f, 0.1f, 0.09f); guante.SetFloat("_Smoothness", 0.25f);
            bool conGuante = Juego.I && (Juego.I.P.bando == "GOES" || Juego.I.P.bando == "FuerzaAerea" || Juego.I.P.bando == "Sicario");
            GameObject P(PrimitiveType t, Vector3 pos, Vector3 esc, Material mat, Vector3 arriba = default)
            {
                var g = GameObject.CreatePrimitive(t); Destroy(g.GetComponent<Collider>()); g.transform.SetParent(vista.transform, false); g.transform.localPosition = pos; g.transform.localScale = esc;
                if (arriba != default) g.transform.up = vista.transform.TransformDirection(arriba); var r = g.GetComponent<Renderer>(); r.sharedMaterial = mat; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; r.receiveShadows = false; return g;
            }
            void Brazo(Vector3 mano, Vector3 codo, Vector3 hombro, bool derecha)
            {
                P(PrimitiveType.Capsule, (mano + codo) / 2, new Vector3(0.078f, Vector3.Distance(mano, codo) / 2 + 0.02f, 0.078f), manga, mano - codo);      // antebrazo
                P(PrimitiveType.Capsule, (codo + hombro) / 2, new Vector3(0.095f, Vector3.Distance(codo, hombro) / 2 + 0.03f, 0.095f), manga, codo - hombro); // brazo (se va fuera de la pantalla)
                var puno = mano + (codo - mano).normalized * 0.07f; P(PrimitiveType.Cylinder, puno, new Vector3(0.085f, 0.02f, 0.085f), manga, mano - codo); // puño de la manga
                var mat = conGuante ? guante : piel;
                P(PrimitiveType.Sphere, mano, new Vector3(0.07f, 0.06f, 0.095f), mat);                                                                     // palma
                for (int k = 0; k < 4; k++) P(PrimitiveType.Capsule, mano + new Vector3((derecha ? -0.028f : 0.028f), -0.02f + k * 0.0f, 0.01f + k * 0.017f - 0.02f), new Vector3(0.022f, 0.03f, 0.022f), mat, new Vector3(derecha ? 1 : -1, 0.3f, 0)); // dedos cerrados
                P(PrimitiveType.Capsule, mano + new Vector3(derecha ? 0.02f : -0.02f, 0.03f, 0.03f), new Vector3(0.022f, 0.028f, 0.022f), mat, new Vector3(0, 0.3f, 1)); // pulgar
            }
            var gm = m.transform.Find("Guardamanos"); Vector3 mI = gm ? gm.localPosition + new Vector3(0, -0.02f, 0) : new Vector3(0, -0.02f, 0.3f); bool pist = vistaId == "beretta92";
            var pfB = Resources.Load<GameObject>("Armas/Brazos");
            if (pfB)
            {
                // las manos y mangas de los soldados (tools/humanos/brazos.py) con la tela del bando del jugador y su tono de piel
                string bd = cuerpo.bando; var tela = Resources.Load<Material>("Personajes/Materiales/" + bd + "_Wolf3D_Outfit_Top"); if (!tela) tela = manga;
                var mp = Resources.Load<Material>("Personajes/Materiales/Piel_Cuerpo"); if (mp) { mp = new Material(mp); mp.color = Personaje.ColorPiel(Juego.I ? Juego.I.P.tonoPiel : 1); } else mp = piel;
                var mg = Resources.Load<Material>("Personajes/Materiales/" + bd + "_acc_guantes"); if (mg) mp = mg; else if (conGuante) mp = guante;
                foreach (var mfB in pfB.GetComponentsInChildren<MeshFilter>())
                {
                    string nb = mfB.name; bool der = nb.StartsWith("BrazoD"); if (!der && (vistaId == "machete" || !gm && !pist)) continue;
                    var g = new GameObject(nb); g.transform.SetParent(vista.transform, false); g.AddComponent<MeshFilter>().sharedMesh = mfB.sharedMesh; var r = g.AddComponent<MeshRenderer>();
                    r.sharedMaterial = nb.EndsWith("_mano") ? mp : tela; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                    var bb = mfB.sharedMesh.bounds; g.transform.localScale = Vector3.one * (bb.size.magnitude > 8 ? 0.01f : 1); if (nb.EndsWith("_manga") && bb.center.z > 0) g.transform.localRotation = Quaternion.Euler(0, 180, 0); // por si el archivo llegó al revés
                    g.transform.localPosition = der ? new Vector3(0, -0.035f, 0) : pist ? new Vector3(-0.012f, -0.075f, 0.03f) : mI; if (!der && pist) g.transform.localRotation *= Quaternion.Euler(0, 0, -35);
                }
            }
            else
            {
                Brazo(new Vector3(0, -0.035f, 0), new Vector3(0.13f, -0.2f, -0.27f), new Vector3(0.3f, -0.42f, -0.55f), true);
                if (gm && vistaId != "machete" && !pist) Brazo(mI, new Vector3(-0.2f, -0.23f, gm.localPosition.z - 0.32f), new Vector3(-0.36f, -0.46f, gm.localPosition.z - 0.62f), false);
                else if (pist) Brazo(new Vector3(-0.025f, -0.05f, 0.01f), new Vector3(-0.15f, -0.2f, -0.26f), new Vector3(-0.32f, -0.42f, -0.55f), false);
            }
            AplicarVista();
        }

        void Update()
        {
            if (!salud.vivo || bloqueado) { if (vista && vista.activeSelf) vista.SetActive(false); Entrada.Limpiar(); return; }
            if (Time.timeScale == 0) return;
            ArmarVista();
            if (Entrada.Pausa) { HUD.I?.Pausa(); return; }
            if (!Entrada.Tactil && Cursor.lockState != CursorLockMode.Locked && UnityEngine.InputSystem.Mouse.current != null && UnityEngine.InputSystem.Mouse.current.leftButton.wasPressedThisFrame && (UnityEngine.EventSystems.EventSystem.current == null || !UnityEngine.EventSystems.EventSystem.current.IsPointerOverGameObject())) Cursor.lockState = CursorLockMode.Locked;
            if (vehiculo) { Manejar(); return; }
            bool rec = arsenal.recargando; if (rec && !recargabaAntes) Habla.ApoyoRecarga(transform.position); recargabaAntes = rec;

            var def = arsenal.Def;
            apuntando = Entrada.Mira && !arsenal.EsMelee && curando <= 0 && !nadando;
            bool herido = salud.hp < 35;
            // mirar
            var m = Entrada.Mirar * (apuntando ? (def != null && def.mira ? 0.3f : 0.6f) : 1);
            yaw += m.x; pitch = Mathf.Clamp(pitch - m.y, -80, 80);
            pitch -= retroceso * 60 * Time.deltaTime * 10; retroceso = Mathf.MoveTowards(retroceso, 0, Time.deltaTime * 0.6f);
            transform.rotation = Quaternion.Euler(0, yaw, 0);
            // moverse
            if (Entrada.Agachar) { if (nadando) { bucea = true; tBaja = 0.7f; tSube = 0; } else agachado = !agachado; }
            var mv = Entrada.Mover; bool corre = Entrada.Correr && !Entrada.Disparo && mv.y > 0.5f && !apuntando && !agachado && !herido;
            float vel = agachado ? 2.0f : corre ? 6.4f : apuntando ? 2.6f : 4.0f; if (herido) vel *= 0.6f; if (curando > 0) vel *= 0.4f;
            Vector3 dir = transform.TransformDirection(new Vector3(mv.x, 0, mv.y)) * vel;
            // nadar: si el agua te llega al pecho flotas y nadas con el arma a la espalda; C sumerge y Espacio sube
            float agua = Ambiente.Agua(transform.position), hondo = agua - transform.position.y; bool antesN = nadando; nadando = hondo > (nadando ? 1.05f : 1.3f); if (nadando != antesN) { if (nadando) { Sfx.En(Sfx.Clic("chapuzon", 420, 0.45f, 0.9f), transform.position, 0.7f, 30); arsenal.recargando = false; if (!primeraPersona && cuerpo.arma) cuerpo.arma.SetActive(true); } else bucea = false; }
            cuerpo.nadando = nadando; cuerpo.enAire = false; if (nadando)
            {
                agachado = false; apuntando = false; tAire = 0; float vn = (Entrada.Correr && mv.y > 0.5f ? 3f : 1.9f) * (herido ? 0.7f : 1); dir = transform.TransformDirection(new Vector3(mv.x * 0.7f, 0, mv.y < 0 ? mv.y * 0.5f : mv.y)) * vn;
                if (Entrada.Saltar) { tSube = 0.7f; tBaja = 0; } tSube -= Time.deltaTime; tBaja -= Time.deltaTime; float flote = agua - 1.3f - transform.position.y, vq;
                if (Entrada.BajarSostenido && bucea || tBaja > 0) vq = -1.9f; else if (Entrada.SubirSostenido || tSube > 0) vq = 2.2f;
                else if (bucea) { float s = Mathf.Sin(pitch * Mathf.Deg2Rad) * mv.y; vq = -s * vn + 0.12f; dir *= Mathf.Sqrt(Mathf.Max(0.1f, 1 - s * s)); } // sumergido: va hacia donde miras
                else vq = Mathf.Clamp(flote * 4, -2, 3) + Mathf.Sin(Time.time * 1.7f) * 0.05f;
                if (vq > 0 && flote < 0.06f) { vq = Mathf.Clamp(flote * 4, -1, 1); if (tBaja <= 0) bucea = false; } vy = Mathf.Lerp(vy, vq, 1 - Mathf.Exp(-7 * Time.deltaTime));
                cuerpo.buceo = Mathf.MoveTowards(cuerpo.buceo, bucea ? Mathf.Clamp(-vy * 22, -45, 55) : 0, Time.deltaTime * 90);
                if (velocidadActual > 0.5f && Time.time - ultimoPaso > 0.62f) { ultimoPaso = Time.time; Sfx.En(Sfx.Clic("brazada", 520, 0.22f, 0.8f), transform.position, bucea ? 0.12f : 0.3f, 18, Random.Range(0.8f, 1.1f)); }
            }
            else
            {
                if (Entrada.Saltar) tSalto = 0.2f; else tSalto -= Time.deltaTime;
                bool suelo = cc.isGrounded || Physics.Raycast(transform.position + Vector3.up * 0.15f, Vector3.down, 0.35f, ~0, QueryTriggerInteraction.Ignore);
                if (suelo && vy <= 0) { vy = -1 - velocidadActual * 0.9f; if (tSalto > 0) { tSalto = 0; vy = herido || agachado ? 3.6f : 4.8f; agachado = false; } } // herido salta más bajo, pero salta
                else { if (tAire <= 0 && vy < -1) vy = -1; vy -= 18 * Time.deltaTime; } // al salirse de un borde no cae de golpe
                // cuesta abajo se despegaba del suelo a cada paso y el cuerpo se quedaba en pose de salto, sin mover los pies
                if (suelo && vy <= 0.5f) tAire = 0; else tAire += Time.deltaTime; bool saltando = vy > 0.5f; if (!saltando && tAire < 0.25f && Physics.Raycast(transform.position + Vector3.up * 0.15f, Vector3.down, 0.95f, ~0, QueryTriggerInteraction.Ignore)) saltando = false; else if (tAire > 0.12f) saltando = true; cuerpo.enAire = saltando;
            }
            if ((cc.Move((dir + Vector3.up * vy) * Time.deltaTime) & CollisionFlags.Above) != 0 && vy > 0) vy = 0; // se golpeó con el techo
            velocidadActual = new Vector3(cc.velocity.x, 0, cc.velocity.z).magnitude;
            // bajo una cama, una hamaca o un techo bajo no se puede parar (la cabeza lo atravesaba)
            if (!agachado && cc.height < 1.75f && Physics.SphereCast(transform.position + Vector3.up * 0.6f, 0.26f, Vector3.up, out var tope, 0.95f, ~0, QueryTriggerInteraction.Ignore) && !tope.collider.transform.IsChildOf(transform)) agachado = true;
            cc.height = Mathf.Lerp(cc.height, agachado ? 1.2f : 1.8f, Time.deltaTime * 10); cc.center = Vector3.up * cc.height / 2;
            if (velocidadActual > 0.5f && cc.isGrounded && Time.time - ultimoPaso > (corre ? 0.3f : 0.48f)) { ultimoPaso = Time.time; Sfx.En(Sfx.Paso(Physics.Raycast(transform.position + Vector3.up * 0.3f, Vector3.down, out var hp, 1.2f, ~0, QueryTriggerInteraction.Ignore) && !(hp.collider is TerrainCollider)), transform.position, agachado ? 0.15f : 0.35f, 25, Random.Range(0.85f, 1.15f)); }
            // cámara (cojera y balanceo al caminar)
            balanceo += Time.deltaTime * velocidadActual * (herido ? 1.5f : 2.2f);
            float cojera = herido ? Mathf.Abs(Mathf.Sin(balanceo * 0.5f)) * 0.06f : 0;
            float altura = (agachado ? 1.05f : 1.62f) - cojera + Mathf.Sin(balanceo * 2) * 0.025f * Mathf.Min(1, velocidadActual / 4);
            pivote.localPosition = Vector3.Lerp(pivote.localPosition, new Vector3(0, altura, 0), Time.deltaTime * 12);
            sacudida = Mathf.MoveTowards(sacudida, 0, Time.deltaTime * 1.5f); supresion = Mathf.MoveTowards(supresion, 0, Time.deltaTime * 0.5f);
            Quaternion rot = Quaternion.Euler(pitch + Random.Range(-1f, 1f) * sacudida * 2, yaw + Random.Range(-1f, 1f) * sacudida * 2, herido ? Mathf.Sin(balanceo * 0.5f) * 1.5f : 0);
            if (primeraPersona) { cam.transform.SetPositionAndRotation(pivote.position, rot); }
            else
            {
                Vector3 hombro = pivote.position + rot * new Vector3(0.55f, 0.15f, 0); Vector3 atras = rot * new Vector3(0, 0, apuntando ? -1.4f : -2.8f);
                // el hombro tampoco puede quedar metido en una pared
                Vector3 lado = hombro - pivote.position; if (Physics.SphereCast(pivote.position, 0.18f, lado.normalized, out var hl, lado.magnitude, ~0, QueryTriggerInteraction.Ignore) && !hl.collider.transform.IsChildOf(transform)) hombro = pivote.position + lado.normalized * hl.distance;
                float dist = atras.magnitude; if (Physics.SphereCast(hombro, 0.2f, atras.normalized, out var hc, dist, ~0, QueryTriggerInteraction.Ignore) && !hc.collider.transform.IsChildOf(transform)) dist = hc.distance;
                cam.transform.SetPositionAndRotation(hombro + atras.normalized * dist, rot);
            }
            float fov = apuntando ? (def != null && def.mira ? 22 : 52) : corre ? fovBase + 6 : fovBase;
            cam.fieldOfView = Mathf.Lerp(cam.fieldOfView, fov, Time.deltaTime * 12);
            // lo que se apunta
            Vector3 ojo = cam.transform.position, frente = cam.transform.forward;
            float salto = primeraPersona ? 0 : Mathf.Max(0, Vector3.Dot(pivote.position - ojo, frente)); // en tercera persona no cuenta lo que hay entre la cámara y el soldado (el fusil apuntaba hacia atrás o al piso)
            Vector3 blanco = Physics.Raycast(ojo + frente * salto, frente, out var hb, 500, ~0, QueryTriggerInteraction.Ignore) && !hb.collider.transform.IsChildOf(transform) ? hb.point : ojo + frente * 200;
            var apuntado = hb.collider ? hb.collider.GetComponentInParent<Salud>() : null;
            HUD.I?.Etiqueta(apuntado && apuntado.cuerpo && apuntado != salud && hb.distance < 80 ? apuntado.cuerpo.NombreBando + (apuntado.vivo ? "" : " (caído)") : null, apuntado && apuntado.equipo == "enemigo");
            cuerpo.objetivoMirada = blanco; cuerpo.velocidad = velocidadActual; cuerpo.agachado = agachado; cuerpo.apuntando = apuntando || Entrada.Disparo; cuerpo.herido = false;
            // arma en pantalla: posición de cadera o de mira, balanceo y retroceso
            if (vista)
            {
                bool pistola = arsenal.Id == "beretta92";
                Vector3 cadera = pistola ? new Vector3(0.16f, -0.17f, 0.36f) : new Vector3(0.155f, -0.205f, 0.4f), mira = new Vector3(0, pistola ? -0.085f : -0.088f, pistola ? 0.3f : 0.2f);
                if (corre) cadera = new Vector3(0.12f, -0.25f, 0.34f);
                Vector3 obj = (apuntando ? mira : cadera) + new Vector3(Mathf.Sin(balanceo) * 0.012f, Mathf.Abs(Mathf.Cos(balanceo)) * 0.01f, 0) * (apuntando ? 0.2f : 1) + vistaRecoil;
                if (arsenal.recargando) obj += new Vector3(-0.05f, -0.12f, 0);
                // cerca de una pared el arma se recoge contra el pecho con el cañón hacia arriba, en vez de atravesarla
                float alc = pistola ? 0.75f : 1.15f; bool cerca = Physics.SphereCast(ojo - frente * 0.05f, 0.09f, frente, out var hp2, alc, ~0, QueryTriggerInteraction.Ignore) && !hp2.collider.transform.IsChildOf(transform);
                pared = Mathf.MoveTowards(pared, cerca ? Mathf.Clamp01((alc - hp2.distance) / (alc * 0.55f)) : 0, Time.deltaTime * 6); obj += new Vector3(-0.04f, -0.06f, pistola ? -0.12f : -0.22f) * pared;
                vista.transform.localPosition = Vector3.Lerp(vista.transform.localPosition, obj, Time.deltaTime * 18);
                Quaternion vr = corre ? Quaternion.Euler(15, -35, 10) : arsenal.recargando ? Quaternion.Euler(30, 0, -25) : Quaternion.Euler(vistaRecoil.z * 60, -m.x * 0.6f, -m.x * 0.8f);
                if (pared > 0.01f) vr = Quaternion.Slerp(vr, Quaternion.Euler(-62, -12, 8), pared);
                vista.transform.localRotation = Quaternion.Slerp(vista.transform.localRotation, vr, Time.deltaTime * 12);
                vistaRecoil = Vector3.Lerp(vistaRecoil, Vector3.zero, Time.deltaTime * 14);
                if (def != null && def.mira) vista.SetActive(primeraPersona && !(apuntando && cam.fieldOfView < 30));
            }
            HUD.I?.Mira(apuntando && def != null && def.mira && cam.fieldOfView < 30);
            if (vista) { if (nadando) vista.SetActive(false); else if (primeraPersona && !vista.activeSelf && !(def != null && def.mira && apuntando)) vista.SetActive(true); }
            // aire: debajo del agua dura 25 segundos; después se empieza a ahogar
            bool hundido = nadando && transform.position.y + 1.55f < agua; Ambiente.BajoAgua(cam.transform.position.y < Ambiente.Agua(cam.transform.position) - 0.02f, cam);
            if (hundido) { float a0 = aireP; aireP -= Time.deltaTime; HUD.I?.Progreso(Mathf.Clamp01(aireP / 25)); if (a0 >= 7 && aireP < 7) HUD.I?.Aviso("Te estás quedando sin aire. Sube con Espacio."); if (aireP <= 0) { salud.hp -= 14 * Time.deltaTime; sacudida = Mathf.Max(sacudida, 0.15f); if (salud.hp <= 0) salud.Herir(1, transform.position, transform.position + Vector3.up, false, null); } }
            else if (aireP < 25) { bool baja = aireP < 24.5f; aireP = Mathf.Min(25, aireP + Time.deltaTime * 9); if (baja) HUD.I?.Progreso(aireP >= 24.5f ? -1 : aireP / 25); }
            // disparar
            bool d = Entrada.Disparo && !corre && curando <= 0 && !nadando;
            if (d && def != null && (def.auto || !disparoAntes || arsenal.EsMelee))
            {
                float extra = (velocidadActual > 1 ? 0.012f : 0) + (agachado ? -0.005f : 0) + supresion * 0.02f;
                arsenal.Disparar(ojo + frente * salto, frente, primeraPersona ? vistaBoca : cuerpo.boca, Mathf.Max(0, extra), apuntando);
            }
            disparoAntes = Entrada.Disparo;
            if (Entrada.Recargar && !nadando) arsenal.Recargar();
            if (Entrada.Cambiar) arsenal.Siguiente();
            int ra = Entrada.Ranura; if (ra >= 0) arsenal.Equipar(ra);
            if (Entrada.Machete) { int i = arsenal.armas.IndexOf("machete"); if (i >= 0) arsenal.Equipar(i); }
            if (Entrada.Granada && !nadando) arsenal.LanzarGranada(ojo + frente * 0.3f, frente);
            if (Entrada.Vista) { primeraPersona = !primeraPersona; Juego.I.P.primeraPersona = primeraPersona; AplicarVista(); }
            if (Entrada.Usar)
            {
                bool usable = Mision.I != null && Mision.I.HayUsable(transform.position); var vc = Cercano(transform.position); var cv = Conversar.Cercano(transform.position);
                if (vc && !usable) { if (vc.conIA) Conductor.Bajarlo(vc, transform.position); Subir(vc); } else if (!usable && cv) Conversar.Con(cv, this); else Mision.I?.Usar(this);
            }
            // botiquín y sangrado
            if (Entrada.Botiquin && botiquines > 0 && curando <= 0 && (sangrando || salud.hp < salud.max)) { curando = 3; botiquines--; HUD.I?.Aviso("Vendándote..."); }
            if (curando > 0) { curando -= Time.deltaTime; if (curando <= 0) { sangrando = false; salud.hp = Mathf.Min(salud.max, salud.hp + 45); } }
            if (sangrando) { salud.hp -= 1.2f * Time.deltaTime; if (Random.value < Time.deltaTime * 1.5f) Efectos.Mancha(transform.position + Random.insideUnitSphere * 0.3f, 0.15f); if (salud.hp <= 0) salud.Herir(1, transform.position, transform.position + Vector3.up, false, null); }
            else if (salud.hp < 30 && salud.hp > 0) salud.hp = Mathf.Min(30, salud.hp + 0.8f * Time.deltaTime); // recuperar aliento, pero no la vida entera
        }
        public void Sacudir(float s) => sacudida = Mathf.Max(sacudida, s);

        // ------------------------------------------------------------------ manejar carros, motos, helicópteros y aviones
        public Vehiculo vehiculo; float camYaw, camPitch = 12; bool recargabaAntes, nadando, bucea; float tSube, tBaja, tAire, aireP = 25;
        public static Vehiculo Cercano(Vector3 p, float radio = 4.5f) { Vehiculo mejor = null; float md = radio * radio; foreach (var v in Vehiculo.Todos) { if (!v || v.destruido || v.enemigoIA || v.conductor || v.Aereo && v.conIA) continue; var b = v.GetComponent<Collider>(); Vector3 q = b ? b.ClosestPoint(p) : v.transform.position; float d = (q - p).sqrMagnitude; if (d < md) { md = d; mejor = v; } } return mejor; }
        public void Subir(Vehiculo v)
        {
            vehiculo = v; v.conductor = this; v.AlSubir(); cc.enabled = false; if (vista) vista.SetActive(false);
            // el conductor se ve sentado al volante (antes el cuerpo se escondía y el carro parecía andar solo)
            cuerpo.sentado = true; if (cuerpo.arma) cuerpo.arma.SetActive(false);
            foreach (var r in cuerpo.GetComponentsInChildren<Renderer>()) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
            transform.SetParent(v.transform, true); transform.SetPositionAndRotation(v.Asiento, v.transform.rotation); camYaw = v.transform.eulerAngles.y; camPitch = 12; agachado = false;
            HUD.I?.Aviso(v.nombre + (v.Aereo ? (v.Helicoptero ? "  ·  SUBIR/BAJAR: altura · mover: avanzar · mirar: girar" : "  ·  SUBIR/BAJAR: acelerador · mover: alabeo y cabeceo") : "  ·  mover: acelerar y girar · SUBIR: freno de mano") + (v.Armado ? " · DISPARAR: ametralladora · GRANADA: cohetes" : "") + " · USAR: bajarse", 5);
        }
        public void Bajar()
        {
            var v = vehiculo; if (!v) return; vehiculo = null; v.conductor = null; transform.SetParent(null, true);
            // se baja por el primer lado libre: ni adentro de una pared ni encima de un techo
            float al = v.Aereo ? 3f : 2.2f; Vector3 c0 = v.transform.position + Vector3.up * 1.2f, p = c0; bool libre = false;
            foreach (var d in new[] { -v.transform.right * al, v.transform.right * al, -v.transform.forward * (al + 2), v.transform.forward * (al + 2) })
            {
                Vector3 q = v.transform.position + d; if (!Physics.Raycast(q + Vector3.up * 2.2f, Vector3.down, out var h, 80, ~0, QueryTriggerInteraction.Ignore)) continue; q = h.point + Vector3.up * 0.1f; if (p == c0) p = q;
                bool tapa = false; foreach (var rh in Physics.RaycastAll(c0, q + Vector3.up - c0, (q + Vector3.up - c0).magnitude, ~0, QueryTriggerInteraction.Ignore)) if (!rh.collider.transform.IsChildOf(v.transform) && !rh.collider.transform.IsChildOf(transform)) { tapa = true; break; }
                if (tapa || Physics.CheckCapsule(q + Vector3.up * 0.45f, q + Vector3.up * 1.4f, 0.3f, ~0, QueryTriggerInteraction.Ignore)) continue; p = q; libre = true; break;
            }
            if (!libre && p == c0) p = c0 + Vector3.up;
            transform.SetPositionAndRotation(p, Quaternion.Euler(0, v.transform.eulerAngles.y, 0)); yaw = v.transform.eulerAngles.y; pitch = 0;
            cc.enabled = true; cuerpo.sentado = false; AplicarVista(); if (vista) vista.SetActive(primeraPersona); HUD.I?.MostrarVehiculo(null);
        }
        void Manejar()
        {
            var v = vehiculo; if (!v) { vehiculo = null; return; }
            transform.SetPositionAndRotation(v.Asiento, v.transform.rotation);
            var m = Entrada.Mirar; camYaw += m.x; camPitch = Mathf.Clamp(camPitch - m.y, -20, 60);
            float subir = (Entrada.SubirSostenido ? 1 : 0) - (Entrada.BajarSostenido ? 1 : 0);
            v.Controlar(Entrada.Mover, subir, v.Helicoptero ? m.x : 0);
            // la cámara persigue al vehículo (en aviones y carros vuelve sola detrás de la nariz)
            if (!v.Helicoptero && m.sqrMagnitude < 0.01f) camYaw = Mathf.LerpAngle(camYaw, v.transform.eulerAngles.y, Time.deltaTime * 2.5f);
            var rot = Quaternion.Euler(camPitch + (v.Aereo && !v.Helicoptero ? v.transform.eulerAngles.x * 0.5f : 0), camYaw, 0);
            Vector3 foco = v.transform.position + Vector3.up * (v.Aereo ? 2.5f : 1.6f); Vector3 atras = rot * new Vector3(0, 0, -v.DistanciaCamara);
            float dist = atras.magnitude; if (Physics.SphereCast(foco, 0.3f, atras.normalized, out var hc, dist, ~0, QueryTriggerInteraction.Ignore) && !hc.collider.transform.IsChildOf(v.transform)) dist = Mathf.Max(1.5f, hc.distance);
            sacudida = Mathf.MoveTowards(sacudida, 0, Time.deltaTime * 1.5f);
            cam.transform.SetPositionAndRotation(foco + atras.normalized * dist + Random.insideUnitSphere * sacudida * 0.2f, rot);
            cam.fieldOfView = Mathf.Lerp(cam.fieldOfView, fovBase + Mathf.Clamp(v.VelocidadKmh / 12, 0, 18), Time.deltaTime * 3);
            if (v.Armado)
            {
                Vector3 frente = cam.transform.forward;
                if (Entrada.Disparo) v.Disparar(frente); if (Entrada.Granada) v.Cohete(frente);
            }
            HUD.I?.MostrarVehiculo(v); HUD.I?.Mira(false);
            Ambiente.BajoAgua(cam.transform.position.y < Ambiente.Agua(cam.transform.position) - 0.02f, cam); if (nadando) { nadando = bucea = false; cuerpo.nadando = false; aireP = 25; HUD.I?.Progreso(-1); }
            if (Entrada.Usar && (v.VelocidadKmh < 25 || v.Aereo && v.Altura < 3)) Bajar();
        }
        public void Supresion() => supresion = Mathf.Min(1, supresion + 0.25f);
        void OnDestroy() { if (I == this) I = null; }
    }
}
