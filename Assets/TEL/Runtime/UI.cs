// Ayudas para construir la interfaz (UGUI) por código: lienzo, paneles, textos, botones, deslizadores y listas.
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.InputSystem.UI;
using UnityEngine.UI;

namespace TEL
{
    public static class UI
    {
        static Font fuente;
        public static Font Fuente => fuente ? fuente : (fuente = Resources.Load<Font>("Fuentes/Principal") ?? Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf"));
        public static readonly Color Oscuro = new Color(0.05f, 0.06f, 0.05f, 0.86f), Acento = new Color(0.86f, 0.55f, 0.18f), Claro = new Color(0.93f, 0.9f, 0.82f), Gris = new Color(0.6f, 0.6f, 0.55f), Rojo = new Color(0.8f, 0.15f, 0.12f), Verde = new Color(0.35f, 0.6f, 0.3f);

        public static Canvas Lienzo(string n, int orden = 0)
        {
            var go = new GameObject(n, typeof(RectTransform)); var c = go.AddComponent<Canvas>(); c.renderMode = RenderMode.ScreenSpaceOverlay; c.sortingOrder = orden;
            var cs = go.AddComponent<CanvasScaler>(); cs.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize; cs.referenceResolution = new Vector2(1600, 900); cs.matchWidthOrHeight = 0.6f;
            go.AddComponent<GraphicRaycaster>();
            if (!Object.FindAnyObjectByType<EventSystem>()) { var es = new GameObject("EventSystem", typeof(EventSystem)); es.AddComponent<InputSystemUIInputModule>(); Object.DontDestroyOnLoad(es); }
            return c;
        }
        public static RectTransform Rect(Transform p, string n, Vector2 aMin, Vector2 aMax, Vector2 oMin = default, Vector2 oMax = default)
        {
            var go = new GameObject(n, typeof(RectTransform)); var r = (RectTransform)go.transform; r.SetParent(p, false);
            r.anchorMin = aMin; r.anchorMax = aMax; r.offsetMin = oMin; r.offsetMax = oMax; return r;
        }
        public static Image Panel(Transform p, string n, Vector2 aMin, Vector2 aMax, Color c, Vector2 oMin = default, Vector2 oMax = default)
        { var r = Rect(p, n, aMin, aMax, oMin, oMax); var i = r.gameObject.AddComponent<Image>(); i.color = c; return i; }
        public static Text Texto(Transform p, string t, int tam, TextAnchor al, Color c, Vector2 aMin, Vector2 aMax, Vector2 oMin = default, Vector2 oMax = default, FontStyle est = FontStyle.Normal)
        {
            var r = Rect(p, "Texto", aMin, aMax, oMin, oMax); var x = r.gameObject.AddComponent<Text>(); x.font = Fuente; x.text = t; x.fontSize = tam; x.alignment = al; x.color = c; x.fontStyle = est;
            x.horizontalOverflow = HorizontalWrapMode.Wrap; x.verticalOverflow = VerticalWrapMode.Overflow; x.raycastTarget = false;
            var s = r.gameObject.AddComponent<Shadow>(); s.effectColor = new Color(0, 0, 0, 0.7f); s.effectDistance = new Vector2(1.5f, -1.5f); return x;
        }
        public static Button Boton(Transform p, string t, System.Action alPulsar, Vector2 aMin, Vector2 aMax, Vector2 oMin = default, Vector2 oMax = default, int tam = 26, bool activo = true)
        {
            var img = Panel(p, "Boton_" + t, aMin, aMax, activo ? new Color(0.12f, 0.13f, 0.1f, 0.92f) : new Color(0.1f, 0.1f, 0.1f, 0.6f), oMin, oMax);
            var b = img.gameObject.AddComponent<Button>(); b.interactable = activo;
            var cols = b.colors; cols.highlightedColor = new Color(1.4f, 1.2f, 0.9f); cols.pressedColor = new Color(0.8f, 0.6f, 0.4f); cols.selectedColor = new Color(1.25f, 1.1f, 0.85f); b.colors = cols;
            var borde = img.gameObject.AddComponent<Outline>(); borde.effectColor = new Color(Acento.r, Acento.g, Acento.b, 0.5f); borde.effectDistance = new Vector2(1, -1);
            Texto(img.transform, t, tam, TextAnchor.MiddleCenter, activo ? Claro : Gris, Vector2.zero, Vector2.one, new Vector2(10, 0), new Vector2(-10, 0));
            if (alPulsar != null) b.onClick.AddListener(() => { Sfx.Plano(Sfx.Clic("ui", 1800, 0.04f), 0.4f); alPulsar(); });
            return b;
        }
        public static Slider Deslizador(Transform p, string etiqueta, float min, float max, float val, System.Action<float> cambio, Vector2 aMin, Vector2 aMax)
        {
            var r = Rect(p, "Desliz_" + etiqueta, aMin, aMax); Texto(r, etiqueta, 24, TextAnchor.MiddleLeft, Claro, new Vector2(0, 0), new Vector2(0.4f, 1));
            var fondo = Panel(r, "Fondo", new Vector2(0.42f, 0.4f), new Vector2(1, 0.6f), new Color(0.2f, 0.2f, 0.18f));
            var area = Rect(r, "Relleno", new Vector2(0.42f, 0.4f), new Vector2(1, 0.6f)); var rel = Panel(area, "R", Vector2.zero, new Vector2(0, 1), Acento);
            var harea = Rect(r, "Asa", new Vector2(0.42f, 0), new Vector2(1, 1)); var asa = Panel(harea, "A", new Vector2(0, 0), new Vector2(0, 1), Claro, new Vector2(-8, 0), new Vector2(8, 0));
            var s = r.gameObject.AddComponent<Slider>(); s.fillRect = rel.rectTransform; s.handleRect = asa.rectTransform; s.targetGraphic = asa; s.minValue = min; s.maxValue = max; s.value = val;
            s.onValueChanged.AddListener(v => cambio(v)); return s;
        }
        public static RectTransform Lista(Transform p, Vector2 aMin, Vector2 aMax, Vector2 oMin = default, Vector2 oMax = default)
        {
            var vista = Panel(p, "Lista", aMin, aMax, new Color(0, 0, 0, 0.35f), oMin, oMax); vista.gameObject.AddComponent<RectMask2D>();
            var cont = Rect(vista.transform, "Contenido", new Vector2(0, 1), new Vector2(1, 1)); cont.pivot = new Vector2(0.5f, 1);
            var vl = cont.gameObject.AddComponent<VerticalLayoutGroup>(); vl.spacing = 8; vl.padding = new RectOffset(10, 10, 10, 10); vl.childForceExpandHeight = false; vl.childControlHeight = true; vl.childControlWidth = true;
            cont.gameObject.AddComponent<ContentSizeFitter>().verticalFit = ContentSizeFitter.FitMode.PreferredSize;
            var sr = vista.gameObject.AddComponent<ScrollRect>(); sr.content = cont; sr.horizontal = false; sr.movementType = ScrollRect.MovementType.Clamped; sr.scrollSensitivity = 30;
            return cont;
        }
        public static Button Fila(RectTransform lista, string t, System.Action a, bool activo = true, float alto = 74)
        {
            var b = Boton(lista, t, a, Vector2.zero, Vector2.one, default, default, 24, activo); b.gameObject.AddComponent<LayoutElement>().preferredHeight = alto;
            b.GetComponentInChildren<Text>().alignment = TextAnchor.MiddleLeft; return b;
        }
        public static void Limpiar(Transform t) { for (int i = t.childCount - 1; i >= 0; i--) Object.Destroy(t.GetChild(i).gameObject); }
    }
}
