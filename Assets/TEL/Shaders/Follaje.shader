// Hojas de los árboles y plantas: luz de follaje (la copa se ilumina como volumen, la luz atraviesa la hoja a contraluz),
// viento, tono distinto en cada árbol y sombra interior de la copa. Es más liviano que URP/Lit.
Shader "TEL/Follaje"
{
    Properties
    {
        [MainTexture] _BaseMap("Hoja", 2D) = "white" {}
        [MainColor] _BaseColor("Tono", Color) = (1,1,1,1)
        _Cutoff("Recorte", Range(0,1)) = 0.42
        _Traslucido("Luz a través de la hoja", Range(0,2)) = 0.9
        _Viento("Viento", Range(0,1)) = 0.35
        _Variacion("Variación de tono", Range(0,1)) = 0.35
        [HideInInspector] _Cull("Cull", Float) = 0
    }
    SubShader
    {
        Tags { "RenderType" = "TransparentCutout" "Queue" = "AlphaTest" "RenderPipeline" = "UniversalPipeline" "IgnoreProjector" = "True" }
        LOD 200
        Cull Off

        HLSLINCLUDE
        #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
        #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
        TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap);
        CBUFFER_START(UnityPerMaterial)
            float4 _BaseMap_ST; half4 _BaseColor; half _Cutoff; half _Traslucido; half _Viento; half _Variacion; half _Cull;
        CBUFFER_END
        struct Entrada { float4 positionOS : POSITION; float3 normalOS : NORMAL; float2 uv : TEXCOORD0; half4 color : COLOR; UNITY_VERTEX_INPUT_INSTANCE_ID };
        // el árbol se mece entero (más arriba, más movimiento) y cada ramo tiembla por su cuenta
        float3 Mecer(float3 p, float3 posOS)
        {
            float3 pie = float3(UNITY_MATRIX_M._m03, UNITY_MATRIX_M._m13, UNITY_MATRIX_M._m23); float alto = max(0.0, p.y - pie.y);
            float fase = dot(pie.xz, float2(0.13, 0.17)); float t = _Time.y;
            float racha = 0.6 + 0.4 * sin(t * 0.37 + fase * 0.5); float vaiven = (sin(t * 0.9 + fase) + 0.4 * sin(t * 2.1 + fase * 1.7)) * racha;
            p.xz += float2(0.8, 0.6) * vaiven * alto * alto * 0.0011 * _Viento;
            float temblor = sin(t * 3.7 + dot(p, float3(1.9, 1.3, 2.3))) * racha * 0.035 * _Viento * saturate(alto * 0.5); p += float3(temblor, temblor * 0.5, -temblor);
            return p;
        }
        // luz de relleno en tres partes (la pone Ambiente.cs); si no está, la de Unity
        half4 _TELCielo, _TELLado, _TELSuelo;
        half3 Relleno(half3 n) { if (_TELCielo.a < 0.5) return SampleSH(n); return n.y > 0 ? lerp(_TELLado.rgb, _TELCielo.rgb, n.y) : lerp(_TELLado.rgb, _TELSuelo.rgb, -n.y); }
        half Azar(float2 p) { return frac(sin(dot(floor(p * 2.0), float2(12.9898, 78.233))) * 43758.5453); }
        ENDHLSL

        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode" = "UniversalForward" }
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            #pragma multi_compile_fog
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
            #pragma multi_compile_fragment _ _SHADOWS_SOFT
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; float3 positionWS : TEXCOORD1; half3 normalWS : TEXCOORD2; half4 tono : TEXCOORD3; half fogFactor : TEXCOORD4; UNITY_VERTEX_INPUT_INSTANCE_ID UNITY_VERTEX_OUTPUT_STEREO };
            Varyings Vert(Entrada v)
            {
                Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); UNITY_TRANSFER_INSTANCE_ID(v, o); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 p = Mecer(TransformObjectToWorld(v.positionOS.xyz), v.positionOS.xyz);
                o.positionWS = p; o.positionCS = TransformWorldToHClip(p); o.normalWS = TransformObjectToWorldNormal(v.normalOS); o.uv = TRANSFORM_TEX(v.uv, _BaseMap);
                float2 pie = float2(UNITY_MATRIX_M._m03, UNITY_MATRIX_M._m23); half a = Azar(pie), b = Azar(pie + 17.0);
                // unos más amarillos, otros más azulados, claros u oscuros: ningún árbol es igual al de al lado
                half3 tinte = lerp(half3(1, 1, 1), lerp(half3(1.22, 1.08, 0.62), half3(0.72, 0.92, 0.86), a), _Variacion) * (1.0 + (b - 0.5) * 0.5 * _Variacion);
                o.tono = half4(tinte, v.color.r); o.fogFactor = ComputeFogFactor(o.positionCS.z); return o;
            }
            half4 Frag(Varyings i) : SV_Target
            {
                UNITY_SETUP_INSTANCE_ID(i);
                half4 c = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv) * _BaseColor; clip(c.a - _Cutoff);
                half3 n = normalize(i.normalWS); half ao = i.tono.a; half3 hoja = c.rgb * i.tono.rgb;
                Light luz = GetMainLight(TransformWorldToShadowCoord(i.positionWS)); half3 v = GetWorldSpaceNormalizeViewDir(i.positionWS);
                half sombra = luz.shadowAttenuation; half nl = saturate(dot(n, luz.direction) * 0.62 + 0.38);
                half contra = pow(saturate(dot(v, -normalize(luz.direction + n * 0.35))), 3.0) * _Traslucido;                 // a contraluz la hoja brilla
                half3 directa = luz.color * sombra * (nl * lerp(0.55, 1.08, ao));
                half3 pasa = luz.color * (sombra * 0.75 + 0.25) * contra * half3(1.05, 1.15, 0.45) * ao;
                half3 cielo = Relleno(n) * lerp(0.55, 1.1, ao);
                half3 col = hoja * (directa + pasa + cielo); col = MixFog(col, i.fogFactor); return half4(col, 1);
            }
            ENDHLSL
        }
        Pass
        {
            Name "ShadowCaster"
            Tags { "LightMode" = "ShadowCaster" }
            ZWrite On ZTest LEqual ColorMask 0
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            float3 _LightDirection;
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            Varyings Vert(Entrada v)
            {
                Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); UNITY_TRANSFER_INSTANCE_ID(v, o); float3 p = Mecer(TransformObjectToWorld(v.positionOS.xyz), v.positionOS.xyz);
                float4 cs = TransformWorldToHClip(p - _LightDirection * 0.02);
                #if UNITY_REVERSED_Z
                cs.z = min(cs.z, UNITY_NEAR_CLIP_VALUE);
                #else
                cs.z = max(cs.z, UNITY_NEAR_CLIP_VALUE);
                #endif
                o.positionCS = cs; o.uv = TRANSFORM_TEX(v.uv, _BaseMap); return o;
            }
            half4 Frag(Varyings i) : SV_Target { clip(SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv).a - _Cutoff); return 0; }
            ENDHLSL
        }
        Pass
        {
            Name "DepthOnly"
            Tags { "LightMode" = "DepthOnly" }
            ZWrite On ColorMask R
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            Varyings Vert(Entrada v) { Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); UNITY_TRANSFER_INSTANCE_ID(v, o); o.positionCS = TransformWorldToHClip(Mecer(TransformObjectToWorld(v.positionOS.xyz), v.positionOS.xyz)); o.uv = TRANSFORM_TEX(v.uv, _BaseMap); return o; }
            half Frag(Varyings i) : SV_Target { clip(SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv).a - _Cutoff); return i.positionCS.z; }
            ENDHLSL
        }
        Pass
        {
            Name "DepthNormals"
            Tags { "LightMode" = "DepthNormals" }
            ZWrite On
            HLSLPROGRAM
            #pragma target 2.0
            #pragma vertex Vert
            #pragma fragment Frag
            #pragma multi_compile_instancing
            struct Varyings { float4 positionCS : SV_POSITION; float2 uv : TEXCOORD0; half3 normalWS : TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            Varyings Vert(Entrada v) { Varyings o = (Varyings)0; UNITY_SETUP_INSTANCE_ID(v); UNITY_TRANSFER_INSTANCE_ID(v, o); o.positionCS = TransformWorldToHClip(Mecer(TransformObjectToWorld(v.positionOS.xyz), v.positionOS.xyz)); o.uv = TRANSFORM_TEX(v.uv, _BaseMap); o.normalWS = TransformObjectToWorldNormal(v.normalOS); return o; }
            half4 Frag(Varyings i) : SV_Target { clip(SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv).a - _Cutoff); return half4(NormalizeNormalPerPixel(i.normalWS), 0); }
            ENDHLSL
        }
    }
    FallBack "Universal Render Pipeline/Lit"
}
