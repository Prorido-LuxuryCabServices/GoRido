import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createVehicleMesh } from './VehicleModel';

/**
 * ExperienceWorld — The Unified 3D WebGL World Engine for GoRido
 * Contains the entire continuous 3D mobility journey:
 * 1. Dark Automotive Studio
 * 2. Airport Runway with Illuminated Beacon Lights & Terminal
 * 3. Highway & Outstation Expressway
 * 4. 3D Digital Showroom with Multi-Vehicle Switching
 * 5. Final Arrival & Booking Environment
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
  const currentCategoryRef = useRef(activeCategory);

  // 3D Hotspot definitions relative to vehicle center
  const HOTSPOTS = [
    {
      id: 'interior',
      label: 'Executive Interior',
      desc: 'Handcrafted leather & acoustic tranquility',
      pos: new THREE.Vector3(0.4, 0.75, 0.2),
    },
    {
      id: 'safety',
      label: 'Verified Chauffeur',
      desc: 'Real-time telemetry & background-checked drivers',
      pos: new THREE.Vector3(-0.6, 0.8, -0.6),
    },
    {
      id: 'lighting',
      label: 'LED Matrix Beams',
      desc: 'High-illumination adaptive crystal matrix',
      pos: new THREE.Vector3(0, 0.5, 2.3),
    },
    {
      id: 'luggage',
      label: 'Spacious Trunk',
      desc: 'Accommodates 3+ large bags & executive gear',
      pos: new THREE.Vector3(0, 0.55, -2.1),
    },
  ];

  const [hotspotCoords, setHotspotCoords] = useState([]);

  // Category switch effect
  useEffect(() => {
    currentCategoryRef.current = activeCategory;
    if (worldRef.current) {
      worldRef.current.switchVehicle(activeCategory);
    }
  }, [activeCategory]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene & Atmosphere Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030712');
    scene.fog = new THREE.FogExp2('#030712', 0.028);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 150);
    camera.position.set(3.4, 1.3, 4.8);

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

    // 4. Lighting Rig
    const ambientLight = new THREE.AmbientLight('#1e293b', 1.0);
    scene.add(ambientLight);

    // Studio Key Light
    const keyLight = new THREE.DirectionalLight('#ffffff', 3.4);
    keyLight.position.set(5, 8, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Cyan / Azure Rim Backlight
    const rimLight = new THREE.DirectionalLight('#38bdf8', 4.5);
    rimLight.position.set(-6, 4.5, -4.5);
    scene.add(rimLight);

    // Front Fill
    const frontFill = new THREE.DirectionalLight('#94a3b8', 1.6);
    frontFill.position.set(0, 2, 7);
    scene.add(frontFill);

    // Underglow Accent
    const underGlow = new THREE.PointLight('#2563eb', 4.0, 8);
    underGlow.position.set(0, 0.15, 0);
    scene.add(underGlow);

    // 5. Studio Stage / Turntable Platform
    const stageGroup = new THREE.Group();

    // Center Stage Disk
    const stageGeo = new THREE.CylinderGeometry(4.4, 4.6, 0.15, 64);
    const stageMat = new THREE.MeshStandardMaterial({
      color: '#080e1e',
      roughness: 0.16,
      metalness: 0.88,
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.position.y = -0.075;
    stage.receiveShadow = true;
    stageGroup.add(stage);

    // Glowing Cyan Bezel Ring
    const ringGeo = new THREE.RingGeometry(4.35, 4.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    stageGroup.add(ring);

    // Floor Base
    const floorGeo = new THREE.PlaneGeometry(120, 120);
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

    // Grid Floor Helper
    const gridHelper = new THREE.GridHelper(80, 50, '#1e293b', '#0f172a');
    gridHelper.position.y = -0.07;
    stageGroup.add(gridHelper);

    scene.add(stageGroup);

    // 6. Airport Runway & Terminal Environment
    const airportGroup = new THREE.Group();

    // Runway Asphalt Strip
    const runwayGeo = new THREE.PlaneGeometry(16, 100);
    const runwayMat = new THREE.MeshStandardMaterial({
      color: '#070c18',
      roughness: 0.6,
      metalness: 0.2,
    });
    const runway = new THREE.Mesh(runwayGeo, runwayMat);
    runway.rotation.x = -Math.PI / 2;
    runway.position.set(0, -0.07, -40);
    airportGroup.add(runway);

    // Runway Center Dash Lines
    const dashGroup = new THREE.Group();
    const dashGeo = new THREE.PlaneGeometry(0.3, 3);
    const dashMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.7 });
    for (let i = 0; i < 18; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, -0.065, -i * 5 - 2);
      dashGroup.add(dash);
    }
    airportGroup.add(dashGroup);

    // Runway Beacon Edge Lamps
    const runwayLamps = [];
    for (let i = 0; i < 14; i++) {
      const z = -5 - i * 6;
      // Left Cyan Lamp
      const leftLight = new THREE.PointLight('#38bdf8', 0, 9);
      leftLight.position.set(-5.5, 0.2, z);
      airportGroup.add(leftLight);

      // Right Amber Lamp
      const rightLight = new THREE.PointLight('#f59e0b', 0, 9);
      rightLight.position.set(5.5, 0.2, z);
      airportGroup.add(rightLight);

      runwayLamps.push({ leftLight, rightLight });
    }

    // Distant Airport Terminal Glowing Architecture
    const terminalGeo = new THREE.BoxGeometry(36, 6, 8);
    const terminalMat = new THREE.MeshStandardMaterial({
      color: '#0b1329',
      emissive: '#1e3a8a',
      emissiveIntensity: 0.6,
      roughness: 0.3,
    });
    const terminal = new THREE.Mesh(terminalGeo, terminalMat);
    terminal.position.set(0, 3, -75);
    airportGroup.add(terminal);

    scene.add(airportGroup);

    // 7. Highway / Expressway Road Scene
    const highwayGroup = new THREE.Group();
    const roadGeo = new THREE.PlaneGeometry(22, 120);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#050a16',
      roughness: 0.7,
      metalness: 0.1,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -0.07, -90);
    highwayGroup.add(road);

    // Distant City Horizon Lights (Glowing nodes)
    const cityNodesGroup = new THREE.Group();
    const nodeCount = 35;
    for (let i = 0; i < nodeCount; i++) {
      const nodeGeo = new THREE.BoxGeometry(
        0.8 + Math.random() * 1.5,
        3 + Math.random() * 8,
        0.8 + Math.random() * 1.5
      );
      const nodeMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#38bdf8' : '#60a5fa',
        transparent: true,
        opacity: 0.35 + Math.random() * 0.4,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(
        (Math.random() - 0.5) * 55,
        nodeGeo.parameters.height / 2,
        -110 - Math.random() * 20
      );
      cityNodesGroup.add(nodeMesh);
    }
    highwayGroup.add(cityNodesGroup);

    scene.add(highwayGroup);

    // 8. Vehicle Container & Initialization
    let activeVehicleData = createVehicleMesh('sedan', '#0c1427');
    scene.add(activeVehicleData.group);

    // Vehicle Switcher Function
    const switchVehicle = (newCat) => {
      if (activeVehicleData) {
        scene.remove(activeVehicleData.group);
      }
      const colorMap = {
        sedan: '#0c1427',
        suv: '#172554',
        luxury: '#090d16',
        van: '#1e293b',
      };
      activeVehicleData = createVehicleMesh(newCat, colorMap[newCat] || '#0c1427');
      scene.add(activeVehicleData.group);
    };

    // 9. Atmospheric Particles
    const particleCount = 160;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 20;
      particlePositions[i * 3 + 1] = Math.random() * 7;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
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

    // Save references
    worldRef.current = {
      scene,
      camera,
      renderer,
      switchVehicle,
      getVehicleGroup: () => activeVehicleData.group,
    };

    // 10. Animation & Render Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const p = Math.max(0, Math.min(1, scrollProgress));

      // User drag damping
      userRotationRef.current += (targetUserRotationRef.current - userRotationRef.current) * 0.08;

      // Stage slow ambient glow rotation
      stage.rotation.y = elapsedTime * 0.03;

      // Particle subtle drift
      const positions = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.0025;
        if (positions[i * 3 + 1] > 7) positions[i * 3 + 1] = 0.2;
      }
      particleGeo.attributes.position.needsUpdate = true;

      const currentVehicle = activeVehicleData.group;

      // ========================================================
      // CONTINUOUS UNIFIED 3D CAMERA & VEHICLE PATH CHOREOGRAPHY
      // ========================================================
      let camX, camY, camZ;
      let targetX = 0,
        targetY = 0.55,
        targetZ = 0;

      if (p < 0.25) {
        // ACT I: STUDIO GLORY HERO (0.00 - 0.25)
        // Camera starts close to front headlight and pans in an orbital arch
        const t = p / 0.25;
        camX = THREE.MathUtils.lerp(3.2, -3.2, t);
        camY = THREE.MathUtils.lerp(1.2, 1.4, t);
        camZ = THREE.MathUtils.lerp(4.4, 3.8, t);
        targetX = THREE.MathUtils.lerp(0, 0, t);
        targetZ = THREE.MathUtils.lerp(0.3, 0, t);

        currentVehicle.rotation.y = userRotationRef.current;
        currentVehicle.position.set(0, 0, 0);

        // Deactivate runway lamps
        runwayLamps.forEach((rl) => {
          rl.leftLight.intensity = 0;
          rl.rightLight.intensity = 0;
        });
      } else if (p < 0.5) {
        // ACT II: AIRPORT TRANSITION & RUNWAY DRIVE (0.25 - 0.50)
        // Vehicle drives forward onto runway, lights ignite, camera glides behind
        const t = (p - 0.25) / 0.25;
        camX = THREE.MathUtils.lerp(-3.2, 0.8, t);
        camY = THREE.MathUtils.lerp(1.4, 1.8, t);
        camZ = THREE.MathUtils.lerp(3.8, 7.5, t);
        targetZ = THREE.MathUtils.lerp(0, -6.0, t);

        // Vehicle moves down runway
        currentVehicle.position.z = -t * 14;
        currentVehicle.rotation.y = 0;

        // Spin wheels
        activeVehicleData.wheels.forEach((w) => {
          w.rotation.x += 0.25;
        });

        // Activate runway approach lamps
        runwayLamps.forEach((rl) => {
          rl.leftLight.intensity = THREE.MathUtils.lerp(0, 5.0, t);
          rl.rightLight.intensity = THREE.MathUtils.lerp(0, 4.5, t);
        });
      } else if (p < 0.75) {
        // ACT III: HIGHWAY / INTERCITY EXPRESSWAY (0.50 - 0.75)
        // Camera swoops to side-profile chase cam on highway
        const t = (p - 0.5) / 0.25;
        camX = THREE.MathUtils.lerp(0.8, -4.8, t);
        camY = THREE.MathUtils.lerp(1.8, 1.5, t);
        camZ = THREE.MathUtils.lerp(7.5, 4.2, t);
        targetZ = THREE.MathUtils.lerp(-6.0, -18.0, t);

        currentVehicle.position.z = -14 - t * 20;

        // Fast wheel spin
        activeVehicleData.wheels.forEach((w) => {
          w.rotation.x += 0.35;
        });
      } else {
        // ACT IV & V: 3D DIGITAL SHOWROOM & FINAL ARRIVAL (0.75 - 1.00)
        // Vehicle glides onto spotlight showroom stage facing viewer
        const t = (p - 0.75) / 0.25;
        camX = THREE.MathUtils.lerp(-4.8, 0, t);
        camY = THREE.MathUtils.lerp(1.5, 1.1, t);
        camZ = THREE.MathUtils.lerp(4.2, 5.4, t);
        targetZ = THREE.MathUtils.lerp(-18.0, 0.8, t);

        currentVehicle.position.set(0, 0, 0);
        currentVehicle.rotation.y = THREE.MathUtils.lerp(Math.PI, 0, t) + userRotationRef.current;
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(targetX, targetY, targetZ);

      // 2D Hotspot Projections
      if (p < 0.25) {
        const projected = HOTSPOTS.map((spot) => {
          const worldPos = spot.pos.clone().applyMatrix4(currentVehicle.matrixWorld);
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
              className="relative group flex items-center justify-center"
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
    </div>
  );
};

export default ExperienceWorld;
