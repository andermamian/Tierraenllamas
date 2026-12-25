// Rayos de sol entre las copas: una tira que siempre mira a la cámara, con bordes suaves, polvo que se mueve y el color del sol.
Shader "TEL/RayoSol"
{
    Properties { _Fuerza("Fuerza", Range(0,2)) = 0.5 }
    SubShader
    {
        Tags { "RenderType" = "Transparent" "Queue" = "Transparent+50" "RenderPipeline" = "UniversalPipeline" "IgnoreProjector" = "True" }
        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode" = "UniversalForward" }
            Blend One One ZWrite Off Cull Off
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
            CBUFFER_START(UnityPerMaterial)
                half _Fuerza;
            CBUFFER_END
            struct Entrada { float4 positionOS : POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; half2 dato : TEXCOORD1; };
            Varyings Vert(Entrada v)
            {
                Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v);
                float3 pie = TransformObjectToWorld(float3(0, 0, 0)), punta = TransformObjectToWorld(float3(0, 1, 0)); float ancho = length(TransformObjectToWorldDir(float3(1, 0, 0), false));
                float3 eje = normalize(punta - pie), p = lerp(pie, punta, v.positionOS.y); float3 lado = normalize(cross(eje, _WorldSpaceCameraPos - p) + float3(0.0001, 0, 0));
                p += lado * v.positionOS.x * ancho * lerp(1.25, 0.7, v.positionOS.y); o.positionCS = TransformWorldToHClip(p); o.uv = v.uv;
                float d = distance(pie.xz, _WorldSpaceCameraPos.xz); o.dato = half2(saturate((d - 6.0) / 6.0) * saturate((48.0 - d) / 14.0), frac(dot(pie.xz, float2(0.137, 0.271)))); return o;
            }
            half4 Frag(Varyings i) : SV_Target
            {
                half x = 1.0 - abs(i.uv.x * 2.0 - 1.0); half borde = x * x * (3.0 - 2.0 * x); half largo = smoothstep(0.0, 0.18, i.uv.y) * smoothstep(1.0, 0.55, i.uv.y);
                half t = _Time.y * 0.12 + i.dato.y * 6.28; half franjas = 0.72 + 0.28 * sin(i.uv.x * 9.0 + t + i.dato.y * 20.0) * sin(i.uv.x * 4.0 - t * 0.7);
                half3 sol = GetMainLight().color; return half4(sol * (borde * largo * franjas * i.dato.x * _Fuerza * 0.11), 0);
            }
            ENDHLSL
        }
    }
}
