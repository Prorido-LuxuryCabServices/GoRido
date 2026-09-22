import * as THREE from 'three';

/**
 * VehicleModel — Creates high-fidelity procedural 3D vehicles
 * with authentic automotive materials: MeshPhysicalMaterial clearcoat paint,
 * glass transmission, chrome trim, detailed alloy rims, rubber tires, and LED lighting.
 * Supports multiple categories: 'sedan', 'suv', 'luxury', 'van'.
 */
export const createVehicleMesh = (category = 'sedan', paintColor = '#0c1427') => {
  const vehicleGroup = new THREE.Group();
  vehicleGroup.name = 'VehicleGroup';

  // 1. Automotive Materials
  const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(paintColor),
    metalness: 0.92,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    envMapIntensity: 1.5,
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    metalness: 0.98,
    roughness: 0.04,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: '#050a14',
    metalness: 0.1,
    roughness: 0.02,
    transmission: 0.9,
    transparent: true,
    opacity: 0.94,
    ior: 1.52,
  });

  const rubberMaterial = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    roughness: 0.88,
    metalness: 0.08,
  });

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.95,
    roughness: 0.08,
  });

  const brakeDiscMaterial = new THREE.MeshStandardMaterial({
    color: '#94a3b8',
    metalness: 0.9,
    roughness: 0.25,
  });

  const headlightMaterial = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#38bdf8',
    emissiveIntensity: 3.2,
    roughness: 0.05,
  });

  const taillightMaterial = new THREE.MeshStandardMaterial({
    color: '#7f1d1d',
    emissive: '#ef4444',
    emissiveIntensity: 3.8,
    roughness: 0.1,
  });

  // Dimensions based on category
  const isSUV = category === 'suv';
  const isLuxury = category === 'luxury';
  const isVan = category === 'van';

  const bodyLength = isVan ? 4.8 : isLuxury ? 4.7 : isSUV ? 4.5 : 4.4;
  const bodyWidth = isVan ? 1.95 : isLuxury ? 1.9 : isSUV ? 1.92 : 1.84;
  const bodyHeight = isVan ? 0.95 : isSUV ? 0.65 : 0.46;
  const cabinHeight = isVan ? 0.9 : isSUV ? 0.72 : 0.58;
  const cabinLength = isVan ? 3.4 : isSUV ? 2.6 : 2.3;
  const wheelRadius = isSUV ? 0.42 : isVan ? 0.4 : 0.36;
  const groundOffset = isSUV ? 0.48 : isVan ? 0.46 : 0.38;

  // 2. Main Lower Chassis (Aerodynamic contoured body)
  const lowerBodyGeo = new THREE.BoxGeometry(bodyWidth, bodyHeight, bodyLength);
  const lowerBody = new THREE.Mesh(lowerBodyGeo, paintMaterial);
  lowerBody.position.y = groundOffset + bodyHeight * 0.4;
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  vehicleGroup.add(lowerBody);

  // 3. Aerodynamic Hood
  if (!isVan) {
    const hoodGeo = new THREE.BoxGeometry(bodyWidth * 0.96, bodyHeight * 0.4, bodyLength * 0.32);
    const hood = new THREE.Mesh(hoodGeo, paintMaterial);
    hood.position.set(0, groundOffset + bodyHeight * 0.75, bodyLength * 0.28);
    hood.rotation.x = -0.04;
    hood.castShadow = true;
    vehicleGroup.add(hood);
  }

  // 4. Cabin & Roof
  const cabinGeo = new THREE.BoxGeometry(bodyWidth * 0.88, cabinHeight, cabinLength);
  const cabin = new THREE.Mesh(cabinGeo, paintMaterial);
  cabin.position.set(0, groundOffset + bodyHeight * 0.8 + cabinHeight * 0.5, isVan ? 0.2 : -0.15);
  cabin.castShadow = true;
  vehicleGroup.add(cabin);

  // 5. Glass Surfaces
  // Windshield
  const windshieldGeo = new THREE.PlaneGeometry(bodyWidth * 0.82, cabinHeight * 1.1);
  const windshield = new THREE.Mesh(windshieldGeo, glassMaterial);
  windshield.position.set(0, groundOffset + bodyHeight * 0.8 + cabinHeight * 0.5, isVan ? 1.9 : 0.95);
  windshield.rotation.x = isVan ? -Math.PI / 6 : -Math.PI / 3.4;
  vehicleGroup.add(windshield);

  // Rear Windshield
  const rearGlassGeo = new THREE.PlaneGeometry(bodyWidth * 0.82, cabinHeight * 0.95);
  const rearGlass = new THREE.Mesh(rearGlassGeo, glassMaterial);
  rearGlass.position.set(0, groundOffset + bodyHeight * 0.8 + cabinHeight * 0.5, isVan ? -2.3 : -1.25);
  rearGlass.rotation.x = isVan ? Math.PI / 12 : Math.PI / 3.4;
  rearGlass.rotation.y = Math.PI;
  vehicleGroup.add(rearGlass);

  // Side Windows
  const sideGlassGeo = new THREE.BoxGeometry(bodyWidth * 0.9, cabinHeight * 0.75, cabinLength * 0.85);
  const sideGlass = new THREE.Mesh(sideGlassGeo, glassMaterial);
  sideGlass.position.set(0, groundOffset + bodyHeight * 0.8 + cabinHeight * 0.5, isVan ? 0.2 : -0.1);
  vehicleGroup.add(sideGlass);

  // Chrome Window Surrounds
  const chromeTrimLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.025, cabinLength * 0.9),
    chromeMaterial
  );
  chromeTrimLeft.position.set(bodyWidth * 0.45, groundOffset + bodyHeight + cabinHeight * 0.85, isVan ? 0.2 : -0.1);
  vehicleGroup.add(chromeTrimLeft);

  const chromeTrimRight = chromeTrimLeft.clone();
  chromeTrimRight.position.x = -bodyWidth * 0.45;
  vehicleGroup.add(chromeTrimRight);

  // 6. Front Grille & Signature Fascia
  const grilleGeo = new THREE.BoxGeometry(bodyWidth * 0.52, bodyHeight * 0.65, 0.08);
  const grilleMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    metalness: 0.92,
    roughness: 0.15,
  });
  const grille = new THREE.Mesh(grilleGeo, grilleMat);
  grille.position.set(0, groundOffset + bodyHeight * 0.35, bodyLength * 0.5 + 0.02);
  vehicleGroup.add(grille);

  // Grille Chrome Trim
  const grilleFrame = new THREE.Mesh(
    new THREE.BoxGeometry(bodyWidth * 0.54, bodyHeight * 0.7, 0.03),
    chromeMaterial
  );
  grilleFrame.position.set(0, groundOffset + bodyHeight * 0.35, bodyLength * 0.5);
  vehicleGroup.add(grilleFrame);

  // 7. Crystal LED Matrix Headlights
  const headlightGeo = new THREE.BoxGeometry(bodyWidth * 0.2, bodyHeight * 0.25, 0.15);
  const leftHeadlight = new THREE.Mesh(headlightGeo, headlightMaterial);
  leftHeadlight.position.set(bodyWidth * 0.36, groundOffset + bodyHeight * 0.5, bodyLength * 0.49);
  leftHeadlight.rotation.y = -0.15;
  vehicleGroup.add(leftHeadlight);

  const rightHeadlight = new THREE.Mesh(headlightGeo, headlightMaterial);
  rightHeadlight.position.set(-bodyWidth * 0.36, groundOffset + bodyHeight * 0.5, bodyLength * 0.49);
  rightHeadlight.rotation.y = 0.15;
  vehicleGroup.add(rightHeadlight);

  // Headlight Light Cones / Volumetric Projector Beams
  const beamGeo = new THREE.ConeGeometry(1.6, 9, 32, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: '#bae6fd',
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const leftBeam = new THREE.Mesh(beamGeo, beamMat);
  leftBeam.position.set(bodyWidth * 0.36, groundOffset + bodyHeight * 0.48, bodyLength * 0.5 + 4.5);
  leftBeam.rotation.x = Math.PI / 2;
  vehicleGroup.add(leftBeam);

  const rightBeam = new THREE.Mesh(beamGeo, beamMat);
  rightBeam.position.set(-bodyWidth * 0.36, groundOffset + bodyHeight * 0.48, bodyLength * 0.5 + 4.5);
  rightBeam.rotation.x = Math.PI / 2;
  vehicleGroup.add(rightBeam);

  // 8. Rear LED Taillight Signature Lightbar
  const taillightGeo = new THREE.BoxGeometry(bodyWidth * 0.9, 0.08, 0.08);
  const taillightBar = new THREE.Mesh(taillightGeo, taillightMaterial);
  taillightBar.position.set(0, groundOffset + bodyHeight * 0.58, -bodyLength * 0.5 - 0.01);
  vehicleGroup.add(taillightBar);

  // 9. Wheels & Rims (Can be animated / rotated when moving)
  const wheels = [];
  const createWheel = (x, z) => {
    const wheelGroup = new THREE.Group();

    // Rubber Tire
    const tireGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.26, 32);
    const tire = new THREE.Mesh(tireGeo, rubberMaterial);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);

    // Wheel Rim
    const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.72, wheelRadius * 0.72, 0.27, 24);
    const rim = new THREE.Mesh(rimGeo, rimMaterial);
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);

    // Brake Disc
    const discGeo = new THREE.CylinderGeometry(wheelRadius * 0.55, wheelRadius * 0.55, 0.18, 16);
    const disc = new THREE.Mesh(discGeo, brakeDiscMaterial);
    disc.rotation.z = Math.PI / 2;
    wheelGroup.add(disc);

    // Multi-spoke detailing
    const spokeGeo = new THREE.BoxGeometry(0.035, wheelRadius * 1.35, 0.275);
    for (let s = 0; s < 5; s++) {
      const spoke = new THREE.Mesh(spokeGeo, chromeMaterial);
      spoke.rotation.x = (s * Math.PI) / 2.5;
      wheelGroup.add(spoke);
    }

    wheelGroup.position.set(x, wheelRadius, z);
    wheels.push(wheelGroup);
    return wheelGroup;
  };

  const frontZ = bodyLength * 0.3;
  const rearZ = -bodyLength * 0.3;
  const halfTrack = bodyWidth * 0.51;

  vehicleGroup.add(createWheel(halfTrack, frontZ));
  vehicleGroup.add(createWheel(-halfTrack, frontZ));
  vehicleGroup.add(createWheel(halfTrack, rearZ));
  vehicleGroup.add(createWheel(-halfTrack, rearZ));

  // 10. Ambient Contact Shadow under vehicle
  const shadowGeo = new THREE.PlaneGeometry(bodyWidth * 1.25, bodyLength * 1.15);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#000000',
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.01;
  vehicleGroup.add(contactShadow);

  return {
    group: vehicleGroup,
    wheels,
    paintMaterial,
    leftBeam,
    rightBeam,
    taillightBar,
  };
};
