// Música del juego (tools/musica/componer.py): bambuco en el menú, currulao suave al explorar, cumbia en el modo libre,
// 6/8 con tambora en combate y pasillo al final. Cambia sola con un fundido según lo que pasa.
using UnityEngine;

namespace TEL
{
    public class Musica : MonoBehaviour
    {
        public static Musica I;
        AudioSource a, b; string actual, forzada; float tCombate, nivel = 1;
        void Awake()
        {
            I = this; a = Fuente(); b = Fuente();
        }
        AudioSource Fuente() { var s = gameObject.AddComponent<AudioSource>(); s.loop = true; s.spatialBlend = 0; s.priority = 0; s.volume = 0; s.ignoreListenerPause = true; return s; }
        // "final" al terminar la campaña o la misión; null vuelve a lo automático
        public void Forzar(string pista) { forzada = pista; }
        void Update()
        {
            string pista = forzada;
            if (pista == null)
            {
                var m = Mision.I;
                if (!m) pista = "menu";
                else if (m.terminada) pista = "final";
                else
                {
                    bool pelea = false; var j = Jugador.I;
                    if (j) foreach (var ia in IA.Todos) if (ia && ia.salud.vivo && ia.blanco && (ia.transform.position - j.transform.position).sqrMagnitude < 80 * 80) { pelea = true; break; }
                    if (pelea) tCombate = 12; else tCombate -= Time.unscaledDeltaTime;
                    pista = tCombate > 0 ? "combate" : m.nivel != null && m.nivel.obj != null && m.nivel.obj.tipo == "libre" ? "libre" : "exploracion";
                }
            }
            if (pista != actual)
            {
                var clip = Resources.Load<AudioClip>("Musica/" + pista);
                if (clip) { var t = a; a = b; b = t; a.clip = clip; a.time = pista == "combate" || pista == "final" || pista == "menu" ? 0 : Random.Range(0, clip.length * 0.8f); a.Play(); }
                actual = pista;
            }
            float vol = (Juego.I ? Juego.I.P.volMusica : 0.6f) * (actual == "combate" ? 0.55f : actual == "exploracion" || actual == "libre" ? 0.32f : 0.5f);
            float vel = Time.unscaledDeltaTime / (actual == "combate" ? 1.2f : 2.5f);
            a.volume = Mathf.MoveTowards(a.volume, a.clip ? vol : 0, vel); b.volume = Mathf.MoveTowards(b.volume, 0, vel);
            if (b.volume <= 0 && b.isPlaying) b.Stop();
        }
    }
}
