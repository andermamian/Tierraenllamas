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
        public static AudioClip Linea(string quien, string texto) { string k = Clave(quien, texto); var c = Resources.Load<AudioClip>("VozCO/" + k); return c ? c : Resources.Load<AudioClip>("Voz/" + k); }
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
        // las líneas ahora son órdenes, reportes y frases de la gente según la región (ver Habla y Datos/dialogos.json)
        public static void Decir(string faccion, string cat, Vector3 pos, int variante, bool mujer = false)
        {
            string g = Grupo(faccion); if (g == "civil" && cat == "contacto") return;
            Habla.Decir(g, cat, pos, variante, mujer);
        }
    }

    // Sube las voces más de lo que deja el volumen de Unity (que llega hasta 1). Los picos se redondean para que no suene roto.
    public class VozFuerte : MonoBehaviour
    {
        public float ganancia = 2.6f;
        void OnAudioFilterRead(float[] d, int canales)
        {
            float g = ganancia; for (int i = 0; i < d.Length; i++) { float x = d[i] * g, a = x < 0 ? -x : x; if (a > 0.6f) { float r = (a - 0.6f) / 0.38f; a = 0.6f + 0.38f * (r / (1 + r)); x = x < 0 ? -a : a; } d[i] = x; }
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
        // Sonidos grabados por síntesis física (tools/sonidos/sintetizar.py) en Resources/Sonidos; si faltan, los de código
        static readonly Dictionary<string, AudioClip> archivos = new Dictionary<string, AudioClip>();
        public static AudioClip Archivo(string nombre) { if (!archivos.TryGetValue(nombre, out var c)) archivos[nombre] = c = Resources.Load<AudioClip>("Sonidos/" + nombre); return c; }
        static AudioClip Variante(string nombre, int n) => Archivo(nombre + "_" + Random.Range(0, n));
        public static AudioClip DisparoLejos(string arma) { var c = Archivo("disparo_" + arma + "_lejos"); return c ? c : Disparo(arma); }
        // tiro con su eco: si lo oyes de lejos suena apagado y con la cola del monte
        public static void Tiro(string arma, Vector3 desde, float alcance)
        {
            var cam = Camera.main; bool lejos = cam && (cam.transform.position - desde).sqrMagnitude > 70 * 70;
            En(lejos ? DisparoLejos(arma) : Disparo(arma), desde, lejos ? 1.4f : 1, lejos ? Mathf.Max(alcance, 600) : alcance);
        }
        public static AudioClip Trueno() { var c = Variante("trueno", 2); return c ? c : Explosion(); }
        public static AudioClip Vaina() { var c = Variante("vaina", 3); return c ? c : Clic("vaina", 3400, 0.03f, 0.25f); }
        // Disparo: chasquido + cuerpo filtrado + golpe grave + cola
        public static AudioClip Disparo(string arma)
        {
            var archivo = Variante("disparo_" + arma, 2); if (archivo) return archivo;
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
        public static AudioClip Explosion() { var a = Variante("explosion", 2); if (a) return a; float lp = 0; return Crear("explosion", 2.2f, t => { lp += (Ruido() - lp) * 0.04f; return (lp * 3f + Mathf.Sin(2 * Mathf.PI * (60 - t * 20) * t) * 0.7f) * Mathf.Exp(-t * 1.6f); }); }
        public static AudioClip Impacto() => Variante("impacto", 3) ?? Crear("impacto", 0.15f, t => Ruido() * Mathf.Exp(-t * 40) * 0.6f);
        public static AudioClip Paso(bool duro = false) { var a = Variante(duro ? "paso_duro" : "paso_blando", 4); if (a) return a; float lp = 0; return Crear("paso", 0.12f, t => { lp += (Ruido() - lp) * 0.08f; return lp * 2.5f * Mathf.Exp(-t * 40); }); }
        // pito de carro (dos tonos, como el de las camionetas y taxis)
        // chirrido de llantas al frenar duro
        public static AudioClip Chirrido() => Crear("chirrido", 0.9f, t => (Mathf.Sin(2 * Mathf.PI * (1900 + 120 * Mathf.Sin(t * 40)) * t) * 0.25f + Ruido() * 0.15f) * Mathf.Clamp01(t * 20) * Mathf.Clamp01((0.9f - t) * 4));
        public static AudioClip Pito() => Crear("pito", 0.55f, t => (Mathf.Sign(Mathf.Sin(2 * Mathf.PI * 410 * t)) * 0.25f + Mathf.Sign(Mathf.Sin(2 * Mathf.PI * 520 * t)) * 0.2f) * Mathf.Clamp01(t * 60) * Mathf.Clamp01((0.55f - t) * 30) * (t > 0.22f && t < 0.3f ? 0 : 1) * 0.7f);
        public static AudioClip Latido() => Crear("latido", 0.5f, t => Mathf.Sin(2 * Mathf.PI * 55 * t) * (Mathf.Exp(-t * 18) + (t > 0.18f ? Mathf.Exp(-(t - 0.18f) * 18) * 0.8f : 0)));

        // motores en bucle: carro, moto, rotor de helicóptero, hélice
        public static AudioClip Motor(string tipo)
        {
            var a = Archivo("motor_" + tipo); if (a) return a;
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
            if (!c) return; var oido = Camera.main; if (oido && (oido.transform.position - pos).sqrMagnitude > maxD * maxD) return; // no alcanza a oírse
            // 32 parlantes que se reutilizan: en un tiroteo sonaban cientos y cada uno era un objeto nuevo
            float t = Time.unscaledTime; int k = -1; for (int i = 0; i < parlantes.Length; i++) { if (!parlantes[i] || fin[i] <= t) { k = i; break; } if (k < 0 || fin[i] < fin[k]) k = i; }
            var a = parlantes[k]; if (!a) { a = parlantes[k] = new GameObject("sfx").AddComponent<AudioSource>(); a.playOnAwake = false; } a.Stop(); a.transform.position = pos;
            a.clip = c; a.volume = vol; a.pitch = pitch * Random.Range(0.95f, 1.05f); a.spatialBlend = 1; a.rolloffMode = AudioRolloffMode.Linear; a.minDistance = 2; a.maxDistance = maxD; a.dopplerLevel = 0; a.Play();
            fin[k] = t + c.length / Mathf.Max(0.1f, a.pitch) + 0.05f;
        }
        static readonly AudioSource[] parlantes = new AudioSource[32]; static readonly float[] fin = new float[32];
        // voces de la gente: parlantes aparte (los disparos no les quitan el puesto), más fuertes y que se oyen claras de más lejos
        static readonly AudioSource[] bocas = new AudioSource[8]; static readonly float[] finBoca = new float[8];
        public static void Voz(AudioClip c, Vector3 pos, float vol, float maxD, float pitch)
        {
            if (!c) return; var oido = Camera.main; if (oido && (oido.transform.position - pos).sqrMagnitude > maxD * maxD) return;
            float t = Time.unscaledTime; int k = 0; for (int i = 0; i < bocas.Length; i++) { if (!bocas[i] || finBoca[i] <= t) { k = i; break; } if (finBoca[i] < finBoca[k]) k = i; }
            var a = bocas[k]; if (!a) { a = bocas[k] = new GameObject("voz").AddComponent<AudioSource>(); a.playOnAwake = false; a.spatialBlend = 0.85f; a.rolloffMode = AudioRolloffMode.Linear; a.dopplerLevel = 0; a.gameObject.AddComponent<VozFuerte>(); }
            a.Stop(); a.transform.position = pos; a.clip = c; a.volume = Mathf.Clamp01(vol); a.pitch = pitch; a.minDistance = 7; a.maxDistance = maxD; a.Play(); finBoca[k] = t + c.length / Mathf.Max(0.1f, pitch) + 0.05f;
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
