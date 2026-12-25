// Animales esculpidos (Resources/Fauna): deja bien importados los modelos y las texturas y crea un material por color.
// Se llama antes de compilar el juego; solo vuelve a importar lo que no esté bien, así que después de la primera vez no demora.
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public static class PrepararFauna
    {
        public const string DIR = "Assets/TEL/Resources/Fauna", MATS = DIR + "/Materiales";
        public static void Todo()
        {
            if (!AssetDatabase.IsValidFolder(DIR)) return;
            var archivos = Directory.GetFiles(DIR).Select(f => f.Replace('\\', '/')).ToArray();
            foreach (var f in archivos.Where(x => x.EndsWith(".fbx")))
            {
                var mi = AssetImporter.GetAtPath(f) as ModelImporter; if (!mi) continue;
                if (mi.animationType == ModelImporterAnimationType.Generic && mi.avatarSetup == ModelImporterAvatarSetup.NoAvatar && !mi.importAnimation && !mi.optimizeGameObjects && !mi.isReadable && mi.importNormals == ModelImporterNormals.Import) continue;
                // huesos sueltos (los mueve el juego), sin animaciones ni avatar
                mi.animationType = ModelImporterAnimationType.Generic; mi.avatarSetup = ModelImporterAvatarSetup.NoAvatar; mi.optimizeGameObjects = false; mi.importAnimation = false; mi.importCameras = false; mi.importLights = false; mi.importBlendShapes = false;
                mi.materialImportMode = ModelImporterMaterialImportMode.ImportStandard; mi.materialLocation = ModelImporterMaterialLocation.InPrefab; mi.isReadable = false; mi.importNormals = ModelImporterNormals.Import; mi.importTangents = ModelImporterTangents.CalculateMikk; mi.addCollider = false; mi.globalScale = 1; mi.useFileScale = true; mi.SaveAndReimport();
            }
            foreach (var f in archivos.Where(x => x.EndsWith(".jpg") || x.EndsWith(".png")))
            {
                var ti = AssetImporter.GetAtPath(f) as TextureImporter; if (!ti) continue; bool normal = f.EndsWith("_normal.png"); var tipo = normal ? TextureImporterType.NormalMap : TextureImporterType.Default;
                if (ti.textureType == tipo && ti.mipmapEnabled && ti.anisoLevel == 4 && ti.maxTextureSize == 1024) continue;
                ti.textureType = tipo; ti.mipmapEnabled = true; ti.anisoLevel = 4; ti.maxTextureSize = 1024;
                var a = ti.GetPlatformTextureSettings("Android"); a.overridden = true; a.maxTextureSize = 512; a.format = TextureImporterFormat.ASTC_6x6; ti.SetPlatformTextureSettings(a); ti.SaveAndReimport();
            }
            if (!AssetDatabase.IsValidFolder(MATS)) AssetDatabase.CreateFolder(DIR, "Materiales"); var lit = Shader.Find("Universal Render Pipeline/Lit"); if (!lit) return;
            foreach (var f in archivos.Where(x => x.EndsWith(".jpg")))
            {
                string n = Path.GetFileNameWithoutExtension(f), esp = n.Substring(0, n.IndexOf('_')); var tb = AssetDatabase.LoadAssetAtPath<Texture2D>(f); var tn = AssetDatabase.LoadAssetAtPath<Texture2D>(DIR + "/" + esp + "_normal.png");
                foreach (bool brillo in new[] { false, true })
                {
                    string p = MATS + "/" + n + (brillo ? "_brillo" : "") + ".mat"; var m = AssetDatabase.LoadAssetAtPath<Material>(p); if (!m) { m = new Material(lit); AssetDatabase.CreateAsset(m, p); }
                    m.SetTexture("_BaseMap", tb); m.SetColor("_BaseColor", Color.white); m.SetFloat("_Metallic", 0); m.SetFloat("_Smoothness", brillo ? 0.88f : esp.StartsWith("G") ? 0.26f : 0.2f); m.enableInstancing = true;
                    if (tn && !brillo) { m.SetTexture("_BumpMap", tn); m.EnableKeyword("_NORMALMAP"); m.SetFloat("_BumpScale", 0.9f); }
                    EditorUtility.SetDirty(m);
                }
            }
            AssetDatabase.SaveAssets();
        }
    }
}
