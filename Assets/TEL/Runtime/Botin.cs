// Cosas que se recogen: el arma del que cayó, y armas, cajas de munición, granadas y botiquines tirados en campamentos y pueblos.
// Munición, granadas y botiquines se toman al pasar por encima; las armas nuevas con E (USAR). Si ya tienes esa arma, tomas sus balas.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class Botin : MonoBehaviour
    {
        public enum Tipo { Arma, Municion, Granadas, Botiquin }
        public Tipo tipo; public string arma; public int cantidad; Interactuable uso; Transform brillo; float t; bool dibujado = true; Rigidbody rb; float quieto; static readonly Queue<Botin> caidos = new Queue<Botin>();
        static Material mCaja, mTapa, mBlanco, mVerde, mGranada, mAcero, mBrillo;

        static Material Mat(ref Material m, Color c, float liso, float metal = 0) { if (!m) { m = new Material(Sombreadores.Lit); m.color = c; m.SetFloat("_Smoothness", liso); m.SetFloat("_Metallic", metal); } return m; }
        static GameObject Pz(Transform p, PrimitiveType t, Vector3 pos, Vector3 esc, Material m, float rx = 0, float rz = 0) { var g = GameObject.CreatePrimitive(t); Destroy(g.GetComponent<Collider>()); g.transform.SetParent(p, false); g.transform.localPosition = pos; g.transform.localScale = esc; g.transform.localEulerAngles = new Vector3(rx, 0, rz); g.GetComponent<Renderer>().sharedMaterial = m; return g; }

        public static Botin Crear(Tipo tipo, Vector3 suelo, string arma = null, int cantidad = 1)
        {
            GameObject g; var giro = Quaternion.Euler(0, Random.Range(0, 360), 0);
            if (tipo == Tipo.Arma) { g = new GameObject("Botin_" + arma); var m = ArmaModelo.Crear(arma); m.transform.SetParent(g.transform, false); m.transform.localRotation = Quaternion.Euler(0, 0, 88); m.transform.localPosition = Vector3.up * 0.03f; }
            else
            {
                g = new GameObject("Botin_" + tipo); var p = g.transform;
                switch (tipo)
                {
                    case Tipo.Municion: // caja metálica de munición con su tapa, manija, broche y rótulo
                        var c = Mat(ref mCaja, new Color(0.24f, 0.27f, 0.17f), 0.35f, 0.3f); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.09f, 0), new Vector3(0.16f, 0.18f, 0.3f), c); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.188f, 0), new Vector3(0.172f, 0.024f, 0.312f), Mat(ref mTapa, new Color(0.19f, 0.215f, 0.135f), 0.4f, 0.3f));
                        Pz(p, PrimitiveType.Cylinder, new Vector3(0, 0.225f, 0), new Vector3(0.014f, 0.06f, 0.014f), mTapa, 90); foreach (var z in new[] { -0.06f, 0.06f }) Pz(p, PrimitiveType.Cube, new Vector3(0, 0.212f, z), new Vector3(0.012f, 0.03f, 0.012f), mTapa); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.15f, 0.156f), new Vector3(0.05f, 0.08f, 0.012f), mTapa);
                        foreach (var x in new[] { -0.081f, 0.081f }) Pz(p, PrimitiveType.Cube, new Vector3(x, 0.1f, 0), new Vector3(0.002f, 0.028f, 0.17f), Mat(ref mAcero, new Color(0.72f, 0.62f, 0.25f), 0.3f)); break;
                    case Tipo.Granadas:
                        for (int i = 0; i < cantidad; i++) { var q = new Vector3((i % 2) * 0.11f - 0.05f, 0.035f, (i / 2) * 0.13f + i * 0.02f); var m = Mat(ref mGranada, new Color(0.22f, 0.26f, 0.15f), 0.3f); Pz(p, PrimitiveType.Sphere, q, new Vector3(0.068f, 0.068f, 0.085f), m); Pz(p, PrimitiveType.Cylinder, q + new Vector3(0, 0, 0.05f), new Vector3(0.026f, 0.02f, 0.026f), Mat(ref mAcero, new Color(0.72f, 0.62f, 0.25f), 0.3f), 90); Pz(p, PrimitiveType.Cube, q + new Vector3(0, 0.03f, 0.03f), new Vector3(0.014f, 0.004f, 0.075f), m, 12); }
                        break;
                    default: // botiquín: maletín blanco con cruz verde
                        var b = Mat(ref mBlanco, new Color(0.86f, 0.86f, 0.83f), 0.45f); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.055f, 0), new Vector3(0.3f, 0.11f, 0.22f), b); Pz(p, PrimitiveType.Cylinder, new Vector3(0, 0.055f, 0.125f), new Vector3(0.014f, 0.05f, 0.014f), b, 0, 90);
                        var v = Mat(ref mVerde, new Color(0.08f, 0.42f, 0.2f), 0.4f); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.111f, 0), new Vector3(0.12f, 0.004f, 0.036f), v); Pz(p, PrimitiveType.Cube, new Vector3(0, 0.111f, 0), new Vector3(0.036f, 0.005f, 0.12f), v); break;
                }
            }
            foreach (var r in g.GetComponentsInChildren<Renderer>()) r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; // son chiquitos: sin sombra no se nota y ahorra dibujo
            g.transform.SetPositionAndRotation(suelo, giro); return Preparar(g, tipo, arma, cantidad);
        }
        static Botin Preparar(GameObject g, Tipo tipo, string arma, int cantidad)
        {
            var b = g.AddComponent<Botin>(); b.tipo = tipo; b.arma = arma; b.cantidad = cantidad; b.t = Random.value * 0.2f;
            if (tipo == Tipo.Arma && Mision.I && Datos.Armas.TryGetValue(arma, out var d)) { var u = g.AddComponent<Interactuable>(); u.botin = true; u.radio = 1.9f; u.texto = "Recoger " + d.nombre + (d.cargador > 0 ? " (" + cantidad + " balas)" : ""); u.accion = () => b.Tomar(Jugador.I); b.uso = u; Mision.I.Usable(u); }
            return b;
        }
        // lo que suelta un combatiente al caer: su propia arma (la misma que tenía en la mano) y a veces una granada o un botiquín
        public static void DeCaido(Personaje p, string id, Vector3 pos)
        {
            if (string.IsNullOrEmpty(id) || !Datos.Armas.TryGetValue(id, out var d) || !Mision.I) return;
            if (p && p.arma && d.cargador > 0) { var b = Preparar(p.arma, Tipo.Arma, id, d.cargador + Random.Range(0, d.cargador + 1)); b.rb = p.arma.GetComponent<Rigidbody>(); caidos.Enqueue(b); while (caidos.Count > 30) { var v = caidos.Dequeue(); if (v) Destroy(v.gameObject); } }
            float r = Random.value; if (r < 0.22f) Suelto(Tipo.Granadas, pos, 1); else if (r < 0.38f) Suelto(Tipo.Botiquin, pos, 1); else if (r < 0.6f) Suelto(Tipo.Municion, pos, 1);
        }
        static void Suelto(Tipo t, Vector3 p, int n) { var c = Random.insideUnitCircle.normalized * 0.9f; if (Sitio(p + new Vector3(c.x, 0, c.y), out var q) || Sitio(p, out q)) Crear(t, q, null, n); }
        // punto libre sobre el piso: ni metido en una pared ni debajo de una cama
        static bool Sitio(Vector3 p, out Vector3 q)
        {
            q = p; if (!Physics.Raycast(p + Vector3.up * 1.4f, Vector3.down, out var h, 4, ~0, QueryTriggerInteraction.Ignore) || h.normal.y < 0.75f || h.collider.GetComponentInParent<Salud>() || h.collider.GetComponentInParent<Vehiculo>()) return false;
            q = h.point; return q.y > Ambiente.Agua(q) && !Physics.CheckSphere(q + Vector3.up * 0.32f, 0.2f, ~0, QueryTriggerInteraction.Ignore);
        }
        public static void Azar(Vector3 p, Arsenal del, bool pueblo = false)
        {
            Vector3 q = p; bool ok = Sitio(p, out q); for (int i = 0; i < 10 && !ok; i++) { var c = Random.insideUnitCircle * (0.6f + i * 0.3f); ok = Sitio(p + new Vector3(c.x, 0, c.y), out q); } if (!ok) return;
            float r = Random.value; if (r < 0.4f) Crear(Tipo.Municion, q); else if (r < 0.6f) Crear(Tipo.Botiquin, q); else if (r < 0.78f && !pueblo) Crear(Tipo.Granadas, q, null, Random.Range(1, 4));
            else
            {
                // las armas comunes salen seguido; la ametralladora, el fusil de mira y el lanzacohetes, de vez en cuando
                string[] comunes = { "ak47", "galil", "remington870", "mini_uzi", "m4a1" }, raras = { "m60", "dragunov", "rpg7" }; var l = Random.value < 0.22f && !pueblo ? raras : comunes; string id = l[Random.Range(0, l.Length)]; if (!Datos.Armas.TryGetValue(id, out var d)) return; Crear(Tipo.Arma, q, id, d.cargador * Random.Range(1, 4));
            }
        }

        void Update()
        {
            // el arma que cayó deja de rodar a los pocos segundos y queda en su sitio
            if (rb && !rb.isKinematic) { quieto += Time.deltaTime; if (quieto > 5 || quieto > 1.5f && rb.linearVelocity.sqrMagnitude < 0.01f) { rb.isKinematic = true; var c = GetComponent<Collider>(); if (c) c.enabled = false; } }
            t -= Time.deltaTime; var j = Jugador.I; if (!j) return; float d2 = (j.transform.position - transform.position).sqrMagnitude;
            if (brillo && brillo.gameObject.activeSelf && j.cam) { brillo.rotation = j.cam.transform.rotation; brillo.position = transform.position + Vector3.up * 0.3f; brillo.localScale = Vector3.one * (0.2f + 0.07f * Mathf.Sin(Time.time * 3.2f + transform.position.x)); }
            if (t > 0) return; t = 0.15f; bool visible = d2 < 45 * 45; if (visible != dibujado) { dibujado = visible; foreach (var r in GetComponentsInChildren<Renderer>()) r.enabled = visible; } bool cerca = d2 < 26 * 26; if (cerca && !brillo) Destello(); if (brillo && brillo.gameObject.activeSelf != cerca) brillo.gameObject.SetActive(cerca);
            if (d2 > 1.5f * 1.5f || !j.salud.vivo || j.bloqueado || j.vehiculo) return; if (tipo == Tipo.Arma && !j.arsenal.armas.Contains(arma)) return; Tomar(j);
        }
        void Tomar(Jugador j)
        {
            if (!j) return; var a = j.arsenal; string aviso;
            switch (tipo)
            {
                case Tipo.Arma: { string n = Datos.Armas[arma].nombre; aviso = a.Recoger(arma, cantidad) ? "Tomaste: " + n + " (Q cambia de arma)" : "+" + cantidad + " balas · " + n; break; }
                case Tipo.Granadas: a.granadas += cantidad; aviso = "+" + cantidad + (cantidad == 1 ? " granada" : " granadas"); break;
                case Tipo.Botiquin: j.botiquines++; aviso = "+1 botiquín"; break;
                default: foreach (var id in a.armas) if (Datos.Armas.TryGetValue(id, out var d) && d.cargador > 0) a.reserva[id] = (a.reserva.TryGetValue(id, out var r) ? r : 0) + (id == "rpg7" ? 1 : d.cargador); aviso = "Munición: un cargador para cada arma"; break;
            }
            HUD.I?.Aviso(aviso); Sfx.Plano(Sfx.Clic("recoger", 1500, 0.07f, 0.4f), 0.5f); if (uso) uso.hecho = true; if (brillo) Destroy(brillo.gameObject); Destroy(gameObject);
        }
        void OnDestroy() { if (brillo) Destroy(brillo.gameObject); }
        // destello suave para que se vea entre la hojarasca (sin luces reales, que cuestan rendimiento)
        void Destello()
        {
            if (!mBrillo)
            {
                var tx = new Texture2D(32, 32, TextureFormat.RGBA32, false) { wrapMode = TextureWrapMode.Clamp }; for (int y = 0; y < 32; y++) for (int x = 0; x < 32; x++) { float dx = (x - 15.5f) / 15.5f, dy = (y - 15.5f) / 15.5f, r = Mathf.Sqrt(dx * dx + dy * dy), v = Mathf.Pow(Mathf.Clamp01(1 - r), 3) + Mathf.Clamp01(1 - r) * (Mathf.Exp(-Mathf.Abs(dx) * 26) + Mathf.Exp(-Mathf.Abs(dy) * 26)) * 0.45f; tx.SetPixel(x, y, new Color(v, v, v, v)); } tx.Apply();
                mBrillo = new Material(Sombreadores.Unlit); mBrillo.mainTexture = tx; mBrillo.SetFloat("_Surface", 1); mBrillo.SetInt("_SrcBlend", (int)UnityEngine.Rendering.BlendMode.SrcAlpha); mBrillo.SetInt("_DstBlend", (int)UnityEngine.Rendering.BlendMode.One); mBrillo.SetInt("_ZWrite", 0); mBrillo.renderQueue = 3000; mBrillo.EnableKeyword("_SURFACE_TYPE_TRANSPARENT"); mBrillo.color = new Color(1f, 0.9f, 0.6f, 0.55f);
            }
            var g = GameObject.CreatePrimitive(PrimitiveType.Quad); g.name = "destello"; Destroy(g.GetComponent<Collider>()); var re = g.GetComponent<Renderer>(); re.sharedMaterial = mBrillo; re.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off; re.receiveShadows = false; brillo = g.transform;
        }
    }
}
