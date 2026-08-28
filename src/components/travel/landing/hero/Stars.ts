import * as THREE from 'three';

/**
 * Creates a celestial background starfield and ambient cosmic particles
 */
export function createCelestialStarfield(count = 800): {
  starsObject: THREE.Points;
  updateStars: () => void;
} {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const colorPalette = [
    new THREE.Color(0xffffff), // Diamond White
    new THREE.Color(0xdbeafe), // Icy Blue
    new THREE.Color(0xfef08a), // Pale Golden
    new THREE.Color(0xfb923c), // Amber
    new THREE.Color(0x93c5fd), // Deep Space Blue
  ];

  for (let i = 0; i < count; i++) {
    // Spherical distributed starfield in deep background
    const radius = 40 + Math.random() * 60;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = -15 - Math.random() * 30; // Biased behind the Earth

    const chosenColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3] = chosenColor.r;
    colors[i * 3 + 1] = chosenColor.g;
    colors[i * 3 + 2] = chosenColor.b;

    sizes[i] = Math.random() * 0.16 + 0.04;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const starsObject = new THREE.Points(geometry, material);

  const updateStars = () => {
    starsObject.rotation.y += 0.00008;
  };

  return { starsObject, updateStars };
}
