import * as THREE from 'three';

export interface RouteDefinition {
  from: [number, number]; // [lat, lng]
  to: [number, number];
  color: number;
  altitudeScale: number;
  speed: number;
}

export interface AircraftFlightState {
  aircraftGroup: THREE.Group;
  path: THREE.CatmullRomCurve3;
  progress: number;
  speed: number;
  trailPoints: THREE.Vector3[];
  trailLine: THREE.Line;
}

/**
 * Converts spherical coordinates (Lat, Lng) to 3D Cartesian coordinates on sphere
 */
export function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Creates 3D Great-Circle Flight Curve with realistic orbital elevation
 */
export function createGreatCircleCurve(
  fromLat: number,
  fromLng: number,
  toLat: number,
  toLng: number,
  earthRadius: number,
  altitudeScale = 0.26
): THREE.CatmullRomCurve3 {
  const p1 = latLngToVector3(fromLat, fromLng, earthRadius * 1.002);
  const p2 = latLngToVector3(toLat, toLng, earthRadius * 1.002);

  const mid = p1.clone().add(p2).multiplyScalar(0.5);
  const distance = p1.distanceTo(p2);
  const midLength = mid.length();
  mid.normalize().multiplyScalar(midLength + distance * altitudeScale);

  // Subtle control point curve
  return new THREE.CatmullRomCurve3([p1, mid, p2]);
}

/**
 * Builds a procedural genuine 3D Airplane Mesh in Three.js
 */
export function create3DAirplaneMesh(): THREE.Group {
  const planeGroup = new THREE.Group();

  // 1. Fuselage (Streamlined body)
  const fuselageGeo = new THREE.CylinderGeometry(0.016, 0.008, 0.16, 16);
  fuselageGeo.rotateX(Math.PI / 2);
  const fuselageMat = new THREE.MeshStandardMaterial({
    color: 0xf0f4f8,
    metalness: 0.6,
    roughness: 0.3,
  });
  const fuselage = new THREE.Mesh(fuselageGeo, fuselageMat);
  planeGroup.add(fuselage);

  // Nose Cone (Polished aerodynamic tip)
  const noseGeo = new THREE.ConeGeometry(0.016, 0.04, 16);
  noseGeo.rotateX(Math.PI / 2);
  const noseMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.2,
  });
  const nose = new THREE.Mesh(noseGeo, noseMat);
  nose.position.z = 0.1;
  planeGroup.add(nose);

  // 2. Swept Main Wings
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.04);
  wingShape.lineTo(0.14, -0.05);
  wingShape.lineTo(0.14, -0.065);
  wingShape.lineTo(0, -0.02);
  wingShape.lineTo(-0.14, -0.065);
  wingShape.lineTo(-0.14, -0.05);
  wingShape.closePath();

  const wingExtrudeSettings = { depth: 0.004, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.001, bevelThickness: 0.001 };
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, wingExtrudeSettings);
  wingGeo.rotateX(Math.PI / 2);
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.5,
    roughness: 0.35,
  });
  const wings = new THREE.Mesh(wingGeo, wingMat);
  wings.position.set(0, 0, 0.01);
  planeGroup.add(wings);

  // 3. Tail Fin / Vertical Stabilizer with Voya Amber Accent
  const finShape = new THREE.Shape();
  finShape.moveTo(0, -0.05);
  finShape.lineTo(0.04, -0.085);
  finShape.lineTo(0.04, -0.095);
  finShape.lineTo(0, -0.08);
  finShape.closePath();

  const finExtrudeSettings = { depth: 0.003, bevelEnabled: false };
  const finGeo = new THREE.ExtrudeGeometry(finShape, finExtrudeSettings);
  finGeo.rotateY(Math.PI / 2);
  const finMat = new THREE.MeshStandardMaterial({
    color: 0xe07a5f, // Voya Signature Amber
    metalness: 0.3,
    roughness: 0.4,
  });
  const tailFin = new THREE.Mesh(finGeo, finMat);
  tailFin.position.set(-0.0015, 0.015, 0);
  planeGroup.add(tailFin);

  // 4. Twin Jet Engines under wings
  const engineGeo = new THREE.CylinderGeometry(0.007, 0.006, 0.038, 12);
  engineGeo.rotateX(Math.PI / 2);
  const engineMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.8,
    roughness: 0.2,
  });

  const engineLeft = new THREE.Mesh(engineGeo, engineMat);
  engineLeft.position.set(0.045, -0.012, 0.005);
  planeGroup.add(engineLeft);

  const engineRight = new THREE.Mesh(engineGeo, engineMat);
  engineRight.position.set(-0.045, -0.012, 0.005);
  planeGroup.add(engineRight);

  // 5. Engine Thrust Core Glows
  const thrusterGlowMat = new THREE.MeshBasicMaterial({
    color: 0xffb86c,
    transparent: true,
    opacity: 0.9,
  });
  const thrustGeo = new THREE.SphereGeometry(0.004, 8, 8);
  const thrustLeft = new THREE.Mesh(thrustGeo, thrusterGlowMat);
  thrustLeft.position.set(0.045, -0.012, -0.018);
  planeGroup.add(thrustLeft);

  const thrustRight = new THREE.Mesh(thrustGeo, thrusterGlowMat);
  thrustRight.position.set(-0.045, -0.012, -0.018);
  planeGroup.add(thrustRight);

  // Scale airplane proportionally
  planeGroup.scale.set(1.4, 1.4, 1.4);

  return planeGroup;
}

/**
 * Initializes Global Flight Network with primary traveling 3D airplane
 */
export function setupFlightNetwork(
  earthGroup: THREE.Group,
  earthRadius: number
): {
  flightGroup: THREE.Group;
  primaryFlight: AircraftFlightState;
  updateFlightAnimation: () => void;
} {
  const flightGroup = new THREE.Group();
  earthGroup.add(flightGroup);

  // International Route Definitions
  const routes: RouteDefinition[] = [
    // Primary Feature Route: Tokyo to London (Grand Trans-Continental Arc)
    { from: [35.6762, 139.6503], to: [51.5074, -0.1278], color: 0xf4a261, altitudeScale: 0.32, speed: 0.0022 },
    // Route 2: New York to Paris
    { from: [40.7128, -74.006], to: [48.8566, 2.3522], color: 0xe07a5f, altitudeScale: 0.24, speed: 0.0028 },
    // Route 3: Rome to Kyoto
    { from: [41.9028, 12.4964], to: [35.0116, 135.7681], color: 0xf2cc8f, altitudeScale: 0.28, speed: 0.0019 },
    // Route 4: San Francisco to Sydney
    { from: [37.7749, -122.4194], to: [-33.8688, 151.2093], color: 0xe07a5f, altitudeScale: 0.3, speed: 0.0025 },
    // Route 5: Dubai to Zurich
    { from: [25.2048, 55.2708], to: [47.3769, 8.5417], color: 0xf4a261, altitudeScale: 0.22, speed: 0.0031 },
  ];

  // Secondary Aircraft pulse dots
  const secondaryDots: Array<{ mesh: THREE.Mesh; path: THREE.CatmullRomCurve3; progress: number; speed: number }> = [];

  routes.forEach((route, idx) => {
    const curve = createGreatCircleCurve(route.from[0], route.from[1], route.to[0], route.to[1], earthRadius, route.altitudeScale);
    const points = curve.getPoints(80);
    const curveGeo = new THREE.BufferGeometry().setFromPoints(points);

    // Glowing curved line material
    const lineMat = new THREE.LineBasicMaterial({
      color: route.color,
      transparent: true,
      opacity: idx === 0 ? 0.75 : 0.45,
      blending: THREE.AdditiveBlending,
      linewidth: 1.5,
    });
    const lineMesh = new THREE.Line(curveGeo, lineMat);
    flightGroup.add(lineMesh);

    // Destination Pin Glows at Departure & Arrival
    [points[0], points[points.length - 1]].forEach((pt) => {
      const pinGeo = new THREE.SphereGeometry(0.02, 12, 12);
      const pinMat = new THREE.MeshBasicMaterial({
        color: route.color,
        transparent: true,
        opacity: 0.85,
      });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pt);
      flightGroup.add(pin);
    });

    if (idx > 0) {
      // Secondary route pulse dot
      const dotGeo = new THREE.SphereGeometry(0.022, 12, 12);
      const dotMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      flightGroup.add(dot);
      secondaryDots.push({ mesh: dot, path: curve, progress: Math.random(), speed: route.speed });
    }
  });

  // Primary Feature 3D Airplane on Route 1
  const primaryRoute = routes[0];
  const primaryCurve = createGreatCircleCurve(
    primaryRoute.from[0],
    primaryRoute.from[1],
    primaryRoute.to[0],
    primaryRoute.to[1],
    earthRadius,
    primaryRoute.altitudeScale
  );

  const airplaneMesh = create3DAirplaneMesh();
  flightGroup.add(airplaneMesh);

  // Glowing trail behind airplane
  const maxTrailPoints = 30;
  const trailPoints: THREE.Vector3[] = [];
  const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPoints);
  const trailMat = new THREE.LineBasicMaterial({
    color: 0xffd166,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
  });
  const trailLine = new THREE.Line(trailGeo, trailMat);
  flightGroup.add(trailLine);

  const primaryFlight: AircraftFlightState = {
    aircraftGroup: airplaneMesh,
    path: primaryCurve,
    progress: 0.35,
    speed: primaryRoute.speed,
    trailPoints,
    trailLine,
  };

  const updateFlightAnimation = () => {
    // 1. Advance Primary Airplane
    primaryFlight.progress += primaryFlight.speed;
    if (primaryFlight.progress > 1.0) primaryFlight.progress = 0.0;

    const currentPos = primaryFlight.path.getPoint(primaryFlight.progress);
    primaryFlight.aircraftGroup.position.copy(currentPos);

    // Calculate Tangent vector for natural flight orientation and banking
    const tangent = primaryFlight.path.getTangent(primaryFlight.progress).normalize();
    const upVector = currentPos.clone().normalize(); // Radial vector outward from Earth center
    const rightVector = new THREE.Vector3().crossVectors(tangent, upVector).normalize();
    const correctedUp = new THREE.Vector3().crossVectors(rightVector, tangent).normalize();

    const rotMatrix = new THREE.Matrix4();
    rotMatrix.makeBasis(rightVector, correctedUp, tangent);
    primaryFlight.aircraftGroup.quaternion.setFromRotationMatrix(rotMatrix);

    // 2. Update Trail
    primaryFlight.trailPoints.unshift(currentPos.clone());
    if (primaryFlight.trailPoints.length > maxTrailPoints) {
      primaryFlight.trailPoints.pop();
    }
    primaryFlight.trailLine.geometry.setFromPoints(primaryFlight.trailPoints);

    // 3. Advance Secondary Aircraft dots
    secondaryDots.forEach((item) => {
      item.progress += item.speed;
      if (item.progress > 1.0) item.progress = 0.0;
      const pt = item.path.getPoint(item.progress);
      item.mesh.position.copy(pt);
    });
  };

  return {
    flightGroup,
    primaryFlight,
    updateFlightAnimation,
  };
}
