// Paso 5: crear el juego para Android (APK) o para Linux, desde el menú o desde la terminal:
//   Unity -batchmode -quit -projectPath <proyecto> -buildTarget Android -executeMethod TEL.Editor.Construir.APK
// El APK queda en Builds/Android/TierraEnLlamas.apk (dentro del proyecto).
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace TEL.Editor
{
    public static class Construir
    {
        [MenuItem("Tierra en Llamas/5. Crear APK para Android", priority = 6)]
        public static void APK()
        {
            Configuracion.IncluirSombreadores(); Configuracion.ActualizarBuild();
            if (EditorUserBuildSettings.activeBuildTarget != BuildTarget.Android)
                EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.Android, BuildTarget.Android);
            PlayerSettings.SetScriptingBackend(NamedBuildTarget.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            EditorUserBuildSettings.buildAppBundle = false; // APK normal, que se instala directo en el celular
            EditorUserBuildSettings.androidBuildSubtarget = MobileTextureSubtarget.ASTC;
            PlayerSettings.Android.useCustomKeystore = false; // firma de depuración: sirve para instalar en tu celular
            PlayerSettings.bundleVersion = "1.0";
            string ruta = Path.Combine(Path.GetDirectoryName(Application.dataPath), "Builds/Android/TierraEnLlamas.apk");
            Crear(ruta, BuildTarget.Android);
        }
        [MenuItem("Tierra en Llamas/6. Crear juego para Linux", priority = 7)]
        public static void Linux()
        {
            Configuracion.IncluirSombreadores(); Configuracion.ActualizarBuild();
            string ruta = Path.Combine(Path.GetDirectoryName(Application.dataPath), "Builds/Linux/TierraEnLlamas.x86_64");
            Crear(ruta, BuildTarget.StandaloneLinux64);
        }
        static void Crear(string ruta, BuildTarget destino)
        {
            Directory.CreateDirectory(Path.GetDirectoryName(ruta));
            var escenas = EditorBuildSettings.scenes.Where(s => s.enabled).Select(s => s.path).ToArray();
            if (escenas.Length < 2) { Debug.LogError("Faltan escenas: ejecuta primero el paso 3 (Generar los 33 departamentos)."); if (Application.isBatchMode) EditorApplication.Exit(1); return; }
            PlayerSettings.SetStaticBatchingForPlatform(destino, false); // las piezas las junta el juego por zonas (Unificador.cs); la unión de Unity deja las mallas cerradas
            var r = BuildPipeline.BuildPlayer(new BuildPlayerOptions { scenes = escenas, locationPathName = ruta, target = destino, options = destino == BuildTarget.Android ? BuildOptions.CompressWithLz4HC : BuildOptions.None });
            var s = r.summary;
            if (s.result == BuildResult.Succeeded) Debug.Log("JUEGO CREADO: " + ruta + " (" + (s.totalSize / (1024 * 1024)) + " MB)");
            else { Debug.LogError("No se pudo crear el juego: " + s.result + " con " + s.totalErrors + " errores. Busca 'error' en el registro."); if (Application.isBatchMode) EditorApplication.Exit(1); }
        }
    }
}
