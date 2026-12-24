// Menú principal: crear personaje (bando, nombre, dificultad), campaña por departamentos, operaciones históricas,
// opciones de gráficos, sonido y controles, y el diario de decisiones.
using UnityEngine;
using UnityEngine.UI;

namespace TEL
{
    public class Menu : MonoBehaviour
    {
        RectTransform raiz, cuerpo; Text titulo;
        void Start()
        {
            Juego.Asegurar(); Time.timeScale = 1; Cursor.lockState = CursorLockMode.None; Cursor.visible = true;
            if (!Camera.main) { var c = new GameObject("Camara Menu").AddComponent<Camera>(); c.tag = "MainCamera"; c.gameObject.AddComponent<AudioListener>(); c.transform.position = new Vector3(0, 8, -20); }
            var l = UI.Lienzo("Menu_Lienzo", 5); raiz = (RectTransform)l.transform;
            var fondo = UI.Panel(raiz, "Fondo", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0.35f)); fondo.raycastTarget = false;
            UI.Panel(raiz, "Franja", new Vector2(0, 0), new Vector2(0.42f, 1), new Color(0.03f, 0.04f, 0.03f, 0.78f));
            UI.Texto(raiz, "TIERRA EN LLAMAS", 64, TextAnchor.UpperLeft, UI.Acento, new Vector2(0, 0.86f), new Vector2(0.42f, 0.98f), new Vector2(50, 0), new Vector2(-20, 0), FontStyle.Bold);
            titulo = UI.Texto(raiz, "", 26, TextAnchor.UpperLeft, UI.Claro, new Vector2(0, 0.8f), new Vector2(0.42f, 0.87f), new Vector2(54, 0), new Vector2(-20, 0));
            cuerpo = UI.Rect(raiz, "Cuerpo", new Vector2(0, 0.05f), new Vector2(0.42f, 0.79f), new Vector2(50, 0), new Vector2(-30, 0));
            UI.Texto(raiz, "Ficción inspirada en el conflicto armado colombiano. Un homenaje a las víctimas.", 16, TextAnchor.LowerRight, UI.Gris, new Vector2(0.45f, 0), new Vector2(1, 0.05f), default, new Vector2(-20, 0));
            Principal();
        }
        void Limpiar(string t) { UI.Limpiar(cuerpo); titulo.text = t; }
        Button B(string t, System.Action a, float fila, bool activo = true) => UI.Boton(cuerpo, t, a, new Vector2(0, 1 - fila * 0.115f - 0.1f), new Vector2(1, 1 - fila * 0.115f), default, default, 26, activo);

        void Principal()
        {
            var P = Juego.I.P; Limpiar(P.iniciada ? P.nombre + " · " + (P.rol == "soldado" ? "Soldado" : "Guerrillero") : "Elige tu camino");
            int f = 0;
            if (P.iniciada) B("Continuar campaña", Campana, f++);
            B("Nueva campaña", Nueva, f++);
            B("Operaciones históricas", Operaciones, f++);
            if (P.iniciada) B("Diario de decisiones", Diario, f++);
            B("Opciones", Opciones, f++);
            if (!Application.isMobilePlatform) B("Salir", Application.Quit, f++);
            if (Datos.Guerrilla.Count == 0) UI.Texto(cuerpo, "No se encontraron los datos del juego.\nEn Unity abre el menú Tierra en Llamas → 1. Configurar proyecto.", 22, TextAnchor.LowerLeft, UI.Rojo, Vector2.zero, new Vector2(1, 0.25f));
        }
        string rolNuevo = "guerrillero"; int difNueva = 1; string nombreNuevo;
        void Nueva()
        {
            Limpiar("Crea tu personaje"); nombreNuevo ??= Juego.I.P.nombre;
            foreach (var (rol, i) in new[] { ("guerrillero", 0), ("soldado", 1) })
            {
                var r = Json.D(Json.G(Datos.Roles, rol)); string nom = Json.S(r, "name", rol), desc = Json.S(r, "desc", "");
                var b = UI.Boton(cuerpo, (rolNuevo == rol ? "> " : "") + nom, () => { rolNuevo = rol; Nueva(); }, new Vector2(i * 0.51f, 0.82f), new Vector2(i * 0.51f + 0.49f, 1), default, default, 20);
                if (rolNuevo == rol) { b.GetComponent<Image>().color = new Color(0.35f, 0.22f, 0.08f, 0.95f); UI.Texto(cuerpo, desc, 18, TextAnchor.UpperLeft, UI.Claro, new Vector2(0, 0.62f), new Vector2(1, 0.8f)); }
            }
            UI.Texto(cuerpo, "Tu nombre (aparece en los diálogos):", 20, TextAnchor.LowerLeft, UI.Claro, new Vector2(0, 0.55f), new Vector2(1, 0.6f));
            var campo = Campo(cuerpo, nombreNuevo, new Vector2(0, 0.45f), new Vector2(1, 0.54f)); campo.onValueChanged.AddListener(v => nombreNuevo = v);
            UI.Texto(cuerpo, "Dificultad:", 20, TextAnchor.LowerLeft, UI.Claro, new Vector2(0, 0.37f), new Vector2(1, 0.42f));
            string[] difs = { "Recluta", "Regular", "Veterano", "Infierno" };
            for (int i = 0; i < 4; i++) { int k = i; var b = UI.Boton(cuerpo, difs[i], () => { difNueva = k; Nueva(); }, new Vector2(i * 0.25f, 0.27f), new Vector2(i * 0.25f + 0.24f, 0.36f), default, default, 20); if (k == difNueva) b.GetComponent<Image>().color = new Color(0.35f, 0.22f, 0.08f, 0.95f); }
            UI.Boton(cuerpo, "Comenzar", () =>
            {
                var P = new Partida { iniciada = true, rol = rolNuevo, nombre = string.IsNullOrWhiteSpace(nombreNuevo) ? "Ceniza" : nombreNuevo.Trim(), dificultad = difNueva };
                var viejo = Juego.I.P; P.volumen = viejo.volumen; P.volVoces = viejo.volVoces; P.sensibilidad = viejo.sensibilidad; P.calidad = viejo.calidad; P.primeraPersona = viejo.primeraPersona; P.municionInfinita = viejo.municionInfinita;
                Juego.I.P = P; Juego.I.Guardar(); Campana();
            }, new Vector2(0, 0.1f), new Vector2(0.6f, 0.21f));
            UI.Boton(cuerpo, "Volver", Principal, new Vector2(0.65f, 0.1f), new Vector2(1, 0.21f));
        }
        static InputField Campo(Transform p, string valor, Vector2 aMin, Vector2 aMax)
        {
            var img = UI.Panel(p, "Campo", aMin, aMax, new Color(0.12f, 0.12f, 0.1f, 0.95f));
            var t = UI.Texto(img.transform, valor, 26, TextAnchor.MiddleLeft, Color.white, Vector2.zero, Vector2.one, new Vector2(14, 0), new Vector2(-14, 0)); t.raycastTarget = false; t.supportRichText = false;
            var inp = img.gameObject.AddComponent<InputField>(); inp.textComponent = t; inp.text = valor; inp.characterLimit = 20; inp.targetGraphic = img; return inp;
        }
        void Campana()
        {
            var P = Juego.I.P; var camp = Datos.Campana(P.rol);
            Limpiar("Campaña de " + P.nombre + " · " + P.completadas.FindAll(id => camp.Exists(n => n.id == id)).Count + "/" + camp.Count + " departamentos · Honor " + P.honor + " · Humanidad " + P.hum);
            var lista = UI.Lista(cuerpo, new Vector2(0, 0.13f), Vector2.one);
            for (int i = 0; i < camp.Count; i++)
            {
                var n = camp[i]; bool ok = Juego.I.Disponible(camp, i); bool hecho = P.completadas.Contains(n.id);
                UI.Fila(lista, (hecho ? "[Hecho] " : ok ? "" : "[Bloqueado] ") + "Cap. " + n.capitulo + " · " + n.dept + " — " + n.titulo + "   (peligro " + Mathf.Clamp(n.calaveras, 1, 5) + "/5)", () => Juego.I.Jugar(n), ok);
            }
            UI.Boton(cuerpo, "Volver", Principal, new Vector2(0, 0), new Vector2(0.4f, 0.1f));
        }
        void Operaciones()
        {
            Limpiar("Operaciones reales del conflicto (recreadas con nombres ficticios en el combate)");
            var lista = UI.Lista(cuerpo, new Vector2(0, 0.13f), Vector2.one);
            foreach (var n in Datos.Operaciones) { var nn = n; UI.Fila(lista, n.titulo + " · " + n.dept + "\n<size=17>" + Recortar(n.capital, 140) + "</size>", () => Juego.I.Jugar(nn), true, 110); }
            UI.Boton(cuerpo, "Volver", Principal, new Vector2(0, 0), new Vector2(0.4f, 0.1f));
        }
        static string Recortar(string s, int n) => string.IsNullOrEmpty(s) ? "" : s.Length <= n ? s : s.Substring(0, n) + "…";
        void Diario()
        {
            var P = Juego.I.P; Limpiar("Diario de " + P.nombre);
            var lista = UI.Lista(cuerpo, new Vector2(0, 0.13f), Vector2.one);
            if (P.diario.Count == 0) UI.Fila(lista, "Todavía no has tomado decisiones.", null, false);
            for (int i = P.diario.Count - 1; i >= 0; i--) UI.Fila(lista, P.diario[i], null, true, 90);
            UI.Boton(cuerpo, "Volver", Principal, new Vector2(0, 0), new Vector2(0.4f, 0.1f));
        }
        void Opciones()
        {
            var P = Juego.I.P; Limpiar("Opciones");
            var nombres = QualitySettings.names; int q = P.calidad >= 0 ? P.calidad : QualitySettings.GetQualityLevel();
            B("Gráficos: " + (P.calidad < 0 ? "Automático (" + nombres[Mathf.Clamp(q, 0, nombres.Length - 1)] + ")" : nombres[Mathf.Clamp(q, 0, nombres.Length - 1)]), () => { P.calidad = P.calidad + 1 >= nombres.Length ? -1 : P.calidad + 1; Juego.I.AplicarCalidad(); Juego.I.Guardar(); Opciones(); }, 0);
            B("Vista: " + (P.primeraPersona ? "Primera persona" : "Tercera persona"), () => { P.primeraPersona = !P.primeraPersona; Juego.I.Guardar(); Opciones(); }, 1);
            B("Munición de reserva: " + (P.municionInfinita ? "Infinita" : "Limitada"), () => { P.municionInfinita = !P.municionInfinita; Juego.I.Guardar(); Opciones(); }, 2);
            B("Controles táctiles en PC: " + (Entrada.forzarTactil ? "Sí" : "No"), () => { Entrada.forzarTactil = !Entrada.forzarTactil; Opciones(); }, 3, !Application.isMobilePlatform);
            UI.Deslizador(cuerpo, "Sensibilidad", 0.2f, 3f, P.sensibilidad, v => { P.sensibilidad = v; Juego.I.Guardar(); }, new Vector2(0, 0.38f), new Vector2(1, 0.46f));
            UI.Deslizador(cuerpo, "Volumen", 0, 1, P.volumen, v => { P.volumen = v; AudioListener.volume = v; Juego.I.Guardar(); }, new Vector2(0, 0.28f), new Vector2(1, 0.36f));
            UI.Deslizador(cuerpo, "Voces", 0, 1, P.volVoces, v => { P.volVoces = v; Juego.I.Guardar(); }, new Vector2(0, 0.18f), new Vector2(1, 0.26f));
            UI.Boton(cuerpo, "Volver", Principal, new Vector2(0, 0), new Vector2(0.4f, 0.1f));
        }
    }
}
