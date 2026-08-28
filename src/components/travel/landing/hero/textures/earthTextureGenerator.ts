import * as THREE from 'three';

/**
 * High-definition procedural texture generator for Earth Day, Night, Specular, and Clouds.
 * Zero external network dependencies, instantaneous generation, crisp 2048x1024 maps.
 */

// Generate High-Res Day Earth Texture
export function createHighResEarthDayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // 1. Deep Ocean Base with Radial Depth Gradient & Continental Shelf Cyan Glow
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, '#0c1b33');
  oceanGrad.addColorStop(0.2, '#08172c');
  oceanGrad.addColorStop(0.5, '#040d1a');
  oceanGrad.addColorStop(0.8, '#08172c');
  oceanGrad.addColorStop(1, '#0c1b33');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Helper for mapping Lat/Lng (degrees) to Canvas XY
  const toCanvas = (lat: number, lng: number): [number, number] => {
    const x = ((lng + 180) / 360) * canvas.width;
    const y = ((90 - lat) / 180) * canvas.height;
    return [x, y];
  };

  // Helper to draw realistic landmass with custom coastal blend
  const drawContinent = (
    points: Array<[number, number]>,
    baseFill: string,
    shelfColor = 'rgba(18, 64, 102, 0.45)'
  ) => {
    // Coastal Shelf Halo
    ctx.strokeStyle = shelfColor;
    ctx.lineWidth = 14;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    points.forEach(([lat, lng], idx) => {
      const [px, py] = toCanvas(lat, lng);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.stroke();

    // Landmass Base
    ctx.fillStyle = baseFill;
    ctx.strokeStyle = '#1e3347';
    ctx.lineWidth = 2;
    ctx.beginPath();
    points.forEach(([lat, lng], idx) => {
      const [px, py] = toCanvas(lat, lng);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  // --- CONTINENT DEFINITIONS ---

  // North America
  drawContinent([
    [70, -165], [72, -135], [70, -90], [62, -65], [50, -55], [45, -65],
    [32, -80], [25, -80], [15, -90], [8, -78], [15, -95], [22, -105],
    [32, -118], [48, -125], [58, -140], [65, -168]
  ], '#253e34'); // Forest green / terrain

  // Greenland
  drawContinent([
    [82, -40], [80, -20], [70, -22], [60, -45], [68, -55], [78, -60]
  ], '#d5e2eb'); // Glacial ice

  // South America
  drawContinent([
    [12, -75], [5, -50], [-5, -35], [-22, -40], [-40, -60], [-54, -70],
    [-45, -75], [-20, -70], [-5, -80], [8, -78]
  ], '#1f422e'); // Amazon lush green

  // Europe
  drawContinent([
    [70, 25], [60, 30], [55, 12], [50, -5], [43, -9], [36, -6],
    [36, -2], [38, 24], [45, 14], [45, 30], [55, 38], [65, 40]
  ], '#2c4a3b');

  // United Kingdom & Ireland
  drawContinent([[58, -4], [56, 0], [50, 1], [50, -5], [54, -5]], '#2c4a3b');
  drawContinent([[55, -8], [52, -6], [52, -10], [54, -10]], '#2c4a3b');

  // Africa
  drawContinent([
    [37, 10], [32, 32], [28, 34], [12, 51], [5, 48], [-10, 40],
    [-34, 20], [-34, 18], [-20, 12], [0, 9], [5, 2], [5, -10],
    [15, -17], [28, -13], [35, -5]
  ], '#3a4430'); // Mixed Savanna / Sahara

  // Sahara Desert Overlay on Northern Africa
  const saharaGrad = ctx.createLinearGradient(0, toCanvas(35, 0)[1], 0, toCanvas(15, 0)[1]);
  saharaGrad.addColorStop(0, 'rgba(164, 134, 88, 0.85)');
  saharaGrad.addColorStop(1, 'rgba(92, 108, 64, 0.4)');
  ctx.fillStyle = saharaGrad;
  ctx.beginPath();
  const [s1x, s1y] = toCanvas(36, -8);
  const [s2x, s2y] = toCanvas(32, 35);
  const [s3x, s3y] = toCanvas(14, 45);
  const [s4x, s4y] = toCanvas(12, -16);
  ctx.moveTo(s1x, s1y);
  ctx.lineTo(s2x, s2y);
  ctx.lineTo(s3x, s3y);
  ctx.lineTo(s4x, s4y);
  ctx.closePath();
  ctx.fill();

  // Asia & Siberia
  drawContinent([
    [75, 100], [70, 140], [65, 175], [55, 160], [45, 145], [38, 128],
    [30, 122], [20, 110], [10, 105], [10, 80], [22, 70], [25, 60],
    [15, 50], [28, 48], [40, 48], [42, 60], [55, 60], [65, 75]
  ], '#2e4839');

  // Arabian Peninsula (Golden Sand Desert)
  drawContinent([
    [30, 35], [28, 50], [24, 58], [15, 52], [13, 44], [22, 38]
  ], '#9c8156');

  // Indian Subcontinent
  drawContinent([
    [26, 70], [28, 85], [20, 88], [8, 78], [18, 73]
  ], '#2a4c38');

  // Southeast Asia & Indonesia Archipelago
  drawContinent([[20, 100], [10, 108], [2, 104], [6, 98], [16, 98]], '#234a33');
  // Sumatra, Java, Borneo, Philippines
  const drawIslands = (latLngs: Array<[number, number]>, radius: number) => {
    latLngs.forEach(([lat, lng]) => {
      const [ix, iy] = toCanvas(lat, lng);
      ctx.fillStyle = '#234a33';
      ctx.beginPath();
      ctx.arc(ix, iy, radius, 0, Math.PI * 2);
      ctx.fill();
    });
  };
  drawIslands([[-1, 102], [-7, 110], [1, 114], [-3, 120], [-4, 138], [13, 122], [8, 125]], 6);

  // Japan
  drawContinent([
    [45, 142], [40, 140], [35, 136], [32, 130], [35, 134], [43, 144]
  ], '#274b39');

  // Australia
  drawContinent([
    [-12, 132], [-14, 142], [-22, 150], [-35, 148], [-38, 140],
    [-34, 118], [-22, 114], [-16, 124]
  ], '#8c6843'); // Outback Red Earth

  // New Zealand
  drawContinent([[-36, 174], [-40, 176], [-44, 170], [-46, 168], [-42, 172]], '#274737');

  // Antarctica
  drawContinent([
    [-65, -180], [-68, -120], [-72, -60], [-66, 0], [-68, 60],
    [-65, 120], [-67, 180], [-90, 180], [-90, -180]
  ], '#eef5fc'); // Polar ice

  // 2. High-Altitude Mountain Chains & Snow Ridges (Alps, Rockies, Andes, Himalayas)
  const drawMountainRidge = (coords: Array<[number, number]>, width = 5) => {
    ctx.strokeStyle = 'rgba(215, 230, 245, 0.65)';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    coords.forEach(([lat, lng], idx) => {
      const [mx, my] = toCanvas(lat, lng);
      if (idx === 0) ctx.moveTo(mx, my);
      else ctx.lineTo(mx, my);
    });
    ctx.stroke();
  };

  // Himalayas
  drawMountainRidge([[28, 75], [32, 85], [30, 95]], 7);
  // Andes
  drawMountainRidge([[5, -75], [-15, -72], [-35, -70], [-50, -72]], 4);
  // Rockies
  drawMountainRidge([[60, -130], [50, -115], [38, -106]], 5);
  // Alps
  drawMountainRidge([[46, 7], [47, 11], [46, 14]], 4);

  // 3. Fine Island Dusting & Coastal Micro-details
  for (let i = 0; i < 180; i++) {
    const rx = Math.random() * canvas.width;
    const ry = Math.random() * canvas.height;
    ctx.fillStyle = 'rgba(28, 54, 42, 0.7)';
    ctx.beginPath();
    ctx.arc(rx, ry, Math.random() * 2.5 + 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Generate High-Res Night City Lights Texture
export function createHighResEarthNightTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Deep space black / dark blue background
  ctx.fillStyle = '#02050b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const toCanvas = (lat: number, lng: number): [number, number] => {
    const x = ((lng + 180) / 360) * canvas.width;
    const y = ((90 - lat) / 180) * canvas.height;
    return [x, y];
  };

  // Major Metropolitan Centers with Golden Amber Glows
  const cityClusters: Array<{ lat: number; lng: number; radius: number; intensity: number }> = [
    // North America Megalopolises
    { lat: 40.71, lng: -74.0, radius: 48, intensity: 1.0 }, // New York
    { lat: 34.05, lng: -118.24, radius: 42, intensity: 0.95 }, // Los Angeles
    { lat: 41.87, lng: -87.62, radius: 36, intensity: 0.9 }, // Chicago
    { lat: 37.77, lng: -122.41, radius: 32, intensity: 0.9 }, // SF Bay Area
    { lat: 29.76, lng: -95.36, radius: 30, intensity: 0.85 }, // Houston
    { lat: 33.74, lng: -84.38, radius: 28, intensity: 0.85 }, // Atlanta
    { lat: 25.76, lng: -80.19, radius: 28, intensity: 0.9 }, // Miami
    { lat: 19.43, lng: -99.13, radius: 34, intensity: 0.85 }, // Mexico City
    { lat: 43.65, lng: -79.38, radius: 30, intensity: 0.85 }, // Toronto

    // Europe
    { lat: 51.5, lng: -0.12, radius: 46, intensity: 1.0 }, // London
    { lat: 48.85, lng: 2.35, radius: 42, intensity: 0.95 }, // Paris
    { lat: 52.52, lng: 13.4, radius: 32, intensity: 0.85 }, // Berlin
    { lat: 52.36, lng: 4.9, radius: 35, intensity: 0.9 }, // Amsterdam/Randstad
    { lat: 41.9, lng: 12.49, radius: 30, intensity: 0.85 }, // Rome
    { lat: 40.41, lng: -3.7, radius: 30, intensity: 0.85 }, // Madrid
    { lat: 55.75, lng: 37.61, radius: 36, intensity: 0.9 }, // Moscow

    // East Asia & SE Asia
    { lat: 35.67, lng: 139.65, radius: 56, intensity: 1.0 }, // Tokyo Megacity
    { lat: 31.23, lng: 121.47, radius: 52, intensity: 1.0 }, // Shanghai
    { lat: 39.9, lng: 116.4, radius: 44, intensity: 0.95 }, // Beijing
    { lat: 22.31, lng: 114.16, radius: 48, intensity: 1.0 }, // Hong Kong / Pearl River Delta
    { lat: 37.56, lng: 126.97, radius: 44, intensity: 0.95 }, // Seoul
    { lat: 1.35, lng: 103.81, radius: 32, intensity: 0.95 }, // Singapore
    { lat: 13.75, lng: 100.5, radius: 32, intensity: 0.85 }, // Bangkok
    { lat: 14.59, lng: 120.98, radius: 30, intensity: 0.85 }, // Manila

    // South Asia & Middle East
    { lat: 19.07, lng: 72.87, radius: 42, intensity: 0.9 }, // Mumbai
    { lat: 28.61, lng: 77.2, radius: 40, intensity: 0.9 }, // Delhi
    { lat: 25.2, lng: 55.27, radius: 36, intensity: 1.0 }, // Dubai / Gulf Coast
    { lat: 24.71, lng: 46.67, radius: 28, intensity: 0.85 }, // Riyadh
    { lat: 30.04, lng: 31.23, radius: 36, intensity: 0.9 }, // Cairo / Nile Belt

    // Southern Hemisphere
    { lat: -23.55, lng: -46.63, radius: 42, intensity: 0.9 }, // São Paulo
    { lat: -22.9, lng: -43.17, radius: 35, intensity: 0.85 }, // Rio de Janeiro
    { lat: -34.6, lng: -58.38, radius: 34, intensity: 0.85 }, // Buenos Aires
    { lat: -33.86, lng: 151.2, radius: 34, intensity: 0.9 }, // Sydney
    { lat: -37.81, lng: 144.96, radius: 32, intensity: 0.85 }, // Melbourne
    { lat: -26.2, lng: 28.04, radius: 30, intensity: 0.85 }, // Johannesburg
  ];

  cityClusters.forEach(({ lat, lng, radius, intensity }) => {
    const [cx, cy] = toCanvas(lat, lng);

    // Warm Amber Outer Atmospheric Glow
    const cityGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    cityGrad.addColorStop(0, `rgba(255, 220, 140, ${0.95 * intensity})`);
    cityGrad.addColorStop(0.2, `rgba(244, 162, 97, ${0.8 * intensity})`);
    cityGrad.addColorStop(0.55, `rgba(224, 122, 95, ${0.35 * intensity})`);
    cityGrad.addColorStop(1, 'rgba(224, 122, 95, 0)');
    ctx.fillStyle = cityGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // High Density Road & Neighborhood Network Points
    const numPoints = Math.floor(18 * intensity);
    for (let p = 0; p < numPoints; p++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * radius * 0.9;
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist;

      ctx.fillStyle = 'rgba(255, 248, 220, 0.95)';
      ctx.beginPath();
      ctx.arc(px, py, Math.random() * 1.5 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Connecting Highway Veins between US East/West and Europe
  const drawHighway = (fromLat: number, fromLng: number, toLat: number, toLng: number) => {
    const [x1, y1] = toCanvas(fromLat, fromLng);
    const [x2, y2] = toCanvas(toLat, toLng);
    ctx.strokeStyle = 'rgba(244, 162, 97, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  drawHighway(40.71, -74.0, 41.87, -87.62); // NY - Chicago
  drawHighway(41.87, -87.62, 37.77, -122.41); // Chicago - SF
  drawHighway(51.5, -0.12, 48.85, 2.35); // London - Paris
  drawHighway(48.85, 2.35, 52.52, 13.4); // Paris - Berlin
  drawHighway(35.67, 139.65, 34.69, 135.5); // Tokyo - Osaka

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Generate Realistic Clouds Layer Texture
export function createHighResEarthCloudsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. Equatorial Intertropical Convergence Zone (ITCZ) Cloud Bands
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * canvas.width;
    const y = canvas.height * 0.45 + (Math.random() - 0.5) * (canvas.height * 0.22);
    const rx = Math.random() * 80 + 25;
    const ry = Math.random() * 22 + 6;
    const rot = (Math.random() - 0.5) * 0.35;

    const grad = ctx.createRadialGradient(x, y, 0, x, y, rx);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.18)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. Swirling Mid-Latitude Cyclones (North Atlantic & North Pacific Spirals)
  const drawCyclone = (cx: number, cy: number, radius: number, arms = 3) => {
    for (let a = 0; a < arms; a++) {
      const baseAngle = (a * Math.PI * 2) / arms;
      for (let step = 0; step < 40; step++) {
        const theta = baseAngle + step * 0.12;
        const r = (step / 40) * radius;
        const px = cx + Math.cos(theta) * r;
        const py = cy + Math.sin(theta) * r * 0.6;
        const spotRadius = (1 - step / 45) * 16 + 4;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, spotRadius);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
        grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.15)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, spotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  drawCyclone(canvas.width * 0.35, canvas.height * 0.28, 90); // North Atlantic
  drawCyclone(canvas.width * 0.85, canvas.height * 0.25, 110); // North Pacific
  drawCyclone(canvas.width * 0.6, canvas.height * 0.72, 85); // Southern Ocean

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Generate Ocean Specular Mask (White = Ocean Reflects Sun, Black = Land Absorbs)
export function createEarthSpecularTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Default ocean is pure white (mirror specular)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Overlay continents as dark gray / black (diffuse land)
  const toCanvas = (lat: number, lng: number): [number, number] => {
    const x = ((lng + 180) / 360) * canvas.width;
    const y = ((90 - lat) / 180) * canvas.height;
    return [x, y];
  };

  const drawLandMask = (points: Array<[number, number]>) => {
    ctx.fillStyle = '#080808';
    ctx.beginPath();
    points.forEach(([lat, lng], idx) => {
      const [px, py] = toCanvas(lat, lng);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
  };

  drawLandMask([
    [70, -165], [72, -135], [70, -90], [62, -65], [50, -55], [45, -65],
    [32, -80], [25, -80], [15, -90], [8, -78], [15, -95], [22, -105],
    [32, -118], [48, -125], [58, -140], [65, -168]
  ]);
  drawLandMask([[12, -75], [5, -50], [-5, -35], [-22, -40], [-40, -60], [-54, -70], [-45, -75], [-5, -80]]);
  drawLandMask([[70, 25], [60, 30], [55, 12], [50, -5], [43, -9], [36, -6], [38, 24], [55, 38]]);
  drawLandMask([[37, 10], [32, 32], [28, 34], [12, 51], [-34, 20], [-20, 12], [5, -10], [28, -13]]);
  drawLandMask([[75, 100], [70, 140], [65, 175], [55, 160], [38, 128], [20, 110], [10, 80], [25, 60], [55, 60]]);
  drawLandMask([[-12, 132], [-14, 142], [-22, 150], [-35, 148], [-34, 118], [-16, 124]]);
  drawLandMask([[-65, -180], [-68, -120], [-72, -60], [-66, 0], [-68, 60], [-65, 180], [-90, 180], [-90, -180]]);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}
