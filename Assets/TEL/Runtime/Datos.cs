// Datos de la campaña (exportados desde el juego web a Resources/Datos): niveles de las dos campañas,
// operaciones, armas, tipos de enemigo, roles, personajes y municipios.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Linea { public string quien, texto; public Linea(string q, string t) { quien = q; texto = t; } }
    public class Opcion { public string texto, nota, final, mod; public int honor, hum; public Dictionary<string, float> fac = new Dictionary<string, float>(); }
    public class Eleccion { public string quien, texto; public List<Opcion> opciones = new List<Opcion>(); }
    public class GrupoEnemigo { public string faccion; public int n; public List<string> tipos = new List<string>(); }
    public class Objetivo { public string tipo, texto, quien, jefe; public int n; public float t; public bool evac; }
    public class Nivel
    {
        public string id, dept, capital, bioma, hora, clima, landmark, titulo, desbloquea;
        public int capitulo, calaveras, civiles, aliados;
        public bool final, tutorial, esOperacion;
        public Objetivo obj = new Objetivo();
        public GrupoEnemigo e, e2;
        public List<Linea> brief = new List<Linea>(), outro = new List<Linea>();
        public Eleccion eleccion;
        public string jefeNombre, jefeTipo; public float jefeHp;
        public string bando; // en operaciones: facción del jugador
        public List<string> armas; // en operaciones: armas fijas
    }
    public class ArmaDef { public string id, nombre, tipo; public float dano, rpm, alcance, dispersion, recarga, retroceso; public int cargador, reserva, perdigones; public bool auto, mira, proyectil; }
    public class TipoEnemigo { public string id, nombre, arma; public float hp, velocidad, alcance, cd; public int rafaga; }

    public static class Datos
    {
        public static Dictionary<string, ArmaDef> Armas = new Dictionary<string, ArmaDef>();
        public static Dictionary<string, TipoEnemigo> Tipos = new Dictionary<string, TipoEnemigo>();
        public static List<Nivel> Guerrilla = new List<Nivel>(), Soldado = new List<Nivel>(), Operaciones = new List<Nivel>();
        public static Dictionary<string, string[]> Municipios = new Dictionary<string, string[]>();
        public static Dictionary<string, object> Roles;
        static bool listo;

        static Dictionary<string, object> Cargar(string nombre)
        {
            var ta = Resources.Load<TextAsset>("Datos/" + nombre);
            if (ta == null) { Debug.LogWarning("Falta Resources/Datos/" + nombre + ". Ejecuta el menú Tierra en Llamas → 1. Configurar proyecto."); return null; }
            return Json.D(Json.Parse(ta.text));
        }
        public static void Iniciar()
        {
            if (listo) return; listo = true;
            var w = Cargar("weapons_campaign");
            if (w != null)
            {
                foreach (var kv in Json.D(w["weapons"]))
                {
                    var d = Json.D(kv.Value);
                    Armas[kv.Key] = new ArmaDef
                    {
                        id = kv.Key, nombre = Json.S(d, "name"), tipo = Json.S(d, "type"), dano = Json.F(d, "damage", 20), rpm = Json.F(d, "rpm", 300),
                        alcance = Json.F(d, "range", 80), dispersion = Json.F(d, "spread", 0.03f), recarga = Json.F(d, "reload", 2), retroceso = Json.F(d, "recoil", 0.02f),
                        cargador = Json.I(d, "mag", 0), reserva = Json.I(d, "reserve", 0), perdigones = Json.I(d, "pellets", 1), auto = Json.B(d, "auto"),
                        mira = Json.B(d, "scope"), proyectil = Json.B(d, "projectile")
                    };
                }
                foreach (var kv in Json.D(w["enemy_types"]))
                {
                    var d = Json.D(kv.Value);
                    Tipos[kv.Key] = new TipoEnemigo { id = kv.Key, nombre = Json.S(d, "name"), arma = Json.S(d, "weapon"), hp = Json.F(d, "hp", 100), velocidad = Json.F(d, "speed", 3), alcance = Json.F(d, "range", 50), cd = Json.F(d, "cd", 1), rafaga = Json.I(d, "burst", 3) };
                }
            }
            var g = Cargar("levels"); if (g != null) foreach (var o in Json.L(g["levels"])) Guerrilla.Add(LeerNivel(Json.D(o)));
            var s = Cargar("levels_soldado"); if (s != null) foreach (var o in Json.L(s["levels"])) Soldado.Add(LeerNivel(Json.D(o)));
            var op = Cargar("operations"); if (op != null) foreach (var o in Json.L(op["operations"])) { var d = Json.D(o); if (Json.B(d, "playable")) Operaciones.Add(LeerOperacion(d)); }
            var m = Cargar("municipios"); if (m != null) foreach (var kv in Json.D(m["municipios"])) { var l = Json.L(kv.Value); Municipios[kv.Key] = new[] { l.Count > 0 ? l[0]?.ToString() : "", l.Count > 1 ? l[1]?.ToString() : null }; }
            var r = Cargar("roles"); if (r != null) Roles = Json.D(r["roles"]);
        }
        static GrupoEnemigo LeerGrupo(object o)
        {
            var l = o as List<object>; if (l == null || l.Count < 3) return null;
            var g = new GrupoEnemigo { faccion = l[0].ToString(), n = (int)(double)l[1] }; foreach (var t in Json.L(l[2])) g.tipos.Add(t.ToString()); return g;
        }
        static List<Linea> LeerLineas(object o) { var r = new List<Linea>(); foreach (var x in Json.L(o)) { var l = Json.L(x); if (l.Count >= 2) r.Add(new Linea(l[0].ToString(), l[1].ToString())); } return r; }
        static Objetivo LeerObj(Dictionary<string, object> d) => new Objetivo { tipo = Json.S(d, "type", "eliminar"), n = Json.I(d, "n", 1), t = Json.F(d, "t", 120), texto = Json.S(d, "text", null), quien = Json.S(d, "who", null), jefe = Json.S(d, "boss", null), evac = Json.B(d, "evac") };
        static Nivel LeerNivel(Dictionary<string, object> d)
        {
            var n = new Nivel
            {
                id = Json.S(d, "id"), dept = Json.S(d, "dept"), capital = Json.S(d, "capital"), bioma = Json.S(d, "biome", "selva"), hora = Json.S(d, "time", "dia"), clima = Json.S(d, "weather", "claro"),
                landmark = Json.S(d, "landmark", "none"), titulo = Json.S(d, "title"), capitulo = Json.I(d, "chapter", 1), calaveras = Json.I(d, "skull", 1), civiles = Json.I(d, "civ", 0), aliados = Json.I(d, "allies", 0),
                final = Json.B(d, "final"), tutorial = Json.B(d, "tutorial"), desbloquea = Json.S(d, "unlock", null), obj = LeerObj(Json.D(Json.G(d, "obj"))),
                e = LeerGrupo(Json.G(d, "e")), e2 = LeerGrupo(Json.G(d, "e2")), brief = LeerLineas(Json.G(d, "brief")), outro = LeerLineas(Json.G(d, "outro"))
            };
            var boss = Json.D(Json.G(d, "boss")); if (boss != null) { n.jefeNombre = Json.S(boss, "name"); n.jefeTipo = Json.S(boss, "type", "fusilero"); n.jefeHp = Json.F(boss, "hp", 400); }
            var ch = Json.D(Json.G(d, "choice"));
            if (ch != null)
            {
                n.eleccion = new Eleccion { quien = Json.S(ch, "who"), texto = Json.S(ch, "text") };
                foreach (var oo in Json.L(Json.G(ch, "opts")))
                {
                    var od = Json.D(oo); var op = new Opcion { texto = Json.S(od, "t"), nota = Json.S(od, "note"), final = Json.S(od, "final", null), mod = Json.S(od, "mod", null), honor = Json.I(od, "honor"), hum = Json.I(od, "hum") };
                    var fac = Json.D(Json.G(od, "fac")); if (fac != null) foreach (var kv in fac) op.fac[kv.Key] = (float)(double)kv.Value;
                    n.eleccion.opciones.Add(op);
                }
            }
            return n;
        }
        static Nivel LeerOperacion(Dictionary<string, object> d)
        {
            var g = Json.D(d["game"]);
            var n = new Nivel
            {
                id = Json.S(d, "dept") + "_" + Json.S(d, "id"), dept = Json.S(d, "place"), titulo = Json.S(d, "name"), bioma = Json.S(g, "biome", "selva"), hora = Json.S(g, "time", "dia"), clima = Json.S(g, "weather", "claro"),
                landmark = Json.S(g, "landmark", "none"), calaveras = Json.I(g, "skull", 2), civiles = Json.I(g, "civ", 0), aliados = Json.I(g, "allies", 0), esOperacion = true,
                obj = LeerObj(Json.D(g["obj"])), e = LeerGrupo(Json.G(g, "enemies")), e2 = LeerGrupo(Json.G(g, "e2")), brief = LeerLineas(Json.G(g, "intro")), bando = Json.S(g, "side", "Ejercito"), armas = new List<string>()
            };
            foreach (var a in Json.L(Json.G(g, "loadout"))) n.armas.Add(a.ToString());
            n.capital = Json.S(d, "summary"); // la ficha usa el resumen
            return n;
        }
        public static List<Nivel> Campana(string rol) => rol == "soldado" ? Soldado : Guerrilla;
        public static string Codigo(string id) => id.Split('_')[0];
    }
}
