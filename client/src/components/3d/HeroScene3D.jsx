import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

/**
 * HeroScene3D — World-Class 3D Luxury Automotive Studio & Scroll Story Engine
 * Built with Three.js WebGL. Features dynamic studio lighting, procedural executive vehicle,
 * reflective showroom turntable, interactive drag-orbit, 3D hotspots, and seamless scroll-driven camera choreography.
 */
const HeroScene3D = ({
  scrollProgress = 0,
  activeHotspot = null,
  onSelectHotspot = () => {},
  className = '',
}) => {
  const mountRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const userRotationRef = useRef(0);
  const targetUserRotationRef = useRef(0);
  const [webglSupported, setWebglSupported] = useState(true);
  const [hotspotScreenCoords, setHotspotScreenCoords] = useState([]);
  const sceneElementsRef = useRef(null);

  // 3D Hotspot definitions relative to vehicle center
  const HOTSPOTS_DATA = [
    {
      id: 'interior',
      label: 'Executive Interior',
      desc: 'Nappa leather, dual-zone climate, acoustic isolation',
      pos: new THREE.Vector3(0.35, 0.7, 0.2),
    },
    {
      id: 'safety',
      label: 'Chauffeur Assurance',
      desc: 'Verified professional drivers & real-time telemetry',
      pos: new THREE.Vector3(-0.6, 0.8, -0.6),
    },
    {
      id: 'lighting',
      label: 'Adaptive LED Matrix',
      desc: 'Crystal matrix headlights with high-illumination beams',
      pos: new THREE.Vector3(0, 0.45, 2.3),
    },
    {
      id: 'luggage',
      label: 'Spacious Trunk',
      desc: 'Holds 3 large suitcases + executive carry-on bags',
      pos: new THREE.Vector3(0, 0.55, -2.1),
    },
  ];

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Verify WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    // 1. Scene & Atmosphere Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030712');
    scene.fog = new THREE.FogExp2('#030712', 0.035);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(3.2, 1.3, 4.6);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // 4. Lighting Rig (Luxury Studio Showroom)
    const ambientLight = new THREE.AmbientLight('#1e293b', 1.2);
    scene.add(ambientLight);

    // Key softbox light from top-left
    const keyLight = new THREE.DirectionalLight('#ffffff', 3.2);
    keyLight.position.set(4, 7, 3);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 25;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Rim backlight (electric azure blue)
    const rimLight = new THREE.DirectionalLight('#38bdf8', 4.5);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    // Front fill light
    const frontFill = new THREE.DirectionalLight('#94a3b8', 1.8);
    frontFill.position.set(0, 2, 6);
    scene.add(frontFill);

    // Subtle underglow light (GoRido Blue)
    const underGlow = new THREE.PointLight('#2563eb', 3.5, 7);
    underGlow.position.set(0, 0.15, 0);
    scene.add(underGlow);

    // Airport runway lights (Activated during later scroll phases)
    const runwayLightsGroup = new THREE.Group();
    const runwayLightCount = 14;
    const runwayPositions = [];
    for (let i = 0; i < runwayLightCount; i++) {
      const z = -15 + i * 4;
      // Left side runway lamp (Cyan)
      const leftLamp = new THREE.PointLight('#38bdf8', 0, 8);
      leftLamp.position.set(-3.2, 0.1, z);
      runwayLightsGroup.add(leftLamp);

      // Right side runway lamp (Amber/Gold)
      const rightLamp = new THREE.PointLight('#f59e0b', 0, 8);
      rightLamp.position.set(3.2, 0.1, z);
      runwayLightsGroup.add(rightLamp);

      runwayPositions.push({ leftLamp, rightLamp });
    }
    scene.add(runwayLightsGroup);

    // 5. Studio Stage / Turntable Platform
    const stageGroup = new THREE.Group();

    // Reflective Circular Center Disk
    const stageGeo = new THREE.CylinderGeometry(4.2, 4.4, 0.15, 64);
    const stageMat = new THREE.MeshStandardMaterial({
      color: '#080e1e',
      roughness: 0.18,
      metalness: 0.85,
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.position.y = -0.075;
    stage.receiveShadow = true;
    stageGroup.add(stage);

    // Stage Glowing Bezel Ring
    const ringGeo = new THREE.RingGeometry(4.15, 4.3, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    stageGroup.add(ring);

    // Outer Studio Grid Floor
    const floorGeo = new THREE.PlaneGeometry(80, 80);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#030712',
      roughness: 0.45,
      metalness: 0.3,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.08;
    floor.receiveShadow = true;
    stageGroup.add(floor);

    // Grid wire accents on floor
    const gridHelper = new THREE.GridHelper(60, 40, '#1e293b', '#0f172a');
    gridHelper.position.y = -0.07;
    stageGroup.add(gridHelper);

    scene.add(stageGroup);

    // 6. Realistic Procedural Luxury Executive Vehicle (Mercedes / BMW styling)
    const vehicleGroup = new THREE.Group();

    // Car Body Paint Material (Rich Deep Sapphire / Obsidian with Clearcoat)
    const paintMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c1427'),
      metalness: 0.9,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
    });

    // Chrome Accent Material
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      metalness: 0.98,
      roughness: 0.05,
    });

    // Dark Tinted Glass Material
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: '#080c16',
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.85,
      transparent: true,
      opacity: 0.92,
      ior: 1.52,
    });

    // Tire Rubber Material
    const rubberMaterial = new THREE.MeshStandardMaterial({
      color: '#111827',
      roughness: 0.85,
      metalness: 0.1,
    });

    // Alloy Wheel Rim Material
    const rimMaterial = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.95,
      roughness: 0.1,
    });

    // Main Lower Chassis
    const lowerBodyGeo = new THREE.BoxGeometry(1.85, 0.46, 4.4);
    // Bevel shape slightly by scaling vertices or combining shapes
    const lowerBody = new THREE.Mesh(lowerBodyGeo, paintMaterial);
    lowerBody.position.y = 0.45;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    vehicleGroup.add(lowerBody);

    // Aerodynamic Hood Curve
    const hoodGeo = new THREE.BoxGeometry(1.8, 0.18, 1.4);
    const hood = new THREE.Mesh(hoodGeo, paintMaterial);
    hood.position.set(0, 0.64, 1.25);
    hood.rotation.x = -0.04;
    hood.castShadow = true;
    vehicleGroup.add(hood);

    // Sleek Cabin & Roof
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.58, 2.3);
    const cabin = new THREE.Mesh(cabinGeo, paintMaterial);
    cabin.position.set(0, 0.92, -0.15);
    cabin.castShadow = true;
    vehicleGroup.add(cabin);

    // Windshield (Front Glass)
    const frontWindshieldGeo = new THREE.PlaneGeometry(1.5, 0.72);
    const frontWindshield = new THREE.Mesh(frontWindshieldGeo, glassMaterial);
    frontWindshield.position.set(0, 0.94, 0.95);
    frontWindshield.rotation.x = -Math.PI / 3.4;
    vehicleGroup.add(frontWindshield);

    // Rear Windshield (Back Glass)
    const rearWindshieldGeo = new THREE.PlaneGeometry(1.5, 0.65);
    const rearWindshield = new THREE.Mesh(rearWindshieldGeo, glassMaterial);
    rearWindshield.position.set(0, 0.95, -1.25);
    rearWindshield.rotation.x = Math.PI / 3.4;
    rearWindshield.rotation.y = Math.PI;
    vehicleGroup.add(rearWindshield);

    // Side Windows
    const sideWindowGeo = new THREE.BoxGeometry(1.62, 0.42, 1.8);
    const sideWindows = new THREE.Mesh(sideWindowGeo, glassMaterial);
    sideWindows.position.set(0, 0.95, -0.1);
    vehicleGroup.add(sideWindows);

    // Chrome Window Surrounds (Trims)
    const chromeTrimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 1.9), chromeMaterial);
    chromeTrimLeft.position.set(0.82, 1.15, -0.1);
    vehicleGroup.add(chromeTrimLeft);

    const chromeTrimRight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 1.9), chromeMaterial);
    chromeTrimRight.position.set(-0.82, 1.15, -0.1);
    vehicleGroup.add(chromeTrimRight);

    // Front Signature Radiator Grille
    const grilleGeo = new THREE.BoxGeometry(0.9, 0.28, 0.08);
    const grilleMat = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      metalness: 0.9,
      roughness: 0.2,
    });
    const grille = new THREE.Mesh(grilleGeo, grilleMat);
    grille.position.set(0, 0.48, 2.22);
    vehicleGroup.add(grille);

    // Grille Chrome Frame
    const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.32, 0.04), chromeMaterial);
    grilleFrame.position.set(0, 0.48, 2.2);
    vehicleGroup.add(grilleFrame);

    // Front Headlights (Crystal LED Matrix)
    const headlightGeo = new THREE.BoxGeometry(0.38, 0.12, 0.15);
    const headlightMat = new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      emissive: '#38bdf8',
      emissiveIntensity: 2.8,
      roughness: 0.1,
    });

    const leftHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
    leftHeadlight.position.set(0.66, 0.54, 2.18);
    leftHeadlight.rotation.y = -0.15;
    vehicleGroup.add(leftHeadlight);

    const rightHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
    rightHeadlight.position.set(-0.66, 0.54, 2.18);
    rightHeadlight.rotation.y = 0.15;
    vehicleGroup.add(rightHeadlight);

    // Headlight Projector Beams (Cones of Light)
    const beamGeo = new THREE.ConeGeometry(1.2, 5, 32, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const leftBeam = new THREE.Mesh(beamGeo, beamMat);
    leftBeam.position.set(0.66, 0.52, 4.6);
    leftBeam.rotation.x = Math.PI / 2;
    vehicleGroup.add(leftBeam);

    const rightBeam = new THREE.Mesh(beamGeo, beamMat);
    rightBeam.position.set(-0.66, 0.52, 4.6);
    rightBeam.rotation.x = Math.PI / 2;
    vehicleGroup.add(rightBeam);

    // Rear Taillights (Connected Signature LED Lightbar)
    const taillightGeo = new THREE.BoxGeometry(1.7, 0.08, 0.08);
    const taillightMat = new THREE.MeshStandardMaterial({
      color: '#7f1d1d',
      emissive: '#ef4444',
      emissiveIntensity: 3.5,
      roughness: 0.2,
    });
    const taillightBar = new THREE.Mesh(taillightGeo, taillightMat);
    taillightBar.position.set(0, 0.58, -2.21);
    vehicleGroup.add(taillightBar);

    // 4 Wheels (Detailed Rims, Brake Discs, Rubber Tires)
    const createWheel = (x, z) => {
      const wheelGroup = new THREE.Group();

      // Rubber Tire
      const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.24, 32);
      const tire = new THREE.Mesh(tireGeo, rubberMaterial);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;
      wheelGroup.add(tire);

      // Alloy Wheel Rim
      const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.25, 16);
      const rim = new THREE.Mesh(rimGeo, rimMaterial);
      rim.rotation.z = Math.PI / 2;
      wheelGroup.add(rim);

      // Center Spoke Hub
      const spokeGeo = new THREE.BoxGeometry(0.04, 0.44, 0.255);
      for (let s = 0; s < 5; s++) {
        const spoke = new THREE.Mesh(spokeGeo, chromeMaterial);
        spoke.rotation.x = (s * Math.PI) / 2.5;
        wheelGroup.add(spoke);
      }

      wheelGroup.position.set(x, 0.36, z);
      return wheelGroup;
    };

    const wheels = [
      createWheel(0.94, 1.3),
      createWheel(-0.94, 1.3),
      createWheel(0.94, -1.3),
      createWheel(-0.94, -1.3),
    ];
    wheels.forEach((w) => vehicleGroup.add(w));

    // Vehicle Contact Shadow
    const shadowGeo = new THREE.PlaneGeometry(2.3, 4.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.002;
    vehicleGroup.add(contactShadow);

    scene.add(vehicleGroup);

    // 7. Atmospheric Floating Dust Motes & Ambient Particles
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = Math.random() * 6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#60a5fa',
      size: 0.035,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Save refs for animation loop
    sceneElementsRef.current = {
      scene,
      camera,
      renderer,
      vehicleGroup,
      stageGroup,
      leftBeam,
      rightBeam,
      runwayPositions,
      underGlow,
      particles,
      wheels,
    };

    // 8. Animation & Render Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth user drag rotation with damping
      userRotationRef.current += (targetUserRotationRef.current - userRotationRef.current) * 0.08;

      // Base idle subtle vehicle rotation + user manual drag
      const baseRotationY = scrollProgress < 0.8 ? userRotationRef.current : 0;
      vehicleGroup.rotation.y = baseRotationY;

      // Slowly float particles upwards
      const positions = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.003;
        if (positions[i * 3 + 1] > 6) positions[i * 3 + 1] = 0.2;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Stage slow ambient glow rotation
      stage.rotation.y = elapsedTime * 0.04;

      // 9. Scroll-Driven Camera & Lighting Interpolation
      const p = Math.max(0, Math.min(1, scrollProgress));

      // Keyframe Camera Path:
      // p=0.0: Dynamic 3/4 Front Glory Angle (3.2, 1.25, 4.4) -> lookAt(0, 0.5, 0.4)
      // p=0.3: Orbiting Side/Quarter Pan (-3.2, 1.35, 3.8) -> lookAt(0, 0.6, 0)
      // p=0.6: Dramatic Direct Front Power Stance (0, 0.95, 5.0) -> lookAt(0, 0.55, 1.0)
      // p=0.85 -> 1.0: Transition to Airport: Highway chase cam (0, 1.6, -4.8) looking forward as vehicle drives forward
      let camX, camY, camZ;
      let targetX = 0,
        targetY = 0.55,
        targetZ = 0;

      if (p < 0.35) {
        const t = p / 0.35;
        // Ease from Front-Right to Side-Left orbit
        camX = THREE.MathUtils.lerp(3.2, -3.2, t);
        camY = THREE.MathUtils.lerp(1.25, 1.35, t);
        camZ = THREE.MathUtils.lerp(4.4, 3.8, t);
        targetX = THREE.MathUtils.lerp(0, 0, t);
        targetZ = THREE.MathUtils.lerp(0.4, 0, t);
      } else if (p < 0.75) {
        const t = (p - 0.35) / 0.4;
        // Orbit around to aggressive front profile
        camX = THREE.MathUtils.lerp(-3.2, 0, t);
        camY = THREE.MathUtils.lerp(1.35, 0.95, t);
        camZ = THREE.MathUtils.lerp(3.8, 5.0, t);
        targetZ = THREE.MathUtils.lerp(0, 0.9, t);
      } else {
        const t = (p - 0.75) / 0.25;
        // Glide behind vehicle as it takes off on the airport runway
        camX = THREE.MathUtils.lerp(0, 0.6, t);
        camY = THREE.MathUtils.lerp(0.95, 1.6, t);
        camZ = THREE.MathUtils.lerp(5.0, 6.2, t);
        targetZ = THREE.MathUtils.lerp(0.9, -2.0, t);

        // Animate vehicle forward & spin wheels in runway transition mode
        vehicleGroup.position.z = -t * 8;
        wheels.forEach((w) => {
          w.rotation.x += 0.2;
        });

        // Activate runway lights
        runwayPositions.forEach((rp) => {
          rp.leftLamp.intensity = THREE.MathUtils.lerp(0, 4.5, t);
          rp.rightLamp.intensity = THREE.MathUtils.lerp(0, 4.0, t);
        });
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(targetX, targetY, targetZ);

      // Calculate 2D Screen projection coordinates for hotspots
      const projectedHotspots = HOTSPOTS_DATA.map((spot) => {
        const worldPos = spot.pos.clone().applyMatrix4(vehicleGroup.matrixWorld);
        const screenPos = worldPos.clone().project(camera);
        const x = (screenPos.x * 0.5 + 0.5) * mount.clientWidth;
        const y = (-(screenPos.y * 0.5) + 0.5) * mount.clientHeight;
        const isBehind = screenPos.z > 1.0;
        return {
          ...spot,
          screenX: x,
          screenY: y,
          visible: !isBehind && p < 0.75,
        };
      });
      setHotspotScreenCoords(projectedHotspots);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 10. Resize Observer
    const handleResize = () => {
      if (!mount) return;
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      stageGeo.dispose();
      stageMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  // Drag & Swipe Interaction Handlers (Desktop + Mobile)
  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX || (e.touches && e.touches[0].clientX) || 0,
      y: e.clientY || (e.touches && e.touches[0].clientY) || 0,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = currentX - dragStartRef.current.x;
    targetUserRotationRef.current += deltaX * 0.006;
    dragStartRef.current.x = currentX;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className={`relative w-full h-full select-none ${className}`}
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
      data-cursor="drag"
    >
      {/* 3D WebGL Mount */}
      <div ref={mountRef} className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing" />

      {/* WebGL Fallback for Legacy Devices */}
      {!webglSupported && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-black p-6 text-center">
          <div className="max-w-md">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-white font-bold text-xl mb-2">High-Performance Chauffeur Mobility</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Experience verified luxury vehicles and transparent outstation mobility across India.
            </p>
          </div>
        </div>
      )}

      {/* Interactive 3D Hotspot Overlays */}
      {webglSupported &&
        hotspotScreenCoords.map((spot) => {
          if (!spot.visible) return null;
          const isActive = activeHotspot === spot.id;

          return (
            <div
              key={spot.id}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-auto transition-opacity duration-300"
              style={{
                left: `${spot.screenX}px`,
                top: `${spot.screenY}px`,
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot(isActive ? null : spot.id);
                }}
                className="relative group flex items-center justify-center"
                aria-label={spot.label}
              >
                {/* Pulsing Beacon Ring */}
                <span className="absolute w-7 h-7 rounded-full bg-blue-500/30 animate-ping" />

                {/* Core Hotspot Button */}
                <span
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-500 border-white scale-125 shadow-[0_0_15px_rgba(59,130,246,0.9)]'
                      : 'bg-slate-950/80 border-blue-400/80 group-hover:scale-110 group-hover:border-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>

                {/* Hotspot Floating Telemetry Card */}
                {isActive && (
                  <div className="absolute left-7 top-1/2 -translate-y-1/2 w-64 bg-slate-950/90 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] text-left animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400">
                        Vehicle Specification
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <h4 className="text-xs font-bold text-white leading-tight mb-1">{spot.label}</h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-normal">{spot.desc}</p>
                  </div>
                )}
              </button>
            </div>
          );
        })}

      {/* Interactive Helper Pill in Studio (Fades when user interacts) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-400 text-[11px] font-semibold tracking-wider uppercase">
        <svg className="w-3.5 h-3.5 text-blue-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        <span>Drag to rotate 3D vehicle</span>
      </div>
    </div>
  );
};

export default HeroScene3D;
