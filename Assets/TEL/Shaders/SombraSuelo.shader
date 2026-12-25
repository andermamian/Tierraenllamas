// Sombra de contacto al pie de los troncos y las matas: oscurece el suelo con un borde suave (los árboles ya no parecen puestos encima).
Shader "TEL/SombraSuelo"
{
    Properties { _Fuerza("Fuerza", Range(0,1)) = 0.62 }
    SubShader
    {
        Tags { "RenderType" = "Transparent" "Queue" = "Transparent-200" "RenderPipeline" = "UniversalPipeline" "IgnoreProjector" = "True" }
        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode" = "UniversalForward" }
            Blend Zero SrcColor ZWrite Off Cull Off Offset -2, -2
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            #pragma multi_compile_fog
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            CBUFFER_START(UnityPerMaterial)
                half _Fuerza;
            CBUFFER_END
            struct Entrada { float4 positionOS : POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; half fogFactor : TEXCOORD1; half lejos : TEXCOORD2; };
            Varyings Vert(Entrada v)
            {
                Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); float3 p = TransformObjectToWorld(v.positionOS.xyz); o.positionCS = TransformWorldToHClip(p); o.uv = v.uv * 2.0 - 1.0; o.fogFactor = ComputeFogFactor(o.positionCS.z);
                o.lejos = saturate((42.0 - distance(p, _WorldSpaceCameraPos)) / 12.0); return o;
            }
            half4 Frag(Varyings i) : SV_Target
            {
                half r = saturate(1.0 - dot(i.uv, i.uv)); half s = r * r * _Fuerza * i.lejos;
                #if defined(FOG_LINEAR) || defined(FOG_EXP) || defined(FOG_EXP2)
                s *= ComputeFogIntensity(i.fogFactor);
                #endif
                return half4(1.0 - s * half3(1.0, 0.97, 0.9), 1.0);
            }
            ENDHLSL
        }
    }
}
