// Estado global del juego: partida guardada (bando, nombre, dificultad, karma, misiones completadas),
// calidad gráfica según la plataforma (PC alta / Android) y cambio de escenas.
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace TEL
{
    [System.Serializable]
    public class Partida
    {
        public bool iniciada; public string rol = "guerrillero", nombre = "Ceniza"; public int dificultad = 1;
        public int honor = 50, hum = 50; public List<string> completadas = new List<string>(); public List<string> diario = new List<string>();
        public List<string> elecciones = new List<string>(); // "ID:indice"
        public bool primeraPersona = true, municionInfinita = true, disparoAuto = true; public float volumen = 0.8f, volVoces = 1f, sensibilidad = 1f;
        public int calidad = -1; // -1 = automática
    }

    public class Juego : MonoBehaviour
    {
        public static Juego I;
        public Partida P = new Partida();
        public Nivel nivelActual; public string modActual;
        const string KEY = "TierraEnLlamas_Unity_v1";

        public static Juego Asegurar()
        {
            if (I) return I;
            var go = new GameObject("Juego"); DontDestroyOnLoad(go); I = go.AddComponent<Juego>(); I.Cargar(); Datos.Iniciar(); I.AplicarCalidad();
            return I;
        }
        void Cargar() { var s = PlayerPrefs.GetString(KEY, ""); if (!string.IsNullOrEmpty(s)) { try { P = JsonUtility.FromJson<Partida>(s); } catch { P = new Partida(); } } }
        public void Guardar() { PlayerPrefs.SetString(KEY, JsonUtility.ToJson(P)); PlayerPrefs.Save(); }

        // Calidad: los niveles altos usan el pipeline URP de PC (sombras suaves, SSAO, posprocesado completo);
        // en Android se elige el nivel bajo/medio con el pipeline móvil.
        public void AplicarCalidad()
        {
            int n = QualitySettings.names.Length;
            int q = P.calidad >= 0 ? P.calidad : (Application.isMobilePlatform ? Mathf.Min(1, n - 1) : n - 1);
            QualitySettings.SetQualityLevel(Mathf.Clamp(q, 0, n - 1), true);
            Application.targetFrameRate = Application.isMobilePlatform ? 60 : -1;
            AudioListener.volume = P.volumen;
        }

        public void Jugar(Nivel n, string mod = null)
        {
            nivelActual = n; modActual = mod;
            var escena = n.id; // cada nivel u operación tiene su escena generada (Assets/TEL/Escenas)
            if (!Application.CanStreamedLevelBeLoaded(escena)) escena = Datos.Codigo(n.id);
            if (!Application.CanStreamedLevelBeLoaded(escena)) { Debug.LogError("No existe la escena " + n.id + ". Genera los departamentos en el menú Tierra en Llamas → 3."); return; }
            StartCoroutine(Cargar(escena, n));
        }
        System.Collections.IEnumerator Cargar(string escena, Nivel n)
        {
            var c = UI.Lienzo("Cargando", 200); DontDestroyOnLoad(c.gameObject);
            UI.Panel(c.transform, "Fondo", Vector2.zero, Vector2.one, Color.black);
            var t = UI.Texto(c.transform, "Cargando " + n.dept + "...", 40, TextAnchor.MiddleCenter, UI.Acento, Vector2.zero, Vector2.one);
            yield return null; yield return null;
            var op = SceneManager.LoadSceneAsync(escena);
            while (!op.isDone) { t.text = "Cargando " + n.dept + "...  " + Mathf.RoundToInt(op.progress / 0.9f * 100) + " %"; yield return null; }
            yield return null; yield return null; Destroy(c.gameObject);
        }
        public void VolverAlMenu() { nivelActual = null; SceneManager.LoadScene("Menu"); }
        public void Completar(Nivel n) { if (!P.completadas.Contains(n.id)) P.completadas.Add(n.id); Guardar(); }
        public void AplicarOpcion(Nivel n, int idx)
        {
            var o = n.eleccion.opciones[idx]; P.honor = Mathf.Clamp(P.honor + o.honor, 0, 100); P.hum = Mathf.Clamp(P.hum + o.hum, 0, 100);
            if (!string.IsNullOrEmpty(o.nota)) P.diario.Add(n.dept + ": " + o.nota);
            P.elecciones.RemoveAll(x => x.StartsWith(n.id + ":")); P.elecciones.Add(n.id + ":" + idx); modActual = o.mod; Guardar();
        }
        public bool Disponible(List<Nivel> camp, int i) => i == 0 || P.completadas.Contains(camp[i - 1].id);
        public string ConNombre(string t) => t.Replace("{nombre}", P.nombre).Replace("Ceniza", P.nombre);
    }
}
