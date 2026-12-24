// Paso 4: personajes humanos realistas. Pon modelos de Mixamo (FBX, gratis en mixamo.com) en
//   Assets/TEL/Realista/Personajes/<Ejercito|Guerrilla|Paramilitar|Sicario|Policia|Civil>/
// y animaciones de Mixamo en Assets/TEL/Realista/Personajes/Animaciones/.
// Este paso los importa como humanoides, crea el controlador de animación (caminar, correr, agacharse,
// apuntar, herido) con cinemática inversa para las manos, y deja los prefabs en Resources/Personajes.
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
        void OnPreprocessModel()
        {
            if (!assetPath.StartsWith(Personajes.DIR)) return;
            var mi = (ModelImporter)assetImporter;
            mi.animationType = ModelImporterAnimationType.Human; mi.avatarSetup = ModelImporterAvatarSetup.CreateFromThisModel;
            mi.materialImportMode = ModelImporterMaterialImportMode.ImportViaMaterialDescription; mi.materialLocation = ModelImporterMaterialLocation.External;
            mi.importBlendShapes = true; mi.optimizeGameObjects = false;
            if (assetPath.Contains("/Animaciones/")) mi.materialImportMode = ModelImporterMaterialImportMode.None;
        }
        void OnPreprocessAnimation()
        {
            if (!assetPath.StartsWith(Personajes.DIR + "/Animaciones")) return;
            var mi = (ModelImporter)assetImporter; var clips = mi.defaultClipAnimations; string n = Path.GetFileNameWithoutExtension(assetPath).ToLower();
            bool bucle = !(n.Contains("death") || n.Contains("muerte") || n.Contains("hit") || n.Contains("reload") || n.Contains("jump"));
            foreach (var c in clips) { c.loopTime = bucle; c.lockRootRotation = true; c.lockRootHeightY = true; c.lockRootPositionXZ = false; c.keepOriginalOrientation = true; c.keepOriginalPositionY = true; c.keepOriginalPositionXZ = true; c.name = Path.GetFileNameWithoutExtension(assetPath); }
            mi.clipAnimations = clips;
        }
    }

    public static class Personajes
    {
        public const string DIR = Recursos.REAL + "/Personajes", SALIDA = Configuracion.RES + "/Personajes";
        static readonly string[] FACCIONES = { "Ejercito", "Guerrilla", "Paramilitar", "Sicario", "Policia", "Civil" };

        [MenuItem("Tierra en Llamas/4. Preparar personajes Mixamo", priority = 5)]
        public static void Menu()
        {
            Preparar();
            EditorUtility.DisplayDialog("Tierra en Llamas", "Personajes preparados en Assets/TEL/Resources/Personajes.\nSi una facción no tiene modelo, el juego usa un maniquí temporal.\nLee docs/UNITY_GUIA.md para descargar personajes de Mixamo.", "Listo");
        }
        public static void Preparar()
        {
            foreach (var f in FACCIONES) Configuracion.Carpeta(DIR + "/" + f); Configuracion.Carpeta(DIR + "/Animaciones"); Configuracion.Carpeta(SALIDA);
            foreach (var f in FACCIONES) { var leeme = Path.Combine(Path.GetDirectoryName(Application.dataPath), DIR, f, "PON_AQUI_LOS_FBX.txt"); if (!File.Exists(leeme)) File.WriteAllText(leeme, "Pon aquí modelos FBX de Mixamo para la facción " + f + ". Si el nombre contiene 'mujer' se usa como variante femenina."); }
            AssetDatabase.ImportAsset(DIR, ImportAssetOptions.ImportRecursive | ImportAssetOptions.ForceUpdate);
            var ctrl = Controlador();
            int hechos = 0;
            foreach (var f in FACCIONES)
            {
                var modelos = AssetDatabase.FindAssets("t:Model", new[] { DIR + "/" + f }).Select(AssetDatabase.GUIDToAssetPath).ToList();
                var hombre = modelos.FirstOrDefault(p => !EsMujer(p)); var mujer = modelos.FirstOrDefault(EsMujer);
                if (hombre != null) { Prefab(hombre, SALIDA + "/" + f + ".prefab", ctrl, f); hechos++; }
                if (mujer != null) { Prefab(mujer, SALIDA + "/" + f + "_Mujer.prefab", ctrl, f); if (hombre == null) Prefab(mujer, SALIDA + "/" + f + ".prefab", ctrl, f); hechos++; }
            }
            AssetDatabase.SaveAssets(); Debug.Log("Personajes preparados: " + hechos);
        }
        static bool EsMujer(string p) { var n = Path.GetFileName(p).ToLower(); return n.Contains("mujer") || n.Contains("female") || n.Contains("woman") || n.Contains("girl"); }

        static AnimationClip Clip(params string[] palabras)
        {
            var todos = AssetDatabase.FindAssets("t:AnimationClip", new[] { DIR + "/Animaciones" }).Select(AssetDatabase.GUIDToAssetPath).Distinct()
                .SelectMany(p => AssetDatabase.LoadAllAssetsAtPath(p).OfType<AnimationClip>()).Where(c => !c.name.StartsWith("__preview")).ToList();
            foreach (var pal in palabras) { var c = todos.FirstOrDefault(x => x.name.ToLower().Replace("_", " ").Contains(pal)); if (c) return c; }
            return null;
        }
        static AnimatorController Controlador()
        {
            string ruta = SALIDA + "/Humano.controller"; AssetDatabase.DeleteAsset(ruta);
            var ac = AnimatorController.CreateAnimatorControllerAtPath(ruta);
            ac.AddParameter("Velocidad", AnimatorControllerParameterType.Float); ac.AddParameter("Agachado", AnimatorControllerParameterType.Bool); ac.AddParameter("Armado", AnimatorControllerParameterType.Bool); ac.AddParameter("Herido", AnimatorControllerParameterType.Bool);
            var capas = ac.layers; capas[0].iKPass = true; ac.layers = capas; var sm = ac.layers[0].stateMachine;
            AnimationClip quieto = Clip("idle", "breathing"), camina = Clip("walking", "walk"), corre = Clip("running", "run", "jog");
            AnimationClip rQuieto = Clip("rifle idle", "rifle aiming idle", "idle aiming") ?? quieto, rCamina = Clip("rifle walk", "walking with rifle", "walk with rifle", "strafe") ?? camina, rCorre = Clip("rifle run", "run with rifle", "rifle jog") ?? corre;
            AnimationClip aQuieto = Clip("crouch idle", "crouching idle", "crouch") ?? rQuieto, aCamina = Clip("crouch walk", "crouched walking", "crouching walk", "sneak") ?? rCamina;
            AnimationClip herido = Clip("injured", "wounded", "crawl", "dying", "sitting") ?? quieto;
            if (!quieto) Debug.LogWarning("No hay animaciones de Mixamo en " + DIR + "/Animaciones. Los personajes quedarán quietos hasta que las agregues y repitas el paso 4.");
            AnimatorState Mezcla(string nombre, (AnimationClip c, float v)[] clips)
            {
                var st = ac.CreateBlendTreeInController(nombre, out var bt, 0); bt.blendParameter = "Velocidad"; bt.blendType = BlendTreeType.Simple1D; bt.useAutomaticThresholds = false;
                foreach (var (c, v) in clips) if (c) bt.AddChild(c, v); return st;
            }
            var desarmado = Mezcla("Desarmado", new[] { (quieto, 0f), (camina, 1.6f), (corre, 5f) });
            var armado = Mezcla("Armado", new[] { (rQuieto, 0f), (rCamina, 1.6f), (rCorre, 5f) });
            var agachado = Mezcla("Agachado", new[] { (aQuieto, 0f), (aCamina, 1.5f) });
            var est = sm.AddState("Herido"); est.motion = herido;
            sm.defaultState = armado;
            void Ir(AnimatorState destino, params (string p, bool v)[] cond)
            {
                var t = sm.AddAnyStateTransition(destino); t.hasExitTime = false; t.duration = 0.2f; t.canTransitionToSelf = false;
                foreach (var (p, v) in cond) t.AddCondition(v ? AnimatorConditionMode.If : AnimatorConditionMode.IfNot, 0, p);
            }
            Ir(est, ("Herido", true)); Ir(agachado, ("Agachado", true), ("Herido", false));
            Ir(armado, ("Armado", true), ("Agachado", false), ("Herido", false)); Ir(desarmado, ("Armado", false), ("Agachado", false), ("Herido", false));
            AssetDatabase.SaveAssets(); return ac;
        }
        static void Prefab(string modelo, string salida, AnimatorController ctrl, string faccion)
        {
            var src = AssetDatabase.LoadAssetAtPath<GameObject>(modelo); if (!src) return;
            var g = (GameObject)PrefabUtility.InstantiatePrefab(src); g.name = Path.GetFileNameWithoutExtension(salida);
            var an = g.GetComponent<Animator>(); if (!an) an = g.AddComponent<Animator>(); an.runtimeAnimatorController = ctrl; an.applyRootMotion = false; an.cullingMode = AnimatorCullingMode.CullUpdateTransforms;
            foreach (var r in g.GetComponentsInChildren<SkinnedMeshRenderer>()) { r.updateWhenOffscreen = false; r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.On; r.quality = SkinQuality.Auto; }
            ArreglarMateriales(g);
            AssetDatabase.DeleteAsset(salida); PrefabUtility.SaveAsPrefabAsset(g, salida); Object.DestroyImmediate(g);
        }
        // Mixamo trae materiales "Standard"; se pasan a URP Lit conservando textura y mapa normal
        static void ArreglarMateriales(GameObject g)
        {
            foreach (var r in g.GetComponentsInChildren<Renderer>()) foreach (var m in r.sharedMaterials)
            {
                if (!m || m.shader.name.StartsWith("Universal Render Pipeline")) continue;
                if (!AssetDatabase.Contains(m)) continue;
                Texture tex = m.HasProperty("_MainTex") ? m.GetTexture("_MainTex") : null, nor = m.HasProperty("_BumpMap") ? m.GetTexture("_BumpMap") : null; Color c = m.HasProperty("_Color") ? m.GetColor("_Color") : Color.white;
                m.shader = Shader.Find("Universal Render Pipeline/Lit"); m.SetTexture("_BaseMap", tex); m.SetColor("_BaseColor", c); if (nor) { m.SetTexture("_BumpMap", nor); m.EnableKeyword("_NORMALMAP"); }
                m.SetFloat("_Smoothness", m.name.ToLower().Contains("eye") ? 0.85f : 0.3f); m.SetFloat("_Metallic", 0); EditorUtility.SetDirty(m);
            }
        }
    }
}
