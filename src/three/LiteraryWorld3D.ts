import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { soundEngine } from '../audio/soundEngine';
import { ChoiceOption, LiteraryHotspot, TuLayActionId, WeatherPreset, WorldZoneId } from '../types/lesson';
import {
  createCaoCaoGroup,
  createChiCocGroup,
  createConCaoGroup,
  createDeChoatGroup,
  createDeMenGroup,
  createDogGroup,
  createHoangTuBeGroup,
  createThoNonGroup,
} from './characterModels';
import {
  createContactShadowTexture,
  createCorrugatedRoofTexture,
  createSoftParticleTexture,
  createSunbeamTexture,
  createTerrainTexture,
  createWaterRippleTexture,
} from './proceduralTextures';

export interface ProjectedLabel {
  id: string;
  title: string;
  x: number;
  y: number;
  visible: boolean;
  kind: 'hotspot' | 'character';
}

const _projVec = new THREE.Vector3();
const _targetSkyColor = new THREE.Color();
const _targetKeyColor = new THREE.Color(0xffe8c2);
const _targetDustColor = new THREE.Color(0xfef3c7);
const _targetSunbeamColor = new THREE.Color(0xffe9a8);

export class LiteraryWorld3D {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private isSoftwareGl: boolean;
  private frameId = 0;
  private clock = new THREE.Clock();
  private disposed = false;

  // Lighting & Atmosphere
  private keyLight!: THREE.DirectionalLight;
  private hemiLight!: THREE.HemisphereLight;
  private bgColor = new THREE.Color(0x132238);
  private fog!: THREE.FogExp2;

  // World zone groups
  private meadowGroup = new THREE.Group();
  private wheatGroup = new THREE.Group();
  private porchGroup = new THREE.Group();
  private currentZone: WorldZoneId = 'meadow';

  // Camera transition state
  private desiredCamPos = new THREE.Vector3(-2.4, 2.2, 5.2);
  private desiredTarget = new THREE.Vector3(-1.2, 0.7, 0.2);
  private camTransitionActive = false;

  // Animated Actors & Props
  private deMenRig!: ReturnType<typeof createDeMenGroup>;
  private deChoatGroup!: THREE.Group;
  private chiCocRig!: ReturnType<typeof createChiCocGroup>;
  private caoCaoGroup!: THREE.Group;

  private princeRig!: ReturnType<typeof createHoangTuBeGroup>;
  private foxRig!: ReturnType<typeof createConCaoGroup>;
  private foxDesiredX = 1.65;

  private betoGroup!: THREE.Group;
  private laicaGroup!: THREE.Group;
  private binoGroup!: THREE.Group;
  private thoNonGroup!: THREE.Group;

  // Dynamic Weather & Atmosphere
  private weatherMode: WeatherPreset = 'auto';
  private rainPoints!: THREE.Points;
  private rainIntensity = 0;
  private desiredRainIntensity = 0;

  private dustPoints!: THREE.Points;
  private dustBasePos!: Float32Array;
  private dustPhases!: Float32Array;
  private dustIntensity = 0.85;
  private desiredDustIntensity = 0.85;

  private sunbeamGroup = new THREE.Group();
  private sunbeamMeshes: { mesh: THREE.Mesh; baseOpacity: number; phase: number }[] = [];
  private sunbeamIntensity = 0.85;
  private desiredSunbeamIntensity = 0.85;
  private desiredKeyIntensity = 1.85;

  // Animation state from student choice & mini-games
  private activeAnim: ChoiceOption['sceneAnimation'] = 'default';
  private activeTuLayAnim: TuLayActionId | null = null;
  private tuLayTimer = 0;
  private foxHopOffset = 0;
  private animTimer = 0;

  // Celebration 3D Fireworks Particle System (Pre-allocated zero-GC pool)
  private fireworkPoints!: THREE.Points;
  private fireworksTimer = 0;
  private nextBurstCooldown = 0;
  private readonly maxBursts = 4;
  private readonly particlesPerBurst = 72;
  private fireworkBursts: {
    active: boolean;
    phase: 'rocket' | 'burst';
    age: number;
    life: number;
    rocketX: number;
    rocketY: number;
    rocketZ: number;
    apexY: number;
    rocketVy: number;
    velocities: Float32Array;
    baseColors: Float32Array;
  }[] = [];

  // Hotspots & Raycasting
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private hotspotMeshes: { mesh: THREE.Mesh; data: LiteraryHotspot; baseY: number }[] = [];
  private labelAnchors: { id: string; title: string; obj: THREE.Object3D; yOffset: number; zone: WorldZoneId; kind: 'hotspot' | 'character' }[] = [];
  private lastHoverCheck = 0;
  private hoveredHotspotId: string | null = null;

  // Callbacks
  private onHotspotSelect: (hotspot: LiteraryHotspot) => void;
  private onLabelsUpdate: (labels: ProjectedLabel[]) => void;
  private onContextLostChange?: (lost: boolean) => void;

  // Reusable textures/geometries to dispose
  private disposableTextures: THREE.Texture[] = [];

  constructor(
    container: HTMLElement,
    hotspots: LiteraryHotspot[],
    callbacks: {
      onHotspotSelect: (h: LiteraryHotspot) => void;
      onLabelsUpdate: (labels: ProjectedLabel[]) => void;
      onContextLostChange?: (lost: boolean) => void;
    }
  ) {
    this.container = container;
    this.onHotspotSelect = callbacks.onHotspotSelect;
    this.onLabelsUpdate = callbacks.onLabelsUpdate;
    this.onContextLostChange = callbacks.onContextLostChange;

    this.isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 720;
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = this.bgColor;
    this.fog = new THREE.FogExp2(this.bgColor.getHex(), 0.032);
    this.scene.fog = this.fog;

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    this.camera.position.copy(this.desiredCamPos);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.06;
    this.controls.minPolarAngle = 0.25;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.06;
    this.controls.minDistance = 2.4;
    this.controls.maxDistance = 12.5;
    this.controls.target.copy(this.desiredTarget);

    // Cancel scripted camera glides if user grabs controls
    this.controls.addEventListener('start', () => {
      this.camTransitionActive = false;
    });

    this.setupLights();
    this.buildAtmosphere();
    this.buildMeadowZone();
    this.buildWheatZone();
    this.buildPorchZone();
    this.buildHotspots(hotspots);

    this.scene.add(this.meadowGroup);
    this.scene.add(this.wheatGroup);
    this.scene.add(this.porchGroup);

    this.setZone('meadow', [-2.4, 2.2, 5.2], [-1.2, 0.7, 0.2], true);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.bindEvents();
    this.tick();
  }

  private setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x365314, 0.72);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff1d0, 1.85);
    this.keyLight.position.set(7, 11, 6);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    const d = 8.5;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 28;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.02;
    this.scene.add(this.keyLight);

    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.65);
    rimLight.position.set(-6, 5, -7);
    this.scene.add(rimLight);
  }

  private buildAtmosphere() {
    const dustTex = createSoftParticleTexture();
    const sunbeamTex = createSunbeamTexture();
    this.disposableTextures.push(dustTex, sunbeamTex);

    // 1. Gentle Volumetric-style Sunlight Shafts
    this.sunbeamGroup.position.set(0.5, 4.2, -1.2);
    this.sunbeamGroup.rotation.z = -0.34;
    this.sunbeamGroup.rotation.x = 0.14;

    const beamConfigs = [
      { x: -3.2, z: -1.4, w: 2.3, h: 10.5, rotY: 0.25, op: 0.12, phase: 0.0 },
      { x: -0.9, z: -0.2, w: 2.8, h: 11.2, rotY: -0.35, op: 0.14, phase: 1.3 },
      { x: 1.4, z: -1.1, w: 2.5, h: 10.8, rotY: 0.55, op: 0.11, phase: 2.4 },
      { x: 3.1, z: 0.4, w: 2.2, h: 10.2, rotY: -0.2, op: 0.1, phase: 3.7 },
      { x: 0.1, z: 1.1, w: 2.6, h: 10.4, rotY: 0.9, op: 0.09, phase: 4.9 },
    ];

    beamConfigs.forEach((cfg) => {
      const geo = new THREE.PlaneGeometry(cfg.w, cfg.h);
      const mat = new THREE.MeshBasicMaterial({
        map: sunbeamTex,
        color: 0xffe9a8,
        transparent: true,
        opacity: cfg.op,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(cfg.x, 0, cfg.z);
      mesh.rotation.y = cfg.rotY;
      mesh.renderOrder = 4;
      this.sunbeamGroup.add(mesh);
      this.sunbeamMeshes.push({ mesh, baseOpacity: cfg.op, phase: cfg.phase });
    });
    this.scene.add(this.sunbeamGroup);

    // 2. Subtle Floating Sunlit Dust / Pollen Motes
    const dustCount = 260;
    const dustPositions = new Float32Array(dustCount * 3);
    this.dustBasePos = new Float32Array(dustCount * 3);
    this.dustPhases = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = 0.3 + Math.random() * 4.8;
      const z = (Math.random() - 0.5) * 10 - 0.5;
      dustPositions[i * 3] = x;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = z;

      this.dustBasePos[i * 3] = x;
      this.dustBasePos[i * 3 + 1] = y;
      this.dustBasePos[i * 3 + 2] = z;
      this.dustPhases[i] = Math.random() * Math.PI * 2;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      map: dustTex,
      color: 0xfef3c7,
      size: 0.16,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.dustPoints.renderOrder = 5;
    this.scene.add(this.dustPoints);

    // 3. Universal Rain Particle System
    const rainCount = 460;
    const rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 15;
      rainPositions[i * 3 + 1] = Math.random() * 6.8;
      rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 11;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    const rainMat = new THREE.PointsMaterial({
      color: 0xbae6fd,
      size: 0.068,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.rainPoints = new THREE.Points(rainGeo, rainMat);
    this.rainPoints.visible = false;
    this.scene.add(this.rainPoints);

    // 4. Celebration 3D Fireworks Particle Pool
    this.buildFireworks(dustTex);
  }

  private buildFireworks(glowTex: THREE.Texture) {
    const total = this.maxBursts * this.particlesPerBurst;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    for (let i = 0; i < total; i++) {
      positions[i * 3 + 1] = -50;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      map: glowTex,
      size: 0.26,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    this.fireworkPoints = new THREE.Points(geo, mat);
    this.fireworkPoints.visible = false;
    this.fireworkPoints.frustumCulled = false;
    this.fireworkPoints.renderOrder = 6;
    this.scene.add(this.fireworkPoints);

    for (let b = 0; b < this.maxBursts; b++) {
      this.fireworkBursts.push({
        active: false,
        phase: 'rocket',
        age: 0,
        life: 1.8,
        rocketX: 0,
        rocketY: 0,
        rocketZ: 0,
        apexY: 4,
        rocketVy: 6,
        velocities: new Float32Array(this.particlesPerBurst * 3),
        baseColors: new Float32Array(this.particlesPerBurst * 3),
      });
    }
  }

  private buildMeadowZone() {
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const grassTex = createTerrainTexture('#2b4c24', '#3f6a32', maxAniso);
    const waterTex = createWaterRippleTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    this.disposableTextures.push(grassTex, waterTex, shadowTex);

    // Extended terrain into horizon fog
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.0 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.meadowGroup.add(ground);

    // Pond ("đầm nước")
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 32),
      new THREE.MeshStandardMaterial({
        map: waterTex,
        roughness: 0.14,
        metalness: 0.25,
      })
    );
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(0.8, 0.02, -4.4);
    pond.receiveShadow = true;
    this.meadowGroup.add(pond);

    // Dế Mèn's neat burrow mound
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x452d1a, roughness: 0.9 });
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x0b0806, roughness: 0.95 });
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.05, 0.42, 16), soilMat);
    mound.position.set(-2.3, 0.21, -0.6);
    mound.receiveShadow = true;
    this.meadowGroup.add(mound);

    const burrowOpening = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), holeMat);
    burrowOpening.position.set(-2.05, 0.22, 0.02);
    burrowOpening.rotation.x = -0.35;
    this.meadowGroup.add(burrowOpening);

    // Dế Choắt's shallow rough hollow ("hang nông sát mặt đất")
    const choatMound = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 0.18, 12), soilMat);
    choatMound.position.set(1.4, 0.09, -0.8);
    this.meadowGroup.add(choatMound);

    const choatHole = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), holeMat);
    choatHole.position.set(1.32, 0.12, -0.36);
    choatHole.rotation.x = -0.5;
    this.meadowGroup.add(choatHole);

    // Natural perimeter rocks & instanced grass tufts
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.88 });
    [
      [-5.2, 0.35, -3.2, 0.9],
      [4.5, 0.45, -2.5, 1.1],
      [-4.2, 0.25, 2.4, 0.65],
      [4.8, 0.3, 1.9, 0.75],
    ].forEach(([x, y, z, s]) => {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
      rock.position.set(x, y * 0.6, z);
      rock.scale.set(1.2, 0.65, 1.0);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.meadowGroup.add(rock);
    });

    // Instanced tall grass blades around perimeter
    const bladeGeo = new THREE.ConeGeometry(0.055, 1.15, 4);
    bladeGeo.translate(0, 0.575, 0);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.75 });
    const count = 240;
    const grassMesh = new THREE.InstancedMesh(bladeGeo, bladeMat, count);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 7) * 0.23;
      const radius = 3.2 + (i % 13) * 0.68;
      dummy.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius - 0.8);
      dummy.rotation.set((Math.random() - 0.5) * 0.25, Math.random() * Math.PI, (Math.random() - 0.5) * 0.25);
      const scale = 0.75 + Math.random() * 0.65;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      grassMesh.setMatrixAt(i, dummy.matrix);
      tint.setHSL(0.24 + (Math.random() - 0.5) * 0.04, 0.52, 0.34 + Math.random() * 0.14);
      grassMesh.setColorAt(i, tint);
    }
    grassMesh.computeBoundingSphere();
    grassMesh.receiveShadow = true;
    this.meadowGroup.add(grassMesh);

    // Characters
    this.deMenRig = createDeMenGroup(shadowTex);
    this.deMenRig.group.position.set(-1.2, 0, 0.25);
    this.deMenRig.group.rotation.y = 0.45;
    this.meadowGroup.add(this.deMenRig.group);

    this.deChoatGroup = createDeChoatGroup(shadowTex);
    this.deChoatGroup.position.set(1.1, 0, -0.35);
    this.deChoatGroup.rotation.y = -0.65;
    this.meadowGroup.add(this.deChoatGroup);

    this.chiCocRig = createChiCocGroup(shadowTex);
    this.chiCocRig.group.position.set(0.4, 0, -2.2);
    this.chiCocRig.group.rotation.y = 0.12;
    this.meadowGroup.add(this.chiCocRig.group);

    this.caoCaoGroup = createCaoCaoGroup(shadowTex);
    this.caoCaoGroup.position.set(-2.9, 0, 1.65);
    this.caoCaoGroup.rotation.y = 0.8;
    this.meadowGroup.add(this.caoCaoGroup);

    this.labelAnchors.push(
      { id: 'char_de_men', title: 'Dế Mèn', obj: this.deMenRig.group, yOffset: 0.95, zone: 'meadow', kind: 'character' },
      { id: 'char_de_choat', title: 'Dế Choắt', obj: this.deChoatGroup, yOffset: 0.8, zone: 'meadow', kind: 'character' },
      { id: 'char_chi_coc', title: 'Chị Cốc', obj: this.chiCocRig.group, yOffset: 1.75, zone: 'meadow', kind: 'character' },
      { id: 'char_cao_cao', title: 'Chị Cào Cào', obj: this.caoCaoGroup, yOffset: 0.65, zone: 'meadow', kind: 'character' }
    );
  }

  private buildWheatZone() {
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const groundTex = createTerrainTexture('#4b5320', '#857530', maxAniso);
    const shadowTex = createContactShadowTexture();
    this.disposableTextures.push(groundTex, shadowTex);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.wheatGroup.add(ground);

    // Apple tree ("dưới cây táo")
    const treeGroup = new THREE.Group();
    treeGroup.position.set(-2.4, 0, -1.6);
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.92 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.78 });
    const appleMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.2, 10), barkMat);
    trunk.position.y = 1.1;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    [
      [0, 2.5, 0, 1.15],
      [-0.7, 2.2, 0.3, 0.82],
      [0.75, 2.25, -0.25, 0.86],
    ].forEach(([x, y, z, r]) => {
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), leafMat);
      crown.position.set(x, y, z);
      crown.castShadow = true;
      treeGroup.add(crown);
    });

    [
      [-0.5, 2.1, 0.85],
      [0.45, 2.4, 0.7],
      [-0.1, 1.9, 0.95],
      [0.65, 2.0, -0.65],
    ].forEach(([x, y, z]) => {
      const apple = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), appleMat);
      apple.position.set(x, y, z);
      treeGroup.add(apple);
    });
    this.wheatGroup.add(treeGroup);

    // Golden Wheat Field ("cánh đồng lúa mì vàng óng")
    const stalkGeo = new THREE.CylinderGeometry(0.025, 0.04, 1.25, 5);
    stalkGeo.translate(0, 0.625, 0);
    const stalkMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.65 });
    const wheatCount = 300;
    const wheatMesh = new THREE.InstancedMesh(stalkGeo, stalkMat, wheatCount);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < wheatCount; i++) {
      const x = 1.2 + (i % 20) * 0.42 + (Math.random() - 0.5) * 0.25;
      const z = -4.5 + Math.floor(i / 20) * 0.48 + (Math.random() - 0.5) * 0.25;
      dummy.position.set(x, 0, z);
      dummy.rotation.set((Math.random() - 0.5) * 0.16, Math.random() * Math.PI, (Math.random() - 0.5) * 0.16);
      const s = 0.8 + Math.random() * 0.35;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      wheatMesh.setMatrixAt(i, dummy.matrix);
      tint.setHSL(0.11 + (Math.random() - 0.5) * 0.025, 0.82, 0.52 + Math.random() * 0.12);
      wheatMesh.setColorAt(i, tint);
    }
    wheatMesh.computeBoundingSphere();
    wheatMesh.castShadow = !this.isSoftwareGl;
    this.wheatGroup.add(wheatMesh);

    // Distant symbolic rose on a tiny pedestal
    const rosePedestal = new THREE.Group();
    rosePedestal.position.set(-3.2, 0, 1.4);
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.03, 0.65, 8),
      new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.7 })
    );
    stem.position.y = 0.325;
    rosePedestal.add(stem);
    const petal = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.16, 0),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.42 })
    );
    petal.position.y = 0.7;
    rosePedestal.add(petal);
    this.wheatGroup.add(rosePedestal);

    // Actors
    this.princeRig = createHoangTuBeGroup(shadowTex);
    this.princeRig.group.position.set(-1.35, 0, 0.3);
    this.princeRig.group.rotation.y = 1.25;
    this.wheatGroup.add(this.princeRig.group);

    this.foxRig = createConCaoGroup(shadowTex);
    this.foxRig.group.position.set(1.65, 0, 0.15);
    this.foxRig.group.rotation.y = -1.3;
    this.wheatGroup.add(this.foxRig.group);

    this.labelAnchors.push(
      { id: 'char_prince', title: 'Hoàng tử bé', obj: this.princeRig.group, yOffset: 1.6, zone: 'wheatfield', kind: 'character' },
      { id: 'char_fox', title: 'Con cáo', obj: this.foxRig.group, yOffset: 1.05, zone: 'wheatfield', kind: 'character' }
    );
  }

  private buildPorchZone() {
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const gardenTex = createTerrainTexture('#293d2d', '#3b5239', maxAniso);
    const tinTex = createCorrugatedRoofTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    this.disposableTextures.push(gardenTex, tinTex, shadowTex);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ map: gardenTex, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.porchGroup.add(ground);

    // Veranda wooden floor & tin overhang ("mái tôn che dọc hành lang")
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.78 });
    const porchFloor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 3.2), woodMat);
    porchFloor.position.set(1.1, 0.08, -0.5);
    porchFloor.receiveShadow = true;
    this.porchGroup.add(porchFloor);

    // Wooden pillars
    [
      [-1.4, 1.15, 0.85],
      [3.6, 1.15, 0.85],
      [-1.4, 1.28, -1.85],
      [3.6, 1.28, -1.85],
    ].forEach(([x, y, z]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.3, 8), woodMat);
      post.position.set(x, y, z);
      post.castShadow = true;
      this.porchGroup.add(post);
    });

    // Corrugated tin roof
    const tinRoof = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 0.08, 3.6),
      new THREE.MeshStandardMaterial({ map: tinTex, roughness: 0.38, metalness: 0.65 })
    );
    tinRoof.position.set(1.1, 2.38, -0.5);
    tinRoof.rotation.x = 0.12;
    tinRoof.castShadow = true;
    this.porchGroup.add(tinRoof);

    // Wooden cupboard ("chạn thức ăn")
    const cupboard = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.45, 0.75), woodMat);
    cupboard.position.set(2.45, 0.88, -1.35);
    cupboard.castShadow = true;
    this.porchGroup.add(cupboard);

    // Characters on the porch & garden
    this.betoGroup = createDogGroup(shadowTex, 0xd4a373, 0x7f4f24, 0.95);
    this.betoGroup.position.set(0.9, 0.16, -0.2);
    this.betoGroup.rotation.y = 0.35;
    this.porchGroup.add(this.betoGroup);

    this.binoGroup = createDogGroup(shadowTex, 0x78716c, 0x44403c, 1.05);
    this.binoGroup.position.set(1.85, 0.16, -0.35);
    this.binoGroup.rotation.y = -0.45;
    this.porchGroup.add(this.binoGroup);

    this.laicaGroup = createDogGroup(shadowTex, 0xfef3c7, 0x9a3412, 0.92);
    this.laicaGroup.position.set(0.15, 0.16, 0.45);
    this.laicaGroup.rotation.y = 0.8;
    this.porchGroup.add(this.laicaGroup);

    // Shy rabbit ("thỏ non" for Situation 6) on left garden lawn
    this.thoNonGroup = createThoNonGroup(shadowTex);
    this.thoNonGroup.position.set(-2.35, 0, 0.55);
    this.thoNonGroup.rotation.y = 0.4;
    this.porchGroup.add(this.thoNonGroup);

    this.labelAnchors.push(
      { id: 'char_beto', title: 'Bê-tô', obj: this.betoGroup, yOffset: 0.9, zone: 'porch', kind: 'character' },
      { id: 'char_bino', title: 'Bi-nô', obj: this.binoGroup, yOffset: 0.95, zone: 'porch', kind: 'character' },
      { id: 'char_laica', title: 'Lai-ca', obj: this.laicaGroup, yOffset: 0.9, zone: 'porch', kind: 'character' },
      { id: 'char_thonon', title: 'Bạn nhỏ (Thỏ non)', obj: this.thoNonGroup, yOffset: 0.95, zone: 'porch', kind: 'character' }
    );
  }

  private buildHotspots(hotspots: LiteraryHotspot[]) {
    const geo = new THREE.OctahedronGeometry(0.16, 0);
    hotspots.forEach((h) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.5,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(h.position[0], h.position[1], h.position[2]);
      mesh.layers.set(1);
      mesh.userData.hotspot = h;

      if (h.worldZone === 'meadow') this.meadowGroup.add(mesh);
      else if (h.worldZone === 'wheatfield') this.wheatGroup.add(mesh);
      else this.porchGroup.add(mesh);

      this.hotspotMeshes.push({ mesh, data: h, baseY: h.position[1] });
      this.labelAnchors.push({
        id: h.id,
        title: h.title,
        obj: mesh,
        yOffset: 0.34,
        zone: h.worldZone,
        kind: 'hotspot',
      });
    });
  }

  private applyAtmosphereTargets() {
    let effectiveMode: Exclude<WeatherPreset, 'auto'>;
    if (this.weatherMode !== 'auto') {
      effectiveMode = this.weatherMode;
    } else if (this.currentZone === 'meadow') {
      effectiveMode = 'sunbeams';
    } else if (this.currentZone === 'wheatfield') {
      effectiveMode = 'golden_dusk';
    } else {
      effectiveMode = this.activeAnim === 'rain_to_sun' ? 'sunbeams' : 'rain';
    }

    if (effectiveMode === 'sunbeams') {
      _targetSkyColor.setHex(this.currentZone === 'porch' ? 0x243b53 : 0x162b3d);
      _targetKeyColor.setHex(0xfff0c4);
      _targetDustColor.setHex(0xfef3c7);
      _targetSunbeamColor.setHex(0xffeeb5);
      this.desiredKeyIntensity = 2.05;
      this.desiredSunbeamIntensity = 1.0;
      this.desiredDustIntensity = 0.9;
      this.desiredRainIntensity = 0.0;
    } else if (effectiveMode === 'golden_dusk') {
      _targetSkyColor.setHex(0x2a1f36);
      _targetKeyColor.setHex(0xfcd34d);
      _targetDustColor.setHex(0xfbbf24);
      _targetSunbeamColor.setHex(0xfdba74);
      this.desiredKeyIntensity = 1.95;
      this.desiredSunbeamIntensity = 0.85;
      this.desiredDustIntensity = 1.0;
      this.desiredRainIntensity = 0.0;
    } else {
      // rain
      _targetSkyColor.setHex(0x131e2a);
      _targetKeyColor.setHex(0xcbd5e1);
      _targetDustColor.setHex(0x94a3b8);
      _targetSunbeamColor.setHex(0x94a3b8);
      this.desiredKeyIntensity = 1.45;
      this.desiredSunbeamIntensity = 0.0;
      this.desiredDustIntensity = 0.28;
      this.desiredRainIntensity = 1.0;
    }

    soundEngine.updateAmbient(this.currentZone, effectiveMode);
  }

  public setWeatherMode(mode: WeatherPreset) {
    this.weatherMode = mode;
    this.applyAtmosphereTargets();
  }

  public setZone(
    zone: WorldZoneId,
    camPos: [number, number, number],
    targetPos: [number, number, number],
    immediate = false
  ) {
    this.currentZone = zone;
    this.meadowGroup.visible = zone === 'meadow';
    this.wheatGroup.visible = zone === 'wheatfield';
    this.porchGroup.visible = zone === 'porch';

    this.desiredCamPos.set(camPos[0], camPos[1], camPos[2]);
    this.desiredTarget.set(targetPos[0], targetPos[1], targetPos[2]);

    this.applyAtmosphereTargets();

    if (immediate) {
      this.camera.position.copy(this.desiredCamPos);
      this.controls.target.copy(this.desiredTarget);
      this.bgColor.copy(_targetSkyColor);
      this.fog.color.copy(this.bgColor);
      this.keyLight.color.copy(_targetKeyColor);
      this.keyLight.intensity = this.desiredKeyIntensity;
      this.sunbeamIntensity = this.desiredSunbeamIntensity;
      this.dustIntensity = this.desiredDustIntensity;
      this.rainIntensity = this.desiredRainIntensity;
      this.camTransitionActive = false;
    } else {
      this.camTransitionActive = true;
    }
  }

  public setCameraPreset(camPos: [number, number, number], targetPos: [number, number, number]) {
    this.desiredCamPos.set(camPos[0], camPos[1], camPos[2]);
    this.desiredTarget.set(targetPos[0], targetPos[1], targetPos[2]);
    this.camTransitionActive = true;
  }

  public triggerChoiceAnimation(anim: ChoiceOption['sceneAnimation']) {
    this.activeAnim = anim;
    this.animTimer = 0;

    if (anim === 'fox_approach') {
      this.foxDesiredX = -0.15;
    } else if (anim === 'fox_retreat') {
      this.foxDesiredX = 2.65;
    } else if (anim === 'default') {
      this.foxDesiredX = 1.65;
    }

    this.applyAtmosphereTargets();
  }

  public setFoxTamingProgress(step: number, startled = false) {
    // step 0..4 maps fox from far (2.05) to cozy side-by-side (-0.35)
    const clamped = Math.max(0, Math.min(4, step));
    this.foxDesiredX = 2.05 - clamped * 0.6;
    if (startled) {
      this.foxHopOffset = 0.38;
    }
  }

  public triggerTuLayAction(actionId: TuLayActionId | null) {
    this.activeTuLayAnim = actionId;
    this.tuLayTimer = 0;
    if (actionId === 'leu_ngheu' || actionId === 'ngo_ngac') {
      this.setCameraPreset([1.8, 1.7, 3.6], [1.1, 0.55, -0.35]);
    } else if (actionId !== null) {
      this.setCameraPreset([-2.2, 1.85, 3.8], [-1.15, 0.65, 0.25]);
    }
  }

  public triggerFireworks(durationSeconds = 9) {
    this.fireworksTimer = Math.max(this.fireworksTimer, durationSeconds);
    this.nextBurstCooldown = 0.02;
    this.fireworkPoints.visible = true;
  }

  public stopFireworks() {
    this.fireworksTimer = 0;
    for (const b of this.fireworkBursts) {
      b.active = false;
    }
    if (this.fireworkPoints) {
      this.fireworkPoints.visible = false;
    }
  }

  private spawnFireworkBurst() {
    const slot = this.fireworkBursts.find((b) => !b.active);
    if (!slot) return;

    const palettes = [
      [new THREE.Color(0xfbbf24), new THREE.Color(0xfef08a), new THREE.Color(0xf97316)],
      [new THREE.Color(0x34d399), new THREE.Color(0x38bdf8), new THREE.Color(0xfde047)],
      [new THREE.Color(0xfb7185), new THREE.Color(0xfbbf24), new THREE.Color(0xe879f9)],
      [new THREE.Color(0x38bdf8), new THREE.Color(0xa78bfa), new THREE.Color(0xffffff)],
    ];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];

    slot.active = true;
    slot.phase = 'rocket';
    slot.age = 0;
    slot.life = 1.6 + Math.random() * 0.5;
    slot.rocketX = (Math.random() - 0.5) * 6.2;
    slot.rocketY = 0.35;
    slot.rocketZ = -2.8 + Math.random() * 2.2;
    slot.apexY = 3.2 + Math.random() * 1.65;
    slot.rocketVy = 6.2 + Math.random() * 1.4;

    const baseIdx = this.fireworkBursts.indexOf(slot) * this.particlesPerBurst;
    const posAttr = this.fireworkPoints.geometry.getAttribute('position') as THREE.BufferAttribute;

    for (let i = 0; i < this.particlesPerBurst; i++) {
      const c = palette[i % palette.length];
      slot.baseColors[i * 3] = c.r;
      slot.baseColors[i * 3 + 1] = c.g;
      slot.baseColors[i * 3 + 2] = c.b;

      // Spherical Fibonacci + random jitter velocities for full 3D chrysanthemum burst
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const speed = 1.85 + Math.random() * 2.25;

      slot.velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      slot.velocities[i * 3 + 1] = Math.cos(phi) * speed + 0.65;
      slot.velocities[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;

      posAttr.setXYZ(baseIdx + i, slot.rocketX, slot.rocketY, slot.rocketZ);
    }
    posAttr.needsUpdate = true;
  }

  private updateFireworks(delta: number, elapsed: number) {
    if (this.fireworksTimer > 0) {
      this.fireworksTimer -= delta;
      this.nextBurstCooldown -= delta;
      if (this.nextBurstCooldown <= 0) {
        this.spawnFireworkBurst();
        this.nextBurstCooldown = 0.55 + Math.random() * 0.45;
      }
    }

    let anyActive = false;
    const posAttr = this.fireworkPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = this.fireworkPoints.geometry.getAttribute('color') as THREE.BufferAttribute;

    for (let b = 0; b < this.fireworkBursts.length; b++) {
      const burst = this.fireworkBursts[b];
      const baseIdx = b * this.particlesPerBurst;

      if (!burst.active) {
        for (let i = 0; i < this.particlesPerBurst; i++) {
          colAttr.setXYZ(baseIdx + i, 0, 0, 0);
        }
        continue;
      }

      anyActive = true;

      if (burst.phase === 'rocket') {
        burst.rocketY += burst.rocketVy * delta;
        burst.rocketVy = Math.max(2.6, burst.rocketVy - 2.2 * delta);

        // Render rocket head + shimmering trail
        for (let i = 0; i < this.particlesPerBurst; i++) {
          const trailRatio = i / this.particlesPerBurst;
          const jitterX = (Math.random() - 0.5) * 0.05;
          const jitterZ = (Math.random() - 0.5) * 0.05;
          posAttr.setXYZ(
            baseIdx + i,
            burst.rocketX + jitterX,
            burst.rocketY - trailRatio * 0.55,
            burst.rocketZ + jitterZ
          );
          const bright = Math.max(0, 1 - trailRatio * 1.4);
          colAttr.setXYZ(baseIdx + i, 1.0 * bright, 0.88 * bright, 0.55 * bright);
        }

        if (burst.rocketY >= burst.apexY) {
          burst.phase = 'burst';
          burst.age = 0;
          for (let i = 0; i < this.particlesPerBurst; i++) {
            posAttr.setXYZ(baseIdx + i, burst.rocketX, burst.rocketY, burst.rocketZ);
          }
          soundEngine.playFireworkBurst();
        }
      } else {
        burst.age += delta;
        const progress = burst.age / burst.life;
        if (progress >= 1) {
          burst.active = false;
          for (let i = 0; i < this.particlesPerBurst; i++) {
            colAttr.setXYZ(baseIdx + i, 0, 0, 0);
          }
          continue;
        }

        const drag = Math.exp(-1.75 * delta);
        const fade = Math.pow(1 - progress, 1.35);

        for (let i = 0; i < this.particlesPerBurst; i++) {
          const vx = burst.velocities[i * 3] * drag;
          const vy = (burst.velocities[i * 3 + 1] - 2.45 * delta) * drag;
          const vz = burst.velocities[i * 3 + 2] * drag;
          burst.velocities[i * 3] = vx;
          burst.velocities[i * 3 + 1] = vy;
          burst.velocities[i * 3 + 2] = vz;

          const px = posAttr.getX(baseIdx + i) + vx * delta;
          const py = Math.max(0.05, posAttr.getY(baseIdx + i) + vy * delta);
          const pz = posAttr.getZ(baseIdx + i) + vz * delta;
          posAttr.setXYZ(baseIdx + i, px, py, pz);

          const twinkle = 0.72 + 0.28 * Math.sin(elapsed * 22 + i * 1.7 + b);
          const intensity = fade * twinkle;
          colAttr.setXYZ(
            baseIdx + i,
            burst.baseColors[i * 3] * intensity,
            burst.baseColors[i * 3 + 1] * intensity,
            burst.baseColors[i * 3 + 2] * intensity
          );
        }
      }
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    this.fireworkPoints.visible = anyActive || this.fireworksTimer > 0;
  }

  private bindEvents() {
    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.addEventListener('click', this.handleClick);
    this.renderer.domElement.addEventListener('webglcontextlost', this.handleContextLost);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.handleContextRestored);
  }

  private handleContextLost = (e: Event) => {
    e.preventDefault();
    this.onContextLostChange?.(true);
  };

  private handleContextRestored = () => {
    this.onContextLostChange?.(false);
  };

  private handleResize = () => {
    if (this.disposed) return;
    const width = this.container.clientWidth || 1280;
    const height = this.container.clientHeight || 720;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private updatePointer(e: PointerEvent | MouseEvent) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handlePointerMove = (e: PointerEvent) => {
    const now = performance.now();
    if (now - this.lastHoverCheck < 45) return;
    this.lastHoverCheck = now;

    this.updatePointer(e);
    this.raycaster.layers.set(1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const activeMeshes = this.hotspotMeshes
      .filter((h) => h.data.worldZone === this.currentZone)
      .map((h) => h.mesh);
    const hits = this.raycaster.intersectObjects(activeMeshes, false);

    if (hits.length > 0) {
      const h = hits[0].object.userData.hotspot as LiteraryHotspot;
      this.hoveredHotspotId = h.id;
      this.renderer.domElement.style.cursor = 'pointer';
    } else {
      this.hoveredHotspotId = null;
      this.renderer.domElement.style.cursor = 'grab';
    }
  };

  private handleClick = (e: MouseEvent) => {
    this.updatePointer(e);
    this.raycaster.layers.set(1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const activeMeshes = this.hotspotMeshes
      .filter((h) => h.data.worldZone === this.currentZone)
      .map((h) => h.mesh);
    const hits = this.raycaster.intersectObjects(activeMeshes, false);
    if (hits.length > 0) {
      const h = hits[0].object.userData.hotspot as LiteraryHotspot;
      this.onHotspotSelect(h);
    }
  };

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = () => {
    if (this.disposed) return;
    const delta = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.getElapsedTime();
    this.animTimer += delta;

    // Smooth sky, fog, lighting & weather transitions
    const colorLerp = 1 - Math.exp(-3 * delta);
    this.bgColor.lerp(_targetSkyColor, colorLerp);
    this.fog.color.copy(this.bgColor);
    this.keyLight.color.lerp(_targetKeyColor, colorLerp);
    this.keyLight.intensity = THREE.MathUtils.damp(this.keyLight.intensity, this.desiredKeyIntensity, 3.0, delta);

    // Animate Sunlight Rays
    this.sunbeamIntensity = THREE.MathUtils.damp(this.sunbeamIntensity, this.desiredSunbeamIntensity, 2.5, delta);
    this.sunbeamGroup.visible = this.sunbeamIntensity > 0.02;
    if (this.sunbeamGroup.visible) {
      for (const b of this.sunbeamMeshes) {
        const mat = b.mesh.material as THREE.MeshBasicMaterial;
        mat.color.lerp(_targetSunbeamColor, colorLerp);
        const shimmer = 0.78 + 0.22 * Math.sin(elapsed * 0.7 + b.phase);
        mat.opacity = b.baseOpacity * this.sunbeamIntensity * shimmer;
      }
      this.sunbeamGroup.position.x = 0.5 + Math.sin(elapsed * 0.22) * 0.35;
    }

    // Animate Floating Dust / Pollen Motes
    this.dustIntensity = THREE.MathUtils.damp(this.dustIntensity, this.desiredDustIntensity, 2.5, delta);
    const dustMat = this.dustPoints.material as THREE.PointsMaterial;
    dustMat.color.lerp(_targetDustColor, colorLerp);
    dustMat.opacity = 0.68 * this.dustIntensity;
    this.dustPoints.visible = this.dustIntensity > 0.03;
    if (this.dustPoints.visible) {
      const dustAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < dustAttr.count; i++) {
        const ph = this.dustPhases[i];
        const bx = this.dustBasePos[i * 3];
        const by = this.dustBasePos[i * 3 + 1];
        const bz = this.dustBasePos[i * 3 + 2];
        dustAttr.setXYZ(
          i,
          bx + Math.sin(elapsed * 0.38 + ph) * 0.45,
          by + Math.sin(elapsed * 0.52 + ph * 1.3) * 0.28,
          bz + Math.cos(elapsed * 0.32 + ph * 0.7) * 0.35
        );
      }
      dustAttr.needsUpdate = true;
    }

    // Animate Universal Rain
    this.rainIntensity = THREE.MathUtils.damp(this.rainIntensity, this.desiredRainIntensity, 2.4, delta);
    const rainMat = this.rainPoints.material as THREE.PointsMaterial;
    rainMat.opacity = 0.65 * this.rainIntensity;
    this.rainPoints.visible = this.rainIntensity > 0.04;
    if (this.rainPoints.visible) {
      const rainAttr = this.rainPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < rainAttr.count; i++) {
        let y = rainAttr.getY(i) - delta * 9.8;
        if (y < 0) y = 6.6;
        rainAttr.setY(i, y);
      }
      rainAttr.needsUpdate = true;
    }

    // Animate 3D Celebration Fireworks
    if (this.fireworksTimer > 0 || this.fireworkPoints.visible) {
      this.updateFireworks(delta, elapsed);
    }

    // Smooth camera preset damping
    if (this.camTransitionActive) {
      const k = 4.2;
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.desiredCamPos.x, k, delta);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.desiredCamPos.y, k, delta);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.desiredCamPos.z, k, delta);

      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.desiredTarget.x, k, delta);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.desiredTarget.y, k, delta);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.desiredTarget.z, k, delta);

      if (
        this.camera.position.distanceTo(this.desiredCamPos) < 0.03 &&
        this.controls.target.distanceTo(this.desiredTarget) < 0.03
      ) {
        this.camTransitionActive = false;
      }
    }

    this.controls.update();

    // Animate hotspot beacons
    for (const item of this.hotspotMeshes) {
      if (item.data.worldZone !== this.currentZone) continue;
      item.mesh.rotation.y += delta * 1.4;
      item.mesh.position.y = item.baseY + Math.sin(elapsed * 2.4 + item.baseY) * 0.08;
      const targetScale = this.hoveredHotspotId === item.data.id ? 1.32 : 1.0;
      const s = THREE.MathUtils.damp(item.mesh.scale.x, targetScale, 8, delta);
      item.mesh.scale.setScalar(s);
    }

    // Zone-specific organic animations
    if (this.currentZone === 'meadow') {
      this.tuLayTimer += delta;
      // Default gentle breathing & antennae
      let dmTargetY = 0;
      let dmTargetRotZ = 0;
      let dmTargetPitch = 0;
      let dmWingAngle = 0.08;
      let antAmp = 0.14;
      let antSpeed = 2.6;

      if (this.activeTuLayAnim && this.tuLayTimer < 4.5) {
        if (this.activeTuLayAnim === 'dun_day') {
          dmTargetY = Math.abs(Math.sin(elapsed * 5.2)) * 0.16;
          dmTargetRotZ = Math.sin(elapsed * 5.2) * 0.08;
          antAmp = 0.35;
          antSpeed = 6.5;
        } else if (this.activeTuLayAnim === 'phanh_phach') {
          dmWingAngle = 0.28 + Math.abs(Math.sin(elapsed * 16)) * 0.36;
          dmTargetY = Math.abs(Math.sin(elapsed * 12)) * 0.08;
        } else if (this.activeTuLayAnim === 'ngoam_ngoap') {
          dmTargetPitch = Math.sin(elapsed * 10) * 0.18;
          antAmp = 0.22;
        } else if (this.activeTuLayAnim === 'leu_ngheu') {
          this.deChoatGroup.rotation.z = Math.sin(elapsed * 2.5) * 0.08;
        } else if (this.activeTuLayAnim === 'ngo_ngac') {
          this.deChoatGroup.rotation.y = -0.65 + Math.sin(elapsed * 4.5) * 0.42;
        }
      } else {
        this.deChoatGroup.rotation.z = THREE.MathUtils.damp(this.deChoatGroup.rotation.z, 0, 5, delta);
        this.deChoatGroup.rotation.y = THREE.MathUtils.damp(this.deChoatGroup.rotation.y, -0.65, 5, delta);
      }

      this.deMenRig.group.position.y = THREE.MathUtils.damp(this.deMenRig.group.position.y, dmTargetY, 10, delta);
      this.deMenRig.group.rotation.z = THREE.MathUtils.damp(this.deMenRig.group.rotation.z, dmTargetRotZ, 10, delta);
      this.deMenRig.group.rotation.x = THREE.MathUtils.damp(this.deMenRig.group.rotation.x, dmTargetPitch, 10, delta);
      this.deMenRig.antennaL.rotation.x = Math.sin(elapsed * antSpeed) * antAmp;
      this.deMenRig.antennaR.rotation.x = Math.cos(elapsed * antSpeed) * antAmp;

      if (this.activeAnim === 'de_men_strut') {
        this.deMenRig.group.position.x = THREE.MathUtils.damp(this.deMenRig.group.position.x, -0.75, 3.5, delta);
        this.deMenRig.wingL.rotation.y = Math.max(dmWingAngle, 0.16 + Math.sin(elapsed * 9) * 0.08);
        this.deMenRig.wingR.rotation.y = -Math.max(dmWingAngle, 0.16 + Math.sin(elapsed * 9) * 0.08);
      } else if (this.activeAnim === 'de_men_help') {
        this.deMenRig.group.position.x = THREE.MathUtils.damp(this.deMenRig.group.position.x, 0.25, 3.5, delta);
        this.deMenRig.wingL.rotation.y = dmWingAngle;
        this.deMenRig.wingR.rotation.y = -dmWingAngle;
      } else {
        this.deMenRig.group.position.x = THREE.MathUtils.damp(this.deMenRig.group.position.x, -1.2, 3.5, delta);
        this.deMenRig.wingL.rotation.y = THREE.MathUtils.damp(this.deMenRig.wingL.rotation.y, dmWingAngle, 8, delta);
        this.deMenRig.wingR.rotation.y = THREE.MathUtils.damp(this.deMenRig.wingR.rotation.y, -dmWingAngle, 8, delta);
      }

      if (this.activeAnim === 'chi_coc_strike') {
        const peck = Math.abs(Math.sin(elapsed * 4.5));
        this.chiCocRig.neckPivot.rotation.x = 0.25 + peck * 0.72;
        this.chiCocRig.wingL.rotation.z = 0.35 + peck * 0.45;
        this.chiCocRig.wingR.rotation.z = -0.35 - peck * 0.45;
        this.chiCocRig.group.position.z = THREE.MathUtils.damp(this.chiCocRig.group.position.z, -1.1, 4, delta);
      } else {
        this.chiCocRig.neckPivot.rotation.x = Math.sin(elapsed * 1.4) * 0.08;
        this.chiCocRig.wingL.rotation.z = 0.2;
        this.chiCocRig.wingR.rotation.z = -0.2;
        this.chiCocRig.group.position.z = THREE.MathUtils.damp(this.chiCocRig.group.position.z, -2.2, 4, delta);
      }
    } else if (this.currentZone === 'wheatfield') {
      // Scarf flutter & Fox approach/retreat/startle hop
      this.princeRig.scarfTail.rotation.y = 0.35 + Math.sin(elapsed * 3.2) * 0.16;
      this.foxRig.tail.rotation.y = Math.sin(elapsed * 2.1) * 0.22;
      this.foxRig.group.position.x = THREE.MathUtils.damp(
        this.foxRig.group.position.x,
        this.foxDesiredX,
        3.2,
        delta
      );
      this.foxHopOffset = THREE.MathUtils.damp(this.foxHopOffset, 0, 7.5, delta);
      this.foxRig.group.position.y = this.foxHopOffset;
    } else if (this.currentZone === 'porch') {
      if (this.activeAnim === 'empathy_circle') {
        this.thoNonGroup.position.x = THREE.MathUtils.damp(this.thoNonGroup.position.x, -1.0, 3.0, delta);
      } else {
        this.thoNonGroup.position.x = THREE.MathUtils.damp(this.thoNonGroup.position.x, -2.35, 3.0, delta);
      }
    }

    this.renderer.render(this.scene, this.camera);
    this.emitProjectedLabels();

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  private emitProjectedLabels() {
    const width = this.container.clientWidth || 1280;
    const height = this.container.clientHeight || 720;
    const labels: ProjectedLabel[] = [];

    for (const anchor of this.labelAnchors) {
      if (anchor.zone !== this.currentZone) continue;
      anchor.obj.getWorldPosition(_projVec);
      _projVec.y += anchor.yOffset;
      _projVec.project(this.camera);

      const inFront = _projVec.z < 1 && _projVec.z > -1;
      const x = ((_projVec.x + 1) / 2) * width;
      const y = ((-_projVec.y + 1) / 2) * height;
      const inside = x > 40 && x < width - 40 && y > 40 && y < height - 40;

      labels.push({
        id: anchor.id,
        title: anchor.title,
        x,
        y,
        visible: inFront && inside,
        kind: anchor.kind,
      });
    }
    this.onLabelsUpdate(labels);
  }

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);

    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('click', this.handleClick);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material?.dispose();
      }
    });

    this.disposableTextures.forEach((t) => t.dispose());
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
