// Paso 2: descarga recursos fotorrealistas libres (CC0) de Poly Haven en TU computador, dentro del proyecto:
// texturas escaneadas (suelo de selva, barro, roca, ladrillo, zinc, madera...), cielos HDRI reales para el día,
// el atardecer, la noche y el cielo nublado, y modelos 3D escaneados de árboles, plantas y rocas.
// Con eso crea materiales URP con relieve (mapas normales, rugosidad y oclusión) y capas de terreno.
using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEngine;
using UnityEngine.Networking;

namespace TEL.Editor
{
    public static class Recursos
    {
        public const string REAL = Configuracion.RAIZ + "/Realista", TEX = REAL + "/Texturas", MAT = REAL + "/Materiales", CAPAS = REAL + "/Terreno", CIELOS = REAL + "/Cielos", MODELOS = REAL + "/Modelos";
        const string API = "https://api.polyhaven.com";

        // ranura → palabras para buscar en los nombres de Poly Haven (en orden de preferencia)
        public static readonly Dictionary<string, string[]> TEXTURAS = new Dictionary<string, string[]>
        {
            ["suelo_selva"] = new[] { "forest_leaves", "forrest_ground", "forest_ground", "leaves_forest", "brown_mud_leaves", "forest_floor" },
            ["pasto"] = new[] { "leafy_grass", "grass_path", "aerial_grass", "grass" },
            ["barro"] = new[] { "brown_mud", "mud_forest", "muddy", "mud" },
            ["roca"] = new[] { "aerial_rocks", "rock_wall", "rocky_terrain", "rock_ground", "rock" },
            ["arena"] = new[] { "coast_sand", "sand_beach", "sandy", "sand" },
            ["tierra_roja"] = new[] { "red_laterite", "red_dirt", "red_sand", "dirt" },
            ["asfalto"] = new[] { "asphalt" },
            ["pared"] = new[] { "painted_plaster", "plaster", "white_plaster", "concrete_wall", "beige_wall" },
            ["ladrillo"] = new[] { "red_brick", "brick_wall", "brick" },
            ["zinc"] = new[] { "corrugated_iron", "corrugated", "rusty_metal", "metal_plate" },
            ["madera"] = new[] { "weathered_planks", "wood_planks", "old_planks", "planks", "wood" },
            ["teja"] = new[] { "roof_tiles", "clay_roof", "roof" },
            ["corteza"] = new[] { "bark_brown", "pine_bark", "bark" },
        };
        public static readonly Dictionary<string, float> TAMANO = new Dictionary<string, float> { ["suelo_selva"] = 4, ["pasto"] = 5, ["barro"] = 4, ["roca"] = 8, ["arena"] = 5, ["tierra_roja"] = 5, ["asfalto"] = 6, ["pared"] = 3, ["ladrillo"] = 2.5f, ["zinc"] = 2, ["madera"] = 2, ["teja"] = 2, ["corteza"] = 2 };
        static readonly Dictionary<string, string[]> HDRI = new Dictionary<string, string[]>
        {
            ["dia"] = new[] { "partly cloudy", "midday" }, ["atardecer"] = new[] { "sunrise-sunset" }, ["noche"] = new[] { "night" }, ["nublado"] = new[] { "overcast" },
        };
        static readonly Dictionary<string, (string[] palabras, int cuantos)> MODELOS_BUSCAR = new Dictionary<string, (string[], int)>
        {
            ["arbol"] = (new[] { "tree" }, 4), ["planta"] = (new[] { "fern", "plant", "shrub", "bush" }, 4), ["roca"] = (new[] { "rock", "boulder", "stone" }, 3),
        };

        [MenuItem("Tierra en Llamas/2. Descargar texturas, cielos y plantas reales (Poly Haven)", priority = 2)]
        public static void Menu()
        {
            if (!EditorUtility.DisplayDialog("Descargar recursos reales", "Se descargarán unos 400 MB de texturas, cielos y modelos libres (CC0) de polyhaven.com dentro del proyecto.\n\n¿Continuar?", "Descargar", "Cancelar")) return;
            Descargar(); EditorUtility.DisplayDialog("Tierra en Llamas", "Recursos listos. Ahora genera los departamentos (paso 3).", "Listo");
        }
        public static void Descargar()
        {
            try
            {
                Configuracion.Carpeta(TEX); Configuracion.Carpeta(MAT); Configuracion.Carpeta(CAPAS); Configuracion.Carpeta(CIELOS); Configuracion.Carpeta(MODELOS);
                var tex = Json.D(Pedir(API + "/assets?t=textures")); var hdr = Json.D(Pedir(API + "/assets?t=hdris")); var mod = Json.D(Pedir(API + "/assets?t=models"));
                if (tex == null) { Debug.LogError("No pude conectar con Poly Haven. Revisa tu conexión a internet."); return; }
                int i = 0;
                foreach (var kv in TEXTURAS) { Progreso("Textura: " + kv.Key, i++ / (float)TEXTURAS.Count * 0.6f); var id = Elegir(tex, kv.Value, null); if (id != null) Textura(kv.Key, id); else Debug.LogWarning("Sin textura para " + kv.Key); }
                i = 0;
                foreach (var kv in HDRI) { Progreso("Cielo: " + kv.Key, 0.6f + i++ * 0.05f); var id = Elegir(hdr, null, kv.Value); if (id != null) Cielo(kv.Key, id); }
                foreach (var kv in MODELOS_BUSCAR)
                {
                    var ids = Elegidos(mod, kv.Value.palabras, kv.Value.cuantos, new[] { "nature", "plants", "trees", "rocks" });
                    int k = 0; foreach (var id in ids) { Progreso("Modelo: " + id, 0.8f + 0.2f * k / Mathf.Max(1, ids.Count)); Modelo(kv.Key, k++, id); }
                }
                AssetDatabase.Refresh(); ArreglarMaterialesModelos();
            }
            finally { EditorUtility.ClearProgressBar(); }
        }
        static void Progreso(string t, float p) { if (EditorUtility.DisplayCancelableProgressBar("Poly Haven (CC0)", t, p)) throw new System.OperationCanceledException(); }

        // ------------------------------------------------------------------ red
        static byte[] Bajar(string url)
        {
            if (string.IsNullOrEmpty(url)) return null;
            using (var r = UnityWebRequest.Get(url))
            {
                r.SetRequestHeader("User-Agent", "TierraEnLlamas-Unity/1.0 (juego educativo)"); r.timeout = 300;
                var op = r.SendWebRequest(); while (!op.isDone) System.Threading.Thread.Sleep(20);
                if (r.result != UnityWebRequest.Result.Success) { Debug.LogWarning("Descarga fallida " + url + ": " + r.error); return null; }
                return r.downloadHandler.data;
            }
        }
        static object Pedir(string url) { var b = Bajar(url); return b == null ? null : Json.Parse(System.Text.Encoding.UTF8.GetString(b)); }
        static string Elegir(Dictionary<string, object> lista, string[] palabras, string[] categorias) => Elegidos(lista, palabras, 1, categorias).FirstOrDefault();
        static List<string> Elegidos(Dictionary<string, object> lista, string[] palabras, int cuantos, string[] categorias)
        {
            var r = new List<string>(); if (lista == null) return r;
            int Descargas(string id) => Json.I(Json.D(lista[id]), "download_count");
            bool EnCategoria(string id) { var cats = Json.L(Json.G(Json.D(lista[id]), "categories")).Select(x => x.ToString()).ToList(); return categorias == null || categorias.Any(c => cats.Contains(c)); }
            if (palabras == null) return lista.Keys.Where(EnCategoria).OrderByDescending(Descargas).Take(cuantos).ToList();
            foreach (var p in palabras)
            {
                foreach (var id in lista.Keys.Where(k => k.Contains(p) && !r.Contains(k)).OrderByDescending(Descargas)) { if (palabras.Length > 1 || EnCategoria(id) || categorias == null) r.Add(id); if (r.Count >= cuantos) return r; }
            }
            return r;
        }
        static string Url(Dictionary<string, object> archivos, string mapa, string res, string formato)
        {
            var m = Json.D(Json.G(archivos, mapa)); if (m == null) return null;
            var rr = Json.D(Json.G(m, res)) ?? Json.D(Json.G(m, "2k")) ?? Json.D(Json.G(m, "1k")); var f = Json.D(Json.G(rr, formato)) ?? Json.D(Json.G(rr, "jpg")) ?? Json.D(Json.G(rr, "png"));
            return Json.S(f, "url", null);
        }
        static string Ruta(string asset) => Path.Combine(Path.GetDirectoryName(Application.dataPath), asset);

        // ------------------------------------------------------------------ texturas y materiales
        static void Textura(string ranura, string id)
        {
            string dir = TEX + "/" + ranura; Configuracion.Carpeta(dir);
            string albedo = dir + "/" + ranura + "_color.jpg", normal = dir + "/" + ranura + "_normal.jpg", mascara = dir + "/" + ranura + "_mascara.png";
            if (!File.Exists(Ruta(albedo)))
            {
                var f = Json.D(Pedir(API + "/files/" + id)); if (f == null) return;
                var bc = Bajar(Url(f, "Diffuse", "2k", "jpg")); if (bc == null) return; File.WriteAllBytes(Ruta(albedo), bc);
                var bn = Bajar(Url(f, "nor_gl", "2k", "jpg")); if (bn != null) File.WriteAllBytes(Ruta(normal), bn);
                // máscara: R metal (0), G oclusión, B altura, A suavidad (1 - rugosidad). Sirve para el terreno y para URP Lit.
                var rough = Cargar(Bajar(Url(f, "Rough", "2k", "jpg"))); var ao = Cargar(Bajar(Url(f, "AO", "2k", "jpg"))); var disp = Cargar(Bajar(Url(f, "Displacement", "2k", "jpg")));
                int w = rough ? rough.width : 1024, h = rough ? rough.height : 1024; var m = new Texture2D(w, h, TextureFormat.RGBA32, false, true); var px = new Color32[w * h];
                Color32[] R = rough ? rough.GetPixels32() : null, A = ao && ao.width == w ? ao.GetPixels32() : null, D = disp && disp.width == w ? disp.GetPixels32() : null;
                for (int k = 0; k < px.Length; k++) px[k] = new Color32(0, A != null ? A[k].r : (byte)255, D != null ? D[k].r : (byte)128, R != null ? (byte)(255 - R[k].r) : (byte)60);
                m.SetPixels32(px); m.Apply(); File.WriteAllBytes(Ruta(mascara), m.EncodeToPNG());
                File.WriteAllText(Ruta(dir + "/FUENTE.txt"), "Poly Haven (CC0): https://polyhaven.com/a/" + id);
                AssetDatabase.Refresh();
            }
            Importar(albedo, false, true); Importar(normal, true, false); Importar(mascara, false, false);
            var tC = AssetDatabase.LoadAssetAtPath<Texture2D>(albedo); var tN = AssetDatabase.LoadAssetAtPath<Texture2D>(normal); var tM = AssetDatabase.LoadAssetAtPath<Texture2D>(mascara);
            float tam = TAMANO.TryGetValue(ranura, out var t) ? t : 4;
            // material URP Lit
            string mp = MAT + "/" + ranura + ".mat"; var mat = AssetDatabase.LoadAssetAtPath<Material>(mp);
            if (!mat) { mat = new Material(Shader.Find("Universal Render Pipeline/Lit")); AssetDatabase.CreateAsset(mat, mp); }
            mat.SetTexture("_BaseMap", tC); mat.SetColor("_BaseColor", Color.white); mat.SetTextureScale("_BaseMap", Vector2.one / tam); mat.enableInstancing = true;
            if (tN) { mat.SetTexture("_BumpMap", tN); mat.SetFloat("_BumpScale", 1); mat.EnableKeyword("_NORMALMAP"); }
            if (tM) { mat.SetTexture("_MetallicGlossMap", tM); mat.EnableKeyword("_METALLICSPECGLOSSMAP"); mat.SetFloat("_Smoothness", 1); mat.SetTexture("_OcclusionMap", tM); mat.EnableKeyword("_OCCLUSIONMAP"); mat.SetFloat("_OcclusionStrength", 1); }
            mat.SetFloat("_Metallic", ranura == "zinc" ? 0.6f : 0); EditorUtility.SetDirty(mat);
            // capa de terreno
            if (ranura == "suelo_selva" || ranura == "pasto" || ranura == "barro" || ranura == "roca" || ranura == "arena" || ranura == "tierra_roja" || ranura == "asfalto")
            {
                string cp = CAPAS + "/" + ranura + ".terrainlayer"; var capa = AssetDatabase.LoadAssetAtPath<TerrainLayer>(cp);
                if (!capa) { capa = new TerrainLayer(); AssetDatabase.CreateAsset(capa, cp); }
                capa.diffuseTexture = tC; capa.normalMapTexture = tN; capa.maskMapTexture = tM; capa.tileSize = new Vector2(tam, tam); capa.normalScale = 1; capa.smoothness = 0; capa.metallic = 0;
                capa.maskMapRemapMin = Vector4.zero; capa.maskMapRemapMax = Vector4.one; EditorUtility.SetDirty(capa);
            }
            AssetDatabase.SaveAssets();
        }
        static Texture2D Cargar(byte[] b) { if (b == null) return null; var t = new Texture2D(2, 2); return t.LoadImage(b) ? t : null; }
        static void Importar(string ruta, bool normal, bool srgb)
        {
            var ti = AssetImporter.GetAtPath(ruta) as TextureImporter; if (ti == null) return;
            ti.textureType = normal ? TextureImporterType.NormalMap : TextureImporterType.Default; ti.sRGBTexture = srgb;
            ti.mipmapEnabled = true; ti.anisoLevel = 8; ti.wrapMode = TextureWrapMode.Repeat; ti.maxTextureSize = 2048; ti.textureCompression = TextureImporterCompression.CompressedHQ;
            ti.isReadable = false;
            var and = ti.GetPlatformTextureSettings("Android"); and.overridden = true; and.maxTextureSize = 1024; and.format = TextureImporterFormat.ASTC_6x6; ti.SetPlatformTextureSettings(and);
            ti.SaveAndReimport();
        }
        // ------------------------------------------------------------------ cielos HDRI
        static void Cielo(string nombre, string id)
        {
            string ruta = CIELOS + "/" + nombre + ".hdr";
            if (!File.Exists(Ruta(ruta)))
            {
                var f = Json.D(Pedir(API + "/files/" + id)); var b = f == null ? null : Bajar(Url(f, "hdri", "2k", "hdr")); if (b == null) return;
                File.WriteAllBytes(Ruta(ruta), b); File.WriteAllText(Ruta(CIELOS + "/" + nombre + "_FUENTE.txt"), "Poly Haven (CC0): https://polyhaven.com/a/" + id); AssetDatabase.Refresh();
            }
            var ti = AssetImporter.GetAtPath(ruta) as TextureImporter;
            if (ti) { ti.textureShape = TextureImporterShape.Texture2D; ti.mipmapEnabled = false; ti.wrapModeU = TextureWrapMode.Repeat; ti.wrapModeV = TextureWrapMode.Clamp; ti.maxTextureSize = 2048; var and = ti.GetPlatformTextureSettings("Android"); and.overridden = true; and.maxTextureSize = 1024; ti.SetPlatformTextureSettings(and); ti.SaveAndReimport(); }
            var tex = AssetDatabase.LoadAssetAtPath<Texture>(ruta); if (!tex) return;
            string mp = CIELOS + "/Cielo_" + nombre + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(mp);
            if (!m) { m = new Material(Shader.Find("Skybox/Panoramic")); AssetDatabase.CreateAsset(m, mp); }
            m.SetTexture("_MainTex", tex); m.SetFloat("_Exposure", nombre == "noche" ? 0.6f : 1f); m.SetFloat("_Mapping", 1); m.SetFloat("_ImageType", 0); EditorUtility.SetDirty(m); AssetDatabase.SaveAssets();
        }
        // ------------------------------------------------------------------ modelos escaneados
        static void Modelo(string tipo, int n, string id)
        {
            string dir = MODELOS + "/" + tipo + "_" + n; string fbx = dir + "/" + id + ".fbx";
            if (File.Exists(Ruta(fbx))) return; Configuracion.Carpeta(dir);
            var f = Json.D(Pedir(API + "/files/" + id)); var m = Json.D(Json.G(f, "fbx")); if (m == null) return;
            var r = Json.D(Json.G(m, "1k")) ?? Json.D(Json.G(m, "2k")); var ff = Json.D(Json.G(r, "fbx")); if (ff == null) return;
            var b = Bajar(Json.S(ff, "url")); if (b == null) return; File.WriteAllBytes(Ruta(fbx), b);
            var inc = Json.D(Json.G(ff, "include"));
            if (inc != null) foreach (var kv in inc) { var d = Bajar(Json.S(Json.D(kv.Value), "url")); if (d == null) continue; string p = Ruta(dir + "/" + kv.Key); Directory.CreateDirectory(Path.GetDirectoryName(p)); File.WriteAllBytes(p, d); }
            File.WriteAllText(Ruta(dir + "/FUENTE.txt"), "Poly Haven (CC0): https://polyhaven.com/a/" + id);
        }
        // Las hojas necesitan recorte alfa y doble cara; se extraen los materiales del FBX para poder ajustarlos.
        public static void ArreglarMaterialesModelos()
        {
            if (!AssetDatabase.IsValidFolder(MODELOS)) return;
            foreach (var g in AssetDatabase.FindAssets("t:Model", new[] { MODELOS }))
            {
                string p = AssetDatabase.GUIDToAssetPath(g); var mi = AssetImporter.GetAtPath(p) as ModelImporter; if (mi == null) continue;
                if (mi.materialLocation != ModelImporterMaterialLocation.External) { mi.materialImportMode = ModelImporterMaterialImportMode.ImportViaMaterialDescription; mi.materialLocation = ModelImporterMaterialLocation.External; mi.materialName = ModelImporterMaterialName.BasedOnMaterialName; mi.SaveAndReimport(); }
            }
            AssetDatabase.Refresh();
            foreach (var g in AssetDatabase.FindAssets("t:Material", new[] { MODELOS }))
            {
                var m = AssetDatabase.LoadAssetAtPath<Material>(AssetDatabase.GUIDToAssetPath(g)); if (!m) continue;
                if (m.shader.name != "Universal Render Pipeline/Lit") { var tex = m.HasProperty("_MainTex") ? m.GetTexture("_MainTex") : m.HasProperty("_BaseMap") ? m.GetTexture("_BaseMap") : null; m.shader = Shader.Find("Universal Render Pipeline/Lit"); if (tex) m.SetTexture("_BaseMap", tex); }
                var t = m.GetTexture("_BaseMap"); string n = (m.name + " " + (t ? t.name : "")).ToLower();
                bool hojas = n.Contains("leaf") || n.Contains("leaves") || n.Contains("fern") || n.Contains("frond") || n.Contains("twig") || n.Contains("foliage") || n.Contains("palm") || n.Contains("grass");
                if (hojas) { m.SetFloat("_AlphaClip", 1); m.EnableKeyword("_ALPHATEST_ON"); m.SetFloat("_Cutoff", 0.45f); m.SetFloat("_Cull", 0); m.doubleSidedGI = true; m.SetFloat("_Smoothness", 0.25f); }
                if (t) { var ti = AssetImporter.GetAtPath(AssetDatabase.GetAssetPath(t)) as TextureImporter; if (ti && hojas && !ti.alphaIsTransparency) { ti.alphaIsTransparency = true; ti.SaveAndReimport(); } }
                EditorUtility.SetDirty(m);
            }
            AssetDatabase.SaveAssets();
        }
        public static Material Mat(string ranura) => AssetDatabase.LoadAssetAtPath<Material>(MAT + "/" + ranura + ".mat");
        public static TerrainLayer Capa(string ranura) => AssetDatabase.LoadAssetAtPath<TerrainLayer>(CAPAS + "/" + ranura + ".terrainlayer");
        public static List<GameObject> Modelos(string tipo)
        {
            var l = new List<GameObject>(); if (!AssetDatabase.IsValidFolder(MODELOS)) return l;
            foreach (var g in AssetDatabase.FindAssets("t:Model", new[] { MODELOS })) { var p = AssetDatabase.GUIDToAssetPath(g); if (p.Contains("/" + tipo + "_")) { var o = AssetDatabase.LoadAssetAtPath<GameObject>(p); if (o) l.Add(o); } }
            return l;
        }
    }
}
