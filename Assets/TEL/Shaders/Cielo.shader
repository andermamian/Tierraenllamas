// Cielo a partir de la foto HDRI: usa solo la parte de arriba (los árboles del borde de la foto se veían como un bosque negro
// en el horizonte) y al bajar se funde con el color de la niebla del lugar, como la bruma real a lo lejos.
Shader "TEL/Cielo"
{
    Properties
    {
        _Tint("Tinte", Color) = (.5, .5, .5, .5)
        [Gamma] _Exposure("Exposición", Range(0, 8)) = 1.0
        _Rotation("Rotación", Range(0, 360)) = 0
        [NoScaleOffset] _MainTex("Foto esférica (HDR)", 2D) = "grey" {}
        _Corte("Altura de los árboles de la foto (grados)", Range(0, 60)) = 31
        _Bruma("Altura de la bruma", Range(0.01, 0.6)) = 0.16
    }
    SubShader
    {
        Tags { "Queue" = "Background" "RenderType" = "Background" "PreviewType" = "Skybox" }
        Cull Off ZWrite Off
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma target 2.0
            #include "UnityCG.cginc"
            sampler2D _MainTex; half4 _MainTex_HDR; half4 _Tint; half _Exposure; float _Rotation; float _Corte; float _Bruma;
            struct appdata_t { float4 vertex : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct v2f { float4 vertex : SV_POSITION; float3 dir : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            v2f vert(appdata_t v)
            {
                v2f o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float a = _Rotation * 0.01745329252, s, c; sincos(a, s, c); float3 p = v.vertex.xyz; p.xz = float2(c * p.x - s * p.z, s * p.x + c * p.z);
                o.vertex = UnityObjectToClipPos(p); o.dir = v.vertex.xyz; return o;
            }
            fixed4 frag(v2f i) : SV_Target
            {
                float3 d = normalize(i.dir); float e = asin(clamp(d.y, -1.0, 1.0)) * 0.63661977; // 0 horizonte, 1 cenit
                float corte = _Corte / 90.0; float alto = corte + (1.0 - corte) * saturate(e);
                float2 uv = float2(0.5 - atan2(d.z, d.x) * 0.15915494, 0.5 + alto * 0.5);
                half3 c = DecodeHDR(tex2Dlod(_MainTex, float4(uv, 0, 0)), _MainTex_HDR) * _Tint.rgb * unity_ColorSpaceDouble.rgb * _Exposure;
                half bruma = exp(-max(0.0, e) / _Bruma); return half4(lerp(c, unity_FogColor.rgb, saturate(bruma)), 1);
            }
            ENDCG
        }
    }
    Fallback "Skybox/Panoramic"
}
