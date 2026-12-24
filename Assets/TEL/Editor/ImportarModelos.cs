// Importación de las armas y vehículos hechos en Blender (tools/armas, tools/vehiculos): sin animaciones, sin rig,
// materiales con el nombre del FBX (el juego los cambia por los suyos con texturas) y normales del archivo.
using UnityEditor;

namespace TEL.Editor
{
    public class ImportarModelos : AssetPostprocessor
    {
        public override uint GetVersion() => 1;
        bool Nuestro { get { var p = assetPath.Replace('\\', '/'); return p.StartsWith("Assets/TEL/Resources/Armas/") || p.StartsWith("Assets/TEL/Resources/Vehiculos/"); } }
        void OnPreprocessModel()
        {
            if (!Nuestro) return; var mi = (ModelImporter)assetImporter;
            mi.importAnimation = false; mi.importCameras = false; mi.importLights = false; mi.animationType = ModelImporterAnimationType.None;
            mi.materialImportMode = ModelImporterMaterialImportMode.ImportStandard; mi.materialLocation = ModelImporterMaterialLocation.InPrefab;
            mi.meshCompression = ModelImporterMeshCompression.Low; mi.isReadable = true; /* los carros se juntan en una malla al aparecer */ mi.importNormals = ModelImporterNormals.Import; mi.addCollider = false;
            mi.globalScale = 1; mi.useFileScale = true; mi.importBlendShapes = false;
        }
    }
}
