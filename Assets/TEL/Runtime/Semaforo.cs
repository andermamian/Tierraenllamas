// Semáforos de la ciudad (ciclo de 30 s: un sentido en verde mientras el otro está en rojo) y señales de PARE en las trochas.
// Los carros con IA (Trafico.cs) los respetan: frenan en rojo y amarillo, y se detienen un momento en cada PARE.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Semaforo : MonoBehaviour
    {
        public static readonly List<Semaforo> Todos = new List<Semaforo>();
        public float desfase;                                    // para que no cambien todos al tiempo
        public List<Renderer> nsRojo = new List<Renderer>(), nsAmarillo = new List<Renderer>(), nsVerde = new List<Renderer>();
        public List<Renderer> ewRojo = new List<Renderer>(), ewAmarillo = new List<Renderer>(), ewVerde = new List<Renderer>();
        static Material apagado, rojo, amarillo, verde; int ultimo = -1;
        const float CICLO = 30, VERDE = 12, AMARILLO = 3;

        void OnEnable() { Todos.Add(this); }
        void OnDisable() { Todos.Remove(this); }
        static Material Luz(Color c, float brillo)
        {
            var m = new Material(Sombreadores.Lit); m.color = c * 0.6f; if (brillo > 0) { m.EnableKeyword("_EMISSION"); m.SetColor("_EmissionColor", c * brillo); }
            return m;
        }
        // 0 NS verde, 1 NS amarillo, 2 EW verde, 3 EW amarillo
        int Fase() { float t = Mathf.Repeat(Time.time + desfase, CICLO); return t < VERDE ? 0 : t < VERDE + AMARILLO ? 1 : t < 2 * VERDE + AMARILLO ? 2 : 3; }
        // ¿puede seguir un carro que va en esa dirección? (norte-sur si se mueve más en z que en x)
        public bool Pasa(Vector3 dir) { int f = Fase(); bool ew = Mathf.Abs(dir.x) > Mathf.Abs(dir.z); return ew ? f == 2 : f == 0; }
        void Update()
        {
            int f = Fase(); if (f == ultimo) return; ultimo = f;
            if (!apagado) { apagado = Luz(new Color(0.12f, 0.12f, 0.12f), 0); rojo = Luz(new Color(1f, 0.1f, 0.05f), 4); amarillo = Luz(new Color(1f, 0.7f, 0.05f), 4); verde = Luz(new Color(0.1f, 1f, 0.35f), 4); }
            Poner(nsVerde, f == 0 ? verde : apagado); Poner(nsAmarillo, f == 1 ? amarillo : apagado); Poner(nsRojo, f >= 2 ? rojo : apagado);
            Poner(ewVerde, f == 2 ? verde : apagado); Poner(ewAmarillo, f == 3 ? amarillo : apagado); Poner(ewRojo, f <= 1 ? rojo : apagado);
        }
        static void Poner(List<Renderer> l, Material m) { foreach (var r in l) if (r) r.sharedMaterial = m; }
    }

    public class Pare : MonoBehaviour
    {
        public static readonly List<Pare> Todos = new List<Pare>();
        void OnEnable() { Todos.Add(this); }
        void OnDisable() { Todos.Remove(this); }
        // la señal mira hacia los carros que deben parar: aplica si el carro va en sentido contrario a la cara de la señal
        public bool AplicaA(Vector3 pos, Vector3 dir, float radio)
        {
            var d = transform.position - pos; d.y = 0; if (d.sqrMagnitude > radio * radio) return false;
            var cara = -transform.forward; cara.y = 0; return Vector3.Dot(cara.normalized, dir) < -0.6f && Vector3.Dot(d.normalized, dir) > 0.2f;
        }
    }
}
