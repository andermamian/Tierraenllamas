// Interfaz en combate: mira dinámica, marcador de acierto, vida y sangrado, munición, objetivo con distancia,
// avisos, subtítulos, decisiones, pausa, resultado, mira telescópica y controles táctiles para Android.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

namespace TEL
{
    public class HUD : MonoBehaviour
    {
        public static HUD I;
        Canvas lienzo; RectTransform raiz;
        Image[] cruz = new Image[4]; Image punto, acierto, danio, flechaDanio, vida, vidaFondo, progreso, supresion, mira; Text tEtiqueta, tVida, tArma, tMunicion, tObjetivo, tDistancia, tAviso, tIndicacion, tJefe, tSubNombre, tSubTexto;
        RectTransform flechaObjetivo, panelSub, panelEleccion, panelPausa, panelResultado; Image barraJefe; GameObject grupoJefe, tactil;
        float tAcierto, tDanio, tAvisoFin; bool pausado;

        public static void Crear() { if (I) return; I = new GameObject("HUD").AddComponent<HUD>(); I.Construir(); }
        void OnDestroy() { if (I == this) I = null; }
        void Construir()
        {
            lienzo = UI.Lienzo("HUD_Lienzo", 10); lienzo.transform.SetParent(transform); raiz = (RectTransform)lienzo.transform;
            supresion = UI.Panel(raiz, "Supresion", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0)); supresion.sprite = Vineta(); supresion.raycastTarget = false;
            danio = UI.Panel(raiz, "Danio", Vector2.zero, Vector2.one, new Color(0.6f, 0, 0, 0)); danio.sprite = Vineta(); danio.raycastTarget = false;
            mira = UI.Panel(raiz, "Telescopio", Vector2.zero, Vector2.one, Color.black); mira.sprite = Telescopio(); mira.preserveAspect = false; mira.raycastTarget = false; mira.gameObject.SetActive(false);
            var c = UI.Rect(raiz, "Cruz", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f));
            for (int i = 0; i < 4; i++) { cruz[i] = UI.Panel(c, "c" + i, new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Color(1, 1, 1, 0.85f)); cruz[i].rectTransform.sizeDelta = i < 2 ? new Vector2(2, 10) : new Vector2(10, 2); cruz[i].raycastTarget = false; }
            punto = UI.Panel(c, "punto", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Color(1, 1, 1, 0.9f)); punto.rectTransform.sizeDelta = new Vector2(3, 3);
            acierto = UI.Panel(c, "acierto", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Color(1, 1, 1, 0)); acierto.sprite = Equis(); acierto.rectTransform.sizeDelta = new Vector2(26, 26); acierto.raycastTarget = false;
            flechaDanio = UI.Panel(c, "flecha", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Color(0.9f, 0.1f, 0.05f, 0)); flechaDanio.rectTransform.sizeDelta = new Vector2(70, 14); flechaDanio.rectTransform.pivot = new Vector2(0.5f, -9); flechaDanio.raycastTarget = false;
            // vida
            vidaFondo = UI.Panel(raiz, "VidaFondo", new Vector2(0, 0), new Vector2(0, 0), new Color(0, 0, 0, 0.5f)); vidaFondo.rectTransform.anchoredPosition = new Vector2(190, 50); vidaFondo.rectTransform.sizeDelta = new Vector2(320, 16);
            vida = UI.Panel(vidaFondo.transform, "Vida", Vector2.zero, Vector2.one, UI.Verde); vida.type = Image.Type.Filled; vida.fillMethod = Image.FillMethod.Horizontal; vida.sprite = Blanco();
            tVida = UI.Texto(raiz, "", 20, TextAnchor.LowerLeft, UI.Claro, Vector2.zero, Vector2.zero, new Vector2(30, 64), new Vector2(520, 110));
            tArma = UI.Texto(raiz, "", 22, TextAnchor.LowerRight, UI.Claro, new Vector2(1, 0), new Vector2(1, 0), new Vector2(-520, 80), new Vector2(-30, 112));
            tMunicion = UI.Texto(raiz, "", 44, TextAnchor.LowerRight, Color.white, new Vector2(1, 0), new Vector2(1, 0), new Vector2(-520, 26), new Vector2(-30, 86), FontStyle.Bold);
            tObjetivo = UI.Texto(raiz, "", 22, TextAnchor.UpperLeft, UI.Claro, new Vector2(0, 1), new Vector2(0, 1), new Vector2(30, -150), new Vector2(700, -24));
            tDistancia = UI.Texto(raiz, "", 20, TextAnchor.UpperCenter, UI.Acento, new Vector2(0.5f, 1), new Vector2(0.5f, 1), new Vector2(-200, -70), new Vector2(200, -40));
            flechaObjetivo = UI.Panel(raiz, "FlechaObjetivo", new Vector2(0.5f, 1), new Vector2(0.5f, 1), UI.Acento).rectTransform; flechaObjetivo.sizeDelta = new Vector2(14, 22); flechaObjetivo.anchoredPosition = new Vector2(0, -24);
            tAviso = UI.Texto(raiz, "", 30, TextAnchor.MiddleCenter, Color.white, new Vector2(0.15f, 0.72f), new Vector2(0.85f, 0.84f), default, default, FontStyle.Bold);
            tEtiqueta = UI.Texto(raiz, "", 20, TextAnchor.MiddleCenter, Color.white, new Vector2(0.35f, 0.44f), new Vector2(0.65f, 0.48f));
            tIndicacion = UI.Texto(raiz, "", 24, TextAnchor.MiddleCenter, UI.Claro, new Vector2(0.3f, 0.36f), new Vector2(0.7f, 0.42f));
            progreso = UI.Panel(raiz, "Progreso", new Vector2(0.4f, 0.33f), new Vector2(0.6f, 0.345f), UI.Acento); progreso.type = Image.Type.Filled; progreso.fillMethod = Image.FillMethod.Horizontal; progreso.sprite = Blanco(); progreso.gameObject.SetActive(false);
            grupoJefe = UI.Rect(raiz, "Jefe", new Vector2(0.3f, 0.9f), new Vector2(0.7f, 0.93f)).gameObject;
            UI.Panel(grupoJefe.transform, "fondo", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0.5f)); barraJefe = UI.Panel(grupoJefe.transform, "barra", Vector2.zero, Vector2.one, UI.Rojo); barraJefe.type = Image.Type.Filled; barraJefe.fillMethod = Image.FillMethod.Horizontal; barraJefe.sprite = Blanco();
            tJefe = UI.Texto(grupoJefe.transform, "", 20, TextAnchor.LowerCenter, Color.white, new Vector2(0, 1), new Vector2(1, 1), new Vector2(0, 2), new Vector2(0, 30)); grupoJefe.SetActive(false);
            // subtítulos
            panelSub = UI.Panel(raiz, "Subtitulos", new Vector2(0.12f, 0.03f), new Vector2(0.88f, 0.2f), new Color(0, 0, 0, 0.62f)).rectTransform;
            tSubNombre = UI.Texto(panelSub, "", 24, TextAnchor.UpperLeft, UI.Acento, Vector2.zero, Vector2.one, new Vector2(22, 0), new Vector2(-22, -12), FontStyle.Bold);
            tSubTexto = UI.Texto(panelSub, "", 26, TextAnchor.UpperLeft, Color.white, Vector2.zero, Vector2.one, new Vector2(22, 10), new Vector2(-22, -46));
            var saltar = panelSub.gameObject.AddComponent<Button>(); saltar.onClick.AddListener(() => Dialogos.saltar = true); panelSub.GetComponent<Image>().raycastTarget = true;
            UI.Texto(panelSub, Entrada.Tactil ? "Toca para seguir" : "Espacio para seguir", 16, TextAnchor.LowerRight, UI.Gris, Vector2.zero, Vector2.one, new Vector2(0, 8), new Vector2(-16, 0));
            panelSub.gameObject.SetActive(false);
            tCharla = UI.Texto(raiz, "", 21, TextAnchor.LowerLeft, Color.white, new Vector2(0, 0.22f), new Vector2(0.5f, 0.42f), new Vector2(30, 0), new Vector2(0, 0)); tCharla.raycastTarget = false;
            var sombra = tCharla.gameObject.AddComponent<Shadow>(); sombra.effectColor = new Color(0, 0, 0, 0.9f); sombra.effectDistance = new Vector2(1.5f, -1.5f);
            tEstrellas = UI.Texto(raiz, "", 34, TextAnchor.UpperRight, new Color(1f, 0.85f, 0.25f), new Vector2(1, 1), new Vector2(1, 1), new Vector2(-420, -230), new Vector2(-30, -180), FontStyle.Bold);
            tVehiculo = UI.Texto(raiz, "", 24, TextAnchor.LowerRight, Color.white, new Vector2(1, 0), new Vector2(1, 0), new Vector2(-620, 120), new Vector2(-30, 200), FontStyle.Bold);
            Mapa.Crear(raiz);
            if (Entrada.Tactil) tactil = ControlesTactiles.Crear(raiz).gameObject;
        }
        int estAnt = -1, vidaAnt = -1;
        void Update()
        {
            var j = Jugador.I; if (!j) return; var a = j.arsenal; var d = a.Def;
            if (charlas.Count > 0 && charlas[0].Item2 < Time.time) { charlas.RemoveAt(0); PintarCharlas(); }
            int est = ModoLibre.Estrellas; if (est != estAnt) { estAnt = est; tEstrellas.text = est > 0 ? new string('★', est) + "<color=#ffffff40>" + new string('★', 5 - est) + "</color>" : ""; }
            float f = Mathf.Clamp01(j.salud.hp / j.salud.max); vida.fillAmount = f; vida.color = f > 0.5f ? UI.Verde : f > 0.25f ? new Color(0.85f, 0.65f, 0.2f) : UI.Rojo;
            int claveVida = (j.sangrando ? 1 : 0) + j.botiquines * 2 + a.granadas * 512; // el texto solo se arma cuando cambia (menos basura en memoria)
            if (claveVida != vidaAnt) { vidaAnt = claveVida; tVida.text = (j.sangrando ? "<color=#e04030>SANGRANDO</color>   " : "") + "Botiquines: " + j.botiquines + "   Granadas: " + a.granadas; }
            tArma.text = d != null ? d.nombre : ""; tMunicion.text = d == null ? "" : a.EsMelee ? "—" : a.recargando ? "RECARGANDO" : a.Cargador + " <size=26>/ " + (a.infinita ? "∞" : a.Reserva.ToString()) + "</size>";
            tMunicion.color = d != null && !a.EsMelee && a.Cargador <= d.cargador * 0.2f ? new Color(1, 0.45f, 0.3f) : Color.white;
            // mira que se abre al moverse y disparar
            float abre = 8 + a.calor * 26 + j.velocidadActual * 3 + (j.agachado ? -3 : 0);
            bool ads = j.apuntando; for (int i = 0; i < 4; i++) cruz[i].enabled = !ads || a.EsMelee;
            cruz[0].rectTransform.anchoredPosition = new Vector2(0, abre + 5); cruz[1].rectTransform.anchoredPosition = new Vector2(0, -abre - 5); cruz[2].rectTransform.anchoredPosition = new Vector2(abre + 5, 0); cruz[3].rectTransform.anchoredPosition = new Vector2(-abre - 5, 0);
            punto.enabled = !ads;
            tAcierto -= Time.deltaTime; var ca = acierto.color; ca.a = Mathf.Clamp01(tAcierto * 4); acierto.color = ca;
            tDanio -= Time.deltaTime; var cd = danio.color; cd.a = Mathf.Clamp01(tDanio) * 0.55f + (1 - f) * 0.35f; danio.color = cd; var cf = flechaDanio.color; cf.a = Mathf.Clamp01(tDanio); flechaDanio.color = cf;
            supresion.color = new Color(0, 0, 0, j.Supresiones * 0.5f);
            if (Time.unscaledTime > tAvisoFin) tAviso.text = "";
            var m = Mision.I;
            if (m)
            {
                tObjetivo.text = m.textoObjetivo;
                if (m.destino.HasValue && j.cam)
                {
                    Vector3 v = m.destino.Value - j.transform.position; tDistancia.text = Mathf.RoundToInt(new Vector3(v.x, 0, v.z).magnitude) + " m";
                    float ang = Vector3.SignedAngle(Vector3.ProjectOnPlane(j.cam.transform.forward, Vector3.up), new Vector3(v.x, 0, v.z), Vector3.up);
                    flechaObjetivo.gameObject.SetActive(true); flechaObjetivo.anchoredPosition = new Vector2(Mathf.Clamp(ang * 4, -500, 500), -24);
                }
                else { tDistancia.text = ""; flechaObjetivo.gameObject.SetActive(false); }
                IA jefe = null; foreach (var ia in IA.Todos) if (!string.IsNullOrEmpty(ia.nombreJefe) && ia.salud.vivo && (ia.transform.position - j.transform.position).sqrMagnitude < 3600) jefe = ia;
                grupoJefe.SetActive(jefe); if (jefe) { barraJefe.fillAmount = jefe.salud.hp / jefe.salud.max; tJefe.text = jefe.nombreJefe; }
            }
        }
        // ---------------------------------------------------------------- llamadas desde el juego
        public void Danio(Vector3 desde)
        {
            tDanio = 1; var j = Jugador.I; if (!j || !j.cam) return; Vector3 v = desde - j.transform.position;
            float ang = Vector3.SignedAngle(Vector3.ProjectOnPlane(j.cam.transform.forward, Vector3.up), new Vector3(v.x, 0, v.z), Vector3.up);
            flechaDanio.rectTransform.localEulerAngles = new Vector3(0, 0, -ang);
        }
        public void Disparo() { }
        public void Acierto(bool cabeza, bool mato) { tAcierto = 0.35f; acierto.color = mato ? new Color(1, 0.25f, 0.2f, 1) : cabeza ? new Color(1, 0.85f, 0.3f, 1) : Color.white; Sfx.Plano(Sfx.Clic("acierto", 2200, 0.03f, 0.3f), 0.35f); }
        public void Aviso(string t, float dur = 2.8f) { tAviso.text = t; tAvisoFin = Time.unscaledTime + dur; }
        public void Etiqueta(string t, bool enemigo) { tEtiqueta.text = t ?? ""; tEtiqueta.color = enemigo ? new Color(1f, 0.45f, 0.4f) : new Color(0.6f, 0.9f, 1f); }
        public void Indicacion(string t) { tIndicacion.text = t ?? ""; }
        public void Progreso(float p) { progreso.gameObject.SetActive(p >= 0); if (p >= 0) progreso.fillAmount = p; }
        // ------------------------------------------------------------------ instrucciones de controles
        public static bool VerControles => !vistos || (Juego.I && Juego.I.P.verControles); static bool vistos;
        public static string TextoControles(bool tactil)
        {
            if (tactil) return
                "<b>A PIE</b>\n" +
                "Joystick izquierdo: moverte (empújalo al fondo para correr)\nDesliza a la derecha de la pantalla: mirar\n" +
                "DISPARAR · MIRA: apuntar · RECARGAR · ARMA: cambiar de arma\n" +
                "GRANADA: lanzar granada · VENDAR: usar botiquín (cura y para el sangrado)\n" +
                "USAR: recoger armas y documentos, poner cargas, liberar rehenes, subir y bajar de vehículos\n" +
                "SALTAR · AGACHAR · VISTA: 1ª o 3ª persona · MAPA · II: pausa\n" +
                "EN EL AGUA: AGACHAR te sumerge y SALTAR te saca · munición, granadas y botiquines se recogen al pasar\n\n" +
                "<b>EN VEHÍCULOS</b>\n" +
                "Joystick: acelerar, frenar y girar · mantén SUBIR/BAJAR: altura del helicóptero o acelerador del avión\n" +
                "DISPARAR: ametralladora · GRANADA: cohetes (Black Hawk y Super Tucano) · USAR: bajarte";
            return
                "<b>A PIE</b>\n" +
                "W A S D: moverte · Shift: correr · Espacio: saltar · C o Ctrl: agacharte\n" +
                "Ratón: mirar · Clic izquierdo: disparar · Clic derecho: apuntar\n" +
                "R: recargar · Q o rueda: cambiar arma · 1-6: elegir arma · F: machete\n" +
                "G: lanzar granada · H: usar botiquín (cura y para el sangrado)\n" +
                "E: recoger armas y documentos, poner cargas, liberar rehenes, subir y bajar de vehículos\n" +
                "V: primera o tercera persona · M: mapa grande · Esc o P: pausa\n" +
                "En el agua: C te sumerge, Espacio te saca, Shift nada más rápido · munición, granadas y botiquines: pasa por encima\n\n" +
                "<b>EN VEHÍCULOS</b>\n" +
                "Carros y motos: W/S acelerar y frenar · A/D girar · Espacio: freno de mano\n" +
                "Helicóptero: Espacio sube · C baja · W A S D se mueve · el ratón gira\n" +
                "Avión: Espacio/C acelerador · W/S nariz abajo/arriba · A/D inclinarse para girar\n" +
                "Black Hawk y Super Tucano: clic ametralladora · G cohetes · E: bajarte\n\n" +
                "Control de Xbox o PlayStation: también funciona.";
        }
        public System.Collections.IEnumerator Controles()
        {
            vistos = true; bool listo = false; if (tactil) tactil.SetActive(false); Cursor.lockState = CursorLockMode.None;
            var p = PanelControles(() => listo = true);
            while (!listo) { var k = UnityEngine.InputSystem.Keyboard.current; if (k != null && (k.enterKey.wasPressedThisFrame || k.spaceKey.wasPressedThisFrame)) listo = true; yield return null; }
            Destroy(p.gameObject); if (tactil) tactil.SetActive(true); if (!Entrada.Tactil) Cursor.lockState = CursorLockMode.Locked;
        }
        RectTransform PanelControles(System.Action cerrar)
        {
            var p = UI.Panel(raiz, "Controles", Vector2.zero, Vector2.one, new Color(0.02f, 0.03f, 0.02f, 0.92f)).rectTransform;
            UI.Texto(p, "CONTROLES", 44, TextAnchor.MiddleCenter, UI.Acento, new Vector2(0.1f, 0.86f), new Vector2(0.9f, 0.96f), default, default, FontStyle.Bold);
            UI.Texto(p, TextoControles(Entrada.Tactil), 23, TextAnchor.UpperLeft, Color.white, new Vector2(0.1f, 0.16f), new Vector2(0.9f, 0.85f));
            UI.Boton(p, Entrada.Tactil ? "Entendido" : "Entendido (Enter)", () => cerrar(), new Vector2(0.38f, 0.04f), new Vector2(0.62f, 0.12f));
            return p;
        }
        Text tEstrellas, tVehiculo, tCharla; readonly List<(string, float)> charlas = new List<(string, float)>();
        // subtítulos de lo que dicen los demás (órdenes, conversaciones, radio)
        public void Charla(string quien, string texto)
        {
            if (!tCharla) return; charlas.Add(("<color=#e0a040>" + quien + ":</color> " + texto, Time.time + 4.5f)); if (charlas.Count > 3) charlas.RemoveAt(0); PintarCharlas();
        }
        void PintarCharlas() { var sb = new System.Text.StringBuilder(); foreach (var c in charlas) sb.AppendLine(c.Item1); tCharla.text = sb.ToString(); }
        // datos del vehículo que manejas: velocidad, altura, acelerador y estado
        public void MostrarVehiculo(Vehiculo v)
        {
            if (!v) { tVehiculo.text = ""; return; }
            float est = Mathf.Clamp01(v.salud.hp / v.salud.max); string col = est > 0.5f ? "#9be08a" : est > 0.25f ? "#e0b040" : "#ff5040";
            tVehiculo.text = v.nombre + "\n" + Mathf.RoundToInt(v.VelocidadKmh) + " km/h" + (v.Aereo ? "   ALT " + Mathf.RoundToInt(Mathf.Min(v.Altura, 999)) + " m" : "") + (v.Aereo && !v.Helicoptero ? "   motor " + Mathf.RoundToInt(v.acelerador * 100) + "%" : "") + "   <color=" + col + ">estado " + Mathf.RoundToInt(est * 100) + "%</color>";
        }
        // pantalla del final de la campaña (según tus decisiones, honor, humanidad y facciones)
        public System.Collections.IEnumerator Final(string id)
        {
            var d = Juego.DatosFinal(id); if (d == null) yield break; bool listo = false;
            if (tactil) tactil.SetActive(false); Cursor.lockState = CursorLockMode.None;
            Color c = ColorUtility.TryParseHtmlString(Json.S(d, "color", "#d98c2e"), out var cc) ? cc : UI.Acento;
            var p = UI.Panel(raiz, "Final", Vector2.zero, Vector2.one, new Color(0.02f, 0.02f, 0.02f, 0.97f)).rectTransform;
            UI.Texto(p, "FINAL", 22, TextAnchor.LowerCenter, UI.Gris, new Vector2(0.1f, 0.86f), new Vector2(0.9f, 0.9f));
            UI.Texto(p, Json.S(d, "name", id).ToUpper(), 54, TextAnchor.MiddleCenter, c, new Vector2(0.05f, 0.76f), new Vector2(0.95f, 0.86f), default, default, FontStyle.Bold);
            UI.Texto(p, Json.S(d, "tone", ""), 22, TextAnchor.UpperCenter, UI.Claro, new Vector2(0.1f, 0.7f), new Vector2(0.9f, 0.76f), default, default, FontStyle.Italic);
            var parrafos = new List<string>(); foreach (var x in Json.L(Json.G(d, "text"))) parrafos.Add(x.ToString());
            var cuerpoT = UI.Texto(p, "", 25, TextAnchor.UpperLeft, Color.white, new Vector2(0.12f, 0.2f), new Vector2(0.88f, 0.68f));
            var P = Juego.I.P; UI.Texto(p, "Honor " + P.honor + "  ·  Humanidad " + P.hum + "  ·  Finales descubiertos " + P.finales.Count + "/10", 20, TextAnchor.MiddleCenter, UI.Gris, new Vector2(0.1f, 0.13f), new Vector2(0.9f, 0.18f));
            UI.Boton(p, "Continuar", () => listo = true, new Vector2(0.4f, 0.03f), new Vector2(0.6f, 0.11f));
            // el texto aparece párrafo a párrafo
            string acumulado = ""; foreach (var par in parrafos) { acumulado += (acumulado.Length > 0 ? "\n\n" : "") + par; cuerpoT.text = acumulado; float t = 0; while (t < 2.5f && !listo) { t += Time.unscaledDeltaTime; yield return null; } }
            while (!listo) yield return null;
            Destroy(p.gameObject);
        }
        // franjas negras de cine durante la presentación
        GameObject franjas;
        public void Cine(bool si)
        {
            if (si && !franjas)
            {
                franjas = UI.Rect(raiz, "Cine", Vector2.zero, Vector2.one).gameObject;
                UI.Panel(franjas.transform, "arriba", new Vector2(0, 0.885f), Vector2.one, Color.black).raycastTarget = false;
                UI.Panel(franjas.transform, "abajo", Vector2.zero, new Vector2(1, 0.115f), Color.black).raycastTarget = false;
                UI.Boton(franjas.transform, "Saltar ▶▶", () => Dialogos.saltarTodo = true, new Vector2(0.86f, 0.015f), new Vector2(0.99f, 0.1f), default, default, 22); // también Esc o Retroceso
                franjas.transform.SetAsFirstSibling(); // detrás de los subtítulos
            }
            var cruzT = raiz.Find("Cruz"); if (cruzT) cruzT.gameObject.SetActive(!si);
            if (Mapa.I) Mapa.I.Ocultar(si);
            if (franjas) franjas.SetActive(si);
            foreach (var x in new Component[] { tVida, tArma, tMunicion, tObjetivo, tDistancia, flechaObjetivo, vidaFondo }) if (x) x.gameObject.SetActive(!si);
            if (tactil) tactil.SetActive(!si);
        }
        public void Mira(bool telescopio) { mira.gameObject.SetActive(telescopio); }
        public void Subtitulo(string quien, string texto, bool mostrar) { panelSub.gameObject.SetActive(mostrar); if (tactil) tactil.SetActive(!mostrar && !pausado); tSubNombre.text = quien ?? ""; tSubTexto.text = texto ?? ""; }
        System.Action<int> alElegir;
        public void Eleccion(string quien, string texto, List<string> opciones, System.Action<int> elegir)
        {
            alElegir = elegir; if (panelEleccion) Destroy(panelEleccion.gameObject); if (tactil) tactil.SetActive(false); Cursor.lockState = CursorLockMode.None;
            panelEleccion = UI.Panel(raiz, "Eleccion", new Vector2(0.15f, 0.12f), new Vector2(0.85f, 0.8f), UI.Oscuro).rectTransform;
            UI.Texto(panelEleccion, quien, 26, TextAnchor.UpperLeft, UI.Acento, new Vector2(0, 0.8f), new Vector2(1, 1), new Vector2(30, 0), new Vector2(-30, -20), FontStyle.Bold);
            UI.Texto(panelEleccion, texto, 26, TextAnchor.UpperLeft, Color.white, new Vector2(0, 0.55f), new Vector2(1, 0.88f), new Vector2(30, 0), new Vector2(-30, 0));
            for (int i = 0; i < opciones.Count; i++) { int k = i; float y1 = 0.5f - i * 0.15f; UI.Boton(panelEleccion, (i + 1) + ". " + opciones[i], () => { CerrarEleccion(); alElegir?.Invoke(k); }, new Vector2(0.04f, y1 - 0.13f), new Vector2(0.96f, y1), default, default, 22).GetComponentInChildren<Text>().alignment = TextAnchor.MiddleLeft; }
        }
        public void CerrarEleccion() { if (panelEleccion) Destroy(panelEleccion.gameObject); }
        public void Pausa()
        {
            pausado = !pausado;
            if (!pausado) { if (panelPausa) Destroy(panelPausa.gameObject); Time.timeScale = 1; if (!Entrada.Tactil) Cursor.lockState = CursorLockMode.Locked; if (tactil) tactil.SetActive(true); return; }
            Time.timeScale = 0; Cursor.lockState = CursorLockMode.None; if (tactil) tactil.SetActive(false);
            panelPausa = UI.Panel(raiz, "Pausa", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0.75f)).rectTransform;
            UI.Texto(panelPausa, "PAUSA", 54, TextAnchor.MiddleCenter, UI.Acento, new Vector2(0.3f, 0.75f), new Vector2(0.7f, 0.9f), default, default, FontStyle.Bold);
            var m = Mision.I; if (m && m.nivel != null) UI.Texto(panelPausa, m.nivel.titulo + "\n" + m.textoObjetivo, 22, TextAnchor.UpperCenter, UI.Claro, new Vector2(0.2f, 0.62f), new Vector2(0.8f, 0.75f));
            UI.Boton(panelPausa, "Reanudar", Pausa, new Vector2(0.38f, 0.5f), new Vector2(0.62f, 0.58f));
            UI.Boton(panelPausa, "Cambiar vista (1ª / 3ª persona)", () => { var j = Jugador.I; if (j) { j.primeraPersona = !j.primeraPersona; Juego.I.P.primeraPersona = j.primeraPersona; j.AplicarVista(); } }, new Vector2(0.38f, 0.4f), new Vector2(0.62f, 0.48f), default, default, 20);
            UI.Boton(panelPausa, "Reiniciar misión", () => { Time.timeScale = 1; SceneManager.LoadScene(SceneManager.GetActiveScene().name); }, new Vector2(0.38f, 0.3f), new Vector2(0.62f, 0.38f));
            UI.Boton(panelPausa, "Controles", () => { RectTransform pc = null; pc = PanelControles(() => { if (pc) Destroy(pc.gameObject); }); }, new Vector2(0.38f, 0.1f), new Vector2(0.62f, 0.18f));
            if (!Application.isMobilePlatform) UI.Boton(panelPausa, Rendimiento.UsaSTP ? "Imagen: nítida (STP)" : "Imagen: rápida (FSR)", () => { bool poner = !Rendimiento.UsaSTP; Rendimiento.stpLento = false; Juego.I.P.imagenNitida = poner; Juego.I.Guardar(); Juego.I.AplicarCalidad(); Pausa(); Aviso(poner ? (Rendimiento.UsaSTP ? "Imagen nítida (STP) activada" : "Esta gráfica no admite STP: sigue FSR") : "Imagen rápida (FSR) activada", 3); }, new Vector2(0.66f, 0.5f), new Vector2(0.92f, 0.58f));
            UI.Boton(panelPausa, "Salir al menú", () => { Time.timeScale = 1; Juego.I.Guardar(); Juego.I.VolverAlMenu(); }, new Vector2(0.38f, 0.2f), new Vector2(0.62f, 0.28f));
        }
        public void Resultado(bool gano, string porque, float tiempo, int bajas, int civiles)
        {
            if (tactil) tactil.SetActive(false); Cursor.lockState = CursorLockMode.None; Time.timeScale = 1;
            panelResultado = UI.Panel(raiz, "Resultado", Vector2.zero, Vector2.one, new Color(0, 0, 0, 0.8f)).rectTransform;
            UI.Texto(panelResultado, gano ? "MISIÓN CUMPLIDA" : "MISIÓN FALLIDA", 58, TextAnchor.MiddleCenter, gano ? UI.Acento : UI.Rojo, new Vector2(0.1f, 0.72f), new Vector2(0.9f, 0.88f), default, default, FontStyle.Bold);
            var P = Juego.I.P; int min = (int)(tiempo / 60), seg = (int)(tiempo % 60);
            string det = (porque != null ? porque + "\n\n" : "") + "Tiempo: " + min + ":" + seg.ToString("00") + "    Bajas enemigas: " + bajas + "    Civiles muertos: " + civiles + "\n\nHonor " + P.honor + "  ·  Humanidad " + P.hum;
            UI.Texto(panelResultado, det, 24, TextAnchor.UpperCenter, UI.Claro, new Vector2(0.15f, 0.42f), new Vector2(0.85f, 0.7f));
            if (!gano) UI.Boton(panelResultado, "Reintentar", () => SceneManager.LoadScene(SceneManager.GetActiveScene().name), new Vector2(0.3f, 0.26f), new Vector2(0.49f, 0.35f));
            UI.Boton(panelResultado, gano ? "Continuar" : "Menú", () => Juego.I.VolverAlMenu(), new Vector2(gano ? 0.4f : 0.51f, 0.26f), new Vector2(gano ? 0.6f : 0.7f, 0.35f));
        }
        // ---------------------------------------------------------------- texturas generadas
        static Sprite blanco, vineta, equis, telescopio;
        static Sprite S(Texture2D t) => Sprite.Create(t, new Rect(0, 0, t.width, t.height), new Vector2(0.5f, 0.5f));
        static Sprite Blanco() { if (blanco) return blanco; var t = new Texture2D(4, 4); var c = new Color[16]; for (int i = 0; i < 16; i++) c[i] = Color.white; t.SetPixels(c); t.Apply(); return blanco = S(t); }
        static Sprite Vineta()
        {
            if (vineta) return vineta; int n = 128; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { float d = Vector2.Distance(new Vector2(x, y), new Vector2(n / 2f, n / 2f)) / (n * 0.7f); t.SetPixel(x, y, new Color(1, 1, 1, Mathf.SmoothStep(0, 1, (d - 0.45f) * 2))); }
            t.Apply(); return vineta = S(t);
        }
        static Sprite Equis()
        {
            if (equis) return equis; int n = 32; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { bool l = (Mathf.Abs(x - y) < 2 || Mathf.Abs(x - (n - 1 - y)) < 2) && Mathf.Abs(x - n / 2) > 4; t.SetPixel(x, y, new Color(1, 1, 1, l ? 1 : 0)); }
            t.Apply(); return equis = S(t);
        }
        static Sprite Telescopio()
        {
            if (telescopio) return telescopio; int n = 512; var t = new Texture2D(n, n, TextureFormat.RGBA32, false);
            for (int y = 0; y < n; y++) for (int x = 0; x < n; x++)
            {
                float dx = x - n / 2f, dy = y - n / 2f, d = Mathf.Sqrt(dx * dx + dy * dy) / (n / 2f);
                float a = d > 0.98f ? 1 : (Mathf.Abs(dx) < 1.2f || Mathf.Abs(dy) < 1.2f) ? 0.9f : 0; if (d > 0.9f && d <= 0.98f) a = (d - 0.9f) / 0.08f;
                t.SetPixel(x, y, new Color(0, 0, 0, a));
            }
            t.Apply(); return telescopio = S(t);
        }
    }

    // Controles táctiles al estilo de los shooters móviles: joystick a la izquierda, arrastrar a la derecha para mirar,
    // botón de disparo que también deja mirar mientras se mantiene, y botones de acción.
    public class ControlesTactiles : MonoBehaviour
    {
        // si un diálogo o la pausa esconden los botones con el dedo puesto, se sueltan (si no, el personaje seguía disparando o caminando solo)
        void OnDisable() { Entrada.Limpiar(); foreach (var t in GetComponentsInChildren<Toque>(true)) t.arriba?.Invoke(); }
        public static ControlesTactiles Crear(RectTransform raiz)
        {
            var r = UI.Rect(raiz, "Tactil", Vector2.zero, Vector2.one); var ct = r.gameObject.AddComponent<ControlesTactiles>();
            var mirar = UI.Panel(r, "ZonaMirar", new Vector2(0.4f, 0), new Vector2(1, 1), new Color(0, 0, 0, 0)); mirar.gameObject.AddComponent<Toque>().arrastre = d => Entrada.tMirar += d * 0.18f;
            var zona = UI.Panel(r, "ZonaMover", new Vector2(0, 0), new Vector2(0.4f, 0.7f), new Color(0, 0, 0, 0)); var joyFondo = UI.Panel(zona.transform, "Joy", Vector2.zero, Vector2.zero, new Color(1, 1, 1, 0.12f)); joyFondo.rectTransform.sizeDelta = new Vector2(220, 220); joyFondo.rectTransform.anchoredPosition = new Vector2(200, 200);
            var bola = UI.Panel(joyFondo.transform, "Bola", new Vector2(0.5f, 0.5f), new Vector2(0.5f, 0.5f), new Color(1, 1, 1, 0.35f)); bola.rectTransform.sizeDelta = new Vector2(90, 90);
            var tz = zona.gameObject.AddComponent<Toque>(); Vector2 centro = Vector2.zero; float escala = raiz.GetComponentInParent<Canvas>().scaleFactor;
            joyFondo.rectTransform.anchorMin = joyFondo.rectTransform.anchorMax = Vector2.zero;
            tz.abajo = p => { RectTransformUtility.ScreenPointToLocalPointInRectangle(zona.rectTransform, p, null, out var lp); joyFondo.rectTransform.anchoredPosition = lp - zona.rectTransform.rect.min; centro = p; escala = Mathf.Max(0.01f, raiz.GetComponentInParent<Canvas>().scaleFactor); };
            tz.mover = p => { Vector2 d = (p - centro) / escala; Entrada.tMover = Vector2.ClampMagnitude(d / 90f, 1); bola.rectTransform.anchoredPosition = Vector2.ClampMagnitude(d, 95); };
            tz.arriba = () => { Entrada.tMover = Vector2.zero; bola.rectTransform.anchoredPosition = Vector2.zero; };
            // botones
            Boton(r, "DISPARAR", new Vector2(-150, 210), 150, abajo: () => Entrada.tDisparo = true, arriba: () => Entrada.tDisparo = false, conMirar: true);
            Boton(r, "MIRA", new Vector2(-330, 120), 100, abajo: () => Entrada.tMira = !Entrada.tMira);
            Boton(r, "RECARGAR", new Vector2(-320, 300), 90, abajo: () => Entrada.Pulsar("recargar"));
            Boton(r, "SALTAR\nSUBIR", new Vector2(-110, 400), 90, abajo: () => { Entrada.Pulsar("saltar"); Entrada.tSubir = true; }, arriba: () => Entrada.tSubir = false);
            Boton(r, "AGACHAR\nBAJAR", new Vector2(-110, 70), 90, abajo: () => { Entrada.Pulsar("agachar"); Entrada.tBajar = true; }, arriba: () => Entrada.tBajar = false);
            Boton(r, "GRANADA", new Vector2(-470, 200), 80, abajo: () => Entrada.Pulsar("granada"));
            Boton(r, "USAR", new Vector2(-480, 380), 90, abajo: () => Entrada.Pulsar("usar"));
            Boton(r, "ARMA", new Vector2(-240, 470), 80, abajo: () => Entrada.Pulsar("cambiar"));
            Boton(r, "MAPA", new Vector2(-310, -60), 70, abajo: () => Entrada.Pulsar("mapa"), arribaDerecha: true);
            Boton(r, "VISTA", new Vector2(-400, -60), 70, abajo: () => Entrada.Pulsar("vista"), arribaDerecha: true);
            Boton(r, "VENDAR", new Vector2(-490, -60), 70, abajo: () => Entrada.Pulsar("botiquin"), arribaDerecha: true);
            Boton(r, "II", new Vector2(-580, -60), 70, abajo: () => Entrada.Pulsar("pausa"), arribaDerecha: true);
            return ct;
        }
        static void Boton(RectTransform r, string t, Vector2 pos, float tam, System.Action abajo = null, System.Action arriba = null, bool conMirar = false, bool arribaDerecha = false)
        {
            Vector2 ancla = arribaDerecha ? new Vector2(1, 1) : new Vector2(1, 0);
            var img = UI.Panel(r, "Btn_" + t, ancla, ancla, new Color(0.1f, 0.1f, 0.1f, 0.45f)); img.rectTransform.sizeDelta = new Vector2(tam, tam); img.rectTransform.anchoredPosition = pos;
            img.gameObject.AddComponent<Outline>().effectColor = new Color(1, 1, 1, 0.35f);
            UI.Texto(img.transform, t, Mathf.RoundToInt(Mathf.Clamp(tam / 6, 12, 22)), TextAnchor.MiddleCenter, new Color(1, 1, 1, 0.9f), Vector2.zero, Vector2.one);
            var to = img.gameObject.AddComponent<Toque>(); to.abajo = _ => { abajo?.Invoke(); img.color = new Color(0.86f, 0.55f, 0.18f, 0.55f); }; to.arriba = () => { arriba?.Invoke(); img.color = new Color(0.1f, 0.1f, 0.1f, 0.45f); };
            if (conMirar) to.arrastre = d => Entrada.tMirar += d * 0.18f;
        }
        public class Toque : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IDragHandler
        {
            public System.Action<Vector2> abajo, mover, arrastre; public System.Action arriba;
            public void OnPointerDown(PointerEventData e) { abajo?.Invoke(e.position); mover?.Invoke(e.position); }
            public void OnDrag(PointerEventData e) { mover?.Invoke(e.position); arrastre?.Invoke(e.delta); }
            public void OnPointerUp(PointerEventData e) { arriba?.Invoke(); }
        }
    }
}
