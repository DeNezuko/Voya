import * as THREE from 'three';

/**
 * Custom GLSL Shader for Photorealistic Earth with:
 * - Dynamic Day/Night lighting transition based on Sun direction
 * - Golden amber sunset/sunrise terminator band
 * - Night lights glowing on the dark hemisphere
 * - Ocean specular reflection glint
 * - Atmospheric rim scattering (Fresnel)
 */

export function createEarthShaderMaterial(
  dayTexture: THREE.Texture,
  nightTexture: THREE.Texture,
  specularTexture: THREE.Texture,
  sunDirection: THREE.Vector3
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      tDay: { value: dayTexture },
      tNight: { value: nightTexture },
      tSpecular: { value: specularTexture },
      uSunDirection: { value: sunDirection.clone().normalize() },
      uTerminatorWidth: { value: 0.28 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec3 vViewPosition;

      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vec4 viewPos = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -viewPos.xyz;
        gl_Position = projectionMatrix * viewPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D tDay;
      uniform sampler2D tNight;
      uniform sampler2D tSpecular;
      uniform vec3 uSunDirection;
      uniform float uTerminatorWidth;

      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPosition;
      varying vec3 vViewPosition;

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);

        // Sun light alignment (-1 in shadow, +1 facing sun directly)
        float sunDot = dot(normal, uSunDirection);

        // Sample Day & Night Maps
        vec4 dayColor = texture2D(tDay, vUv);
        vec4 nightColor = texture2D(tNight, vUv);
        float specularMask = texture2D(tSpecular, vUv).r;

        // Smooth Day / Night Blending Factor
        float dayFactor = smoothstep(-uTerminatorWidth, uTerminatorWidth, sunDot);

        // Sunset / Sunrise Terminator Amber Glow
        // Peak intensity right along the transition line (sunDot around 0.0)
        float sunsetFactor = 1.0 - smoothstep(0.0, uTerminatorWidth * 1.5, abs(sunDot));
        vec3 sunsetColor = vec3(0.96, 0.48, 0.25) * 1.6; // Vibrant Amber Glow

        // Ocean Specular Glint (Reflecting sunlight off water)
        vec3 halfVector = normalize(uSunDirection + viewDir);
        float specFactor = pow(max(dot(normal, halfVector), 0.0), 32.0);
        vec3 specularGlint = vec3(1.0, 0.88, 0.7) * specFactor * specularMask * 1.8 * dayFactor;

        // Night lights intensity boosted on shadow side
        vec3 nightLights = nightColor.rgb * (1.0 - dayFactor) * 1.6;

        // Base composite
        vec3 finalColor = mix(nightLights, dayColor.rgb * (0.8 + 0.5 * max(sunDot, 0.0)), dayFactor);

        // Add Sunset Band Glow
        finalColor += sunsetColor * sunsetFactor * 0.45;

        // Add Specular Glint
        finalColor += specularGlint;

        // Atmospheric Limb Fresnel Rim (Subtle cool blue + warm sun rim)
        float fresnel = 1.0 - max(dot(viewDir, normal), 0.0);
        fresnel = pow(fresnel, 3.2);

        vec3 rimSunSide = vec3(1.0, 0.72, 0.42); // Warm Gold
        vec3 rimShadowSide = vec3(0.35, 0.62, 0.95); // Cool Electric Blue
        vec3 rimColor = mix(rimShadowSide, rimSunSide, max(sunDot, 0.0));

        finalColor += rimColor * fresnel * 0.65;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,
  });
}
