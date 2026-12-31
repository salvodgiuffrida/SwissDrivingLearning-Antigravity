import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createCanvas } from 'canvas';
import ffmpegPath from 'ffmpeg-static';

const WIDTH = 960;
const HEIGHT = 540;
const FPS = 24;
const DURATION = 15;
const TOTAL_FRAMES = FPS * DURATION;

const OUT_DIR = path.resolve('public/videos');
fs.mkdirSync(OUT_DIR, { recursive: true });

function createChimeWav(outPath) {
  const sampleRate = 22050;
  const numSamples = sampleRate * DURATION;
  const pcm = Buffer.alloc(numSamples * 2);
  const chimes = [
    { t0: 0.05, freqs: [523.25, 659.25] },
    { t0: 5.0, freqs: [587.33, 739.99] },
    { t0: 10.0, freqs: [659.25, 783.99] },
  ];
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let val = 0;
    for (const ch of chimes) {
      const dt = t - ch.t0;
      if (dt >= 0 && dt < 0.75) {
        const env = Math.exp(-dt * 6.5) * Math.min(1, dt * 45);
        for (const f of ch.freqs) val += Math.sin(2 * Math.PI * f * dt) * env * 0.14;
      }
    }
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, val)) * 32767), i * 2);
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

function createVehicleBackdrop() {
  const c = createCanvas(1280, 720);
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, '#0F172A');
  bg.addColorStop(0.55, '#1E293B');
  bg.addColorStop(1, '#020617');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1280, 720);

  // Instrument cluster bezel
  roundRect(g, 110, 130, 1060, 440, 48);
  g.fillStyle = '#0B1120';
  g.fill();
  g.lineWidth = 6;
  g.strokeStyle = '#334155';
  g.stroke();

  // Left Speedometer & Right Tachometer rings
  [
    { cx: 340, label: 'km/h', val: '80', accent: '#38BDF8' },
    { cx: 940, label: 'x1000 rpm', val: '2.1', accent: '#34D399' },
  ].forEach((d) => {
    g.beginPath();
    g.arc(d.cx, 355, 148, 0, Math.PI * 2);
    g.fillStyle = '#0F172A';
    g.fill();
    g.lineWidth = 10;
    g.strokeStyle = '#1E293B';
    g.stroke();
    g.beginPath();
    g.arc(d.cx, 355, 148, Math.PI * 0.78, Math.PI * 1.95);
    g.lineWidth = 10;
    g.strokeStyle = d.accent;
    g.stroke();
    g.fillStyle = '#F8FAFC';
    g.font = '900 58px -apple-system, Helvetica, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(d.val, d.cx, 345);
    g.fillStyle = '#94A3B8';
    g.font = '700 20px -apple-system, Helvetica, Arial, sans-serif';
    g.fillText(d.label, d.cx, 398);
  });

  // Center Warning Lights Panel (RED / AMBER / GREEN / BLUE)
  const badges = [
    { x: 545, y: 245, bg: '#DC2626', title: 'STOP', sub: 'OIL / BRAKE' },
    { x: 735, y: 245, bg: '#D97706', title: 'CHECK', sub: 'ABS / MIL' },
    { x: 545, y: 395, bg: '#16A34A', title: 'ACTIVE', sub: 'LOW BEAM' },
    { x: 735, y: 395, bg: '#2563EB', title: 'HIGH', sub: 'FERNLICHT' },
  ];
  badges.forEach((b) => {
    roundRect(g, b.x - 80, b.y - 52, 160, 104, 18);
    g.fillStyle = b.bg;
    g.fill();
    g.fillStyle = '#FFFFFF';
    g.font = '900 24px -apple-system, Helvetica, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText(b.title, b.x, b.y - 10);
    g.font = '700 15px -apple-system, Helvetica, Arial, sans-serif';
    g.fillText(b.sub, b.x, b.y + 22);
  });

  return c;
}

function createEcoBackdrop() {
  const c = createCanvas(1280, 720);
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#0EA5E9');
  sky.addColorStop(1, '#E0F2FE');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1280, 720);

  // Rolling green Swiss hills + Alpine backdrop
  g.fillStyle = '#64748B';
  g.beginPath();
  g.moveTo(0, 360);
  g.lineTo(260, 180);
  g.lineTo(520, 330);
  g.lineTo(820, 150);
  g.lineTo(1140, 310);
  g.lineTo(1280, 220);
  g.lineTo(1280, 420);
  g.lineTo(0, 420);
  g.closePath();
  g.fill();

  g.fillStyle = '#16A34A';
  g.fillRect(0, 360, 1280, 360);

  // Modern Swiss green Autobahn highway curving smoothly ahead
  g.fillStyle = '#334155';
  g.beginPath();
  g.moveTo(560, 360);
  g.lineTo(720, 360);
  g.lineTo(1160, 720);
  g.lineTo(120, 720);
  g.closePath();
  g.fill();

  // Blue/cyan Level 3 Automated Lane Guidance corridor highlight
  const laneGrad = g.createLinearGradient(0, 370, 0, 720);
  laneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
  laneGrad.addColorStop(1, 'rgba(16, 185, 129, 0.45)');
  g.fillStyle = laneGrad;
  g.beginPath();
  g.moveTo(615, 365);
  g.lineTo(695, 365);
  g.lineTo(960, 720);
  g.lineTo(640, 720);
  g.closePath();
  g.fill();

  // White lane dashes
  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(565, 360);
  g.lineTo(140, 720);
  g.moveTo(715, 360);
  g.lineTo(1140, 720);
  g.stroke();

  g.setLineDash([28, 22]);
  g.beginPath();
  g.moveTo(640, 360);
  g.lineTo(640, 720);
  g.stroke();
  g.setLineDash([]);

  // Green Swiss EV car gliding cleanly in right lane
  g.save();
  g.translate(770, 520);
  roundRect(g, -95, -56, 190, 74, 20);
  g.fillStyle = '#059669';
  g.fill();
  roundRect(g, -68, -96, 136, 48, 16);
  g.fillStyle = '#10B981';
  g.fill();
  roundRect(g, -56, -88, 112, 32, 8);
  g.fillStyle = '#BAE6FD';
  g.fill();
  g.fillStyle = '#FFFFFF';
  g.font = '900 22px -apple-system, Helvetica, Arial, sans-serif';
  g.textAlign = 'center';
  g.fillText('CH · L3 ECO', 0, -12);
  g.restore();

  return c;
}

function createManeuversBackdrop() {
  const c = createCanvas(1280, 720);
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#1E3A8A');
  sky.addColorStop(0.6, '#60A5FA');
  sky.addColorStop(1, '#F1F5F9');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1280, 720);

  // Rolling Swiss countryside hill crest
  g.fillStyle = '#15803D';
  g.beginPath();
  g.moveTo(0, 390);
  g.quadraticCurveTo(640, 260, 1280, 390);
  g.lineTo(1280, 720);
  g.lineTo(0, 720);
  g.closePath();
  g.fill();

  // Country road curving up over a blind crest
  g.fillStyle = '#334155';
  g.beginPath();
  g.moveTo(570, 325);
  g.lineTo(710, 325);
  g.lineTo(1120, 720);
  g.lineTo(160, 720);
  g.closePath();
  g.fill();

  // Solid white Sicherheitslinie (SSV 6.01) down center!
  g.strokeStyle = '#FFFFFF';
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(640, 326);
  g.lineTo(640, 720);
  g.stroke();

  // Slow green tractor ahead in right lane
  g.save();
  g.translate(765, 455);
  roundRect(g, -46, -78, 92, 76, 12);
  g.fillStyle = '#16A34A';
  g.fill();
  roundRect(g, -34, -68, 68, 36, 6);
  g.fillStyle = '#BAE6FD';
  g.fill();
  g.fillStyle = '#0F172A';
  g.fillRect(-56, -12, 24, 38);
  g.fillRect(32, -12, 24, 38);
  g.restore();

  // Unseen oncoming red car cresting hill in left lane!
  g.save();
  g.translate(585, 365);
  roundRect(g, -34, -28, 68, 30, 8);
  g.fillStyle = '#DC2626';
  g.fill();
  g.fillStyle = '#FEF08A';
  g.fillRect(-28, -8, 12, 8);
  g.fillRect(16, -8, 12, 8);
  g.restore();

  // Red "NO OVERTAKE" callout arc
  g.strokeStyle = '#EF4444';
  g.lineWidth = 8;
  g.setLineDash([14, 10]);
  g.beginPath();
  g.moveTo(815, 620);
  g.quadraticCurveTo(600, 560, 580, 440);
  g.stroke();
  g.setLineDash([]);

  return c;
}

const SPECS = [
  {
    id: 'vehicle',
    title: 'Dashboard Lights, Fitness & Cat. B',
    legal: 'SVG Art. 29 · VTS Art. 58 · ASTRA 2026',
    backdrop: createVehicleBackdrop,
    badgeLabel: '2.0m',
    phases: [
      { badge: 'RED Stop · AMBER Check · BLUE High Beam', line: 'Red = Stop safely at once · Blue = High beams ON (dip immediately!)' },
      { badge: 'Docs · 1.6 mm Tread · MFK 5-3-2 yrs', line: 'Always carry Führer- & Fahrzeugausweis · Min tread 1.6 mm (4 mm winter)' },
      { badge: 'Cat. B ≤ 3.5 t · E-Vans ≤ 4.25 t (2026)', line: 'Trailer ≤ 750 kg (or combo ≤ 3.5 t) · Zero-emission vans up to 4.25 t in CH' },
    ],
  },
  {
    id: 'eco',
    title: 'Eco-Drive, Noise & Automated Driving',
    legal: 'VRV Art. 33 · VAF (SR 741.59, 2025)',
    backdrop: createEcoBackdrop,
    badgeLabel: 'ECO',
    phases: [
      { badge: '2000–2500 rpm · Coast in Gear', line: 'Shift up early, anticipate ahead, remove unused roof racks, engine off at stops' },
      { badge: '2025 Noise Crackdown · Up to CHF 10’000', line: 'No idling/warming up in winter, no deliberate exhaust backfiring (VRV Art. 33)' },
      { badge: 'VAF 2025 · Level 3 vs. Level 2', line: 'Approved L3 Autobahnpilot = hands off but ready · L2 ACC = watch road 100%!' },
    ],
  },
  {
    id: 'maneuvers',
    title: 'Overtaking, Physics & 2-Phase WAB',
    legal: 'SVG Art. 15a & 35 · asa 2027 (55 Q)',
    backdrop: createManeuversBackdrop,
    badgeLabel: '4× F',
    phases: [
      { badge: 'SVG Art. 35 · Overtaking Prohibitions', line: 'Never pass at blind crests, pedestrian/rail crossings, or solid Sicherheitslinie!' },
      { badge: '2× Speed = 4× Force · Aquaplaning', line: 'Double speed quadruples curve & braking forces · Aquaplaning: coast straight!' },
      { badge: '3-Yr Probation · WAB ≤ 12 mo · 55 Q', line: '1st withdrawal = +1 yr · 2nd = annulment · 2027 asa exam: 55 Q / ≤ 17 errors' },
    ],
  },
];

async function renderSpec(spec, chimeWavPath) {
  const img = spec.backdrop();
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');
  const posterPath = path.join(OUT_DIR, `${spec.id}.jpg`);
  const mp4Path = path.join(OUT_DIR, `${spec.id}.mp4`);

  const drawFrame = (frameIdx) => {
    const t = frameIdx / FPS;
    const progress = t / DURATION;
    const phaseIdx = Math.min(2, Math.floor(t / 5));
    const phaseLocalT = t - phaseIdx * 5;
    const fadeIn = Math.min(1, phaseLocalT / 0.35);

    const zoom = 1.03 + progress * 0.1;
    const drawW = WIDTH * zoom;
    const drawH = HEIGHT * zoom;
    const panX = -(drawW - WIDTH) * (0.25 + progress * 0.5);
    const panY = -(drawH - HEIGHT) * (0.5 - progress * 0.25);

    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    ctx.drawImage(img, panX, panY, drawW, drawH);

    const topGrad = ctx.createLinearGradient(0, 0, 0, 140);
    topGrad.addColorStop(0, 'rgba(15, 23, 42, 0.90)');
    topGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, WIDTH, 140);

    const botGrad = ctx.createLinearGradient(0, HEIGHT - 185, 0, HEIGHT);
    botGrad.addColorStop(0, 'rgba(15, 23, 42, 0)');
    botGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.80)');
    botGrad.addColorStop(1, 'rgba(15, 23, 42, 0.95)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, HEIGHT - 185, WIDTH, 185);

    // Swiss cross emblem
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

    // Right badge disc
    ctx.save();
    ctx.translate(WIDTH - 74, 70);
    ctx.beginPath();
    ctx.arc(0, 0, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#D62828';
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 20px -apple-system, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.badgeLabel, 0, 1);
    ctx.restore();

    const phase = spec.phases[phaseIdx];
    ctx.save();
    ctx.globalAlpha = fadeIn;
    const cardY = HEIGHT - 148 + (1 - fadeIn) * 14;
    ctx.font = '800 16px -apple-system, Helvetica, Arial, sans-serif';
    const badgeW = ctx.measureText(phase.badge).width + 28;
    roundRect(ctx, 32, cardY, badgeW, 32, 8);
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(phase.badge, 46, cardY + 16);

    ctx.font = '800 21px -apple-system, Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(phase.line, 32, cardY + 54);
    ctx.restore();

    const barY = HEIGHT - 20;
    const segW = (WIDTH - 64 - 16) / 3;
    for (let s = 0; s < 3; s++) {
      const sx = 32 + s * (segW + 8);
      roundRect(ctx, sx, barY, segW, 6, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.fill();
      const fillFrac = s < phaseIdx ? 1 : s === phaseIdx ? Math.min(1, phaseLocalT / 5) : 0;
      if (fillFrac > 0) {
        roundRect(ctx, sx, barY, Math.max(6, segW * fillFrac), 6, 3);
        ctx.fillStyle = '#EF4444';
        ctx.fill();
      }
    }
  };

  drawFrame(24);
  fs.writeFileSync(posterPath, canvas.toBuffer('image/jpeg', { quality: 0.84 }));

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
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(stderr.slice(-300)))));
    (async () => {
      for (let f = 0; f < TOTAL_FRAMES; f++) {
        drawFrame(f);
        if (!ff.stdin.write(canvas.toBuffer('raw'))) {
          await new Promise((r) => ff.stdin.once('drain', r));
        }
      }
      ff.stdin.end();
    })().catch(reject);
  });

  const kb = (fs.statSync(mp4Path).size / 1024).toFixed(0);
  console.log(`✓ ${spec.id}.mp4 (${kb} KB)`);
}

async function main() {
  const chime = path.join(OUT_DIR, '_chime_extra_tmp.wav');
  createChimeWav(chime);
  for (const s of SPECS) {
    await renderSpec(s, chime);
  }
  fs.unlinkSync(chime);
  console.log('Done rendering 3 extra SwissDrive videos!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
