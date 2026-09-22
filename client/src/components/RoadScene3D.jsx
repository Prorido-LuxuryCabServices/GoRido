import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * RoadScene3D — a continuously-animated WebGL backdrop (glowing highway rushing past)
 * used behind the homepage journey story. Built with vanilla three.js (no @react-three/fiber)
 * for full manual control over canvas sizing. Purely atmospheric; no interaction required.
 */
const RoadScene3D = ({ className = '' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050810');
    scene.fog = new THREE.Fog('#050810', 8, 45);

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 0.4, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    mount.appendChild(renderer.domElement);

    const resize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      renderer.setSize(w, h, true);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    // Road surface
    const roadGeo = new THREE.PlaneGeometry(14, 80);
    const roadMat = new THREE.MeshBasicMaterial({ color: '#0b1220' });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -1.5, -20);
    scene.add(road);

    // Lane-marker dashes (two lanes, rushing toward viewer)
    const dashCount = 14;
    const spacing = 6;
    const dashGeo = new THREE.PlaneGeometry(0.12, 2);
    const dashMat = new THREE.MeshBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.85 });
    const dashGroups = [-1, 1].map((side) => {
      const group = new THREE.Group();
      for (let i = 0; i < dashCount; i++) {
        const mesh = new THREE.Mesh(dashGeo, dashMat);
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(side * 1.6, -1.4, -i * spacing);
        group.add(mesh);
      }
      scene.add(group);
      return group;
    });

    // Ambient speed streaks
    const streakCount = 24;
    const streakGeo = new THREE.BoxGeometry(0.02, 0.02, 1.2);
    const streakMat = new THREE.MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.5 });
    const streaks = [];
    const streakGroup = new THREE.Group();
    for (let i = 0; i < streakCount; i++) {
      const mesh = new THREE.Mesh(streakGeo, streakMat);
      const data = {
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 4 + 0.5,
        z: -Math.random() * 60,
        speed: 6 + Math.random() * 10,
      };
      mesh.position.set(data.x, data.y, data.z);
      streaks.push({ mesh, data });
      streakGroup.add(mesh);
    }
    scene.add(streakGroup);

    // Sparkle particles
    const sparkleCount = 120;
    const sparklePositions = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i++) {
      sparklePositions[i * 3] = (Math.random() - 0.5) * 14;
      sparklePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      sparklePositions[i * 3 + 2] = -Math.random() * 40;
    }
    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    const sparkleMat = new THREE.PointsMaterial({ color: '#93c5fd', size: 0.05, transparent: true, opacity: 0.6 });
    const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    let raf;
    const clock = new THREE.Clock();
    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.05);

      dashGroups.forEach((group) => {
        group.children.forEach((mesh) => {
          mesh.position.z += delta * 9;
          if (mesh.position.z > 8) mesh.position.z -= dashCount * spacing;
        });
      });

      streaks.forEach(({ mesh, data }) => {
        mesh.position.z += delta * data.speed;
        if (mesh.position.z > 8) mesh.position.z = -60;
      });

      sparkles.rotation.y += delta * 0.02;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      mount.removeChild(renderer.domElement);
      roadGeo.dispose();
      roadMat.dispose();
      dashGeo.dispose();
      dashMat.dispose();
      streakGeo.dispose();
      streakMat.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} style={{ width: '100%', height: '100%' }} />;
};

export default RoadScene3D;
