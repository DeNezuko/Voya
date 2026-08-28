import * as THREE from 'three';
import {
  createHighResEarthDayTexture,
  createHighResEarthNightTexture,
  createEarthSpecularTexture,
} from './textures/earthTextureGenerator';
import { createEarthShaderMaterial } from './shaders/earthShader';
import { createAtmosphereMesh } from './EarthAtmosphere';
import { createEarthCloudsMesh } from './EarthClouds';
import { setupFlightNetwork } from './FlightAnimation';

export interface EarthSystem {
  earthGroup: THREE.Group;
  cloudsMesh: THREE.Mesh;
  atmosphereMesh: THREE.Mesh;
  updateEarth: (delta: number) => void;
  dispose: () => void;
}

export function createEarthSystem(radius = 2.45): EarthSystem {
  const earthGroup = new THREE.Group();

  // 1. Directional Sun Position (upper-right golden sunrise/sunset angle)
  const sunDirection = new THREE.Vector3(1.35, 0.45, 0.95).normalize();

  // 2. High-Definition Textures
  const dayTexture = createHighResEarthDayTexture();
  const nightTexture = createHighResEarthNightTexture();
  const specularTexture = createEarthSpecularTexture();

  // 3. Earth Core Sphere with Day/Night GLSL Shader
  const earthGeo = new THREE.SphereGeometry(radius, 64, 64);
  const earthShaderMat = createEarthShaderMaterial(
    dayTexture,
    nightTexture,
    specularTexture,
    sunDirection
  );
  const earthMesh = new THREE.Mesh(earthGeo, earthShaderMat);
  earthGroup.add(earthMesh);

  // 4. Atmospheric Outer Glowing Shell
  const atmosphereMesh = createAtmosphereMesh(radius, sunDirection);

  // 5. Independent 3D Clouds Sphere
  const cloudsMesh = createEarthCloudsMesh(radius);
  earthGroup.add(cloudsMesh);

  // 6. 3D Flight Network & Traveling 3D Aircraft
  const flightNetwork = setupFlightNetwork(earthGroup, radius);

  // Initial geographic orientation showcasing continental landmasses
  let currentRotation = 2.6;

  const updateEarth = () => {
    // 360-Degree Continuous Smooth Rotation around vertical axis
    currentRotation += 0.00072;
    earthMesh.rotation.y = currentRotation;

    // Independent Cloud Drift (slightly faster differential speed)
    cloudsMesh.rotation.y = currentRotation * 1.14 + 0.08;

    // Keep flight network aligned with Earth rotation
    flightNetwork.flightGroup.rotation.y = currentRotation;

    // Advance 3D Airplane and Traveling Pulses along the 3D curves
    flightNetwork.updateFlightAnimation();
  };

  const dispose = () => {
    earthGeo.dispose();
    earthShaderMat.dispose();
    dayTexture.dispose();
    nightTexture.dispose();
    specularTexture.dispose();
    cloudsMesh.geometry.dispose();
    if (cloudsMesh.material instanceof THREE.Material) {
      cloudsMesh.material.dispose();
    }
  };

  return {
    earthGroup,
    cloudsMesh,
    atmosphereMesh,
    updateEarth,
    dispose,
  };
}
