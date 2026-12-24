// Ajustes de importación del audio para que no llene la memoria del celular:
// música y ambientes se leen por partes (streaming); voces en mono comprimidas; efectos cortos descomprimidos.
using UnityEditor;
using UnityEngine;

namespace TEL.Editor
{
    public class ImportarAudio : AssetPostprocessor
    {
        void OnPreprocessAudio()
        {
            string p = assetPath.Replace('\\', '/'); if (!p.Contains("/TEL/Resources/")) return;
            var imp = (AudioImporter)assetImporter; var s = imp.defaultSampleSettings; s.compressionFormat = AudioCompressionFormat.Vorbis;
            if (p.Contains("/Resources/Musica/") || p.Contains("/Resources/Sonidos/amb_")) { s.loadType = AudioClipLoadType.Streaming; s.quality = 0.55f; imp.forceToMono = false; }
            else if (p.Contains("/Resources/VozCO/") || p.Contains("/Resources/Voz/")) { s.loadType = AudioClipLoadType.CompressedInMemory; s.quality = 0.45f; imp.forceToMono = true; s.sampleRateSetting = AudioSampleRateSetting.OptimizeSampleRate; }
            else if (p.Contains("/Resources/Sonidos/")) { s.loadType = p.Contains("motor_") ? AudioClipLoadType.CompressedInMemory : AudioClipLoadType.DecompressOnLoad; s.quality = 0.6f; imp.forceToMono = true; }
            else return;
            imp.defaultSampleSettings = s; imp.loadInBackground = p.Contains("/Musica/") || p.Contains("/amb_");
        }
    }
}
