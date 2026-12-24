// Modelos de armas: si importas un modelo realista en Resources/Armas/<id> (prefab), se usa ese.
// Si no, se arma por código con sus piezas reales (cajón de mecanismos, tapa, tubo de gases, guardamanos, alza y guión,
// freno de boca, cargador curvo, empuñadura, culata, rieles, bípode...) y materiales de madera, acero pavonado y polímero.
using UnityEngine;

namespace TEL
{
    public static class ArmaModelo
    {
        static Material metal, madera, polimero, acero, baquelita, oliva, laton, lente;
        static Material Mat(ref Material m, string recurso, Color c, float metalico, float liso)
        {
            if (m) return m;
            var r = Resources.Load<Material>("Sombreadores/" + recurso);
            if (r) { m = r; return m; }
            m = new Material(Sombreadores.Lit); m.color = c; m.SetFloat("_Metallic", metalico); m.SetFloat("_Smoothness", liso); return m;
        }
        static Material M => Mat(ref metal, "ArmaMetal", new Color(0.11f, 0.11f, 0.12f), 0.85f, 0.5f);
        static Material W => Mat(ref madera, "ArmaMadera", new Color(0.42f, 0.22f, 0.1f), 0, 0.45f);
        static Material P => Mat(ref polimero, "ArmaPolimero", new Color(0.07f, 0.07f, 0.07f), 0, 0.25f);
        static Material S => Mat(ref acero, "ArmaAcero", new Color(0.6f, 0.61f, 0.62f), 1, 0.7f);
        static Material B => Mat(ref baquelita, "ArmaBaquelita", new Color(0.3f, 0.12f, 0.06f), 0, 0.5f);
        static Material O => Mat(ref oliva, "ArmaOliva", new Color(0.32f, 0.36f, 0.24f), 0.2f, 0.4f);
        static Material L => Mat(ref laton, "ArmaLaton", new Color(0.75f, 0.58f, 0.25f), 1, 0.6f);
        static Material V => Mat(ref lente, "ArmaLente", new Color(0.2f, 0.05f, 0.05f), 0.5f, 0.95f);

        static Transform raiz;
        static GameObject Pz(PrimitiveType t, float x, float y, float z, float sx, float sy, float sz, Material m, float rx = 0, float ry = 0, float rz = 0)
        {
            var g = GameObject.CreatePrimitive(t); Object.Destroy(g.GetComponent<Collider>()); g.transform.SetParent(raiz, false);
            g.transform.localPosition = new Vector3(x, y, z); g.transform.localScale = new Vector3(sx, sy, sz); g.transform.localEulerAngles = new Vector3(rx, ry, rz);
            g.GetComponent<Renderer>().sharedMaterial = m; return g;
        }
        static void Caja(float x, float y, float z, float sx, float sy, float sz, Material m, float rx = 0, float ry = 0, float rz = 0) => Pz(PrimitiveType.Cube, x, y, z, sx, sy, sz, m, rx, ry, rz);
        // cilindro a lo largo de Z (cañones, tubos), desde zIni hacia adelante
        static void Tubo(float x, float y, float zIni, float radio, float largo, Material m) => Pz(PrimitiveType.Cylinder, x, y, zIni + largo / 2, radio * 2, largo / 2, radio * 2, m, 90);
        static void Cargador(float x, float y, float z, float ancho, float fondo, int tramos, float curva, Material m)
        {
            float py = y, pz = z, ang = 6;
            for (int i = 0; i < tramos; i++) { Caja(x, py, pz, ancho, 0.045f, fondo, m, ang); py -= 0.04f * Mathf.Cos(ang * Mathf.Deg2Rad); pz += 0.04f * Mathf.Sin(ang * Mathf.Deg2Rad); ang += curva; }
        }
        static void Riel(float y, float desde, float largo)
        {
            Caja(0, y, desde + largo / 2, 0.022f, 0.008f, largo, M);
            for (float z = desde + 0.005f; z < desde + largo; z += 0.01f) Caja(0, y + 0.006f, z, 0.022f, 0.004f, 0.005f, M);
        }

        // Devuelve el arma con su origen en la empuñadura, el cañón hacia +Z (adelante), y dos marcadores: "Boca" y "Guardamanos".
        public static GameObject Crear(string id)
        {
            var pf = Resources.Load<GameObject>("Armas/" + id);
            if (pf) return DeArchivo(pf, id);
            var root = new GameObject(id); raiz = root.transform;
            Vector3 boca, mano;
            switch (id)
            {
                case "machete":
                    Caja(0, 0, 0, 0.026f, 0.03f, 0.13f, P); Caja(0, 0, 0.075f, 0.032f, 0.04f, 0.012f, M);
                    Caja(0, 0.004f, 0.25f, 0.004f, 0.042f, 0.34f, S, -2); Caja(0, 0.012f, 0.47f, 0.004f, 0.05f, 0.12f, S, -8);
                    boca = new Vector3(0, 0, 0.55f); mano = Vector3.zero; break;
                case "beretta92":
                    Caja(0, 0.045f, 0.06f, 0.03f, 0.032f, 0.2f, M); Caja(0, 0.062f, 0.06f, 0.024f, 0.004f, 0.19f, M);       // corredera
                    for (int i = 0; i < 6; i++) Caja(0.016f, 0.048f, -0.02f + i * 0.006f, 0.002f, 0.02f, 0.002f, M);          // estrías
                    Caja(0.012f, 0.055f, 0.08f, 0.008f, 0.012f, 0.03f, S);                                                      // ventana de expulsión
                    Tubo(0, 0.048f, 0.16f, 0.007f, 0.015f, S);
                    Caja(0, 0.02f, 0.07f, 0.026f, 0.02f, 0.14f, M);                                                             // armazón
                    Caja(0, -0.035f, -0.005f, 0.028f, 0.1f, 0.045f, M, -14); Caja(0.0145f, -0.035f, -0.005f, 0.002f, 0.085f, 0.035f, W, -14); Caja(-0.0145f, -0.035f, -0.005f, 0.002f, 0.085f, 0.035f, W, -14);
                    Caja(0, 0.002f, 0.04f, 0.004f, 0.004f, 0.05f, M);                                                           // guardamonte
                    Caja(0, 0.068f, 0.15f, 0.004f, 0.008f, 0.006f, M); Caja(0, 0.068f, -0.03f, 0.016f, 0.008f, 0.006f, M);     // miras
                    boca = new Vector3(0, 0.048f, 0.175f); mano = new Vector3(0, -0.03f, 0.0f); break;
                case "rpg7":
                    Tubo(0, 0.06f, -0.45f, 0.032f, 0.95f, M); Tubo(0, 0.06f, -0.12f, 0.042f, 0.22f, W);                        // tubo y protector de madera
                    Tubo(0, 0.06f, -0.5f, 0.045f, 0.07f, M);                                                                    // tobera
                    Tubo(0, 0.06f, 0.5f, 0.028f, 0.12f, S); Pz(PrimitiveType.Sphere, 0, 0.06f, 0.68f, 0.085f, 0.085f, 0.16f, O);
                    Pz(PrimitiveType.Capsule, 0, 0.06f, 0.79f, 0.03f, 0.05f, 0.03f, M, 90);                                     // ojiva
                    Caja(0, -0.02f, 0.0f, 0.028f, 0.1f, 0.04f, P, -10); Caja(0, -0.02f, 0.18f, 0.026f, 0.09f, 0.035f, P, -10);  // empuñaduras
                    Tubo(-0.045f, 0.11f, 0.02f, 0.012f, 0.1f, M);                                                               // óptica PGO-7
                    boca = new Vector3(0, 0.06f, 0.85f); mano = new Vector3(0, -0.02f, 0.18f); break;
                case "remington870":
                    Caja(0, 0.035f, 0.07f, 0.038f, 0.06f, 0.2f, M);
                    Tubo(0, 0.055f, 0.17f, 0.011f, 0.5f, M); Tubo(0, 0.025f, 0.17f, 0.012f, 0.42f, M);                          // cañón y tubo cargador
                    Caja(0, 0.025f, 0.33f, 0.045f, 0.045f, 0.16f, W);                                                           // corredera (bomba)
                    for (int i = 0; i < 6; i++) Caja(0, 0.025f, 0.27f + i * 0.024f, 0.047f, 0.047f, 0.006f, W);
                    Pz(PrimitiveType.Sphere, 0, 0.07f, 0.66f, 0.008f, 0.008f, 0.008f, S);
                    Caja(0, -0.02f, -0.02f, 0.032f, 0.08f, 0.05f, W, -25); Caja(0, 0.005f, -0.2f, 0.038f, 0.07f, 0.3f, W, 8); Caja(0, -0.02f, -0.35f, 0.042f, 0.12f, 0.02f, P);
                    Caja(0, 0.005f, 0.04f, 0.005f, 0.005f, 0.05f, M);
                    boca = new Vector3(0, 0.055f, 0.68f); mano = new Vector3(0, -0.01f, 0.33f); break;
                case "mini_uzi":
                    Caja(0, 0.04f, 0.06f, 0.045f, 0.065f, 0.22f, M); Caja(0, 0.075f, 0.06f, 0.035f, 0.01f, 0.2f, M);
                    Tubo(0, 0.045f, 0.17f, 0.01f, 0.05f, M);
                    Caja(0, -0.04f, 0.02f, 0.032f, 0.1f, 0.045f, P); Caja(0, -0.12f, 0.02f, 0.025f, 0.08f, 0.03f, M);           // empuñadura con cargador adentro
                    Caja(0, 0.0f, 0.06f, 0.005f, 0.005f, 0.05f, M);
                    Caja(0.02f, 0.03f, -0.11f, 0.004f, 0.004f, 0.18f, M); Caja(-0.02f, 0.03f, -0.11f, 0.004f, 0.004f, 0.18f, M); Caja(0, 0.0f, -0.2f, 0.045f, 0.06f, 0.006f, M); // culata plegable
                    Caja(0, 0.09f, 0.15f, 0.006f, 0.02f, 0.006f, M); Caja(0, 0.09f, -0.03f, 0.014f, 0.02f, 0.006f, M);
                    boca = new Vector3(0, 0.045f, 0.22f); mano = new Vector3(0, -0.04f, 0.13f); break;
                case "dragunov":
                    Caja(0, 0.03f, 0.08f, 0.045f, 0.06f, 0.28f, M); Caja(0, 0.065f, 0.07f, 0.04f, 0.015f, 0.24f, M);
                    Tubo(0, 0.045f, 0.22f, 0.011f, 0.58f, M); Tubo(0, 0.045f, 0.8f, 0.016f, 0.06f, M);
                    Caja(0, 0.045f, 0.32f, 0.05f, 0.06f, 0.18f, W); for (int i = 0; i < 3; i++) Caja(0.026f, 0.045f, 0.27f + i * 0.05f, 0.002f, 0.025f, 0.012f, P);
                    Cargador(0, -0.02f, 0.13f, 0.026f, 0.06f, 3, 6, M);
                    Caja(0, -0.035f, 0.0f, 0.03f, 0.09f, 0.04f, W, -20);
                    Caja(0, 0.03f, -0.16f, 0.035f, 0.025f, 0.26f, W, 3); Caja(0, -0.06f, -0.2f, 0.035f, 0.025f, 0.24f, W, -8); Caja(0, -0.02f, -0.31f, 0.04f, 0.13f, 0.025f, W); Caja(0, -0.02f, -0.08f, 0.035f, 0.1f, 0.02f, W);
                    Caja(0, 0.04f, -0.2f, 0.03f, 0.03f, 0.1f, W);                                                                // carrillera
                    Caja(-0.03f, 0.085f, 0.08f, 0.012f, 0.03f, 0.05f, M); Tubo(-0.03f, 0.115f, -0.02f, 0.02f, 0.2f, M); Tubo(-0.03f, 0.115f, 0.16f, 0.025f, 0.03f, M); Tubo(-0.03f, 0.115f, -0.05f, 0.02f, 0.03f, P);
                    boca = new Vector3(0, 0.045f, 0.84f); mano = new Vector3(0, 0.02f, 0.3f); break;
                case "m60":
                    Caja(0, 0.035f, 0.08f, 0.06f, 0.08f, 0.34f, M); Caja(0, 0.085f, 0.06f, 0.05f, 0.02f, 0.2f, M);              // tapa de alimentación
                    Tubo(0, 0.04f, 0.25f, 0.016f, 0.55f, M); Tubo(0, 0.005f, 0.28f, 0.013f, 0.3f, M);                            // cañón y cilindro de gases
                    Caja(0, 0.04f, 0.3f, 0.065f, 0.06f, 0.16f, P); Tubo(0, 0.04f, 0.78f, 0.02f, 0.05f, M);
                    Caja(0, 0.1f, 0.38f, 0.01f, 0.04f, 0.1f, M); Caja(0, 0.125f, 0.38f, 0.01f, 0.01f, 0.1f, M);                  // asa del cañón
                    Caja(0.05f, -0.06f, 0.1f, 0.07f, 0.11f, 0.13f, O);                                                           // caja de cinta
                    for (int i = 0; i < 6; i++) Caja(0.03f + i * 0.004f, 0.06f - i * 0.012f, 0.12f, 0.008f, 0.01f, 0.03f, L, 0, 0, 40);
                    Caja(0, -0.035f, -0.01f, 0.032f, 0.09f, 0.045f, P, -15); Caja(0, 0.02f, -0.2f, 0.045f, 0.08f, 0.3f, P, 3); Caja(0, 0.0f, -0.35f, 0.05f, 0.12f, 0.02f, P);
                    Caja(0.025f, -0.06f, 0.66f, 0.006f, 0.16f, 0.006f, M, 25, 0, 20); Caja(-0.025f, -0.06f, 0.66f, 0.006f, 0.16f, 0.006f, M, 25, 0, -20); // bípode
                    boca = new Vector3(0, 0.04f, 0.82f); mano = new Vector3(0, 0.0f, 0.36f); break;
                case "m4a1":
                    Caja(0, 0.03f, 0.06f, 0.044f, 0.055f, 0.23f, M); Caja(0, 0.055f, 0.05f, 0.03f, 0.02f, 0.2f, M);
                    Riel(0.07f, -0.04f, 0.42f);
                    Tubo(0, 0.045f, 0.18f, 0.026f, 0.2f, P); Tubo(0, 0.045f, 0.38f, 0.008f, 0.15f, M); Tubo(0, 0.045f, 0.52f, 0.011f, 0.04f, M);
                    Caja(0, 0.075f, 0.42f, 0.01f, 0.05f, 0.015f, M); Caja(0, 0.1f, 0.42f, 0.003f, 0.012f, 0.003f, M);
                    Tubo(0, 0.1f, -0.035f, 0.018f, 0.07f, P); Pz(PrimitiveType.Sphere, 0, 0.1f, 0.0f, 0.028f, 0.028f, 0.004f, V); // mira holográfica
                    Cargador(0, -0.03f, 0.09f, 0.025f, 0.065f, 4, 3, M);
                    Caja(0, -0.035f, -0.02f, 0.03f, 0.09f, 0.04f, P, -18);
                    Tubo(0, 0.035f, -0.26f, 0.015f, 0.22f, M); Caja(0, 0.015f, -0.24f, 0.042f, 0.075f, 0.16f, P, 3); Caja(0, -0.005f, -0.32f, 0.044f, 0.11f, 0.02f, P);
                    Caja(0, 0.0f, 0.05f, 0.005f, 0.005f, 0.05f, M);
                    boca = new Vector3(0, 0.045f, 0.56f); mano = new Vector3(0, 0.02f, 0.25f); break;
                case "galil":
                    Caja(0, 0.03f, 0.07f, 0.05f, 0.07f, 0.29f, M); Caja(0, 0.07f, 0.06f, 0.045f, 0.015f, 0.25f, M);
                    Tubo(0, 0.045f, 0.22f, 0.012f, 0.35f, M); Tubo(0, 0.075f, 0.22f, 0.012f, 0.18f, M); Tubo(0, 0.045f, 0.57f, 0.016f, 0.05f, M);
                    Caja(0, 0.045f, 0.31f, 0.058f, 0.07f, 0.18f, P); for (int i = 0; i < 4; i++) Caja(0.03f, 0.05f, 0.25f + i * 0.04f, 0.003f, 0.03f, 0.015f, M);
                    Caja(0, 0.09f, 0.48f, 0.012f, 0.05f, 0.02f, M); Caja(0, 0.11f, 0.14f, 0.008f, 0.04f, 0.1f, M); Caja(0, 0.13f, 0.14f, 0.015f, 0.008f, 0.1f, M); // guión y asa
                    Cargador(0, -0.02f, 0.13f, 0.028f, 0.065f, 4, 7, M);
                    Caja(0, -0.035f, -0.005f, 0.03f, 0.095f, 0.042f, P, -15);
                    Caja(0.02f, 0.03f, -0.17f, 0.012f, 0.012f, 0.3f, M); Caja(-0.02f, 0.03f, -0.17f, 0.012f, 0.012f, 0.3f, M); Caja(0, 0.0f, -0.31f, 0.05f, 0.11f, 0.02f, P); // culata plegable de tubo
                    Caja(0.032f, 0.06f, 0.12f, 0.01f, 0.01f, 0.03f, M);
                    boca = new Vector3(0, 0.045f, 0.62f); mano = new Vector3(0, 0.02f, 0.31f); break;
                default: // ak47
                    Caja(0, 0.03f, 0.08f, 0.05f, 0.07f, 0.3f, M); Caja(0, 0.072f, 0.07f, 0.046f, 0.02f, 0.26f, M);              // cajón y tapa
                    Caja(0.03f, 0.055f, 0.13f, 0.012f, 0.012f, 0.03f, M);                                                       // palanca de carga
                    Tubo(0, 0.045f, 0.23f, 0.012f, 0.36f, M); Tubo(0, 0.078f, 0.23f, 0.013f, 0.24f, M);                        // cañón y tubo de gases
                    Caja(0, 0.08f, 0.31f, 0.044f, 0.028f, 0.15f, W); Caja(0, 0.035f, 0.32f, 0.056f, 0.05f, 0.19f, W);          // guardamanos de madera
                    Caja(0, 0.07f, 0.55f, 0.02f, 0.05f, 0.025f, M); Caja(0, 0.105f, 0.55f, 0.004f, 0.02f, 0.004f, M);           // guión
                    Caja(0, 0.088f, 0.2f, 0.03f, 0.015f, 0.04f, M);                                                             // alza
                    Tubo(0, 0.045f, 0.59f, 0.016f, 0.045f, M);                                                                   // freno de boca
                    Cargador(0, -0.02f, 0.135f, 0.028f, 0.065f, 5, 9, M);                                                       // cargador curvo
                    Caja(0, -0.035f, 0.0f, 0.03f, 0.1f, 0.04f, B, -15);                                                         // empuñadura
                    Caja(0, -0.005f, 0.05f, 0.005f, 0.005f, 0.06f, M);                                                          // guardamonte
                    Caja(0, 0.005f, -0.18f, 0.04f, 0.065f, 0.26f, W, 6); Caja(0, -0.02f, -0.31f, 0.045f, 0.11f, 0.02f, M);     // culata
                    for (int k = 0; k < 3; k++) foreach (var sx in new[] { -0.026f, 0.026f }) Pz(PrimitiveType.Cylinder, sx, 0.03f + (k % 2) * 0.02f, 0.0f + k * 0.07f, 0.008f, 0.002f, 0.008f, S, 0, 0, 90); // remaches
                    Caja(0.027f, 0.06f, 0.02f, 0.004f, 0.012f, 0.07f, M, 0, 0, 0);                                               // selector
                    Caja(0, 0.06f, 0.115f, 0.03f, 0.008f, 0.03f, M);                                                            // tapa con nervio
                    boca = new Vector3(0, 0.045f, 0.62f); mano = new Vector3(0, 0.02f, 0.32f); break;
            }
            // correa de lona de los fusiles: anillas adelante y en la culata, cinta colgando por debajo
            if (id == "ak47" || id == "galil" || id == "m4a1" || id == "dragunov" || id == "m60" || id == "remington870")
            {
                Caja(0, -0.01f, 0.42f, 0.006f, 0.02f, 0.012f, M); Caja(0, -0.05f, -0.26f, 0.006f, 0.02f, 0.012f, M);
                Caja(0.004f, -0.07f, 0.28f, 0.004f, 0.025f, 0.3f, O, -20); Caja(0.004f, -0.12f, 0.07f, 0.004f, 0.025f, 0.2f, O, 3); Caja(0.004f, -0.1f, -0.15f, 0.004f, 0.025f, 0.24f, O, 22);
            }
            Combinar(root);
            Asegurar(root.transform, "Boca", boca); Asegurar(root.transform, "Guardamanos", mano);
            return root;
        }
        // junta las piezas en una malla por material (un arma = 3 o 4 dibujos en vez de 30)
        static void Combinar(GameObject root)
        {
            var grupos = new System.Collections.Generic.Dictionary<Material, System.Collections.Generic.List<CombineInstance>>(); var w2l = root.transform.worldToLocalMatrix;
            foreach (var mf in root.GetComponentsInChildren<MeshFilter>())
            {
                var m = mf.GetComponent<Renderer>().sharedMaterial; if (!grupos.TryGetValue(m, out var l)) grupos[m] = l = new System.Collections.Generic.List<CombineInstance>();
                l.Add(new CombineInstance { mesh = mf.sharedMesh, transform = w2l * mf.transform.localToWorldMatrix });
            }
            for (int i = root.transform.childCount - 1; i >= 0; i--) Object.Destroy(root.transform.GetChild(i).gameObject);
            foreach (var kv in grupos)
            {
                var malla = new Mesh(); malla.CombineMeshes(kv.Value.ToArray(), true, true); var g = new GameObject("pieza"); g.transform.SetParent(root.transform, false);
                g.AddComponent<MeshFilter>().sharedMesh = malla; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = kv.Key; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
            }
        }
        // modelo hecho en Blender (tools/armas/construir_armas.py): se le ponen los materiales del juego por nombre, se suben los
        // marcadores Boca y Guardamanos al nivel de la raíz y se corrige si quedó mirando hacia atrás o en otra escala
        static GameObject DeArchivo(GameObject pf, string id)
        {
            var root = new GameObject(id); var g = Object.Instantiate(pf, root.transform, false); g.name = "modelo";
            foreach (var r in g.GetComponentsInChildren<Renderer>())
            {
                var ms = r.sharedMaterials;
                for (int i = 0; i < ms.Length; i++)
                {
                    string n = ms[i] ? ms[i].name : "";
                    ms[i] = n.StartsWith("ArmaMadera") ? W : n.StartsWith("ArmaPolimero") ? P : n.StartsWith("ArmaAcero") ? S : n.StartsWith("ArmaBaquelita") ? B : n.StartsWith("ArmaOliva") ? O : n.StartsWith("ArmaLaton") ? L : n.StartsWith("ArmaLente") ? V : M;
                }
                r.sharedMaterials = ms; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
            }
            Transform Buscar(Transform t, string n) { if (t.name == n) return t; foreach (Transform c in t) { var x = Buscar(c, n); if (x) return x; } return null; }
            var boca = Buscar(g.transform, "Boca"); var mano = Buscar(g.transform, "Guardamanos");
            if (boca)
            {
                var lb = root.transform.InverseTransformPoint(boca.position); float largo = lb.magnitude;
                if (largo > 5) { g.transform.localScale *= 0.01f; lb *= 0.01f; } else if (largo > 0 && largo < 0.05f) { g.transform.localScale *= 100; lb *= 100; }
                if (Mathf.Abs(lb.z) < Mathf.Max(Mathf.Abs(lb.x), Mathf.Abs(lb.y))) { var q = Quaternion.FromToRotation(lb.normalized, Vector3.forward); g.transform.localRotation = q * g.transform.localRotation; lb = q * lb; } // ejes cruzados
                if (lb.z < 0) { g.transform.localRotation = Quaternion.Euler(0, 180, 0) * g.transform.localRotation; lb = new Vector3(-lb.x, lb.y, -lb.z); } // quedó al revés
                if (lb.y < -0.01f && id != "machete") g.transform.localRotation = Quaternion.Euler(0, 0, 180) * g.transform.localRotation;                   // quedó boca abajo
                boca.SetParent(root.transform, true); if (mano) mano.SetParent(root.transform, true);
            }
            Asegurar(root.transform, "Boca", new Vector3(0, 0.05f, 0.6f)); Asegurar(root.transform, "Guardamanos", new Vector3(0, -0.02f, 0.3f));
            return root;
        }
        static void Asegurar(Transform t, string n, Vector3 p) { if (t.Find(n)) return; var g = new GameObject(n).transform; g.SetParent(t, false); g.localPosition = p; }
    }
}
