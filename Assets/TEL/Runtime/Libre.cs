// Modo libre (mundo abierto): patrullas de la ley que solo disparan si te buscan, nivel de búsqueda de 1 a 5 estrellas
// (1-2 Policía, 3-4 Ejército, 5 helicóptero artillado), la gente habla según tu bando y la radio da noticias.
using System.Collections.Generic;
using UnityEngine;

namespace TEL
{
    public class ModoLibre : MonoBehaviour
    {
        public static ModoLibre I; public static int Estrellas => I ? I.estrellas : 0;
        int estrellas; bool altoDado; float calor, tSinVer, tRefuerzo, tRadio = 25, tCharla, tAlto; bool soldado; string bando;
        readonly List<IA> ley = new List<IA>(); Vehiculo heli;
        static readonly Dictionary<string, string[]> FRASES = new Dictionary<string, string[]>
        {
            ["civil_g"] = new[] { "Buenas, compa. Aquí no queremos problemas.", "Por aquí pasó el Ejército esta mañana. Tenga cuidado.", "Mi muchacho se fue para el monte hace dos años... ¿usted no lo ha visto?", "Aquí uno no ve, no oye y no habla, ¿me entiende?", "Lleve agua, que la trocha está larga." },
            ["civil_s"] = new[] { "Buenos días, mi soldado.", "Anoche vimos gente armada por la vereda de arriba.", "Aquí la gente tiene miedo de hablar, ¿sabe?", "Que Dios los acompañe, muchachos.", "Ojalá esta vez sí se queden, que cuando se van vuelven los otros." },
            ["patrulla_g"] = new[] { "¡Alto! ¡Suelte el arma y ponga las manos donde las vea!", "¡Quieto ahí! ¿Usted de dónde es? ¡Muestre la cédula!" },
            ["patrulla_s"] = new[] { "¿Todo en orden, mi cabo?", "Sin novedad en el sector.", "Nos reportaron movimientos por el río.", "Cuídese, que por aquí ponen minas." },
            ["radio_g"] = new[] { "(radio) Camaradas, el Ejército entró por la quebrada. Muévanse al punto dos.", "(radio) Atención: avión fantasma sobrevolando. Apaguen todo.", "(radio) El comandante pide que nadie baje al pueblo hoy.", "(radio) Hay retén en la carretera. No pasen por ahí." },
            ["radio_s"] = new[] { "(radio) Atención unidades: posible presencia de grupo armado en el sector norte.", "(radio) Base a patrulla: reporten novedad cada treinta minutos.", "(radio) Cuidado con campo minado cerca de la escuela.", "(radio) Se escucharon disparos hacia el río. Verifiquen." },
        };

        public static ModoLibre Iniciar(Transform padre, List<Vector3> puntos, bool esSoldado, bool ciudad)
        {
            var m = new GameObject("ModoLibre").AddComponent<ModoLibre>(); m.transform.SetParent(padre, false); I = m; m.soldado = esSoldado; m.bando = esSoldado ? "_s" : "_g";
            // patrullas: Policía en el pueblo o la ciudad, Ejército en las vías y el monte
            for (int i = 0; i < Mathf.Min(puntos.Count * 2, 8); i++)
            {
                var p = puntos[i % puntos.Count] + new Vector3(Random.Range(-12f, 12f), 0, Random.Range(-12f, 12f));
                bool policia = ciudad ? i % 3 != 2 : i % 3 == 0;
                m.Patrulla(Mision.SueloPublico(p), policia, false);
            }
            return m;
        }
        void OnDestroy() { if (I == this) I = null; }
        IA Patrulla(Vector3 p, bool policia, bool alertar)
        {
            var ia = IA.Crear(p, "FuerzaNacional", RolIA.Enemigo, "fusilero", 1, false, policia ? (Random.value < 0.25f ? "GOES" : "Policia") : "Ejercito");
            ia.ley = true; ia.salud.faccion = policia ? "Policia" : "FuerzaNacional"; ley.Add(ia);
            ia.salud.alHerir += (d, desde, cab, quien) => { if (quien && quien.esJugador) Delito(1, "Agrediste a la fuerza pública"); };
            ia.salud.alMorir += (pp, ff) => { Delito(2, "Mataste a un uniformado"); };
            if (alertar && Jugador.I) { ia.alerta = true; ia.ultimaPos = Jugador.I.transform.position; ia.tieneUltima = true; }
            return ia;
        }
        // crímenes: matar civiles, agredir o matar uniformados, disparar cerca de la ley
        public void Delito(float gravedad, string motivo)
        {
            calor += gravedad; int antes = estrellas; estrellas = Mathf.Clamp(Mathf.CeilToInt(calor), 0, 5); tSinVer = 0;
            if (estrellas > antes) { HUD.I?.Aviso(motivo + ". Te buscan: " + new string('★', estrellas), 3); tRefuerzo = 0; Alertar(); }
        }
        void Alertar() { var j = Jugador.I; if (!j) return; foreach (var ia in ley) if (ia && ia.salud.vivo) { ia.alerta = true; ia.ultimaPos = j.transform.position; ia.tieneUltima = true; } }

        void Update()
        {
            var j = Jugador.I; if (!j || !j.salud.vivo) return; Vector3 pj = j.transform.position;
            ley.RemoveAll(x => !x);
            // ¿alguien de la ley te ve? Si no, el nivel de búsqueda baja solo
            bool visto = false; IA cercana = null; float dc = 1e9f;
            foreach (var ia in ley) { if (!ia.salud.vivo) continue; float d = (ia.transform.position - pj).sqrMagnitude; if (d < dc) { dc = d; cercana = ia; } if (d < 55 * 55 && ia.blanco == j.salud) visto = true; }
            if (heli && !heli.destruido) visto |= (heli.transform.position - pj).sqrMagnitude < 90 * 90;
            if (estrellas > 0)
            {
                tSinVer = visto ? 0 : tSinVer + Time.deltaTime;
                if (tSinVer > 16) { calor = Mathf.Max(0, calor - 1); estrellas = Mathf.CeilToInt(calor); tSinVer = 0; HUD.I?.Aviso(estrellas > 0 ? "Te perdieron el rastro un poco: " + new string('★', estrellas) : "Ya no te buscan.", 2.5f); if (estrellas == 0 && heli) { Destroy(heli.gameObject, 0.1f); heli = null; } }
                // refuerzos según el nivel: Policía (1-2), Ejército (3-4), helicóptero artillado (5)
                tRefuerzo -= Time.deltaTime;
                if (tRefuerzo <= 0)
                {
                    tRefuerzo = 26 - estrellas * 3; int vivos = 0; foreach (var ia in ley) if (ia.salud.vivo) vivos++;
                    if (vivos < 4 + estrellas * 2)
                    {
                        var dir = Random.insideUnitCircle.normalized * 70; var p = Mision.SueloPublico(pj + new Vector3(dir.x, 0, dir.y));
                        int n = estrellas <= 2 ? 2 : 3; for (int i = 0; i < n; i++) Patrulla(p + new Vector3(i * 1.5f, 0, 0), estrellas <= 2, true);
                        if (estrellas >= 3) { var jeep = Vehiculo.Crear(TipoVehiculo.Jeep, p + new Vector3(4, 0, 4), Random.Range(0, 360), true); }
                        HUD.I?.Aviso(estrellas <= 2 ? "Llegan refuerzos de la Policía" : "El Ejército entra a buscarte", 2.5f);
                    }
                    if (estrellas >= 5 && !heli)
                    {
                        heli = Vehiculo.Crear(TipoVehiculo.Helicoptero, pj + new Vector3(-120, 45, -120), 45, true); heli.enemigoIA = true; heli.rb.useGravity = false;
                        HUD.I?.Aviso("¡Helicóptero artillado de la Fuerza Aérea!", 3);
                    }
                }
            }
            // disparar cerca de la ley es delito
            if (Entrada.Disparo && j.arsenal && !j.arsenal.EsMelee && cercana && dc < 40 * 40) Delito(estrellas == 0 ? 1 : 0.3f, "Disparaste cerca de la ley");
            // guerrillero con fusil frente a una patrulla: "¡Alto!" y luego te buscan
            if (!soldado && estrellas == 0 && cercana && dc < 14 * 14 && !j.vehiculo && j.arsenal && !j.arsenal.EsMelee)
            {
                if (!altoDado) { altoDado = true; tAlto = 3.5f; Decir("patrulla_g", cercana.transform.position, cercana.GetInstanceID()); }
                else { tAlto -= Time.deltaTime; if (tAlto <= 0) Delito(2, "No obedeciste el ¡alto!"); }
            }
            else if (altoDado && (dc > 20 * 20 || estrellas > 0)) altoDado = false;
            // charla de la gente y de las patrullas cuando no te buscan
            tCharla -= Time.deltaTime;
            if (estrellas == 0 && tCharla <= 0)
            {
                IA cerca = null; float md = 6 * 6; foreach (var ia in IA.Todos) { if (!ia || !ia.salud.vivo || ia == null) continue; float d = (ia.transform.position - pj).sqrMagnitude; if (d < md && (ia.rol == RolIA.Civil || ia.ley && soldado)) { md = d; cerca = ia; } }
                if (cerca) { tCharla = 9; Decir((cerca.rol == RolIA.Civil ? "civil" : "patrulla") + bando, cerca.transform.position, cerca.GetInstanceID()); }
            }
            tRadio -= Time.deltaTime; if (tRadio <= 0) { tRadio = Random.Range(45f, 80f); Decir("radio" + bando, pj, Random.Range(0, 9)); }
        }
        static void Decir(string grupo, Vector3 pos, int variante)
        {
            if (!FRASES.TryGetValue(grupo, out var l)) return; string t = l[Mathf.Abs(variante) % l.Length];
            var clip = Voces.Grito(grupo, t, variante); if (clip) Sfx.En(clip, pos, 1.2f, 40); HUD.I?.Aviso(t, 3.5f);
        }
    }
}
