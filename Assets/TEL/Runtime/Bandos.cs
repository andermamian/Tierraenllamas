// Cada bando tiene su jefe, su discurso por capítulo, sus armas, su radio, sus dilemas y sus misiones (Resources/Datos/bandos.json, hecho
// por tools/voces/bandos_src.py). El Ejército y las FARC siguen la historia original; los demás tienen su propia campaña de 33 misiones
// (tools/voces/misiones), con decisiones y finales propios. Todas llegan al senador Vélez en Bogotá, cada una por su camino.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public static class Bandos
    {
        static Dictionary<string, object> dat; static readonly Dictionary<string, List<Nivel>> hechas = new Dictionary<string, List<Nivel>>();
        static Dictionary<string, object> Dat { get { if (dat == null) { var ta = Resources.Load<TextAsset>("Datos/bandos"); dat = ta ? Json.D(Json.Parse(ta.text)) : new Dictionary<string, object>(); } return dat; } }
        public static bool Legal(string b) => b == "Ejercito" || b == "Policia" || b == "GOES" || b == "FuerzaAerea";
        // el bando elegido, si va con ese lado; en partidas viejas sin bando, el de siempre
        public static string Id(string rol) { string b = Juego.I ? Juego.I.P.bando : null; return string.IsNullOrEmpty(b) || Legal(b) != (rol == "soldado") ? (rol == "soldado" ? "Ejercito" : "FARC") : b; }
        public static Dictionary<string, object> De(string id) => Json.D(Json.G(Json.D(Json.G(Dat, "bandos")), id));
        public static List<string> Textos(string id, string clave) { var l = new List<string>(); foreach (var x in Json.L(Json.G(De(id), clave))) l.Add(x.ToString()); return l; }
        public static string Faccion(string rol) => Json.S(De(Id(rol)), "faccion", rol == "soldado" ? "FuerzaNacional" : "FrenteAmazonico");

        public static List<Nivel> Campana(string rol)
        {
            var origen = rol == "soldado" ? Datos.Soldado : Datos.Guerrilla; string id = Id(rol); if (hechas.TryGetValue(id, out var ya) && ya.Count == origen.Count) return ya;
            var b = De(id); if (b == null || origen.Count == 0) return origen; var l = new List<Nivel>(); int cap = 0;
            for (int i = 0; i < origen.Count; i++) { bool primero = origen[i].capitulo != cap; cap = origen[i].capitulo; try { l.Add(Adaptar(origen[i], b, i, primero)); } catch (System.Exception e) { Debug.LogException(e); l.Add(origen[i]); } }
            return hechas[id] = l;
        }
        static Nivel Adaptar(Nivel o, Dictionary<string, object> b, int i, bool primero)
        {
            string jefe = Json.S(b, "jefe"), ayu = Json.S(b, "ayudante"); var disc = Json.L(Json.G(b, "discursos")); var brief = new List<Linea>();
            void Discurso() { if (primero && disc.Count > 0) foreach (var t in Json.L(disc[Mathf.Clamp(o.capitulo - 1, 0, disc.Count - 1)])) brief.Add(new Linea(jefe, t.ToString())); }
            var n = new Nivel
            {
                id = o.id, dept = o.dept, capital = o.capital, bioma = o.bioma, hora = o.hora, clima = o.clima, landmark = o.landmark, titulo = o.titulo, desbloquea = o.desbloquea, capitulo = o.capitulo, calaveras = o.calaveras, civiles = o.civiles, aliados = o.aliados,
                final = o.final, tutorial = o.tutorial, obj = o.obj, e = Cambiar(o.e, b), e2 = Cambiar(o.e2, b), brief = brief, outro = o.outro, eleccion = o.eleccion, jefeNombre = o.jefeNombre, jefeTipo = o.jefeTipo, jefeHp = o.jefeHp
            };
            if (Json.B(b, "historia")) { Discurso(); brief.AddRange(o.brief); return n; }
var m = Json.D(Json.G(Json.D(Json.G(b, "misiones")), o.id)); if (m == null) { Discurso(); brief.AddRange(o.brief); return n; }
            // misión propia del bando en este departamento
            string lugar = Json.S(Json.D(Json.G(Dat, "lugares")), o.id); if (lugar != "") brief.Add(new Linea("Narrador", lugar));
            Discurso(); brief.Add(new Linea(jefe, Json.S(m, "jefe"))); brief.Add(new Linea(ayu, Json.S(m, "ayudante"))); n.aliados = Mathf.Max(o.aliados, Json.I(b, "aliados", 1));
            n.outro = new List<Linea> { new Linea(jefe, Json.S(m, "cierre")) };
            n.titulo = Json.S(m, "titulo", o.titulo);
            // Bogotá: el mismo adversario y las mismas cuatro salidas para todos, dichas con palabras de cada bando
            if (o.final)
            {
                n.outro.InsertRange(0, o.outro); if (o.eleccion == null) return n; var fo = Json.D(Json.G(Dat, "final_opciones")); n.eleccion = new Eleccion { quien = ayu, texto = Json.S(Dat, "final_texto", o.eleccion.texto) };
                foreach (var x in o.eleccion.opciones) { string t = Json.S(fo, Salida(x.final), x.texto); n.eleccion.opciones.Add(new Opcion { texto = t, nota = "Elegí cómo terminar: " + t.ToLowerInvariant(), final = x.final, mod = x.mod, honor = x.honor, hum = x.hum, fac = x.fac }); }
                return n;
            }
            string tipo = Json.S(m, "tipo", o.obj.tipo); n.obj = new Objetivo { tipo = tipo, n = o.obj.tipo == tipo ? o.obj.n : 3, t = o.obj.tipo == tipo ? o.obj.t : 120, texto = Json.S(m, "texto", null), etiqueta = Json.S(m, "etiqueta", null), accion = Json.S(m, "accion", null) };
            if (tipo == "jefe") { n.jefeNombre = Json.S(m, "blanco", "el jefe"); if (string.IsNullOrEmpty(n.jefeTipo)) n.jefeTipo = i % 2 == 0 ? "ametrallador" : "francotirador"; if (n.jefeHp <= 0) n.jefeHp = 350 + o.capitulo * 50; } else { n.jefeNombre = null; n.jefeTipo = null; n.jefeHp = 0; }
            n.eleccion = null; var dil = Json.L(Json.G(Json.D(Json.G(Dat, "dilemas")), Json.S(b, "dilemas"))); if (i % 2 == 0 && dil.Count > 0) n.eleccion = Leer(Json.D(dil[i / 2 % dil.Count]), jefe, ayu);
            return n;
        }
        // a cuál de las cinco salidas corresponde cada final de la historia original
        static string Salida(string final) { switch (final) { case "sold_verdad": case "la_paz_imperfecta": return "verdad"; case "sold_uniforme": case "el_hombre_del_estado": return "orden"; case "sold_venganza": case "la_selva_lo_reclamo": return "guerra"; case "sold_precio": case "el_senor_del_norte": return "precio"; default: return "ceniza"; } }
        static readonly string[] NOMBRES = { "verdad", "La Verdad Completa", "orden", "Puerta Cerrada", "guerra", "Otra Vez la Guerra", "precio", "El Precio", "ceniza", "Ceniza" };
        // el final contado para el bando del jugador (el Ejército y las FARC conservan los suyos)
        public static Dictionary<string, object> Final(string id, Dictionary<string, object> original)
        {
            if (!Juego.I) return original; string k = Salida(id); var t = Json.G(Json.D(Json.G(Json.D(Json.G(Dat, "finales")), Id(Juego.I.P.rol))), k); if (t == null || original == null) return original;
            return new Dictionary<string, object>(original) { ["text"] = t, ["name"] = NOMBRES[System.Array.IndexOf(NOMBRES, k) + 1] };
        }
        static GrupoEnemigo Cambiar(GrupoEnemigo g, Dictionary<string, object> b) { if (g == null) return null; return new GrupoEnemigo { faccion = Json.S(Json.D(Json.G(b, "enemigos")), g.faccion, g.faccion), n = g.n, tipos = g.tipos }; }
        static Eleccion Leer(Dictionary<string, object> d, string jefe, string ayu)
        {
            var e = new Eleccion { quien = Json.S(d, "quien") == "jefe" ? jefe : ayu, texto = Json.S(d, "text") };
            foreach (var x in Json.L(Json.G(d, "opts")))
            {
                var o = Json.D(x); var op = new Opcion { texto = Json.S(o, "t"), nota = Json.S(o, "note"), mod = Json.S(o, "mod", null), honor = Json.I(o, "honor"), hum = Json.I(o, "hum") };
                var f = Json.D(Json.G(o, "fac")); if (f != null) foreach (var kv in f) op.fac[kv.Key] = (float)(double)kv.Value; e.opciones.Add(op);
            }
            return e;
        }
    }
}
