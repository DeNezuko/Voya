import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createEarthSystem, EarthSystem } from './Earth';
import { createCelestialStarfield } from './Stars';

export interface Hero3DSceneProps {
  mouseX: number;
  mouseY: number;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ mouseX, mouseY }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const earthSystemRef = useRef<EarthSystem | null>(null);
  const starsSystemRef = useRef<{ starsObject: THREE.Points; updateStars: () => void } | null>(null);
  const animFrameIdRef = useRef<number>(0);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Perspective Camera (Large Earth viewing perspective)
    const isMobile = width < 768;
    const cameraDistance = isMobile ? 8.2 : 7.0;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, cameraDistance);
    cameraRef.current = camera;

    // 3. WebGL Renderer with High-Performance Config
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2.0));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    } catch (e) {
      console.warn('WebGL context failed to initialize, using fallback', e);
      setWebglError(true);
      return;
    }

    // 4. Directional Sun and Ambient Lighting
    const sunLight = new THREE.DirectionalLight(0xffb87a, 3.4);
    sunLight.position.set(6, 2.5, 4.5);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x38659e, 0.9);
    fillLight.position.set(-6, -2, -3);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0x111624, 1.2);
    scene.add(ambientLight);

    // 5. Celestial Background Stars
    const starCount = isMobile ? 450 : 850;
    const stars = createCelestialStarfield(starCount);
    scene.add(stars.starsObject);
    starsSystemRef.current = stars;

    // 6. 3D Earth System (Earth Sphere + Day/Night Shader + Night Lights + Clouds + Atmosphere + 3D Flight & Airplane)
    const earthRadius = isMobile ? 2.2 : 2.5;
    const earthSystem = createEarthSystem(earthRadius);
    // Position Earth centered with slight vertical offset to frame typography
    earthSystem.earthGroup.position.set(0, isMobile ? 0.2 : 0.05, 0);
    scene.add(earthSystem.earthGroup);
    scene.add(earthSystem.atmosphereMesh);
    earthSystemRef.current = earthSystem;

    // 7. Responsive Window Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const mobile = w < 768;

      camera.aspect = w / h;
      camera.position.z = mobile ? 8.2 : 7.0;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 8. 60 FPS Continuous Render Loop with Damped Parallax Lerp
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      // Mouse Parallax Lerping
      targetTiltX = mouseY * 0.15;
      targetTiltY = mouseX * 0.22;
      currentTiltX += (targetTiltX - currentTiltX) * 0.045;
      currentTiltY += (targetTiltY - currentTiltY) * 0.045;

      if (earthSystemRef.current) {
        // Continuous 360 rotation & internal systems update
        earthSystemRef.current.updateEarth(0.016);

        // Apply gentle parallax tilt to Earth group
        earthSystemRef.current.earthGroup.rotation.x = 0.16 + currentTiltX;
        earthSystemRef.current.earthGroup.rotation.z = -0.06 + currentTiltY * 0.4;

        // Keep atmosphere aligned with Earth position
        earthSystemRef.current.atmosphereMesh.position.copy(earthSystemRef.current.earthGroup.position);
      }

      if (starsSystemRef.current) {
        starsSystemRef.current.updateStars();
        starsSystemRef.current.starsObject.position.x = mouseX * -0.2;
        starsSystemRef.current.starsObject.position.y = mouseY * -0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement);
      }
      renderer.dispose();
      earthSystem.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      {/* ThreeJS Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Fallback & Layered Enhancements */}
      {webglError && <div className="absolute inset-0 bg-[#0A0C10]" />}

      {/* Radial Center Vignette: Enhances Typography Contrast without obscuring the Earth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_48%,rgba(10,12,16,0.55),rgba(10,12,16,0.15)_60%,transparent_100%)] pointer-events-none" />

      {/* Top & Bottom Cinematic Edge Blends */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#0B0D13] via-[#0B0D13]/70 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/85 to-transparent pointer-events-none" />
    </div>
  );
};
