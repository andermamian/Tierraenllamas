// Modelos de armas: si importas un modelo realista en Resources/Armas/<id> (prefab), se usa ese.
// Si no, se arma uno por código con piezas metálicas, de madera y polímero (materiales URP).
using UnityEngine;

namespace TEL
{
    public static class ArmaModelo
    {
        static Material metal, madera, polimero, acero;
        static Material Mat(ref Material m, Color c, float metalico, float liso)
        {
            if (m) return m; var sh = Shader.Find("Universal Render Pipeline/Lit") ?? Shader.Find("Standard");
            m = new Material(sh); m.color = c; m.SetFloat("_Metallic", metalico); m.SetFloat("_Smoothness", liso); return m;
        }
        static GameObject Pieza(Transform p, PrimitiveType t, Vector3 pos, Vector3 esc, Material m, Vector3 rot = default)
        {
            var g = GameObject.CreatePrimitive(t); Object.Destroy(g.GetComponent<Collider>()); g.transform.SetParent(p, false);
            g.transform.localPosition = pos; g.transform.localScale = esc; g.transform.localEulerAngles = rot; g.GetComponent<Renderer>().sharedMaterial = m; return g;
        }
        // Devuelve el arma con su origen en la empuñadura, el cañón hacia +Z (adelante), y dos marcadores: "Boca" y "Guardamanos".
        public static GameObject Crear(string id)
        {
            var pf = Resources.Load<GameObject>("Armas/" + id);
            if (pf) { var g = Object.Instantiate(pf); g.name = id; Asegurar(g.transform, "Boca", new Vector3(0, 0.05f, 0.6f)); Asegurar(g.transform, "Guardamanos", new Vector3(0, -0.02f, 0.3f)); return g; }
            var root = new GameObject(id); var t = root.transform;
            var M = Mat(ref metal, new Color(0.12f, 0.12f, 0.13f), 0.85f, 0.45f); var W = Mat(ref madera, new Color(0.36f, 0.2f, 0.1f), 0, 0.35f);
            var Pm = Mat(ref polimero, new Color(0.08f, 0.08f, 0.08f), 0, 0.25f); var S = Mat(ref acero, new Color(0.35f, 0.36f, 0.37f), 1, 0.6f);
            const PrimitiveType C = PrimitiveType.Cube, Y = PrimitiveType.Cylinder;
            float largo = 0.62f; Vector3 boca;
            switch (id)
            {
                case "machete":
                    Pieza(t, C, new Vector3(0, 0, 0.02f), new Vector3(0.03f, 0.035f, 0.13f), W);
                    Pieza(t, C, new Vector3(0, 0.005f, 0.36f), new Vector3(0.006f, 0.05f, 0.5f), S); boca = new Vector3(0, 0, 0.6f); break;
                case "beretta92":
                    Pieza(t, C, new Vector3(0, 0.05f, 0.07f), new Vector3(0.032f, 0.035f, 0.2f), M); Pieza(t, C, new Vector3(0, -0.02f, 0f), new Vector3(0.03f, 0.11f, 0.045f), Pm, new Vector3(-12, 0, 0));
                    Pieza(t, Y, new Vector3(0, 0.05f, 0.18f), new Vector3(0.012f, 0.02f, 0.012f), S, new Vector3(90, 0, 0)); boca = new Vector3(0, 0.05f, 0.2f); break;
                case "rpg7":
                    Pieza(t, Y, new Vector3(0, 0.05f, 0.25f), new Vector3(0.07f, 0.5f, 0.07f), M, new Vector3(90, 0, 0));
                    Pieza(t, PrimitiveType.Sphere, new Vector3(0, 0.05f, 0.82f), new Vector3(0.11f, 0.11f, 0.2f), W);
                    Pieza(t, C, new Vector3(0, -0.04f, 0), new Vector3(0.03f, 0.1f, 0.04f), W); boca = new Vector3(0, 0.05f, 0.9f); break;
                default:
                {
                    bool ak = id == "ak47", dr = id == "dragunov", m60 = id == "m60", esc = id == "remington870", uzi = id == "mini_uzi";
                    largo = dr ? 0.8f : m60 ? 0.78f : esc ? 0.72f : uzi ? 0.28f : 0.6f;
                    var cuerpo = ak || dr || esc ? W : Pm;
                    Pieza(t, C, new Vector3(0, 0.03f, 0.08f), new Vector3(0.05f, 0.075f, 0.32f), M);                     // cajón de mecanismos
                    Pieza(t, C, new Vector3(0, 0.015f, -0.22f), new Vector3(0.045f, 0.08f, 0.3f), cuerpo);                // culata
                    Pieza(t, C, new Vector3(0, 0.03f, 0.3f), new Vector3(0.055f, 0.06f, 0.22f), cuerpo);                  // guardamanos
                    Pieza(t, Y, new Vector3(0, 0.045f, largo * 0.62f), new Vector3(0.018f, largo * 0.32f, 0.018f), S, new Vector3(90, 0, 0)); // cañón
                    Pieza(t, C, new Vector3(0, -0.04f, 0f), new Vector3(0.035f, 0.09f, 0.045f), cuerpo, new Vector3(-15, 0, 0));  // empuñadura
                    if (!esc && !uzi) { Pieza(t, C, new Vector3(0, -0.07f, 0.12f), new Vector3(0.03f, ak ? 0.17f : 0.14f, 0.06f), ak ? M : Pm, new Vector3(ak ? 18 : 6, 0, 0)); }
                    if (uzi) Pieza(t, C, new Vector3(0, -0.09f, 0f), new Vector3(0.028f, 0.16f, 0.03f), Pm);
                    if (dr) Pieza(t, Y, new Vector3(0, 0.11f, 0.1f), new Vector3(0.025f, 0.12f, 0.025f), M, new Vector3(90, 0, 0)); // mira telescópica
                    if (m60) { Pieza(t, C, new Vector3(0, 0.0f, 0.15f), new Vector3(0.1f, 0.09f, 0.1f), Pm); Pieza(t, C, new Vector3(0.05f, -0.05f, largo), new Vector3(0.01f, 0.18f, 0.01f), M, new Vector3(20, 0, 25)); Pieza(t, C, new Vector3(-0.05f, -0.05f, largo), new Vector3(0.01f, 0.18f, 0.01f), M, new Vector3(20, 0, -25)); }
                    if (!dr) Pieza(t, C, new Vector3(0, 0.085f, largo * 0.85f), new Vector3(0.006f, 0.03f, 0.006f), M); // punto de mira
                    boca = new Vector3(0, 0.045f, largo + 0.02f); break;
                }
            }
            Asegurar(t, "Boca", boca); Asegurar(t, "Guardamanos", new Vector3(0, -0.01f, id == "beretta92" ? 0.0f : largo * 0.45f));
            return root;
        }
        static void Asegurar(Transform t, string n, Vector3 p) { if (t.Find(n)) return; var g = new GameObject(n).transform; g.SetParent(t, false); g.localPosition = p; }
    }
}
