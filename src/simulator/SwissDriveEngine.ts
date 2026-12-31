import * as THREE from 'three';
import type { Lang } from '../types';
import { SIM_SCENARIOS, SIM_SCENARIO_MAP, type SimScenarioDef, type SimScenarioId } from './simScenarios';

export interface SimControlsState {
  gas: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
}

export interface SimTelemetry {
  speedKmh: number;
  steerAngle: number; // -1 to +1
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
  trafficLightPhase: 'red' | 'red-amber' | 'green' | null;
  paused: boolean;
  finishedTour: boolean;
}

export interface SimCallbacks {
  onTelemetry: (t: SimTelemetry) => void;
  onOutcome: (scenarioId: SimScenarioId, status: 'passed' | 'failed', message: string) => void;
}

// Synthesize crisp offline Web Audio cues (horn, pass chime, fail buzz, blinker tick)
class SimAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensure(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

  playTick() {
    this.playTone(900, 0.025, 'square', 0.025, 0);
  }
}

// Render authentic Swiss road sign textures onto Canvas2D for 3D signposts
function makeSignTexture(label: string, kind: 'speed' | 'zone' | 'stop' | 'warn' | 'blue' | 'green' | 'white'): THREE.CanvasTexture {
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
    ctx.font = '900 54px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 130);
  } else {
    // White Swiss SSV 4.77 lane reduction sign
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(20, 14, 216, 228);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 14, 216, 228);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    // Right straight arrow
    ctx.beginPath();
    ctx.moveTo(164, 206);
    ctx.lineTo(164, 62);
    ctx.stroke();
    // Left merging arrow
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

function buildSimpleCar(colorHex: number, isBus = false, isTram = false, isAmbulance = false): THREE.Group {
  const g = new THREE.Group();
  const w = isBus ? 2.5 : isTram ? 2.6 : 1.9;
  const h = isBus ? 2.9 : isTram ? 3.2 : 1.1;
  const l = isBus ? 9.5 : isTram ? 14.0 : 4.2;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, l),
    new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4, metalness: 0.2 })
  );
  body.position.y = h / 2 + 0.32;
  g.add(body);

  if (!isBus && !isTram) {
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.84, 0.72, l * 0.52),
      new THREE.MeshStandardMaterial({ color: isAmbulance ? 0xffffff : colorHex, roughness: 0.3 })
    );
    cabin.position.set(0, h + 0.62, 0.15);
    g.add(cabin);
  }

  if (isBus) {
    // Red Swiss PostAuto stripe
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.04, 0.36, l + 0.04),
      new THREE.MeshStandardMaterial({ color: 0xd62828 })
    );
    stripe.position.y = 1.4;
    g.add(stripe);
  }

  if (isTram) {
    // White Swiss tram middle band + pantograph
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.04, 1.1, l + 0.02),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    band.position.y = 2.0;
    g.add(band);
  }

  if (isAmbulance) {
    const cross = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.06, 0.5, 0.5),
      new THREE.MeshStandardMaterial({ color: 0xd62828, emissive: 0x440000 })
    );
    cross.position.set(0, 1.2, 0);
    g.add(cross);
    const sirenL = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.22, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x3b82f6, emissiveIntensity: 2 })
    );
    sirenL.position.set(-0.55, 2.25, -0.4);
    sirenL.name = 'sirenL';
    g.add(sirenL);
    const sirenR = sirenL.clone();
    sirenR.position.set(0.55, 2.25, -0.4);
    sirenR.name = 'sirenR';
    g.add(sirenR);
  }

  // Headlights & Taillights
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-w * 0.34, w * 0.34].forEach((ox) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.08), headMat);
    hl.position.set(ox, 0.78, -l / 2 - 0.02);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.08), tailMat);
    tl.position.set(ox, 0.82, l / 2 + 0.02);
    g.add(tl);
  });

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
  [
    [-w / 2, -l * 0.32],
    [w / 2, -l * 0.32],
    [-w / 2, l * 0.32],
    [w / 2, l * 0.32],
  ].forEach(([wx, wz]) => {
    const wh = new THREE.Mesh(wheelGeo, wheelMat);
    wh.position.set(wx, 0.36, wz);
    g.add(wh);
  });

  return g;
}

function buildPedestrian(shirtColor = 0xf59e0b): THREE.Group {
  const g = new THREE.Group();
  const legs = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.85, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  legs.position.y = 0.42;
  g.add(legs);
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.65, 0.28),
    new THREE.MeshStandardMaterial({ color: shirtColor })
  );
  torso.position.y = 1.15;
  g.add(torso);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xfdba74 })
  );
  head.position.y = 1.66;
  g.add(head);
  return g;
}

function buildTree(): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.3, 1.8, 8),
    new THREE.MeshStandardMaterial({ color: 0x78350f })
  );
  trunk.position.y = 0.9;
  g.add(trunk);
  const crown = new THREE.Mesh(
    new THREE.ConeGeometry(1.6, 4.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 })
  );
  crown.position.y = 3.8;
  g.add(crown);
  return g;
}

interface ActiveEvalState {
  resolved: boolean;
  failedReason: string | null;
  didFullStop: boolean;
  stopHoldSec: number;
  enteredLeftBlinker: boolean;
  exitedRightBlinker: boolean;
  mergedWithRightBlinker: boolean;
  reachedMinAutostrasseSpeed: boolean;
  hadLowBeamBeforeTunnel: boolean;
  pulledIntoBay: boolean;
  lightTimer: number;
}

export class SwissDriveEngine {
  private container: HTMLElement;
  private callbacks: SimCallbacks;
  private lang: Lang;
  private audio = new SimAudio();

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private fog: THREE.FogExp2;
  private ambientLight: THREE.AmbientLight;
  private sunLight: THREE.DirectionalLight;
  private headlightSpot: THREE.SpotLight;

  // Dynamic 3D actors we animate per frame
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

  // Car state
  private carX = 2.25;
  private carZ = -5;
  private speedMs = 10; // m/s
  private steerAngle = 0; // -1..1
  private blinkLeft = false;
  private blinkRight = false;
  private lowBeam = false;
  private rearFog = false;
  private hazards = false;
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
    this.fog = new THREE.FogExp2(0xbfdbfe, 0.0022);
    this.scene.fog = this.fog;

    const w = Math.max(container.clientWidth, 320);
    const h = Math.max(container.clientHeight, 240);
    this.camera = new THREE.PerspectiveCamera(62, w / h, 0.1, 420);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.05);
    this.sunLight.position.set(45, 90, 40);
    this.scene.add(this.sunLight);

    // Driver headlights beam (visible in tunnel & fog!)
    this.headlightSpot = new THREE.SpotLight(0xfff7ed, 0, 95, Math.PI / 4, 0.45, 1.2);
    this.scene.add(this.headlightSpot);
    this.scene.add(this.headlightSpot.target);

    this.buildWorld();
    this.startGrandTour();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.lastTs = performance.now();
    this.loop(this.lastTs);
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

  public honk() {
    this.audio.playHorn();
  }

  private freshEval(): ActiveEvalState {
    return {
      resolved: false,
      failedReason: null,
      didFullStop: false,
      stopHoldSec: 0,
      enteredLeftBlinker: false,
      exitedRightBlinker: false,
      mergedWithRightBlinker: false,
      reachedMinAutostrasseSpeed: false,
      hadLowBeamBeforeTunnel: false,
      pulledIntoBay: false,
      lightTimer: 0,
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
    this.ambulance.position.set(0.4, 0, -3610);
    this.fogLeadCar.position.set(2.25, 0, -4070);
    this.postAuto.position.set(-1.1, 0, -4455);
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
    this.speedMs = sc.spawnSpeedKmh / 3.6;
    this.steerAngle = 0;
    this.blinkLeft = false;
    this.blinkRight = false;
    this.hazards = false;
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
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 })
    );
    pole.position.y = 1.35;
    g.add(pole);

    const tex = makeSignTexture(label, kind);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 1.15),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
    );
    face.position.set(0, 2.55, 0.07);
    g.add(face);
    g.position.set(x, 0, z);
    this.scene.add(g);
  }

  private buildWorld() {
    const totalLen = SIM_SCENARIOS.length * 300 + 200;

    // Ground meadow stretching along entire route
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(260, totalLen),
      new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.95 })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(0, -0.05, -totalLen / 2 + 60);
    this.scene.add(grass);

    // Main continuous asphalt ribbon
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, totalLen),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -totalLen / 2 + 60);
    this.scene.add(road);

    // Edge white lines along entire road
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-4.5, 4.5].forEach((ex) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.18, totalLen), edgeMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(ex, 0.015, -totalLen / 2 + 60);
      this.scene.add(line);
    });

    // Dashed white centerline dashes
    const dashGeo = new THREE.PlaneGeometry(0.16, 4.5);
    for (let z = 0; z > -4550; z -= 11) {
      // Skip centerline inside Encounter Zone cobblestone & Roundabout island
      if ((z < -600 && z > -900) || (z < -2520 && z > -2610)) continue;
      const d = new THREE.Mesh(dashGeo, edgeMat);
      d.rotation.x = -Math.PI / 2;
      d.position.set(0, 0.015, z);
      this.scene.add(d);
    }

    // Scenic Swiss buildings & pine trees along segments
    const houseColors = [0xfef3c7, 0xe2e8f0, 0xfecaca, 0xfde68a];
    for (let z = -30; z > -4500; z -= 26) {
      if (z < -2740 && z > -2960) continue; // inside tunnel
      // Pine trees
      if (z < -2650 || z > -950) {
        const tl = buildTree();
        tl.position.set(-10.5 - (Math.abs(z) % 5), 0, z);
        this.scene.add(tl);
        const tr = buildTree();
        tr.position.set(10.5 + (Math.abs(z) % 6), 0, z - 8);
        this.scene.add(tr);
      }
      // Swiss town houses in town/residential segments (0 to -2400)
      if (z > -2450 && Math.abs(z) % 52 < 26) {
        const col = houseColors[Math.abs(z) % houseColors.length];
        [-13, 13].forEach((hx) => {
          const house = new THREE.Mesh(
            new THREE.BoxGeometry(7, 5.5, 8),
            new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 })
          );
          house.position.set(hx, 2.75, z);
          this.scene.add(house);
          const roof = new THREE.Mesh(
            new THREE.ConeGeometry(5.6, 2.8, 4),
            new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.8 })
          );
          roof.rotation.y = Math.PI / 4;
          roof.position.set(hx, 6.9, z);
          this.scene.add(roof);
        });
      }
    }

    // === SCENARIO 1: Town 50 (0 -> -300) ===
    this.addSignPost(5.3, -45, '50', 'speed');
    this.addSignPost(5.3, -175, '50', 'speed');

    // === SCENARIO 2: Tempo-30 (-300 -> -600) ===
    this.addSignPost(5.3, -345, '30', 'zone');
    this.addSignPost(5.3, -490, '30', 'zone');

    // === SCENARIO 3: Encounter Zone 20 (-600 -> -900) ===
    const cobble = new THREE.Mesh(
      new THREE.PlaneGeometry(9.8, 280),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.95 })
    );
    cobble.rotation.x = -Math.PI / 2;
    cobble.position.set(0, 0.01, -750);
    this.scene.add(cobble);
    this.addSignPost(5.3, -645, '20', 'zone');
    this.encounterPed = buildPedestrian(0xec4899);
    this.scene.add(this.encounterPed);

    // === SCENARIO 4: Mandatory STOP (-900 -> -1200) ===
    this.addSignPost(5.3, -1042, 'STOP', 'stop');
    const stopBar = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.6), edgeMat);
    stopBar.rotation.x = -Math.PI / 2;
    stopBar.position.set(2.25, 0.02, -1052);
    this.scene.add(stopBar);
    // Cross road
    const crossRoad1 = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 9.6),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    crossRoad1.rotation.x = -Math.PI / 2;
    crossRoad1.position.set(0, 0.005, -1065);
    this.scene.add(crossRoad1);
    this.stopCrossCar = buildSimpleCar(0x2563eb);
    this.stopCrossCar.rotation.y = -Math.PI / 2;
    this.scene.add(this.stopCrossCar);

    // === SCENARIO 5: Rechtsvortritt (-1200 -> -1500) ===
    this.addSignPost(5.3, -1325, '✕', 'warn');
    const crossRoad2 = crossRoad1.clone();
    crossRoad2.position.set(0, 0.005, -1360);
    this.scene.add(crossRoad2);
    this.rightPriorityCar = buildSimpleCar(0xdc2626);
    this.rightPriorityCar.rotation.y = Math.PI / 2;
    this.scene.add(this.rightPriorityCar);

    // === SCENARIO 6: Yellow Pedestrian Crossing (-1500 -> -1800) ===
    this.addSignPost(5.3, -1625, '🚶', 'blue');
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let sx = -3.8; sx <= 3.8; sx += 1.08) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 3.6), yellowMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.022, -1660);
      this.scene.add(stripe);
    }
    this.zebraPed = buildPedestrian(0x0ea5e9);
    this.scene.add(this.zebraPed);

    // === SCENARIO 7: Swiss Tram Priority (-1800 -> -2100) ===
    this.addSignPost(5.3, -1925, '🚊', 'warn');
    // Steel rails crossing horizontally at z = -1960
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 });
    [-1958.8, -1961.2].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(80, 0.06, 0.12), railMat);
      rail.position.set(0, 0.03, rz);
      this.scene.add(rail);
    });
    const tramClearBar = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.45), yellowMat);
    tramClearBar.rotation.x = -Math.PI / 2;
    tramClearBar.position.set(2.25, 0.02, -1950);
    this.scene.add(tramClearBar);
    this.tramMesh = buildSimpleCar(0x0284c7, false, true);
    this.tramMesh.rotation.y = -Math.PI / 2;
    this.scene.add(this.tramMesh);

    // === SCENARIO 8: Traffic Light Red -> Red+Amber -> Green (-2100 -> -2400) ===
    const stopBar2 = stopBar.clone();
    stopBar2.position.set(2.25, 0.02, -2252);
    this.scene.add(stopBar2);
    const crossRoad3 = crossRoad1.clone();
    crossRoad3.position.set(0, 0.005, -2266);
    this.scene.add(crossRoad3);

    // 3D Traffic Light Gantry
    const tlPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 5.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x475569 })
    );
    tlPole.position.set(5.1, 2.6, -2254);
    this.scene.add(tlPole);
    const tlArm = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x475569 })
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
    this.addSignPost(5.3, -2515, '↻', 'blue');
    // Expanded roundabout apron + central green island
    const apron = new THREE.Mesh(
      new THREE.CircleGeometry(22, 32),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(-4.5, 0.01, -2565);
    this.scene.add(apron);
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 8.6, 0.55, 28),
      new THREE.MeshStandardMaterial({ color: 0x16a34a })
    );
    island.position.set(-5.8, 0.27, -2565);
    this.scene.add(island);
    // Yellow exit pedestrian crossing
    for (let sx = -3.6; sx <= 3.6; sx += 1.05) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.0), yellowMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.022, -2612);
      this.scene.add(stripe);
    }
    this.roundaboutCar = buildSimpleCar(0xdc2626);
    this.roundaboutCar.rotation.y = -Math.PI / 2;
    this.scene.add(this.roundaboutCar);
    this.roundaboutCyclist = buildPedestrian(0xfacc15);
    this.scene.add(this.roundaboutCyclist);

    // === SCENARIO 10: Swiss Road Tunnel (-2700 -> -3000) ===
    this.addSignPost(5.3, -2745, 'TUNNEL', 'blue');
    this.addSignPost(5.3, -2760, '80', 'speed');
    const tunnelLen = 195;
    const tunnelZ = -2868;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9, side: THREE.DoubleSide });
    const tunnelRoof = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.8, tunnelLen), wallMat);
    tunnelRoof.position.set(0, 6.2, tunnelZ);
    this.scene.add(tunnelRoof);
    [-5.6, 5.6].forEach((wx) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.8, 6.4, tunnelLen), wallMat);
      wall.position.set(wx, 3.1, tunnelZ);
      this.scene.add(wall);
    });
    // Tunnel ceiling strip lights
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
    for (let tz = -2780; tz > -2960; tz -= 18) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 2.2), stripMat);
      strip.position.set(0, 5.72, tz);
      this.scene.add(strip);
    }

    // === SCENARIO 11: Autostrasse 100 (-3000 -> -3300) ===
    this.addSignPost(5.3, -3042, '100', 'green');
    this.addSignPost(5.3, -3150, '100', 'speed');

    // === SCENARIO 12: Autobahn Zipper Merge (-3300 -> -3600) ===
    this.addSignPost(-5.3, -3345, 'MERGE', 'white');
    this.addSignPost(5.3, -3345, '80', 'speed');
    // Orange cones closing left lane from z = -3455 to -3540
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x431407 });
    for (let cz = -3455; cz >= -3545; cz -= 9) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 8), coneMat);
      const cx = cz > -3485 ? -4.2 + ((-3455 - cz) / 30) * 4.2 : -0.1;
      cone.position.set(cx, 0.45, cz);
      this.scene.add(cone);
    }
    this.zipperRightCar = buildSimpleCar(0x475569);
    this.scene.add(this.zipperRightCar);

    // === SCENARIO 13: Autobahn Rettungsgasse (-3600 -> -3900) ===
    this.addSignPost(5.3, -3640, 'STAU', 'warn');
    // Stopped right-lane queue cars pulled to the right edge
    for (let qz = -3720; qz >= -3840; qz -= 28) {
      const qCar = buildSimpleCar(0x64748b);
      qCar.position.set(3.4, 0, qz);
      this.scene.add(qCar);
    }
    this.ambulance = buildSimpleCar(0xffffff, false, false, true);
    this.scene.add(this.ambulance);

    // === SCENARIO 14: Dense Fog < 50 m (-3900 -> -4200) ===
    this.addSignPost(5.3, -3935, '!', 'warn');
    this.fogLeadCar = buildSimpleCar(0x334155);
    // Extra bright glowing rear fog lamp on left rear
    const fogLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff1111 })
    );
    fogLamp.position.set(-0.62, 0.78, 2.18);
    this.fogLeadCar.add(fogLamp);
    this.scene.add(this.fogLeadCar);

    // === SCENARIO 15: Alpine Mountain Postal Road & PostAuto (-4200 -> -4500) ===
    this.addSignPost(5.3, -4240, 'POST', 'blue');
    // Dramatic Alpine peaks & cliff on left
    const cliff = new THREE.Mesh(
      new THREE.BoxGeometry(16, 28, 320),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 })
    );
    cliff.position.set(-12.5, 13, -4350);
    this.scene.add(cliff);
    // Snow-capped Swiss mountains ahead
    [-32, 0, 34].forEach((mx, idx) => {
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(28, 56 + idx * 10, 6),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 })
      );
      peak.position.set(mx, 26, -4560);
      this.scene.add(peak);
      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(12, 22, 6),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc })
      );
      snow.position.set(mx, 44 + idx * 5, -4560);
      this.scene.add(snow);
    });
    // Paved Right-Side Passing Bay (Ausweichstelle) at z = -4340 to -4390
    const bay = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 52),
      new THREE.MeshStandardMaterial({ color: 0x475569 })
    );
    bay.rotation.x = -Math.PI / 2;
    bay.position.set(5.4, 0.012, -4365);
    this.scene.add(bay);
    this.postAuto = buildSimpleCar(0xffd100, true);
    this.postAuto.rotation.y = Math.PI; // facing us (descending toward +Z)
    this.scene.add(this.postAuto);
  }

  private resolveScenario(sc: SimScenarioDef, status: 'passed' | 'failed', customMsg?: string) {
    const st = this.evalStates.get(sc.id);
    if (!st || st.resolved) return;
    st.resolved = true;
    if (status === 'passed') {
      this.audio.playPass();
    } else {
      this.audio.playFail();
    }
    const msg =
      customMsg ?? (status === 'passed' ? sc.passMsg[this.lang] : sc.defaultFailMsg[this.lang]);
    this.callbacks.onOutcome(sc.id, status, msg);

    if (this.mode === 'single') {
      // Gently pause right after completing single scenario so user sees result clearly
      this.speedMs = 0;
    }
  }

  private stepPhysicsAndRules(dt: number) {
    // 1. Longitudinal speed physics
    const accel = this.controls.gas ? 9.5 : 0;
    const brakeDecel = this.controls.brake ? 19.5 : 0;
    const drag = 1.65;

    this.speedMs += (accel - brakeDecel - drag) * dt;
    if (!this.controls.gas && !this.controls.brake && this.speedMs < 0.25) {
      this.speedMs = 0;
    }
    this.speedMs = Math.max(0, Math.min(36, this.speedMs)); // 0 .. ~130 km/h

    // 2. Steering physics
    const steerInput = (this.controls.right ? 1 : 0) - (this.controls.left ? 1 : 0);
    if (steerInput !== 0) {
      this.steerAngle += steerInput * 3.2 * dt;
    } else {
      this.steerAngle *= Math.max(0, 1 - 6.0 * dt);
    }
    this.steerAngle = Math.max(-1, Math.min(1, this.steerAngle));

    const speedFactor = Math.min(1, this.speedMs / 6.5);
    this.carX += this.steerAngle * 5.2 * speedFactor * dt;

    // Allow wider right X inside the Alpine passing bay (-4335 .. -4395)
    const inAlpineBayZ = this.carZ < -4335 && this.carZ > -4395;
    const maxRightX = inAlpineBayZ ? 5.9 : 3.9;
    const minLeftX = -3.9;
    this.carX = Math.max(minLeftX, Math.min(maxRightX, this.carX));

    // Move forward along -Z
    this.carZ -= this.speedMs * dt;

    // 3. Determine active scenario
    const idx = Math.min(
      SIM_SCENARIOS.length - 1,
      Math.max(0, Math.floor(Math.abs(Math.min(0, this.carZ)) / 300))
    );
    this.activeScenarioIdx = this.mode === 'single' ? SIM_SCENARIO_MAP[this.targetScenarioId].index : idx;
    const sc = SIM_SCENARIOS[this.activeScenarioIdx];
    const st = this.evalStates.get(sc.id) ?? this.freshEval();
    this.evalStates.set(sc.id, st);

    const kmh = this.speedMs * 3.6;

    // 4. Environment lighting & fog adaptation
    const inTunnel = this.carZ < -2770 && this.carZ > -2965;
    const inFog = this.carZ < -3925 && this.carZ > -4175;
    if (inTunnel) {
      this.scene.background = new THREE.Color(0x0f172a);
      this.fog.color.setHex(0x0f172a);
      this.fog.density = 0.008;
      this.ambientLight.intensity = 0.35;
      this.sunLight.intensity = 0.12;
    } else if (inFog) {
      this.scene.background = new THREE.Color(0xe2e8f0);
      this.fog.color.setHex(0xe2e8f0);
      this.fog.density = 0.042; // thick < 50 m Swiss fog!
      this.ambientLight.intensity = 0.82;
      this.sunLight.intensity = 0.35;
    } else {
      this.scene.background = new THREE.Color(0x93c5fd);
      this.fog.color.setHex(0xbfdbfe);
      this.fog.density = 0.0022;
      this.ambientLight.intensity = 0.85;
      this.sunLight.intensity = 1.05;
    }

    // Headlight spotlight follows car
    this.headlightSpot.intensity = this.lowBeam ? 4.5 : 0;
    this.headlightSpot.position.set(this.carX, 1.0, this.carZ - 1.2);
    this.headlightSpot.target.position.set(this.carX, 0.2, this.carZ - 35);

    // 5. Animate AI actors & evaluate scenario rules!
    this.evaluateActiveScenario(sc, st, kmh, dt);

    // 6. Camera cockpit placement (driver's seat perspective!)
    this.camera.position.set(this.carX - 0.32, 1.48, this.carZ + 0.2);
    this.camera.lookAt(this.carX - 0.32 + this.steerAngle * 3.4, 1.22, this.carZ - 26);
    this.camera.rotation.z = -this.steerAngle * 0.025;

    // 7. End of Grand Tour check
    if (this.mode === 'tour' && this.carZ <= -4490 && !this.finishedTour) {
      this.finishedTour = true;
      this.speedMs = 0;
    }
    if (this.mode === 'single' && this.carZ <= sc.endZ + 5) {
      this.speedMs = 0;
    }
  }

  private evaluateActiveScenario(sc: SimScenarioDef, st: ActiveEvalState, kmh: number, dt: number) {
    // Helper: fail immediately if speeding badly in speed-monitored zones
    switch (sc.id) {
      case 'speed-50-town': {
        if (this.carZ < -55 && this.carZ > -280 && kmh > 54.5) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -280 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'tempo-30-zone': {
        if (this.carZ < -355 && this.carZ > -580 && kmh > 34.5) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -580 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'encounter-zone-20': {
        // Pedestrian walks across from x=+4.6 to x=-4.8 once car enters -640
        if (this.carZ < -645 && this.encounterPed.position.x > -4.8) {
          this.encounterPed.position.x -= 1.85 * dt;
        }
        if (this.carZ < -655 && this.carZ > -880 && kmh > 24.5) {
          this.resolveScenario(sc, 'failed');
        }
        const distPed = Math.hypot(this.carX - this.encounterPed.position.x, this.carZ - this.encounterPed.position.z);
        if (distPed < 3.0 && this.encounterPed.position.x > -1.5 && kmh > 8) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -880 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'stop-sign': {
        // Cross car passes while you approach
        if (this.carZ < -960 && this.stopCrossCar.position.x < 24) {
          this.stopCrossCar.position.x += 7.5 * dt;
        }
        // Must come to full standstill (< 1.2 km/h) between z=-1034 and z=-1056
        if (this.carZ <= -1032 && this.carZ >= -1056 && kmh < 1.2) {
          st.stopHoldSec += dt;
          if (st.stopHoldSec >= 0.25) st.didFullStop = true;
        }
        if (this.carZ < -1058 && !st.didFullStop) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -1140 && !st.resolved) {
          this.resolveScenario(sc, st.didFullStop ? 'passed' : 'failed');
        }
        break;
      }

      case 'rechtsvortritt': {
        // Red car enters from RIGHT (+22 -> -18) once car approaches z=-1275
        if (this.carZ < -1275 && this.rightPriorityCar.position.x > -20) {
          this.rightPriorityCar.position.x -= 6.8 * dt;
        }
        // Fail if car enters intersection (-1355 .. -1366) while red car is still blocking (-2 .. +10)
        if (
          this.carZ < -1353 &&
          this.carZ > -1368 &&
          this.rightPriorityCar.position.x > -2.2 &&
          this.rightPriorityCar.position.x < 10.5
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -1440 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'pedestrian-crossing': {
        // Pedestrian crosses yellow stripes at z=-1660 from x=+5.4 -> -5.2
        if (this.carZ < -1580 && this.zebraPed.position.x > -5.2) {
          this.zebraPed.position.x -= 2.0 * dt;
        }
        // Fail if passing crossing while pedestrian is on the roadway (-1.5 .. +4.8)
        if (
          this.carZ < -1655 &&
          this.carZ > -1665 &&
          this.zebraPed.position.x > -1.2 &&
          this.zebraPed.position.x < 4.9
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -1740 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'tram-priority': {
        // Swiss tram glides from LEFT (-34 -> +32) at z=-1960
        if (this.carZ < -1870 && this.tramMesh.position.x < 34) {
          this.tramMesh.position.x += 8.4 * dt;
        }
        if (
          this.carZ < -1952 &&
          this.carZ > -1968 &&
          this.tramMesh.position.x > -10 &&
          this.tramMesh.position.x < 11
        ) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -2040 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'traffic-light-red-amber': {
        // Light timer advances once car gets within 95 m of the stop line (-2252)
        if (this.carZ < -2155) {
          st.lightTimer += dt;
        }
        const phase = this.getTrafficLightPhase(st);
        const setGlow = (mesh: THREE.Mesh, on: boolean) => {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = on ? 2.8 : 0.08;
        };
        setGlow(this.lightBulbs.red, phase === 'red' || phase === 'red-amber');
        setGlow(this.lightBulbs.amber, phase === 'red-amber');
        setGlow(this.lightBulbs.green, phase === 'green');

        if (this.carZ < -2254 && (phase === 'red' || phase === 'red-amber')) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -2340 && !st.resolved) {
          this.resolveScenario(sc, 'passed');
        }
        break;
      }

      case 'roundabout-exit': {
        // Red car circulates across your entry (-14 -> +12) at z=-2548
        if (this.carZ < -2475 && this.roundaboutCar.position.x < 14) {
          this.roundaboutCar.position.x += 6.2 * dt;
        }
        // Cyclist rides gently ahead along exit (-2585 -> -2635)
        if (this.carZ < -2535 && this.roundaboutCyclist.position.z > -2645) {
          this.roundaboutCyclist.position.z -= 4.8 * dt;
        }
        // Check entry yield
        if (
          this.carZ < -2540 &&
          this.carZ > -2556 &&
          this.roundaboutCar.position.x > -4.5 &&
          this.roundaboutCar.position.x < 5.5
        ) {
          this.resolveScenario(sc, 'failed');
        }
        // Check no left blinker upon entry (-2520 .. -2555)
        if (this.carZ < -2518 && this.carZ > -2555 && this.blinkLeft) {
          st.enteredLeftBlinker = true;
          this.resolveScenario(sc, 'failed');
        }
        // Check RIGHT blinker activated before exit (-2565 .. -2618)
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
        // Must have Low-Beam ON before crossing portal at z = -2772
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
        // Slowly moving right-lane car creates a zipper gap behind it
        if (this.carZ < -3330 && this.zipperRightCar.position.z > -3575) {
          this.zipperRightCar.position.z -= 12 * dt;
        }
        // Record right blinker during merge zone (-3380 .. -3495)
        if (this.carZ < -3370 && this.carZ > -3505 && this.blinkRight && this.carX > 0.2) {
          st.mergedWithRightBlinker = true;
        }
        // Hit orange cones if still on left side (x < 0.3) past z = -3478
        if (this.carZ < -3478 && this.carZ > -3548 && this.carX < 0.45) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -3560 && !st.resolved) {
          this.resolveScenario(sc, st.mergedWithRightBlinker ? 'passed' : 'failed');
        }
        break;
      }

      case 'emergency-corridor': {
        // Flashing ambulance approaches from behind once car enters -3660 and moves past on x = +0.4
        const sirenPulse = Math.sin(performance.now() * 0.018) > 0;
        const sL = this.ambulance.getObjectByName('sirenL') as THREE.Mesh | undefined;
        const sR = this.ambulance.getObjectByName('sirenR') as THREE.Mesh | undefined;
        if (sL && sR) {
          (sL.material as THREE.MeshStandardMaterial).emissiveIntensity = sirenPulse ? 3.5 : 0.2;
          (sR.material as THREE.MeshStandardMaterial).emissiveIntensity = sirenPulse ? 0.2 : 3.5;
        }
        if (this.carZ < -3665 && this.ambulance.position.z > -3885) {
          this.ambulance.position.z -= 20 * dt;
        }
        // When ambulance passes your Z, you MUST be pulled far left (x < -2.35) and slowed down (≤ 55 km/h)
        if (Math.abs(this.ambulance.position.z - this.carZ) < 6) {
          if (this.carX > -2.3 || kmh > 60) {
            this.resolveScenario(sc, 'failed');
          }
        }
        if (this.carZ <= -3855 && !st.resolved) {
          this.resolveScenario(sc, this.carX < -2.1 || this.ambulance.position.z < this.carZ - 12 ? 'passed' : 'failed');
        }
        break;
      }

      case 'dense-fog-50m': {
        if (this.carZ < -3940 && this.fogLeadCar.position.z > -4190) {
          this.fogLeadCar.position.z -= 11 * dt;
        }
        // Inside deep fog (-3970 .. -4145): must have Rear Fog Light ON (F) AND speed ≤ 55 km/h
        if (this.carZ < -3995 && this.carZ > -4145) {
          if (kmh > 55) {
            this.resolveScenario(sc, 'failed');
          }
        }
        if (this.carZ <= -4155 && !st.resolved) {
          this.resolveScenario(sc, this.rearFog ? 'passed' : 'failed');
        }
        break;
      }

      case 'alpine-postauto': {
        // Yellow Swiss PostAuto descends toward you (-4455 -> -4295)
        if (this.carZ < -4270 && this.postAuto.position.z < -4285) {
          this.postAuto.position.z += 9.5 * dt;
        }
        // Track pulling into the right passing bay (x > 3.2 in z -4335 .. -4395)
        if (this.carZ < -4335 && this.carZ > -4395 && this.carX > 3.1 && kmh < 28) {
          st.pulledIntoBay = true;
        }
        // Collision / failed yield if PostAuto reaches you while you're still blocking main narrow road (x < 2.8)
        if (Math.abs(this.postAuto.position.z - this.carZ) < 6.5 && this.carX < 2.9) {
          this.resolveScenario(sc, 'failed');
        }
        if (this.carZ <= -4450 && !st.resolved) {
          this.resolveScenario(sc, st.pulledIntoBay ? 'passed' : 'failed');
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

  private emitTelemetry() {
    const sc = SIM_SCENARIOS[this.activeScenarioIdx];
    const st = this.evalStates.get(sc.id);
    const tlPhase =
      sc.id === 'traffic-light-red-amber' && st ? this.getTrafficLightPhase(st) : null;

    this.callbacks.onTelemetry({
      speedKmh: Math.round(this.speedMs * 3.6),
      steerAngle: this.steerAngle,
      carX: this.carX,
      carZ: this.carZ,
      activeScenarioId: sc.id,
      activeScenarioIndex: this.activeScenarioIdx,
      distanceRemainingM: Math.max(0, Math.round(this.carZ - sc.endZ)),
      grandTourPct: Math.min(100, Math.max(0, Math.round((Math.abs(this.carZ) / 4500) * 100))),
      blinkLeft: this.blinkLeft,
      blinkRight: this.blinkRight,
      lowBeam: this.lowBeam,
      rearFog: this.rearFog,
      hazards: this.hazards,
      trafficLightPhase: tlPhase,
      paused: this.paused,
      finishedTour: this.finishedTour,
    });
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

    this.renderer.render(this.scene, this.camera);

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
