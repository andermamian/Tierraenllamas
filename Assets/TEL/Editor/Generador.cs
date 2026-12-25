// Paso 3: genera una escena por departamento (Assets/TEL/Escenas/<CÓDIGO>.unity) con terreno de 300 × 300 m:
// relieve según el bioma (selva, Pacífico, Andes, páramo, Llanos, Caribe, desierto, Eje Cafetero, isla, ciudad),
// ríos, quebradas, lagunas y mar; suelo con texturas reales mezcladas por pendiente, agua y caminos;
// miles de árboles y pasto; el caserío del municipio golpeado por el conflicto con su letrero y su placa de memoria;
// campamentos, bases y fincas; un lugar emblemático; cielo HDRI, sol, niebla, posprocesado y navegación para la IA.
using System.Collections.Generic;
using System.Linq;
using Unity.AI.Navigation;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;

namespace TEL.Editor
{
    public static class Generador
    {
        const float MITAD = 150, BASE = 12; // el terreno va de -150 a 150; BASE: metros bajo el nivel 0 para cavar ríos y mar
        class Bioma { public string id; public Color[] suelo; public Color cielo, niebla, pasto; public float densidad, colinas; public int arboles; public string[] tipos; public string agua; public bool palafitos, urbano; }
        class Sitio { public string tipo; public Vector3 pos; public float radio, altura; }

        [MenuItem("Tierra en Llamas/3. Generar los 33 departamentos", priority = 3)]
        public static void GenerarTodos()
        {
            Datos.Iniciar(); if (Datos.Guerrilla.Count == 0) { EditorUtility.DisplayDialog("Tierra en Llamas", "Primero ejecuta el paso 1 (Configurar proyecto).", "OK"); return; }
            if (!EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
            foreach (var g in AssetDatabase.FindAssets("arbol_ t:Prefab", new[] { Recursos.REAL + "/Prefabs" })) AssetDatabase.DeleteAsset(AssetDatabase.GUIDToAssetPath(g));
            try
            {
                int i = 0; foreach (var n in Datos.Guerrilla)
                {
                    if (EditorUtility.DisplayCancelableProgressBar("Generando departamentos", n.dept + " (" + (i + 1) + "/" + Datos.Guerrilla.Count + ")", i / (float)Datos.Guerrilla.Count)) break;
                    Generar(n); i++;
                }
            }
            finally { EditorUtility.ClearProgressBar(); }
            Configuracion.CrearMenu(); Configuracion.ActualizarBuild(); EditorSceneManager.OpenScene(Configuracion.ESCENAS + "/Menu.unity");
            EditorUtility.DisplayDialog("Tierra en Llamas", "Departamentos generados. Abre la escena Menu y pulsa Play.", "Listo");
        }
        [MenuItem("Tierra en Llamas/Regenerar un departamento...", priority = 4)]
        static void Uno()
        {
            Datos.Iniciar(); var menu = new GenericMenu();
            foreach (var n in Datos.Guerrilla) { var nn = n; menu.AddItem(new GUIContent(n.id + " " + n.dept), false, () => { Generar(nn); Configuracion.ActualizarBuild(); }); }
            menu.ShowAsContext();
        }

        static Bioma LeerBioma(string id)
        {
            var ta = AssetDatabase.LoadAssetAtPath<TextAsset>(Configuracion.RES + "/Datos/biomes.json"); var todo = ta ? Json.D(Json.G(Json.D(Json.Parse(ta.text)), "biomes")) : null;
            var d = Json.D(Json.G(todo, id)) ?? Json.D(Json.G(todo, "selva"));
            Color Hex(string h) { ColorUtility.TryParseHtmlString(h, out var c); return c; }
            Color Int(object o) { int v = (int)(double)o; return new Color(((v >> 16) & 255) / 255f, ((v >> 8) & 255) / 255f, (v & 255) / 255f); }
            var b = new Bioma { id = id, cielo = Hex(Json.S(d, "sky", "#9fc4a8")), niebla = Hex(Json.S(d, "fog", "#7d9c84")), pasto = Hex(Json.S(d, "grass", "#3e6a2a")), densidad = Json.F(d, "fogDensity", 0.012f), colinas = Json.F(d, "hills", 5), arboles = Json.I(d, "trees", 300), agua = Json.S(d, "water", "none"), palafitos = Json.B(d, "stilts"), urbano = Json.B(d, "urban") };
            b.suelo = Json.L(Json.G(d, "ground")).Select(Int).ToArray(); if (b.suelo.Length == 0) b.suelo = new[] { Color.gray };
            b.tipos = Json.L(Json.G(d, "treeKinds")).Select(x => x.ToString()).ToArray(); return b;
        }

        // ------------------------------------------------------------------ escena
        public static void Generar(Nivel n)
        {
            Obra.Limpiar(); var b = LeerBioma(n.bioma); var R = new System.Random(n.id.GetHashCode());
            string[] muni = Datos.Municipios.TryGetValue(n.id, out var mm) ? mm : new[] { n.capital, null };
            var esc = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
            var mundo = new GameObject("Mundo").transform;
            // trazado: río, sitios
            float fase = (float)R.NextDouble() * 6.28f, rioX = (float)(R.NextDouble() * 80 - 40);
            bool rio = b.agua == "rio" || b.agua == "quebrada" || n.landmark.StartsWith("rio") || n.landmark == "cano_cristales" || n.landmark.StartsWith("puente") || n.landmark == "viaducto";
            bool mar = b.agua == "mar" || n.landmark == "mar_siete_colores"; float anchoRio = b.agua == "quebrada" ? 7 : n.landmark == "rio_amazonas" ? 30 : 16;
            System.Func<float, float> RioX = z => rioX + Mathf.Sin(z * 0.017f + fase) * 32 + Mathf.Sin(z * 0.041f + fase * 2) * 9;
            float DistRio(Vector3 p) => rio ? Mathf.Abs(p.x - RioX(p.z)) : 999;
            var sitios = new List<Sitio>();
            Sitio Poner(string tipo, float radio, float minX, float maxX, float minZ, float maxZ)
            {
                for (int k = 0; k < 400; k++)
                {
                    var p = new Vector3(Mathf.Lerp(minX, maxX, (float)R.NextDouble()), 0, Mathf.Lerp(minZ, maxZ, (float)R.NextDouble()));
                    if (DistRio(p) < anchoRio / 2 + radio + 6) continue; if (mar && p.x > 80 - radio) continue;
                    if (sitios.Any(s => Vector3.Distance(s.pos, p) < s.radio + radio + 12)) continue;
                    var s2 = new Sitio { tipo = tipo, pos = p, radio = radio }; sitios.Add(s2); return s2;
                }
                var f = new Sitio { tipo = tipo, pos = new Vector3(minX, 0, minZ), radio = radio }; sitios.Add(f); return f;
            }
            var spawn = Poner("spawn", 10, -135, -115, -60, 60);
            var caserio = Poner("caserio", b.urbano ? 0 : 30, -40, 40, -50, 50);
            int nPuestos = 5; var puestos = new List<Sitio>();
            for (int i = 0; i < nPuestos; i++) { float a = i / (float)nPuestos * Mathf.PI * 2 + 0.6f; var c = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a)) * 85; puestos.Add(Poner("puesto", 17, c.x - 25, c.x + 25, c.z - 25, c.z + 25)); }
            var extr = Poner("extraccion", 10, mar ? 55 : 110, mar ? 75 : 135, -70, 70);
            if (n.landmark == "guatavita" || b.agua == "laguna") Poner("laguna", 26, -60, 60, -100, 100);
            // cultivos alrededor del caserío y de la finca
            if (!b.urbano) { for (int i = 0; i < 4; i++) { float a = i * 1.57f + 0.4f; var c = caserio.pos + new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a)) * 62; Poner("cultivo", 15, c.x - 12, c.x + 12, c.z - 12, c.z + 12); } var fi = puestos[3].pos; Poner("cultivo", 13, fi.x - 30, fi.x + 30, fi.z - 30, fi.z + 30); }
            // carreteras pavimentadas y trochas (se trazan antes del terreno para aplanarlo debajo)
            Vias.EscenaActual = n.id; Vias.Trazar(spawn.pos, caserio.pos, puestos.Select(q => q.pos).ToList(), 17, extr.pos, b.urbano, mar, R, MITAD);
            // terreno
            var terreno = Terreno(n, b, R, sitios, RioX, rio, anchoRio, mar);
            terreno.transform.SetParent(mundo, true); var T = terreno.GetComponent<Terrain>();
            float Alto(Vector3 p) => T.SampleHeight(p) + T.transform.position.y;
            foreach (var s in sitios) s.pos.y = Alto(s.pos);
            // agua
            if (rio || mar || sitios.Any(s => s.tipo == "laguna")) Agua(mundo, b, n, sitios, mar);
            // asentamientos
            var marcas = new GameObject("TEL_Marcadores").transform; void Marca(string nombre, Vector3 p, float rotY = 0) { var m = new GameObject(nombre).transform; m.SetParent(marcas, false); m.position = p + Vector3.up * 0.2f; m.rotation = Quaternion.Euler(0, rotY, 0); }
            Marca("Spawn", spawn.pos, Mathf.Atan2(-spawn.pos.x, -spawn.pos.z) * Mathf.Rad2Deg); Marca("Extraccion", extr.pos);
            var obras = new GameObject("Construcciones").transform;
            int intel = 0, rehen = 0, objetivo = 0;
            if (b.urbano) Ciudad(obras, R, caserio.pos, muni, n, Marca, ref intel, sitios);
            else Caserio(obras, R, caserio, muni, n, b, Marca, ref intel);
            Marca("Defender", caserio.pos);
            for (int i = 0; i < puestos.Count; i++)
            {
                var pu = puestos[i]; Marca("Puesto_" + i, pu.pos);
                List<Vector3> pts;
                if (i == 3 && !b.urbano) { var c = Obra.Casa(obras, pu.pos, (float)R.NextDouble() * 360, 9, 7, n.landmark == "finca_quemada" ? "quemada" : "pared", R); Obra.Cerca(obras, pu.pos + new Vector3(-12, 0, -12), pu.pos + new Vector3(12, 0, -12)); pts = new List<Vector3> { c.position + c.forward * 6 }; }
                else pts = Obra.Campamento(obras, pu.pos, R, !b.urbano && i % 2 == 0);
                foreach (var p in pts) { if (intel < 5) Marca("Intel_" + intel++, Suelo(T, p)); }
                Marca("Rehen_" + rehen++, Suelo(T, pu.pos + new Vector3(3, 0, -3))); Marca("Objetivo_" + objetivo++, Suelo(T, pu.pos + new Vector3(-6, 0, 5)));
                if (i == 0) Marca("Jefe", pu.pos);
            }
            Emblema(mundo, n, b, R, T, RioX, rio);
            Rocas(mundo, R, T, sitios, b);
            { int kc = 0; foreach (var s in sitios) if (s.tipo == "cultivo") { var cg = Obra.Grupo(obras, "Cultivo", s.pos); Obra.Cerco(cg, Vector3.zero, s.radio + 0.5f); Marca("Cultivo_" + kc++, s.pos); } }
            Montes(mundo, R, b, mar);
            Vias.Construir(mundo, T, (nm, q) => Marca(nm, q), -0.9f, caserio.pos, b.urbano, muni[0]);
            foreach (var c in obras.GetComponentsInChildren<Transform>()) if (c.parent == obras) Asentar(c, T);
            foreach (Transform grupo in obras) if (grupo.name.StartsWith("Ciudad_") || grupo.name.StartsWith("Caserio_")) foreach (Transform c in grupo) Asentar(c, T);
            Obra.Acomodar(obras, Alto); { int kb = 0; foreach (var q in obras.GetComponentsInChildren<Transform>().Where(x => x.name == "BotinPunto").ToArray()) { Marca("Botin_" + kb++, q.position); Object.DestroyImmediate(q.gameObject); } }
            // luz, cielo, posprocesado y ambiente
            var sol = new GameObject("Sol").AddComponent<Light>(); sol.type = LightType.Directional; sol.shadows = LightShadows.Soft; sol.shadowStrength = 0.9f; sol.transform.rotation = Quaternion.Euler(52, 35, 0); sol.intensity = 1.7f;
            var amb = new GameObject("Ambiente").AddComponent<Ambiente>(); amb.sol = sol; amb.niebla = b.niebla; amb.densidadNiebla = b.densidad * 0.55f;
            amb.cieloDia = Cielo("dia"); amb.cieloAtardecer = Cielo("atardecer"); amb.cieloNoche = Cielo("noche"); amb.cieloNublado = Cielo("nublado");
            if (!amb.cieloDia) amb.cieloDia = CieloRespaldo(b.cielo);
            var sonda = new GameObject("Reflejos").AddComponent<ReflectionProbe>(); sonda.transform.position = caserio.pos + Vector3.up * 3; sonda.size = new Vector3(300, 80, 300); sonda.mode = ReflectionProbeMode.Realtime; sonda.refreshMode = ReflectionProbeRefreshMode.ViaScripting; sonda.resolution = 128; amb.sonda = sonda;
            amb.Aplicar(n.hora, n.clima == "lluvia" || n.clima == "tormenta" ? "niebla" : n.clima); // la lluvia se crea al jugar
            var vol = new GameObject("Posprocesado").AddComponent<Volume>(); vol.isGlobal = true; vol.sharedProfile = Configuracion.Volumen(true);
            new GameObject("Mision").AddComponent<Mision>();
            // navegación para la IA
            var nav = new GameObject("Navegacion").AddComponent<NavMeshSurface>(); nav.collectObjects = CollectObjects.All; nav.useGeometry = UnityEngine.AI.NavMeshCollectGeometry.PhysicsColliders; nav.overrideVoxelSize = true; nav.voxelSize = 0.3f; nav.overrideTileSize = true; nav.tileSize = 128;
            // los soldados no caminan por el fondo del río, el mar ni las lagunas: cruzan por los puentes y los vados
            { void Hondo(Vector3 c, Vector3 t) { var v = new GameObject("AguaHonda").AddComponent<NavMeshModifierVolume>(); v.transform.position = c; v.center = Vector3.zero; v.size = t; v.area = 1; } if (rio || mar) Hondo(new Vector3(0, (mar ? -0.6f : -0.9f) - 7.1f, 0), new Vector3(MITAD * 2 + 20, 12, MITAD * 2 + 20)); foreach (var s in sitios) if (s.tipo == "laguna") Hondo(new Vector3(s.pos.x, s.altura - 3.7f, s.pos.z), new Vector3(s.radio * 1.7f, 4, s.radio * 1.7f)); }
            // la navegación de Unity no ve los árboles del terreno: los soldados caminaban a través de los troncos. Se pone un
            // estorbo por tronco solo mientras se calcula
            var troncos = new GameObject("TroncosNav").transform; { var td = T.terrainData; var pr = td.treePrototypes; var ori = T.transform.position;
                foreach (var ti in td.treeInstances) { var pf = pr[ti.prototypeIndex].prefab; var cc = pf ? pf.GetComponent<CapsuleCollider>() : null; if (!cc) continue; float ra = Mathf.Max(0.05f, cc.radius * ti.widthScale - 0.2f); var q = new GameObject("t").transform; q.SetParent(troncos, false); q.position = ori + Vector3.Scale(ti.position, td.size) + Vector3.up; Obra.Bloque(q, Vector3.zero, new Vector3(ra * 2, 3, ra * 2)); } }
            Physics.SyncTransforms(); nav.BuildNavMesh(); Object.DestroyImmediate(troncos.gameObject);
            string rutaNav = Configuracion.ESCENAS + "/" + n.id + "_Navegacion.asset"; AssetDatabase.DeleteAsset(rutaNav); if (nav.navMeshData) { AssetDatabase.CreateAsset(nav.navMeshData, rutaNav); }
            Configuracion.Carpeta(Configuracion.ESCENAS); EditorSceneManager.SaveScene(esc, Configuracion.ESCENAS + "/" + n.id + ".unity"); AssetDatabase.SaveAssets();
        }
        static Vector3 Suelo(Terrain T, Vector3 p) { p.y = T.SampleHeight(p) + T.transform.position.y; return p; }
        static void Asentar(Transform t, Terrain T) { var p = t.position; p.y = T.SampleHeight(p) + T.transform.position.y; t.position = p; }
        static Material Cielo(string n)
        {
            var m = AssetDatabase.LoadAssetAtPath<Material>(Recursos.CIELOS + "/Cielo_" + n + ".mat"); if (!m) return null;
            var s = Obra.SombreadorBueno("TEL/Cielo"); if (s && m.shader != s) { m.shader = s; EditorUtility.SetDirty(m); } // sin el bosque negro de la foto en el horizonte
            return m;
        }
        static Material CieloRespaldo(Color c)
        {
            var m = AssetDatabase.LoadAssetAtPath<Material>(Configuracion.CONF + "/Basicos/cielo_proc.mat"); if (m) return m;
            Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); m = new Material(Shader.Find("Skybox/Procedural")); m.SetColor("_SkyTint", c); m.SetFloat("_AtmosphereThickness", 1.1f); AssetDatabase.CreateAsset(m, Configuracion.CONF + "/Basicos/cielo_proc.mat"); return m;
        }

        // ------------------------------------------------------------------ terreno
        static float Ruido(float x, float z, int oct, float esc, float off)
        {
            float a = 1, f = esc, s = 0, t = 0; for (int i = 0; i < oct; i++) { s += (Mathf.PerlinNoise(x * f + off + i * 17.3f, z * f + off - i * 9.1f) * 2 - 1) * a; t += a; a *= 0.5f; f *= 2.1f; }
            return s / t;
        }
        static GameObject Terreno(Nivel n, Bioma b, System.Random R, List<Sitio> sitios, System.Func<float, float> RioX, bool rio, float anchoRio, bool mar)
        {
            int res = 513; float tam = MITAD * 2; float amp = Mathf.Clamp(b.colinas * 2.2f, 2, 55); float altoMax = BASE + amp * 2.4f + 25;
            var td = new TerrainData { heightmapResolution = res }; td.size = new Vector3(tam, altoMax, tam);
            float off = (float)R.NextDouble() * 1000; var h = new float[res, res];
            bool canon = n.landmark == "chicamocha", tatacoa = n.landmark == "tatacoa";
            // altura de cada sitio (antes de aplanar)
            float H0(float x, float z)
            {
                float y = (Ruido(x, z, 5, 0.006f, off) + 1) * 0.5f * amp * 1.4f + 0.6f + Ruido(x, z, 3, 0.03f, off + 50) * amp * 0.08f;
                if (b.colinas > 10) y += Mathf.Abs(Ruido(x, z, 4, 0.004f, off + 99)) * amp * 0.8f; // crestas andinas
                float borde = Mathf.Max(Mathf.Abs(x), Mathf.Abs(z)); y += Mathf.SmoothStep(0, 1, (borde - 120) / 30) * (b.colinas > 3 ? 18 : 6); // cerros al borde: cierran el mapa
                if (rio) { float d = Mathf.Abs(x - RioX(z)); float valle = anchoRio * (b.colinas > 10 ? 4 : 2.5f); y = Mathf.Lerp(0.5f, y, Mathf.SmoothStep(0, 1, d / valle)); if (d < anchoRio / 2 + 3) y -= (b.agua == "quebrada" ? 1.6f : 3.5f) * (1 - Mathf.Clamp01((d - anchoRio / 2) / 3)); if (b.agua != "quebrada" && d < anchoRio / 2) y -= 1.6f * (1 - d * d / (anchoRio * anchoRio / 4)); } // más hondo en el centro: se puede nadar y bucear
                if (mar) y -= Mathf.SmoothStep(0, 1, (x - 70) / 45) * 16;
                if (canon) { float d = Mathf.Abs(z - 110 - Mathf.Sin(x * 0.02f) * 10); if (d < 25) y -= (1 - d / 25) * 28; }
                if (tatacoa) y += Mathf.Max(0, Ruido(x, z, 2, 0.08f, off + 7)) * 4;
                return y;
            }
            foreach (var s in sitios) s.altura = Mathf.Max(H0(s.pos.x, s.pos.z), rio || mar ? 0.8f : -BASE + 1);
            float H(float x, float z)
            {
                float y = H0(x, z);
                foreach (var s in sitios)
                {
                    float d = Vector2.Distance(new Vector2(x, z), new Vector2(s.pos.x, s.pos.z)); float r = s.radio + 8;
                    if (s.tipo == "cultivo") continue; // los cultivos siguen el terreno
                    if (s.tipo == "laguna") { if (d < r) { float bowl = s.altura - 3.5f * (1 - d * d / (s.radio * s.radio)); y = Mathf.Lerp(y, d < s.radio ? bowl : s.altura, 1 - Mathf.SmoothStep(0, 1, (d - s.radio) / 8)); } continue; }
                    if (d < r) y = Mathf.Lerp(s.altura, y, Mathf.SmoothStep(0, 1, (d - s.radio * 0.8f) / (r - s.radio * 0.8f)));
                }
                return y;
            }
            for (int i = 0; i < res; i++) for (int j = 0; j < res; j++) { float x = j / (float)(res - 1) * tam - MITAD, z = i / (float)(res - 1) * tam - MITAD; h[i, j] = Mathf.Clamp01((H(x, z) + BASE) / altoMax); }
            Vias.Aplanar(h, res, tam, altoMax, BASE, H, (x, z) => rio && Mathf.Abs(x - RioX(z)) < anchoRio / 2 + 4);
            td.SetHeights(0, 0, h);
            // capas de suelo
            string baseC = b.id == "selva" || b.id == "pacifico" ? "suelo_selva" : b.id == "caribe" || b.id == "isla" ? "arena" : b.id == "desierto" ? (tatacoa ? "tierra_roja" : "arena") : "pasto";
            string segunda = b.id == "llanos" || b.id == "desierto" ? "tierra_roja" : b.id == "selva" || b.id == "pacifico" ? "barro" : b.id == "paramo" ? "roca" : "suelo_selva";
            var nombres = new[] { baseC, segunda, "roca", "barro", b.urbano ? "asfalto" : "tierra_roja", mar ? "arena" : "barro", "asfalto" };
            var capas = new TerrainLayer[nombres.Length]; for (int k = 0; k < nombres.Length; k++) { var cr = Recursos.Capa(nombres[k]); capas[k] = cr ? cr : CapaRespaldo(nombres[k], b, k); }
            // quitar repetidas
            var unicas = capas.Distinct().ToList(); td.terrainLayers = unicas.ToArray(); int Idx(int k) => unicas.IndexOf(capas[k]);
            int ar = 256; td.alphamapResolution = ar; var al = new float[ar, ar, unicas.Count];
            for (int i = 0; i < ar; i++) for (int j = 0; j < ar; j++)
            {
                float x = j / (float)(ar - 1) * tam - MITAD, z = i / (float)(ar - 1) * tam - MITAD; float nx = (float)j / (ar - 1), nz = (float)i / (ar - 1);
                float pend = td.GetSteepness(nx, nz), alt = td.GetInterpolatedHeight(nx, nz) - BASE;
                var w = new float[nombres.Length];
                w[0] = 1; w[1] = Mathf.Clamp01(Ruido(x, z, 3, 0.02f, off + 3) * 2.2f + 0.1f);
                w[2] = Mathf.SmoothStep(0, 1, (pend - 24) / 14) * 3; if (b.id == "paramo" || b.colinas > 15) w[2] += Mathf.SmoothStep(0, 1, (alt - amp * 0.9f) / 10);
                if (rio) { float d = Mathf.Abs(x - RioX(z)); w[3] = Mathf.Clamp01(1 - (d - anchoRio / 2) / 6) * 3; }
                if (mar) w[5] = Mathf.Clamp01((x - 60) / 15) * 3;
                // carreteras (asfalto con berma de tierra) y trochas
                float camino = 0; byte tv = Vias.En(x, z, out float dv, out float av);
                if (tv == 2) { if (dv < av / 2 + 0.4f) w[6] = 40; else camino = Mathf.Clamp01(1 - (dv - av / 2 - 0.4f) / 1.6f) * (b.urbano ? 0 : 1); }
                else if (tv == 1) camino = Mathf.Clamp01(1 - (dv - av / 2) / 1.8f) * 2.5f;
                foreach (var s in sitios) { float d = Vector2.Distance(new Vector2(x, z), new Vector2(s.pos.x, s.pos.z)); if (s.tipo == "cultivo") { if (d < s.radio) w[3] = Mathf.Max(w[3], 2.5f * (0.6f + 0.4f * Mathf.Abs(Mathf.Sin(x * 2f)))); continue; } if (d < s.radio * 0.85f && s.tipo != "laguna") camino = Mathf.Max(camino, 0.7f * (1 - d / s.radio)); }
                w[4] = camino * 4;
                for (int k = 0; k < unicas.Count; k++) al[i, j, k] = 0;
                float tot = 0; for (int k = 0; k < w.Length; k++) tot += w[k];
                for (int k = 0; k < w.Length; k++) al[i, j, Idx(k)] += w[k] / tot;
            }
            td.SetAlphamaps(0, 0, al);
            // árboles: modelos escaneados + árboles propios del bioma
            var protos = new List<GameObject>(); var reales = Recursos.Modelos("arbol"); var plantas = Recursos.Modelos("planta");
            bool tropical = b.id == "selva" || b.id == "pacifico" || b.id == "cafetero" || b.id == "andes";
            // los árboles escaneados de Poly Haven tienen cientos de miles de polígonos: no sirven para miles de árboles del terreno
            int reales0 = protos.Count; foreach (var t in b.tipos.Distinct()) protos.Add(Obra.Arbol(t)); if (n.landmark == "cocora") protos.Add(Obra.Arbol("palma_cera"));
            string[] cultivos = b.id == "selva" || b.id == "pacifico" ? new[] { "platano", "coca", "arbusto" } : b.id == "andes" || b.id == "cafetero" ? new[] { "cafeto", "platano", "maiz" } : b.id == "paramo" ? new[] { "papa", "papa", "maiz" } : b.id == "desierto" ? new[] { "maiz", "trupillo" } : new[] { "platano", "maiz", "arbusto" };
            int cult0 = protos.Count; foreach (var c in cultivos.Distinct()) protos.Add(Obra.Arbol(c));
            // sotobosque: helechos, heliconias, bromelias, arbustos y matas de flores según la región
            string[] soto = b.id == "selva" || b.id == "pacifico" ? new[] { "helecho", "heliconia", "bromelia", "arbusto", "helecho_arbol" } : b.id == "andes" || b.id == "cafetero" ? new[] { "helecho", "flores", "arbusto", "helecho_arbol" }
                : b.id == "paramo" ? new[] { "flores", "arbusto" } : b.id == "desierto" ? new[] { "arbusto" } : b.urbano ? new[] { "flores" } : new[] { "arbusto", "flores" };
            int soto0 = protos.Count; foreach (var c in soto) protos.Add(Obra.Arbol(c));
            td.treePrototypes = protos.Select(p => new TreePrototype { prefab = p }).ToArray();
            var arboles = new List<TreeInstance>(); int total = Mathf.RoundToInt(b.arboles * (b.urbano ? 1.5f : 3.5f));
            for (int k = 0; k < total * 3 && arboles.Count < total; k++)
            {
                float x = (float)R.NextDouble() * tam - MITAD, z = (float)R.NextDouble() * tam - MITAD;
                if (Ruido(x, z, 2, 0.012f, off + 21) < -0.35f) continue; // claros
                if (sitios.Any(s => Vector2.Distance(new Vector2(x, z), new Vector2(s.pos.x, s.pos.z)) < s.radio + 3)) continue;
                if (rio && Mathf.Abs(x - RioX(z)) < anchoRio / 2 + 1.5f) continue; if (mar && x > 85) continue;
                float y = td.GetInterpolatedHeight((x + MITAD) / tam, (z + MITAD) / tam); if (y - BASE < 0.4f && (rio || mar)) continue;
                if (!Vias.Libre(x, z, 5.5f)) continue; // la copa no puede tapar la vía
                int proto = reales0 + R.Next(Mathf.Max(1, cult0 - reales0));
                float esc = (0.75f + (float)R.NextDouble() * 0.6f) * 0.87f; // un poco más pequeños
                arboles.Add(new TreeInstance { prototypeIndex = proto, position = new Vector3((x + MITAD) / tam, 0, (z + MITAD) / tam), widthScale = esc, heightScale = esc * (0.9f + (float)R.NextDouble() * 0.25f), rotation = (float)R.NextDouble() * 6.28f, color = Color.Lerp(Color.white, new Color(0.85f, 0.9f, 0.75f), (float)R.NextDouble()), lightmapColor = Color.white });
            }
            int nc = 0;
            foreach (var s in sitios)
            {
                if (s.tipo != "cultivo") continue; string cul = cultivos[nc++ % cultivos.Length]; int idx = protos.IndexOf(Obra.Arbol(cul)); float paso = cul == "platano" ? 3.2f : cul == "cafeto" ? 1.8f : 1.3f;
                for (float dx = -s.radio + 1; dx < s.radio - 1; dx += paso) for (float dz = -s.radio + 1; dz < s.radio - 1; dz += paso * 0.8f)
                {
                    float x = s.pos.x + dx + (float)R.NextDouble() * 0.3f, z = s.pos.z + dz + (float)R.NextDouble() * 0.3f; float e = (0.85f + (float)R.NextDouble() * 0.3f) * 0.92f;
                    if (!Vias.Libre(x, z, cul == "platano" || cul == "guadua" ? 3f : 1.5f)) continue; // nada de matas sobre la carretera
                    arboles.Add(new TreeInstance { prototypeIndex = idx, position = new Vector3((x + MITAD) / tam, 0, (z + MITAD) / tam), widthScale = e, heightScale = e, rotation = (float)R.NextDouble() * 6.28f, color = Color.white, lightmapColor = Color.white });
                }
            }
            // sotobosque: más denso bajo los árboles y en el borde del monte, nunca sobre caminos ni casas
            int nsoto = Mathf.RoundToInt(total * (b.urbano ? 0.06f : b.id == "desierto" ? 0.12f : b.id == "selva" || b.id == "pacifico" ? 0.5f : 0.32f)); // moderado: cada mata es un objeto que la gráfica dibuja
            for (int k = 0, puestos2 = 0; k < nsoto * 4 && puestos2 < nsoto; k++)
            {
                float x = (float)R.NextDouble() * tam - MITAD, z = (float)R.NextDouble() * tam - MITAD;
                if (Ruido(x, z, 2, 0.012f, off + 21) < -0.45f) continue;
                if (sitios.Any(s => Vector2.Distance(new Vector2(x, z), new Vector2(s.pos.x, s.pos.z)) < s.radio + (b.urbano ? 0.5f : 2))) continue;
                if (rio && Mathf.Abs(x - RioX(z)) < anchoRio / 2 + 0.5f) continue; if (mar && x > 86) continue;
                float y = td.GetInterpolatedHeight((x + MITAD) / tam, (z + MITAD) / tam); if (y - BASE < 0.3f && (rio || mar)) continue;
                if (!Vias.Libre(x, z, 2.5f)) continue;
                int cual = R.Next(soto.Length); if (soto[cual] == "helecho_arbol" && R.NextDouble() < 0.6) cual = 0; // pocos helechos arborescentes
                float esc = 0.7f + (float)R.NextDouble() * 0.6f; puestos2++;
                arboles.Add(new TreeInstance { prototypeIndex = soto0 + cual, position = new Vector3((x + MITAD) / tam, 0, (z + MITAD) / tam), widthScale = esc, heightScale = esc, rotation = (float)R.NextDouble() * 6.28f, color = Color.Lerp(Color.white, new Color(0.85f, 0.92f, 0.8f), (float)R.NextDouble()), lightmapColor = Color.white });
            }
            td.SetTreeInstances(arboles.ToArray(), true);
            // pasto
            td.SetDetailResolution(256, 32);
            var pasto = new DetailPrototype { prototypeTexture = Obra.Pasto(), renderMode = DetailRenderMode.GrassBillboard, healthyColor = b.pasto * 1.15f, dryColor = Color.Lerp(b.pasto, new Color(0.65f, 0.55f, 0.3f), 0.5f), minWidth = 0.4f, maxWidth = 0.8f, minHeight = b.id == "llanos" ? 0.6f : 0.3f, maxHeight = b.id == "llanos" ? 1.2f : 0.8f, noiseSpread = 0.3f, useInstancing = false };
            td.detailPrototypes = new[] { pasto };
            float dens = b.urbano ? 0.15f : b.id == "desierto" ? 0.2f : b.id == "paramo" ? 0.7f : 1f;
            var det = new int[256, 256];
            for (int i = 0; i < 256; i++) for (int j = 0; j < 256; j++)
            {
                float a = al[Mathf.Min(i, ar - 1), Mathf.Min(j, ar - 1), Idx(0)] + al[Mathf.Min(i, ar - 1), Mathf.Min(j, ar - 1), Idx(1)] * 0.6f;
                float rr = (float)R.NextDouble(); det[i, j] = a > 0.35f && rr < dens ? Mathf.Clamp(Mathf.RoundToInt(a * 4 * dens * (0.5f + rr)), 0, 4) : 0;
            }
            td.SetDetailLayer(0, 0, 0, det);
            td.wavingGrassAmount = 0.35f; td.wavingGrassSpeed = 0.4f; td.wavingGrassStrength = 0.5f; td.wavingGrassTint = Color.white;
            Configuracion.Carpeta(Configuracion.ESCENAS); string ruta = Configuracion.ESCENAS + "/" + n.id + "_Terreno.asset"; AssetDatabase.DeleteAsset(ruta); AssetDatabase.CreateAsset(td, ruta);
            var go = Terrain.CreateTerrainGameObject(td); go.name = "Terreno"; go.transform.position = new Vector3(-MITAD, -BASE, -MITAD);
            var T = go.GetComponent<Terrain>(); T.drawInstanced = true; T.heightmapPixelError = 4; T.basemapDistance = 180; T.treeDistance = 320; T.treeBillboardDistance = 120; T.treeCrossFadeLength = 20; T.treeMaximumFullLODCount = 150; T.detailObjectDistance = 60; T.detailObjectDensity = 1;
            T.shadowCastingMode = ShadowCastingMode.On;
            GameObjectUtility.SetStaticEditorFlags(go, StaticEditorFlags.ContributeGI);
            return go;
        }
        static float Linea(float x, float z, Vector3 a, Vector3 b, float ancho)
        {
            Vector2 p = new Vector2(x, z), A = new Vector2(a.x, a.z), B = new Vector2(b.x, b.z); Vector2 ab = B - A; float t = Mathf.Clamp01(Vector2.Dot(p - A, ab) / Mathf.Max(0.01f, ab.sqrMagnitude));
            // las trochas serpentean un poco
            Vector2 q = A + ab * t + new Vector2(-ab.y, ab.x).normalized * Mathf.Sin(t * 9 + a.x) * 4; float d = Vector2.Distance(p, q); return Mathf.Clamp01(1 - (d - ancho * 0.5f) / 1.5f);
        }
        static TerrainLayer CapaRespaldo(string nombre, Bioma b, int k)
        {
            string p = Configuracion.CONF + "/Basicos/capa_" + nombre + "_" + b.id + ".terrainlayer"; var c = AssetDatabase.LoadAssetAtPath<TerrainLayer>(p); if (c) return c;
            Color col = nombre == "roca" ? new Color(0.45f, 0.44f, 0.42f) : nombre == "barro" ? new Color(0.3f, 0.23f, 0.15f) : nombre == "arena" ? new Color(0.82f, 0.74f, 0.56f) : nombre == "asfalto" ? new Color(0.22f, 0.22f, 0.23f) : nombre == "tierra_roja" ? new Color(0.55f, 0.3f, 0.18f) : b.suelo[k % b.suelo.Length];
            int s = 256; var t = new Texture2D(s, s); var px = new Color[s * s]; for (int y = 0; y < s; y++) for (int x = 0; x < s; x++) { float v = Mathf.PerlinNoise(x * 0.05f, y * 0.05f) * 0.5f + Mathf.PerlinNoise(x * 0.2f, y * 0.2f) * 0.3f + 0.6f; px[y * s + x] = col * v; px[y * s + x].a = 1; }
            t.SetPixels(px); t.Apply(); Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); string tp = Configuracion.CONF + "/Basicos/suelo_" + nombre + "_" + b.id + ".png";
            System.IO.File.WriteAllBytes(System.IO.Path.Combine(System.IO.Path.GetDirectoryName(Application.dataPath), tp), t.EncodeToPNG()); AssetDatabase.ImportAsset(tp);
            c = new TerrainLayer { diffuseTexture = AssetDatabase.LoadAssetAtPath<Texture2D>(tp), tileSize = new Vector2(6, 6) }; AssetDatabase.CreateAsset(c, p); return c;
        }
        static void Agua(Transform p, Bioma b, Nivel n, List<Sitio> sitios, bool mar)
        {
            var m = AssetDatabase.LoadAssetAtPath<Material>(Configuracion.CONF + "/Basicos/agua_" + n.id + ".mat");
            if (!m)
            {
                Configuracion.Carpeta(Configuracion.CONF + "/Basicos"); m = new Material(Shader.Find("Universal Render Pipeline/Lit"));
                Color c = n.landmark == "mar_siete_colores" ? new Color(0.1f, 0.6f, 0.62f, 0.75f) : mar ? new Color(0.1f, 0.35f, 0.45f, 0.8f) : n.landmark == "cano_cristales" ? new Color(0.45f, 0.12f, 0.12f, 0.65f) : b.id == "selva" || b.id == "pacifico" ? new Color(0.3f, 0.24f, 0.14f, 0.88f) : new Color(0.12f, 0.22f, 0.2f, 0.8f);
                m.SetColor("_BaseColor", c); m.SetFloat("_Smoothness", 0.93f); m.SetFloat("_Surface", 1); m.SetFloat("_Blend", 0); m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha); m.SetInt("_DstBlend", (int)BlendMode.OneMinusSrcAlpha); m.SetInt("_ZWrite", 0); m.renderQueue = 3000; m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
                var nm = AssetDatabase.LoadAssetAtPath<Texture2D>(Recursos.TEX + "/arena/arena_normal.jpg"); if (nm) { m.SetTexture("_BumpMap", nm); m.SetFloat("_BumpScale", 0.25f); m.EnableKeyword("_NORMALMAP"); m.SetTextureScale("_BaseMap", Vector2.one * 20); }
                AssetDatabase.CreateAsset(m, Configuracion.CONF + "/Basicos/agua_" + n.id + ".mat");
            }
            var shA = Obra.SombreadorBueno("TEL/Agua"); if (shA && m.shader != shA) { var cA = m.GetColor("_BaseColor"); m.shader = shA; m.SetColor("_BaseColor", cA); m.SetFloat("_Olas", mar ? 0.42f : 0.28f); m.SetVector("_Corriente", mar ? new Vector4(0.03f, 0.03f, 0, 0) : new Vector4(0.012f, 0.06f, 0, 0)); m.renderQueue = -1; EditorUtility.SetDirty(m); } // olas, reflejo del cielo y brillo del sol
            float y = mar ? -0.6f : -0.9f;
            var w = GameObject.CreatePrimitive(PrimitiveType.Plane); w.name = "Agua"; Object.DestroyImmediate(w.GetComponent<Collider>()); w.transform.SetParent(p, false); w.transform.position = new Vector3(0, y, 0); w.transform.localScale = new Vector3(mar ? 80 : 30, 1, mar ? 80 : 30); w.GetComponent<Renderer>().sharedMaterial = m; w.GetComponent<Renderer>().shadowCastingMode = ShadowCastingMode.Off;
            foreach (var s in sitios) if (s.tipo == "laguna") { var l = GameObject.CreatePrimitive(PrimitiveType.Cylinder); l.name = "Laguna"; Object.DestroyImmediate(l.GetComponent<Collider>()); l.transform.SetParent(p, false); l.transform.position = new Vector3(s.pos.x, s.altura - 0.6f, s.pos.z); l.transform.localScale = new Vector3(s.radio * 2, 0.01f, s.radio * 2); l.GetComponent<Renderer>().sharedMaterial = m; }
        }

        // ------------------------------------------------------------------ asentamientos
        delegate void MarcaFn(string n, Vector3 p, float r = 0);
        static void Caserio(Transform p, System.Random R, Sitio s, string[] muni, Nivel n, Bioma b, MarcaFn Marca, ref int intel)
        {
            var g = Obra.Grupo(p, "Caserio_" + muni[0], s.pos);
            bool maloca = n.id == "AMA" || n.id == "VAU" || n.id == "GUA" || n.id == "CAQ";
            // plaza con kiosco, placa de memoria y la iglesia
            if (!b.palafitos) { Obra.Caja(g, new Vector3(0, 0.05f, 0), new Vector3(18, 0.1f, 18), Obra.Real("pared", new Color(0.7f, 0.68f, 0.62f)), 0, true); }
            var placa = new Vector3(0, 0, -3); foreach (var esq in new[] { new Vector3(6, 0, -6), new Vector3(-6, 0, -6), new Vector3(6, 0, 6), new Vector3(-6, 0, 6) }) if (Vias.Cerca(s.pos + placa, 2.5f)) placa = esq;
            Obra.Placa(g, placa, 0, muni.Length > 1 ? muni[1] : null);
            if (!b.palafitos) Obra.Iglesia(g, new Vector3(0, 0, 18), 180);
            if ((n.landmark == "escuela_palafito" || R.NextDouble() < 0.7) && !Vias.Cerca(s.pos + new Vector3(-17, 0, 0), 5)) Obra.Escuela(g, new Vector3(-17, 0, 0), 90, muni[0]);
            var lp = s.pos + new Vector3(0, 0, -s.radio - 4); for (int k = 0; k < 6 && Vias.Cerca(lp, 2.5f); k++) lp += Vector3.right * 6;
            Obra.Letrero(p, lp, 0, muni[0], n.dept);
            int casas = 14; for (int i = 0; i < casas; i++)
            {
                float a = i / (float)casas * Mathf.PI * 2 + (float)R.NextDouble() * 0.2f; float r = 15 + (float)R.NextDouble() * 9; var c = new Vector3(Mathf.Cos(a) * r, 0, Mathf.Sin(a) * r);
                if (Mathf.Abs(c.x) < 8 && c.z > 10) continue; if (c.x < -12 && Mathf.Abs(c.z) < 9) continue; if (Vias.Cerca(s.pos + c, 4.5f)) continue;
                float rot = -a * Mathf.Rad2Deg - 90;
                if (maloca && i % 4 == 0) Obra.Maloca(g, c, 5);
                else if (!b.palafitos && (b.id == "selva" || b.id == "llanos" || b.id == "caribe" || b.id == "pacifico") && i % 4 == 2) Obra.Choza(g, c, rot, 5, 4, R);
                else Obra.Casa(g, c, rot, 6 + (float)R.NextDouble() * 3, 5 + (float)R.NextDouble() * 2, b.palafitos ? "palafito" : n.landmark == "finca_quemada" && i % 5 == 0 ? "quemada" : R.NextDouble() < 0.4 ? "ladrillo" : R.NextDouble() < 0.7 ? "pared" : "madera", R);
                if (i % 3 == 0) Marca("Caserio_" + i, s.pos + c * 0.75f);
                if (i % 5 == 1 && intel < 2) Marca("Intel_" + intel++, s.pos + c * 0.82f);
            }
        }
        static void Ciudad(Transform p, System.Random R, Vector3 centro, string[] muni, Nivel n, MarcaFn Marca, ref int intel, List<Sitio> sitios)
        {
            var g = Obra.Grupo(p, "Ciudad_" + muni[0], Vector3.zero); var acera = Obra.Real("pared", new Color(0.6f, 0.6f, 0.58f));
            for (int bx = -3; bx <= 3; bx++) for (int bz = -3; bz <= 3; bz++)
            {
                var c = new Vector3(bx * 34, 0, bz * 34); if (Vector3.Distance(c, centro) < 20) { Obra.Placa(g, c + new Vector3(0, 0, -4), 0, muni.Length > 1 ? muni[1] : null); Obra.Iglesia(g, c + new Vector3(0, 0, 10), 180); Marca("Caserio_c", c); continue; }
                if (Mathf.Abs(c.x) > 110 || Mathf.Abs(c.z) > 110) continue;
                if (sitios.Any(st => st.tipo != "caserio" && Vector2.Distance(new Vector2(st.pos.x, st.pos.z), new Vector2(c.x, c.z)) < st.radio + 18)) continue;
                Obra.Caja(g, c + new Vector3(0, 0.1f, 0), new Vector3(26, 0.2f, 26), acera);
                for (int k = 0; k < 4; k++)
                {
                    var off = new Vector3((k % 2 == 0 ? -1 : 1) * 6.5f, 0, (k < 2 ? -1 : 1) * 6.5f); int pisos = 1 + R.Next(n.id == "DC" || n.id == "ANT" ? 7 : 4);
                    Obra.Edificio(g, c + off, k < 2 ? 180 : 0, 11, 11, pisos, R);
                }
                // (los carros de verdad andan por las calles: Trafico.cs)
                if (R.NextDouble() < 0.35) { var poste = Obra.Cil(g, c + new Vector3(13.5f, 0, 13.5f), 0.08f, 6, Obra.Basico("hierro", Color.black, 0.5f, 1)); var l = new GameObject("farol").AddComponent<Light>(); l.transform.SetParent(g, false); l.transform.position = c + new Vector3(13.5f, 5.8f, 13.5f); l.type = LightType.Point; l.range = 14; l.intensity = 1.3f; l.color = new Color(1, 0.78f, 0.5f); l.shadows = LightShadows.None; }
                if (intel < 2 && R.NextDouble() < 0.2) Marca("Intel_" + intel++, c + new Vector3(0, 0, 13));
            }
            Obra.Letrero(g, centro + new Vector3(0, 0, -16), 0, muni[0], n.dept);
        }
        // ------------------------------------------------------------------ lugares emblemáticos
        static void Emblema(Transform p, Nivel n, Bioma b, System.Random R, Terrain T, System.Func<float, float> RioX, bool rio)
        {
            var g = Obra.Grupo(p, "Emblema_" + n.landmark, Vector3.zero); var roca = Obra.Real("roca", new Color(0.45f, 0.44f, 0.42f)); var nieve = Obra.Basico("nieve", new Color(0.95f, 0.96f, 1f), 0.35f);
            void Monte(Vector3 c, float r, float alto, bool conNieve)
            {
                Obra.Esfera(g, c, new Vector3(r * 2, alto * 2, r * 2), roca); if (conNieve) Obra.Esfera(g, c + Vector3.up * alto * 0.62f, new Vector3(r * 0.95f, alto * 0.8f, r * 0.95f), nieve);
            }
            switch (n.landmark)
            {
                case "volcan": case "nevado": case "sierra_nevada": Monte(new Vector3(60, -20, 330), 160, 140, true); Monte(new Vector3(-180, -20, 300), 110, 90, n.landmark != "volcan"); break;
                case "monserrate": Monte(new Vector3(0, -10, 260), 90, 90, false); Obra.Iglesia(g, new Vector3(0, 78, 250), 180); break;
                case "cerros_mavecure": for (int i = 0; i < 3; i++) Obra.Esfera(g, new Vector3(-60 + i * 70, 0, 240 + i * 20), new Vector3(70, 150 + i * 30, 70), Obra.Basico("roca_oscura", new Color(0.22f, 0.2f, 0.18f), 0.3f)); break;
                case "murallas": case "ciudad_blanca": for (int i = 0; i < 9; i++) Obra.Caja(g, Suelo(T, new Vector3(-100 + i * 24, 0, 130)) + Vector3.up * 3, new Vector3(22, 6, 5), Obra.Basico("muralla", new Color(0.75f, 0.7f, 0.58f), 0.1f)); break;
                case "molinos": for (int i = 0; i < 4; i++) { var c = Suelo(T, new Vector3(-90 + i * 55, 0, 125)); Obra.Cil(g, c, 1.2f, 40, Obra.Basico("molino", Color.white, 0.5f)); var rotor = Obra.Grupo(g, "Rotor", c + new Vector3(0, 40, -1.5f)); for (int k = 0; k < 3; k++) Obra.Caja(rotor, Quaternion.Euler(0, 0, k * 120) * new Vector3(0, 9, 0), new Vector3(1.2f, 18, 0.3f), Obra.Basico("molino", Color.white), 0, false, 0, k * 120); var gi = rotor.gameObject.AddComponent<Giro>(); gi.eje = Vector3.forward; gi.grados = 35 + i * 4; } break;
                case "pozos": for (int i = 0; i < 4; i++) { var c = Suelo(T, new Vector3(-60 + i * 40, 0, -120)); Obra.Caja(g, c + Vector3.up * 2, new Vector3(1, 4, 1), Obra.Basico("pozo", new Color(0.3f, 0.3f, 0.32f), 0.4f, 0.8f)); var brazo = Obra.Grupo(g, "Balancin", c + Vector3.up * 4.2f); Obra.Caja(brazo, Vector3.zero, new Vector3(0.6f, 0.6f, 8), Obra.Basico("pozo_am", new Color(0.85f, 0.65f, 0.1f), 0.4f, 0.5f), 0, false); brazo.gameObject.AddComponent<Cabeceo>(); } break;
                case "antenas": case "metrocable":
                    var torres = new List<Vector3>(); for (int i = 0; i < 5; i++) { var c = Suelo(T, new Vector3(-120 + i * 60, 0, 115)); torres.Add(c + Vector3.up * 22); Obra.Cil(g, c, 0.6f, 22, Obra.Basico("torre", new Color(0.7f, 0.15f, 0.12f), 0.4f, 0.8f)); }
                    var cable = new GameObject("Cable").AddComponent<LineRenderer>(); cable.transform.SetParent(g, false); cable.positionCount = torres.Count; cable.SetPositions(torres.ToArray()); cable.widthMultiplier = 0.08f; cable.sharedMaterial = Obra.Basico("hierro", Color.black, 0.5f, 1);
                    if (n.landmark == "metrocable") for (int i = 0; i < 4; i++) Obra.Caja(g, Vector3.Lerp(torres[i], torres[i + 1], 0.5f) - Vector3.up * 2.4f, new Vector3(2.2f, 2.4f, 2.2f), Obra.Basico("cabina", new Color(0.2f, 0.45f, 0.75f), 0.7f), 0, false);
                    break;
                case "puente_frontera": case "puente_boyaca": case "viaducto":
                    if (rio) { var c = new Vector3(RioX(0), 0, 0); var piedra = n.landmark == "puente_boyaca" ? Obra.Basico("ladrillo_puente", new Color(0.62f, 0.35f, 0.25f)) : Obra.Real("pared", new Color(0.7f, 0.7f, 0.68f)); Obra.Caja(g, c + new Vector3(0, 2.6f, 0), new Vector3(44, 0.6f, 7), piedra); foreach (var sz in new[] { -3.3f, 3.3f }) Obra.Caja(g, c + new Vector3(0, 3.4f, sz), new Vector3(44, 1, 0.3f), piedra); for (int i = -1; i <= 1; i++) Obra.Caja(g, c + new Vector3(i * 14, -1, 0), new Vector3(2, 7, 6), piedra); }
                    break;
                case "tatacoa": case "chicamocha": for (int i = 0; i < 40; i++) { var c = Suelo(T, new Vector3((float)R.NextDouble() * 260 - 130, 0, (float)R.NextDouble() * 60 + 80)); Obra.Esfera(g, c, new Vector3(2 + (float)R.NextDouble() * 3, 5 + (float)R.NextDouble() * 8, 2 + (float)R.NextDouble() * 3), Obra.Real("tierra_roja", new Color(0.6f, 0.35f, 0.2f)), true); } break;
                case "carnaval": case "acordeones":
                    for (int i = 0; i < 12; i++) { var col = Color.HSVToRGB(i / 12f, 0.8f, 0.9f); Obra.Caja(g, new Vector3(-30 + i * 5, 6, 0), new Vector3(0.6f, 0.8f, 0.02f), Obra.Basico("banderin_" + i, col, 0.2f), 0, false); } break;
                case "hacienda": case "bodegas": case "aldea": case "campamento": case "trocha": case "sabana": case "tuparro": case "finca_quemada": default:
                    for (int i = 0; i < 3; i++) { var c = Suelo(T, new Vector3((float)R.NextDouble() * 200 - 100, 0, (float)R.NextDouble() * 60 - 140)); Obra.Casa(g, c, (float)R.NextDouble() * 360, 8, 6, n.landmark == "finca_quemada" ? "quemada" : "ladrillo", R); }
                    break;
            }
        }
        // montañas lejanas alrededor del mapa: cordilleras nevadas en los Andes, lomas de selva, serranías secas
        static void Montes(Transform p, System.Random R, Bioma b, bool mar)
        {
            var g = Obra.Grupo(p, "Horizonte", Vector3.zero);
            float altoMin, altoMax; Material m; bool nieve = false;
            switch (b.id)
            {
                case "andes": case "paramo": altoMin = 140; altoMax = 320; m = Obra.Real("roca", new Color(0.4f, 0.4f, 0.38f)); nieve = true; break;
                case "cafetero": case "ciudad": altoMin = 90; altoMax = 220; m = Obra.Basico("monte_verde", new Color(0.2f, 0.32f, 0.16f), 0.1f); break;
                case "selva": case "pacifico": altoMin = 40; altoMax = 110; m = Obra.Basico("monte_selva", new Color(0.12f, 0.24f, 0.1f), 0.1f); break;
                case "desierto": altoMin = 30; altoMax = 80; m = Obra.Basico("monte_seco", new Color(0.55f, 0.42f, 0.28f), 0.05f); break;
                case "llanos": altoMin = 8; altoMax = 25; m = Obra.Basico("monte_sabana", new Color(0.35f, 0.4f, 0.2f), 0.05f); break;
                default: altoMin = 25; altoMax = 70; m = Obra.Basico("monte_costa", new Color(0.25f, 0.33f, 0.16f), 0.08f); break;
            }
            var blanco = Obra.Basico("nieve", new Color(0.95f, 0.96f, 1f), 0.35f);
            int n = b.id == "llanos" ? 8 : 16;
            for (int i = 0; i < n; i++)
            {
                float a = i / (float)n * Mathf.PI * 2 + (float)R.NextDouble() * 0.3f; float dist = 280 + (float)R.NextDouble() * 160; var c = new Vector3(Mathf.Cos(a) * dist, -12, Mathf.Sin(a) * dist);
                if (mar && c.x > 60) continue;
                float alto = Mathf.Lerp(altoMin, altoMax, (float)R.NextDouble()), radio = alto * (1.4f + (float)R.NextDouble());
                Obra.Montana(g, c, radio, alto, m, i % 6);
                if (nieve && alto > 220) Obra.Montana(g, c + Vector3.up * alto * 0.55f, radio * 0.32f, alto * 0.47f, blanco, (i + 3) % 6);
            }
        }
        static void Rocas(Transform p, System.Random R, Terrain T, List<Sitio> sitios, Bioma b)
        {
            var g = Obra.Grupo(p, "Rocas", Vector3.zero); var modelos = Recursos.Modelos("roca"); int n = b.id == "paramo" || b.id == "andes" || b.id == "desierto" ? 45 : 25; int reales = 0;
            for (int i = 0; i < n; i++)
            {
                var c = new Vector3((float)R.NextDouble() * 280 - 140, 0, (float)R.NextDouble() * 280 - 140); if (sitios.Any(s => Vector3.Distance(new Vector3(s.pos.x, 0, s.pos.z), c) < s.radio + 4)) continue; c = Suelo(T, c);
                float e = 0.5f + (float)R.NextDouble() * 1.8f;
                if (modelos.Count > 0 && reales++ < 12) { var r = RocasLivianas.Crear(modelos[R.Next(modelos.Count)], g); r.transform.position = c - Vector3.up * 0.2f * e; r.transform.rotation = Quaternion.Euler(0, (float)R.NextDouble() * 360, 0); r.transform.localScale = Vector3.one * e * 1.5f; }
                else Obra.Esfera(g, c, new Vector3(e * 1.6f, e, e * 1.3f), Obra.Real("roca", new Color(0.45f, 0.44f, 0.42f)), true);
            }
        }
        // fondo del menú: un claro de selva con un campamento y su fogata
        public static void Fondo()
        {
            Obra.Limpiar(); var R = new System.Random(4); var g = new GameObject("FondoMenu").transform;
            var suelo = Obra.Caja(g, new Vector3(0, -0.25f, 10), new Vector3(80, 0.5f, 80), Obra.Real("suelo_selva", new Color(0.25f, 0.2f, 0.12f)));
            Obra.Campamento(g, new Vector3(4, 0, 6), R, true);
            foreach (var t in new[] { "ceiba", "palma", "arbusto", "ceiba", "palma", "platano", "palma", "arbusto" })
            {
                var pref = Obra.Arbol(t); for (int i = 0; i < 4; i++) { var a = (GameObject)PrefabUtility.InstantiatePrefab(pref, g); a.transform.position = new Vector3((float)R.NextDouble() * 60 - 30, 0, 14 + (float)R.NextDouble() * 30); a.transform.rotation = Quaternion.Euler(0, (float)R.NextDouble() * 360, 0); }
            }
        }
    }
}
