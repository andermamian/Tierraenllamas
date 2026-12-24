// Sonido: voces dobladas (Resources/Voz, generadas con el juego web) y efectos sintetizados por código
// (disparos por capas, recargas, impactos, pasos, explosiones). Los efectos suenan en 3D.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public static class Voces
    {
        static Dictionary<string, object> idx;
        public static string Clave(string quien, string texto)
        {
            uint h = 0x811c9dc5; string s = quien + "|" + texto;
            foreach (char c in s) { h ^= c; h *= 0x01000193; }
            return ToBase36(h);
        }
        static string ToBase36(uint v) { const string d = "0123456789abcdefghijklmnopqrstuvwxyz"; if (v == 0) return "0"; var sb = new System.Text.StringBuilder(); while (v > 0) { sb.Insert(0, d[(int)(v % 36)]); v /= 36; } return sb.ToString(); }
        public static bool EsRadio(string quien, string texto) { if (idx == null) Cargar(); var e = Json.D(Json.G(idx, Clave(quien, texto))); return e != null && Json.S(e, "fx", "") == "radio"; }
        static void Cargar() { var ta = Resources.Load<TextAsset>("Datos/voz_index"); idx = ta ? Json.D(Json.Parse(ta.text)) : new Dictionary<string, object>(); }
        // Clip de una línea de diálogo (o null si no hay voz para esa línea)
        public static AudioClip Linea(string quien, string texto) => Resources.Load<AudioClip>("Voz/" + Clave(quien, texto));
        // Grito de combate: grupo (ejercito, guerrilla, paramilitar, sicario, policia, civil...), variante por personaje
        public static AudioClip Grito(string grupo, string texto, int variante)
        {
            if (idx == null) Cargar(); string k = Clave("BARK_" + grupo, texto); var e = Json.D(Json.G(idx, k)); int n = e != null ? Json.I(e, "n", 1) : 1;
            return Resources.Load<AudioClip>("Voz/" + k + "_" + Mathf.Abs(variante) % Mathf.Max(1, n));
        }
    }

    public static class Gritos
    {
        public static readonly Dictionary<string, Dictionary<string, string[]>> G = new Dictionary<string, Dictionary<string, string[]>>
        {
            ["ejercito"] = new Dictionary<string, string[]> { ["contacto"] = new[] { "¡Contacto al frente!", "¡Enemigo a la vista!", "¡Allá están, allá!", "¡Fuego, fuego!" }, ["herido"] = new[] { "¡Me dieron!", "¡Ay, mi pierna!", "¡Estoy herido!" }, ["recarga"] = new[] { "¡Recargando!", "¡Cúbranme, recargo!" }, ["baja"] = new[] { "¡Hombre abajo!", "¡Cayó uno!" } },
            ["guerrilla"] = new Dictionary<string, string[]> { ["contacto"] = new[] { "¡Ahí vienen los chulos!", "¡Plomo, muchachos!", "¡Contacto, contacto!", "¡Por allá, camaradas!" }, ["herido"] = new[] { "¡Me pegaron!", "¡Ay, Dios!", "¡Estoy herido, camarada!" }, ["recarga"] = new[] { "¡Recargo, compa!", "¡Cúbrame, que recargo!" }, ["baja"] = new[] { "¡Mataron a uno de los nuestros!", "¡Cayó un compañero!" } },
            ["paramilitar"] = new Dictionary<string, string[]> { ["contacto"] = new[] { "¡Allá, allá, dele!", "¡Quiubo, plomo con esos!", "¡Ahí está el man!" }, ["herido"] = new[] { "¡Me dieron, hermano!", "¡Ay, jueputa!" }, ["recarga"] = new[] { "¡Recargando, cúbrame!", "¡Me quedé sin tiros!" }, ["baja"] = new[] { "¡Le dieron al compa!", "¡Cayó el Mono!" } },
            ["sicario"] = new Dictionary<string, string[]> { ["contacto"] = new[] { "¡Parce, ahí viene!", "¡Dele, dele!", "¡Llegó la ley, mijo!" }, ["herido"] = new[] { "¡Me dieron, parce!", "¡Ay, mamá!" }, ["recarga"] = new[] { "¡Recargo, parce!", "¡Pásenme un proveedor!" }, ["baja"] = new[] { "¡Mataron al Flaco!", "¡Cayó uno, parce!" } },
            ["policia"] = new Dictionary<string, string[]> { ["contacto"] = new[] { "¡Alto, Policía Nacional!", "¡Quieto ahí!" }, ["herido"] = new[] { "¡Agente herido!" }, ["recarga"] = new[] { "¡Recargando!" }, ["baja"] = new[] { "¡Compañero caído!" } },
            ["civil"] = new Dictionary<string, string[]> { ["miedo"] = new[] { "¡Ayuda! ¡Ayuda!", "¡No dispare, por favor!", "¡Corran, corran!", "¡Dios mío!", "¡Mis hijos, mis hijos!", "¡No, por favor!" }, ["rescate"] = new[] { "¡Gracias, gracias!", "¡Dios le pague, mijo!", "Sáqueme de aquí, por favor." } },
        };
        public static string Grupo(string faccion)
        {
            if (string.IsNullOrEmpty(faccion)) return "ejercito";
            if (faccion.Contains("Frente") || faccion.Contains("Guerrilla")) return "guerrilla";
            if (faccion.Contains("Halcones") || faccion.Contains("Paramil")) return "paramilitar";
            if (faccion.Contains("Cartel")) return "sicario";
            if (faccion.Contains("Policia")) return "policia";
            if (faccion.Contains("Civil")) return "civil";
            return "ejercito";
        }
        static readonly Dictionary<string, float> ultimo = new Dictionary<string, float>();
        public static void Decir(string faccion, string cat, Vector3 pos, int variante)
        {
            string g = Grupo(faccion); if (!G.TryGetValue(g, out var cats) || !cats.TryGetValue(cat, out var lista)) return;
            string k = g + cat; if (ultimo.TryGetValue(k, out float t) && Time.time - t < 2.5f) return; ultimo[k] = Time.time;
            var clip = Voces.Grito(g, lista[Random.Range(0, lista.Length)], variante); if (clip) Sfx.En(clip, pos, 1.2f, 45f);
        }
    }

    public static class Sfx
    {
        static readonly Dictionary<string, AudioClip> cache = new Dictionary<string, AudioClip>();
        const int SR = 44100;
        static AudioClip Crear(string nombre, float dur, System.Func<float, float> f)
        {
            if (cache.TryGetValue(nombre, out var c)) return c;
            int n = (int)(dur * SR); var d = new float[n]; for (int i = 0; i < n; i++) d[i] = Mathf.Clamp(f(i / (float)SR), -1, 1);
            c = AudioClip.Create(nombre, n, 1, SR, false); c.SetData(d, 0); cache[nombre] = c; return c;
        }
        static readonly System.Random R = new System.Random(7);
        static float Ruido() => (float)(R.NextDouble() * 2 - 1);
        // Disparo: chasquido + cuerpo filtrado + golpe grave + cola
        public static AudioClip Disparo(string arma)
        {
            float cuerpo = arma == "beretta92" || arma == "mini_uzi" ? 0.12f : arma == "remington870" || arma == "dragunov" ? 0.3f : 0.18f;
            float grave = arma == "remington870" ? 80 : arma == "dragunov" ? 90 : arma == "beretta92" ? 160 : 115;
            float lp = 0; return Crear("tiro_" + arma, 0.9f, t =>
            {
                float n = Ruido(); lp += (n - lp) * (t < 0.01f ? 0.9f : 0.18f);
                float env = t < 0.004f ? t / 0.004f : Mathf.Exp(-(t - 0.004f) / cuerpo * 3.2f);
                float tail = Mathf.Exp(-t * 3.5f) * 0.25f * lp;
                return (lp * env * 0.9f + Mathf.Sin(2 * Mathf.PI * grave * t * (1 - t * 0.6f)) * env * 0.6f + tail) * 0.9f;
            });
        }
        public static AudioClip Clic(string id, float freq, float dur, float vol = 0.5f) => Crear("clic_" + id, dur, t => (Ruido() * 0.6f + Mathf.Sin(2 * Mathf.PI * freq * t) * 0.4f) * Mathf.Exp(-t / dur * 6) * vol);
        public static AudioClip Explosion() { float lp = 0; return Crear("explosion", 2.2f, t => { lp += (Ruido() - lp) * 0.04f; return (lp * 3f + Mathf.Sin(2 * Mathf.PI * (60 - t * 20) * t) * 0.7f) * Mathf.Exp(-t * 1.6f); }); }
        public static AudioClip Impacto() => Crear("impacto", 0.15f, t => Ruido() * Mathf.Exp(-t * 40) * 0.6f);
        public static AudioClip Paso() { float lp = 0; return Crear("paso", 0.12f, t => { lp += (Ruido() - lp) * 0.08f; return lp * 2.5f * Mathf.Exp(-t * 40); }); }
        public static AudioClip Latido() => Crear("latido", 0.5f, t => Mathf.Sin(2 * Mathf.PI * 55 * t) * (Mathf.Exp(-t * 18) + (t > 0.18f ? Mathf.Exp(-(t - 0.18f) * 18) * 0.8f : 0)));

        // motores en bucle: carro, moto, rotor de helicóptero, hélice
        public static AudioClip Motor(string tipo)
        {
            float f0 = tipo == "moto" ? 48 : tipo == "carro" ? 32 : tipo == "helice" ? 55 : 22; float lp = 0, fase = 0;
            return Crear("motor_" + tipo, 1f, t =>
            {
                fase += f0 / SR; float saw = (fase % 1f) * 2 - 1; lp += (Ruido() - lp) * 0.05f;
                if (tipo == "rotor") { float golpe = Mathf.Pow(Mathf.Abs(Mathf.Sin(Mathf.PI * t * 22)), 8); return (lp * 2.2f * (0.3f + golpe) + Mathf.Sin(2 * Mathf.PI * 22 * t) * 0.25f) * 0.7f; }
                return (saw * 0.35f + Mathf.Sin(2 * Mathf.PI * f0 * 2 * t) * 0.2f + lp * 1.5f) * 0.6f;
            });
        }
        public static void En(AudioClip c, Vector3 pos, float vol = 1, float maxD = 120, float pitch = 1)
        {
            if (!c) return; var go = new GameObject("sfx"); go.transform.position = pos; var a = go.AddComponent<AudioSource>();
            a.clip = c; a.volume = vol; a.pitch = pitch * Random.Range(0.95f, 1.05f); a.spatialBlend = 1; a.rolloffMode = AudioRolloffMode.Linear; a.minDistance = 2; a.maxDistance = maxD; a.dopplerLevel = 0; a.Play();
            Object.Destroy(go, c.length / Mathf.Max(0.1f, a.pitch) + 0.1f);
        }
        public static void Plano(AudioClip c, float vol = 1) { if (!c || !Camera.main) return; En(c, Camera.main.transform.position, vol, 500); }
        public static void Recarga(string id, float dur, Vector3 pos)
        {
            En(Clic("ret", 3200, 0.05f), pos, 0.6f, 20); Juego.I.StartCoroutine(Retrasar(dur * 0.5f, () => En(Clic("ent", 1500, 0.07f), pos, 0.8f, 20)));
            Juego.I.StartCoroutine(Retrasar(dur * 0.82f, () => En(Clic("cer", 2400, 0.06f), pos, 0.8f, 20)));
        }
        static System.Collections.IEnumerator Retrasar(float t, System.Action a) { yield return new WaitForSeconds(t); a(); }
    }
}
