// Diálogos con voz: subtítulos con el nombre de quien habla, la voz doblada si existe y el nombre del jugador
// en lugar de "Ceniza". Las decisiones morales muestran sus opciones como botones.
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

namespace TEL
{
    public static class Dialogos
    {
        static AudioSource fuente;
        static AudioSource Fuente()
        {
            if (fuente) return fuente; var go = new GameObject("VozDialogos"); Object.DontDestroyOnLoad(go); fuente = go.AddComponent<AudioSource>(); fuente.spatialBlend = 0; fuente.ignoreListenerPause = true; go.AddComponent<VozFuerte>(); return fuente;
        }
        public static bool saltar, saltarTodo; // saltarTodo: termina la presentación (Esc / Retroceso / botón "Saltar")
        static bool Avanzar()
        {
            bool s = saltar; saltar = false;
            var k = Keyboard.current; if (k != null && (k.spaceKey.wasPressedThisFrame || k.enterKey.wasPressedThisFrame || k.eKey.wasPressedThisFrame)) s = true;
            if (Gamepad.current != null && Gamepad.current.buttonSouth.wasPressedThisFrame) s = true;
            return s;
        }
        // el mundo sigue andando mientras hablan (antes se congelaba y parecía que el juego se había pegado)
        public static IEnumerator Mostrar(List<Linea> lineas, bool pausar = false)
        {
            float escala = Time.timeScale; if (pausar) Time.timeScale = 0; var hud = HUD.I;
            saltarTodo = false;
            foreach (var l in lineas)
            {
                if (saltarTodo) break;
                string texto = Juego.I.ConNombre(l.texto), quien = Juego.I.ConNombre(l.quien);
                hud?.Subtitulo(quien, texto, true);
                var clip = Voces.Linea(l.quien, l.texto); var f = Fuente(); f.Stop();
                if (clip) { f.clip = clip; f.volume = Juego.I.P.volVoces; f.pitch = 1; f.Play(); }
                float dur = clip ? clip.length + 0.35f : Mathf.Clamp(texto.Length * 0.06f, 2.2f, 8f);
                float t = 0; yield return null; saltar = false;
                while (t < dur && !saltarTodo)
                {
                    var kb = Keyboard.current; if (kb != null && (kb.escapeKey.wasPressedThisFrame || kb.backspaceKey.wasPressedThisFrame)) saltarTodo = true;
                    if (Avanzar()) break; t += Time.unscaledDeltaTime; yield return null;
                }
                f.Stop();
            }
            hud?.Subtitulo(null, null, false); Time.timeScale = escala <= 0 ? 1 : escala;
        }
        public static IEnumerator Elegir(Eleccion e, System.Action<int> alElegir)
        {
            float escala = Time.timeScale; Time.timeScale = 0; int elegido = -1;
            var clip = Voces.Linea(e.quien, e.texto); var f = Fuente(); f.Stop(); if (clip) { f.clip = clip; f.volume = Juego.I.P.volVoces; f.Play(); }
            var textos = new List<string>(); foreach (var o in e.opciones) textos.Add(Juego.I.ConNombre(o.texto));
            HUD.I.Eleccion(Juego.I.ConNombre(e.quien), Juego.I.ConNombre(e.texto), textos, i => elegido = i);
            while (elegido < 0)
            {
                var k = Keyboard.current; if (k != null) for (int i = 0; i < textos.Count && i < 4; i++) if (k[Key.Digit1 + i].wasPressedThisFrame) { elegido = i; HUD.I.CerrarEleccion(); }
                yield return null;
            }
            f.Stop(); Time.timeScale = escala <= 0 ? 1 : escala; alElegir(elegido);
        }
    }
}
