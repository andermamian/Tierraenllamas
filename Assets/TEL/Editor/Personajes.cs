// Paso 4: personajes humanos realistas por bando.
// Ya vienen incluidos: Assets/TEL/Humanos/Humano.fbx (avatar realista con uniformes, cascos, gorras, boinas, sombrero,
// pañoleta, brazaletes con insignia, chalecos, portacargadores y mochilas) y Humano_Animaciones.fbx (reposo, caminar, correr).
// Este paso crea un prefab por bando en Resources/Personajes: Ejercito, Policia, GOES, FuerzaAerea, FARC, ELN, EPL, AUC, Sicario y Civil.
// Si pones modelos FBX de Mixamo en Assets/TEL/Realista/Personajes/<bando>/ se usan esos en su lugar,
// y las animaciones de Mixamo en Assets/TEL/Realista/Personajes/Animaciones/ se agregan (apuntar, agacharse, herido...).
using System.Collections.Generic;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Animations;
using UnityEngine;

namespace TEL.Editor
{
    public class ImportadorPersonajes : AssetPostprocessor
    {
        public override uint GetVersion() => 6; // al cambiar este número Unity vuelve a importar las animaciones con los ajustes nuevos
        static bool Nuestro(string p) => p.StartsWith(Personajes.DIR) || p.StartsWith(Personajes.HUMANOS);
        void OnPreprocessModel()
        {
            if (!Nuestro(assetPath)) return;
            var mi = (ModelImporter)assetImporter;
            mi.animationType = ModelImporterAnimationType.Human; mi.avatarSetup = ModelImporterAvatarSetup.CreateFromThisModel;
            mi.importBlendShapes = true; mi.importBlendShapeNormals = ModelImporterNormals.None; /* la luz de la cara sale de la malla base: más liviano y sin costuras */ mi.optimizeGameObjects = false; mi.importCameras = false; mi.importLights = false;
            if (assetPath.StartsWith(Personajes.HUMANOS)) mi.materialImportMode = ModelImporterMaterialImportMode.None; // los materiales los arma el paso 4
            else { mi.materialImportMode = ModelImporterMaterialImportMode.ImportViaMaterialDescription; mi.materialLocation = ModelImporterMaterialLocation.External; }
            if (assetPath.Contains("/Animaciones/") || assetPath.Contains("Animaciones.fbx") || assetPath.Contains("Movimiento.fbx")) mi.materialImportMode = ModelImporterMaterialImportMode.None;
        }
        void OnPreprocessAnimation()
        {
            if (!Nuestro(assetPath) || !(assetPath.Contains("/Animaciones/") || assetPath.Contains("Animaciones.fbx") || assetPath.Contains("Movimiento.fbx"))) return;
            var mi = (ModelImporter)assetImporter; var clips = mi.defaultClipAnimations; string n = Path.GetFileNameWithoutExtension(assetPath).ToLower();
            foreach (var c in clips)
            {
                string cn = (clips.Length == 1 ? n : c.name).ToLower();
                bool bucle = !(cn.Contains("death") || cn.Contains("muerte") || cn.Contains("hit") || cn.Contains("reload") || cn.Contains("jump"));
                c.loopTime = bucle; c.lockRootRotation = true; c.lockRootHeightY = true; c.lockRootPositionXZ = true; c.keepOriginalOrientation = assetPath.Contains("Movimiento.fbx"); /* los ciclos capturados ya miran exactamente al frente */ c.keepOriginalPositionY = true; c.keepOriginalPositionXZ = true;
                if (clips.Length == 1) c.name = Path.GetFileNameWithoutExtension(assetPath); // un archivo = una animación de Mixamo
                else if (c.name.Contains("|")) c.name = c.name.Substring(c.name.LastIndexOf('|') + 1);
            }
            mi.clipAnimations = clips;
        }
        void OnPreprocessTexture()
        {
            if (!assetPath.StartsWith(Personajes.HUMANOS)) return;
            var ti = (TextureImporter)assetImporter; string n = Path.GetFileNameWithoutExtension(assetPath);
            if (n.EndsWith("_normal")) ti.textureType = TextureImporterType.NormalMap; else if (n.EndsWith("_mascara")) ti.sRGBTexture = false;
            ti.mipmapEnabled = true; ti.anisoLevel = 4; ti.maxTextureSize = 1024;
            var a = ti.GetPlatformTextureSettings("Android"); a.overridden = true; a.maxTextureSize = n.EndsWith("_normal") || n.EndsWith("_mascara") ? 512 : 1024; a.format = TextureImporterFormat.ASTC_6x6; ti.SetPlatformTextureSettings(a);
        }
    }

    public static class Personajes
    {
        public const string DIR = Recursos.REAL + "/Personajes", HUMANOS = Configuracion.RAIZ + "/Humanos", SALIDA = Configuracion.RES + "/Personajes", MATS = SALIDA + "/Materiales";
        public static readonly string[] BANDOS = { "Ejercito", "Policia", "GOES", "FuerzaAerea", "FARC", "ELN", "EPL", "AUC", "Sicario", "Civil" };

        [MenuItem("Tierra en Llamas/4. Preparar personajes por bando", priority = 5)]
        public static void Menu()
        {
            Preparar();
            EditorUtility.DisplayDialog("Tierra en Llamas", "Personajes listos: un prefab por bando (Ejército, Policía, GOES, Fuerza Aérea, FARC, ELN, EPL, AUC, sicarios y civiles) en Assets/TEL/Resources/Personajes.", "Listo");
        }
        public static void Preparar()
        {
            foreach (var f in BANDOS) Configuracion.Carpeta(DIR + "/" + f); Configuracion.Carpeta(DIR + "/Animaciones"); Configuracion.Carpeta(SALIDA); Configuracion.Carpeta(MATS);
            AssetDatabase.ImportAsset(HUMANOS, ImportAssetOptions.ImportRecursive | ImportAssetOptions.ForceUpdate);
            AssetDatabase.ImportAsset(DIR, ImportAssetOptions.ImportRecursive);
            avatares.Clear(); fallas.Clear(); RevisarClips();
            var ctrl = Controlador();
            var ta = AssetDatabase.LoadAssetAtPath<TextAsset>(HUMANOS + "/humanos.json"); var man = ta ? Json.D(Json.Parse(ta.text)) : null;
            int hechos = 0;
            foreach (var f in BANDOS)
            {
                var propios = AssetDatabase.FindAssets("t:Model", new[] { DIR + "/" + f }).Select(AssetDatabase.GUIDToAssetPath).ToList();
                var hombre = propios.FirstOrDefault(p => !EsMujer(p)); var mujer = propios.FirstOrDefault(EsMujer);
                if (hombre != null) { Prefab(hombre, SALIDA + "/" + f + ".prefab", ctrl); hechos++; }
                else if (man != null && Uniforme(f, man, ctrl)) hechos++;
                if (mujer != null) Prefab(mujer, SALIDA + "/" + f + "_Mujer.prefab", ctrl);
                else if (man != null && AssetDatabase.LoadAssetAtPath<GameObject>(HUMANOS + "/Humano_Mujer.fbx")) Uniforme(f, man, ctrl, true); // guerrilleras, policías, soldadas, campesinas…
            }
            for (int c = 0; c < 6; c++) { Caras(false, c); Caras(true, c); }
            AssetDatabase.SaveAssets();
            if (fallas.Count > 0)
            {
                // sin esqueleto humanoide los personajes quedan tiesos: mejor detenerse aquí que crear un juego dañado
                foreach (var f in fallas) Debug.LogError("PERSONAJES MAL: " + f);
                throw new System.Exception("PERSONAJES MAL: " + fallas.Count + " problema(s) con el esqueleto; no se crea el juego");
            }
            Debug.Log("Personajes preparados: " + hechos);
        }

        // ------------------------------------------------------------------ esqueletos
        // Cada cuerpo necesita un avatar humanoide válido para caminar, correr, agacharse y saltar. Normalmente lo arma Unity al importar el FBX;
        // si ese sale mal se arma aquí con una copia sin ropa ni accesorios y diciendo cuál hueso es cuál.
        static readonly Dictionary<string, Avatar> avatares = new Dictionary<string, Avatar>(); static readonly List<string> fallas = new List<string>();
        static bool Sirve(Avatar a) => a && a.isValid && a.isHuman;
        static Avatar Esqueleto(string fbx)
        {
            if (avatares.TryGetValue(fbx, out var ya)) return ya;
            string n = Path.GetFileNameWithoutExtension(fbx); var a = AssetDatabase.LoadAllAssetsAtPath(fbx).OfType<Avatar>().FirstOrDefault();
            if (Sirve(a)) Debug.Log("Esqueleto de " + n + ": bien (importado)");
            else
            {
                var avisos = new List<string>(); Application.LogCallback oir = (m, t, l) => { if (l != LogType.Log) avisos.Add(m.Replace("\n", " ")); };
                Application.logMessageReceived += oir;
                try { a = ArmarAvatar(fbx, n); } catch (System.Exception e) { a = null; avisos.Add(e.ToString().Replace("\n", " ")); } finally { Application.logMessageReceived -= oir; }
                if (Sirve(a)) Debug.Log("Esqueleto de " + n + ": bien (armado aparte)");
                else { fallas.Add("esqueleto de " + n + ": " + (avisos.Count > 0 ? string.Join(" | ", avisos) : "Unity no dio el motivo")); a = null; }
            }
            avatares[fbx] = a; return a;
        }
        static Avatar ArmarAvatar(string fbx, string n)
        {
            var src = AssetDatabase.LoadAssetAtPath<GameObject>(fbx); if (!src) throw new System.Exception("no se pudo abrir " + fbx);
            var g = Object.Instantiate(src);
            try
            {
                g.name = n; g.transform.SetPositionAndRotation(Vector3.zero, Quaternion.identity); g.transform.localScale = Vector3.one;
                foreach (var r in g.GetComponentsInChildren<Renderer>(true)) if (r && r.gameObject != g) Object.DestroyImmediate(r.gameObject); // solo huesos
                var tr = g.GetComponentsInChildren<Transform>(true).GroupBy(t => t.name).ToDictionary(x => x.Key, x => x.First());
                var hum = new List<HumanBone>();
                for (int i = 0; i < (int)HumanBodyBones.LastBone; i++)
                {
                    string hueso = Hueso((HumanBodyBones)i); if (hueso == null || !tr.ContainsKey(hueso)) continue;
                    hum.Add(new HumanBone { humanName = HumanTrait.BoneName[i], boneName = hueso, limit = new HumanLimit { useDefaultValues = true } });
                }
                var d = new HumanDescription { human = hum.ToArray(), skeleton = PoseT(g), upperArmTwist = 0.5f, lowerArmTwist = 0.5f, upperLegTwist = 0.5f, lowerLegTwist = 0.5f, armStretch = 0.05f, legStretch = 0.05f, feetSpacing = 0, hasTranslationDoF = false };
                var a = AvatarBuilder.BuildHumanAvatar(g, d); if (!Sirve(a)) return a;
                a.name = "Avatar_" + n; string p = SALIDA + "/Avatar_" + n + ".asset"; AssetDatabase.DeleteAsset(p); AssetDatabase.CreateAsset(a, p); return a;
            }
            finally { Object.DestroyImmediate(g); }
        }
        // la misma pose en T que usa Unity al importar, para que los movimientos calcen igual
        static SkeletonBone[] PoseT(GameObject g)
        {
            SkeletonBone[] sk = null;
            try
            {
                var m = typeof(UnityEditor.Editor).Assembly.GetType("UnityEditor.AvatarSetupTool")?.GetMethod("SetupHumanSkeleton", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Static);
                if (m != null) { var args = new object[] { g, null, null, false }; m.Invoke(null, args); sk = args[2] as SkeletonBone[]; }
            }
            catch (System.Exception e) { Debug.LogWarning("Pose en T: " + (e.InnerException ?? e).Message); }
            if (sk == null || sk.Length == 0) return g.GetComponentsInChildren<Transform>(true).Select(t => new SkeletonBone { name = t.name, position = t.localPosition, rotation = t.localRotation, scale = t.localScale }).ToArray();
            return sk.Select((b, i) => new SkeletonBone { name = i == 0 ? g.name : b.name, position = b.position, rotation = b.rotation, scale = b.scale }).ToArray(); // la raíz venía con "(Clone)"
        }
        static string Hueso(HumanBodyBones b)
        {
            switch (b)
            {
                case HumanBodyBones.Hips: return "Hips"; case HumanBodyBones.Spine: return "Spine"; case HumanBodyBones.Chest: return "Spine1"; case HumanBodyBones.UpperChest: return "Spine2";
                case HumanBodyBones.Neck: return "Neck"; case HumanBodyBones.Head: return "Head"; case HumanBodyBones.LeftEye: return "LeftEye"; case HumanBodyBones.RightEye: return "RightEye"; case HumanBodyBones.Jaw: return "Jaw";
            }
            string s = b.ToString(), l = s.StartsWith("Left") ? "Left" : "Right", r = s.Substring(l.Length);
            switch (r)
            {
                case "UpperLeg": return l + "UpLeg"; case "LowerLeg": return l + "Leg"; case "Foot": return l + "Foot"; case "Toes": return l + "ToeBase";
                case "Shoulder": return l + "Shoulder"; case "UpperArm": return l + "Arm"; case "LowerArm": return l + "ForeArm"; case "Hand": return l + "Hand";
            }
            string k = r.EndsWith("Proximal") ? "1" : r.EndsWith("Intermediate") ? "2" : r.EndsWith("Distal") ? "3" : null; if (k == null) return null;
            string dedo = r.Replace("Proximal", "").Replace("Intermediate", "").Replace("Distal", ""); return l + "Hand" + (dedo == "Little" ? "Pinky" : dedo) + k;
        }
        static void RevisarClips()
        {
            string f = HUMANOS + "/Humano_Movimiento.fbx"; var cl = AssetDatabase.LoadAllAssetsAtPath(f).OfType<AnimationClip>().Where(c => !c.name.StartsWith("__preview")).ToList(); int bien = cl.Count(c => c.humanMotion);
            Debug.Log("Movimientos: " + bien + " de " + cl.Count + " listos"); if (cl.Count == 0 || bien < cl.Count) fallas.Add("movimientos: solo " + bien + " de " + cl.Count + " sirven");
        }
        static bool EsMujer(string p) { var n = Path.GetFileName(p).ToLower(); return n.Contains("mujer") || n.Contains("female") || n.Contains("woman") || n.Contains("girl"); }

        // ------------------------------------------------------------------ uniformes incluidos
        // caras de hombre (barba de tres días, bigote, afeitado) y de mujer (natural, delineado, labios rojos): tools/humanos/caras.py
        // quedan en Resources/Personajes/Materiales/Cara_H0..2 y Cara_M0..2 y el juego reparte una distinta a cada persona
        static Material Caras(bool mujer, int k)
        {
            string tx = "Texturas/cara_" + (mujer ? "m" : "h") + k + ".jpg"; if (!AssetDatabase.LoadAssetAtPath<Texture2D>(HUMANOS + "/" + tx)) return null;
            return Mat("Cara_" + (mujer ? "M" : "H") + k, tx, "Texturas/cara_normal.png", null, Color.white, mujer ? 0.4f : 0.34f);
        }
        static Material Mat(string nombre, string color, string normal, string mascara, Color tinte, float suavidad = 0.35f)
        {
            string p = MATS + "/" + nombre + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(p);
            if (!m) { m = new Material(Shader.Find("Universal Render Pipeline/Lit")); AssetDatabase.CreateAsset(m, p); }
            Texture2D T(string r) => string.IsNullOrEmpty(r) ? null : AssetDatabase.LoadAssetAtPath<Texture2D>(HUMANOS + "/" + r);
            var c = T(color); m.SetTexture("_BaseMap", c); m.SetColor("_BaseColor", tinte);
            var n = T(normal); if (n) { m.SetTexture("_BumpMap", n); m.SetFloat("_BumpScale", 1); m.EnableKeyword("_NORMALMAP"); } else { m.SetTexture("_BumpMap", null); m.DisableKeyword("_NORMALMAP"); }
            var k = T(mascara);
            if (k) { m.SetTexture("_MetallicGlossMap", k); m.EnableKeyword("_METALLICSPECGLOSSMAP"); m.SetFloat("_Smoothness", 0.9f); m.SetTexture("_OcclusionMap", k); m.EnableKeyword("_OCCLUSIONMAP"); }
            else { m.SetTexture("_MetallicGlossMap", null); m.DisableKeyword("_METALLICSPECGLOSSMAP"); m.SetFloat("_Smoothness", suavidad); }
            m.SetFloat("_Metallic", 0); m.enableInstancing = true; EditorUtility.SetDirty(m); return m;
        }
        static Color Tinte(object o) { var l = Json.L(o); return l.Count >= 3 ? new Color((float)(double)l[0] / 255f, (float)(double)l[1] / 255f, (float)(double)l[2] / 255f) : Color.white; }
        static bool Uniforme(string bando, Dictionary<string, object> man, AnimatorController ctrl, bool mujer = false)
        {
            string fbx = HUMANOS + (mujer ? "/Humano_Mujer.fbx" : "/Humano.fbx");
            var src = AssetDatabase.LoadAssetAtPath<GameObject>(fbx); var v = Json.D(Json.G(Json.D(man["variantes"]), bando)); var com = Json.D(man["comun"]);
            if (!src || v == null) { Debug.LogWarning("Falta Humano.fbx o el bando " + bando); return false; }
            var mats = Json.D(v["materiales"]); var acc = Json.D(v["accesorios"]); bool barba = Json.B(v, "barba");
            var pc = Json.L(Json.G(com, "piel_color")); var pielCol = pc.Count >= 3 ? new Color((float)(double)pc[0], (float)(double)pc[1], (float)(double)pc[2]) : new Color(0.75f, 0.55f, 0.45f);
            var g = (GameObject)PrefabUtility.InstantiatePrefab(src); PrefabUtility.UnpackPrefabInstance(g, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction); g.name = bando;
            foreach (var r in g.GetComponentsInChildren<Renderer>(true))
            {
                string n = r.gameObject.name; if (n.EndsWith("_LOD1")) n = n.Substring(0, n.Length - 5); Material m;
                if (n == "acc_trenza" || n.StartsWith("acc_peinado_")) m = Mat("Pelo_Trenza", "Texturas/pelo.jpg", null, null, Color.white, 0.35f);
                else if (n.StartsWith("acc_"))
                {
                    var a = Json.D(Json.G(acc, n)); if (a == null) { Object.DestroyImmediate(r.gameObject); continue; }
                    // chaleco de cordura con cintas MOLLE y equipo de lona (texturas claras que se tiñen con el color del bando)
                    string col = Json.S(a, "color", null), nor = null; var esc = Vector2.one;
                    if (n == "acc_chaleco") { nor = col == null ? "Texturas/chaleco_normal.png" : "Texturas/lona_normal.png"; if (col == null) { col = "Texturas/chaleco_base.jpg"; esc = new Vector2(3, 1.3f); } }
                    else if (n == "acc_mochila" || n == "acc_portacargador" || n == "acc_equipo" || n == "acc_cinturon" || n.StartsWith("acc_rodilleras") || n == "acc_arnes" || n == "acc_pistolera") { nor = "Texturas/lona_normal.png"; if (col == null) col = "Texturas/lona_base.jpg"; esc = new Vector2(2, 2); }
                    // brillo de cada material: caucho de las botas, lentes y visores, cascos, cuero
                    float brillo = n == "acc_gafas" || n == "acc_gafas_casco" || n == "acc_visera_piloto" ? 0.9f : n == "acc_botas_caucho" || n == "acc_cobija" ? 0.6f : n.StartsWith("acc_casco") ? 0.3f : n == "acc_pelo" ? 0.35f : 0.2f;
                    m = Mat(bando + "_" + n, col, nor, null, a.ContainsKey("tinte") ? Tinte(a["tinte"]) : Color.white, brillo);
                    m.SetTextureScale("_BaseMap", esc);
                }
                else if (mats.ContainsKey(n)) { var d = Json.D(mats[n]); m = Mat(bando + "_" + n, Json.S(d, "color"), Json.S(d, "normal"), Json.S(d, "mascara"), Color.white); }
                else if (n == "Wolf3D_Head") m = Caras(mujer, 0) ?? Mat("Piel_Cara", Json.S(com, "piel"), null, null, Color.white, 0.35f);
                else if (n == "Wolf3D_Body") m = Mat("Piel_Cuerpo", Json.S(com, "manos"), null, null, pielCol, 0.35f);
                else if (n == "Wolf3D_Beard") { if (!barba || mujer) { Object.DestroyImmediate(r.gameObject); continue; } m = Mat("Barba", null, Json.S(com, "barba_n"), null, new Color(0.09f, 0.07f, 0.06f), 0.15f); }
                else if (n == "Wolf3D_Teeth") m = Mat("Dientes", Json.S(com, "dientes"), null, null, Color.white, 0.6f);
                else if (n.StartsWith("Eye")) m = Mat("Ojos", Json.S(com, "ojo"), null, null, Color.white, 0.9f);
                else continue;
                r.sharedMaterials = Enumerable.Repeat(m, Mathf.Max(1, r.sharedMaterials.Length)).ToArray();
                r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On;
                if (r is SkinnedMeshRenderer sk) { sk.updateWhenOffscreen = false; sk.quality = SkinQuality.Auto; }
            }
            Niveles(g); var an = g.GetComponent<Animator>(); if (!an) an = g.AddComponent<Animator>();
            an.avatar = Esqueleto(fbx);
            an.runtimeAnimatorController = ctrl; an.applyRootMotion = false; an.cullingMode = AnimatorCullingMode.CullUpdateTransforms;
            if (mujer) g.transform.localScale = Vector3.one * 0.95f;
            string salida = SALIDA + "/" + bando + (mujer ? "_Mujer" : "") + ".prefab"; AssetDatabase.DeleteAsset(salida); PrefabUtility.SaveAsPrefabAsset(g, salida); Object.DestroyImmediate(g); return true;
        }

        // de lejos se dibuja una versión liviana del cuerpo (la quinta parte de los triángulos) y solo el equipo grande:
        // así caben más soldados detallados en pantalla sin perder FPS
        static void Niveles(GameObject g)
        {
            var cerca = new List<Renderer>(); var lejos = new List<Renderer>();
            string[] chico = { "Eye", "acc_camiseta", "acc_radio", "acc_letrero", "acc_parche", "acc_guantes", "acc_gafas", "acc_portacargador", "acc_pistolera", "acc_rodilleras", "acc_arnes", "acc_cinturon", "acc_visera" };
            foreach (var r in g.GetComponentsInChildren<Renderer>(true))
            {
                string n = r.gameObject.name; if (n.EndsWith("_LOD1")) { lejos.Add(r); continue; }
                cerca.Add(r); if (!n.StartsWith("Wolf3D_") && !chico.Any(c => n.StartsWith(c))) lejos.Add(r);
            }
            if (!lejos.Any(r => r.gameObject.name.EndsWith("_LOD1"))) return;
            var lg = g.GetComponent<LODGroup>(); if (!lg) lg = g.AddComponent<LODGroup>();
            lg.SetLODs(new[] { new LOD(0.065f, cerca.ToArray()), new LOD(0.004f, lejos.ToArray()) }); lg.fadeMode = LODFadeMode.None; lg.RecalculateBounds();
        }

        // ------------------------------------------------------------------ animaciones
        static List<AnimationClip> todos;
        static AnimationClip Clip(params string[] palabras)
        {
            if (todos == null)
                todos = AssetDatabase.FindAssets("t:AnimationClip", new[] { DIR + "/Animaciones", HUMANOS }).Select(AssetDatabase.GUIDToAssetPath).Distinct()
                    .SelectMany(p => AssetDatabase.LoadAllAssetsAtPath(p).OfType<AnimationClip>()).Where(c => !c.name.StartsWith("__preview")).ToList();
            foreach (var pal in palabras) { var c = todos.FirstOrDefault(x => x.name.ToLower().Replace("_", " ").Contains(pal)); if (c) return c; }
            return null;
        }
        static AnimatorController Controlador()
        {
            todos = null;
            string ruta = SALIDA + "/Humano.controller"; AssetDatabase.DeleteAsset(ruta);
            var ac = AnimatorController.CreateAnimatorControllerAtPath(ruta);
            ac.AddParameter("Velocidad", AnimatorControllerParameterType.Float); ac.AddParameter("Agachado", AnimatorControllerParameterType.Bool); ac.AddParameter("Armado", AnimatorControllerParameterType.Bool); ac.AddParameter("Herido", AnimatorControllerParameterType.Bool); ac.AddParameter("Sentado", AnimatorControllerParameterType.Bool);
            ac.AddParameter(new AnimatorControllerParameter { name = "Ritmo", type = AnimatorControllerParameterType.Float, defaultFloat = 1 });
            var capas = ac.layers; capas[0].iKPass = true; ac.layers = capas; var sm = ac.layers[0].stateMachine;
            AnimationClip quieto = Clip("rifle idle", "idle", "breathing"), camina = Clip("walking", "walk"), corre = Clip("running", "run", "jog");
            AnimationClip rQuieto = Clip("rifle aiming idle", "rifle idle", "idle aiming") ?? quieto, rCamina = Clip("rifle walk", "walking with rifle", "walk with rifle", "strafe") ?? camina, rCorre = Clip("rifle run", "run with rifle", "rifle jog") ?? corre;
            AnimationClip aQuieto = Clip("crouch idle", "crouching idle", "crouch") ?? rQuieto, aCamina = Clip("crouch walk", "crouched walking", "crouching walk", "sneak") ?? rCamina;
            AnimationClip herido = Clip("injured", "wounded", "crawl", "dying", "sitting") ?? quieto;
            if (!quieto) Debug.LogWarning("No encontré animaciones: los personajes quedarán quietos.");
            // ciclos de captura de movimiento (tools/humanos/movimiento.py): cada uno con su velocidad real medida, para que el pie no patine
            var jm = AssetDatabase.LoadAssetAtPath<TextAsset>(HUMANOS + "/movimiento.json"); var vel = jm ? Json.D(Json.Parse(jm.text)) : null;
            AnimationClip Exacto(string n) => todos.FirstOrDefault(x => x.name == n); float V(string n, float def) { var d = vel != null ? Json.D(Json.G(vel, n)) : null; return d != null && d.ContainsKey("vel") ? System.Convert.ToSingle(d["vel"]) : def; }
            bool real = Exacto("Caminar") && Exacto("Trotar") && Exacto("Correr");
            AnimatorState Real(string nombre, params (AnimationClip c, float v)[] clips)
            {
                var st = ac.CreateBlendTreeInController(nombre, out var bt, 0); bt.blendParameter = "Velocidad"; bt.blendType = BlendTreeType.Simple1D; bt.useAutomaticThresholds = false;
                foreach (var (c, v) in clips.Where(q => q.c).OrderBy(q => q.v)) bt.AddChild(c, v);
                st.iKOnFeet = true; st.speedParameterActive = true; st.speedParameter = "Ritmo"; return st;
            }
            AnimatorState Mezcla(string nombre, (AnimationClip c, float v)[] clips)
            {
                var st = ac.CreateBlendTreeInController(nombre, out var bt, 0); bt.blendParameter = "Velocidad"; bt.blendType = BlendTreeType.Simple1D; bt.useAutomaticThresholds = false;
                foreach (var (c, v) in clips) if (c) bt.AddChild(c, v);
                // hacia atrás: la misma animación de caminar al revés
                var atras = clips.Length > 1 ? clips[1].c : null;
                if (atras) { bt.AddChild(atras, -1.5f); bt.AddChild(atras, -4f); var ch = bt.children; ch[ch.Length - 2].timeScale = -1; ch[ch.Length - 1].timeScale = -1.6f; System.Array.Sort(ch, (x, y) => x.threshold.CompareTo(y.threshold)); bt.children = ch; }
                return st;
            }
            var desarmado = real ? Real("Desarmado", (Exacto("Atras_Rapido"), -V("Atras_Rapido", 1.7f)), (Exacto("Atras"), -V("Atras", 0.6f)), (Exacto("Quieto_Civil") ?? quieto, 0f), (Exacto("Paseo") ?? Exacto("Caminar"), V("Paseo", 1.3f)), (Exacto("Marcha"), V("Marcha", 1.8f)), (Exacto("Trotar"), V("Trotar", 3.2f)), (Exacto("Correr"), V("Correr", 4.5f))) : Mezcla("Desarmado", new[] { (quieto, 0f), (camina, 1.6f), (corre, 5f) });
            var armado = real ? Real("Armado", (Exacto("Atras_Rapido"), -V("Atras_Rapido", 1.7f)), (Exacto("Atras"), -V("Atras", 0.6f)), (Exacto("Quieto") ?? rQuieto, 0f), (Exacto("Caminar"), V("Caminar", 1.5f)), (Exacto("Trotar"), V("Trotar", 3.2f)), (Exacto("Correr"), V("Correr", 4.5f))) : Mezcla("Armado", new[] { (rQuieto, 0f), (rCamina, 1.6f), (rCorre, 5f) });
            var agachado = Exacto("Agachado_Caminar") && Exacto("Agachado_Quieto") ? Real("Agachado", (Exacto("Agachado_Quieto"), 0f), (Exacto("Agachado_Caminar"), V("Agachado_Caminar", 0.9f))) : Mezcla("Agachado", new[] { (aQuieto, 0f), (aCamina, 1.5f) });
            var sentado = sm.AddState("Sentado"); sentado.motion = Exacto("Sentado") ?? aQuieto;
            var est = sm.AddState("Herido"); est.motion = herido;
            sm.defaultState = armado;
            void Ir(AnimatorState destino, params (string p, bool v)[] cond)
            {
                var t = sm.AddAnyStateTransition(destino); t.hasExitTime = false; t.duration = 0.2f; t.canTransitionToSelf = false;
                foreach (var (p, v) in cond) t.AddCondition(v ? AnimatorConditionMode.If : AnimatorConditionMode.IfNot, 0, p);
            }
            Ir(sentado, ("Sentado", true)); Ir(est, ("Herido", true), ("Sentado", false)); Ir(agachado, ("Agachado", true), ("Herido", false), ("Sentado", false));
            Ir(armado, ("Armado", true), ("Agachado", false), ("Herido", false), ("Sentado", false)); Ir(desarmado, ("Armado", false), ("Agachado", false), ("Herido", false), ("Sentado", false));
            AssetDatabase.SaveAssets(); return ac;
        }
        // modelos propios de Mixamo
        static void Prefab(string modelo, string salida, AnimatorController ctrl)
        {
            var src = AssetDatabase.LoadAssetAtPath<GameObject>(modelo); if (!src) return;
            var g = (GameObject)PrefabUtility.InstantiatePrefab(src); PrefabUtility.UnpackPrefabInstance(g, PrefabUnpackMode.Completely, InteractionMode.AutomatedAction); g.name = Path.GetFileNameWithoutExtension(salida);
            var an = g.GetComponent<Animator>(); if (!an) an = g.AddComponent<Animator>(); an.runtimeAnimatorController = ctrl; an.applyRootMotion = false; an.cullingMode = AnimatorCullingMode.CullUpdateTransforms;
            foreach (var r in g.GetComponentsInChildren<SkinnedMeshRenderer>()) { r.updateWhenOffscreen = false; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On; r.quality = SkinQuality.Auto; }
            foreach (var r in g.GetComponentsInChildren<Renderer>()) foreach (var m in r.sharedMaterials)
            {
                if (!m || m.shader.name.StartsWith("Universal Render Pipeline") || !AssetDatabase.Contains(m)) continue;
                Texture tex = m.HasProperty("_MainTex") ? m.GetTexture("_MainTex") : null, nor = m.HasProperty("_BumpMap") ? m.GetTexture("_BumpMap") : null; Color c = m.HasProperty("_Color") ? m.GetColor("_Color") : Color.white;
                m.shader = Shader.Find("Universal Render Pipeline/Lit"); m.SetTexture("_BaseMap", tex); m.SetColor("_BaseColor", c); if (nor) { m.SetTexture("_BumpMap", nor); m.EnableKeyword("_NORMALMAP"); }
                m.SetFloat("_Smoothness", 0.3f); m.SetFloat("_Metallic", 0); EditorUtility.SetDirty(m);
            }
            AssetDatabase.DeleteAsset(salida); PrefabUtility.SaveAsPrefabAsset(g, salida); Object.DestroyImmediate(g);
        }
    }
}
