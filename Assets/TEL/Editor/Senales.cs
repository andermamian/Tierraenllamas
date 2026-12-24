// Señales de tránsito al estilo colombiano: PARE (octágono rojo) donde las trochas llegan al caserío, límites de velocidad
// (círculo blanco con borde rojo), "curva peligrosa" (rombo amarillo), mojones de kilómetro, el letrero verde de
// bienvenida al municipio y, en la ciudad, semáforos en los cruces del centro con nombres de calles y carreras.
using System.Collections.Generic;
using UnityEngine;

namespace TEL.Editor
{
    public static class Senales
    {
        static Material Blanco => Obra.Basico("senal_blanco", new Color(0.95f, 0.95f, 0.93f), 0.4f);
        static Material Poste => Obra.Basico("senal_poste", new Color(0.55f, 0.57f, 0.6f), 0.5f, 0.8f);
        static Material Col(string n, Color c) => Obra.Basico("senal_" + n, c, 0.45f);

        // polígono plano de n lados (octágono del PARE, círculo, rombo), en el plano XY local
        static GameObject Poligono(Transform p, int lados, float radio, float rotZ, Material m, Vector3 pos)
        {
            var g = new GameObject("placa"); g.transform.SetParent(p, false); g.transform.localPosition = pos;
            string ruta = Configuracion.CONF + "/Basicos/poligono2_" + lados + "_" + Mathf.RoundToInt(radio * 100) + "_" + Mathf.RoundToInt(rotZ) + ".asset"; var hecha = UnityEditor.AssetDatabase.LoadAssetAtPath<Mesh>(ruta);
            if (hecha) { g.AddComponent<MeshFilter>().sharedMesh = hecha; g.AddComponent<MeshRenderer>().sharedMaterial = m; return g; }
            var vs = new List<Vector3>(); var ns = new List<Vector3>(); var tr = new List<int>();
            // cada cara con sus propios vértices y su normal: con vértices compartidos las normales se anulaban y la señal salía negra
            foreach (var lado in new[] { -1f, 1f })
            {
                int c0 = vs.Count; vs.Add(Vector3.zero); ns.Add(new Vector3(0, 0, lado));
                for (int i = 0; i < lados; i++) { float a = (rotZ + i * 360f / lados) * Mathf.Deg2Rad; vs.Add(new Vector3(Mathf.Cos(a), Mathf.Sin(a), 0) * radio); ns.Add(new Vector3(0, 0, lado)); }
                for (int i = 0; i < lados; i++) { int a = c0 + 1 + i, b = c0 + 1 + (i + 1) % lados; if (lado < 0) tr.AddRange(new[] { c0, b, a }); else tr.AddRange(new[] { c0, a, b }); }
            }
            var me = new Mesh(); me.SetVertices(vs); me.SetNormals(ns); me.SetTriangles(tr, 0); me.RecalculateBounds(); Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); UnityEditor.AssetDatabase.CreateAsset(me, ruta);
            g.AddComponent<MeshFilter>().sharedMesh = me; g.AddComponent<MeshRenderer>().sharedMaterial = m; return g;
        }
        // una señal: poste y placa; "cara" es hacia dónde mira la placa (hacia los carros que la deben leer)
        static Transform Senal(Transform p, Terrain T, Vector3 pos, Vector3 cara, float alto = 2.2f)
        {
            pos.y = T.SampleHeight(pos) + T.transform.position.y; cara.y = 0; if (cara.sqrMagnitude < 0.01f) cara = Vector3.forward;
            var g = new GameObject("Senal").transform; g.SetParent(p, false); g.position = pos; g.rotation = Quaternion.LookRotation(-cara.normalized);
            var po = GameObject.CreatePrimitive(PrimitiveType.Cylinder); po.name = "poste"; po.transform.SetParent(g, false); po.transform.localPosition = new Vector3(0, alto / 2, 0.03f); po.transform.localScale = new Vector3(0.07f, alto / 2, 0.07f); po.GetComponent<Renderer>().sharedMaterial = Poste;
            Object.DestroyImmediate(po.GetComponent<Collider>()); var bc = g.gameObject.AddComponent<BoxCollider>(); bc.center = new Vector3(0, alto / 2, 0); bc.size = new Vector3(0.1f, alto, 0.1f);
            return g;
        }
        static void Pare(Transform p, Terrain T, Vector3 pos, Vector3 cara)
        {
            var g = Senal(p, T, pos, cara); Poligono(g, 8, 0.4f, 22.5f, Blanco, new Vector3(0, 2.2f, 0)); Poligono(g, 8, 0.36f, 22.5f, Col("rojo", new Color(0.75f, 0.05f, 0.05f)), new Vector3(0, 2.2f, -0.005f));
            Obra.Texto(g, new Vector3(0, 2.2f, -0.012f), 0, "PARE", 0.045f, Color.white); g.gameObject.AddComponent<TEL.Pare>(); g.name = "PARE";
        }
        static void Velocidad(Transform p, Terrain T, Vector3 pos, Vector3 cara, int km)
        {
            var g = Senal(p, T, pos, cara); Poligono(g, 28, 0.32f, 0, Col("rojo", new Color(0.75f, 0.05f, 0.05f)), new Vector3(0, 2.2f, 0)); Poligono(g, 28, 0.26f, 0, Blanco, new Vector3(0, 2.2f, -0.005f));
            Obra.Texto(g, new Vector3(0, 2.2f, -0.012f), 0, km.ToString(), 0.05f, Color.black); g.name = "Velocidad_" + km;
        }
        static void Curva(Transform p, Terrain T, Vector3 pos, Vector3 cara, bool derecha)
        {
            var g = Senal(p, T, pos, cara); Poligono(g, 4, 0.42f, 45, Col("negro", new Color(0.08f, 0.08f, 0.08f)), new Vector3(0, 2.2f, 0)); Poligono(g, 4, 0.38f, 45, Col("amarillo", new Color(0.98f, 0.8f, 0.05f)), new Vector3(0, 2.2f, -0.005f));
            Obra.Texto(g, new Vector3(0, 2.26f, -0.012f), 0, derecha ? "»" : "«", 0.07f, Color.black); Obra.Texto(g, new Vector3(0, 2.05f, -0.012f), 0, "CURVA", 0.022f, Color.black); g.name = "Curva";
        }
        static void Mojon(Transform p, Terrain T, Vector3 pos, Vector3 cara, int k)
        {
            pos.y = T.SampleHeight(pos) + T.transform.position.y; var g = new GameObject("Mojon").transform; g.SetParent(p, false); g.position = pos; g.rotation = Quaternion.LookRotation(-cara);
            var c = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(c.GetComponent<Collider>()); c.transform.SetParent(g, false); c.transform.localPosition = new Vector3(0, 0.4f, 0); c.transform.localScale = new Vector3(0.25f, 0.8f, 0.12f); c.GetComponent<Renderer>().sharedMaterial = Blanco; Obra.Bloque(g, new Vector3(0, 0.4f, 0), new Vector3(0.25f, 0.8f, 0.12f));
            Obra.Texto(g, new Vector3(0, 0.55f, -0.065f), 0, "K" + k, 0.02f, Color.black);
            var f = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(f.GetComponent<Collider>()); f.transform.SetParent(g, false); f.transform.localPosition = new Vector3(0, 0.72f, -0.062f); f.transform.localScale = new Vector3(0.22f, 0.06f, 0.01f); f.GetComponent<Renderer>().sharedMaterial = Col("reflectivo", new Color(1f, 0.5f, 0.05f));
        }
        static void Bienvenidos(Transform p, Terrain T, Vector3 pos, Vector3 cara, string muni)
        {
            pos.y = T.SampleHeight(pos) + T.transform.position.y; var g = new GameObject("Bienvenidos").transform; g.SetParent(p, false); g.position = pos; g.rotation = Quaternion.LookRotation(-cara);
            foreach (var sx in new[] { -1.3f, 1.3f }) { var po = GameObject.CreatePrimitive(PrimitiveType.Cylinder); po.transform.SetParent(g, false); po.transform.localPosition = new Vector3(sx, 1.5f, 0.05f); po.transform.localScale = new Vector3(0.09f, 1.5f, 0.09f); po.GetComponent<Renderer>().sharedMaterial = Poste; }
            var pl = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(pl.GetComponent<Collider>()); pl.transform.SetParent(g, false); pl.transform.localPosition = new Vector3(0, 2.6f, 0); pl.transform.localScale = new Vector3(3.2f, 1.1f, 0.05f); pl.GetComponent<Renderer>().sharedMaterial = Col("verde_via", new Color(0.0f, 0.42f, 0.22f));
            Obra.Texto(g, new Vector3(0, 2.85f, -0.03f), 0, "Bienvenidos a", 0.035f, Color.white); Obra.Texto(g, new Vector3(0, 2.45f, -0.03f), 0, muni.ToUpperInvariant(), 0.055f, Color.white);
        }

        public static void Poner(Transform g, Terrain T, Vector3 caserio, bool urbano, string muni)
        {
            var s = new GameObject("Senales").transform; s.SetParent(g, false);
            if (urbano) { Semaforos(s, T); return; }
            foreach (var v in Vias.Lista)
            {
                int n = v.p.Count; if (n < 20) continue;
                Vector3 Dir(int i) { var d = v.p[Mathf.Min(n - 1, i + 3)] - v.p[Mathf.Max(0, i - 3)]; d.y = 0; return d.normalized; }
                Vector3 Lado(int i, int sentido) { var d = Dir(i) * sentido; return new Vector3(d.z, 0, -d.x); } // derecha del que va en ese sentido
                float DCas(int i) { var d = v.p[i] - caserio; d.y = 0; return d.magnitude; }
                float borde = v.ancho / 2 + 1.1f;
                if (v.pav)
                {
                    // mojones cada 100 m, al lado derecho
                    for (int i = 50, k = 1; i < n; i += 100, k++) if (!v.puente[i] && DCas(i) > 40) Mojon(s, T, v.p[i] + Lado(i, 1) * (borde + 0.4f), -Dir(i), k);
                    // bienvenida y límite de 30 al entrar al caserío; 60 al salir; en los dos sentidos
                    for (int i = 1; i < n; i++)
                    {
                        bool entra = DCas(i - 1) > 48 && DCas(i) <= 48, sale = DCas(i - 1) <= 48 && DCas(i) > 48;
                        if (entra) { Bienvenidos(s, T, v.p[i] + Lado(i, 1) * (borde + 2.2f), -Dir(i), muni); Velocidad(s, T, v.p[Mathf.Min(n - 1, i + 8)] + Lado(i, 1) * borde, -Dir(i), 30); }
                        if (sale) { Bienvenidos(s, T, v.p[i] + Lado(i, -1) * (borde + 2.2f), Dir(i), muni); Velocidad(s, T, v.p[Mathf.Max(0, i - 8)] + Lado(i, -1) * borde, Dir(i), 30); Velocidad(s, T, v.p[Mathf.Min(n - 1, i + 15)] + Lado(i, 1) * borde, -Dir(i), 60); }
                    }
                    // curvas cerradas: aviso 25 m antes, en cada sentido
                    int ultima = -100;
                    for (int i = 20; i < n - 20; i++)
                    {
                        if (i - ultima < 60 || DCas(i) < 50 || v.puente[i]) continue; float giro = Vector3.SignedAngle(Dir(i - 12), Dir(i + 12), Vector3.up);
                        if (Mathf.Abs(giro) < 38) continue; ultima = i;
                        int a = Mathf.Max(0, i - 25), b = Mathf.Min(n - 1, i + 25);
                        Curva(s, T, v.p[a] + Lado(a, 1) * borde, -Dir(a), giro > 0); Curva(s, T, v.p[b] + Lado(b, -1) * borde, Dir(b), giro < 0);
                    }
                }
                else
                {
                    // PARE donde la trocha llega al caserío (para el que viene del campamento hacia el pueblo)
                    for (int i = n - 1; i > 0; i--) if (DCas(i) > 36 && DCas(i - 1) <= 36) { Pare(s, T, v.p[i] + Lado(i, -1) * borde, Dir(i)); break; }
                }
            }
        }
        // semáforos en los cruces del centro de la ciudad; placas de "Calle" y "Carrera" en las esquinas
        static void Semaforos(Transform s, Terrain T)
        {
            float[] lineas = { -85, -51, -17, 17, 51, 85 }; var negro = Col("negro", new Color(0.08f, 0.08f, 0.08f)); var apag = Col("apagado", new Color(0.12f, 0.12f, 0.12f)); int numero = 0;
            for (int a = 0; a < lineas.Length; a++) for (int b = 0; b < lineas.Length; b++)
            {
                float cx = lineas[a], cz = lineas[b]; var centro = new Vector3(cx, 0, cz); centro.y = T.SampleHeight(centro) + T.transform.position.y;
                var g = new GameObject("Cruce").transform; g.SetParent(s, false); g.position = centro;
                // placa con el nombre de la calle y la carrera
                var esq = centro + new Vector3(4.6f, 0, -4.6f); var pl = Senal(g, T, esq, Vector3.forward, 2.6f); var r = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(r.GetComponent<Collider>()); r.transform.SetParent(pl, false); r.transform.localPosition = new Vector3(0, 2.6f, 0); r.transform.localScale = new Vector3(1.1f, 0.42f, 0.03f); r.GetComponent<Renderer>().sharedMaterial = Col("verde_via", new Color(0.0f, 0.42f, 0.22f));
                Obra.Texto(pl, new Vector3(0, 2.68f, -0.02f), 0, "Calle " + (10 + b * 5), 0.022f, Color.white); Obra.Texto(pl, new Vector3(0, 2.5f, -0.02f), 0, "Carrera " + (5 + a * 4), 0.022f, Color.white);
                if (Mathf.Abs(cx) > 52 || Mathf.Abs(cz) > 52) continue; // semáforos solo en el centro (16 cruces)
                var se = g.gameObject.AddComponent<Semaforo>(); se.desfase = (numero++ % 4) * 7.5f;
                // dos postes en esquinas opuestas; cada uno con una cabeza para cada sentido
                foreach (var (ex, ez) in new[] { (-4.6f, -4.6f), (4.6f, 4.6f) })
                {
                    var po = GameObject.CreatePrimitive(PrimitiveType.Cylinder); po.transform.SetParent(g, false); po.transform.localPosition = new Vector3(ex, 2.4f, ez); po.transform.localScale = new Vector3(0.14f, 2.4f, 0.14f); po.GetComponent<Renderer>().sharedMaterial = Poste;
                    // cabeza para los que van en z (norte-sur) y para los que van en x (oriente-occidente), mirando al tráfico que llega
                    foreach (bool ns in new[] { true, false })
                    {
                        Vector3 cara = ns ? new Vector3(0, 0, Mathf.Sign(ez)) * -1 : new Vector3(Mathf.Sign(ex), 0, 0) * -1; cara = -cara; // mira hacia afuera del cruce, donde vienen los carros
                        var cab = new GameObject(ns ? "CabezaNS" : "CabezaEW").transform; cab.SetParent(g, false); cab.localPosition = new Vector3(ex, 4.3f, ez) + (ns ? new Vector3(-Mathf.Sign(ex) * 0.0f, 0, 0) : Vector3.zero); cab.rotation = Quaternion.LookRotation(-cara);
                        var caja = GameObject.CreatePrimitive(PrimitiveType.Cube); Object.DestroyImmediate(caja.GetComponent<Collider>()); caja.transform.SetParent(cab, false); caja.transform.localScale = new Vector3(0.34f, 0.95f, 0.25f); caja.GetComponent<Renderer>().sharedMaterial = negro;
                        for (int k = 0; k < 3; k++)
                        {
                            var l = GameObject.CreatePrimitive(PrimitiveType.Sphere); Object.DestroyImmediate(l.GetComponent<Collider>()); l.transform.SetParent(cab, false); l.transform.localPosition = new Vector3(0, 0.3f - k * 0.3f, -0.12f); l.transform.localScale = new Vector3(0.22f, 0.22f, 0.1f);
                            var rr = l.GetComponent<Renderer>(); rr.sharedMaterial = apag;
                            (ns ? (k == 0 ? se.nsRojo : k == 1 ? se.nsAmarillo : se.nsVerde) : (k == 0 ? se.ewRojo : k == 1 ? se.ewAmarillo : se.ewVerde)).Add(rr);
                        }
                    }
                }
            }
        }
    }
}
