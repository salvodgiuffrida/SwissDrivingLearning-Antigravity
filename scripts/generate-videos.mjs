import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createCanvas, loadImage } from 'canvas';
import ffmpegPath from 'ffmpeg-static';

const WIDTH = 960;
const HEIGHT = 540;
const FPS = 24;
const DURATION = 15;
const TOTAL_FRAMES = FPS * DURATION;

const OUT_DIR = path.resolve('public/videos');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Generate a pleasant 15s WAV chime track (soft harmonic bell at 0s, 5s, 10s)
function createChimeWav(outPath) {
  const sampleRate = 22050;
  const numSamples = sampleRate * DURATION;
  const pcm = Buffer.alloc(numSamples * 2);
  const chimes = [
    { t0: 0.05, freqs: [523.25, 659.25] }, // C5 + E5
    { t0: 5.0, freqs: [587.33, 739.99] },  // D5 + F#5
    { t0: 10.0, freqs: [659.25, 783.99] }, // E5 + G5
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let val = 0;
    for (const ch of chimes) {
      const dt = t - ch.t0;
      if (dt >= 0 && dt < 0.75) {
        const env = Math.exp(-dt * 6.5) * Math.min(1, dt * 45);
        for (const f of ch.freqs) {
          val += Math.sin(2 * Math.PI * f * dt) * env * 0.14;
        }
      }
    }
    const clamped = Math.max(-1, Math.min(1, val));
    pcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }

  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);

  fs.writeFileSync(outPath, Buffer.concat([header, pcm]));
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSwissBadgeSign(ctx, kind, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  const r = size / 2;
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;

  if (kind === 'speed50') {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = size * 0.12;
    ctx.strokeStyle = '#D62828';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#111827';
    ctx.font = `900 ${Math.round(size * 0.44)}px -apple-system, Helvetica, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('50', 0, 2);
  } else if (kind === 'priority') {
    // Yellow diamond Hauptstrasse SSV 3.03
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#111827';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    const ir = r * 0.68;
    ctx.beginPath();
    ctx.moveTo(0, -ir);
    ctx.lineTo(ir, 0);
    ctx.lineTo(0, ir);
    ctx.lineTo(-ir, 0);
    ctx.closePath();
    ctx.fillStyle = '#FFD100';
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'roundabout') {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0052A5';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = size * 0.08;
    for (let k = 0; k < 3; k++) {
      ctx.save();
      ctx.rotate((k * 2 * Math.PI) / 3);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.56, -Math.PI * 0.42, -Math.PI * 0.92, true);
      ctx.stroke();
      ctx.restore();
    }
  } else if (kind === 'autobahn') {
    roundRect(ctx, -r, -r, size, size, 10);
    ctx.fillStyle = '#008754';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, r * 0.65);
    ctx.lineTo(-r * 0.16, -r * 0.58);
    ctx.lineTo(-r * 0.05, -r * 0.58);
    ctx.lineTo(-r * 0.22, r * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(r * 0.55, r * 0.65);
    ctx.lineTo(r * 0.16, -r * 0.58);
    ctx.lineTo(r * 0.05, -r * 0.58);
    ctx.lineTo(r * 0.22, r * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-r * 0.62, -r * 0.15, size * 0.62, size * 0.1);
  } else if (kind === 'warning') {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.92);
    ctx.lineTo(r * 0.95, r * 0.78);
    ctx.lineTo(-r * 0.95, r * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = size * 0.12;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#D62828';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#111827';
    ctx.font = `900 ${Math.round(size * 0.45)}px -apple-system, Helvetica, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('!', 0, r * 0.25);
  } else if (kind === 'bluezone') {
    roundRect(ctx, -r, -r, size, size, 10);
    ctx.fillStyle = '#0052A5';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 ${Math.round(size * 0.56)}px -apple-system, Helvetica, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', -r * 0.24, 2);
    roundRect(ctx, r * 0.08, -r * 0.12, r * 0.55, r * 0.72, 4);
    ctx.fill();
    ctx.fillStyle = '#0052A5';
    ctx.fillRect(r * 0.16, -r * 0.02, r * 0.39, r * 0.22);
  } else if (kind === 'postauto') {
    roundRect(ctx, -r, -r, size, size, 10);
    ctx.fillStyle = '#0052A5';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#FFD100';
    ctx.lineWidth = size * 0.09;
    ctx.beginPath();
    ctx.arc(0, r * 0.08, r * 0.34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.62, -r * 0.12);
    ctx.lineTo(r * 0.55, -r * 0.12);
    ctx.stroke();
  } else {
    // Default crisp STOP octagon
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 8) + (i * Math.PI) / 4;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 ${Math.round(size * 0.28)}px -apple-system, Helvetica, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STOP', 0, 2);
  }
  ctx.restore();
}

const VIDEO_SPECS = [
  {
    id: 'speeds',
    title: 'Swiss Speed Limits & Special Zones',
    legal: 'SVG Art. 32 · VRV Art. 4a',
    sign: 'speed50',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_encounter_street_begegnungszone_crossing_1798749191954.jpg',
    phases: [
      { badge: '50 · 80 · 100 · 120 km/h', line: 'Town 50 · Outside 80 · Autostrasse 100 · Autobahn 120' },
      { badge: 'Tempo-30 vs. 20 ZONE', line: '20 km/h Encounter Zone: Pedestrians have priority everywhere!' },
      { badge: '+21 km/h = Withdrawal', line: 'Innerorts +21 km/h triggers mandatory min. 1-month license withdrawal' },
    ],
  },
  {
    id: 'priority',
    title: 'Right of Way & Signal Hierarchy',
    legal: 'SVG Art. 36 · SSV Art. 36–39',
    sign: 'priority',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_unmarked_intersection_driver_view_v2_1798749199805.jpg',
    phases: [
      { badge: 'Police > Lights > Signs > Right', line: 'Always obey the strict 4-level Swiss priority hierarchy' },
      { badge: 'SSV 3.06 · Rechtsvortritt', line: 'Unmarked junctions & paved dead-ends: yield to traffic from RIGHT' },
      { badge: 'STOP & Bending Main Road', line: 'Full wheel stop at STOP · Always signal on bending priority roads!' },
    ],
  },
  {
    id: 'roundabouts',
    title: 'Swiss Roundabouts (Kreisverkehr)',
    legal: 'VRV Art. 41b · SSV 2.41.1',
    sign: 'roundabout',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_roundabout_driver_view_v2_1798749187739.jpg',
    phases: [
      { badge: 'Yield Left · No Entry Blinker', line: 'Yield to circulating traffic — do NOT signal left when entering' },
      { badge: 'Cyclist in Lane Center', line: 'Cyclists may legally ride in the lane center — never overtake!' },
      { badge: 'Signal RIGHT on Exit', line: 'Turn on RIGHT indicator before exit & yield at yellow zebra stripes' },
    ],
  },
  {
    id: 'motorways',
    title: 'Autobahn & 2021 Swiss Reforms',
    legal: 'VRV Art. 8 & 35–36',
    sign: 'autobahn',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_autobahn_rettungsgasse_1798749188879.jpg',
    phases: [
      { badge: 'Rettungsgasse (2021)', line: 'At walking speed: Left lane → LEFT · All other lanes → RIGHT!' },
      { badge: 'Zipper Merge (SSV 4.77)', line: 'Drive to end of closing lane & merge 1-by-1 (not on entry ramps!)' },
      { badge: 'Right Passing & Lane 3', line: 'Passive right passing beside queue OK · Lane 3 requires > 100 km/h' },
    ],
  },
  {
    id: 'vulnerable',
    title: 'Trams, Buses, Cyclists & Pedestrians',
    legal: 'SVG Art. 26, 33, 38 · VRV Art. 17, 25',
    sign: 'warning',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_city_avenue_tram_crossing_1798749163283.jpg',
    phases: [
      { badge: 'Tram Priority · Pass Right', line: 'Trams have priority even from left · Stop if boarding without island' },
      { badge: 'Yellow Zebra Crossing', line: 'Slow down early for waiting pedestrians · Never overtake near stripes' },
      { badge: 'City Buses & Plaque 5.18', line: 'Let signaling city buses pull out · Bikes/mopeds may turn right on red' },
    ],
  },
  {
    id: 'parking',
    title: 'Stopping, Parking & Swiss Blue Zone',
    legal: 'SSV Art. 48a, 79a · VRV Art. 18–19',
    sign: 'bluezone',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_blaue_zone_street_1798749174023.jpg',
    phases: [
      { badge: 'Blue Zone: Mon–Sat 08:00–19:00', line: 'Next half-hour = 1 hr · 11:30–13:29 → 14:30 · 18:00–18:59 disc required!' },
      { badge: '5 m · 3 m · 20/50 m', line: 'No stop 5 m before zebra/junction or < 3 m solid line · 20/50 m rail park ban' },
      { badge: 'Yellow Curb Markings', line: 'Solid = No Stop · X = No Park · Zigzag = brief passenger stop only' },
    ],
  },
  {
    id: 'alpine',
    title: 'Alpine Passes, PostAuto & Tunnels',
    legal: 'SVG Art. 45 · VRV Art. 30, 38–39',
    sign: 'postauto',
    image: 'procedural:alpine',
    phases: [
      { badge: 'PostAuto Priority (SSV 4.05)', line: 'Downhill car backs up · Heavy PostAuto has priority — obey driver!' },
      { badge: 'Tunnel = Low Beam ON', line: 'Switch on LOW-BEAM before tunnel · In jam: ≥ 5 m & engine OFF' },
      { badge: 'Fire = Leave Key · Chains', line: 'Tunnel fire: leave key in unlocked car · SSV 2.48 = snow chains mandatory' },
    ],
  },
  {
    id: 'safety',
    title: 'Alcohol, Safety Distance & Breakdowns',
    legal: 'SVG Art. 31, 41 · VRV Art. 2a, 12, 23',
    sign: 'warning',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_highway_breakdown_1798749179163.jpg',
    phases: [
      { badge: '0.5‰ vs. 0.1‰ Probation', line: '0.1‰ ban for 3-year probation, learners & pros · No phone at red light!' },
      { badge: '2-Second Rule · Daytime Lights', line: 'Keep ≥ 2 sec (60 m @ 120 km/h) · Year-round daytime lights mandatory' },
      { badge: 'Warning Triangle: 50 m / 100 m', line: 'Keep easily accessible · Place 50 m (normal) / 100 m (Autobahn) behind' },
    ],
  },
  {
    id: 'signals',
    title: 'Markings, Traffic Lights & Police',
    legal: 'SSV Art. 66–78',
    sign: 'stop',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_intersection_police_signal_1798749178861.jpg',
    phases: [
      { badge: 'Doppellinie · Sperrfläche · Orange', line: 'Cross dashed side only · Never enter Sperrfläche · Orange overrides white!' },
      { badge: 'Red+Amber · Solid Green · Red X', line: 'Red+Amber = wait · Solid green left yields · Never enter Red X lane!' },
      { badge: 'Police Hand Signals', line: 'Raised arm = ALL STOP · Horizontal arms = parallel traffic GO!' },
    ],
  },
  {
    id: 'special',
    title: 'Fog Lights, Accidents, Kids & E-Bikes',
    legal: 'SVG Art. 29, 51 · VRV Art. 3a, 30, 72',
    sign: 'warning',
    image: '/Users/salvo/.gemini/antigravity/brain/56299fee-6e62-475d-9532-17a0f98c036f/swiss_foggy_road_driver_pov_v2_1798749201032.jpg',
    phases: [
      { badge: 'Rear Fog < 50 m · High Beam 200 m', line: 'Rear fog ONLY when visibility < 50 m · Dim high beams ~200 m early' },
      { badge: '117 · 144 · 118 · Parked Car Rule', line: 'Secure → Help → Call · Scratch parked car? Note is illegal — call 117!' },
      { badge: '12 yrs/150 cm · Snow · E-Bikes', line: 'Child seat < 12y/150cm · Clear ALL snow · Tow ≤ 40 km/h · E-bike lights' },
    ],
  },
];

function createAlpineBackdrop() {
  const c = createCanvas(1280, 720);
  const g = c.getContext('2d');
  // Sky gradient
  const sky = g.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#1D4ED8');
  sky.addColorStop(0.55, '#60A5FA');
  sky.addColorStop(1, '#DBEAFE');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1280, 720);

  // Far snow-capped Swiss Alps
  const peaks = [
    [[0, 420], [180, 160], [360, 390]],
    [[230, 420], [490, 110], [740, 420]],
    [[580, 420], [860, 140], [1120, 420]],
    [[920, 420], [1150, 175], [1280, 380]],
  ];
  peaks.forEach((p, idx) => {
    g.beginPath();
    g.moveTo(p[0][0], p[0][1]);
    g.lineTo(p[1][0], p[1][1]);
    g.lineTo(p[2][0], p[2][1]);
    g.closePath();
    g.fillStyle = idx % 2 === 0 ? '#64748B' : '#475569';
    g.fill();
    // Snow cap
    g.beginPath();
    g.moveTo(p[1][0], p[1][1]);
    g.lineTo(p[1][0] - 58, p[1][1] + 95);
    g.lineTo(p[1][0] - 12, p[1][1] + 74);
    g.lineTo(p[1][0] + 18, p[1][1] + 98);
    g.lineTo(p[1][0] + 62, p[1][1] + 92);
    g.closePath();
    g.fillStyle = '#F8FAFC';
    g.fill();
  });

  // Green alpine slopes & steep rock cliff on left
  g.fillStyle = '#15803D';
  g.beginPath();
  g.moveTo(0, 390);
  g.quadraticCurveTo(640, 330, 1280, 410);
  g.lineTo(1280, 720);
  g.lineTo(0, 720);
  g.closePath();
  g.fill();

  g.fillStyle = '#475569';
  g.beginPath();
  g.moveTo(0, 120);
  g.lineTo(290, 360);
  g.lineTo(210, 720);
  g.lineTo(0, 720);
  g.closePath();
  g.fill();

  // Narrow alpine road with right passing bay (Ausweichstelle)
  g.fillStyle = '#334155';
  g.beginPath();
  g.moveTo(570, 385);
  g.lineTo(665, 385);
  g.lineTo(1060, 720);
  g.lineTo(180, 720);
  g.closePath();
  g.fill();

  // Passing bay widening on right
  g.fillStyle = '#475569';
  g.beginPath();
  g.moveTo(815, 515);
  g.lineTo(1160, 560);
  g.lineTo(1220, 680);
  g.lineTo(955, 650);
  g.closePath();
  g.fill();
  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(575, 390);
  g.lineTo(210, 720);
  g.moveTo(660, 390);
  g.lineTo(815, 515);
  g.lineTo(1145, 565);
  g.stroke();

  // Swiss Yellow PostAuto descending around the bend
  g.save();
  g.translate(540, 430);
  roundRect(g, -92, -125, 184, 140, 18);
  g.fillStyle = '#FFD100';
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = '#1E293B';
  g.stroke();
  // Windshield
  roundRect(g, -74, -108, 148, 56, 8);
  g.fillStyle = '#1E293B';
  g.fill();
  // Red Swiss Post stripe
  g.fillStyle = '#D62828';
  g.fillRect(-90, -34, 180, 18);
  // Headlights
  g.fillStyle = '#FEF9C3';
  roundRect(g, -78, -6, 28, 14, 4);
  g.fill();
  roundRect(g, 50, -6, 28, 14, 4);
  g.fill();
  // Wheels
  g.fillStyle = '#0F172A';
  g.fillRect(-78, 12, 32, 24);
  g.fillRect(46, 12, 32, 24);
  g.restore();

  // Blue car waiting neatly in the passing bay on right
  g.save();
  g.translate(985, 585);
  roundRect(g, -68, -46, 136, 56, 14);
  g.fillStyle = '#2563EB';
  g.fill();
  roundRect(g, -48, -74, 96, 36, 10);
  g.fillStyle = '#1D4ED8';
  g.fill();
  roundRect(g, -40, -68, 80, 24, 6);
  g.fillStyle = '#BAE6FD';
  g.fill();
  g.fillStyle = '#0F172A';
  g.fillRect(-54, 6, 24, 18);
  g.fillRect(30, 6, 24, 18);
  g.restore();

  return c;
}

async function renderVideo(spec, chimeWavPath) {
  const img = spec.image === 'procedural:alpine' ? createAlpineBackdrop() : await loadImage(spec.image);
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  // Save crisp JPEG poster from frame 24 (1.0s)
  const posterPath = path.join(OUT_DIR, `${spec.id}.jpg`);
  const mp4Path = path.join(OUT_DIR, `${spec.id}.mp4`);

  const drawFrame = (frameIdx) => {
    const t = frameIdx / FPS;
    const progress = t / DURATION;
    const phaseIdx = Math.min(2, Math.floor(t / 5));
    const phaseLocalT = t - phaseIdx * 5;
    const fadeIn = Math.min(1, phaseLocalT / 0.35);

    // Smooth Ken Burns zoom (1.02 -> 1.13) + subtle pan
    const zoom = 1.03 + progress * 0.11;
    const drawW = WIDTH * zoom;
    const drawH = HEIGHT * zoom;
    const panX = -(drawW - WIDTH) * (0.25 + progress * 0.5);
    const panY = -(drawH - HEIGHT) * (0.5 - progress * 0.25);

    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.drawImage(img, panX, panY, drawW, drawH);

    // Top & bottom cinema scrims
    const topGrad = ctx.createLinearGradient(0, 0, 0, 145);
    topGrad.addColorStop(0, 'rgba(15, 23, 42, 0.88)');
    topGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, WIDTH, 145);

    const botGrad = ctx.createLinearGradient(0, HEIGHT - 185, 0, HEIGHT);
    botGrad.addColorStop(0, 'rgba(15, 23, 42, 0)');
    botGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.78)');
    botGrad.addColorStop(1, 'rgba(15, 23, 42, 0.94)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, HEIGHT - 185, WIDTH, 185);

    // Swiss cross emblem + title top-left
    roundRect(ctx, 28, 24, 42, 42, 10);
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(45, 32, 8, 26);
    ctx.fillRect(36, 41, 26, 8);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 24px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(spec.title, 84, 24);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 14px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillText(`SwissDrive CH · ${spec.legal}`, 84, 53);

    // Animated Swiss sign top-right
    const popScale = 0.85 + 0.15 * Math.min(1, t / 0.5);
    drawSwissBadgeSign(ctx, spec.sign, WIDTH - 74, 72, 86 * popScale);

    // Active phase callout card (sits cleanly above subtitle zone)
    const phase = spec.phases[phaseIdx];
    ctx.save();
    ctx.globalAlpha = fadeIn;
    const slideY = (1 - fadeIn) * 14;
    const cardY = HEIGHT - 148 + slideY;

    // Red badge pill
    ctx.font = '800 16px -apple-system, Helvetica, Arial, sans-serif';
    const badgeW = ctx.measureText(phase.badge).width + 28;
    roundRect(ctx, 32, cardY, badgeW, 32, 8);
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(phase.badge, 46, cardY + 16);

    // Phase headline
    ctx.font = '800 22px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(phase.line, 32, cardY + 54);
    ctx.restore();

    // Bottom 3-segment progress bar
    const barY = HEIGHT - 20;
    const segW = (WIDTH - 64 - 16) / 3;
    for (let s = 0; s < 3; s++) {
      const sx = 32 + s * (segW + 8);
      roundRect(ctx, sx, barY, segW, 6, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.fill();

      let fillFrac = 0;
      if (s < phaseIdx) fillFrac = 1;
      else if (s === phaseIdx) fillFrac = Math.min(1, phaseLocalT / 5);
      if (fillFrac > 0) {
        roundRect(ctx, sx, barY, Math.max(6, segW * fillFrac), 6, 3);
        ctx.fillStyle = '#EF4444';
        ctx.fill();
      }
    }
  };

  // Export poster
  drawFrame(24);
  fs.writeFileSync(posterPath, canvas.toBuffer('image/jpeg', { quality: 0.84 }));

  // Pipe raw RGBA frames directly into ffmpeg-static -> compact H.264 MP4
  await new Promise((resolve, reject) => {
    const ff = spawn(ffmpegPath, [
      '-y',
      '-f', 'rawvideo',
      '-pix_fmt', 'bgra',
      '-s', `${WIDTH}x${HEIGHT}`,
      '-r', String(FPS),
      '-i', 'pipe:0',
      '-i', chimeWavPath,
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-crf', '26',
      '-preset', 'fast',
      '-c:a', 'aac',
      '-b:a', '64k',
      '-shortest',
      '-movflags', '+faststart',
      mp4Path,
    ]);

    let stderr = '';
    ff.stderr.on('data', (d) => (stderr += d.toString()));
    ff.on('error', reject);
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg failed (${code}) for ${spec.id}: ${stderr.slice(-400)}`));
    });

    (async () => {
      for (let f = 0; f < TOTAL_FRAMES; f++) {
        drawFrame(f);
        const raw = canvas.toBuffer('raw');
        if (!ff.stdin.write(raw)) {
          await new Promise((r) => ff.stdin.once('drain', r));
        }
      }
      ff.stdin.end();
    })().catch(reject);
  });

  const stat = fs.statSync(mp4Path);
  console.log(`✓ ${spec.id}.mp4 (${(stat.size / 1024).toFixed(0)} KB)`);
}

async function main() {
  const chimePath = path.join(OUT_DIR, '_chime_tmp.wav');
  createChimeWav(chimePath);
  let totalBytes = 0;
  for (const spec of VIDEO_SPECS) {
    if (spec.image !== 'procedural:alpine' && (!spec.image || !fs.existsSync(spec.image))) {
      throw new Error(`Missing image for ${spec.id}: ${spec.image}`);
    }
    await renderVideo(spec, chimePath);
    totalBytes += fs.statSync(path.join(OUT_DIR, `${spec.id}.mp4`)).size;
  }
  fs.unlinkSync(chimePath);
  console.log(`\nAll 10 MP4 videos rendered! Total size: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
