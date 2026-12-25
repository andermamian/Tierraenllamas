// Mueve el esqueleto de los animales sin animaciones grabadas: cada pata pisa un punto fijo del suelo y pasa adelante doblando
// rodilla y corvejón, en el orden real del paso, el trote y el galope. El cuello baja hasta que la boca toca el pasto, la cola
// espanta moscas, las orejas se mueven, se echan a dormir y caen de lado al morir. Las aves caminan moviendo la cabeza y picotean.
// Solo usa matemáticas (se prueba fuera de Unity) y no depende de cómo queden los ejes de los huesos al importar.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class CuerpoAnimal
    {
        class Hueso { public Transform t; public Quaternion q0; public Vector3 p0; } // reposo respecto a la raíz
        class Pata { public Hueso a, b, c, d; public Vector3 pie; public float largo, fase; public bool tras; public float alto; }
        readonly Dictionary<string, Hueso> h = new Dictionary<string, Hueso>(); readonly List<Hueso> orden = new List<Hueso>(); readonly List<Pata> patas = new List<Pata>();
        Transform raiz; float fase, tiempo, pasta, echado, caido, alzada, semilla, tOreja, orejaD, orejaI, velS, giroS; Vector3 boca; public bool ave; float altC;
        public System.Func<Vector3, float> suelo; // altura del terreno, solo para los que están cerca

        public static CuerpoAnimal Para(Transform raiz, Vector3 boca, float semilla)
        {
            var c = new CuerpoAnimal { raiz = raiz, boca = boca, semilla = semilla }; c.Juntar(raiz); if (!c.h.ContainsKey("cadera")) return null; c.ave = c.h.ContainsKey("pataD1");
            string[] n = c.ave ? new[] { "pataI", "pataD" } : new[] { "trasI", "delI", "trasD", "delD" };
            foreach (var x in n)
            {
                if (!c.h.TryGetValue(x + "1", out var a) || !c.h.TryGetValue(x + "2", out var b) || !c.h.TryGetValue(x + "3", out var d) || !c.h.TryGetValue(x + "4", out var e)) return null;
                c.patas.Add(new Pata { a = a, b = b, c = d, d = e, pie = e.p0, tras = x[0] == 't', alto = e.p0.y, largo = (a.p0 - b.p0).magnitude + (b.p0 - d.p0).magnitude });
            }
            c.alzada = c.patas[0].a.p0.y; c.altC = c.h["cadera"].p0.y; c.fase = semilla % 1; return c;
        }
        void Juntar(Transform t)
        {
            foreach (var k in new[] { "cadera", "lomo", "pecho", "cuello", "cabeza", "cola", "oreja", "tras", "del", "pata" }) if (t != raiz && t.name.StartsWith(k)) { var x = new Hueso { t = t, q0 = Quaternion.Inverse(raiz.rotation) * t.rotation, p0 = raiz.InverseTransformPoint(t.position) }; h[t.name] = x; orden.Add(x); break; }
            for (int i = 0; i < t.childCount; i++) Juntar(t.GetChild(i));
        }
        public float Alzada => alzada;
        public float Zancada(float v) { float L = alzada; return ave ? L * 1.1f : L * Mathf.Lerp(0.95f, 2.6f, Mathf.Clamp01(v / (6.5f * Mathf.Sqrt(L)))); }

        // vel: metros por segundo hacia adelante; giro: grados por segundo; come, duerme, muerto
        public void Mover(float dt, float vel, float giro, bool come, bool duerme, bool muerto)
        {
            tiempo += dt; float W(float x, float v) => 1 - Mathf.Exp(-x * dt * v); velS = Mathf.Lerp(velS, vel, W(6, 1)); giroS = Mathf.Lerp(giroS, Mathf.Clamp(giro, -90, 90), W(5, 1)); pasta = Mathf.MoveTowards(pasta, come && velS < 0.35f ? 1 : 0, dt * 0.9f); echado = Mathf.MoveTowards(echado, duerme ? 1 : 0, dt * 0.55f); if (muerto) caido = Mathf.MoveTowards(caido, 1, dt * 1.7f);
            if (muerto) velS = 0; float v = Mathf.Max(0, velS), rel = v / Mathf.Sqrt(9.81f * alzada), zan = Zancada(v); bool anda = v > 0.06f; if (anda) fase = Mathf.Repeat(fase + dt * v / zan, 1);
            float mv = Mathf.Clamp01(v / (0.25f * Mathf.Sqrt(alzada))), gal = ave ? 0 : Mathf.SmoothStep(0, 1, Mathf.Clamp01((rel - 0.85f) / 0.25f)), tro = ave ? 0 : Mathf.SmoothStep(0, 1, Mathf.Clamp01((rel - 0.38f) / 0.15f)) * (1 - gal), apoyo = Mathf.Lerp(Mathf.Lerp(0.64f, 0.47f, tro), 0.30f, gal); const float V = Mathf.PI * 2;
            // cuerpo: sube y baja con el paso, cabecea en el galope y se balancea un poco de lado
            float e = Mathf.SmoothStep(0, 1, echado), m = caido * caido, bob = (Mathf.Sin(fase * V * 2) * 0.012f * (1 - gal) + Mathf.Sin(fase * V * 2) * 0.02f * tro + Mathf.Sin(fase * V + 0.6f) * 0.055f * gal) * alzada * mv, cab = Mathf.Sin(fase * V + 2.1f) * 7f * gal * mv, pica = ave && !muerto ? Picoteo() : 0, lado = Mathf.Sin(fase * V) * 1.6f * mv * (1 - gal), respira = Mathf.Sin(tiempo * 1.6f + semilla) * 0.003f * alzada;
            // en la pendiente el tronco se inclina con el suelo
            float dy = 0, inc = 0; if (suelo != null && m < 0.01f && !ave) { float y = raiz.position.y, d = Mathf.Abs(patas[1].pie.z), t = Mathf.Abs(patas[0].pie.z), f = suelo(raiz.TransformPoint(new Vector3(0, 0, d))) - y, g = suelo(raiz.TransformPoint(new Vector3(0, 0, -t))) - y; f = Mathf.Clamp(f, -0.6f, 0.6f) ; g = Mathf.Clamp(g, -0.6f, 0.6f); inc = Mathf.Atan2(g - f, d + t) * Mathf.Rad2Deg; dy = (f + g) * 0.5f; }
            float baja = e * (ave ? altC * 0.42f : alzada * 0.60f); var R = raiz.rotation; Vector3 X = Vector3.right, Y = Vector3.up, Z = Vector3.forward;
            // muerto: cae sobre el costado, con el lomo a media altura del ancho del cuerpo
            var tumba = Quaternion.AngleAxis(-88 * m, Z); float piso = Mathf.Lerp(0, ave ? 0.10f : alzada * 0.27f, m);
            var rc = tumba * Quaternion.AngleAxis(inc + cab + pica * 34, X) * Quaternion.AngleAxis(lado, Z); var pc = h["cadera"].p0; var piv = new Vector3(0, pc.y, 0); var pos = piv + new Vector3(0, bob + respira + dy - baja, 0); pos.y = Mathf.Lerp(pos.y, piso, m); var cadP = pos + rc * (pc - piv);
            foreach (var x in orden) Poner(x, Quaternion.identity); h["cadera"].t.position = raiz.TransformPoint(cadP); Poner(h["cadera"], rc);
            // columna: el tronco se curva hacia donde gira y se arquea al galopar
            float cur = giroS * 0.10f; if (h.TryGetValue("lomo", out var lo)) Poner(lo, rc * Quaternion.AngleAxis(cur * 0.5f, Y) * Quaternion.AngleAxis(Mathf.Sin(fase * V + 0.4f) * 5 * gal * mv, X)); if (h.TryGetValue("pecho", out var pe)) Poner(pe, rc * Quaternion.AngleAxis(cur, Y) * Quaternion.AngleAxis(-cab * 0.5f * gal + (ave ? 26 * pica : 9 * Mathf.SmoothStep(0, 1, pasta)), X)); var rp = pe != null ? Rel(pe) : rc;
            Cuello(rp, e, m, v, mv, gal, dt); Cola(rc, m, v, gal); if (!ave) Orejas(dt, m);
            for (int i = 0; i < patas.Count; i++)
            {
                var p = patas[i]; float paso = ave ? i * 0.5f : new[] { 0f, 0.25f, 0.5f, 0.75f }[i], tr = ave ? paso : new[] { 0f, 0.5f, 0.5f, 0f }[i], ga = ave ? paso : new[] { 0f, 0.42f, 0.10f, 0.55f }[i]; float of = Mathf.Lerp(Mathf.Lerp(paso, tr, tro), ga, gal); float u = Mathf.Repeat(fase - of, 1), av = ave ? 0.6f : apoyo; float recorre = zan * av; Vector3 pie = p.pie; float dobla = 0, alza;
                if (u < av) { float k = u / av; pie.z += Mathf.Lerp(0.5f, -0.5f, k) * recorre * mv; alza = 0; dobla = -Mathf.Clamp01((k - 0.8f) / 0.2f) * 0.35f; }
                else { float k = (u - av) / (1 - av), s = Mathf.SmoothStep(0, 1, k); pie.z += Mathf.Lerp(-0.5f, 0.5f, s) * recorre * mv; alza = Mathf.Sin(Mathf.PI * Mathf.Pow(k, 0.8f)) * alzada * Mathf.Lerp(ave ? 0.22f : 0.11f, 0.26f, gal + tro * 0.4f) * mv; dobla = Mathf.Sin(Mathf.PI * Mathf.Min(1, k * 1.12f)); }
                dobla *= mv; pie.y += alza; if (suelo != null && m < 0.01f && e < 0.01f) { var w = raiz.TransformPoint(new Vector3(pie.x, 0, pie.z)); pie.y += Mathf.Clamp(suelo(w) - raiz.position.y, -0.5f, 0.5f); }
                var ab = p.a.p0; float sx = pie.x > 0 ? 1 : -1;
                if (e > 0) { var ech = p.tras ? new Vector3(pie.x * 1.9f, p.alto * 0.55f, ab.z + alzada * 0.24f) : ave ? new Vector3(pie.x, p.alto * 0.6f, pie.z + 0.02f) : new Vector3(pie.x * 0.9f, p.alto * 0.55f, ab.z + alzada * 0.06f); pie = Vector3.Lerp(pie, ech, e); dobla = Mathf.Lerp(dobla, p.tras ? 0.2f : 1.6f, e); }
                if (m > 0) { float rel2 = p.largo * 0.93f; var sue = cadP + rc * (p.pie - pc) + rc * new Vector3(0, alzada * 0.05f, (p.tras ? -0.06f : 0.10f) * alzada * (sx > 0 ? 1.4f : 0.6f)); sue.y = Mathf.Max(sue.y, 0.03f); pie = Vector3.Lerp(pie, sue, m); dobla = Mathf.Lerp(dobla, 0.3f, m); }
                Pierna(p, pie, dobla, m, e, p.tras || ave ? rc : rp, rc);
            }
        }
        // 0 = cabeza arriba, 1 = pico en el suelo: varios picotazos seguidos y luego levanta la cabeza a mirar
        float Picoteo() { float w = Mathf.SmoothStep(0, 1, pasta), pi = Mathf.Repeat(tiempo * 1.7f + semilla, 3.2f); return w * (pi < 2 ? 0.84f + 0.16f * Mathf.Abs(Mathf.Sin(pi * Mathf.PI * 2)) : Mathf.SmoothStep(0, 1, Mathf.Abs(pi - 2.6f) / 0.6f) * 0.84f); }
        // rotación nueva del hueso = giro (en ejes del cuerpo) sobre su reposo
        void Poner(Hueso x, Quaternion giro) { x.t.rotation = raiz.rotation * giro * x.q0; }
        Quaternion Rel(Hueso x) => Quaternion.Inverse(raiz.rotation) * x.t.rotation * Quaternion.Inverse(x.q0);
        Vector3 P(Hueso x) => raiz.InverseTransformPoint(x.t.position);

        // cadera→rodilla→corvejón con la ley del coseno; la caña y el casco siguen su propio doblez
        void Pierna(Pata p, Vector3 meta, float dobla, float m, float e, Quaternion rb, Quaternion rc)
        {
            Vector3 A = P(p.a), a0 = p.b.p0 - p.a.p0, b0 = p.c.p0 - p.b.p0, c0 = p.d.p0 - p.c.p0; float l1 = a0.magnitude, l2 = b0.magnitude; var eje = Vector3.right;
            float ang = (p.tras ? 46 : ave ? 55 : 72) * dobla; if (p.tras && e > 0) ang = Mathf.Lerp(ang, -74, e); var der = m > 0 ? Quaternion.Slerp(Quaternion.identity, rc, m) : Quaternion.identity; var cana = der * Quaternion.AngleAxis(ang, eje) * c0; var C = meta - cana;
            // si no alcanza, la caña se acuesta hasta que alcance
            for (int k = 0; k < 6 && (C - A).magnitude > (l1 + l2) * 0.995f; k++) { var va = (C - A).normalized; C = Vector3.Lerp(C, A + va * (l1 + l2) * 0.99f, 1); var dir = (meta - C).normalized; cana = dir * c0.magnitude; C = meta - cana; }
            var d = C - A; float dist = Mathf.Clamp(d.magnitude, Mathf.Abs(l1 - l2) + 0.002f, (l1 + l2) * 0.998f); d = d.normalized; var polo = rb * (p.b.p0 - (p.a.p0 + p.c.p0) * 0.5f); if (e > 0 && p.tras) polo = Vector3.Lerp(polo.normalized, new Vector3(Mathf.Sign(meta.x) * 0.45f, 0.15f, 1f), e); polo -= d * Vector3.Dot(polo, d); polo = polo.magnitude < 1e-5f ? Vector3.forward : polo.normalized;
            float ca = Mathf.Clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1); var B = A + d * (l1 * ca) + polo * (l1 * Mathf.Sqrt(1 - ca * ca)); var C2 = A + d * dist;
            Apuntar(p.a, a0, B - A); Apuntar(p.b, b0, C2 - B); Apuntar(p.c, c0, meta - C2); float cas = e > 0.5f && p.tras ? 0 : dobla > 0 ? dobla * (ave ? 40 : 55) : dobla * -38; Poner(p.d, der * Quaternion.AngleAxis(cas, eje));
        }
        void Apuntar(Hueso x, Vector3 antes, Vector3 ahora) { Poner(x, Quaternion.FromToRotation(antes, ahora)); }

        void Cuello(Quaternion rp, float e, float m, float v, float mv, float gal, float dt)
        {
            var c1 = Dar("cuello1"); var c2 = Dar("cuello2"); var cz = Dar("cabeza"); if (cz == null) return; const float V = Mathf.PI * 2;
            float mira = Mathf.Sin(tiempo * 0.37f + semilla * 5) * Mathf.Sin(tiempo * 0.23f + semilla) * 26 * (1 - pasta) * (1 - mv) * (1 - m) + giroS * 0.22f, sube = ave ? 0 : (Mathf.Sin(fase * V * 2 + 0.8f) * 2.2f * (1 - gal) + Mathf.Sin(fase * V + 0.4f) * 6 * gal) * mv + 14 * gal + 10 * e * (1 - m), av = 0;
            if (ave && mv > 0) av = Mathf.Repeat(fase * 2, 1); // las aves dejan quieta la cabeza y la adelantan de golpe
            var gy = Quaternion.AngleAxis(mira * 0.35f, Vector3.up); var gx = Quaternion.AngleAxis(sube * 0.5f, Vector3.right); float flojo = m * (ave ? 40 : 16);
            if (c1 != null) Poner(c1, rp * gy * gx * Quaternion.AngleAxis(flojo + (ave ? (av < 0.6f ? Mathf.Lerp(8, -6, av / 0.6f) : Mathf.Lerp(-6, 8, (av - 0.6f) / 0.4f)) * mv : 0), Vector3.right)); if (c2 != null) Poner(c2, rp * gy * gy * gx * Quaternion.AngleAxis(flojo, Vector3.right)); Poner(cz, rp * gy * gy * gy * Quaternion.AngleAxis(sube * 0.3f, Vector3.right));
            if (pasta < 0.01f || m > 0.01f) return;
            // come: se busca el giro del cuello que deja la boca en el pasto; las aves dan picotazos
            float w = ave ? Picoteo() : Mathf.SmoothStep(0, 1, pasta); if (ave && c1 != null && c2 != null) { PicoAlSuelo(c1, c2, cz, w); return; } if (Mathf.Repeat(tiempo * 0.09f + semilla, 1) > 0.82f) w *= 0.35f;
            var meta = new Vector3(Mathf.Sin(tiempo * 0.5f + semilla) * alzada * 0.10f, alzada * 0.045f, boca.z * 0.86f); if (suelo != null) meta.y += Mathf.Clamp(suelo(raiz.TransformPoint(new Vector3(0, 0, meta.z))) - raiz.position.y, -0.5f, 0.5f); var ini = Boca(cz);
            // hasta donde alcanza el cuello estirado, sin despegar la boca del suelo
            if (c1 != null && c2 != null) { var o1 = P(c1); float L = ((c2.p0 - c1.p0).magnitude + (cz.p0 - c2.p0).magnitude + (boca - cz.p0).magnitude) * 0.965f, dv = o1.y - meta.y; meta.z = Mathf.Min(meta.z, o1.z + Mathf.Sqrt(Mathf.Max(alzada * alzada * 0.01f, L * L - dv * dv))); } meta = Vector3.Lerp(ini, meta, w);
            var cad = c1 != null ? new[] { cz, c2, c1 } : new[] { cz }; for (int it = 0; it < 12; it++) foreach (var x in cad) { if (x == null) continue; var o = P(x); var a = Boca(cz) - o; var b = meta - o; if (a.sqrMagnitude < 1e-8f || b.sqrMagnitude < 1e-8f) continue; var g = Quaternion.Slerp(Quaternion.identity, Quaternion.FromToRotation(a, b), x == cz ? 0.30f : x == c2 ? 0.6f : 0.9f); x.t.rotation = raiz.rotation * g * Quaternion.Inverse(raiz.rotation) * x.t.rotation; }
            if (!ave) { float mas = Mathf.Sin(tiempo * 7.5f) * 1.6f * w; cz.t.rotation = raiz.rotation * Quaternion.AngleAxis(mas, Vector3.right) * Quaternion.Inverse(raiz.rotation) * cz.t.rotation; } // arranca y mastica
        }
        // la cabeza apunta hacia abajo y el cuello, en dos tramos, la lleva hasta el suelo (o hasta donde alcance, como la garza al pescar)
        void PicoAlSuelo(Hueso c1, Hueso c2, Hueso cz, float w)
        {
            if (w < 0.001f) return; var rz = Quaternion.AngleAxis(Mathf.Sin(tiempo * 0.5f + semilla) * 8 * w, Vector3.up) * Quaternion.AngleAxis(58 * w, Vector3.right); var o = P(c1); float l1 = (c2.p0 - c1.p0).magnitude, l2 = (cz.p0 - c2.p0).magnitude; var ini = P(cz);
            var bo = new Vector3(0, alzada * 0.02f, Mathf.Max(boca.z * 0.95f, o.z + (l1 + l2) * 0.62f)); if (suelo != null) bo.y += Mathf.Clamp(suelo(raiz.TransformPoint(new Vector3(0, 0, bo.z))) - raiz.position.y, -0.3f, 0.3f); var N = Vector3.Lerp(ini, bo - rz * (boca - cz.p0), w);
            var d = N - o; float dist = Mathf.Clamp(d.magnitude, Mathf.Abs(l1 - l2) + 0.004f, (l1 + l2) * 0.985f); d = d.normalized; var polo = Rel(c1) * (c2.p0 - (c1.p0 + cz.p0) * 0.5f) + new Vector3(0, 0, l1 * w); polo -= d * Vector3.Dot(polo, d); polo = polo.magnitude < 1e-5f ? Vector3.forward : polo.normalized;
            float ca = Mathf.Clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1); var M = o + d * (l1 * ca) + polo * (l1 * Mathf.Sqrt(1 - ca * ca)); Apuntar(c1, c2.p0 - c1.p0, M - o); Apuntar(c2, cz.p0 - c2.p0, o + d * dist - M); Poner(cz, rz);
        }
        Vector3 Boca(Hueso cz) => P(cz) + Rel(cz) * (boca - cz.p0);
        Hueso Dar(string n) => h.TryGetValue(n, out var x) ? x : null;
        void Cola(Quaternion rc, float m, float v, float gal)
        {
            float golpe = Mathf.Max(0, Mathf.Sin(tiempo * 0.9f + semilla * 3)) * 30, s = Mathf.Sin(tiempo * 3.1f + semilla) * (6 + golpe) * (1 - m), alza = ave ? 0 : 32 * gal; bool perro = Dar("cola3") != null && Dar("cola3").p0.y > Dar("cola1").p0.y; if (perro) { s = Mathf.Sin(tiempo * 9) * 22 * (1 - m) * (v < 1.5f ? 1 : 0.4f); alza = 0; }
            var q = rc; for (int i = 1; i <= 3; i++) { var x = Dar("cola" + i); if (x == null) return; q = q * Quaternion.AngleAxis(s * (ave ? 0.12f : 0.5f), perro ? Vector3.up : Vector3.forward) * Quaternion.AngleAxis(alza * 0.5f + (perro ? 30 * m : 0), Vector3.right); Poner(x, q); }
        }
        void Orejas(float dt, float m)
        {
            tOreja -= dt; if (tOreja < 0) { tOreja = 0.5f + Mathf.Repeat(tiempo * 7.13f + semilla, 1) * 2.6f; orejaD = Mathf.Repeat(tiempo * 3.7f, 1) < 0.5f ? 1 : 0; orejaI = 1 - orejaD; }
            float k = tOreja < 0.35f ? Mathf.Sin(tOreja / 0.35f * Mathf.PI * 3) * 16 * (1 - m) : 0; var cz = Dar("cabeza"); if (cz == null) return; var r = Rel(cz); var d = Dar("orejaD"); var i = Dar("orejaI"); if (d != null) Poner(d, r * Quaternion.AngleAxis(k * orejaD, Vector3.up)); if (i != null) Poner(i, r * Quaternion.AngleAxis(-k * orejaI, Vector3.up));
        }
    }
}
