// Piernas con el ángulo exacto de la captura de movimiento (Resources/Datos/piernas.bytes, hecho por tools/humanos/piernas.py).
// La conversión humanoide de Unity dejaba las rodillas casi rectas: aquí, después de que el Animator pone el cuerpo, se ponen
// cadera, rodilla, tobillo y dedos tal como estaban en la captura, mezclando los mismos movimientos y en el mismo paso.
using System.Collections.Generic;
using System.IO;
using UnityEngine;

namespace TEL
{
    public class Piernas
    {
        const int B = 8; static readonly string[] HUESOS = { "LeftUpLeg", "LeftLeg", "LeftFoot", "LeftToeBase", "RightUpLeg", "RightLeg", "RightFoot", "RightToeBase" };
        class Mov { public float vel; public float[] cadera; public Quaternion[] q; public int n; }
        class Cuerpo { public readonly Quaternion[] reposo = new Quaternion[B]; public float cadera; public readonly Dictionary<string, Mov> movs = new Dictionary<string, Mov>(); public Mov[] armado, desarmado, agachado, sentado; public Mov salto; }
        static Cuerpo[] cuerpos; static bool leido, aviso;
        static readonly int ARMADO = Animator.StringToHash("Armado"), DESARMADO = Animator.StringToHash("Desarmado"), AGACHADO = Animator.StringToHash("Agachado"), SENTADO = Animator.StringToHash("Sentado"), VEL = Animator.StringToHash("Velocidad");

        static void Leer()
        {
            leido = true; var ta = Resources.Load<TextAsset>("Datos/piernas"); if (!ta) { Debug.LogWarning("Piernas: falta Datos/piernas.bytes"); return; }
            try
            {
                var c = new Cuerpo[2];
                using (var r = new BinaryReader(new MemoryStream(ta.bytes)))
                    for (int k = 0; k < 2; k++)
                    {
                        Quaternion Q() => new Quaternion(r.ReadSingle(), r.ReadSingle(), r.ReadSingle(), r.ReadSingle());
                        var u = c[k] = new Cuerpo(); for (int i = 0; i < B; i++) u.reposo[i] = Q(); u.cadera = r.ReadSingle(); int nm = r.ReadByte();
                        for (int m = 0; m < nm; m++)
                        {
                            string nom = r.ReadString(); var v = new Mov { vel = r.ReadSingle(), n = r.ReadByte() }; v.cadera = new float[v.n]; v.q = new Quaternion[v.n * B];
                            for (int f = 0; f < v.n; f++) { v.cadera[f] = r.ReadSingle(); for (int i = 0; i < B; i++) v.q[f * B + i] = Q(); }
                            u.movs[nom] = v;
                        }
                        // las mismas mezclas que arma el paso 4 (Personajes.Controlador), en orden de velocidad
                        Mov[] L(params string[] ns) { var l = new List<Mov>(); foreach (var n in ns) if (u.movs.TryGetValue(n, out var x)) l.Add(x); l.Sort((a, b) => a.vel.CompareTo(b.vel)); return l.ToArray(); }
                        u.armado = L("Atras_Rapido", "Atras", "Quieto", "Caminar", "Trotar", "Correr"); u.desarmado = L("Atras_Rapido", "Atras", "Quieto_Civil", "Paseo", "Marcha", "Trotar", "Correr");
                        u.agachado = L("Agachado_Quieto", "Agachado_Caminar"); u.sentado = L("Sentado"); u.movs.TryGetValue("Salto", out u.salto);
                    }
                cuerpos = c;
            }
            catch (System.Exception e) { Debug.LogWarning("Piernas: " + e.Message); cuerpos = null; }
        }

        Animator anim; Cuerpo c; Transform cadera, raiz; readonly Transform[] h = new Transform[B]; readonly Quaternion[] reposo = new Quaternion[B];
        static readonly Quaternion[] qa = new Quaternion[B], qb = new Quaternion[B];

        // se llama con el cuerpo recién creado, todavía en la pose de reposo del archivo
        public static Piernas Para(Animator an, bool mujer)
        {
            if (!leido) Leer(); if (cuerpos == null || !an) return null;
            var p = new Piernas { anim = an, c = cuerpos[mujer ? 1 : 0], raiz = an.transform }; float peor = 0;
            var todos = an.GetComponentsInChildren<Transform>(true); foreach (var t in todos) { if (t.name == "Hips") p.cadera = t; for (int i = 0; i < B; i++) if (t.name == HUESOS[i]) p.h[i] = t; }
            if (!p.cadera) return null;
            for (int i = 0; i < B; i++) { if (!p.h[i]) return null; p.reposo[i] = p.h[i].localRotation; peor = Mathf.Max(peor, Quaternion.Angle(p.reposo[i], p.c.reposo[i])); }
            if (!aviso) { aviso = true; Debug.Log("Piernas: diferencia con el esqueleto " + peor.ToString("0.0") + " grados" + (peor > 12 ? " (se deja la animación de Unity)" : ", rodillas exactas activas")); }
            return peor > 12 ? null : p; // si el cuerpo es otro (un modelo propio de Mixamo) se queda como lo anima Unity
        }

        Mov[] Arbol(int estado) => estado == ARMADO ? c.armado : estado == DESARMADO ? c.desarmado : estado == AGACHADO ? c.agachado : estado == SENTADO ? c.sentado : null;

        static void Sumar(Quaternion[] q, Mov m, float fase, float w, ref float cad, bool primero)
        {
            float x = Mathf.Repeat(fase, 1) * m.n; int a = Mathf.Min((int)x, m.n - 1), b = (a + 1) % m.n; float t = x - a; cad += Mathf.Lerp(m.cadera[a], m.cadera[b], t) * w;
            for (int i = 0; i < B; i++)
            {
                var s = Quaternion.LerpUnclamped(m.q[a * B + i], m.q[b * B + i], t);
                if (primero) { q[i] = new Quaternion(s.x * w, s.y * w, s.z * w, s.w * w); continue; }
                var o = q[i]; float k = Quaternion.Dot(o, s) < 0 ? -w : w; q[i] = new Quaternion(o.x + s.x * k, o.y + s.y * k, o.z + s.z * k, o.w + s.w * k);
            }
        }
        static void Mezclar(Mov[] l, float vel, float fase, Quaternion[] q, out float cad)
        {
            cad = 0; int k = 0; while (k < l.Length - 2 && vel > l[k + 1].vel) k++;
            if (l.Length == 1 || vel <= l[0].vel) Sumar(q, l[0], fase, 1, ref cad, true);
            else { float t = Mathf.Clamp01(Mathf.InverseLerp(l[k].vel, l[k + 1].vel, vel)); Sumar(q, l[k], fase, 1 - t, ref cad, true); Sumar(q, l[k + 1], fase, t, ref cad, false); }
            for (int i = 0; i < B; i++) q[i] = q[i].normalized;
        }

        public void Aplicar(float aire, Transform arma)
        {
            if (!anim || !anim.isActiveAndEnabled) return;
            var cam = Camera.main; if (cam && (cam.transform.position - raiz.position).sqrMagnitude > 130 * 130) return; // de lejos no se nota
            var e = anim.GetCurrentAnimatorStateInfo(0); var a = Arbol(e.shortNameHash); if (a == null || a.Length == 0) return;
            float vel = anim.GetFloat(VEL); Mezclar(a, vel, e.normalizedTime, qa, out float cad);
            if (anim.IsInTransition(0))
            {
                var s = anim.GetNextAnimatorStateInfo(0); var b = Arbol(s.shortNameHash); if (b == null || b.Length == 0) return; float t = Mathf.Clamp01(anim.GetAnimatorTransitionInfo(0).normalizedTime);
                Mezclar(b, vel, s.normalizedTime, qb, out float cb); cad = Mathf.Lerp(cad, cb, t); for (int i = 0; i < B; i++) qa[i] = Quaternion.Slerp(qa[i], qb[i], t);
            }
            if (aire > 0.001f && c.salto != null) for (int i = 0; i < B; i++) qa[i] = Quaternion.Slerp(qa[i], c.salto.q[i], Mathf.SmoothStep(0, 1, aire));
            for (int i = 0; i < B; i++) h[i].localRotation = reposo[i] * qa[i];
            // la cadera a la altura que le toca a esas piernas (si Unity la dejó más arriba, los pies quedaban en el aire)
            float dif = raiz.position.y + cad * raiz.lossyScale.y - cadera.position.y;
            if (Mathf.Abs(dif) > 0.004f && Mathf.Abs(dif) < 0.5f) { cadera.position += Vector3.up * dif; if (arma) arma.position += Vector3.up * dif; }
        }
    }
}
