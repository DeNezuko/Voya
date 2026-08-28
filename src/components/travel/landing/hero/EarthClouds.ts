import * as THREE from 'three';
import { createHighResEarthCloudsTexture } from './textures/earthTextureGenerator';

/**
 * Creates independent Cloud Sphere around Earth with subtle differential rotation & lighting
 */
export function createEarthCloudsMesh(radius: number): THREE.Mesh {
  const geometry = new THREE.SphereGeometry(radius * 1.016, 64, 64);
  const texture = createHighResEarthCloudsTexture();

  const material = new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    opacity: 0.72,
    blending: THREE.NormalBlending,
    roughness: 0.95,
    metalness: 0.05,
    depthWrite: false,
  });

  return new THREE.Mesh(geometry, material);
}
