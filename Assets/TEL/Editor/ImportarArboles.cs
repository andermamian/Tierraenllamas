// Importación de los árboles hechos en Blender: sin animaciones ni cámaras, materiales con el nombre del FBX
// (Obra los cambia por los de URP), y hojas que no desaparecen de lejos (mipmaps que conservan la cobertura).
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public class ImportarArboles : AssetPostprocessor
    {
        public override uint GetVersion() => 1;
        bool Nuestro => assetPath.Replace('\\', '/').StartsWith(Obra.ARBOLES + "/");
        void OnPreprocessModel()
        {
            if (!Nuestro) return; var mi = (ModelImporter)assetImporter;
            mi.importAnimation = false; mi.importCameras = false; mi.importLights = false; mi.animationType = ModelImporterAnimationType.None;
            mi.materialImportMode = ModelImporterMaterialImportMode.ImportStandard; mi.materialLocation = ModelImporterMaterialLocation.InPrefab;
            mi.meshCompression = ModelImporterMeshCompression.Low; mi.isReadable = false; mi.importNormals = ModelImporterNormals.Import; mi.addCollider = false;
        }
        void OnPreprocessTexture()
        {
            if (!Nuestro) return; var ti = (TextureImporter)assetImporter; string p = assetPath.ToLower();
            if (p.EndsWith("_normal.png")) { ti.textureType = TextureImporterType.NormalMap; ti.maxTextureSize = 512; return; }
            ti.textureType = TextureImporterType.Default; ti.maxTextureSize = 1024; ti.mipmapEnabled = true; ti.anisoLevel = 4;
            if (p.EndsWith(".png"))
            {
                ti.alphaSource = TextureImporterAlphaSource.FromInput; ti.alphaIsTransparency = true; ti.wrapMode = TextureWrapMode.Clamp;
                ti.mipMapsPreserveCoverage = true; ti.alphaTestReferenceValue = 0.45f;
            }
        }
    }
}
