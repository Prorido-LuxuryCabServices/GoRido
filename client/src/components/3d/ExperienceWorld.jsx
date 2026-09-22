import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { createVehicleMesh } from './VehicleModel';

/**
 * ExperienceWorld — Next-Gen 3D Automotive WebGL Continuum
 * Loads authentic GLB vehicle model (`/models/luxury_car.glb`) with procedural fallback.
 * Features:
 * - Clearcoat metallic paint shader, tinted glass transmission, chrome trim, brake discs
 * - Dynamic studio softbox key light, cyan rim light, contact shadows, reflective turntable
 * - Continuous 3D world: Studio -> Airport Runway with glowing approach lamps -> Highway -> Digital Showroom -> Arrival
 * - Wheel rotation, headlight projector cones, desktop 360° drag-orbit, mobile swipe
 * - 3D telemetry hotspots
 */
const ExperienceWorld = ({
  scrollProgress = 0,
  activeCategory = 'sedan',
  activeHotspot = null,
  onSelectHotspot = () => {},
}) => {
  const mountRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const userRotationRef = useRef(0);
  const targetUserRotationRef = useRef(0);
  const worldRef = useRef(null);

  // 3D Hotspot definitions relative to vehicle center
  const HOTSPOTS = [
    {
      id: 'interior',
      label: 'Executive Interior',
      desc: 'Handcrafted Nappa leather, dual-zone climate, acoustic isolation',
      pos: new THREE.Vector3(0.35, 0.75, 0.1),
    },
    {
      id: 'safety',
      label: 'Verified Chauffeur',
      desc: 'Real-time telemetry, panic assist & background-checked drivers',
      pos: new THREE.Vector3(-0.6, 0.8, -0.6),
    },
    {
      id: 'lighting',
      label: 'Crystal LED Matrix',
      desc: 'Adaptive high-illumination matrix projector headlights',
      pos: new THREE.Vector3(0, 0.45, 2.1),
    },
    {
      id: 'luggage',
      label: 'Spacious Trunk',
      desc: 'Accommodates 3+ large bags & executive business gear',
      pos: new THREE.Vector3(0, 0.55, -2.0),
    },
  ];

  const [hotspotCoords, setHotspotCoords] = useState([]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene & Atmosphere Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030712');
    scene.fog = new THREE.FogExp2('#030712', 0.024);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 150);
    camera.position.set(2.8, 1.1, 3.8);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // 4. Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight('#1e293b', 1.1);
    scene.add(ambientLight);

    // Overhead Key Softbox
    const keyLight = new THREE.DirectionalLight('#ffffff', 3.6);
    keyLight.position.set(4.5, 7.5, 3.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Electric Azure Rim Backlight
    const rimLight = new THREE.DirectionalLight('#38bdf8', 4.8);
    rimLight.position.set(-5.5, 4.0, -4.5);
    scene.add(rimLight);

    // Front Fill Light
    const frontFill = new THREE.DirectionalLight('#94a3b8', 1.8);
    frontFill.position.set(0, 2.2, 6.5);
    scene.add(frontFill);

    // Deep Indigo Underglow
    const underGlow = new THREE.PointLight('#2563eb', 4.5, 8);
    underGlow.position.set(0, 0.12, 0);
    scene.add(underGlow);

    // 5. Studio Stage / Turntable Platform
    const stageGroup = new THREE.Group();

    // Center Stage Disk
    const stageGeo = new THREE.CylinderGeometry(4.4, 4.6, 0.15, 64);
    const stageMat = new THREE.MeshStandardMaterial({
      color: '#080e1e',
      roughness: 0.15,
      metalness: 0.88,
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.position.y = -0.075;
    stage.receiveShadow = true;
    stageGroup.add(stage);

    // Cyan Illuminated Ring Bezel
    const ringGeo = new THREE.RingGeometry(4.35, 4.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    stageGroup.add(ring);

    // Outer Studio Grid Base
    const floorGeo = new THREE.PlaneGeometry(140, 140);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#030712',
      roughness: 0.5,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.08;
    floor.receiveShadow = true;
    stageGroup.add(floor);

    const gridHelper = new THREE.GridHelper(90, 50, '#1e293b', '#0f172a');
    gridHelper.position.y = -0.07;
    stageGroup.add(gridHelper);

    scene.add(stageGroup);

    // 6. Airport Runway & Terminal Environment
    const airportGroup = new THREE.Group();

    // Runway Asphalt Strip
    const runwayGeo = new THREE.PlaneGeometry(18, 120);
    const runwayMat = new THREE.MeshStandardMaterial({
      color: '#070c18',
      roughness: 0.65,
      metalness: 0.15,
    });
    const runway = new THREE.Mesh(runwayGeo, runwayMat);
    runway.rotation.x = -Math.PI / 2;
    runway.position.set(0, -0.07, -45);
    airportGroup.add(runway);

    // Runway Center Dash Markers
    const dashGroup = new THREE.Group();
    const dashGeo = new THREE.PlaneGeometry(0.35, 3.5);
    const dashMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.75 });
    for (let i = 0; i < 22; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, -0.065, -i * 5 - 2);
      dashGroup.add(dash);
    }
    airportGroup.add(dashGroup);

    // Runway Approach Edge Lamps
    const runwayLamps = [];
    for (let i = 0; i < 16; i++) {
      const z = -4 - i * 6;
      // Left Cyan Lamp
      const leftLight = new THREE.PointLight('#38bdf8', 0, 10);
      leftLight.position.set(-6.2, 0.25, z);
      airportGroup.add(leftLight);

      // Right Amber Lamp
      const rightLight = new THREE.PointLight('#f59e0b', 0, 10);
      rightLight.position.set(6.2, 0.25, z);
      airportGroup.add(rightLight);

      runwayLamps.push({ leftLight, rightLight });
    }

    // Glowing Airport Terminal in the Distance
    const terminalGeo = new THREE.BoxGeometry(42, 7, 10);
    const terminalMat = new THREE.MeshStandardMaterial({
      color: '#091124',
      emissive: '#1e3a8a',
      emissiveIntensity: 0.7,
      roughness: 0.3,
    });
    const terminal = new THREE.Mesh(terminalGeo, terminalMat);
    terminal.position.set(0, 3.5, -85);
    airportGroup.add(terminal);

    scene.add(airportGroup);

    // 7. Highway / Expressway Road Scene
    const highwayGroup = new THREE.Group();
    const roadGeo = new THREE.PlaneGeometry(24, 140);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#050a16',
      roughness: 0.7,
      metalness: 0.1,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -0.07, -100);
    highwayGroup.add(road);

    // Distant City Skyline Illuminated Pillars
    const cityGroup = new THREE.Group();
    for (let i = 0; i < 40; i++) {
      const h = 4 + Math.random() * 12;
      const buildingGeo = new THREE.BoxGeometry(1.2 + Math.random() * 2, h, 1.2 + Math.random() * 2);
      const buildingMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#60a5fa' : '#818cf8',
        transparent: true,
        opacity: 0.3 + Math.random() * 0.4,
      });
      const building = new THREE.Mesh(buildingGeo, buildingMat);
      building.position.set(
        (Math.random() - 0.5) * 60,
        h / 2,
        -125 - Math.random() * 25
      );
      cityGroup.add(building);
    }
    highwayGroup.add(cityGroup);

    scene.add(highwayGroup);

    // 8. Vehicle Root Container & Loading Logic
    const vehicleContainer = new THREE.Group();
    scene.add(vehicleContainer);

    let vehicleWheels = [];
    let carPaintMaterial = null;

    // Headlight Projector Beams (Cones of Volumetric Light)
    const beamGeo = new THREE.ConeGeometry(1.6, 9, 32, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#bae6fd',
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const leftBeam = new THREE.Mesh(beamGeo, beamMat);
    leftBeam.position.set(0.65, 0.48, 5.0);
    leftBeam.rotation.x = Math.PI / 2;
    vehicleContainer.add(leftBeam);

    const rightBeam = new THREE.Mesh(beamGeo, beamMat);
    rightBeam.position.set(-0.65, 0.48, 5.0);
    rightBeam.rotation.x = Math.PI / 2;
    vehicleContainer.add(rightBeam);

    // Load Real GLB Car Model
    const loader = new GLTFLoader();
    loader.load(
      '/models/luxury_car.glb',
      (gltf) => {
        const glbScene = gltf.scene;

        // Auto-center and normalize scale
        const box = new THREE.Box3().setFromObject(glbScene);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scaleFactor = 4.4 / maxDim;
        glbScene.scale.setScalar(scaleFactor);

        // Adjust position so tires touch floor at y=0
        const updatedBox = new THREE.Box3().setFromObject(glbScene);
        glbScene.position.y = -updatedBox.min.y;

        // Custom Automotive Shaders Injection
        carPaintMaterial = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color('#0a1428'),
          metalness: 0.92,
          roughness: 0.12,
          clearcoat: 1.0,
          clearcoatRoughness: 0.03,
          reflectivity: 1.0,
        });

        const glassMat = new THREE.MeshPhysicalMaterial({
          color: '#050a14',
          metalness: 0.1,
          roughness: 0.02,
          transmission: 0.92,
          transparent: true,
          opacity: 0.94,
          ior: 1.52,
        });

        const chromeMat = new THREE.MeshStandardMaterial({
          color: '#f8fafc',
          metalness: 0.98,
          roughness: 0.04,
        });

        const rubberMat = new THREE.MeshStandardMaterial({
          color: '#0f172a',
          roughness: 0.88,
          metalness: 0.08,
        });

        glbScene.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;

            const name = node.name.toLowerCase();
            if (name.includes('body') || name.includes('paint') || name.includes('chassis') || name.includes('car')) {
              node.material = carPaintMaterial;
            } else if (name.includes('glass') || name.includes('windshield') || name.includes('window')) {
              node.material = glassMat;
            } else if (name.includes('wheel') || name.includes('tire') || name.includes('tyre')) {
              node.material = rubberMat;
              vehicleWheels.push(node);
            } else if (name.includes('rim') || name.includes('chrome') || name.includes('metal')) {
              node.material = chromeMat;
            }
          }
        });

        // Contact Shadow
        const shadowGeo = new THREE.PlaneGeometry(2.4, 4.8);
        const shadowMat = new THREE.MeshBasicMaterial({
          color: '#000000',
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        });
        const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
        contactShadow.rotation.x = -Math.PI / 2;
        contactShadow.position.y = 0.01;
        glbScene.add(contactShadow);

        vehicleContainer.add(glbScene);
      },
      undefined,
      (error) => {
        console.warn('Fallback to procedural high-detail vehicle mesh:', error);
        const proceduralVehicle = createVehicleMesh('sedan', '#0c1427');
        vehicleContainer.add(proceduralVehicle.group);
        vehicleWheels = proceduralVehicle.wheels;
        carPaintMaterial = proceduralVehicle.paintMaterial;
      }
    );

    // 9. Atmospheric Particles
    const particleCount = 180;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 22;
      particlePositions[i * 3 + 1] = Math.random() * 8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 35;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#60a5fa',
      size: 0.035,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Save world reference
    worldRef.current = {
      scene,
      camera,
      renderer,
      vehicleContainer,
    };

    // 10. Animation & Render Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const p = Math.max(0, Math.min(1, scrollProgress));

      // Damping user drag rotation
      userRotationRef.current += (targetUserRotationRef.current - userRotationRef.current) * 0.08;

      // Subtle stage rotation
      stage.rotation.y = elapsedTime * 0.03;

      // Particles drift upward
      const positions = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.003;
        if (positions[i * 3 + 1] > 8) positions[i * 3 + 1] = 0.2;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // ========================================================
      // CONTINUOUS UNIFIED 3D CAMERA & VEHICLE PATH CHOREOGRAPHY
      // ========================================================
      let camX, camY, camZ;
      let targetX = 0,
        targetY = 0.55,
        targetZ = 0;

      if (p < 0.25) {
        // ACT I: STUDIO GLORY HERO (0.00 - 0.25)
        // Camera starts in close-up dynamic 3/4 glory angle, then smoothly orbits backward
        const t = p / 0.25;
        camX = THREE.MathUtils.lerp(2.8, -3.2, t);
        camY = THREE.MathUtils.lerp(1.1, 1.35, t);
        camZ = THREE.MathUtils.lerp(3.8, 3.8, t);
        targetX = THREE.MathUtils.lerp(0, 0, t);
        targetZ = THREE.MathUtils.lerp(0.3, 0, t);

        vehicleContainer.rotation.y = userRotationRef.current;
        vehicleContainer.position.set(0, 0, 0);

        // Turn off runway lamps in studio
        runwayLamps.forEach((rl) => {
          rl.leftLight.intensity = 0;
          rl.rightLight.intensity = 0;
        });
      } else if (p < 0.5) {
        // ACT II: AIRPORT TRANSITION & RUNWAY ACCELERATION (0.25 - 0.50)
        // Vehicle drives forward onto runway, approach beacon lights ignite, camera glides behind
        const t = (p - 0.25) / 0.25;
        camX = THREE.MathUtils.lerp(-3.2, 0.8, t);
        camY = THREE.MathUtils.lerp(1.35, 1.8, t);
        camZ = THREE.MathUtils.lerp(3.8, 7.5, t);
        targetZ = THREE.MathUtils.lerp(0, -6.0, t);

        // Vehicle moves down runway
        vehicleContainer.position.z = -t * 15;
        vehicleContainer.rotation.y = 0;

        // Spin wheels
        vehicleWheels.forEach((w) => {
          w.rotation.x += 0.25;
        });

        // Activate runway approach lamps
        runwayLamps.forEach((rl) => {
          rl.leftLight.intensity = THREE.MathUtils.lerp(0, 5.0, t);
          rl.rightLight.intensity = THREE.MathUtils.lerp(0, 4.5, t);
        });
      } else if (p < 0.75) {
        // ACT III: HIGHWAY / INTERCITY EXPRESSWAY (0.50 - 0.75)
        // Side-profile chase cam on highway
        const t = (p - 0.5) / 0.25;
        camX = THREE.MathUtils.lerp(0.8, -4.8, t);
        camY = THREE.MathUtils.lerp(1.8, 1.5, t);
        camZ = THREE.MathUtils.lerp(7.5, 4.2, t);
        targetZ = THREE.MathUtils.lerp(-6.0, -18.0, t);

        vehicleContainer.position.z = -15 - t * 20;

        vehicleWheels.forEach((w) => {
          w.rotation.x += 0.35;
        });
      } else {
        // ACT IV & V: 3D DIGITAL SHOWROOM & FINAL ARRIVAL (0.75 - 1.00)
        // Vehicle glides onto spotlight showroom stage facing viewer
        const t = (p - 0.75) / 0.25;
        camX = THREE.MathUtils.lerp(-4.8, 0, t);
        camY = THREE.MathUtils.lerp(1.5, 1.1, t);
        camZ = THREE.MathUtils.lerp(4.2, 5.2, t);
        targetZ = THREE.MathUtils.lerp(-18.0, 0.8, t);

        vehicleContainer.position.set(0, 0, 0);
        vehicleContainer.rotation.y = THREE.MathUtils.lerp(Math.PI, 0, t) + userRotationRef.current;
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(targetX, targetY, targetZ);

      // 2D Hotspot Projections (Studio Phase)
      if (p < 0.25) {
        const projected = HOTSPOTS.map((spot) => {
          const worldPos = spot.pos.clone().applyMatrix4(vehicleContainer.matrixWorld);
          const screenPos = worldPos.clone().project(camera);
          const x = (screenPos.x * 0.5 + 0.5) * mount.clientWidth;
          const y = (-(screenPos.y * 0.5) + 0.5) * mount.clientHeight;
          const isBehind = screenPos.z > 1.0;
          return {
            ...spot,
            screenX: x,
            screenY: y,
            visible: !isBehind,
          };
        });
        setHotspotCoords(projected);
      } else {
        setHotspotCoords([]);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);
    window.addEventListener('resize', handleResize);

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

  // Drag & Swipe Handlers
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
    targetUserRotationRef.current += deltaX * 0.007;
    dragStartRef.current.x = currentX;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className="fixed inset-0 w-screen h-screen z-0 select-none overflow-hidden"
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
      data-cursor="drag"
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* 3D Hotspots (Studio Phase) */}
      {hotspotCoords.map((spot) => {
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
              className="relative group flex items-center justify-center cursor-pointer"
              aria-label={spot.label}
            >
              <span className="absolute w-7 h-7 rounded-full bg-blue-500/30 animate-ping" />
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500 border-white scale-125 shadow-[0_0_15px_rgba(59,130,246,0.9)]'
                    : 'bg-slate-950/80 border-blue-400/80 group-hover:scale-110 group-hover:border-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </span>

              {isActive && (
                <div className="absolute left-7 top-1/2 -translate-y-1/2 w-64 bg-slate-950/95 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] text-left animate-in fade-in zoom-in-95 duration-200">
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
    </div>
  );
};

export default ExperienceWorld;
