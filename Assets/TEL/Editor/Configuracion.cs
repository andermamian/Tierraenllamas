// Menú "Tierra en Llamas" del editor de Unity. Paso 1: configura el proyecto entero de una vez:
// gráficos URP (PC alta calidad / Android rendimiento), posprocesado cinematográfico, ajustes de Android,
// datos del juego, voces dobladas del juego web y la escena del menú.
using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

namespace TEL.Editor
{
    public static class Configuracion
    {
        public const string RAIZ = "Assets/TEL", CONF = RAIZ + "/Configuracion", RES = RAIZ + "/Resources", ESCENAS = RAIZ + "/Escenas";

        [MenuItem("Tierra en Llamas/1. Configurar proyecto (gráficos, datos y voces)", priority = 1)]
        public static void Configurar()
        {
            try
            {
                EditorUtility.DisplayProgressBar("Tierra en Llamas", "Copiando datos del juego...", 0.1f); CopiarDatos();
                EditorUtility.DisplayProgressBar("Tierra en Llamas", "Extrayendo voces dobladas...", 0.3f); DesempacarVoces();
                EditorUtility.DisplayProgressBar("Tierra en Llamas", "Creando gráficos URP...", 0.6f); CrearGraficos(); IncluirSombreadores();
                EditorUtility.DisplayProgressBar("Tierra en Llamas", "Ajustes de PC y Android...", 0.8f); AjustesJugador();
                EditorUtility.DisplayProgressBar("Tierra en Llamas", "Escena del menú...", 0.9f); CrearMenu(); ActualizarBuild();
            }
            finally { EditorUtility.ClearProgressBar(); }
            EditorUtility.DisplayDialog("Tierra en Llamas", "Proyecto configurado.\n\nSigue con el paso 2 (texturas y cielos reales) y luego el paso 3 (generar los departamentos).", "Listo");
        }
        [MenuItem("Tierra en Llamas/Hacer todo (pasos 1 a 4)", priority = 20)]
        public static void Todo() { Configurar(); Recursos.Descargar(); Personajes.Preparar(); Generador.GenerarTodos(); }

        public static void Carpeta(string ruta)
        {
            ruta = ruta.Replace('\\', '/'); if (AssetDatabase.IsValidFolder(ruta)) return;
            string padre = Path.GetDirectoryName(ruta).Replace('\\', '/'); Carpeta(padre); AssetDatabase.CreateFolder(padre, Path.GetFileName(ruta));
        }
        static string Proyecto => Path.GetDirectoryName(Application.dataPath);

        static void CopiarDatos()
        {
            Carpeta(RES + "/Datos");
            string origen = Path.Combine(Application.dataPath, "StreamingAssets/Data/Campaign");
            if (!Directory.Exists(origen)) { Debug.LogError("No encuentro " + origen); return; }
            foreach (var f in Directory.GetFiles(origen, "*.json")) File.Copy(f, Path.Combine(Proyecto, RES, "Datos", Path.GetFileName(f)), true);
            AssetDatabase.Refresh();
        }
        // Las voces del juego web vienen empaquetadas en .bin: [4 bytes largo][json {clave:[desde,largo]}][mp3 seguidos]
        static void DesempacarVoces()
        {
            string voz = Path.Combine(Proyecto, "web/assets/voz"); if (!Directory.Exists(voz)) { Debug.LogWarning("No hay voces en web/assets/voz"); return; }
            string dest = Path.Combine(Proyecto, RES, "Voz"); Directory.CreateDirectory(dest); int total = 0;
            foreach (var bin in Directory.GetFiles(voz, "*.bin"))
            {
                var d = File.ReadAllBytes(bin); int n = System.BitConverter.ToInt32(d, 0); string head = System.Text.Encoding.UTF8.GetString(d, 4, n); int b = 4 + n;
                var mapa = Json.D(Json.Parse(head));
                foreach (var kv in mapa)
                {
                    var l = Json.L(kv.Value); int o = (int)(double)l[0], len = (int)(double)l[1];
                    string f = Path.Combine(dest, kv.Key + ".mp3"); if (File.Exists(f) && new FileInfo(f).Length == len) continue;
                    using (var fs = File.Create(f)) fs.Write(d, b + o, len); total++;
                }
            }
            File.Copy(Path.Combine(voz, "index.json"), Path.Combine(Proyecto, RES, "Datos", "voz_index.json"), true);
            AssetDatabase.Refresh(); Debug.Log("Voces nuevas extraídas: " + total);
        }
        // ------------------------------------------------------------------ gráficos
        static void Poner(SerializedObject so, string prop, object v)
        {
            var p = so.FindProperty(prop); if (p == null) { Debug.Log("URP: no existe la propiedad " + prop + " (se ignora)"); return; }
            switch (v) { case bool b: p.boolValue = b; break; case int i: p.intValue = i; break; case float f: p.floatValue = f; break; }
        }
        static UniversalRenderPipelineAsset CrearURP(string nombre, bool pc)
        {
            Carpeta(CONF); string ra = CONF + "/URP_" + nombre + "_Renderer.asset", pa = CONF + "/URP_" + nombre + ".asset";
            var rd = AssetDatabase.LoadAssetAtPath<UniversalRendererData>(ra);
            if (!rd)
            {
                rd = ScriptableObject.CreateInstance<UniversalRendererData>();
                rd.postProcessData = AssetDatabase.LoadAssetAtPath<PostProcessData>("Packages/com.unity.render-pipelines.universal/Runtime/Data/PostProcessData.asset");
                AssetDatabase.CreateAsset(rd, ra);
                if (pc) AgregarSSAO(rd);
            }
            if (pc) foreach (var f in rd.rendererFeatures) if (f && f.name == "SSAO")
            {
                // oclusión en su versión liviana: media resolución, después de lo opaco y con la profundidad (no vuelve a dibujar la escena)
                var sf = new SerializedObject(f); Poner(sf, "m_Settings.Downsample", true); Poner(sf, "m_Settings.AfterOpaque", true); Poner(sf, "m_Settings.Source", 0); Poner(sf, "m_Settings.NormalSamples", 0); Poner(sf, "m_Settings.Samples", 1); Poner(sf, "m_Settings.BlurQuality", 1); Poner(sf, "m_Settings.Intensity", 1.6f); Poner(sf, "m_Settings.Radius", 0.4f); Poner(sf, "m_Settings.Falloff", 60f); sf.ApplyModifiedPropertiesWithoutUndo(); EditorUtility.SetDirty(f);
            }
            var so = new SerializedObject(rd); Poner(so, "m_RenderingMode", 0); /* 0 = Forward: con 2 a 4 luces por objeto es más liviano que Forward+ */ Poner(so, "m_DepthPrimingMode", 0); so.ApplyModifiedPropertiesWithoutUndo();
            var a = AssetDatabase.LoadAssetAtPath<UniversalRenderPipelineAsset>(pa);
            if (!a) { a = UniversalRenderPipelineAsset.Create(rd); AssetDatabase.CreateAsset(a, pa); }
            var s = new SerializedObject(a);
            Poner(s, "m_SupportsHDR", true); Poner(s, "m_HDRColorBufferPrecision", 0); // 32 bits: igual de bonito y mucho menos peso para gráficas integradas
            Poner(s, "m_MSAA", pc ? 2 : 1); Poner(s, "m_RenderScale", pc ? 1f : 0.75f);
            Poner(s, "m_RequireDepthTexture", true); Poner(s, "m_RequireOpaqueTexture", false);
            Poner(s, "m_MainLightShadowsSupported", true); Poner(s, "m_MainLightShadowmapResolution", pc ? 2048 : 1024);
            Poner(s, "m_ShadowDistance", pc ? 80f : 35f); Poner(s, "m_ShadowCascadeCount", pc ? 2 : 1); Poner(s, "m_SoftShadowsSupported", pc);
            Poner(s, "m_AdditionalLightsRenderingMode", 1); Poner(s, "m_AdditionalLightsPerObjectLimit", pc ? 6 : 2); Poner(s, "m_AdditionalLightShadowsSupported", false);
            Poner(s, "m_UpscalingFilter", pc ? 4 : 3); /* 4 = STP, 3 = FSR. Unity solo mete el STP en el juego si algún ajuste lo tiene puesto */
            Poner(s, "m_UseSRPBatcher", true); Poner(s, "m_SupportsDynamicBatching", false);
            Poner(s, "m_ColorGradingMode", pc ? 1 : 0); Poner(s, "m_ColorGradingLutSize", pc ? 64 : 32);
            Poner(s, "m_UseAdaptivePerformance", !pc); Poner(s, "m_ShadowDepthBias", 1f); Poner(s, "m_ShadowNormalBias", 1f);
            s.ApplyModifiedPropertiesWithoutUndo(); EditorUtility.SetDirty(a); return a;
        }
        static void AgregarSSAO(UniversalRendererData rd)
        {
            var t = System.Type.GetType("UnityEngine.Rendering.Universal.ScreenSpaceAmbientOcclusion, Unity.RenderPipelines.Universal.Runtime");
            if (t == null) { Debug.LogWarning("SSAO no disponible en esta versión de URP"); return; }
            var f = (ScriptableRendererFeature)ScriptableObject.CreateInstance(t); f.name = "SSAO";
            AssetDatabase.AddObjectToAsset(f, rd); AssetDatabase.SaveAssets();
            AssetDatabase.TryGetGUIDAndLocalFileIdentifier(f, out string _, out long id);
            var so = new SerializedObject(rd); var lista = so.FindProperty("m_RendererFeatures"); var mapa = so.FindProperty("m_RendererFeatureMap");
            lista.arraySize++; lista.GetArrayElementAtIndex(lista.arraySize - 1).objectReferenceValue = f;
            if (mapa != null) { mapa.arraySize++; mapa.GetArrayElementAtIndex(mapa.arraySize - 1).longValue = id; }
            so.ApplyModifiedPropertiesWithoutUndo();
            // intensidad y radio pensados para selva y caseríos
            var sf = new SerializedObject(f); Poner(sf, "m_Settings.Intensity", 0.7f); Poner(sf, "m_Settings.Radius", 0.45f); Poner(sf, "m_Settings.Downsample", false); sf.ApplyModifiedPropertiesWithoutUndo();
        }
        public static VolumeProfile Volumen(bool pc)
        {
            string ruta = CONF + "/Volumen_" + (pc ? "PC" : "Android") + ".asset";
            var p = AssetDatabase.LoadAssetAtPath<VolumeProfile>(ruta); if (p) return p;
            p = ScriptableObject.CreateInstance<VolumeProfile>(); AssetDatabase.CreateAsset(p, ruta);
            T Agregar<T>() where T : VolumeComponent { var c = p.Add<T>(true); c.name = typeof(T).Name; AssetDatabase.AddObjectToAsset(c, p); return c; }
            var tm = Agregar<Tonemapping>(); tm.mode.Override(TonemappingMode.ACES);
            var bl = Agregar<Bloom>(); bl.intensity.Override(pc ? 0.55f : 0.35f); bl.threshold.Override(1.05f); bl.scatter.Override(0.65f); bl.highQualityFiltering.Override(pc);
            var ca = Agregar<ColorAdjustments>(); ca.postExposure.Override(0.15f); ca.contrast.Override(14); ca.saturation.Override(6);
            var wb = Agregar<WhiteBalance>(); wb.temperature.Override(5); wb.tint.Override(2);
            var smh = Agregar<ShadowsMidtonesHighlights>(); smh.shadows.Override(new Vector4(0.96f, 1.0f, 1.04f, 0)); smh.highlights.Override(new Vector4(1.04f, 1.01f, 0.96f, 0));
            var vg = Agregar<Vignette>(); vg.intensity.Override(0.22f); vg.smoothness.Override(0.45f);
            if (pc)
            {
                var fg = Agregar<FilmGrain>(); fg.type.Override(FilmGrainLookup.Thin1); fg.intensity.Override(0.12f);
                var ab = Agregar<ChromaticAberration>(); ab.intensity.Override(0.05f);
            }
            EditorUtility.SetDirty(p); AssetDatabase.SaveAssets(); return p;
        }
        static void CrearGraficos()
        {
            var pc = CrearURP("PC", true); var movil = CrearURP("Android", false); Volumen(true); Volumen(false);
            GraphicsSettings.defaultRenderPipeline = pc;
            int actual = QualitySettings.GetQualityLevel(); var nombres = QualitySettings.names;
            for (int i = 0; i < nombres.Length; i++)
            {
                QualitySettings.SetQualityLevel(i, false);
                bool esPC = i == nombres.Length - 1 || nombres.Length == 1;
                QualitySettings.renderPipeline = esPC ? pc : movil;
                QualitySettings.vSyncCount = esPC ? 1 : 0; QualitySettings.globalTextureMipmapLimit = i == 0 ? 1 : 0;
                QualitySettings.anisotropicFiltering = esPC ? AnisotropicFiltering.ForceEnable : AnisotropicFiltering.Enable;
                QualitySettings.lodBias = esPC ? 2f : i == 0 ? 0.6f : 1f; QualitySettings.skinWeights = esPC ? SkinWeights.FourBones : SkinWeights.TwoBones;
                QualitySettings.realtimeReflectionProbes = esPC; QualitySettings.terrainDetailDensityScale = esPC ? 1f : i == 0 ? 0.3f : 0.55f;
                QualitySettings.terrainTreeDistance = esPC ? 600 : 220; QualitySettings.terrainPixelError = esPC ? 3 : 8; QualitySettings.terrainDetailDistance = esPC ? 110 : 45;
            }
            QualitySettings.SetQualityLevel(Mathf.Clamp(actual, 0, nombres.Length - 1), false);
            // el último nivel (Alta) se usa en PC y el del medio en Android
            QualitySettings.SetQualityLevel(nombres.Length - 1, false);
            AssetDatabase.SaveAssets();
        }
        // Los shaders que el juego usa por código deben ir en la compilación: se dejan materiales en
        // Resources/Sombreadores: eso los incluye siempre en la compilación, solo con las variantes que se usan.
        public static void IncluirSombreadores()
        {
            try { PrepararFauna.Todo(); } catch (System.Exception e) { Debug.LogWarning("Fauna: " + e.Message); }
            Carpeta(RES + "/Sombreadores");
            // (nombre, shader, transparente, aditivo): los transparentes obligan a incluir las variantes que usa el humo, la sangre, el fuego y la lluvia
            var lista = new[] { ("Lit", "Universal Render Pipeline/Lit", false, false), ("Unlit", "Universal Render Pipeline/Unlit", false, false), ("UnlitTransparente", "Universal Render Pipeline/Unlit", true, true),
                ("Particulas", "Universal Render Pipeline/Particles/Unlit", true, false), ("ParticulasAditivo", "Universal Render Pipeline/Particles/Unlit", true, true), ("ParticulasOpaco", "Universal Render Pipeline/Particles/Unlit", false, false), ("Cielo", "Skybox/Panoramic", false, false) };
            var shaders = new List<Shader>();
            foreach (var (n, sh, transp, adit) in lista)
            {
                var s = Shader.Find(sh); if (!s) { Debug.LogWarning("No encuentro el shader " + sh); continue; } if (!shaders.Contains(s)) shaders.Add(s);
                string p = RES + "/Sombreadores/" + n + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(p); if (!m) { m = new Material(s); AssetDatabase.CreateAsset(m, p); }
                if (transp)
                {
                    m.SetFloat("_Surface", 1); m.SetFloat("_Blend", adit ? 2 : 0); m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha); m.SetInt("_DstBlend", (int)(adit ? BlendMode.One : BlendMode.OneMinusSrcAlpha)); m.SetInt("_ZWrite", 0);
                    m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT"); m.renderQueue = 3000;
                }
                EditorUtility.SetDirty(m);
            }
            // materiales de las armas (madera real si se descargó, acero pavonado, polímero...)
            var lit = Shader.Find("Universal Render Pipeline/Lit");
            void Arma(string n, Color c, float met, float liso, string ranura = null)
            {
                string p = RES + "/Sombreadores/" + n + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(p); if (!m) { m = new Material(lit); AssetDatabase.CreateAsset(m, p); }
                m.SetColor("_BaseColor", c); m.SetFloat("_Metallic", met); m.SetFloat("_Smoothness", liso);
                var real = ranura != null ? Recursos.Mat(ranura) : null;
                if (real) { m.SetTexture("_BaseMap", real.GetTexture("_BaseMap")); m.SetTextureScale("_BaseMap", Vector2.one * 0.6f); var nm = real.GetTexture("_BumpMap"); if (nm) { m.SetTexture("_BumpMap", nm); m.SetTextureScale("_BumpMap", Vector2.one * 0.6f); m.EnableKeyword("_NORMALMAP"); } }
                EditorUtility.SetDirty(m);
            }
            Arma("ArmaMetal", new Color(0.36f, 0.365f, 0.375f), 0.75f, 0.52f); Arma("ArmaMadera", new Color(0.97f, 0.97f, 0.97f), 0, 0.46f);
            Arma("ArmaPolimero", new Color(0.27f, 0.27f, 0.27f), 0, 0.32f); Arma("ArmaAcero", new Color(0.74f, 0.745f, 0.75f), 0.95f, 0.68f);
            Arma("ArmaBaquelita", new Color(0.32f, 0.12f, 0.06f), 0, 0.55f); Arma("ArmaOliva", new Color(0.32f, 0.36f, 0.24f), 0.2f, 0.4f);
            // pavonado gastado y polímero con textura (tools/humanos/texturas_equipo.py genera arma_metal y arma_polimero)
            foreach (var (n, t, rep, rel) in new[] { ("ArmaMetal", "arma_metal", 2f, 0.35f), ("ArmaAcero", "arma_metal", 2f, 0.3f), ("ArmaPolimero", "arma_polimero", 4f, 0.35f), ("ArmaOliva", "arma_polimero", 4f, 0.35f), ("ArmaMadera", "arma_madera", 2f, 0.5f) })
            {
                var m = AssetDatabase.LoadAssetAtPath<Material>(RES + "/Sombreadores/" + n + ".mat"); if (!m) continue;
                var tb = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/TEL/Humanos/Texturas/" + t + "_base.jpg"); var tn = AssetDatabase.LoadAssetAtPath<Texture2D>("Assets/TEL/Humanos/Texturas/" + t + "_normal.png");
                if (tb) { m.SetTexture("_BaseMap", tb); m.SetTextureScale("_BaseMap", Vector2.one * rep); }
                if (tn) { m.SetTexture("_BumpMap", tn); m.EnableKeyword("_NORMALMAP"); m.SetFloat("_BumpScale", rel); }
                EditorUtility.SetDirty(m);
            }
            Arma("ArmaLaton", new Color(0.78f, 0.6f, 0.26f), 1, 0.6f); Arma("ArmaLente", new Color(0.25f, 0.05f, 0.05f), 0.5f, 0.95f);
            // bosque en grupos (Bosque.cs): pasto en mechones, sombra al pie de los troncos y rayos de sol
            void Propio(string n, string sh, System.Action<Material> ajustar)
            {
                var s = Obra.SombreadorBueno(sh); string p = RES + "/Sombreadores/" + n + ".mat"; if (!s) { Debug.LogWarning("No compiló el shader " + sh + ": se sigue sin él"); AssetDatabase.DeleteAsset(p); return; }
                var m = AssetDatabase.LoadAssetAtPath<Material>(p); if (!m) { m = new Material(s); AssetDatabase.CreateAsset(m, p); } else if (m.shader != s) m.shader = s; m.enableInstancing = true; ajustar?.Invoke(m); EditorUtility.SetDirty(m);
            }
            Propio("Pasto", "TEL/Follaje", m => { m.SetTexture("_BaseMap", AssetDatabase.LoadAssetAtPath<Texture2D>(Obra.ARBOLES + "/Texturas/pasto.png")); m.SetFloat("_Cutoff", 0.4f); m.SetFloat("_Traslucido", 0.7f); m.SetFloat("_Viento", 1f); m.SetFloat("_Variacion", 0.45f); });
            Propio("SombraSuelo", "TEL/SombraSuelo", null); Propio("RayoSol", "TEL/RayoSol", null);
            // OJO: no se agregan a "Always Included Shaders" (URP/Lit tiene millones de variantes y Unity se niega a compilar).
            // Si una versión anterior los agregó, se quitan de esa lista.
            var gs = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/GraphicsSettings.asset").FirstOrDefault();
            if (gs)
            {
                var so = new SerializedObject(gs); var arr = so.FindProperty("m_AlwaysIncludedShaders");
                if (arr != null)
                {
                    for (int i = arr.arraySize - 1; i >= 0; i--) { var o = arr.GetArrayElementAtIndex(i).objectReferenceValue as Shader; if (o && (shaders.Contains(o) || o.name.StartsWith("Universal Render Pipeline/"))) { Debug.Log("Quitando de Always Included: " + o.name); arr.DeleteArrayElementAtIndex(i); } }
                    for (int i = arr.arraySize - 1; i >= 0; i--) if (arr.GetArrayElementAtIndex(i).objectReferenceValue == null) arr.DeleteArrayElementAtIndex(i);
                    so.ApplyModifiedPropertiesWithoutUndo();
                }
            }
            AssetDatabase.SaveAssets();
        }
        static void AjustesJugador()
        {
            PlayerSettings.colorSpace = ColorSpace.Linear; PlayerSettings.enableFrameTimingStats = true; // para medir CPU y GPU en el contador de FPS
            PlayerSettings.companyName = "TierraEnLlamas Studio"; PlayerSettings.productName = "Tierra en Llamas";
            PlayerSettings.SetApplicationIdentifier(NamedBuildTarget.Android, "com.tierraenllamas.juego");
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel26;
            PlayerSettings.SetUseDefaultGraphicsAPIs(BuildTarget.Android, false);
            PlayerSettings.SetGraphicsAPIs(BuildTarget.Android, new[] { GraphicsDeviceType.Vulkan, GraphicsDeviceType.OpenGLES3 });
            PlayerSettings.defaultInterfaceOrientation = UIOrientation.AutoRotation;
            PlayerSettings.allowedAutorotateToLandscapeLeft = true; PlayerSettings.allowedAutorotateToLandscapeRight = true;
            PlayerSettings.allowedAutorotateToPortrait = false; PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
            // Entrada: sistema nuevo y antiguo a la vez (2 = ambos)
            var ps = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/ProjectSettings.asset").FirstOrDefault();
            if (ps) { var so = new SerializedObject(ps); var p = so.FindProperty("activeInputHandler"); if (p != null && p.intValue != 2) { p.intValue = 2; so.ApplyModifiedPropertiesWithoutUndo(); Debug.Log("Entrada configurada en 'Ambos'. Si Unity lo pide, reinicia el editor."); } }
            // texturas comprimidas ASTC para Android
            EditorUserBuildSettings.androidBuildSubtarget = MobileTextureSubtarget.ASTC;
        }
        public static void CrearMenu()
        {
            Carpeta(ESCENAS); string ruta = ESCENAS + "/Menu.unity";
            var esc = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            var cam = new GameObject("Main Camera"); cam.tag = "MainCamera"; var c = cam.AddComponent<Camera>(); cam.AddComponent<AudioListener>(); cam.transform.SetPositionAndRotation(new Vector3(0, 2.2f, -6), Quaternion.Euler(4, 25, 0));
            c.GetUniversalAdditionalCameraData().renderPostProcessing = true;
            var sol = new GameObject("Sol").AddComponent<Light>(); sol.type = LightType.Directional; sol.intensity = 1.3f; sol.color = new Color(1f, 0.78f, 0.55f); sol.shadows = LightShadows.Soft; sol.transform.rotation = Quaternion.Euler(12, 220, 0);
            var vol = new GameObject("Volumen").AddComponent<Volume>(); vol.isGlobal = true; vol.sharedProfile = Volumen(true);
            var cielo = AssetDatabase.LoadAssetAtPath<Material>(Recursos.CIELOS + "/Cielo_atardecer.mat"); if (cielo) RenderSettings.skybox = cielo;
            RenderSettings.fog = true; RenderSettings.fogMode = FogMode.ExponentialSquared; RenderSettings.fogDensity = 0.02f; RenderSettings.fogColor = new Color(0.55f, 0.45f, 0.38f);
            Generador.Fondo(); // un trozo de selva y un campamento detrás del menú
            new GameObject("Menu").AddComponent<Menu>();
            EditorSceneManager.SaveScene(esc, ruta);
        }
        public static void ActualizarBuild()
        {
            var lista = new List<EditorBuildSettingsScene> { new EditorBuildSettingsScene(ESCENAS + "/Menu.unity", true) };
            if (AssetDatabase.IsValidFolder(ESCENAS))
                foreach (var g in AssetDatabase.FindAssets("t:Scene", new[] { ESCENAS })) { var p = AssetDatabase.GUIDToAssetPath(g); if (!p.EndsWith("/Menu.unity")) lista.Add(new EditorBuildSettingsScene(p, true)); }
            EditorBuildSettings.scenes = lista.ToArray();
        }
    }
}
