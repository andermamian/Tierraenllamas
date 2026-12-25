// Cuerpo de un personaje humano: modelo realista (Mixamo, humanoide) con animaciones, arma en las manos
// con cinemática inversa, mirada hacia el blanco, reacción al impacto, sangre y muerte con ragdoll (física real).
// Si todavía no importaste personajes, usa un maniquí hecho con piezas para que el juego funcione igual.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Salud : MonoBehaviour
    {
        public float hp = 100, max = 100; public bool vivo = true; public string faccion, equipo; public bool esJugador;
        public System.Action<float, Vector3, bool, Salud> alHerir; public System.Action<Vector3, Vector3> alMorir;
        public Personaje cuerpo;
        public void Herir(float d, Vector3 desde, Vector3 punto, bool cabeza, Salud atacante)
        {
            if (!vivo || Mision.Presentacion) return; hp -= d; // en la presentación nadie sale herido
            alHerir?.Invoke(d, desde, cabeza, atacante);
            if (cuerpo) cuerpo.Impacto(punto, (punto - desde).normalized);
            if (hp <= 0 && vivo) { vivo = false; hp = 0; alMorir?.Invoke(punto, (punto - desde).normalized * (cabeza ? 40 : 25)); }
        }
    }

    [DefaultExecutionOrder(50)]
    public class Personaje : MonoBehaviour
    {
        public Animator anim; public Transform raiz;
        public string armaId; public GameObject arma; public Transform boca, guardamanos;
        public Vector3 objetivoMirada; public bool apuntando = true, armado = true, primeraPersona, muerto;
        public bool sentado; // manejando: quieto, agachado y sin fusil en las manos
        public float velocidad; public bool agachado, herido, enAire, nadando, mujer; public float buceo; // buceo: grados hacia el fondo
        float nado, avance; // // mujer: solo si se cargó un modelo de mujer (la voz va con el cuerpo)
        Vector3 posAnterior, velSuave;
        CuerpoExacto exacto; Orden orden; Agarre agarre; float aire, acumulado; SkinnedMeshRenderer[] mallas; Transform manoD, manoI, hombroD, cabeza, pecho; bool humanoide; float flinch; Vector3 flinchDir;
        readonly List<Rigidbody> huesos = new List<Rigidbody>();
        // maniquí
        Transform mPiernaI, mPiernaD, mBrazoI, mBrazoD; float mFase;

        // Bandos con uniforme propio (Assets/TEL/Humanos → Resources/Personajes/<bando>.prefab, paso 4 del menú)
        public static readonly Dictionary<string, string> NOMBRES = new Dictionary<string, string>
        {
            ["Ejercito"] = "Soldado del Ejército Nacional", ["Policia"] = "Policía Nacional", ["GOES"] = "GOES (Policía)", ["FuerzaAerea"] = "Fuerza Aérea",
            ["FARC"] = "Guerrillero de las FARC-EP", ["ELN"] = "Guerrillero del ELN", ["EPL"] = "Guerrillero del EPL", ["AUC"] = "Paramilitar (AUC)",
            ["Sicario"] = "Sicario", ["Civil"] = "Civil"
        };
        static readonly Dictionary<string, Color> COLOR = new Dictionary<string, Color>
        {
            ["Ejercito"] = new Color(0.33f, 0.38f, 0.26f), ["Policia"] = new Color(0.29f, 0.36f, 0.23f), ["GOES"] = new Color(0.12f, 0.12f, 0.13f), ["FuerzaAerea"] = new Color(0.34f, 0.39f, 0.47f),
            ["FARC"] = new Color(0.3f, 0.34f, 0.2f), ["ELN"] = new Color(0.35f, 0.33f, 0.22f), ["EPL"] = new Color(0.35f, 0.37f, 0.24f), ["AUC"] = new Color(0.3f, 0.3f, 0.24f),
            ["Sicario"] = new Color(0.25f, 0.3f, 0.45f), ["Civil"] = new Color(0.75f, 0.7f, 0.6f)
        };
        public string bando = "Civil"; public string NombreBando => NOMBRES.TryGetValue(bando, out var n) ? n : bando;
        // Qué uniforme lleva cada facción del juego. Las guerrillas cambian según la región (ELN en Arauca, Cesar, Chocó, sur de Bolívar;
        // EPL en Córdoba y el Catatumbo); en las ciudades la Fuerza Pública es sobre todo Policía y GOES.
        public static string Variante(string faccion, bool delJugador = false)
        {
            var n = Juego.I ? Juego.I.nivelActual : null; string dept = n != null ? Datos.Codigo(n.id) : ""; bool ciudad = n != null && n.bioma == "ciudad";
            // los compañeros del jugador visten como el bando que él eligió (si es del mismo lado)
            if (delJugador && Juego.I && !string.IsNullOrEmpty(Juego.I.P.bando))
            {
                string pb = Juego.I.P.bando; bool legal = pb == "Ejercito" || pb == "Policia" || pb == "GOES" || pb == "FuerzaAerea";
                bool ladoLegal = faccion == "FuerzaNacional" || faccion == "Ejercito" || faccion == "Policia" || faccion == "FuerzaAerea";
                if (legal == ladoLegal) return pb == "FuerzaAerea" && Random.value < 0.5f ? "Ejercito" : pb;
            }
            switch (faccion)
            {
                case "FuerzaNacional": case "Ejercito":
                    if (delJugador || !ciudad) return Random.value < 0.15f && !delJugador ? "Policia" : "Ejercito";
                    float r = Random.value; return r < 0.5f ? "Policia" : r < 0.8f ? "GOES" : "Ejercito";
                case "Policia": return Random.value < 0.25f ? "GOES" : "Policia";
                case "FuerzaAerea": return "FuerzaAerea";
                case "FrenteAmazonico": case "Guerrilla":
                    if (delJugador) return "FARC";
                    if (dept == "ARA" || dept == "CES" || dept == "CHO" || dept == "BOL" || dept == "NAR") return Random.value < 0.8f ? "ELN" : "FARC";
                    if (dept == "COR") return Random.value < 0.7f ? "EPL" : "FARC";
                    if (dept == "NSA") { float g = Random.value; return g < 0.45f ? "ELN" : g < 0.8f ? "EPL" : "FARC"; }
                    return Random.value < 0.9f ? "FARC" : "ELN";
                case "Halcones": case "Paramilitares": case "AUC": return "AUC";
                case "CartelDelNorte": return "Sicario";
                default: return NOMBRES.ContainsKey(faccion ?? "") ? faccion : "Civil";
            }
        }

        public static Personaje Crear(Transform padre, string faccion, bool mujer = false, string variante = null, bool delJugador = false)
        {
            string k = variante ?? Variante(faccion, delJugador);
            GameObject pf = null;
            if (mujer) pf = Resources.Load<GameObject>("Personajes/" + k + "_Mujer"); bool esMujer = pf != null;
            if (!pf) pf = Resources.Load<GameObject>("Personajes/" + k);
            GameObject go; bool real = pf != null;
            if (real) go = Instantiate(pf, padre);
            else go = Maniqui(k);
            go.transform.SetParent(padre, false); go.transform.localPosition = Vector3.zero; go.transform.localRotation = Quaternion.identity;
            var p = go.GetComponent<Personaje>(); if (!p) p = go.AddComponent<Personaje>(); p.raiz = padre; p.bando = k; p.mujer = esMujer; p.Preparar(); if (real) p.Variar(); return p;
        }
        // Cada persona distinta: tono de piel, y en civiles el color de la camisa y el pantalón
        static readonly Color[] PIEL = { new Color(1f, 0.95f, 0.9f), new Color(0.9f, 0.78f, 0.68f), new Color(0.8f, 0.64f, 0.53f), new Color(0.62f, 0.47f, 0.38f), new Color(0.46f, 0.34f, 0.28f) };
        static readonly Color[] CAMISAS = { new Color(1, 1, 1), new Color(0.75f, 0.85f, 1f), new Color(1f, 0.75f, 0.7f), new Color(0.8f, 1f, 0.75f), new Color(1f, 0.95f, 0.6f), new Color(0.7f, 0.7f, 0.75f) };
        public static Color ColorPiel(int tono) => PIEL[Mathf.Clamp(tono + 1, 0, PIEL.Length - 1)];
        // tono de piel fijo (el del jugador): 0 claro … 3 oscuro
        public void PonerPiel(int tono)
        {
            var bloque = new MaterialPropertyBlock(); Color piel = PIEL[Mathf.Clamp(tono + 1, 0, PIEL.Length - 1)];
            foreach (var r in GetComponentsInChildren<Renderer>()) { var n = r.gameObject.name; if (!n.StartsWith("Wolf3D_Body") && !n.StartsWith("Wolf3D_Head")) continue; r.GetPropertyBlock(bloque); bloque.SetColor("_BaseColor", piel); r.SetPropertyBlock(bloque); }
        }
        void Formas(Dictionary<string, float> f)
        {
            foreach (var sk in GetComponentsInChildren<SkinnedMeshRenderer>(true))
            {
                var m = sk.sharedMesh; if (!m) continue;
                for (int i = 0; i < m.blendShapeCount; i++) { string n = m.GetBlendShapeName(i); n = n.Substring(n.LastIndexOf('.') + 1); if (f.TryGetValue(n, out var w)) sk.SetBlendShapeWeight(i, w * 100); }
            }
        }
        void Variar()
        {
            var bloque = new MaterialPropertyBlock(); Color piel = PIEL[Random.Range(0, PIEL.Length)];
            // cara propia: los hombres con barba de tres días, bigote o afeitados; las mujeres con o sin maquillaje
            // 6 caras por género: H 0 barba de tres días, 1 bigote, 2 afeitado, 3 barba cerrada, 4 candado y cicatriz, 5 mayor con canas
            //                     M 0 natural, 1 delineado, 2 labios rojos, 3 pecas, 4 mayor, 5 lunar y labios vino
            int ic = Random.Range(0, 6); bool mayor = mujer ? ic == 4 : ic == 5;
            var cara = Resources.Load<Material>("Personajes/Materiales/Cara_" + (mujer ? "M" : "H") + ic);
            if (!cara) cara = Resources.Load<Material>("Personajes/Materiales/Cara_" + (mujer ? "M" : "H") + (ic % 3));
            bool sinBarba = ic == 2 || ic == 3 || ic == 4 || Random.value < 0.25f; // el bigote de malla solo en algunos
            // color del pelo (negro, castaño, castaño claro, rojizo teñido; canoso si es mayor)
            Color[] pelos = { new Color(0.55f, 0.55f, 0.55f), new Color(0.85f, 0.7f, 0.6f), new Color(1.1f, 0.9f, 0.75f), new Color(1.1f, 0.65f, 0.5f) };
            Color pelo = mayor ? new Color(1.6f, 1.6f, 1.6f) : pelos[Random.Range(0, mujer ? 4 : 2)];
            // peinado de cada mujer: trenza, cola de caballo, moño o melena (con casco o sombrero no hay moño)
            bool cubierta = false; foreach (var r in GetComponentsInChildren<Renderer>()) { var nn = r.gameObject.name; if (r.enabled && (nn.StartsWith("acc_casco") || nn.StartsWith("acc_boonie") || nn.StartsWith("acc_sombrero") || nn.StartsWith("acc_gorra"))) cubierta = true; }
            string[] peinados = cubierta ? new[] { "acc_trenza", "acc_peinado_cola", "acc_peinado_melena" } : new[] { "acc_trenza", "acc_peinado_cola", "acc_peinado_mono", "acc_peinado_melena" };
            string peinado = peinados[Random.Range(0, peinados.Length)];
            bool hayPeinados = false; foreach (var r in GetComponentsInChildren<Renderer>()) if (r.gameObject.name.StartsWith("acc_peinado_")) hayPeinados = true; if (!hayPeinados) peinado = "acc_trenza";
            // estatura y tamaño de cabeza un poco distintos en cada persona
            // la forma de la cara también cambia: origen, nariz, mandíbula, edad y contextura (formas de tools/humanos)
            var formas = new Dictionary<string, float>(); string[] origen = { "afro", "indigena", "europeo" }; formas[origen[Random.Range(0, 3)]] = Random.Range(0.1f, 0.85f);
            formas[Random.value < 0.5f ? "lleno" : "flaco"] = Random.Range(0f, 0.7f); formas["nariz"] = Random.value < 0.4f ? Random.Range(0.2f, 0.8f) : 0; formas["mandibula"] = mujer ? 0 : Random.Range(0f, 0.8f); formas["mayor"] = mayor ? 0.9f : Random.Range(0f, 0.25f);
            Formas(formas);
            transform.localScale *= Random.Range(0.96f, 1.05f); if (cabeza) { escalaCabeza = Random.Range(0.96f, 1.04f); cabeza.localScale = Vector3.one * escalaCabeza; }
            foreach (var r in GetComponentsInChildren<Renderer>())
            {
                string n = r.gameObject.name; Color? c = null;
                if (n == "acc_trenza" || n.StartsWith("acc_peinado_")) { if (n != peinado) { r.enabled = false; continue; } c = pelo; }
                else if (n.StartsWith("acc_pelo")) c = pelo;
                if (n.StartsWith("Wolf3D_Head") && cara) r.sharedMaterial = cara;
                if (n.StartsWith("Wolf3D_Beard") && (mujer || sinBarba)) { r.enabled = false; continue; }
                if (n.StartsWith("Wolf3D_Body") || n.StartsWith("Wolf3D_Head")) c = piel;
                else if (bando == "Civil" && n.StartsWith("Wolf3D_Outfit_Top")) c = CAMISAS[Random.Range(0, CAMISAS.Length)];
                else if (bando == "Sicario" && n.StartsWith("Wolf3D_Outfit_Top")) c = Color.HSVToRGB(Random.value, 0.5f, 1f);
                if (c == null) continue;
                r.GetPropertyBlock(bloque); bloque.SetColor("_BaseColor", c.Value); r.SetPropertyBlock(bloque);
            }
        }
        void Preparar()
        {
            anim = GetComponentInChildren<Animator>();
            exacto = CuerpoExacto.Para(anim ? anim.transform : transform, mujer); humanoide = exacto != null || anim && anim.isHuman && anim.avatar;
            if (exacto != null)
            {
                // el cuerpo lo mueve CuerpoExacto: el Animator de Unity se apaga (torcía la cadera y además gastaba procesador)
                if (anim) anim.enabled = false; mallas = GetComponentsInChildren<SkinnedMeshRenderer>(true); exacto.normalSuelo = NormalSuelo;
                manoD = exacto.Hueso("RightHand"); manoI = exacto.Hueso("LeftHand"); hombroD = exacto.Hueso("RightArm"); cabeza = exacto.Hueso("Head"); pecho = exacto.Hueso("Spine2");
            }
            else if (humanoide)
            {
                anim.applyRootMotion = false; anim.cullingMode = AnimatorCullingMode.CullUpdateTransforms;
                manoD = anim.GetBoneTransform(HumanBodyBones.RightHand); manoI = anim.GetBoneTransform(HumanBodyBones.LeftHand);
                hombroD = anim.GetBoneTransform(HumanBodyBones.RightUpperArm); cabeza = anim.GetBoneTransform(HumanBodyBones.Head); pecho = anim.GetBoneTransform(HumanBodyBones.Chest); if (!pecho) pecho = anim.GetBoneTransform(HumanBodyBones.Spine);
            }
            else
            {
                cabeza = transform.Find("Cabeza"); pecho = transform.Find("Torso"); hombroD = transform.Find("HombroD");
                mPiernaI = transform.Find("PiernaI"); mPiernaD = transform.Find("PiernaD"); mBrazoI = transform.Find("BrazoI"); mBrazoD = transform.Find("BrazoD");
            }
            foreach (var r in GetComponentsInChildren<Renderer>()) { bool menudo = r.name.StartsWith("acc_") && !(r is SkinnedMeshRenderer) && r.bounds.size.magnitude < 0.3f; r.shadowCastingMode = menudo ? UnityEngine.Rendering.ShadowCastingMode.Off : UnityEngine.Rendering.ShadowCastingMode.On; }
            // los límites del cuerpo animado se agrandan: así la cámara no lo descarta por error mientras el arma sigue visible
            foreach (var sm in GetComponentsInChildren<SkinnedMeshRenderer>()) { var bb = sm.localBounds; bb.Expand(new Vector3(1.2f, 1.2f, 1.2f)); sm.localBounds = bb; sm.updateWhenOffscreen = false; }
        }
        public Transform Cabeza => cabeza ? cabeza : transform;
        public float AlturaCabeza => cabeza ? cabeza.position.y - transform.position.y : 1.65f;

        public void SetArma(string id)
        {
            if (arma) Destroy(arma); arma = null; armaId = id; armado = !string.IsNullOrEmpty(id);
            if (!armado) return;
            arma = ArmaModelo.Crear(id); arma.transform.SetParent(transform, false); boca = arma.transform.Find("Boca"); guardamanos = arma.transform.Find("Guardamanos");
            agarre = id == "machete" ? Agarre.Machete : id == "beretta92" ? Agarre.Pistola : id == "rpg7" ? Agarre.Lanzacohetes : Agarre.Fusil; orden.guarda = guardamanos ? guardamanos.localPosition : new Vector3(0, 0.02f, 0.3f); if (id == "mini_uzi") orden.guarda = new Vector3(0, 0.03f, 0.125f); // la mano va pegada al cajón, no debajo en el aire
            orden.culata = 0.2f;
            foreach (var mf in arma.GetComponentsInChildren<MeshFilter>()) if (mf.sharedMesh) { var bo = mf.sharedMesh.bounds; for (int i = 0; i < 8; i++) { var q = arma.transform.InverseTransformPoint(mf.transform.TransformPoint(bo.center + Vector3.Scale(bo.extents, new Vector3((i & 1) * 2 - 1, (i & 2) - 1, (i & 4) / 2 - 1)))); orden.culata = Mathf.Clamp(-q.z, orden.culata, 0.45f); } }
            if (primeraPersona) foreach (var r in arma.GetComponentsInChildren<Renderer>()) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
        }

        // ------------------------------------------------------------------ animación
        void Update()
        {
            if (muerto) return;
            if (humanoide)
            {
                if (sentado)
                {
                    if (exacto == null) { anim.SetFloat("Velocidad", 0); anim.SetFloat("Ritmo", 1); anim.SetBool("Sentado", true); anim.SetBool("Agachado", false); anim.SetBool("Armado", false); anim.SetBool("Herido", false); }
                    transform.localRotation = Quaternion.identity; posAnterior = raiz ? raiz.position : transform.position; velSuave = Vector3.zero; velocidad = 0;
                    flinch = 0; return;
                }
                // velocidad con signo: hacia atrás camina de espaldas; de lado, la cadera gira hacia donde va y el torso sigue apuntando
                var b = raiz ? raiz : transform.parent; Vector3 pr = b ? b.position : transform.position;
                if (Time.deltaTime > 0) { var v = (pr - posAnterior) / Time.deltaTime; v.y = 0; if (v.sqrMagnitude > 100) v = Vector3.zero; velSuave = Vector3.Lerp(velSuave, v, 1 - Mathf.Exp(-9 * Time.deltaTime)); }
                posAnterior = pr;
                Vector3 loc = b ? b.InverseTransformDirection(velSuave) : velSuave; float rap = loc.magnitude;
                float signo = rap > 0.3f && loc.z < -0.35f * rap ? -1 : 1;
                float giro = rap > 0.4f ? Mathf.Clamp(Mathf.Atan2(loc.x, Mathf.Abs(loc.z) + 0.01f) * Mathf.Rad2Deg * signo, -50, 50) : 0;
                transform.localRotation = Quaternion.Slerp(transform.localRotation, Quaternion.Euler(0, giro, 0), Time.deltaTime * 8);
                velocidad = rap;
                // la zancada sale de la captura de movimiento; el ritmo se ajusta para que el pie apoyado no patine
                float tope = agachado ? 0.94f : signo < 0 ? 1.76f : 4.5f, minimo = agachado ? 0.6f : signo < 0 ? 0.64f : 1.3f, zan = rap < 0.2f ? 0 : Mathf.Clamp(rap, minimo, tope);
                float ritmo = zan > 0 ? Mathf.Clamp(rap / zan, 0.55f, signo < 0 ? 1.9f : agachado ? 1.7f : 1.4f) : 1;
                if (apuntando) tApunta = Time.time; bool alHombro = (apuntando || Time.time - tApunta < 0.9f) && !(rap > 5.6f); // entre ráfaga y ráfaga el arma sigue al hombro
                porte = Mathf.MoveTowards(porte, alHombro ? 1 : 0, Time.deltaTime * (apuntando ? 5.5f : 2.2f)); orden.vel = nadando ? 0 : zan * signo; orden.ritmo = ritmo; avance = Mathf.MoveTowards(avance, signo > 0 ? Mathf.Clamp01((rap - 0.25f) / 0.9f) : 0, Time.deltaTime * 2.2f);
                if (exacto != null) { flinch = Mathf.MoveTowards(flinch, 0, Time.deltaTime * 4); return; }
                anim.SetFloat("Velocidad", zan * signo, 0.13f, Time.deltaTime); anim.SetFloat("Ritmo", ritmo, 0.1f, Time.deltaTime); anim.SetBool("Sentado", false);
                // sin nadie a quien apuntar el fusil baja y queda cruzado al pecho; se levanta en un instante al ver al enemigo
                anim.SetBool("Agachado", agachado); anim.SetBool("Armado", armado && armaId != "machete"); anim.SetBool("Herido", herido);
            }
            else Maniquiar();
            flinch = Mathf.MoveTowards(flinch, 0, Time.deltaTime * 4);
        }
        // El arma se ubica entre el hombro y el blanco; las manos se pegan a ella con IK; la cabeza mira al blanco.
        void OnAnimatorIK(int capa)
        {
            if (!humanoide || muerto) return;
            if (sentado) { anim.SetIKPositionWeight(AvatarIKGoal.LeftHand, 0); anim.SetIKPositionWeight(AvatarIKGoal.RightHand, 0); anim.SetLookAtWeight(0.3f); return; }
            Vector3 dir = (objetivoMirada - (cabeza ? cabeza.position : transform.position + Vector3.up * 1.6f)); if (dir.sqrMagnitude < 0.01f) dir = transform.forward;
            dir.Normalize();
            float pt = Mathf.SmoothStep(0, 1, porte); anim.SetLookAtWeight(herido ? 0.3f : 1f, armado ? Mathf.Lerp(0.12f, 0.75f, pt) : 0.15f, 0.8f, 1f, 0.6f); anim.SetLookAtPosition(objetivoMirada);
            if (!arma || armaId == "machete" || herido) { anim.SetIKPositionWeight(AvatarIKGoal.LeftHand, 0); anim.SetIKPositionWeight(AvatarIKGoal.RightHand, 0); return; }
            Vector3 hom = anim.GetBoneTransform(HumanBodyBones.RightUpperArm).position; bool pistola = armaId == "beretta92"; var pe = pecho ? pecho : transform;
            Quaternion rotA = Quaternion.LookRotation(dir, Vector3.up); Vector3 posA = hom + rotA * new Vector3(-0.06f, -0.08f, pistola ? 0.42f : 0.18f);
            // porte bajo: el arma cruzada, con el cañón hacia abajo y a la izquierda, y se mueve con el pecho al caminar
            Quaternion rotB = Quaternion.LookRotation(transform.TransformDirection(pistola ? new Vector3(-0.1f, -0.85f, 0.6f) : new Vector3(-0.62f, -0.52f, 0.6f)), Vector3.up); Vector3 posB = pe.position + transform.TransformDirection(pistola ? new Vector3(0.1f, -0.2f, 0.3f) : new Vector3(0.12f, -0.1f, 0.24f));
            Quaternion rot = Quaternion.Slerp(rotB, rotA, pt); Vector3 pos = Vector3.Lerp(posB, posA, pt) + flinchDir * flinch * 0.06f;
            arma.transform.SetPositionAndRotation(pos, rot);
            anim.SetIKPosition(AvatarIKGoal.RightHand, pos); anim.SetIKRotation(AvatarIKGoal.RightHand, rot * Quaternion.Euler(0, 0, -90));
            anim.SetIKPositionWeight(AvatarIKGoal.RightHand, 1); anim.SetIKRotationWeight(AvatarIKGoal.RightHand, 0.8f);
            if (guardamanos) { anim.SetIKPosition(AvatarIKGoal.LeftHand, guardamanos.position); anim.SetIKRotation(AvatarIKGoal.LeftHand, rot * Quaternion.Euler(0, 0, 90)); anim.SetIKPositionWeight(AvatarIKGoal.LeftHand, 1); anim.SetIKRotationWeight(AvatarIKGoal.LeftHand, 0.6f); }
        }
        void LateUpdate()
        {
            if (muerto) return;
            if (exacto != null) { Mover(); return; } if (humanoide) return;
            if (arma) { Vector3 dir = (objetivoMirada - transform.position - Vector3.up * 1.4f).normalized; if (dir.sqrMagnitude < 0.01f) dir = transform.forward; arma.transform.SetPositionAndRotation(transform.position + transform.rotation * new Vector3(0.18f, 1.35f, 0.25f), Quaternion.LookRotation(dir)); }
        }
        void Mover()
        {
            aire = Mathf.MoveTowards(aire, enAire && !sentado ? 1 : 0, Time.deltaTime * (enAire ? 7 : 5)); acumulado += Time.deltaTime;
            // lejos se mueve cada 2 o 3 cuadros, y si nadie lo ve (ni su sombra) no gasta nada
            var cam = Camera.main; float d2 = cam ? (cam.transform.position - transform.position).sqrMagnitude : 0; int cada = d2 > 80 * 80 ? 3 : d2 > 45 * 45 ? 2 : 1; if (cada > 1 && (Time.frameCount + GetInstanceID()) % cada != 0) return;
            if (d2 > 12 * 12 && acumulado < 0.5f) { bool ve = false; foreach (var m in mallas) if (m && m.isVisible) { ve = true; break; } if (!ve) return; }
            orden.postura = sentado ? Postura.Sentado : agachado || herido ? Postura.Agachado : armado && agarre != Agarre.Machete ? Postura.Armado : Postura.Desarmado; if (sentado) { orden.vel = 0; orden.ritmo = 1; }
            bool con = arma && armado && !sentado; orden.arma = con ? arma.transform : null; orden.agarre = con ? agarre : Agarre.Nada; orden.aire = aire; orden.porte = herido ? 0 : porte; orden.golpe = flinch; orden.golpeDir = flinchDir; orden.mira = objetivoMirada; orden.mirar = !con; nado = Mathf.MoveTowards(nado, nadando ? 1 : 0, acumulado * 3); orden.nado = nado; orden.avance = avance; orden.cabeceo = buceo; orden.espalda = nadando && arma ? arma.transform : null;
            if (nadando) { orden.postura = Postura.Desarmado; orden.arma = null; orden.agarre = Agarre.Nada; orden.aire = 0; orden.mirar = true; }
            var ter = Terrain.activeTerrain; exacto.alturaSuelo = d2 < 35 * 35 && ter && !enAire && Mathf.Abs(ter.SampleHeight(transform.position) + ter.transform.position.y - transform.position.y) < 0.3f ? AlturaSuelo : (System.Func<Vector3, float>)null;
            exacto.Actualizar(Mathf.Min(acumulado, 0.15f), orden); acumulado = 0;
        }
        static readonly System.Func<Vector3, float> AlturaSuelo = p => { var t = Terrain.activeTerrain; return t ? t.SampleHeight(p) + t.transform.position.y : p.y; };
        static readonly System.Func<Vector3, Vector3> NormalSuelo = p => { var t = Terrain.activeTerrain; if (!t) return Vector3.up; var q = p - t.transform.position; var s = t.terrainData.size; return t.terrainData.GetInterpolatedNormal(q.x / s.x, q.z / s.z); };
        Transform HuesoDe(HumanBodyBones b)
        {
            if (exacto == null) return anim.GetBoneTransform(b);
            switch (b)
            {
                case HumanBodyBones.Hips: return exacto.Hueso("Hips"); case HumanBodyBones.Spine: return exacto.Hueso("Spine1"); case HumanBodyBones.Head: return exacto.Hueso("Head");
                case HumanBodyBones.LeftUpperArm: return exacto.Hueso("LeftArm"); case HumanBodyBones.LeftLowerArm: return exacto.Hueso("LeftForeArm"); case HumanBodyBones.RightUpperArm: return exacto.Hueso("RightArm"); case HumanBodyBones.RightLowerArm: return exacto.Hueso("RightForeArm");
                case HumanBodyBones.LeftUpperLeg: return exacto.Hueso("LeftUpLeg"); case HumanBodyBones.LeftLowerLeg: return exacto.Hueso("LeftLeg"); case HumanBodyBones.RightUpperLeg: return exacto.Hueso("RightUpLeg"); case HumanBodyBones.RightLowerLeg: return exacto.Hueso("RightLeg");
            }
            return null;
        }
        // ------------------------------------------------------------------ golpes, sangre y muerte
        public void Impacto(Vector3 punto, Vector3 dir)
        {
            flinch = 1; flinchDir = dir; Efectos.Sangre(punto, -dir);
            if (Random.value < 0.6f) Efectos.Mancha(punto + dir * Random.Range(0.6f, 1.5f), 0.5f);
        }
        public void Morir(Vector3 punto, Vector3 fuerza)
        {
            if (muerto) return; muerto = true;
            if (arma) { arma.transform.SetParent(null, true); var rb = arma.AddComponent<Rigidbody>(); rb.mass = 3; arma.AddComponent<BoxCollider>().size = new Vector3(0.06f, 0.1f, 0.6f); rb.AddForce(fuerza * 0.05f, ForceMode.Impulse); }
            if (humanoide && huesos.Count == 0) CrearRagdoll(); // los 11 cuerpos físicos se crean solo al caer (antes se movían en cada cuadro en las 40 personas)
            if (humanoide && huesos.Count > 0)
            {
                if (anim) anim.enabled = false;
                Rigidbody masCerca = huesos[0]; float md = 1e9f;
                foreach (var b in huesos) { b.isKinematic = false; b.linearVelocity = Vector3.zero; var c = b.GetComponent<Collider>(); if (c) c.enabled = true; float d = (b.position - punto).sqrMagnitude; if (d < md) { md = d; masCerca = b; } }
                masCerca.AddForceAtPosition(fuerza, punto, ForceMode.Impulse);
            }
            else // maniquí: caída simple
            {
                var rb = gameObject.AddComponent<Rigidbody>(); rb.mass = 70; var cc = gameObject.AddComponent<CapsuleCollider>(); cc.center = Vector3.up * 0.9f; cc.height = 1.8f; cc.radius = 0.25f;
                rb.AddForceAtPosition(fuerza * 3, transform.position + Vector3.up * 1.4f, ForceMode.Impulse);
            }
            StartCoroutine(Charco());
        }
        System.Collections.IEnumerator Charco()
        {
            yield return new WaitForSeconds(1.6f);
            Vector3 p = (pecho ? pecho.position : transform.position); Efectos.Charco(p);
        }
        void CrearRagdoll()
        {
            // Huesos principales con colisiones y articulaciones; quedan quietos (cinemáticos) hasta la muerte
            var defs = new (HumanBodyBones b, HumanBodyBones padre, float radio, int forma)[] {
                (HumanBodyBones.Hips, HumanBodyBones.LastBone, 0.16f, 0), (HumanBodyBones.Spine, HumanBodyBones.Hips, 0.15f, 0), (HumanBodyBones.Head, HumanBodyBones.Spine, 0.11f, 2),
                (HumanBodyBones.LeftUpperArm, HumanBodyBones.Spine, 0.05f, 1), (HumanBodyBones.LeftLowerArm, HumanBodyBones.LeftUpperArm, 0.04f, 1),
                (HumanBodyBones.RightUpperArm, HumanBodyBones.Spine, 0.05f, 1), (HumanBodyBones.RightLowerArm, HumanBodyBones.RightUpperArm, 0.04f, 1),
                (HumanBodyBones.LeftUpperLeg, HumanBodyBones.Hips, 0.08f, 1), (HumanBodyBones.LeftLowerLeg, HumanBodyBones.LeftUpperLeg, 0.06f, 1),
                (HumanBodyBones.RightUpperLeg, HumanBodyBones.Hips, 0.08f, 1), (HumanBodyBones.RightLowerLeg, HumanBodyBones.RightUpperLeg, 0.06f, 1) };
            var mapa = new Dictionary<HumanBodyBones, Rigidbody>();
            foreach (var d in defs)
            {
                var t = HuesoDe(d.b); if (!t) continue;
                var rb = t.gameObject.AddComponent<Rigidbody>(); rb.isKinematic = true; rb.mass = d.b == HumanBodyBones.Hips || d.b == HumanBodyBones.Spine ? 12 : d.b == HumanBodyBones.Head ? 5 : 3; rb.interpolation = RigidbodyInterpolation.Interpolate;
                Transform hijo = t.childCount > 0 ? t.GetChild(0) : null; float largo = hijo ? Vector3.Distance(t.position, hijo.position) : 0.25f;
                Collider col;
                if (d.forma == 2) { var s = t.gameObject.AddComponent<SphereCollider>(); s.radius = d.radio / t.lossyScale.x; s.center = t.InverseTransformPoint(t.position + Vector3.up * 0.08f); col = s; }
                else if (d.forma == 0) { var bx = t.gameObject.AddComponent<BoxCollider>(); bx.size = new Vector3(d.radio * 2.2f, Mathf.Max(0.18f, largo), d.radio * 1.4f) / t.lossyScale.x; bx.center = hijo ? t.InverseTransformPoint((t.position + hijo.position) / 2) : Vector3.zero; col = bx; }
                else { var cp = t.gameObject.AddComponent<CapsuleCollider>(); cp.radius = d.radio / t.lossyScale.x; cp.height = (largo + d.radio) / t.lossyScale.x; cp.direction = 1; if (hijo) { cp.center = t.InverseTransformPoint((t.position + hijo.position) / 2); var ld = t.InverseTransformDirection(hijo.position - t.position); float ax = Mathf.Abs(ld.x), ay = Mathf.Abs(ld.y), az = Mathf.Abs(ld.z); cp.direction = ax > ay && ax > az ? 0 : ay > az ? 1 : 2; } col = cp; }
                col.enabled = false; mapa[d.b] = rb; huesos.Add(rb);
                if (d.padre != HumanBodyBones.LastBone && mapa.TryGetValue(d.padre, out var pr))
                { var j = t.gameObject.AddComponent<CharacterJoint>(); j.connectedBody = pr; j.enableProjection = true; var l = j.lowTwistLimit; l.limit = -40; j.lowTwistLimit = l; var h = j.highTwistLimit; h.limit = 40; j.highTwistLimit = h; var s1 = j.swing1Limit; s1.limit = 45; j.swing1Limit = s1; }
            }
        }
        // ------------------------------------------------------------------ maniquí (sin personajes importados)
        static Material MatColor(Color c) { var m = new Material(Sombreadores.Lit); m.color = c; m.SetFloat("_Smoothness", 0.25f); return m; }
        static GameObject Maniqui(string k)
        {
            var root = new GameObject("Maniqui_" + k); var ropa = MatColor(COLOR.TryGetValue(k, out var c) ? c : Color.gray); var piel = MatColor(new Color(0.55f, 0.38f, 0.27f)); var bota = MatColor(new Color(0.1f, 0.08f, 0.06f));
            GameObject P(string n, PrimitiveType t, Vector3 pos, Vector3 esc, Material m, Transform pa = null) { var g = GameObject.CreatePrimitive(t); g.name = n; Destroy(g.GetComponent<Collider>()); g.transform.SetParent(pa ? pa : root.transform, false); g.transform.localPosition = pos; g.transform.localScale = esc; g.GetComponent<Renderer>().sharedMaterial = m; return g; }
            P("Torso", PrimitiveType.Capsule, new Vector3(0, 1.22f, 0), new Vector3(0.42f, 0.38f, 0.26f), ropa);
            P("Cabeza", PrimitiveType.Sphere, new Vector3(0, 1.66f, 0), new Vector3(0.21f, 0.25f, 0.23f), piel);
            foreach (var (n, x) in new[] { ("PiernaI", -0.11f), ("PiernaD", 0.11f) }) { var pv = new GameObject(n).transform; pv.SetParent(root.transform, false); pv.localPosition = new Vector3(x, 0.92f, 0); P("muslo", PrimitiveType.Capsule, new Vector3(0, -0.44f, 0), new Vector3(0.15f, 0.45f, 0.15f), ropa, pv); P("bota", PrimitiveType.Cube, new Vector3(0, -0.88f, 0.05f), new Vector3(0.12f, 0.12f, 0.26f), bota, pv); }
            foreach (var (n, x) in new[] { ("BrazoI", -0.27f), ("BrazoD", 0.27f) }) { var pv = new GameObject(n).transform; pv.SetParent(root.transform, false); pv.localPosition = new Vector3(x, 1.45f, 0); P("brazo", PrimitiveType.Capsule, new Vector3(0, -0.3f, 0), new Vector3(0.11f, 0.32f, 0.11f), ropa, pv); P("mano", PrimitiveType.Sphere, new Vector3(0, -0.64f, 0), new Vector3(0.09f, 0.09f, 0.09f), piel, pv); }
            var hb = new GameObject("HombroD").transform; hb.SetParent(root.transform, false); hb.localPosition = new Vector3(0.2f, 1.42f, 0);
            return root;
        }
        void Maniquiar()
        {
            if (!mPiernaI) return; mFase += Time.deltaTime * velocidad * 2.2f; float a = Mathf.Sin(mFase) * Mathf.Min(1, velocidad / 4) * 35;
            mPiernaI.localEulerAngles = new Vector3(a, 0, 0); mPiernaD.localEulerAngles = new Vector3(-a, 0, 0);
            float brazo = armado ? -75 : 0; mBrazoI.localEulerAngles = new Vector3(brazo - (armado ? 0 : a), armado ? 25 : 0, 0); mBrazoD.localEulerAngles = new Vector3(brazo + (armado ? 0 : a), armado ? -10 : 0, 0);
            transform.localPosition = new Vector3(0, agachado ? -0.35f : herido ? -0.7f : 0, 0);
        }
        float escalaCabeza = 1, porte = 1, tApunta = -9; // porte: 1 arma al hombro, 0 arma baja
        public void OcultarCabeza(bool ocultar) { if (cabeza) cabeza.localScale = ocultar ? Vector3.one * 0.001f : Vector3.one * escalaCabeza; }
    }
}
