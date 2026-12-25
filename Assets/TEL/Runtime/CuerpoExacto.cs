// Mueve el cuerpo completo de cada persona con la captura de movimiento original (Resources/Datos/cuerpo.bytes, hecho por
// tools/humanos/cuerpo.py), sin la conversión humanoide de Unity, que torcía la cadera y enderezaba las rodillas.
// Encima de la captura: el torso apunta, el fusil se apoya en el hombro, las dos manos lo agarran, la cabeza mira al blanco
// y los pies se acomodan a la pendiente del terreno. Solo usa matemáticas: se puede probar fuera de Unity.
using System.Collections.Generic;
using System.IO;
using UnityEngine;

namespace TEL
{
    public enum Postura { Armado, Desarmado, Agachado, Sentado }
    public enum Agarre { Nada, Fusil, Pistola, Machete, Lanzacohetes }
    public struct Orden
    {
        public Postura postura; public float vel, ritmo, aire, porte, golpe; public Vector3 golpeDir, mira; public bool mirar;
        public float nado, avance, cabeceo; public Transform espalda; // nado: 0 en tierra, 1 en el agua; avance: 0 flotando de pie, 1 nadando estirado; cabeceo: grados hacia el fondo; espalda: arma colgada
        public Transform arma; public Agarre agarre; public Vector3 guarda; public float culata; // guarda: guardamanos en el arma; culata: distancia de la empuñadura al final de la culata
    }
    public class CuerpoExacto
    {
        const int N = 22, D = 30, HIPS = 0, SP = 1, SP1 = 2, SP2 = 3, CUELLO = 4, CABEZA = 5, HI = 6, BI = 7, AI = 8, MI = 9, HD = 10, BD = 11, AD = 12, MD = 13, PI = 14, RI = 15, TI = 16, PD = 18, RD = 19, TD = 20;
        static readonly string[] NOMBRES = { "Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "RightShoulder", "RightArm", "RightForeArm", "RightHand", "LeftUpLeg", "LeftLeg", "LeftFoot", "LeftToeBase", "RightUpLeg", "RightLeg", "RightFoot", "RightToeBase" };
        static readonly string[] DEDO = { "Thumb", "Index", "Middle", "Ring", "Pinky" };
        class Mov { public float vel, dur; public int n; public Vector3[] cad; public Quaternion[] q; }
        class Datos_ { public Quaternion[] reposo = new Quaternion[N + D], dedos = new Quaternion[D]; public Vector3 cadera; public Dictionary<string, Mov> movs = new Dictionary<string, Mov>(); public Mov[][] arbol; public Mov salto; }
        static Datos_[] datos; static bool leido, aviso;

        public static void Leer(byte[] b)
        {
            leido = true; var c = new Datos_[2];
            using (var r = new BinaryReader(new MemoryStream(b)))
                for (int k = 0; k < 2; k++)
                {
                    Quaternion Q() => new Quaternion(r.ReadSingle(), r.ReadSingle(), r.ReadSingle(), r.ReadSingle()); Vector3 V() => new Vector3(r.ReadSingle(), r.ReadSingle(), r.ReadSingle());
                    var u = c[k] = new Datos_(); for (int i = 0; i < N + D; i++) u.reposo[i] = Q(); u.cadera = V(); for (int i = 0; i < D; i++) u.dedos[i] = Q(); int nm = r.ReadByte();
                    for (int m = 0; m < nm; m++)
                    {
                        string nom = r.ReadString(); var v = new Mov { vel = r.ReadSingle(), dur = r.ReadSingle(), n = r.ReadByte() }; v.cad = new Vector3[v.n]; v.q = new Quaternion[v.n * N];
                        for (int f = 0; f < v.n; f++) { v.cad[f] = V(); for (int i = 0; i < N; i++) v.q[f * N + i] = Q(); }
                        u.movs[nom] = v;
                    }
                    Mov[] L(params string[] ns) { var l = new List<Mov>(); foreach (var n in ns) if (u.movs.TryGetValue(n, out var x)) l.Add(x); l.Sort((a, z) => a.vel.CompareTo(z.vel)); return l.ToArray(); }
                    u.arbol = new[] { L("Atras_Rapido", "Atras", "Quieto", "Caminar", "Trotar", "Correr"), L("Atras_Rapido", "Atras", "Quieto_Civil", "Paseo", "Marcha", "Trotar", "Correr"), L("Agachado_Quieto", "Agachado_Caminar"), L("Sentado") }; u.movs.TryGetValue("Salto", out u.salto);
                    foreach (var a in u.arbol) if (a.Length == 0) throw new System.Exception("faltan movimientos");
                }
            datos = c;
        }

        // ------------------------------------------------------------------ cada persona
        Datos_ c; Transform raiz; readonly Transform[] h = new Transform[N], dedo = new Transform[D]; readonly Quaternion[] rep = new Quaternion[N], repD = new Quaternion[D];
        int estado = -1, anterior; float fase, faseA, mezcla = 1, vel; Quaternion frenteCabeza; float escBase = 1; readonly Quaternion[] baseMano = new Quaternion[2]; float curva = -1, curvaI = -1; Vector2 pieI, pieD; float tobillo; readonly Quaternion[] plana = new Quaternion[2]; // pie: desnivel suavizado
        static readonly Quaternion[] qa = new Quaternion[N], qb = new Quaternion[N];
        public System.Func<Vector3, float> alturaSuelo; public System.Func<Vector3, Vector3> normalSuelo;

        // se llama con el cuerpo recién creado, todavía en la pose de reposo del archivo
        public static CuerpoExacto Para(Transform raiz, bool mujer)
        {
            if (!leido) { leido = true; var ta = Resources.Load<TextAsset>("Datos/cuerpo"); if (!ta) Debug.LogWarning("Cuerpo: falta Datos/cuerpo.bytes"); else try { Leer(ta.bytes); } catch (System.Exception e) { datos = null; Debug.LogWarning("Cuerpo: " + e.Message); } }
            if (datos == null || !raiz) return null; var p = new CuerpoExacto { c = datos[mujer ? 1 : 0], raiz = raiz }; var d = new Dictionary<string, Transform>(); Juntar(raiz, d); float peor = 0;
            for (int i = 0; i < N; i++) { if (!d.TryGetValue(NOMBRES[i], out p.h[i])) return null; p.rep[i] = p.h[i].localRotation; if (i > 0) peor = Mathf.Max(peor, Quaternion.Angle(p.rep[i], p.c.reposo[i])); }
            for (int i = 0; i < D; i++) { d.TryGetValue((i < D / 2 ? "Left" : "Right") + "Hand" + DEDO[i % 15 / 3] + (i % 3 + 1), out p.dedo[i]); if (p.dedo[i]) p.repD[i] = p.dedo[i].localRotation; }
            if (!aviso) { aviso = true; Debug.Log("Cuerpo: diferencia con el esqueleto " + peor.ToString("0.0") + " grados" + (peor > 12 ? " (se deja la animación de Unity)" : ", postura exacta activa")); }
            if (peor > 12) return null; // un modelo propio de Mixamo se queda como lo anima Unity
            p.escBase = raiz.lossyScale.y; p.tobillo = p.h[TI].position.y - raiz.position.y; p.plana[0] = Quaternion.Inverse(raiz.rotation) * p.h[TI].rotation; p.plana[1] = Quaternion.Inverse(raiz.rotation) * p.h[TD].rotation;
            p.frenteCabeza = Quaternion.Inverse(p.h[CABEZA].rotation) * raiz.rotation;
            for (int l = 0; l < 2; l++)
            {
                // hacia dónde salen los dedos y hacia dónde mira la palma, medidos en la mano en reposo (palma hacia el piso)
                Transform m = p.h[l == 0 ? MI : MD], me = p.dedo[l * 15 + 6], ind = p.dedo[l * 15 + 3], men = p.dedo[l * 15 + 12]; if (!me || !ind || !men) return null;
                Vector3 f = (me.position - m.position).normalized, lado = (ind.position - men.position).normalized, pal = Vector3.Cross(f, lado).normalized; if (Vector3.Dot(pal, raiz.up) > 0) pal = -pal;
                p.baseMano[l] = Quaternion.Inverse(m.rotation) * Quaternion.LookRotation(f, -pal);
            }
            return p;
        }
        static void Juntar(Transform t, Dictionary<string, Transform> d) { if (!d.ContainsKey(t.name)) d[t.name] = t; for (int i = 0; i < t.childCount; i++) Juntar(t.GetChild(i), d); }
        public Transform Hueso(string n) { int i = System.Array.IndexOf(NOMBRES, n); return i < 0 ? null : h[i]; }

        // ------------------------------------------------------------------ captura
        static void Sumar(Quaternion[] q, Mov m, float fase, float w, ref Vector3 cad, bool primero)
        {
            float x = Mathf.Repeat(fase, 1) * m.n; int a = Mathf.Min((int)x, m.n - 1), b = (a + 1) % m.n; float t = x - a; cad += Vector3.Lerp(m.cad[a], m.cad[b], t) * w; int A = a * N, B = b * N;
            for (int i = 0; i < N; i++)
            {
                Quaternion p = m.q[A + i], r = m.q[B + i]; float u = 1 - t, v = Quaternion.Dot(p, r) < 0 ? -t : t, sx = p.x * u + r.x * v, sy = p.y * u + r.y * v, sz = p.z * u + r.z * v, sw = p.w * u + r.w * v;
                if (primero) { q[i] = new Quaternion(sx * w, sy * w, sz * w, sw * w); continue; }
                var o = q[i]; float k = o.x * sx + o.y * sy + o.z * sz + o.w * sw < 0 ? -w : w; q[i] = new Quaternion(o.x + sx * k, o.y + sy * k, o.z + sz * k, o.w + sw * k);
            }
        }
        static float Tramo(Mov[] l, float vel, out int k) { k = 0; if (l.Length == 1 || vel <= l[0].vel) return 0; while (k < l.Length - 2 && vel > l[k + 1].vel) k++; return Mathf.Clamp01((vel - l[k].vel) / Mathf.Max(0.001f, l[k + 1].vel - l[k].vel)); }
        static Vector3 Mezclar(Mov[] l, float vel, float fase, Quaternion[] q)
        {
            var cad = Vector3.zero; float t = Tramo(l, vel, out int k); Sumar(q, l[k], fase, 1 - t, ref cad, true); if (t > 0) Sumar(q, l[k + 1], fase, t, ref cad, false);
            for (int i = 0; i < N; i++) { var s = q[i]; float n = 1 / Mathf.Sqrt(Mathf.Max(1e-9f, s.x * s.x + s.y * s.y + s.z * s.z + s.w * s.w)); q[i] = new Quaternion(s.x * n, s.y * n, s.z * n, s.w * n); }
            return cad;
        }
        static float Duracion(Mov[] l, float vel) { float t = Tramo(l, vel, out int k); return t > 0 ? Mathf.Lerp(l[k].dur, l[k + 1].dur, t) : l[k].dur; }

        public void Actualizar(float dt, in Orden o)
        {
            int e = (int)o.postura; if (estado < 0) { estado = anterior = e; fase = Mathf.Repeat(raiz.position.x * 0.37f + raiz.position.z * 0.73f, 1); vel = o.vel; }
            if (e != estado) { anterior = estado; faseA = fase; estado = e; mezcla = 0; }
            vel = Mathf.Lerp(vel, o.vel, 1 - Mathf.Exp(-dt * 9)); mezcla = Mathf.MoveTowards(mezcla, 1, dt * 4.5f); var A = c.arbol[estado]; fase = Mathf.Repeat(fase + dt * o.ritmo / Mathf.Max(0.2f, Duracion(A, vel)), 1);
            var cad = Mezclar(A, vel, fase, qa);
            if (mezcla < 1) { var B = c.arbol[anterior]; faseA = Mathf.Repeat(faseA + dt * o.ritmo / Mathf.Max(0.2f, Duracion(B, vel)), 1); var cb = Mezclar(B, vel, faseA, qb); float t = Mathf.SmoothStep(0, 1, mezcla); cad = Vector3.Lerp(cb, cad, t); for (int i = 0; i < N; i++) qa[i] = Quaternion.Slerp(qb[i], qa[i], t); }
            if (o.aire > 0.001f && c.salto != null) { float t = Mathf.SmoothStep(0, 1, o.aire); for (int i = 0; i < N; i++) if (i >= PI || i == SP) qa[i] = Quaternion.Slerp(qa[i], c.salto.q[i], t); }
            h[HIPS].position = raiz.TransformPoint(cad); for (int i = 0; i < N; i++) h[i].localRotation = rep[i] * qa[i];

            if (o.nado > 0.001f) Nadar(dt, o);
            // primero los pies: en una ladera la cadera baja para que alcancen el suelo, y el arma y las manos se calculan con el cuerpo ya en su sitio
            // (antes se hacía al final: el cuerpo bajaba y el fusil se quedaba flotando arriba de las manos)
            if (o.postura != Postura.Sentado && o.aire < 0.5f && o.nado < 0.01f) { float w = 1 - o.aire * 2; if (o.postura != Postura.Agachado && mezcla > 0) Plantar(w * (1 - Mathf.Clamp01(Mathf.Abs(vel) / 0.55f)) * mezcla); Pies(dt, w); }
            Vector3 arr = raiz.up, fre = raiz.forward; bool arma = o.agarre == Agarre.Fusil || o.agarre == Agarre.Pistola || o.agarre == Agarre.Lanzacohetes; float pt = arma ? Mathf.SmoothStep(0, 1, o.porte) : 0;
            // torso: gira hacia el blanco; con fusil, de medio lado con el hombro izquierdo adelante, como dispara un soldado
            var pecho = h[SP2].position; Angulos(o.mira - pecho, out float yaw, out float pit); float lado = o.agarre == Agarre.Pistola ? 8 : 34;
            if (arma)
            {
                // lo que ya giró la captura se descuenta: el pecho queda exactamente hacia donde apunta, con un poco del vaivén del paso
                var fp = h[SP2].rotation * Quaternion.Inverse(ReposoGlobal(SP2)) * fre; Angulos(fp, out float yc, out float pc); float guard = Mathf.Lerp(12, lado, pt);
                float gy = Mathf.Clamp(Mathf.Lerp(0, Mathf.Clamp(yaw, -75, 75), pt) + guard - yc * 0.8f, -85, 100), gp = Mathf.Lerp(0, Mathf.Clamp(pit, -45, 40), pt) - pc * 0.7f * pt + Mathf.Lerp(3, 7, pt);
                var eje = Quaternion.AngleAxis(gy * 0.6f + yc, arr) * raiz.right; for (int i = SP; i <= SP2; i++) h[i].rotation = Quaternion.AngleAxis(gy / 3, arr) * Quaternion.AngleAxis(gp / 3, eje) * h[i].rotation;
            }
            if (o.golpe > 0.01f) { var ej = Vector3.Cross(arr, o.golpeDir); if (ej.sqrMagnitude > 0.01f) h[SP1].rotation = Quaternion.AngleAxis(o.golpe * 13, ej.normalized) * h[SP1].rotation; }

            // cabeza: mira al blanco sin pasarse de lo que da el cuello
            {
                Angulos(o.mira - h[CABEZA].position, out float ym, out float pm); float w = o.mirar ? 1 : Mathf.Lerp(0.35f, 1, pt); var f0 = h[CABEZA].rotation * frenteCabeza * Vector3.forward; Angulos(f0, out float y0, out float p0);
                float gy = Mathf.Clamp(Mathf.DeltaAngle(y0, Mathf.Clamp(ym, -78, 78)) * w, -70, 70), gp = Mathf.Clamp((Mathf.Clamp(pm, -45, 40) - p0) * w, -45, 45); var ej = Quaternion.AngleAxis(y0 + gy * 0.5f, arr) * raiz.right;
                h[CUELLO].rotation = Quaternion.AngleAxis(gy * 0.4f, arr) * Quaternion.AngleAxis(gp * 0.4f, ej) * h[CUELLO].rotation; h[CABEZA].rotation = Quaternion.AngleAxis(gy * 0.6f, arr) * Quaternion.AngleAxis(gp * 0.6f, ej) * h[CABEZA].rotation;
                if (pt > 0.01f && o.agarre == Agarre.Fusil) { var dir = (o.mira - h[CABEZA].position).normalized; var tr = Vector3.Cross(arr, dir).normalized; h[CUELLO].rotation = Quaternion.AngleAxis(32 * pt, tr) * h[CUELLO].rotation; h[CABEZA].rotation = Quaternion.AngleAxis(-25 * pt, tr) * Quaternion.AngleAxis(-13 * pt, dir) * h[CABEZA].rotation; } // la mejilla baja a la culata
            }
            // el hombro derecho sube a recibir la culata y el izquierdo se adelanta para llegar al guardamanos
            if (o.arma && pt > 0.01f && o.agarre != Agarre.Pistola) { h[HD].rotation = Quaternion.AngleAxis(11 * pt, fre) * h[HD].rotation; h[HI].rotation = Quaternion.AngleAxis(14 * pt, arr) * Quaternion.AngleAxis(-5 * pt, fre) * h[HI].rotation; }
            if (o.arma) Empunar(o, pt, arr);
            Dedos(o.agarre, dt);
        }
        // rotación de reposo del hueso respecto al cuerpo derecho
        Quaternion ReposoGlobal(int i) { var q = raiz.rotation * ArmaduraLocal(); q = q * rep[HIPS]; for (int k = SP; k <= i; k++) q = q * rep[k]; return q; }
        Quaternion ArmaduraLocal() { var p = h[HIPS].parent; return p == raiz ? Quaternion.identity : Quaternion.Inverse(raiz.rotation) * p.rotation; }
        // giro (derecha +) y cabeceo (abajo +) de una dirección respecto al cuerpo
        void Angulos(Vector3 d, out float yaw, out float pit) { d = raiz.InverseTransformDirection(d); yaw = Mathf.Atan2(d.x, d.z) * Mathf.Rad2Deg; pit = -Mathf.Atan2(d.y, Mathf.Sqrt(d.x * d.x + d.z * d.z)) * Mathf.Rad2Deg; }

        // ------------------------------------------------------------------ arma y manos
        void Empunar(in Orden o, float pt, Vector3 arr)
        {
            float esc = raiz.lossyScale.y; Vector3 hom = h[BD].position, der = raiz.right, fre = raiz.forward;
            if (o.agarre == Agarre.Machete) { var m = h[MD]; var bm = m.rotation * baseMano[1]; o.arma.position = m.position + bm * new Vector3(0, -0.03f, 0.085f) * esc; o.arma.rotation = Quaternion.LookRotation(bm * new Vector3(-0.92f, 0.1f, 0.35f), bm * Vector3.forward); return; }
            if (o.agarre == Agarre.Nada) return;
            bool pis = o.agarre == Agarre.Pistola, rpg = o.agarre == Agarre.Lanzacohetes; Vector3 dir = o.mira - hom; if (dir.sqrMagnitude < 0.05f) dir = fre; dir = dir.normalized; var plano = new Vector3(dir.x, 0, dir.z).normalized; if (plano.sqrMagnitude < 0.1f) plano = fre;
            // arriba: la culata en el hueco del hombro y la mira a la altura del ojo
            var rA = Quaternion.LookRotation(dir, arr); Vector3 ojo = h[CABEZA].position + arr * 0.075f * esc, pA;
            if (pis) pA = ojo + rA * new Vector3(0, -0.115f, 0.46f) * esc; else if (rpg) pA = hom + rA * new Vector3(-0.045f, 0.055f, 0.2f) * esc; else { pA = hom + rA * new Vector3(-0.05f, 0.035f, o.culata + 0.1f) * esc; float alto = Vector3.Dot(ojo - pA, rA * Vector3.up) - 0.115f * esc; pA += rA * Vector3.up * Mathf.Clamp(alto, -0.03f, 0.05f * esc); }
            // abajo: cruzada delante del pecho con el cañón hacia el piso y a la izquierda, al ritmo del torso
            var fp = h[SP2].rotation * Quaternion.Inverse(ReposoGlobal(SP2)) * fre; fp = new Vector3(fp.x, 0, fp.z).normalized; var rP = Quaternion.LookRotation(fp, arr);
            var rB = rP * Quaternion.LookRotation(pis ? new Vector3(-0.12f, -0.8f, 0.6f) : new Vector3(-0.66f, -0.5f, 0.55f), Vector3.up); Vector3 pB = h[SP2].position + rP * (pis ? new Vector3(0.08f, -0.1f, 0.3f) : new Vector3(0.135f, -0.075f, 0.235f)) * esc;
            var rot = Quaternion.Slerp(rB, rA, pt); var pos = Vector3.Lerp(pB, pA, pt) + fp * (Mathf.Sin(pt * Mathf.PI) * 0.11f * esc) + o.golpeDir * o.golpe * 0.05f; // al subir o bajar pasa por delante del hombro, no a través de él
            // si el brazo derecho no alcanza la empuñadura, el arma se acerca al cuerpo
            float largoD = Vector3.Distance(h[BD].position, h[AD].position) + Vector3.Distance(h[AD].position, h[MD].position); var gD = pos + rot * new Vector3(0.028f, -0.045f, -0.075f) * esc; var dd = gD - hom; if (dd.magnitude > largoD * 0.97f) pos -= dd.normalized * (dd.magnitude - largoD * 0.97f);
            o.arma.position = pos; o.arma.rotation = rot;
            // mano derecha: palma contra la empuñadura, dedos hacia adelante
            Mano(1, pos + rot * new Vector3(0, -0.045f, 0) * esc, rot * new Vector3(-0.12f, 0.1f, 1), rot * new Vector3(-1, 0, -0.05f), 0.078f, 0.03f, Quaternion.AngleAxis(Mathf.Lerp(12, 38, pt), fre) * -arr - fre * 0.25f + der * 0.35f, esc);
            if (pis) { Mano(0, pos + rot * new Vector3(-0.012f, -0.055f, 0.01f) * esc, rot * new Vector3(0.45f, 0.05f, 0.9f), rot * new Vector3(1, 0.1f, -0.3f), 0.075f, 0.035f, -arr - der * 0.45f, esc); return; }
            // mano izquierda: palma hacia arriba bajo el guardamanos; si el brazo es corto agarra más cerca del cargador
            var g = o.guarda; float largoI = Vector3.Distance(h[BI].position, h[AI].position) + Vector3.Distance(h[AI].position, h[MI].position);
            if (rpg) { Mano(0, pos + rot * (g + new Vector3(0, -0.03f, 0)) * esc, rot * new Vector3(0.35f, 0.1f, 0.9f), rot * new Vector3(1, 0, 0.1f), 0.075f, 0.03f, -arr - der * 0.5f, esc); return; }
            for (int i = 0; i < 6 && Vector3.Distance(h[BI].position, pos + rot * (g + new Vector3(-0.05f, -0.06f, -0.06f)) * esc) > largoI * 0.97f; i++) g.z -= 0.03f;
            Mano(0, pos + rot * (g + new Vector3(0, -0.028f, 0)) * esc, rot * new Vector3(0.62f, 0.12f, 0.75f), rot * new Vector3(0.3f, 1, -0.05f), 0.078f, 0.028f, -arr - der * 0.3f + fre * 0.1f, esc);
        }
        // pone la mano con la palma en un punto: dedos y palma dicen la orientación; codo dice hacia dónde se dobla el brazo
        void Mano(int l, Vector3 punto, Vector3 dedos, Vector3 palma, float largo, float grueso, Vector3 codo, float esc)
        {
            int b = l == 0 ? BI : BD, a = b + 1, m = b + 2; dedos = dedos.normalized; palma = (palma - dedos * Vector3.Dot(palma, dedos)).normalized; var q = Quaternion.LookRotation(dedos, -palma) * Quaternion.Inverse(baseMano[l]);
            h[b].localRotation = rep[b]; h[a].localRotation = rep[a]; Doblar(h[b], h[a], h[m], punto - dedos * largo * esc - palma * grueso * esc, codo);
            // el giro de la muñeca se reparte con el antebrazo (si no, la manga se retuerce como un trapo)
            var eje = (h[m].position - h[a].position).normalized; var rel = q * Quaternion.Inverse(h[a].rotation * rep[m]); float s = Vector3.Dot(new Vector3(rel.x, rel.y, rel.z), eje), giro = 2 * Mathf.Atan2(s, rel.w) * Mathf.Rad2Deg; giro = Mathf.DeltaAngle(0, giro);
            h[a].rotation = Quaternion.AngleAxis(giro * 0.5f, eje) * h[a].rotation; h[m].rotation = q;
        }
        // brazo o pierna de dos huesos hasta un punto (ley del coseno), con el doblez hacia "polo"
        static void Doblar(Transform a, Transform b, Transform c, Vector3 meta, Vector3 polo)
        {
            float l1 = Vector3.Distance(a.position, b.position), l2 = Vector3.Distance(b.position, c.position); var d = meta - a.position; float dist = Mathf.Clamp(d.magnitude, Mathf.Abs(l1 - l2) + 0.01f, (l1 + l2) * 0.998f); d = d.normalized;
            var pol = polo - d * Vector3.Dot(polo, d); pol = pol.sqrMagnitude < 1e-6f ? Vector3.Cross(d, Vector3.right).normalized : pol.normalized; float ca = Mathf.Clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1); var codo = a.position + d * (l1 * ca) + pol * (l1 * Mathf.Sqrt(1 - ca * ca)); var fin = a.position + d * dist;
            a.rotation = Quaternion.FromToRotation(b.position - a.position, codo - a.position) * a.rotation; b.rotation = Quaternion.FromToRotation(c.position - b.position, fin - b.position) * b.rotation;
        }
        void Dedos(Agarre g, float dt)
        {
            bool cog = g != Agarre.Nada; float d = cog ? 2.0f : 1, i = g == Agarre.Nada || g == Agarre.Machete ? 1 : 1.55f; if (curva == d && curvaI == i) return; curva = d; curvaI = i; // solo cuando cambia
            for (int k = 0; k < D; k++) { if (!dedo[k]) continue; bool izq = k < D / 2; int cual = k % 15 / 3, fal = k % 3; float f = izq ? i : d; if (!izq && cog && cual == 1) f = fal == 0 ? 0.7f : 1.5f; if (cual == 0) f = 1; dedo[k].localRotation = repD[k] * Quaternion.SlerpUnclamped(Quaternion.identity, c.dedos[k], f); } // el índice, en el guardamonte
        }
        // en el agua: estirado, brazada de crol (un brazo jala por debajo mientras el otro vuelve por encima) y patada corta y rápida;
        // sin avanzar flota derecho, pedaleando y moviendo las manos a los lados
        float faseN; readonly Quaternion[] seco = new Quaternion[N];
        void Nadar(float dt, in Orden o)
        {
            float w = Mathf.SmoothStep(0, 1, o.nado), av = Mathf.SmoothStep(0, 1, o.avance), esc = raiz.lossyScale.y; faseN = Mathf.Repeat(faseN + dt * Mathf.Lerp(0.55f, 0.8f, av), 1); const float V = Mathf.PI * 2; float f = faseN * V;
            var secoCad = h[HIPS].position; for (int i = 0; i < N; i++) seco[i] = h[i].localRotation;
            for (int i = SP; i < N; i++) h[i].localRotation = rep[i];
            var der0 = raiz.right; var R = Quaternion.AngleAxis(Mathf.Lerp(9, 80, av) + o.cabeceo * av, der0); R = Quaternion.AngleAxis(Mathf.Sin(f) * 24 * av, R * raiz.up) * R; Vector3 ar = R * raiz.up, fr = R * raiz.forward, de = R * raiz.right; // ar: hacia la cabeza, fr: hacia donde mira el pecho
            h[HIPS].rotation = R * (ReposoGlobal(HIPS)); h[HIPS].position = raiz.TransformPoint(new Vector3(0, Mathf.Lerp(0.93f, 1.16f, av) + Mathf.Sin(f * 2) * 0.025f, Mathf.Lerp(0, -0.3f, av)));
            // la espalda se arquea un poco para sacar la cabeza
            for (int i = SP; i <= SP2; i++) h[i].rotation = Quaternion.AngleAxis(-6 * av, de) * h[i].rotation;
            for (int l = 0; l < 2; l++)
            {
                float s = l == 0 ? -1 : 1; int p = l == 0 ? PI : PD, b = l == 0 ? BI : BD; var cad = h[p].position; float L = Vector3.Distance(h[p].position, h[p + 1].position) + Vector3.Distance(h[p + 1].position, h[p + 2].position);
                float pat = Mathf.Sin(f * 3 + (l == 0 ? 0 : Mathf.PI)), ped = f + (l == 0 ? 0 : Mathf.PI);
                var estirada = cad - ar * L * 0.965f + fr * pat * 0.15f * esc + de * s * 0.03f * esc; var pedal = cad - ar * L * (0.8f + 0.1f * Mathf.Sin(ped)) + fr * (0.12f + 0.2f * Mathf.Cos(ped)) * esc + de * s * 0.1f * esc;
                Doblar(h[p], h[p + 1], h[p + 2], Vector3.Lerp(pedal, estirada, av), fr + de * s * 0.25f); h[p + 2].rotation = Quaternion.AngleAxis(Mathf.Lerp(25, 62, av), h[p + 1].rotation * Quaternion.Inverse(ReposoGlobalPierna(p + 1)) * raiz.right) * h[p + 2].rotation; // punta del pie estirada
                var hom = h[b].position; float A = Vector3.Distance(h[b].position, h[b + 1].position) + Vector3.Distance(h[b + 1].position, h[b + 2].position), g = f + (l == 0 ? 0 : Mathf.PI), sn = Mathf.Sin(g), vuelta = Mathf.Max(0, -sn);
                var brazada = hom + (ar * Mathf.Cos(g) * (0.95f - 0.12f * vuelta) + fr * (sn > 0 ? sn * 0.8f : sn * 0.42f) + de * s * (0.06f + 0.34f * vuelta)) * A * 0.97f; var remo = hom + (de * s * (0.42f + 0.22f * Mathf.Sin(f * 2)) + fr * (0.5f + 0.12f * Mathf.Cos(f * 2)) - ar * (0.42f + 0.06f * Mathf.Cos(f * 2))) * A;
                Doblar(h[b], h[b + 1], h[b + 2], Vector3.Lerp(remo, brazada, av), Vector3.Lerp(-ar * 0.7f + de * s * 0.8f, de * s * 0.9f - fr * 0.9f + ar * 0.2f, av));
            }
            if (o.espalda) { var pe = h[SP2].position; o.espalda.rotation = Quaternion.LookRotation(ar * 0.82f + de * 0.57f, -fr); o.espalda.position = pe - fr * 0.27f * esc - ar * 0.06f * esc - de * 0.04f * esc; }
            if (w > 0.999f) return; for (int i = 0; i < N; i++) h[i].localRotation = Quaternion.Slerp(seco[i], h[i].localRotation, w); h[HIPS].position = Vector3.Lerp(secoCad, h[HIPS].position, w);
        }
        Quaternion ReposoGlobalPierna(int i) { int p = i >= PD ? PD : PI; var q = raiz.rotation * ArmaduraLocal() * rep[HIPS]; for (int k = p; k <= i; k++) q = q * rep[k]; return q; }
        // quieto: los pies quedan debajo del cuerpo (en la captura quedaban atrás y se veía cayéndose) y con la suela pareja en el piso
        void Plantar(float w)
        {
            if (w < 0.01f) return; var inv = Quaternion.Inverse(raiz.rotation); Vector3 c0 = h[HIPS].position, a = inv * (h[TI].position - c0), b = inv * (h[TD].position - c0), med = (a + b) * 0.5f; float suelo = raiz.position.y + tobillo * raiz.lossyScale.y / Mathf.Max(0.01f, escBase);
            for (int l = 0; l < 2; l++)
            {
                int t = l == 0 ? TI : TD; var q = l == 0 ? a : b; float x = q.x - med.x; x = (l == 0 ? -1 : 1) * Mathf.Clamp(Mathf.Abs(x), 0.11f, 0.2f); // ancho de hombros
                var meta = c0 + raiz.rotation * new Vector3(x, 0, Mathf.Clamp(q.z - med.z, -0.14f, 0.14f) - 0.035f); meta.y = suelo; var pie = h[t]; var fd = pie.rotation * Quaternion.Inverse(raiz.rotation * plana[l]) * raiz.forward; Angulos(fd, out float gy, out _); gy = Mathf.Clamp(gy, l == 0 ? -28 : 4, l == 0 ? -4 : 28);
                var rf = Quaternion.AngleAxis(gy, raiz.up) * raiz.rotation * plana[l]; var antes = pie.rotation; Doblar(h[t - 2], h[t - 1], pie, Vector3.Lerp(pie.position, meta, w), raiz.forward + raiz.right * (l == 0 ? -0.18f : 0.18f)); pie.rotation = Quaternion.Slerp(antes, rf, w); h[t + 1].localRotation = Quaternion.Slerp(h[t + 1].localRotation, rep[t + 1], w);
            }
        }
        // pies sobre la pendiente: cada pie sube o baja a su suelo, la cadera baja lo que necesite el más bajo y la suela sigue la inclinación
        void Pies(float dt, float w)
        {
            if (alturaSuelo == null) return; float baseY = raiz.position.y; Vector3 pi = h[TI].position, pd = h[TD].position; float si = Mathf.Clamp(alturaSuelo(pi) - baseY, -0.35f, 0.35f) * w, sd = Mathf.Clamp(alturaSuelo(pd) - baseY, -0.35f, 0.35f) * w; float k = 1 - Mathf.Exp(-dt * 14);
            pieI.x = Mathf.Lerp(pieI.x, si, k); pieD.x = Mathf.Lerp(pieD.x, sd, k); if (Mathf.Abs(pieI.x) < 0.004f && Mathf.Abs(pieD.x) < 0.004f) return; float baja = Mathf.Min(0, Mathf.Min(pieI.x, pieD.x));
            var brazos = Vector3.up * baja; h[HIPS].position += brazos; Pie(PI, pi + Vector3.up * pieI.x); Pie(PD, pd + Vector3.up * pieD.x);
        }
        void Pie(int a, Vector3 meta)
        {
            var pie = h[a + 2]; var r = pie.rotation; var rod = h[a + 1].position - (h[a].position + h[a + 2].position) * 0.5f; Doblar(h[a], h[a + 1], pie, meta, rod + raiz.forward * 0.06f); var n = normalSuelo != null ? normalSuelo(meta) : Vector3.up; pie.rotation = Quaternion.FromToRotation(Vector3.up, n) * r;
        }
    }
}
