import * as THREE from 'three';
import type { Lang } from '../types';
import {
  SIM_SCENARIOS,
  SIM_SCENARIO_MAP,
  type SimScenarioDef,
  type SimScenarioId,
} from './simScenarios';
import {
  buildRealisticSwissHouse,
  buildRealisticSwissPine,
  buildRealisticVehicle,
  createAsphaltTextures,
  createCobbleTexture,
  createGrassTexture,
  createSkyDome,
  createSwissFacadeTexture,
} from './pbrTextures';

export interface SimControlsState {
  gas: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
}

export interface SimTelemetry {
  speedKmh: number;
  steerAngle: number; // -1 to +1
  headingDeg: number; // 0 = straight ahead, -90 = right, +90 = left
  carX: number;
  carZ: number;
  activeScenarioId: SimScenarioId;
  activeScenarioIndex: number;
  distanceRemainingM: number;
  grandTourPct: number;
  blinkLeft: boolean;
  blinkRight: boolean;
  lowBeam: boolean;
  rearFog: boolean;
  hazards: boolean;
  reverseGear: boolean;
  cruiseEnabled: boolean;
  cruiseTargetKmh: number;
  rearAlert: 'tram-behind' | 'ambulance-behind' | null;
  turnHint: 'left' | 'right' | null;
  trafficLightPhase: 'red' | 'red-amber' | 'green' | null;
  paused: boolean;
  finishedTour: boolean;
}

export interface SimCallbacks {
  onTelemetry: (t: SimTelemetry) => void;
  onOutcome: (scenarioId: SimScenarioId, status: 'passed' | 'failed', message: string) => void;
}

// Offline synthesized Web Audio sound effects (horn, pass chime, fail buzz, blinker tick, tram bell!)
class SimAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensure(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.08, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + dur);
  }

  playPass() {
    this.playTone(523.25, 0.16, 'sine', 0.09, 0);
    this.playTone(659.25, 0.16, 'sine', 0.09, 0.11);
    this.playTone(783.99, 0.28, 'sine', 0.1, 0.22);
  }

  playFail() {
    this.playTone(220, 0.22, 'sawtooth', 0.07, 0);
    this.playTone(174.6, 0.34, 'sawtooth', 0.07, 0.18);
  }

  playHorn() {
    this.playTone(392, 0.28, 'sawtooth', 0.06, 0);
    this.playTone(493.88, 0.28, 'sawtooth', 0.05, 0);
  }

  playTramBell() {
    this.playTone(1180, 0.22, 'triangle', 0.05, 0);
    this.playTone(1180, 0.22, 'triangle', 0.05, 0.22);
  }

  playTick() {
    this.playTone(900, 0.022, 'square', 0.022, 0);
  }
}

function makeSignTexture(
  label: string,
  kind: 'speed' | 'zone' | 'stop' | 'warn' | 'blue' | 'green' | 'white'
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  if (kind === 'speed') {
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.strokeStyle = '#D62828';
    ctx.stroke();
    ctx.fillStyle = '#111827';
    ctx.font = '900 102px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 134);
  } else if (kind === 'zone') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 10;
    ctx.fillRect(24, 12, 208, 232);
    ctx.strokeRect(24, 12, 208, 232);
    ctx.fillStyle = '#111827';
    ctx.font = '900 36px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ZONE', 128, 56);
    if (label === '20') {
      ctx.fillStyle = '#0052A5';
      ctx.fillRect(38, 74, 180, 156);
      ctx.beginPath();
      ctx.arc(90, 124, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.strokeStyle = '#D62828';
      ctx.stroke();
      ctx.fillStyle = '#111827';
      ctx.font = '900 32px -apple-system, Helvetica, Arial, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('20', 90, 126);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 28px -apple-system, Helvetica, Arial, sans-serif';
      ctx.fillText('🚶 🚗', 152, 186);
    } else {
      ctx.beginPath();
      ctx.arc(128, 156, 66, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 16;
      ctx.strokeStyle = '#D62828';
      ctx.stroke();
      ctx.fillStyle = '#111827';
      ctx.font = '900 62px -apple-system, Helvetica, Arial, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 128, 160);
    }
  } else if (kind === 'stop') {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const px = 128 + Math.cos(a) * 116;
      const py = 128 + Math.sin(a) * 116;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 66px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STOP', 128, 132);
  } else if (kind === 'warn') {
    ctx.beginPath();
    ctx.moveTo(128, 22);
    ctx.lineTo(238, 224);
    ctx.lineTo(18, 224);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 24;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#D62828';
    ctx.stroke();
    ctx.fillStyle = '#111827';
    ctx.font = '900 84px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 168);
  } else if (kind === 'blue' || kind === 'green') {
    ctx.fillStyle = kind === 'green' ? '#008754' : '#0052A5';
    ctx.fillRect(16, 16, 224, 224);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 208, 208);
    ctx.fillStyle = label === 'POST' ? '#FFD100' : '#FFFFFF';
    ctx.font = '900 50px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 130);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(20, 14, 216, 228);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 14, 216, 228);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(164, 206);
    ctx.lineTo(164, 62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(86, 206);
    ctx.lineTo(86, 140);
    ctx.quadraticCurveTo(86, 108, 142, 92);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPedestrian(shirtColor = 0xf59e0b): THREE.Group {
  const g = new THREE.Group();
  const legs = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.85, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
  );
  legs.position.y = 0.42;
  legs.castShadow = true;
  g.add(legs);
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.65, 0.28),
    new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.7 })
  );
  torso.position.y = 1.15;
  torso.castShadow = true;
  g.add(torso);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.6 })
  );
  head.position.y = 1.66;
  head.castShadow = true;
  g.add(head);
  return g;
}

interface ActiveEvalState {
  resolved: boolean;
  didFullStop: boolean;
  stopHoldSec: number;
  enteredLeftBlinker: boolean;
  exitedRightBlinker: boolean;
  mergedWithRightBlinker: boolean;
  reachedMinAutostrasseSpeed: boolean;
  hadLowBeamBeforeTunnel: boolean;
  pulledIntoBay: boolean;
  lightTimer: number;
  signaledForTurn: boolean;
  tramBellPlayed: boolean;
  transitionTimer: number;
}

export class SwissDriveEngine {
  private container: HTMLElement;
  private callbacks: SimCallbacks;
  private lang: Lang;
  private audio = new SimAudio();

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private mirrorCamera: THREE.PerspectiveCamera;
  private skyDome: THREE.Mesh;
  private fog: THREE.FogExp2;
  private hemiLight: THREE.HemisphereLight;
  private sunLight: THREE.DirectionalLight;
  private headlightSpot: THREE.SpotLight;
  private playerHoodGroup: THREE.Group;

  // Dynamic 3D actors
  private encounterPed!: THREE.Group;
  private stopCrossCar!: THREE.Group;
  private rightPriorityCar!: THREE.Group;
  private zebraPed!: THREE.Group;
  private tramMesh!: THREE.Group;
  private lightBulbs!: { red: THREE.Mesh; amber: THREE.Mesh; green: THREE.Mesh };
  private roundaboutCar!: THREE.Group;
  private roundaboutCyclist!: THREE.Group;
  private zipperRightCar!: THREE.Group;
  private ambulance!: THREE.Group;
  private fogLeadCar!: THREE.Group;
  private postAuto!: THREE.Group;
  private tramTurnFront!: THREE.Group;
  private tramTurnBehindLeft!: THREE.Group;
  private tramTurnBehindRight!: THREE.Group;
  // 4 Complete-Coverage Scenarios (19–22)
  private busLaneBus!: THREE.Group;
  private railTrain1!: THREE.Group;
  private railTrain2!: THREE.Group;
  private railFlashingLights!: [THREE.Mesh, THREE.Mesh];
  private pedZoneWalker!: THREE.Group;
  private slowTractor!: THREE.Group;
  private crestOncomingCar!: THREE.Group;

  // Player vehicle state (true 2D bicycle-model turning!)
  private carX = 2.25;
  private carZ = -8;
  private carYaw = 0; // radians: 0 = -Z, +PI/2 = left (-X), -PI/2 = right (+X)
  private speedMs = 10;
  private steerAngle = 0; // -1 (left) to +1 (right)
  private blinkLeft = false;
  private blinkRight = false;
  private lowBeam = false;
  private rearFog = false;
  private hazards = false;
  private reverseGear = false;
  private cruiseEnabled = false;
  private cruiseTargetMs = 0;
  private blinkerClock = 0;

  public controls: SimControlsState = { gas: false, brake: false, left: false, right: false };

  private mode: 'tour' | 'single' = 'tour';
  private targetScenarioId: SimScenarioId = 'speed-50-town';
  private activeScenarioIdx = 0;
  private paused = false;
  private finishedTour = false;
  private evalStates = new Map<SimScenarioId, ActiveEvalState>();

  private rafId = 0;
  private lastTs = 0;
  private lastTelemetryTs = 0;
  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, lang: Lang, callbacks: SimCallbacks) {
    this.container = container;
    this.lang = lang;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x93c5fd);
    this.fog = new THREE.FogExp2(0xdbeafe, 0.0018);
    this.scene.fog = this.fog;

    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 240);
    this.camera = new THREE.PerspectiveCamera(62, w / h, 0.12, 460);
    // Live Rear-View Mirror Camera (wide rear aspect!)
    this.mirrorCamera = new THREE.PerspectiveCamera(48, 2.7, 0.4, 240);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    // Sky dome + Hemisphere bounce + Sun shadow directional light
    this.skyDome = createSkyDome();
    this.scene.add(this.skyDome);

    this.hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3f6212, 0.92);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 180;
    this.sunLight.shadow.camera.left = -45;
    this.sunLight.shadow.camera.right = 45;
    this.sunLight.shadow.camera.top = 45;
    this.sunLight.shadow.camera.bottom = -45;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Headlights spotlight (illuminates tunnels & fog!)
    this.headlightSpot = new THREE.SpotLight(0xfff7ed, 0, 105, Math.PI / 4.2, 0.48, 1.1);
    this.scene.add(this.headlightSpot);
    this.scene.add(this.headlightSpot.target);

    // Sculpted 3D Car Hood + Dashboard Cowl visible at bottom of windshield!
    this.playerHoodGroup = this.buildPlayerHood();
    this.scene.add(this.playerHoodGroup);

    this.buildWorld();
    this.startGrandTour();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.lastTs = performance.now();
    this.loop(this.lastTs);
  }

  private buildPlayerHood(): THREE.Group {
    const g = new THREE.Group();
    const hoodMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.2,
      metalness: 0.55,
    });
    const dashMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });

    // Sculpted metallic red Swiss hood visible over the dash
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.14, 1.85), hoodMat);
    hood.position.set(0, 0.94, -1.65);
    hood.rotation.x = 0.05;
    g.add(hood);

    // Hood center crease highlight
    const ridgeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 1.65), hoodMat);
    ridgeL.position.set(-0.52, 1.02, -1.62);
    g.add(ridgeL);
    const ridgeR = ridgeL.clone();
    ridgeR.position.x = 0.52;
    g.add(ridgeR);

    // Interior matte dashboard top cowl
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.65), dashMat);
    dash.position.set(0, 1.08, -0.58);
    g.add(dash);

    return g;
  }

  public setLang(lang: Lang) {
    this.lang = lang;
  }

  public setMuted(muted: boolean) {
    this.audio.muted = muted;
  }

  public setPaused(p: boolean) {
    this.paused = p;
    this.emitTelemetry();
  }

  public toggleLeftBlinker() {
    this.blinkLeft = !this.blinkLeft;
    if (this.blinkLeft) this.blinkRight = false;
    this.audio.playTick();
    this.emitTelemetry();
  }

  public toggleRightBlinker() {
    this.blinkRight = !this.blinkRight;
    if (this.blinkRight) this.blinkLeft = false;
    this.audio.playTick();
    this.emitTelemetry();
  }

  public toggleLowBeam() {
    this.lowBeam = !this.lowBeam;
    this.audio.playTick();
    this.emitTelemetry();
  }

  public toggleRearFog() {
    this.rearFog = !this.rearFog;
    this.audio.playTick();
    this.emitTelemetry();
  }

  public toggleHazards() {
    this.hazards = !this.hazards;
    this.audio.playTick();
    this.emitTelemetry();
  }

  public toggleReverse() {
    if (this.speedMs < 1.5) {
      this.reverseGear = !this.reverseGear;
      if (this.reverseGear) this.cruiseEnabled = false;
      this.audio.playTick();
      this.emitTelemetry();
    }
  }

  public toggleCruiseControl() {
    if (this.reverseGear) return;
    if (this.cruiseEnabled) {
      this.cruiseEnabled = false;
    } else {
      // Lock to current speed (min 15 km/h if tapped while nearly stopped)
      const curKmh = Math.round(this.speedMs * 3.6);
      const targetKmh = curKmh >= 10 ? curKmh : Math.min(SIM_SCENARIOS[this.activeScenarioIdx].speedLimit, 30);
      this.cruiseTargetMs = targetKmh / 3.6;
      this.cruiseEnabled = true;
    }
    this.audio.playTick();
    this.emitTelemetry();
  }

  public honk() {
    this.audio.playHorn();
  }

  private freshEval(): ActiveEvalState {
    return {
      resolved: false,
      didFullStop: false,
      stopHoldSec: 0,
      enteredLeftBlinker: false,
      exitedRightBlinker: false,
      mergedWithRightBlinker: false,
      reachedMinAutostrasseSpeed: false,
      hadLowBeamBeforeTunnel: false,
      pulledIntoBay: false,
      lightTimer: 0,
      signaledForTurn: false,
      tramBellPlayed: false,
      transitionTimer: 0,
    };
  }

  private resetActors() {
    this.encounterPed.position.set(4.6, 0, -760);
    this.stopCrossCar.position.set(-16, 0, -1065);
    this.rightPriorityCar.position.set(22, 0, -1360);
    this.zebraPed.position.set(5.4, 0, -1660);
    this.tramMesh.position.set(-34, 0, -1960);
    this.roundaboutCar.position.set(-14, 0, -2548);
    this.roundaboutCyclist.position.set(2.4, 0, -2585);
    this.zipperRightCar.position.set(2.25, 0, -3470);
    this.ambulance.position.set(0.4, 0, -3605);
    this.fogLeadCar.position.set(2.25, 0, -4070);
    this.postAuto.position.set(-1.1, 0, -4455);
    // 3 New Tram Turning Scenarios!
    this.tramTurnFront.position.set(-1.6, 0, -4765); // approaching from FRONT toward +Z
    this.tramTurnBehindLeft.position.set(-1.6, 0, -4820); // approaching from BEHIND toward -Z
    this.tramTurnBehindRight.position.set(3.35, 0, -5120); // approaching from BEHIND on right tracks toward -Z
    // Scenarios 19–22 actors
    this.busLaneBus.position.set(3.0, 0, -5445);
    this.railTrain1.position.set(-32, 0, -5870);
    this.railTrain2.position.set(54, 0, -5876);
    this.pedZoneWalker.position.set(0.8, 0, -6182);
    this.slowTractor.position.set(2.25, 0, -6375);
    this.crestOncomingCar.position.set(-2.25, 0, -6585);
  }

  public startGrandTour() {
    this.mode = 'tour';
    this.finishedTour = false;
    this.paused = false;
    this.evalStates.clear();
    SIM_SCENARIOS.forEach((s) => this.evalStates.set(s.id, this.freshEval()));
    this.spawnAtScenario('speed-50-town', false);
  }

  public startSingleScenario(id: SimScenarioId) {
    this.mode = 'single';
    this.targetScenarioId = id;
    this.finishedTour = false;
    this.paused = false;
    this.evalStates.set(id, this.freshEval());
    this.spawnAtScenario(id, true);
  }

  private spawnAtScenario(id: SimScenarioId, clearLights: boolean) {
    const sc = SIM_SCENARIO_MAP[id];
    this.activeScenarioIdx = sc.index;
    this.carX = sc.spawnX;
    this.carZ = sc.startZ - 8;
    this.carYaw = 0;
    this.speedMs = sc.spawnSpeedKmh / 3.6;
    this.steerAngle = 0;
    this.blinkLeft = false;
    this.blinkRight = false;
    this.hazards = false;
    this.reverseGear = false;
    this.cruiseEnabled = false;
    this.cruiseTargetMs = 0;
    if (clearLights) {
      this.lowBeam = false;
      this.rearFog = false;
    }
    this.resetActors();
    this.emitTelemetry();
  }

  private addSignPost(
    x: number,
    z: number,
    label: string,
    kind: 'speed' | 'zone' | 'stop' | 'warn' | 'blue' | 'green' | 'white'
  ) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 2.7, 8),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.3 })
    );
    pole.position.y = 1.35;
    pole.castShadow = true;
    g.add(pole);

    const tex = makeSignTexture(label, kind);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 1.18),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
    );
    face.position.set(0, 2.55, 0.07);
    g.add(face);
    g.position.set(x, 0, z);
    this.scene.add(g);
  }

  // Helper to build a realistic tram track corridor + catenary poles + glowing turn chevrons + side street!
  private addTramTurnCorridor(
    startZ: number,
    endZ: number,
    railCenterX: number,
    junctionZ: number,
    turnDir: 'left' | 'right',
    asphaltMat: THREE.MeshStandardMaterial
  ) {
    const length = Math.abs(endZ - startZ);
    const midZ = (startZ + endZ) / 2;

    // Granite trackbed strip
    const bed = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, length),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.92 })
    );
    bed.rotation.x = -Math.PI / 2;
    bed.position.set(railCenterX, 0.014, midZ);
    this.scene.add(bed);

    // Twin steel rails running longitudinally along Z
    const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 });
    [-0.55, 0.55].forEach((offset) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, length), railMat);
      rail.position.set(railCenterX + offset, 0.025, midZ);
      this.scene.add(rail);
    });

    // Overhead catenary wire & support masts every 45m
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    const wire = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, length), wireMat);
    wire.position.set(railCenterX, 5.2, midZ);
    this.scene.add(wire);

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 });
    for (let pz = startZ - 20; pz > endZ + 10; pz -= 48) {
      const px = railCenterX < 0 ? -5.6 : 5.6;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 5.8, 8), poleMat);
      mast.position.set(px, 2.9, pz);
      this.scene.add(mast);
      const armLen = Math.abs(px - railCenterX) + 0.5;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(armLen, 0.08, 0.08), poleMat);
      arm.position.set((px + railCenterX) / 2, 5.3, pz);
      this.scene.add(arm);
    }

    // Intersecting side street extending 36m left or right!
    const sideDir = turnDir === 'left' ? -1 : 1;
    const sideStreet = new THREE.Mesh(new THREE.PlaneGeometry(38, 10.5), asphaltMat);
    sideStreet.rotation.x = -Math.PI / 2;
    sideStreet.position.set(sideDir * 21, 0.008, junctionZ);
    sideStreet.receiveShadow = true;
    this.scene.add(sideStreet);

    // Painted white waiting line BESIDE tracks (never on rails!) + bright glowing cyan turn-guide chevrons!
    const waitX = turnDir === 'left' ? 1.85 : 0.7;
    const waitBar = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.42),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    waitBar.rotation.x = -Math.PI / 2;
    waitBar.position.set(waitX, 0.022, junctionZ + 8.5);
    this.scene.add(waitBar);

    // Glowing turn guide arrows showing exact 90-degree path into side street!
    const chevMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    const arcPts =
      turnDir === 'left'
        ? [
            [1.6, junctionZ + 5],
            [0.2, junctionZ + 2.5],
            [-2.2, junctionZ + 0.5],
            [-6.0, junctionZ],
            [-11.0, junctionZ],
          ]
        : [
            [1.2, junctionZ + 5],
            [2.8, junctionZ + 2.5],
            [5.4, junctionZ + 0.5],
            [9.2, junctionZ],
            [14.0, junctionZ],
          ];
    arcPts.forEach(([ax, az]) => {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.65, 16), chevMat);
      dot.rotation.x = -Math.PI / 2;
      dot.position.set(ax, 0.028, az);
      this.scene.add(dot);
    });
  }

  private buildWorld() {
    const totalLen = SIM_SCENARIOS.length * 300 + 240;
    const { map: asphaltMap, bumpMap: asphaltBump } = createAsphaltTextures();
    asphaltMap.repeat.set(1, totalLen / 18);
    asphaltBump.repeat.set(1, totalLen / 18);

    const asphaltMat = new THREE.MeshStandardMaterial({
      map: asphaltMap,
      bumpMap: asphaltBump,
      bumpScale: 0.04,
      roughness: 0.82,
      metalness: 0.05,
    });

    const grassTex = createGrassTexture();
    grassTex.repeat.set(40, totalLen / 14);
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(340, totalLen),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.96 })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(0, -0.06, -totalLen / 2 + 80);
    grass.receiveShadow = true;
    this.scene.add(grass);

    // Main continuous PBR asphalt ribbon
    const road = new THREE.Mesh(new THREE.PlaneGeometry(10.0, totalLen), asphaltMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -totalLen / 2 + 80);
    road.receiveShadow = true;
    this.scene.add(road);

    // Concrete curbs along road edges
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.9 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    [-4.75, 4.75].forEach((ex) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.18, totalLen), edgeMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(ex, 0.015, -totalLen / 2 + 80);
      this.scene.add(line);
    });
    // Raised sidewalks in urban areas (0 to -2400 and -4500 to -6300)
    [
      { zMid: -1200, len: 2400 },
      { zMid: -5400, len: 1800 },
    ].forEach(({ zMid, len }) => {
      [-6.4, 6.4].forEach((sx) => {
        const sw = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, len), curbMat);
        sw.position.set(sx, 0.06, zMid);
        sw.receiveShadow = true;
        this.scene.add(sw);
      });
    });

    // Dashed white centerline dashes
    const dashGeo = new THREE.PlaneGeometry(0.16, 4.5);
    for (let z = 0; z > -6620; z -= 11) {
      if (
        (z < -600 && z > -900) ||
        (z < -2520 && z > -2610) ||
        (z < -4500 && z > -5700) ||
        (z < -6150 && z > -6535)
      )
        continue;
      const d = new THREE.Mesh(dashGeo, edgeMat);
      d.rotation.x = -Math.PI / 2;
      d.position.set(0, 0.016, z);
      this.scene.add(d);
    }

    // Swiss architectural facades + multi-tier Swiss pines
    const facades = [
      createSwissFacadeTexture('#f5efe0', '#166534'),
      createSwissFacadeTexture('#e8edf5', '#991b1b'),
      createSwissFacadeTexture('#faebd7', '#1e3a8a'),
      createSwissFacadeTexture('#f3e8d2', '#78350f'),
    ];
    const roofColors = [0x991b1b, 0x7c2d12, 0x334155, 0x881337];

    for (let z = -30; z > -6580; z -= 28) {
      if (z < -2745 && z > -2965) continue; // skip inside tunnel
      // Skip directly across side-street junctions & rail crossing
      if (
        Math.abs(z - -4655) < 18 ||
        Math.abs(z - -4955) < 18 ||
        Math.abs(z - -5255) < 18 ||
        Math.abs(z - -5873) < 18 ||
        Math.abs(z - -6155) < 18 ||
        Math.abs(z - -1065) < 16 ||
        Math.abs(z - -1360) < 16 ||
        Math.abs(z - -2266) < 16
      ) {
        continue;
      }

      if (z < -2650 || z > -950) {
        const sc = 0.85 + (Math.abs(z) % 4) * 0.14;
        const tl = buildRealisticSwissPine(sc);
        tl.position.set(-11.2 - (Math.abs(z) % 5), 0, z);
        this.scene.add(tl);
        const tr = buildRealisticSwissPine(sc);
        tr.position.set(11.2 + (Math.abs(z) % 6), 0, z - 8);
        this.scene.add(tr);
      }

      if ((z > -2450 || (z < -4510 && z > -6260)) && Math.abs(z) % 56 < 28) {
        const fi = Math.abs(z) % facades.length;
        [-14.2, 14.2].forEach((hx) => {
          const house = buildRealisticSwissHouse(facades[fi], roofColors[fi]);
          house.position.set(hx, 0, z);
          this.scene.add(house);
        });
      }
    }

    // === SCENARIO 1: Town 50 (0 -> -300) ===
    this.addSignPost(5.4, -45, '50', 'speed');
    this.addSignPost(5.4, -175, '50', 'speed');

    // === SCENARIO 2: Tempo-30 (-300 -> -600) ===
    this.addSignPost(5.4, -345, '30', 'zone');
    this.addSignPost(5.4, -490, '30', 'zone');

    // === SCENARIO 3: Encounter Zone 20 (-600 -> -900) ===
    const cobbleTex = createCobbleTexture();
    cobbleTex.repeat.set(3, 55);
    const cobble = new THREE.Mesh(
      new THREE.PlaneGeometry(10.0, 280),
      new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.92 })
    );
    cobble.rotation.x = -Math.PI / 2;
    cobble.position.set(0, 0.012, -750);
    cobble.receiveShadow = true;
    this.scene.add(cobble);
    this.addSignPost(5.4, -645, '20', 'zone');
    this.encounterPed = buildPedestrian(0xec4899);
    this.scene.add(this.encounterPed);

    // === SCENARIO 4: Mandatory STOP (-900 -> -1200) ===
    this.addSignPost(5.4, -1042, 'STOP', 'stop');
    const stopBar = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.6), edgeMat);
    stopBar.rotation.x = -Math.PI / 2;
    stopBar.position.set(2.25, 0.02, -1052);
    this.scene.add(stopBar);
    const crossRoad1 = new THREE.Mesh(new THREE.PlaneGeometry(66, 10.0), asphaltMat);
    crossRoad1.rotation.x = -Math.PI / 2;
    crossRoad1.position.set(0, 0.005, -1065);
    this.scene.add(crossRoad1);
    this.stopCrossCar = buildRealisticVehicle(0x2563eb, 'car');
    this.stopCrossCar.rotation.y = -Math.PI / 2;
    this.scene.add(this.stopCrossCar);

    // === SCENARIO 5: Rechtsvortritt (-1200 -> -1500) ===
    this.addSignPost(5.4, -1325, '✕', 'warn');
    const crossRoad2 = crossRoad1.clone();
    crossRoad2.position.set(0, 0.005, -1360);
    this.scene.add(crossRoad2);
    this.rightPriorityCar = buildRealisticVehicle(0xdc2626, 'car');
    this.rightPriorityCar.rotation.y = Math.PI / 2;
    this.scene.add(this.rightPriorityCar);

    // === SCENARIO 6: Yellow Pedestrian Crossing (-1500 -> -1800) ===
    this.addSignPost(5.4, -1625, '🚶', 'blue');
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let sx = -3.9; sx <= 3.9; sx += 1.08) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 3.8), yellowMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.022, -1660);
      this.scene.add(stripe);
    }
    this.zebraPed = buildPedestrian(0x0ea5e9);
    this.scene.add(this.zebraPed);

    // === SCENARIO 7: Swiss Tram Priority (-1800 -> -2100) ===
    this.addSignPost(5.4, -1925, '🚊', 'warn');
    const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85 });
    [-1958.8, -1961.2].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(84, 0.06, 0.12), railMat);
      rail.position.set(0, 0.03, rz);
      this.scene.add(rail);
    });
    const tramClearBar = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.45), yellowMat);
    tramClearBar.rotation.x = -Math.PI / 2;
    tramClearBar.position.set(2.25, 0.022, -1950);
    this.scene.add(tramClearBar);
    this.tramMesh = buildRealisticVehicle(0x0284c7, 'tram');
    this.tramMesh.rotation.y = -Math.PI / 2;
    this.scene.add(this.tramMesh);

    // === SCENARIO 8: Traffic Light (-2100 -> -2400) ===
    const stopBar2 = stopBar.clone();
    stopBar2.position.set(2.25, 0.02, -2252);
    this.scene.add(stopBar2);
    const crossRoad3 = crossRoad1.clone();
    crossRoad3.position.set(0, 0.005, -2266);
    this.scene.add(crossRoad3);

    const tlPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 5.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5 })
    );
    tlPole.position.set(5.2, 2.6, -2254);
    this.scene.add(tlPole);
    const tlArm = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5 })
    );
    tlArm.position.set(3.5, 4.9, -2254);
    this.scene.add(tlArm);
    const tlBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 2.0, 0.55),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    tlBox.position.set(2.3, 4.5, -2254);
    this.scene.add(tlBox);
    const makeBulb = (yOff: number, color: number) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.1 })
      );
      m.position.set(2.3, 4.5 + yOff, -2253.68);
      this.scene.add(m);
      return m;
    };
    this.lightBulbs = {
      red: makeBulb(0.58, 0xef4444),
      amber: makeBulb(0, 0xf59e0b),
      green: makeBulb(-0.58, 0x22c55e),
    };

    // === SCENARIO 9: Swiss Roundabout (-2400 -> -2700) ===
    this.addSignPost(5.4, -2515, '↻', 'blue');
    const apron = new THREE.Mesh(new THREE.CircleGeometry(23, 32), asphaltMat);
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(-4.5, 0.01, -2565);
    this.scene.add(apron);
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 8.8, 0.6, 28),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.9 })
    );
    island.position.set(-5.8, 0.3, -2565);
    this.scene.add(island);
    for (let sx = -3.6; sx <= 3.6; sx += 1.05) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.0), yellowMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.022, -2612);
      this.scene.add(stripe);
    }
    this.roundaboutCar = buildRealisticVehicle(0xdc2626, 'car');
    this.roundaboutCar.rotation.y = -Math.PI / 2;
    this.scene.add(this.roundaboutCar);
    this.roundaboutCyclist = buildPedestrian(0xfacc15);
    this.scene.add(this.roundaboutCyclist);

    // === SCENARIO 10: Swiss Road Tunnel (-2700 -> -3000) ===
    this.addSignPost(5.4, -2745, 'TUNNEL', 'blue');
    this.addSignPost(5.4, -2760, '80', 'speed');
    const tunnelLen = 195;
    const tunnelZ = -2868;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, side: THREE.DoubleSide });
    const tunnelRoof = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.8, tunnelLen), wallMat);
    tunnelRoof.position.set(0, 6.2, tunnelZ);
    this.scene.add(tunnelRoof);
    [-5.7, 5.7].forEach((wx) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.8, 6.4, tunnelLen), wallMat);
      wall.position.set(wx, 3.1, tunnelZ);
      this.scene.add(wall);
    });
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
    for (let tz = -2780; tz > -2960; tz -= 18) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 2.2), stripMat);
      strip.position.set(0, 5.72, tz);
      this.scene.add(strip);
    }

    // === SCENARIO 11: Autostrasse 100 (-3000 -> -3300) ===
    this.addSignPost(5.4, -3042, '100', 'green');
    this.addSignPost(5.4, -3150, '100', 'speed');

    // === SCENARIO 12: Autobahn Zipper Merge (-3300 -> -3600) ===
    this.addSignPost(-5.4, -3345, 'MERGE', 'white');
    this.addSignPost(5.4, -3345, '80', 'speed');
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x431407 });
    for (let cz = -3455; cz >= -3545; cz -= 9) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 8), coneMat);
      const cx = cz > -3485 ? -4.2 + ((-3455 - cz) / 30) * 4.2 : -0.1;
      cone.position.set(cx, 0.45, cz);
      cone.castShadow = true;
      this.scene.add(cone);
    }
    this.zipperRightCar = buildRealisticVehicle(0x475569, 'car');
    this.scene.add(this.zipperRightCar);

    // === SCENARIO 13: Autobahn Rettungsgasse (-3600 -> -3900) ===
    this.addSignPost(5.4, -3640, 'STAU', 'warn');
    for (let qz = -3720; qz >= -3840; qz -= 28) {
      const qCar = buildRealisticVehicle(0x64748b, 'car');
      qCar.position.set(3.4, 0, qz);
      this.scene.add(qCar);
    }
    this.ambulance = buildRealisticVehicle(0xffffff, 'ambulance');
    this.scene.add(this.ambulance);

    // === SCENARIO 14: Dense Fog < 50 m (-3900 -> -4200) ===
    this.addSignPost(5.4, -3935, '!', 'warn');
    this.fogLeadCar = buildRealisticVehicle(0x334155, 'car');
    const fogLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff1111 })
    );
    fogLamp.position.set(-0.62, 0.78, 2.28);
    this.fogLeadCar.add(fogLamp);
    this.scene.add(this.fogLeadCar);

    // === SCENARIO 15: Alpine Mountain Postal Road & PostAuto (-4200 -> -4500) ===
    this.addSignPost(5.4, -4240, 'POST', 'blue');
    const cliff = new THREE.Mesh(
      new THREE.BoxGeometry(16, 30, 320),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 })
    );
    cliff.position.set(-12.8, 14, -4350);
    this.scene.add(cliff);
    // Dramatic snow-capped Swiss Alps flanking the pass on left & right (never blocking Scenario 16 road!)
    [
      [-54, -4340],
      [-62, -4450],
      [54, -4380],
      [62, -4470],
    ].forEach(([mx, mz], idx) => {
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(28, 62 + idx * 8, 7),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 })
      );
      peak.position.set(mx, 28, mz);
      this.scene.add(peak);
      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(12, 24, 7),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc })
      );
      snow.position.set(mx, 48 + idx * 4, mz);
      this.scene.add(snow);
    });
    const bay = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 54), asphaltMat);
    bay.rotation.x = -Math.PI / 2;
    bay.position.set(5.5, 0.012, -4365);
    this.scene.add(bay);
    this.postAuto = buildRealisticVehicle(0xffd100, 'postauto');
    this.postAuto.rotation.y = Math.PI;
    this.scene.add(this.postAuto);

    // === SCENARIO 16: Left Turn Across Central Tracks — Tram from FRONT (-4500 -> -4800) ===
    this.addSignPost(5.4, -4615, '🚊', 'warn');
    this.addTramTurnCorridor(-4500, -4800, -1.6, -4655, 'left', asphaltMat);
    this.tramTurnFront = buildRealisticVehicle(0x0369a1, 'tram');
    this.tramTurnFront.rotation.y = Math.PI; // coming from FRONT (+Z)
    this.scene.add(this.tramTurnFront);

    // === SCENARIO 17: Left Turn Across Central Tracks — Tram from BEHIND (-4800 -> -5100) ===
    this.addSignPost(5.4, -4915, '🚊', 'warn');
    this.addTramTurnCorridor(-4800, -5100, -1.6, -4955, 'left', asphaltMat);
    this.tramTurnBehindLeft = buildRealisticVehicle(0x0369a1, 'tram');
    // Facing -Z (overtaking from BEHIND!)
    this.scene.add(this.tramTurnBehindLeft);

    // === SCENARIO 18: Right Turn Across Right-Side Tracks — Tram from BEHIND (-5100 -> -5400) ===
    this.addSignPost(5.4, -5215, '🚊', 'warn');
    this.addTramTurnCorridor(-5100, -5400, 3.35, -5255, 'right', asphaltMat);
    this.tramTurnBehindRight = buildRealisticVehicle(0x0369a1, 'tram');
    this.scene.add(this.tramTurnBehindRight);

    // === SCENARIO 19: Reserved Swiss Bus Lane (-5400 -> -5700) ===
    this.addSignPost(5.4, -5435, 'BUS', 'blue');
    this.addSignPost(5.4, -5565, 'BUS', 'blue');
    // Solid yellow Swiss bus-lane divider line at x = 1.35 + tinted right bus lane
    const busLine = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 285), yellowMat);
    busLine.rotation.x = -Math.PI / 2;
    busLine.position.set(1.35, 0.02, -5550);
    this.scene.add(busLine);
    const busSurface = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 285),
      new THREE.MeshStandardMaterial({ color: 0x3b2f1e, roughness: 0.88 })
    );
    busSurface.rotation.x = -Math.PI / 2;
    busSurface.position.set(3.05, 0.012, -5550);
    this.scene.add(busSurface);
    // Painted yellow BUS lane chevrons every 45m
    for (let bz = -5460; bz >= -5650; bz -= 48) {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.45), yellowMat);
      bar.rotation.x = -Math.PI / 2;
      bar.position.set(3.05, 0.022, bz);
      this.scene.add(bar);
    }
    this.busLaneBus = buildRealisticVehicle(0xeab308, 'postauto');
    this.scene.add(this.busLaneBus);

    // === SCENARIO 20: Double-Track Railway & Approach Markers (-5700 -> -6000) ===
    // 3 / 2 / 1 railway approach distance posts
    this.addSignPost(5.4, -5745, '///', 'white');
    this.addSignPost(5.4, -5790, '//', 'white');
    this.addSignPost(5.4, -5835, '/', 'white');
    this.addSignPost(5.4, -5858, '✕✕', 'stop');
    // Stop bar before tracks
    const railStopBar = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.55), edgeMat);
    railStopBar.rotation.x = -Math.PI / 2;
    railStopBar.position.set(2.25, 0.022, -5861);
    this.scene.add(railStopBar);
    // TWO parallel steel tracks!
    [-5869.1, -5870.9, -5875.1, -5876.9].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(90, 0.06, 0.14), railMat);
      rail.position.set(0, 0.03, rz);
      this.scene.add(rail);
    });
    // Twin red flashing railway crossing warning lamps
    const rlPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 3.6, 8),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    rlPole.position.set(5.0, 1.8, -5862);
    this.scene.add(rlPole);
    const makeRailBulb = (xOff: number) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.1 })
      );
      m.position.set(5.0 + xOff, 3.35, -5861.7);
      this.scene.add(m);
      return m;
    };
    this.railFlashingLights = [makeRailBulb(-0.36), makeRailBulb(0.36)];
    this.railTrain1 = buildRealisticVehicle(0xdc2626, 'tram');
    this.railTrain1.rotation.y = -Math.PI / 2; // left -> right
    this.scene.add(this.railTrain1);
    this.railTrain2 = buildRealisticVehicle(0x0284c7, 'tram');
    this.railTrain2.rotation.y = Math.PI / 2; // right -> left (SECOND train!)
    this.scene.add(this.railTrain2);

    // === SCENARIO 21: Pedestrian Zone Bypass (-6000 -> -6300) ===
    this.addSignPost(5.4, -6135, 'ZONE', 'zone');
    this.addSignPost(0, -6166, '🚶', 'blue');
    // Cobblestone Pedestrian Zone straight ahead past z = -6165 + stone bollards
    const pedZoneCobble = new THREE.Mesh(
      new THREE.PlaneGeometry(10.0, 130),
      new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.92 })
    );
    pedZoneCobble.rotation.x = -Math.PI / 2;
    pedZoneCobble.position.set(0, 0.014, -6230);
    this.scene.add(pedZoneCobble);
    [-3.2, -1.1, 1.1, 3.2].forEach((bx) => {
      const bollard = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.22, 0.95, 10),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7 })
      );
      bollard.position.set(bx, 0.47, -6169);
      this.scene.add(bollard);
    });
    this.pedZoneWalker = buildPedestrian(0xa855f7);
    this.scene.add(this.pedZoneWalker);
    // Right bypass street at z = -6155 + glowing cyan right-turn dots
    const bypassStreet = new THREE.Mesh(new THREE.PlaneGeometry(38, 10.5), asphaltMat);
    bypassStreet.rotation.x = -Math.PI / 2;
    bypassStreet.position.set(21, 0.008, -6155);
    this.scene.add(bypassStreet);
    const bypassDotMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    [
      [2.1, -6148],
      [3.6, -6151],
      [6.2, -6155],
      [10.5, -6155],
      [15.0, -6155],
    ].forEach(([ax, az]) => {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.65, 16), bypassDotMat);
      dot.rotation.x = -Math.PI / 2;
      dot.position.set(ax, 0.028, az);
      this.scene.add(dot);
    });

    // === SCENARIO 22: Solid Line (Sicherheitslinie 6.01) & Blind Crest (-6300 -> -6600) ===
    this.addSignPost(5.4, -6340, 'NO', 'speed');
    this.addSignPost(5.4, -6352, '80', 'speed');
    // Solid continuous white Sicherheitslinie (SSV 6.01) from -6350 to -6535!
    const solidCenter = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 195), edgeMat);
    solidCenter.rotation.x = -Math.PI / 2;
    solidCenter.position.set(0, 0.02, -6445);
    this.scene.add(solidCenter);
    // Slow green farm tractor in right lane + unseen oncoming red car in left lane!
    this.slowTractor = buildRealisticVehicle(0x16a34a, 'car');
    this.scene.add(this.slowTractor);
    this.crestOncomingCar = buildRealisticVehicle(0xdc2626, 'car');
    this.crestOncomingCar.rotation.y = Math.PI;
    this.scene.add(this.crestOncomingCar);
  }

  private resolveScenario(sc: SimScenarioDef, status: 'passed' | 'failed', customMsg?: string) {
    const st = this.evalStates.get(sc.id);
    if (!st || st.resolved) return;
    st.resolved = true;
    if (status === 'passed') this.audio.playPass();
    else this.audio.playFail();

    const msg =
      customMsg ?? (status === 'passed' ? sc.passMsg[this.lang] : sc.defaultFailMsg[this.lang]);
    this.callbacks.onOutcome(sc.id, status, msg);

    if (this.mode === 'single') {
      this.speedMs = 0;
    }
  }

  private isTurningScenario(id: SimScenarioId): boolean {
    return (
      id === 'turn-left-tram-front' ||
      id === 'turn-left-tram-behind' ||
      id === 'turn-right-tram-behind' ||
      id === 'pedestrian-zone'
    );
  }

  private stepPhysicsAndRules(dt: number) {
    // 1. Speed physics (with realistic Cruise Control — Brake immediately disengages Cruise!)
    if (this.controls.brake && this.cruiseEnabled) {
      this.cruiseEnabled = false;
    }

    if (this.cruiseEnabled && !this.controls.gas && !this.controls.brake && !this.reverseGear) {
      const diff = this.cruiseTargetMs - this.speedMs;
      const cruiseAccel = Math.max(-5.5, Math.min(6.5, diff * 3.2));
      this.speedMs += cruiseAccel * dt;
    } else {
      const accel = this.controls.gas ? (this.reverseGear ? 5.2 : 9.8) : 0;
      const brakeDecel = this.controls.brake ? 20.0 : 0;
      const drag = 1.65;

      this.speedMs += (accel - brakeDecel - drag) * dt;
      if (!this.controls.gas && !this.controls.brake && this.speedMs < 0.25) {
        this.speedMs = 0;
      }
    }
    const maxSpeed = this.reverseGear ? 6.5 : 36;
    this.speedMs = Math.max(0, Math.min(maxSpeed, this.speedMs));

    // 2. True Bicycle-Model Steering & Car Heading (carYaw)
    const steerInput = (this.controls.right ? 1 : 0) - (this.controls.left ? 1 : 0);
    if (steerInput !== 0) {
      this.steerAngle += steerInput * 3.4 * dt;
    } else {
      this.steerAngle *= Math.max(0, 1 - 6.2 * dt);
    }
    this.steerAngle = Math.max(-1, Math.min(1, this.steerAngle));

    const scCurrent = SIM_SCENARIOS[this.activeScenarioIdx];
    const inTurnScenario = this.isTurningScenario(scCurrent.id);
    const dirSign = this.reverseGear ? -1 : 1;

    // Turning angular velocity scales smoothly with speed (bicycle kinematics!)
    const turnResponsiveness = inTurnScenario ? 1.42 : 0.72;
    const speedTurnFactor = Math.min(1.15, this.speedMs / 5.0);
    this.carYaw -= this.steerAngle * turnResponsiveness * speedTurnFactor * dirSign * dt;

    // Gentle lane-straightening assist on non-turning highway/town straightaways when user isn't actively steering
    if (!inTurnScenario && steerInput === 0 && Math.abs(this.carYaw) > 0.002) {
      this.carYaw *= Math.max(0, 1 - 2.6 * dt);
    }
    // Clamp yaw smoothly
    const maxYaw = inTurnScenario ? Math.PI * 0.62 : 0.58;
    this.carYaw = Math.max(-maxYaw, Math.min(maxYaw, this.carYaw));

    // Move along actual car heading vector!
    this.carX -= Math.sin(this.carYaw) * this.speedMs * dirSign * dt;
    this.carZ -= Math.cos(this.carYaw) * this.speedMs * dirSign * dt;

    // Dynamic road boundaries (open up into the intersecting side streets at Scenarios 16, 17, 18, 21 & Alpine bay!)
    const inAlpineBayZ = this.carZ < -4335 && this.carZ > -4395;
    const inLeftTurn16 = this.carZ < -4646 && this.carZ > -4666;
    const inLeftTurn17 = this.carZ < -4946 && this.carZ > -4966;
    const inRightTurn18 = this.carZ < -5246 && this.carZ > -5266;
    const inRightTurn21 = this.carZ < -6146 && this.carZ > -6166;

    const minLeftX = inLeftTurn16 || inLeftTurn17 ? -26 : -4.1;
    const maxRightX = inRightTurn18 || inRightTurn21 ? 26 : inAlpineBayZ ? 5.9 : 4.1;
    if (this.carX < minLeftX) {
      this.carX = minLeftX;
      if (this.carYaw > 0 && !inLeftTurn16 && !inLeftTurn17) this.carYaw *= 0.5;
    }
    if (this.carX > maxRightX) {
      this.carX = maxRightX;
      if (this.carYaw < 0 && !inRightTurn18 && !inRightTurn21) this.carYaw *= 0.5;
    }

    // 3. Determine active scenario
    if (this.mode === 'tour') {
      const idx = Math.min(
        SIM_SCENARIOS.length - 1,
        Math.max(0, Math.floor(Math.abs(Math.min(0, this.carZ)) / 300))
      );
      this.activeScenarioIdx = idx;
    } else {
      this.activeScenarioIdx = SIM_SCENARIO_MAP[this.targetScenarioId].index;
    }

    const sc = SIM_SCENARIOS[this.activeScenarioIdx];
    const st = this.evalStates.get(sc.id) ?? this.freshEval();
    this.evalStates.set(sc.id, st);

    const kmh = this.speedMs * 3.6;

    // 4. Environment lighting, sun shadow tracking & fog
    const inTunnel = this.carZ < -2770 && this.carZ > -2965;
    const inFog = this.carZ < -3925 && this.carZ > -4175;
    this.skyDome.position.set(this.carX, 0, this.carZ);
    this.skyDome.visible = !inTunnel && !inFog;

    this.sunLight.position.set(this.carX + 38, 68, this.carZ + 32);
    this.sunLight.target.position.set(this.carX, 0, this.carZ - 18);

    if (inTunnel) {
      this.scene.background = new THREE.Color(0x0f172a);
      this.fog.color.setHex(0x0f172a);
      this.fog.density = 0.008;
      this.hemiLight.intensity = 0.3;
      this.sunLight.intensity = 0.08;
    } else if (inFog) {
      this.scene.background = new THREE.Color(0xe2e8f0);
      this.fog.color.setHex(0xe2e8f0);
      this.fog.density = 0.044;
      this.hemiLight.intensity = 0.85;
      this.sunLight.intensity = 0.3;
    } else {
      this.scene.background = new THREE.Color(0x93c5fd);
      this.fog.color.setHex(0xdbeafe);
      this.fog.density = 0.0018;
      this.hemiLight.intensity = 0.92;
      this.sunLight.intensity = 1.35;
    }

    // Headlight spotlight tracks true car yaw!
    const fwdX = -Math.sin(this.carYaw);
    const fwdZ = -Math.cos(this.carYaw);
    this.headlightSpot.intensity = this.lowBeam ? 5.2 : 0;
    this.headlightSpot.position.set(this.carX + fwdX * 1.4, 1.0, this.carZ + fwdZ * 1.4);
    this.headlightSpot.target.position.set(this.carX + fwdX * 36, 0.15, this.carZ + fwdZ * 36);

    // 5. Evaluate scenario rules & animate traffic
    this.evaluateActiveScenario(sc, st, kmh, dt);

    // 6. Position 3D car hood, Driver's Eye Camera, and Live Rear-View Mirror Camera!
    this.playerHoodGroup.position.set(this.carX, 0, this.carZ);
    this.playerHoodGroup.rotation.y = this.carYaw;

    // Driver sits slightly left of car center (LHD Swiss car!)
    const rightX = Math.cos(this.carYaw);
    const rightZ = -Math.sin(this.carYaw);
    const eyeX = this.carX - rightX * 0.34;
    const eyeZ = this.carZ - rightZ * 0.34;

    this.camera.position.set(eyeX, 1.44, eyeZ);
    this.camera.lookAt(
      eyeX + fwdX * 28 + rightX * this.steerAngle * 2.4,
      1.18,
      eyeZ + fwdZ * 28 + rightZ * this.steerAngle * 2.4
    );
    this.camera.rotation.z = -this.steerAngle * 0.022;

    // Live Rear-View Mirror Camera mounted at top-center windshield looking straight BEHIND the car!
    this.mirrorCamera.position.set(this.carX, 1.62, this.carZ);
    this.mirrorCamera.lookAt(this.carX - fwdX * 45, 1.35, this.carZ - fwdZ * 45);

    // 7. Continuous Grand Tour auto-advance after completing a 90-degree turning scenario!
    if (this.mode === 'tour' && inTurnScenario && st.resolved) {
      st.transitionTimer += dt;
      if (st.transitionTimer >= 1.35) {
        const nextIdx = sc.index + 1;
        if (nextIdx < SIM_SCENARIOS.length) {
          this.spawnAtScenario(SIM_SCENARIOS[nextIdx].id, false);
        } else {
          this.finishedTour = true;
          this.speedMs = 0;
        }
      }
    }

    if (this.mode === 'tour' && this.carZ <= -(SIM_SCENARIOS.length * 300 - 15) && !this.finishedTour) {
      this.finishedTour = true;
      this.speedMs = 0;
    }
    if (this.mode === 'single' && !inTurnScenario && this.carZ <= sc.endZ + 5) {
      this.speedMs = 0;
    }
  }

  private evaluateActiveScenario(sc: SimScenarioDef, st: ActiveEvalState, kmh: number, dt: number) {
    switch (sc.id) {
      case 'speed-50-town': {
        if (this.carZ < -55 && this.carZ > -280 && kmh > 54.5) this.resolveScenario(sc, 'failed');
        if (this.carZ <= -280 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'tempo-30-zone': {
        if (this.carZ < -355 && this.carZ > -580 && kmh > 34.5) this.resolveScenario(sc, 'failed');
        if (this.carZ <= -580 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'encounter-zone-20': {
        if (this.carZ < -645 && this.encounterPed.position.x > -4.8) {
          this.encounterPed.position.x -= 1.85 * dt;
        }
        if (this.carZ < -655 && this.carZ > -880 && kmh > 24.5) this.resolveScenario(sc, 'failed');
        const distPed = Math.hypot(
          this.carX - this.encounterPed.position.x,
          this.carZ - this.encounterPed.position.z
        );
        if (distPed < 3.0 && this.encounterPed.position.x > -1.5 && kmh > 8) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -880 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'stop-sign': {
        if (this.carZ < -960 && this.stopCrossCar.position.x < 24) {
          this.stopCrossCar.position.x += 7.5 * dt;
        }
        if (this.carZ <= -1032 && this.carZ >= -1056 && kmh < 1.2) {
          st.stopHoldSec += dt;
          if (st.stopHoldSec >= 0.25) st.didFullStop = true;
        }
        if (this.carZ < -1058 && !st.didFullStop) this.resolveScenario(sc, 'failed');
        if (this.carZ <= -1140 && !st.resolved) {
          this.resolveScenario(sc, st.didFullStop ? 'passed' : 'failed');
        }
        break;
      }
      case 'rechtsvortritt': {
        if (this.carZ < -1275 && this.rightPriorityCar.position.x > -20) {
          this.rightPriorityCar.position.x -= 6.8 * dt;
        }
        if (
          this.carZ < -1353 &&
          this.carZ > -1368 &&
          this.rightPriorityCar.position.x > -2.2 &&
          this.rightPriorityCar.position.x < 10.5
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -1440 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'pedestrian-crossing': {
        if (this.carZ < -1580 && this.zebraPed.position.x > -5.2) {
          this.zebraPed.position.x -= 2.0 * dt;
        }
        if (
          this.carZ < -1655 &&
          this.carZ > -1665 &&
          this.zebraPed.position.x > -1.2 &&
          this.zebraPed.position.x < 4.9
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -1740 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'tram-priority': {
        if (this.carZ < -1870 && this.tramMesh.position.x < 34) {
          this.tramMesh.position.x += 8.4 * dt;
          if (!st.tramBellPlayed) {
            st.tramBellPlayed = true;
            this.audio.playTramBell();
          }
        }
        if (
          this.carZ < -1952 &&
          this.carZ > -1968 &&
          this.tramMesh.position.x > -11 &&
          this.tramMesh.position.x < 12
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -2040 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'traffic-light-red-amber': {
        if (this.carZ < -2155) st.lightTimer += dt;
        const phase = this.getTrafficLightPhase(st);
        const setGlow = (mesh: THREE.Mesh, on: boolean) => {
          (mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = on ? 3.2 : 0.08;
        };
        setGlow(this.lightBulbs.red, phase === 'red' || phase === 'red-amber');
        setGlow(this.lightBulbs.amber, phase === 'red-amber');
        setGlow(this.lightBulbs.green, phase === 'green');
        if (this.carZ < -2254 && (phase === 'red' || phase === 'red-amber')) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -2340 && !st.resolved) this.resolveScenario(sc, 'passed');
        break;
      }
      case 'roundabout-exit': {
        if (this.carZ < -2475 && this.roundaboutCar.position.x < 14) {
          this.roundaboutCar.position.x += 6.2 * dt;
        }
        if (this.carZ < -2535 && this.roundaboutCyclist.position.z > -2645) {
          this.roundaboutCyclist.position.z -= 4.8 * dt;
        }
        if (
          this.carZ < -2540 &&
          this.carZ > -2556 &&
          this.roundaboutCar.position.x > -4.5 &&
          this.roundaboutCar.position.x < 5.5
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ < -2518 && this.carZ > -2555 && this.blinkLeft) {
          st.enteredLeftBlinker = true;
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ < -2562 && this.carZ > -2620 && this.blinkRight) {
          st.exitedRightBlinker = true;
        }
        if (this.carZ <= -2645 && !st.resolved) {
          this.resolveScenario(
            sc,
            st.exitedRightBlinker && !st.enteredLeftBlinker ? 'passed' : 'failed'
          );
        }
        break;
      }
      case 'tunnel-lights': {
        if (this.carZ <= -2772 && this.carZ > -2790) {
          if (this.lowBeam) st.hadLowBeamBeforeTunnel = true;
          else this.resolveScenario(sc, 'failed');
        }
        if (this.carZ < -2775 && this.carZ > -2965 && (!this.lowBeam || kmh > 85)) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -2975 && !st.resolved) {
          this.resolveScenario(sc, st.hadLowBeamBeforeTunnel ? 'passed' : 'failed');
        }
        break;
      }
      case 'autostrasse-100': {
        if (this.carZ < -3060 && this.carZ > -3275) {
          if (kmh >= 68) st.reachedMinAutostrasseSpeed = true;
          if (kmh > 105) this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -3280 && !st.resolved) {
          this.resolveScenario(sc, st.reachedMinAutostrasseSpeed ? 'passed' : 'failed');
        }
        break;
      }
      case 'zipper-merge': {
        if (this.carZ < -3330 && this.zipperRightCar.position.z > -3575) {
          this.zipperRightCar.position.z -= 12 * dt;
        }
        if (this.carZ < -3370 && this.carZ > -3505 && this.blinkRight && this.carX > 0.2) {
          st.mergedWithRightBlinker = true;
        }
        if (this.carZ < -3478 && this.carZ > -3548 && this.carX < 0.45) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -3560 && !st.resolved) {
          this.resolveScenario(sc, st.mergedWithRightBlinker ? 'passed' : 'failed');
        }
        break;
      }
      case 'emergency-corridor': {
        const sirenPulse = Math.sin(performance.now() * 0.018) > 0;
        const sL = this.ambulance.getObjectByName('sirenL') as THREE.Mesh | undefined;
        const sR = this.ambulance.getObjectByName('sirenR') as THREE.Mesh | undefined;
        if (sL && sR) {
          (sL.material as THREE.MeshStandardMaterial).emissiveIntensity = sirenPulse ? 3.5 : 0.2;
          (sR.material as THREE.MeshStandardMaterial).emissiveIntensity = sirenPulse ? 0.2 : 3.5;
        }
        if (this.carZ < -3655 && this.ambulance.position.z > -3885) {
          this.ambulance.position.z -= 19.5 * dt;
        }
        if (Math.abs(this.ambulance.position.z - this.carZ) < 6) {
          if (this.carX > -2.3 || kmh > 60) this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -3855 && !st.resolved) {
          this.resolveScenario(
            sc,
            this.carX < -2.1 || this.ambulance.position.z < this.carZ - 12 ? 'passed' : 'failed'
          );
        }
        break;
      }
      case 'dense-fog-50m': {
        if (this.carZ < -3940 && this.fogLeadCar.position.z > -4190) {
          this.fogLeadCar.position.z -= 11 * dt;
        }
        if (this.carZ < -3995 && this.carZ > -4145 && kmh > 55) this.resolveScenario(sc, 'failed');
        if (this.carZ <= -4155 && !st.resolved) {
          this.resolveScenario(sc, this.rearFog ? 'passed' : 'failed');
        }
        break;
      }
      case 'alpine-postauto': {
        if (this.carZ < -4270 && this.postAuto.position.z < -4285) {
          this.postAuto.position.z += 9.5 * dt;
        }
        if (this.carZ < -4335 && this.carZ > -4395 && this.carX > 3.1 && kmh < 28) {
          st.pulledIntoBay = true;
        }
        if (Math.abs(this.postAuto.position.z - this.carZ) < 6.5 && this.carX < 2.9) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -4450 && !st.resolved) {
          this.resolveScenario(sc, st.pulledIntoBay ? 'passed' : 'failed');
        }
        break;
      }

      // === SCENARIO 16: Left Turn Across Central Tracks — Tram from FRONT ===
      case 'turn-left-tram-front': {
        if (this.carZ < -4540 && this.tramTurnFront.position.z < -4560) {
          this.tramTurnFront.position.z += 9.2 * dt;
          if (!st.tramBellPlayed && this.carZ < -4600) {
            st.tramBellPlayed = true;
            this.audio.playTramBell();
          }
        }
        if (this.blinkLeft && this.carZ < -4575) st.signaledForTurn = true;

        // Fail if entering/blocking central tram tracks (x < 0.35) while oncoming tram is near junction!
        const tramNear = Math.abs(this.tramTurnFront.position.z - this.carZ) < 13.5;
        if (this.carX < 0.35 && tramNear) {
          this.resolveScenario(sc, 'failed');
        }
        // Pass when safely turned LEFT across tracks into side street (x < -6.2) with left blinker!
        if (this.carX < -6.2 && !st.resolved) {
          this.resolveScenario(sc, st.signaledForTurn ? 'passed' : 'failed');
        }
        // Fail if user completely drove straight past the junction without turning!
        if (this.carZ < -4695 && !st.resolved) {
          this.resolveScenario(sc, 'failed');
        }
        break;
      }

      // === SCENARIO 17: Left Turn Across Central Tracks — Tram from BEHIND ===
      case 'turn-left-tram-behind': {
        if (this.carZ < -4840 && this.tramTurnBehindLeft.position.z > -5055) {
          this.tramTurnBehindLeft.position.z -= 11.8 * dt;
          if (!st.tramBellPlayed && this.carZ < -4900) {
            st.tramBellPlayed = true;
            this.audio.playTramBell();
          }
        }
        if (this.blinkLeft && this.carZ < -4875) st.signaledForTurn = true;

        // Fail if crossing onto central tracks (x < 0.35) while tram from BEHIND is approaching/passing!
        const tramConflict =
          this.tramTurnBehindLeft.position.z > this.carZ - 12 &&
          this.tramTurnBehindLeft.position.z < this.carZ + 22;
        if (this.carX < 0.35 && tramConflict) {
          this.resolveScenario(sc, 'failed');
        }
        // Pass when safely turned LEFT into side street (x < -6.2) after tram cleared!
        if (this.carX < -6.2 && !st.resolved) {
          this.resolveScenario(sc, st.signaledForTurn ? 'passed' : 'failed');
        }
        if (this.carZ < -4995 && !st.resolved) {
          this.resolveScenario(sc, 'failed');
        }
        break;
      }

      // === SCENARIO 18: Right Turn Across Right-Side Tracks — Tram from BEHIND ===
      case 'turn-right-tram-behind': {
        if (this.carZ < -5140 && this.tramTurnBehindRight.position.z > -5355) {
          this.tramTurnBehindRight.position.z -= 11.8 * dt;
          if (!st.tramBellPlayed && this.carZ < -5200) {
            st.tramBellPlayed = true;
            this.audio.playTramBell();
          }
        }
        if (this.blinkRight && this.carZ < -5175) st.signaledForTurn = true;

        // Fail if crossing onto right-side tracks (x > 2.05) while tram from BEHIND is approaching/passing!
        const tramConflict =
          this.tramTurnBehindRight.position.z > this.carZ - 12 &&
          this.tramTurnBehindRight.position.z < this.carZ + 22;
        if (this.carX > 2.05 && tramConflict) {
          this.resolveScenario(sc, 'failed');
        }
        // Pass when safely turned RIGHT across right-side tracks into side street (x > 6.5)!
        if (this.carX > 6.5 && !st.resolved) {
          this.resolveScenario(sc, st.signaledForTurn ? 'passed' : 'failed');
        }
        if (this.carZ < -5295 && !st.resolved) {
          this.resolveScenario(sc, 'failed');
        }
        break;
      }

      // === SCENARIO 19: Reserved Swiss Bus Lane (SSV 2.64) ===
      case 'bus-lane': {
        if (this.carZ < -5420 && this.busLaneBus.position.z > -5710) {
          this.busLaneBus.position.z -= 11.5 * dt;
        }
        // Fail if driving into the yellow BUS lane (carX > 1.35) or speeding > 54.5 km/h
        if (this.carZ < -5440 && this.carZ > -5680 && (this.carX > 1.35 || kmh > 54.5)) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -5680 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      // === SCENARIO 20: Double-Track Railway & Second Train (SSV 3.23) ===
      case 'double-rail-crossing': {
        if (this.carZ < -5760) {
          if (this.railTrain1.position.x < 38) this.railTrain1.position.x += 12.0 * dt;
          if (this.railTrain2.position.x > -38) this.railTrain2.position.x -= 11.5 * dt;
          if (!st.tramBellPlayed) {
            st.tramBellPlayed = true;
            this.audio.playTramBell();
          }
        }
        const trainsActive =
          (this.railTrain1.position.x > -24 && this.railTrain1.position.x < 24) ||
          (this.railTrain2.position.x > -24 && this.railTrain2.position.x < 26);

        // Alternating flashing red lights while trains are active
        const alt = Math.sin(performance.now() * 0.015) > 0;
        (this.railFlashingLights[0].material as THREE.MeshStandardMaterial).emissiveIntensity =
          trainsActive && alt ? 3.5 : 0.08;
        (this.railFlashingLights[1].material as THREE.MeshStandardMaterial).emissiveIntensity =
          trainsActive && !alt ? 3.5 : 0.08;

        if (this.carZ < -5864 && this.carZ > -5882 && trainsActive) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -5945 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      // === SCENARIO 21: Pedestrian Zone Bypass (SSV 2.59.3) ===
      case 'pedestrian-zone': {
        // Gentle strolling pedestrian inside the zone
        this.pedZoneWalker.position.x = Math.sin(performance.now() * 0.0012) * 2.4;
        if (this.blinkRight && this.carZ < -6075) st.signaledForTurn = true;
        // Fail if driving straight past bollards into the Pedestrian Zone!
        if (this.carZ < -6168 && !st.resolved) {
          this.resolveScenario(sc, 'failed');
        }
        // Pass when safely turned RIGHT onto the bypass street with right blinker!
        if (this.carX > 6.5 && !st.resolved) {
          this.resolveScenario(sc, st.signaledForTurn ? 'passed' : 'failed');
        }
        break;
      }

      // === SCENARIO 22: Solid Line (Sicherheitslinie 6.01) & Blind Crest ===
      case 'blind-crest-no-overtake': {
        if (this.carZ < -6315 && this.slowTractor.position.z > -6610) {
          this.slowTractor.position.z -= 7.8 * dt; // ~28 km/h tractor
        }
        if (this.carZ < -6345 && this.crestOncomingCar.position.z < -6310) {
          this.crestOncomingCar.position.z += 16.5 * dt; // fast oncoming car!
        }
        // Fail if crossing the solid Sicherheitslinie (carX < 0.25) while in solid-line zone!
        if (this.carZ < -6355 && this.carZ > -6535 && this.carX < 0.25) {
          this.resolveScenario(sc, 'failed');
        }
        // Fail if colliding with tractor
        if (
          Math.abs(this.carZ - this.slowTractor.position.z) < 4.5 &&
          Math.abs(this.carX - this.slowTractor.position.x) < 1.8
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -6565 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }
    }
  }

  private getTrafficLightPhase(st: ActiveEvalState): 'red' | 'red-amber' | 'green' {
    if (st.lightTimer < 5.0) return 'red';
    if (st.lightTimer < 7.2) return 'red-amber';
    return 'green';
  }

  private computeRearAlert(sc: SimScenarioDef): 'tram-behind' | 'ambulance-behind' | null {
    if (sc.id === 'turn-left-tram-behind') {
      const dz = this.tramTurnBehindLeft.position.z - this.carZ;
      if (dz > -8 && dz < 75) return 'tram-behind';
    }
    if (sc.id === 'turn-right-tram-behind') {
      const dz = this.tramTurnBehindRight.position.z - this.carZ;
      if (dz > -8 && dz < 75) return 'tram-behind';
    }
    if (sc.id === 'emergency-corridor') {
      const dz = this.ambulance.position.z - this.carZ;
      if (dz > -4 && dz < 85) return 'ambulance-behind';
    }
    return null;
  }

  private emitTelemetry() {
    const sc = SIM_SCENARIOS[this.activeScenarioIdx];
    const st = this.evalStates.get(sc.id);
    const tlPhase =
      sc.id === 'traffic-light-red-amber' && st ? this.getTrafficLightPhase(st) : null;

    const turnHint: 'left' | 'right' | null =
      sc.id === 'turn-left-tram-front' || sc.id === 'turn-left-tram-behind'
        ? 'left'
        : sc.id === 'turn-right-tram-behind' || sc.id === 'pedestrian-zone'
          ? 'right'
          : null;

    const totalRouteMeters = SIM_SCENARIOS.length * 300;
    const distRem =
      sc.id === 'turn-left-tram-front'
        ? Math.max(0, Math.round(this.carZ - -4655))
        : sc.id === 'turn-left-tram-behind'
          ? Math.max(0, Math.round(this.carZ - -4955))
          : sc.id === 'turn-right-tram-behind'
            ? Math.max(0, Math.round(this.carZ - -5255))
            : sc.id === 'pedestrian-zone'
              ? Math.max(0, Math.round(this.carZ - -6155))
              : Math.max(0, Math.round(this.carZ - sc.endZ));

    this.callbacks.onTelemetry({
      speedKmh: Math.round(this.speedMs * 3.6),
      steerAngle: this.steerAngle,
      headingDeg: Math.round((this.carYaw * 180) / Math.PI),
      carX: this.carX,
      carZ: this.carZ,
      activeScenarioId: sc.id,
      activeScenarioIndex: this.activeScenarioIdx,
      distanceRemainingM: distRem,
      grandTourPct: Math.min(100, Math.max(0, Math.round((Math.abs(this.carZ) / totalRouteMeters) * 100))),
      blinkLeft: this.blinkLeft,
      blinkRight: this.blinkRight,
      lowBeam: this.lowBeam,
      rearFog: this.rearFog,
      hazards: this.hazards,
      reverseGear: this.reverseGear,
      cruiseEnabled: this.cruiseEnabled,
      cruiseTargetKmh: Math.round(this.cruiseTargetMs * 3.6),
      rearAlert: this.computeRearAlert(sc),
      turnHint,
      trafficLightPhase: tlPhase,
      paused: this.paused,
      finishedTour: this.finishedTour,
    });
  }

  private renderSceneWithMirror() {
    const size = new THREE.Vector2();
    this.renderer.getSize(size);
    const w = size.x;
    const h = size.y;

    // 1. Main Driver's-Eye Viewport
    this.renderer.setScissorTest(false);
    this.renderer.setViewport(0, 0, w, h);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);

    // 2. Live Rear-View Mirror Inset at top-center of windshield!
    const mw = Math.min(220, Math.max(136, Math.round(w * 0.28)));
    const mh = Math.round(mw * 0.36);
    const mx = Math.round((w - mw) / 2);
    const my = h - mh - 14;

    this.mirrorCamera.aspect = mw / mh;
    this.mirrorCamera.updateProjectionMatrix();

    // Hide player hood inside rear-view mirror
    this.playerHoodGroup.visible = false;
    this.renderer.setScissorTest(true);
    this.renderer.setViewport(mx, my, mw, mh);
    this.renderer.setScissor(mx, my, mw, mh);
    this.renderer.clearDepth();
    this.renderer.render(this.scene, this.mirrorCamera);
    this.renderer.setScissorTest(false);
    this.playerHoodGroup.visible = true;
  }

  private loop = (now: number) => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
    this.lastTs = now;

    if (!this.paused && !this.finishedTour) {
      this.stepPhysicsAndRules(dt);
      if (this.blinkLeft || this.blinkRight || this.hazards) {
        this.blinkerClock += dt;
        if (this.blinkerClock >= 0.52) {
          this.blinkerClock = 0;
          this.audio.playTick();
        }
      }
    }

    this.renderSceneWithMirror();

    if (now - this.lastTelemetryTs > 55) {
      this.lastTelemetryTs = now;
      this.emitTelemetry();
    }
  };

  private handleResize() {
    const w = Math.max(this.container.clientWidth, 320);
    const h = Math.max(this.container.clientHeight, 240);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  public dispose() {
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.renderer.dispose();
  }
}
