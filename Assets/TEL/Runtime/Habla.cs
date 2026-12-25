// Diálogos en el juego: órdenes y reportes entre compañeros en combate, conversaciones cuando están tranquilos,
// saludos de la gente con los modismos de su región y la radio de tu bando. Las voces con acento colombiano
// están en Resources/VozCO (tools/voces/voces_colombia.py); si falta una voz, se muestra solo el subtítulo.
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public static class Habla
    {
        static Dictionary<string, object> dat;
        static Dictionary<string, object> Dat { get { if (dat == null) { var ta = Resources.Load<TextAsset>("Datos/dialogos"); dat = ta ? Json.D(Json.Parse(ta.text)) : new Dictionary<string, object>(); } return dat; } }
        static Dictionary<string, object> Sub(Dictionary<string, object> d, string k) => Json.D(Json.G(d, k));
        public static string Region { get { var n = Juego.I ? Juego.I.nivelActual : null; string cod = n != null ? Datos.Codigo(n.id) : ""; return Json.S(Sub(Dat, "regiones"), cod, "paisa"); } }
        public static string Familia(string region) => Json.S(Sub(Dat, "familias"), region, "co");
        public static string VozArmada(string bando) => bando == "ejercito" || bando == "policia" ? "co" : Familia(Region);
        static bool ConMujer(string bando) { foreach (var x in Json.L(Json.G(Dat, "conVozMujer"))) if (x.ToString() == bando) return true; return false; }
        public static string Nombre(string bando, bool mujer) => Json.S(Sub(Dat, mujer ? "nombresM" : "nombres"), bando, mujer ? "Vecina" : "Vecino");
        public static List<object> Lineas(string bando, string cat)
        {
            if (bando == "civil") { if (cat == "nada") return Json.L(Json.G(Dat, "nada")); if (cat == "rescate") return Json.L(Json.G(Dat, "rescate")); return Json.L(Json.G(Sub(Sub(Dat, "civiles"), Region), cat)); }
            return Json.L(Json.G(Sub(Sub(Dat, "combate"), bando), cat));
        }
        public static List<object> Radio(string lado) => Json.L(Json.G(Sub(Dat, "radio"), lado));
        public static List<object> Charlas(string bando) => bando == "civil" ? Json.L(Json.G(Sub(Sub(Dat, "civiles"), Region), "charlas")) : Json.L(Json.G(Sub(Dat, "charlas"), bando));

        // voz de un combatiente: hombre (dos timbres) o mujer si el bando la tiene
        public static string VozGenero(string bando, bool mujer, int id) => bando == "civil" ? (mujer ? "m" : "h") : mujer && ConMujer(bando) ? "m0" : (Mathf.Abs(id) % 2 == 0 ? "h0" : "h1");
        public static string VozId(string bando) => bando == "civil" ? Region : VozArmada(bando);
        public static AudioClip Clip(string vozId, string g, string texto) => Resources.Load<AudioClip>("VozCO/" + Voces.Clave("DLG|" + vozId + "|" + g, texto));

        static readonly Dictionary<string, float> ultimo = new Dictionary<string, float>(); static float ultimoGlobal;
        // Dice una línea de la categoría (contacto, avance, flanqueo, cobertura, recarga, herido, baja, perdido, despejado, apoyo, alto, saludo, miedo, rescate…)
        public static float Decir(string bando, string cat, Vector3 pos, int id, bool mujer, bool forzar = false)
        {
            var l = Lineas(bando, cat); if (l.Count == 0) return 0;
            string k = bando + cat; float espera = cat == "miedo" ? 3.5f : 4.5f;
            if (!forzar && (ultimo.TryGetValue(k, out float t) && Time.time - t < espera || Time.time - ultimoGlobal < 1.4f)) return 0;
            ultimo[k] = Time.time; ultimoGlobal = Time.time;
            string texto = l[(Mathf.Abs(id) + Random.Range(0, l.Count)) % l.Count].ToString();
            return Hablar(VozId(bando), VozGenero(bando, mujer, id), texto, pos, Nombre(bando, mujer), id);
        }
        // reproduce una línea en 3D con subtítulo; devuelve cuánto dura
        public static float Hablar(string vozId, string g, string texto, Vector3 pos, string quien, int id, float alcance = 45)
        {
            var clip = Clip(vozId, g, texto); float vol = Juego.I ? Juego.I.P.volVoces : 1;
            if (clip) Sfx.Voz(clip, pos, vol, alcance, 0.97f + (Mathf.Abs(id) % 7) * 0.01f);
            var j = Jugador.I; if (j && (j.transform.position - pos).sqrMagnitude < alcance * alcance * 0.6f) HUD.I?.Charla(quien, texto);
            return clip ? clip.length : 0.9f + texto.Length * 0.06f;
        }
        // cuando recargas, el compañero más cercano te dice que te cubre
        public static void ApoyoRecarga(Vector3 p)
        {
            IA mejor = null; float md = 15 * 15;
            foreach (var ia in IA.Todos) { if (!ia || !ia.salud.vivo || ia.rol != RolIA.Aliado) continue; float d = (ia.transform.position - p).sqrMagnitude; if (d < md) { md = d; mejor = ia; } }
            if (mejor && Random.value < 0.6f) Decir(Gritos.Grupo(mejor.salud.faccion), "apoyo", mejor.transform.position, mejor.GetInstanceID(), mejor.mujer);
        }
    }

    // Conversaciones de los que están cerca y tranquilos, saludos de la gente, y la radio de tu bando
    public class Charlas : MonoBehaviour
    {
        float tProxima = 10, tRadio = 50, tSaludo; bool hablando; AudioSource radio;
        public static Charlas Crear(Transform padre) { var c = new GameObject("Charlas").AddComponent<Charlas>(); c.transform.SetParent(padre, false); return c; }
        void Start()
        {
            radio = gameObject.AddComponent<AudioSource>(); radio.spatialBlend = 0; radio.playOnAwake = false;
            gameObject.AddComponent<AudioHighPassFilter>().cutoffFrequency = 450; gameObject.AddComponent<AudioLowPassFilter>().cutoffFrequency = 3200; gameObject.AddComponent<AudioDistortionFilter>().distortionLevel = 0.35f; gameObject.AddComponent<VozFuerte>().ganancia = 2.2f;
        }
        static bool EnCombate() { foreach (var ia in IA.Todos) if (ia && ia.salud.vivo && ia.blanco) return true; return false; }
        void Update()
        {
            var j = Jugador.I; if (!j || !j.salud.vivo || Time.timeScale == 0) return; Vector3 pj = j.transform.position;
            tRadio -= Time.deltaTime; if (tRadio <= 0) { tRadio = Random.Range(100f, 170f); if (!EnCombate() && !hablando) StartCoroutine(Radio(j)); }
            tSaludo -= Time.deltaTime;
            if (tSaludo <= 0 && !hablando && !j.vehiculo && ModoLibre.Estrellas == 0)
            {
                // la gente saluda cuando pasas cerca; las patrullas de tu bando te dan la novedad
                bool soldado = j.salud.faccion == "FuerzaNacional";
                foreach (var ia in IA.Todos)
                {
                    if (!ia || !ia.salud.vivo || ia.alerta || ia.blanco || ia.charlaCon) continue; if ((ia.transform.position - pj).sqrMagnitude > 16) continue;
                    if (ia.rol == RolIA.Civil) { Habla.Decir("civil", soldado ? "saludo_s" : "saludo_g", ia.transform.position, ia.GetInstanceID(), ia.mujer, true); tSaludo = 18; break; }
                    if (soldado && (ia.rol == RolIA.Aliado || ia.ley)) { Habla.Decir(Gritos.Grupo(ia.salud.faccion), "saludo", ia.transform.position, ia.GetInstanceID(), ia.mujer, true); tSaludo = 18; break; }
                }
            }
            if (hablando) return; tProxima -= Time.deltaTime; if (tProxima > 0) return; tProxima = 3;
            if (EnCombate()) return;
            IA a = null, b = null;
            foreach (var x in IA.Todos)
            {
                if (!Libre(x) || (x.transform.position - pj).sqrMagnitude > 22 * 22) continue;
                foreach (var y in IA.Todos) { if (y == x || !Libre(y) || Bando(y) != Bando(x) || (y.transform.position - x.transform.position).sqrMagnitude > 7 * 7) continue; a = x; b = y; break; }
                if (a) break;
            }
            if (a) StartCoroutine(Conversar(a, b));
        }
        static bool Libre(IA x) => x && x.salud.vivo && !x.alerta && !x.blanco && !x.charlaCon && x.rol != RolIA.Rehen && !x.herido;
        static string Bando(IA x) => x.rol == RolIA.Civil ? "civil" : Gritos.Grupo(x.salud.faccion);

        IEnumerator Conversar(IA a, IA b)
        {
            string bando = Bando(a); var lista = Habla.Charlas(bando); if (lista.Count == 0) { tProxima = 30; yield break; }
            // elige una conversación que cuadre con quiénes están (hombres y mujeres)
            List<object> conv = null; IA[] papeles = null;
            for (int intento = 0; intento < 8 && conv == null; intento++)
            {
                var c = Json.L(lista[Random.Range(0, lista.Count)]); if (c.Count == 0) continue;
                var tags = new List<string>(); foreach (var l in c) { string t = Json.L(l)[0].ToString(); if (!tags.Contains(t)) tags.Add(t); }
                if (bando != "civil") { conv = c; papeles = new[] { a, b }; break; }
                bool M0 = tags[0].StartsWith("m"), M1 = tags.Count > 1 && tags[1].StartsWith("m");
                if (a.mujer == M0 && (tags.Count < 2 || b.mujer == M1)) { conv = c; papeles = new[] { a, b }; }
                else if (b.mujer == M0 && (tags.Count < 2 || a.mujer == M1)) { conv = c; papeles = new[] { b, a }; }
            }
            if (conv == null) { tProxima = 15; yield break; }
            hablando = true; a.charlaCon = b; b.charlaCon = a; string vozId = Habla.VozId(bando);
            var orden = new List<string>();
            foreach (var l in conv)
            {
                var par = Json.L(l); string tag = par[0].ToString(), texto = par[1].ToString(); if (!orden.Contains(tag)) orden.Add(tag);
                var quien = papeles[Mathf.Min(orden.IndexOf(tag), 1)];
                if (!quien || !quien.salud.vivo || quien.alerta || quien.blanco || !quien.charlaCon || EnCombate()) break;
                string g = bando == "civil" ? tag : Habla.VozGenero(bando, quien.mujer, orden.IndexOf(tag));
                float dur = Habla.Hablar(vozId, g, texto, quien.transform.position + Vector3.up * 1.6f, Habla.Nombre(bando, quien.mujer), quien.GetInstanceID(), 30);
                yield return new WaitForSeconds(dur + 0.45f);
            }
            if (a) a.charlaCon = null; if (b) b.charlaCon = null; hablando = false; tProxima = Random.Range(25f, 45f);
        }
        IEnumerator Radio(Jugador j)
        {
            string lado = j.salud.faccion == "FuerzaNacional" ? "s" : "g";
            var l = new List<object>(Habla.Radio(lado)); var niv = Juego.I.nivelActual; if (niv == null || !niv.esOperacion) foreach (var x in Bandos.Textos(Bandos.Id(lado == "s" ? "soldado" : "guerrillero"), "radio")) { l.Add(x); l.Add(x); } if (l.Count == 0) yield break;
            string texto = l[Random.Range(0, l.Count)].ToString(); var clip = Habla.Clip("radio", lado, texto);
            Sfx.Plano(Sfx.Clic("radio", 1400, 0.08f, 0.25f), 0.4f); yield return new WaitForSeconds(0.15f);
            if (clip) { radio.clip = clip; radio.volume = Juego.I.P.volVoces; radio.Play(); }
            HUD.I?.Charla("Radio", texto);
            yield return new WaitForSeconds(clip ? clip.length : 3); Sfx.Plano(Sfx.Clic("radio", 1400, 0.08f, 0.25f), 0.4f);
        }
    }

    // Hablar con la gente (tecla E / botón USAR): saludan, y a veces cuentan dónde vieron a los armados (pista en el mapa)
    public static class Conversar
    {
        static float tLibre;
        public static IA Cercano(Vector3 p)
        {
            IA mejor = null; float md = 2.6f * 2.6f;
            foreach (var ia in IA.Todos) { if (!ia || ia.rol != RolIA.Civil || !ia.salud.vivo || ia.alerta || ia.herido) continue; float d = (ia.transform.position - p).sqrMagnitude; if (d < md) { md = d; mejor = ia; } }
            return mejor;
        }
        public static void Con(IA ia, Jugador j)
        {
            if (Time.time < tLibre || ModoLibre.Estrellas > 0) { if (ModoLibre.Estrellas > 0) Habla.Decir("civil", "miedo", ia.transform.position, ia.GetInstanceID(), ia.mujer, true); return; }
            bool soldado = j.salud.faccion == "FuerzaNacional"; Vector3 pj = j.transform.position;
            // enemigos que la persona pudo haber visto (cerca del caserío)
            var vistos = new List<IA>(); foreach (var e in IA.Todos) if (e && e.salud.vivo && e.rol == RolIA.Enemigo && !e.ley && (e.transform.position - ia.transform.position).sqrMagnitude < 160 * 160) vistos.Add(e);
            string cat; bool pista = false;
            if (ia.vecesHablado == 0) cat = soldado ? "saludo_s" : "saludo_g";
            else if (vistos.Count > 0 && ia.vecesHablado < 3 && Random.value < 0.75f) { cat = soldado ? "pista_s" : "pista_g"; pista = true; }
            else cat = "nada";
            ia.vecesHablado++;
            float dur = Habla.Decir("civil", cat, ia.transform.position + Vector3.up * 1.6f, ia.GetInstanceID(), ia.mujer, true);
            ia.conJugador = Time.time + Mathf.Max(3f, dur + 1.5f); tLibre = Time.time + Mathf.Max(1.5f, dur);
            if (pista)
            {
                // marca a los más cercanos a la persona durante 30 s y los señala con un aviso
                vistos.Sort((a, b) => (a.transform.position - ia.transform.position).sqrMagnitude.CompareTo((b.transform.position - ia.transform.position).sqrMagnitude));
                int n = Mathf.Min(4, vistos.Count); for (int k = 0; k < n; k++) Mapa.I?.Revelar(vistos[k], 30);
                var d = vistos[0].transform.position - pj; HUD.I?.Aviso("Pista: " + n + (n == 1 ? " armado" : " armados") + " al " + Rumbo(d) + ", a unos " + Mathf.RoundToInt(d.magnitude / 10) * 10 + " m (marcados en el mapa)");
            }
        }
        static string Rumbo(Vector3 d) { float a = Mathf.Repeat(Mathf.Atan2(d.x, d.z) * Mathf.Rad2Deg, 360); string[] r = { "norte", "nororiente", "oriente", "suroriente", "sur", "suroccidente", "occidente", "noroccidente" }; return r[Mathf.RoundToInt(a / 45) % 8]; }
    }
}
