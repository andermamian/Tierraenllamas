// Lector JSON pequeño (sin dependencias): convierte texto en Dictionary<string,object>, List<object>,
// double, bool, string o null. JsonUtility de Unity no sirve para los diálogos ([hablante, texto]).
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;

namespace TEL
{
    public static class Json
    {
        public static object Parse(string s) { int i = 0; var v = Value(s, ref i); return v; }

        static void Ws(string s, ref int i) { while (i < s.Length && char.IsWhiteSpace(s[i])) i++; }
        static object Value(string s, ref int i)
        {
            Ws(s, ref i); if (i >= s.Length) return null;
            char c = s[i];
            if (c == '{') return Obj(s, ref i);
            if (c == '[') return Arr(s, ref i);
            if (c == '"') return Str(s, ref i);
            if (c == 't') { i += 4; return true; }
            if (c == 'f') { i += 5; return false; }
            if (c == 'n') { i += 4; return null; }
            return Num(s, ref i);
        }
        static Dictionary<string, object> Obj(string s, ref int i)
        {
            var d = new Dictionary<string, object>(); i++;
            while (true)
            {
                Ws(s, ref i); if (s[i] == '}') { i++; return d; }
                string k = Str(s, ref i); Ws(s, ref i); i++; // ':'
                d[k] = Value(s, ref i); Ws(s, ref i);
                if (s[i] == ',') { i++; continue; }
                if (s[i] == '}') { i++; return d; }
            }
        }
        static List<object> Arr(string s, ref int i)
        {
            var l = new List<object>(); i++;
            while (true)
            {
                Ws(s, ref i); if (s[i] == ']') { i++; return l; }
                l.Add(Value(s, ref i)); Ws(s, ref i);
                if (s[i] == ',') { i++; continue; }
                if (s[i] == ']') { i++; return l; }
            }
        }
        static string Str(string s, ref int i)
        {
            var sb = new StringBuilder(); i++;
            while (i < s.Length)
            {
                char c = s[i++];
                if (c == '"') break;
                if (c == '\\')
                {
                    char e = s[i++];
                    switch (e)
                    {
                        case 'n': sb.Append('\n'); break;
                        case 't': sb.Append('\t'); break;
                        case 'r': break;
                        case 'b': break;
                        case 'f': break;
                        case 'u': sb.Append((char)Convert.ToInt32(s.Substring(i, 4), 16)); i += 4; break;
                        default: sb.Append(e); break;
                    }
                }
                else sb.Append(c);
            }
            return sb.ToString();
        }
        static double Num(string s, ref int i)
        {
            int st = i; while (i < s.Length && "+-0123456789.eE".IndexOf(s[i]) >= 0) i++;
            double.TryParse(s.Substring(st, i - st), NumberStyles.Float, CultureInfo.InvariantCulture, out double v); return v;
        }

        // ---- ayudas para leer
        public static Dictionary<string, object> D(object o) => o as Dictionary<string, object>;
        public static List<object> L(object o) => o as List<object> ?? new List<object>();
        public static string S(Dictionary<string, object> d, string k, string def = "") => d != null && d.TryGetValue(k, out var v) && v != null ? v.ToString() : def;
        public static float F(Dictionary<string, object> d, string k, float def = 0) => d != null && d.TryGetValue(k, out var v) && v is double x ? (float)x : def;
        public static int I(Dictionary<string, object> d, string k, int def = 0) => d != null && d.TryGetValue(k, out var v) && v is double x ? (int)x : def;
        public static bool B(Dictionary<string, object> d, string k, bool def = false) => d != null && d.TryGetValue(k, out var v) && v is bool b ? b : def;
        public static object G(Dictionary<string, object> d, string k) => d != null && d.TryGetValue(k, out var v) ? v : null;
    }
}
