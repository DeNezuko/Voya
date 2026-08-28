import * as THREE from 'three';

/**
 * Atmospheric Outer Glowing Shell with Custom Fresnel Glow Shader
 * Produces the luminous golden rim on the sunlit limb and indigo atmospheric halo on the limb
 */
export function createAtmosphereMesh(radius: number, sunDirection: THREE.Vector3): THREE.Mesh {
  const geometry = new THREE.SphereGeometry(radius * 1.075, 64, 64);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uSunDirection: { value: sunDirection.clone().normalize() },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDirection;
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vec3 viewDir = normalize(-vPosition);
        float fresnel = 1.0 - max(dot(viewDir, vNormal), 0.0);
        fresnel = pow(fresnel, 2.5);

        float sunDot = max(dot(vNormal, uSunDirection), 0.0);

        // Warm Golden Sunrise/Sunset Horizon Flare
        vec3 goldenGlow = vec3(1.0, 0.65, 0.35); // #FFA659 Amber-Gold
        vec3 sunsetCrimson = vec3(0.92, 0.38, 0.22); // #EB6138
        vec3 coolIndigo = vec3(0.28, 0.58, 0.98); // #4794FA Atmospheric Blue

        vec3 atmColor = mix(coolIndigo, goldenGlow, pow(sunDot, 1.4) * 1.6);
        atmColor = mix(atmColor, sunsetCrimson, pow(sunDot, 3.2) * 0.7);

        float alpha = fresnel * (0.4 + 0.75 * pow(sunDot, 1.2));

        gl_FragColor = vec4(atmColor * 1.5, alpha * 0.95);
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });

  return new THREE.Mesh(geometry, material);
}
