import * as THREE from 'three';

function addContactShadow(group: THREE.Group, shadowTex: THREE.CanvasTexture, radius: number) {
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.55,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.02;
  group.add(mesh);
}

/**
 * Dế Mèn (Bài học đường đời đầu tiên):
 * 10+ composite parts: glossy brown carapace, thorax, head, mandibles, 2 long wings,
 * 2 long sweeping antennae, 6 articulated legs with hind jumping spurs.
 * Grounded at y = 0.
 */
export function createDeMenGroup(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  antennaL: THREE.Object3D;
  antennaR: THREE.Object3D;
  wingL: THREE.Object3D;
  wingR: THREE.Object3D;
} {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.85);

  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x6b3a16,
    roughness: 0.24,
    metalness: 0.25,
  });
  const thoraxMat = new THREE.MeshStandardMaterial({
    color: 0x4f280c,
    roughness: 0.3,
    metalness: 0.2,
  });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x8d5224,
    roughness: 0.55,
    metalness: 0.05,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1a1412,
    roughness: 0.2,
    metalness: 0.4,
  });

  const bodyRoot = new THREE.Group();
  bodyRoot.position.y = 0.36;
  group.add(bodyRoot);

  // Abdomen (rounded oval)
  const abdomenGeo = new THREE.CapsuleGeometry(0.22, 0.48, 8, 16);
  abdomenGeo.rotateX(Math.PI / 2);
  const abdomen = new THREE.Mesh(abdomenGeo, shellMat);
  abdomen.position.set(0, 0.04, -0.22);
  abdomen.castShadow = true;
  bodyRoot.add(abdomen);

  // Thorax shield (pronotum)
  const thoraxGeo = new THREE.BoxGeometry(0.42, 0.34, 0.34);
  const thorax = new THREE.Mesh(thoraxGeo, thoraxMat);
  thorax.position.set(0, 0.09, 0.16);
  thorax.castShadow = true;
  bodyRoot.add(thorax);

  // Head
  const headGeo = new THREE.SphereGeometry(0.2, 16, 16);
  const head = new THREE.Mesh(headGeo, thoraxMat);
  head.position.set(0, 0.16, 0.42);
  head.scale.set(1.05, 1.0, 0.95);
  head.castShadow = true;
  bodyRoot.add(head);

  // Eyes & Mandibles
  const eyeGeo = new THREE.SphereGeometry(0.052, 10, 10);
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(eyeGeo, darkMat);
    eye.position.set(side * 0.14, 0.21, 0.52);
    bodyRoot.add(eye);

    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.11, 6), darkMat);
    tooth.rotation.x = Math.PI * 0.75;
    tooth.position.set(side * 0.06, 0.05, 0.58);
    bodyRoot.add(tooth);
  });

  // Long Wings ("đôi cánh dài kín xuống tận chấm đuôi")
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.quadraticCurveTo(0.2, 0.08, 0.24, -0.78);
  wingShape.quadraticCurveTo(0.08, -0.88, 0, -0.82);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.025,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
  });
  wingGeo.rotateX(Math.PI / 2);

  const wingL = new THREE.Mesh(wingGeo, wingMat);
  wingL.position.set(-0.02, 0.27, 0.18);
  wingL.rotation.y = 0.08;
  wingL.castShadow = true;
  bodyRoot.add(wingL);

  const wingR = new THREE.Mesh(wingGeo, wingMat);
  wingR.scale.x = -1;
  wingR.position.set(0.02, 0.27, 0.18);
  wingR.rotation.y = -0.08;
  wingR.castShadow = true;
  bodyRoot.add(wingR);

  // Long curved antennae ("sợi râu dài và uốn cong một vẻ rất đỗi hùng dũng")
  const makeAntenna = (side: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.09, 0.26, 0.54);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(side * 0.15, 0.35, 0.28),
      new THREE.Vector3(side * 0.28, 0.55, 0.05),
      new THREE.Vector3(side * 0.36, 0.42, -0.25),
    ]);
    const antGeo = new THREE.TubeGeometry(curve, 16, 0.014, 6, false);
    const antMesh = new THREE.Mesh(antGeo, darkMat);
    pivot.add(antMesh);
    bodyRoot.add(pivot);
    return pivot;
  };
  const antennaL = makeAntenna(-1);
  const antennaR = makeAntenna(1);

  // 6 legs (including strong hind jumping thighs "đôi càng mẫm bóng")
  [-1, 1].forEach((side) => {
    // Hind powerful thigh + tibia
    const thighGeo = new THREE.CapsuleGeometry(0.068, 0.36, 6, 10);
    const thigh = new THREE.Mesh(thighGeo, shellMat);
    thigh.position.set(side * 0.26, 0.08, -0.18);
    thigh.rotation.z = side * -0.25;
    thigh.rotation.x = -0.75;
    thigh.castShadow = true;
    bodyRoot.add(thigh);

    const shinGeo = new THREE.CylinderGeometry(0.025, 0.015, 0.44, 8);
    const shin = new THREE.Mesh(shinGeo, darkMat);
    shin.position.set(side * 0.34, -0.14, -0.34);
    shin.rotation.x = 0.45;
    bodyRoot.add(shin);

    // Front & mid legs
    [0.24, 0.02].forEach((zPos, idx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.36, 6), thoraxMat);
      leg.position.set(side * 0.24, -0.16, zPos);
      leg.rotation.z = side * (0.45 + idx * 0.1);
      bodyRoot.add(leg);
    });
  });

  return { group, antennaL, antennaR, wingL, wingR };
}

/**
 * Dế Choắt:
 * Slender, pale ochre-brown, short vest-like wings ("áo gi-lê"), stubby antennae, heavy broad legs.
 */
export function createDeChoatGroup(shadowTex: THREE.CanvasTexture): THREE.Group {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.68);

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xa48556, roughness: 0.68 });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x7c623d, roughness: 0.78 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x292118, roughness: 0.5 });

  const root = new THREE.Group();
  root.position.y = 0.28;
  group.add(root);

  // Slender lanky abdomen ("gầy gò và dài lêu nghêu")
  const abdomen = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.52, 6, 12), bodyMat);
  abdomen.rotation.x = Math.PI / 2;
  abdomen.position.set(0, 0.02, -0.2);
  abdomen.castShadow = true;
  root.add(abdomen);

  // Short wings to mid-back ("áo gi-lê")
  [-1, 1].forEach((side) => {
    const vestWing = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.28), vestMat);
    vestWing.position.set(side * 0.07, 0.14, 0.03);
    vestWing.rotation.y = side * 0.08;
    root.add(vestWing);
  });

  // Head + ngẩn ngơ eyes + stubby antennae ("râu cụt một mẩu")
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), bodyMat);
  head.position.set(0, 0.12, 0.24);
  head.castShadow = true;
  root.add(head);

  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), darkMat);
    eye.position.set(side * 0.09, 0.16, 0.33);
    root.add(eye);

    const stubAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.14, 6), darkMat);
    stubAnt.position.set(side * 0.06, 0.25, 0.34);
    stubAnt.rotation.x = 0.4;
    stubAnt.rotation.z = side * -0.2;
    root.add(stubAnt);

    // Heavy broad hind legs ("đôi càng bè bè, nặng nề")
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.13), vestMat);
    leg.position.set(side * 0.18, -0.08, -0.18);
    leg.rotation.x = -0.3;
    leg.castShadow = true;
    root.add(leg);
  });

  return group;
}

/**
 * Chị Cốc:
 * Large dark-slate waterbird with long neck, iron-like sharp beak ("mỏ như cái dùi sắt"),
 * animated wings & strike pivot.
 */
export function createChiCocGroup(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  neckPivot: THREE.Group;
  wingL: THREE.Object3D;
  wingR: THREE.Object3D;
} {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.9);

  const featherMat = new THREE.MeshStandardMaterial({ color: 0x26323d, roughness: 0.72 });
  const chestMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.32, metalness: 0.35 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  // Legs
  [-0.14, 0.14].forEach((x) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.62, 8), legMat);
    leg.position.set(x, 0.31, 0);
    leg.castShadow = true;
    group.add(leg);
  });

  // Body
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.56, 10, 16), featherMat);
  body.rotation.x = Math.PI / 2.6;
  body.position.set(0, 0.74, -0.1);
  body.castShadow = true;
  group.add(body);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), chestMat);
  chest.position.set(0, 0.78, 0.16);
  group.add(chest);

  // Wings
  const wingGeo = new THREE.BoxGeometry(0.1, 0.36, 0.68);
  const wingL = new THREE.Mesh(wingGeo, featherMat);
  wingL.position.set(-0.32, 0.78, -0.12);
  wingL.rotation.z = 0.2;
  wingL.castShadow = true;
  group.add(wingL);

  const wingR = new THREE.Mesh(wingGeo, featherMat);
  wingR.position.set(0.32, 0.78, -0.12);
  wingR.rotation.z = -0.2;
  wingR.castShadow = true;
  group.add(wingR);

  // Neck + Head + Iron Beak Pivot
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.92, 0.22);
  group.add(neckPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.12, 0.58, 10), featherMat);
  neck.position.set(0, 0.28, 0.08);
  neck.rotation.x = 0.25;
  neck.castShadow = true;
  neckPivot.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 12), featherMat);
  head.position.set(0, 0.56, 0.18);
  head.castShadow = true;
  neckPivot.add(head);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.42, 8), beakMat);
  beak.rotation.x = Math.PI / 2 + 0.1;
  beak.position.set(0, 0.52, 0.42);
  beak.castShadow = true;
  neckPivot.add(beak);

  return { group, neckPivot, wingL, wingR };
}

/**
 * Chị Cào Cào (graceful emerald-green grasshopper hiding by grass)
 */
export function createCaoCaoGroup(shadowTex: THREE.CanvasTexture): THREE.Group {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.45);
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x4d9b3b, roughness: 0.45 });
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.6 });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.34, 6, 10), greenMat);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.22;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), greenMat);
  head.position.set(0, 0.26, 0.22);
  group.add(head);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.38), wingMat);
  wing.position.set(0, 0.3, -0.05);
  group.add(wing);

  [-1, 1].forEach((s) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.32, 6), greenMat);
    leg.position.set(s * 0.13, 0.14, -0.08);
    leg.rotation.z = s * 0.35;
    group.add(leg);
  });
  return group;
}

/**
 * Hoàng tử bé:
 * Emerald prince coat, boots, golden hair crown, animated flowing golden scarf.
 */
export function createHoangTuBeGroup(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  scarfTail: THREE.Object3D;
} {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.65);

  const coatMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.68 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbd3b6, roughness: 0.58 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.42 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.45 });

  // Boots & legs
  [-0.1, 0.1].forEach((x) => {
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.42, 10), bootMat);
    boot.position.set(x, 0.21, 0);
    boot.castShadow = true;
    group.add(boot);
  });

  // Coat torso
  const coat = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.72, 14), coatMat);
  coat.position.y = 0.72;
  coat.castShadow = true;
  group.add(coat);

  // Arms
  [-1, 1].forEach((s) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.26, 6, 8), coatMat);
    arm.position.set(s * 0.24, 0.84, 0.04);
    arm.rotation.z = s * 0.42;
    group.add(arm);
  });

  // Head + Golden hair
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), skinMat);
  head.position.y = 1.2;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.195, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hair.position.set(0, 1.24, -0.02);
  hair.rotation.x = -0.25;
  group.add(hair);

  // Scarf collar & flowing tail
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 8, 16), scarfMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.03;
  group.add(collar);

  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.62), scarfMat);
  scarfTail.position.set(-0.14, 1.02, -0.32);
  scarfTail.rotation.y = 0.35;
  scarfTail.castShadow = true;
  group.add(scarfTail);

  return { group, scarfTail };
}

/**
 * Con cáo (Hoàng tử bé):
 * Russet-orange body, white chest, pointed ears, bushy white-tipped tail.
 */
export function createConCaoGroup(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  tail: THREE.Object3D;
} {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.55);

  const furMat = new THREE.MeshStandardMaterial({ color: 0xd95d24, roughness: 0.75 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.3 });

  // Seated body
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.36, 8, 12), furMat);
  body.position.set(0, 0.32, 0);
  body.rotation.x = 0.25;
  body.castShadow = true;
  group.add(body);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), creamMat);
  chest.position.set(0, 0.36, 0.12);
  group.add(chest);

  // Head + snout + pointed ears
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), furMat);
  head.position.set(0, 0.6, 0.14);
  head.castShadow = true;
  group.add(head);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 8), furMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, 0.57, 0.3);
  group.add(snout);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), darkMat);
  nose.position.set(0, 0.57, 0.4);
  group.add(nose);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 6), furMat);
    ear.position.set(s * 0.09, 0.76, 0.12);
    ear.rotation.z = s * -0.18;
    group.add(ear);

    const paw = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.28, 8), furMat);
    paw.position.set(s * 0.09, 0.14, 0.14);
    group.add(paw);
  });

  // Bushy tail with cream tip
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.16, -0.18);
  const tailBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 6, 10), furMat);
  tailBody.rotation.x = 1.1;
  tailBody.position.set(0, 0.08, -0.2);
  tailPivot.add(tailBody);

  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), creamMat);
  tailTip.position.set(0, 0.16, -0.4);
  tailPivot.add(tailTip);
  group.add(tailPivot);

  return { group, tail: tailPivot };
}

/**
 * Stylized Dog (for Bê-tô, Lai-ca, Bi-nô)
 */
export function createDogGroup(
  shadowTex: THREE.CanvasTexture,
  coatColor: number,
  earColor: number,
  scaleFactor = 1
): THREE.Group {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.55 * scaleFactor);

  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.75 });
  const earMat = new THREE.MeshStandardMaterial({ color: earColor, roughness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.3 });

  const root = new THREE.Group();
  root.scale.setScalar(scaleFactor);
  group.add(root);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.4, 8, 12), coatMat);
  torso.rotation.x = Math.PI / 2;
  torso.position.y = 0.34;
  torso.castShadow = true;
  root.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 12), coatMat);
  head.position.set(0, 0.52, 0.28);
  head.castShadow = true;
  root.add(head);

  const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.14), coatMat);
  muzzle.position.set(0, 0.48, 0.42);
  root.add(muzzle);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), darkMat);
  nose.position.set(0, 0.51, 0.49);
  root.add(nose);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.09), earMat);
    ear.position.set(s * 0.14, 0.55, 0.25);
    ear.rotation.z = s * 0.25;
    root.add(ear);

    [0.16, -0.16].forEach((z) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.035, 0.28, 8), coatMat);
      leg.position.set(s * 0.1, 0.14, z);
      leg.castShadow = true;
      root.add(leg);
    });
  });

  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.2, 6, 8), earMat);
  tail.position.set(0, 0.44, -0.28);
  tail.rotation.x = -0.65;
  root.add(tail);

  return group;
}

/**
 * Thỏ non (symbolizing shy students in "Bắt nạt")
 */
export function createThoNonGroup(shadowTex: THREE.CanvasTexture): THREE.Group {
  const group = new THREE.Group();
  addContactShadow(group, shadowTex, 0.45);
  const furMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 });
  const innerEarMat = new THREE.MeshStandardMaterial({ color: 0xfda4af, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), furMat);
  body.scale.set(0.9, 1.1, 1.0);
  body.position.y = 0.22;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), furMat);
  head.position.set(0, 0.45, 0.08);
  head.castShadow = true;
  group.add(head);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.18, 6, 8), furMat);
    ear.position.set(s * 0.07, 0.66, 0.04);
    ear.rotation.z = s * -0.15;
    group.add(ear);

    const earInner = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12, 0.015), innerEarMat);
    earInner.position.set(s * 0.07, 0.65, 0.07);
    group.add(earInner);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), darkMat);
    eye.position.set(s * 0.06, 0.47, 0.21);
    group.add(eye);
  });

  return group;
}
