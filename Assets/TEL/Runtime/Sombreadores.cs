// Sombreadores (shaders) usados por código. En el juego compilado Shader.Find solo encuentra los shaders que
// van incluidos en la compilación; por eso el paso 1 deja materiales en Resources/Sombreadores que los obligan
// a incluirse, y aquí se buscan primero por nombre y, si no, desde esos materiales. Nunca devuelve null.
using UnityEngine;

namespace TEL
{
    public static class Sombreadores
    {
        static Shader lit, unlit, particulas;
        static Shader Buscar(ref Shader cache, string nombre, string recurso)
        {
            if (cache) return cache;
            cache = Shader.Find(nombre);
            if (!cache) { var m = Resources.Load<Material>("Sombreadores/" + recurso); if (m) cache = m.shader; }
            if (!cache) cache = Shader.Find("Universal Render Pipeline/Lit");
            if (!cache) { var m = Resources.Load<Material>("Sombreadores/Lit"); if (m) cache = m.shader; }
            if (!cache) cache = Shader.Find("Hidden/InternalErrorShader");
            return cache;
        }
        public static Shader Lit => Buscar(ref lit, "Universal Render Pipeline/Lit", "Lit");
        public static Shader Unlit => Buscar(ref unlit, "Universal Render Pipeline/Unlit", "Unlit");
        public static Shader Particulas => Buscar(ref particulas, "Universal Render Pipeline/Particles/Unlit", "Particulas");
    }
}
