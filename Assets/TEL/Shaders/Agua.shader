// Agua de ríos, lagunas y mar: olas de dos capas que se cruzan, reflejo del cielo según el ángulo, brillo del sol y color del fondo.
Shader "TEL/Agua"
{
    Properties
    {
        [MainColor] _BaseColor("Color del agua", Color) = (0.12,0.22,0.2,0.8)
        [Normal] _BumpMap("Olas", 2D) = "bump" {}
        _Olas("Fuerza de las olas", Range(0,1)) = 0.32
        _Corriente("Corriente", Vector) = (0.02, 0.055, 0, 0)
        _Smoothness("Brillo", Range(0,1)) = 0.93
        [HideInInspector] _Cull("Cull", Float) = 0
    }
    SubShader
    {
        Tags { "RenderType" = "Transparent" "Queue" = "Transparent-100" "RenderPipeline" = "UniversalPipeline" "IgnoreProjector" = "True" }
        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode" = "UniversalForward" }
            Blend SrcAlpha OneMinusSrcAlpha ZWrite Off Cull [_Cull]
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_fog
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
            TEXTURE2D(_BumpMap); SAMPLER(sampler_BumpMap);
            CBUFFER_START(UnityPerMaterial)
                half4 _BaseColor; float4 _BumpMap_ST; float4 _Corriente; half _Olas; half _Smoothness; half _Cull;
            CBUFFER_END
            struct Entrada { float4 positionOS : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float3 positionWS : TEXCOORD0; half fogFactor : TEXCOORD1; };
            Varyings Vert(Entrada v) { Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); o.positionWS = TransformObjectToWorld(v.positionOS.xyz); o.positionCS = TransformWorldToHClip(o.positionWS); o.fogFactor = ComputeFogFactor(o.positionCS.z); return o; }
            half4 _TELCielo;
            half2 Ola(float2 uv) { half3 n = UnpackNormal(SAMPLE_TEXTURE2D(_BumpMap, sampler_BumpMap, uv)); return n.xy; }
            half4 Frag(Varyings i) : SV_Target
            {
                float2 p = i.positionWS.xz; float t = _Time.y; half2 a = Ola(p * 0.21 + _Corriente.xy * t), b = Ola(p.yx * 0.083 - _Corriente.yx * t * 0.6 + 0.37), c = Ola(p * 0.031 + _Corriente.xy * t * 0.25);
                float3 dv = _WorldSpaceCameraPos - i.positionWS; float d = length(dv); half3 v = dv / d; half f = _Olas * saturate(1.15 - d * 0.006);
                half3 n = normalize(half3((a.x + b.x + c.x) * f, 1.0, (a.y + b.y + c.y) * f)); if (v.y < 0) n = -n;
                half nv = saturate(dot(n, v)); half fres = 0.03 + 0.97 * pow(1.0 - nv, 5.0); half3 r = reflect(-v, n); r.y = abs(r.y);
                Light luz = GetMainLight(); half3 h = normalize(luz.direction + v); half bri = pow(saturate(dot(n, h)), 420.0) * 9.0 + pow(saturate(dot(n, h)), 60.0) * 0.22;
                half3 cielo = GlossyEnvironmentReflection(r, 0.12, 1.0); half3 fondo = _BaseColor.rgb * ((_TELCielo.a < 0.5 ? SampleSH(half3(0, 1, 0)) : _TELCielo.rgb) + luz.color * saturate(luz.direction.y) * 0.55);
                half cresta = saturate((a.x + b.y) * 1.6) * 0.10; half3 col = lerp(fondo * (1.0 + cresta), cielo, fres) + luz.color * bri * saturate(luz.direction.y * 4.0);
                return half4(MixFog(col, i.fogFactor), saturate(lerp(_BaseColor.a, 1.0, fres) + bri * 0.2));
            }
            ENDHLSL
        }
    }
    FallBack "Universal Render Pipeline/Lit"
}
