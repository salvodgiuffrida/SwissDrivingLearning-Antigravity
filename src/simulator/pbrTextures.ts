import * as THREE from 'three';

// Procedural PBR-style Canvas Textures & Detailed 3D Swiss Vehicles / Scenery
// Runs 100% offline with tiny memory footprint while elevating visual realism dramatically!

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createAsphaltTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const diff = document.createElement('canvas');
  diff.width = size;
  diff.height = size;
  const ctx = diff.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bctx = bump.getContext('2d')!;

  ctx.fillStyle = '#2d3542';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  const rand = seededRandom(42);
  // Fine aggregate asphalt speckles
  for (let i = 0; i < 24000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const shade = 34 + Math.floor(rand() * 36);
    const sz = 1 + rand() * 2.1;
    ctx.fillStyle = `rgb(${shade},${shade + 4},${shade + 10})`;
    ctx.fillRect(x, y, sz, sz);
    const bVal = 90 + Math.floor(rand() * 90);
    bctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bctx.fillRect(x, y, sz, sz);
  }

  // Subtle darker tire-wear tracks along both lanes
  [size * 0.22, size * 0.36, size * 0.64, size * 0.78].forEach((tx) => {
    const g = ctx.createLinearGradient(tx - 26, 0, tx + 26, 0);
    g.addColorStop(0, 'rgba(15, 23, 42, 0)');
    g.addColorStop(0.5, 'rgba(15, 23, 42, 0.22)');
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(tx - 26, 0, 52, size);
  });

  const map = new THREE.CanvasTexture(diff);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createGrassTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#3a7d3c';
  ctx.fillRect(0, 0, size, size);
  const rand = seededRandom(101);
  for (let i = 0; i < 9000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 42 + Math.floor(rand() * 34);
    const g = 104 + Math.floor(rand() * 58);
    const b = 40 + Math.floor(rand() * 28);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(x, y, 2, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCobbleTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#64748b';
  ctx.fillRect(0, 0, size, size);
  const rand = seededRandom(77);
  const rowH = 16;
  const colW = 28;
  for (let y = 0; y < size; y += rowH) {
    const offset = ((y / rowH) % 2) * (colW / 2);
    for (let x = -colW; x < size + colW; x += colW) {
      const shade = 116 + Math.floor(rand() * 36);
      ctx.fillStyle = `rgb(${shade},${shade - 2},${shade - 6})`;
      ctx.fillRect(x + offset + 1.5, y + 1.5, colW - 3, rowH - 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSwissFacadeTexture(baseHex: string, shutterHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  // Stucco plaster wall
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle plaster grain
  const rand = seededRandom(baseHex.charCodeAt(2) * 19);
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  // Stone base plinth
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 218, 256, 38);

  // Two rows of crisp Swiss windows with wooden shutters & flower boxes
  [38, 128].forEach((wy) => {
    [42, 114, 186].forEach((wx) => {
      // Shutters
      ctx.fillStyle = shutterHex;
      ctx.fillRect(wx - 12, wy, 11, 46);
      ctx.fillRect(wx + 29, wy, 11, 46);
      // Window frame & dark reflective glass
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(wx - 2, wy - 2, 32, 50);
      const glassGrad = ctx.createLinearGradient(wx, wy, wx + 28, wy + 46);
      glassGrad.addColorStop(0, '#1e3a5f');
      glassGrad.addColorStop(0.5, '#3b82f6');
      glassGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = glassGrad;
      ctx.fillRect(wx, wy, 28, 46);
      // Mullion cross
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(wx + 13, wy, 2, 46);
      ctx.fillRect(wx, wy + 22, 28, 2);
      // Red geranium window box
      ctx.fillStyle = '#78350f';
      ctx.fillRect(wx - 3, wy + 45, 34, 7);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(wx, wy + 41, 28, 5);
    });
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyDome(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1e40af');
  grad.addColorStop(0.35, '#3b82f6');
  grad.addColorStop(0.62, '#93c5fd');
  grad.addColorStop(0.82, '#e0f2fe');
  grad.addColorStop(1, '#f8fafc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Soft sunlit Alpine clouds
  const rand = seededRandom(333);
  for (let i = 0; i < 28; i++) {
    const cx = rand() * 512;
    const cy = 55 + rand() * 95;
    const rx = 24 + rand() * 48;
    const ry = 8 + rand() * 14;
    const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    cg.addColorStop(0, 'rgba(255,255,255,0.72)');
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sun glow
  const sun = ctx.createRadialGradient(360, 74, 4, 360, 74, 48);
  sun.addColorStop(0, 'rgba(255,253,235,0.98)');
  sun.addColorStop(0.35, 'rgba(254,240,138,0.45)');
  sun.addColorStop(1, 'rgba(254,240,138,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(300, 20, 120, 120);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(
    new THREE.SphereGeometry(380, 24, 16),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
  );
}

// Sculpted realistic European car with reflective glass, bumpers, mirrors, rims & lights
export function buildRealisticVehicle(
  colorHex: number,
  variant: 'car' | 'postauto' | 'tram' | 'ambulance' = 'car'
): THREE.Group {
  const g = new THREE.Group();

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.85,
  });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 });

  const addWheel = (wx: number, wz: number, radius = 0.36) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.24, 16), tireMat);
    tire.rotation.z = Math.PI / 2;
    wg.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, 0.26, 12), rimMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(rim);
    wg.position.set(wx, radius, wz);
    g.add(wg);
  };

  if (variant === 'tram') {
    // Sleek Articulated Swiss City Tram (VBZ Zurich / Bernmobil style)
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.28, metalness: 0.35 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.15 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

    const len = 18.0;
    const w = 2.55;
    // Lower blue skirt
    const lower = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, len), blueMat);
    lower.position.y = 0.82;
    lower.castShadow = true;
    g.add(lower);
    // Upper white body
    const upper = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 1.55, len - 0.2), whiteMat);
    upper.position.y = 2.12;
    upper.castShadow = true;
    g.add(upper);
    // Roof equipment shroud
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w - 0.45, 0.35, len - 1.2), darkMat);
    roof.position.y = 3.05;
    g.add(roof);
    // Continuous panoramic side windows
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, 0.92, len - 1.4), glassMat);
    sideWin.position.y = 2.08;
    g.add(sideWin);
    // Front & rear windshields + destination LED
    [-len / 2 - 0.02, len / 2 + 0.02].forEach((fz) => {
      const fw = new THREE.Mesh(new THREE.BoxGeometry(w - 0.24, 1.15, 0.08), glassMat);
      fw.position.set(0, 2.05, fz);
      g.add(fw);
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.24, 0.08),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      led.position.set(0, 2.75, fz);
      g.add(led);
    });
    // Articulation accordion joint in middle
    const joint = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 2.6, 0.7), darkMat);
    joint.position.y = 1.6;
    g.add(joint);
    // Roof diamond pantograph reaching catenary wire
    const pantoMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 0.08), pantoMat);
    p1.rotation.x = 0.42;
    p1.position.set(0, 3.85, -3.5);
    g.add(p1);
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.14), pantoMat);
    p2.position.set(0, 4.6, -3.8);
    g.add(p2);
    // Twin bright headlights at front (-Z)
    [-0.8, 0.8].forEach((hx) => {
      const hl = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
      );
      hl.position.set(hx, 0.9, -len / 2 - 0.04);
      g.add(hl);
    });
    return g;
  }

  if (variant === 'postauto') {
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xffd100, roughness: 0.28, metalness: 0.2 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.35 });
    const len = 10.6;
    const w = 2.5;
    const hull = new THREE.Mesh(new THREE.BoxGeometry(w, 2.75, len), yellowMat);
    hull.position.y = 1.75;
    hull.castShadow = true;
    g.add(hull);
    const redBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.32, len + 0.04), redMat);
    redBand.position.y = 1.38;
    g.add(redBand);
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, 1.08, len - 0.9), glassMat);
    sideGlass.position.y = 2.25;
    g.add(sideGlass);
    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.18, 1.35, 0.08), glassMat);
    frontGlass.position.set(0, 2.2, -len / 2 - 0.02);
    g.add(frontGlass);
    [-0.85, 0.85].forEach((hx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.08), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
      hl.position.set(hx, 0.95, -len / 2 - 0.04);
      g.add(hl);
    });
    [-w / 2, w / 2].forEach((wx) => {
      addWheel(wx, -3.2, 0.48);
      addWheel(wx, 3.1, 0.48);
    });
    return g;
  }

  // Passenger Car / Swiss Ambulance
  const paintMat = new THREE.MeshStandardMaterial({
    color: variant === 'ambulance' ? 0xf8fafc : colorHex,
    roughness: 0.22,
    metalness: 0.45,
  });

  const bodyW = 1.92;
  const bodyL = 4.45;
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.72, bodyL), paintMat);
  chassis.position.y = 0.68;
  chassis.castShadow = true;
  g.add(chassis);

  // Sculpted cabin with recessed glass
  const cabinL = variant === 'ambulance' ? 3.1 : 2.25;
  const cabinH = variant === 'ambulance' ? 1.05 : 0.66;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.86, cabinH, cabinL), paintMat);
  cabin.position.set(0, 1.04 + cabinH / 2 - 0.06, variant === 'ambulance' ? 0.35 : 0.15);
  cabin.castShadow = true;
  g.add(cabin);

  const cabinGlass = new THREE.Mesh(
    new THREE.BoxGeometry(bodyW * 0.88, cabinH * 0.72, cabinL * 0.88),
    glassMat
  );
  cabinGlass.position.copy(cabin.position);
  g.add(cabinGlass);

  // Front grille & bumpers
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.24, 0.08), chromeMat);
  grille.position.set(0, 0.62, -bodyL / 2 - 0.02);
  g.add(grille);

  // Side mirrors
  [-bodyW / 2 - 0.09, bodyW / 2 + 0.09].forEach((mx) => {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.14), paintMat);
    mir.position.set(mx, 1.06, -0.55);
    g.add(mir);
  });

  // Headlights & Taillights
  const hlMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
  const tlMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-0.68, 0.68].forEach((lx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.08), hlMat);
    hl.position.set(lx, 0.74, -bodyL / 2 - 0.02);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.08), tlMat);
    tl.position.set(lx, 0.78, bodyL / 2 + 0.02);
    g.add(tl);
  });

  if (variant === 'ambulance') {
    const redMat = new THREE.MeshStandardMaterial({ color: 0xd62828, emissive: 0x450a0a });
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.04, 0.24, bodyL + 0.02), redMat);
    stripe.position.y = 0.72;
    g.add(stripe);
    const sirenL = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.2, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x3b82f6, emissiveIntensity: 3.0 })
    );
    sirenL.position.set(-0.55, 2.12, -0.65);
    sirenL.name = 'sirenL';
    g.add(sirenL);
    const sirenR = sirenL.clone();
    sirenR.position.set(0.55, 2.12, -0.65);
    sirenR.name = 'sirenR';
    g.add(sirenR);
  }

  [-bodyW / 2, bodyW / 2].forEach((wx) => {
    addWheel(wx, -1.35, 0.34);
    addWheel(wx, 1.35, 0.34);
  });

  return g;
}

export function buildRealisticSwissPine(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18 * scale, 0.3 * scale, 2.2 * scale, 8),
    new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.95 })
  );
  trunk.position.y = 1.1 * scale;
  trunk.castShadow = true;
  g.add(trunk);

  const foliageColors = [0x14532d, 0x166534, 0x15803d];
  [0, 1, 2].forEach((tier) => {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry((1.95 - tier * 0.42) * scale, (2.6 - tier * 0.3) * scale, 9),
      new THREE.MeshStandardMaterial({ color: foliageColors[tier], roughness: 0.88 })
    );
    cone.position.y = (2.6 + tier * 1.45) * scale;
    cone.castShadow = true;
    g.add(cone);
  });
  return g;
}

export function buildRealisticSwissHouse(
  facadeTex: THREE.CanvasTexture,
  roofHex = 0x991b1b
): THREE.Group {
  const g = new THREE.Group();
  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 6.2, 8.6),
    new THREE.MeshStandardMaterial({ map: facadeTex, roughness: 0.85 })
  );
  walls.position.y = 3.1;
  walls.castShadow = true;
  walls.receiveShadow = true;
  g.add(walls);

  // Pitched Swiss chalet roof with overhangs
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(6.8, 3.1, 4),
    new THREE.MeshStandardMaterial({ color: roofHex, roughness: 0.82 })
  );
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 7.7;
  roof.castShadow = true;
  g.add(roof);
  return g;
}
