export type ShapeId =
  | "u-arrow"
  | "phone"
  | "laptop"
  | "globe"
  | "circuit"
  | "finale";

export const SHAPE_IDS: ShapeId[] = [
  "u-arrow",
  "phone",
  "laptop",
  "globe",
  "circuit",
  "finale",
];

const MASK_SIZE = 320;

const mulberry32 = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const drawUArrow = (ctx: CanvasRenderingContext2D, s: number) => {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";

  // Rounded "U" silhouette
  ctx.lineWidth = s * 0.11;
  ctx.beginPath();
  ctx.moveTo(s * 0.26, s * 0.27);
  ctx.lineTo(s * 0.26, s * 0.56);
  ctx.quadraticCurveTo(s * 0.26, s * 0.78, s * 0.5, s * 0.78);
  ctx.quadraticCurveTo(s * 0.74, s * 0.78, s * 0.74, s * 0.56);
  ctx.lineTo(s * 0.74, s * 0.27);
  ctx.stroke();

  // Upward arrow rising from the center of the U
  ctx.lineWidth = s * 0.055;
  ctx.beginPath();
  ctx.moveTo(s * 0.5, s * 0.64);
  ctx.lineTo(s * 0.5, s * 0.2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(s * 0.5, s * 0.1);
  ctx.lineTo(s * 0.365, s * 0.255);
  ctx.lineTo(s * 0.635, s * 0.255);
  ctx.closePath();
  ctx.fill();
};

const drawPhone = (ctx: CanvasRenderingContext2D, s: number) => {
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";
  ctx.lineCap = "round";

  // Outer chassis
  ctx.lineWidth = s * 0.028;
  ctx.beginPath();
  ctx.roundRect(s * 0.29, s * 0.1, s * 0.42, s * 0.8, s * 0.07);
  ctx.stroke();

  // Screen frame
  ctx.lineWidth = s * 0.009;
  ctx.beginPath();
  ctx.roundRect(s * 0.33, s * 0.17, s * 0.34, s * 0.66, s * 0.035);
  ctx.stroke();

  // Notch + home indicator
  ctx.beginPath();
  ctx.roundRect(s * 0.45, s * 0.125, s * 0.1, s * 0.022, s * 0.011);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(s * 0.44, s * 0.855, s * 0.12, s * 0.012, s * 0.006);
  ctx.fill();

  // Subtle UI lines
  ctx.lineWidth = s * 0.008;
  [0.3, 0.39, 0.48, 0.57].forEach((y, i) => {
    ctx.beginPath();
    ctx.moveTo(s * 0.38, s * y);
    ctx.lineTo(s * (i === 0 ? 0.6 : 0.55 - i * 0.02), s * y);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.arc(s * 0.5, s * 0.69, s * 0.045, 0, Math.PI * 2);
  ctx.stroke();
};

const drawLaptop = (ctx: CanvasRenderingContext2D, s: number) => {
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Display bezel
  ctx.lineWidth = s * 0.024;
  ctx.beginPath();
  ctx.roundRect(s * 0.17, s * 0.18, s * 0.66, s * 0.49, s * 0.025);
  ctx.stroke();

  // Inner UI
  ctx.lineWidth = s * 0.008;
  ctx.beginPath();
  ctx.moveTo(s * 0.22, s * 0.28);
  ctx.lineTo(s * 0.44, s * 0.28);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(s * 0.22, s * 0.36, s * 0.22, s * 0.23, s * 0.012);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(s * 0.48, s * 0.36, s * 0.3, s * 0.23, s * 0.012);
  ctx.stroke();
  [0.43, 0.5, 0.55].forEach((y, i) => {
    ctx.beginPath();
    ctx.moveTo(s * 0.52, s * y);
    ctx.lineTo(s * (0.72 - i * 0.03), s * y);
    ctx.stroke();
  });

  // Base / keyboard deck
  ctx.lineWidth = s * 0.022;
  ctx.beginPath();
  ctx.moveTo(s * 0.1, s * 0.72);
  ctx.lineTo(s * 0.9, s * 0.72);
  ctx.lineTo(s * 0.85, s * 0.78);
  ctx.lineTo(s * 0.15, s * 0.78);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(s * 0.44, s * 0.72, s * 0.12, s * 0.014, s * 0.007);
  ctx.fill();
};

const drawGlobe = (ctx: CanvasRenderingContext2D, s: number) => {
  const cx = s * 0.5;
  const cy = s * 0.5;
  const r = s * 0.36;
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";

  ctx.lineWidth = s * 0.018;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Meridians
  ctx.lineWidth = s * 0.011;
  [0.13, 0.26].forEach((rx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, s * rx, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();

  // Parallels
  [0, -0.16, 0.16].forEach((dy) => {
    const half = Math.sqrt(Math.max(0, r * r - (s * dy) * (s * dy)));
    ctx.beginPath();
    ctx.ellipse(cx, cy + s * dy, half, half * 0.2, 0, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Continent-like scattered clusters
  const rand = mulberry32(42);
  for (let i = 0; i < 110; i++) {
    const a = rand() * Math.PI * 2;
    const rad = Math.sqrt(rand()) * r * 0.92;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, s * 0.006, 0, Math.PI * 2);
    ctx.fill();
  }
};

const drawCircuit = (ctx: CanvasRenderingContext2D, s: number) => {
  const rand = mulberry32(1337);
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = s * 0.011;

  const cols = 6;
  const rows = 5;
  const padX = s * 0.14;
  const padY = s * 0.16;
  const stepX = (s - padX * 2) / (cols - 1);
  const stepY = (s - padY * 2) / (rows - 1);
  const point = (c: number, r: number) => ({
    x: padX + c * stepX,
    y: padY + r * stepY,
  });

  // Orthogonal traces with 90-degree bends
  for (let i = 0; i < 26; i++) {
    const c = Math.floor(rand() * cols);
    const r = Math.floor(rand() * rows);
    const dc = rand() > 0.5 ? 1 : -1;
    const dr = rand() > 0.5 ? 1 : -1;
    const from = point(c, r);
    const mid = point(
      Math.max(0, Math.min(cols - 1, c + dc)),
      r
    );
    const to = point(
      Math.max(0, Math.min(cols - 1, c + dc)),
      Math.max(0, Math.min(rows - 1, r + dr))
    );
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(mid.x, mid.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(to.x, to.y, s * (0.012 + rand() * 0.012), 0, Math.PI * 2);
    ctx.fill();
  }

  // Primary logo-like central nodes & outer pins
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (rand() > 0.52) continue;
      const p = point(c, r);
      ctx.beginPath();
      ctx.arc(p.x, p.y, s * (0.01 + rand() * 0.016), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.lineWidth = s * 0.014;
  for (let c = 1; c < cols - 1; c += 2) {
    const a = point(c, 0);
    const b = point(c, rows - 1);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
};

type DrawableShape = Exclude<ShapeId, "finale">;

const DRAWERS: Record<DrawableShape, (ctx: CanvasRenderingContext2D, s: number) => void> = {
  "u-arrow": drawUArrow,
  phone: drawPhone,
  laptop: drawLaptop,
  globe: drawGlobe,
  circuit: drawCircuit,
};

export interface ShapeOptions {
  count: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  seed?: number;
}

/**
 * Procedurally turns a 2D silhouette into a deterministic 3D point cloud.
 * Points are sorted along x so morph trajectories stay coherent.
 */
export const generateShape = (
  shape: DrawableShape,
  { count, scale, offsetX, offsetY, seed = 7 }: ShapeOptions
): Float32Array => {
  const canvas = document.createElement("canvas");
  canvas.width = MASK_SIZE;
  canvas.height = MASK_SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.clearRect(0, 0, MASK_SIZE, MASK_SIZE);
  DRAWERS[shape](ctx, MASK_SIZE);

  const { data } = ctx.getImageData(0, 0, MASK_SIZE, MASK_SIZE);
  const candidates: number[] = [];
  for (let y = 0; y < MASK_SIZE; y++) {
    for (let x = 0; x < MASK_SIZE; x++) {
      if (data[(y * MASK_SIZE + x) * 4 + 3] > 45) {
        candidates.push(y * MASK_SIZE + x);
      }
    }
  }

  const rand = mulberry32(seed + count);
  const result = new Float32Array(count * 3);
  const total = candidates.length || 1;
  const toWorld = (px: number, py: number) => ({
    x: (px / MASK_SIZE - 0.5) * scale,
    y: (0.5 - py / MASK_SIZE) * scale,
  });

  // Globe gets a true spherical volume mixed with the wireframe silhouette.
  const sphereShare = shape === "globe" ? 0.45 : 0;
  const sphereCount = Math.floor(count * sphereShare);
  const maskCount = count - sphereCount;

  for (let i = 0; i < maskCount; i++) {
    const idx = Math.floor(((i + rand() * 0.85) * total) / maskCount) % total;
    const pixel = candidates[idx];
    const px = (pixel % MASK_SIZE) + (rand() - 0.5) * 2.4;
    const py = Math.floor(pixel / MASK_SIZE) + (rand() - 0.5) * 2.4;
    const { x, y } = toWorld(px, py);
    const radius = scale * 0.36;
    let z = (rand() - 0.5) * scale * 0.09;
    if (shape === "globe") {
      const r2 = radius * radius - x * x - y * y;
      if (r2 > 0) z = Math.sqrt(r2) * (rand() > 0.15 ? 1 : -1);
    }
    result[i * 3] = x;
    result[i * 3 + 1] = y;
    result[i * 3 + 2] = z;
  }

  if (sphereCount > 0) {
    const golden = Math.PI * (3 - Math.sqrt(5));
    const radius = scale * 0.355;
    for (let i = 0; i < sphereCount; i++) {
      const yy = 1 - (i / Math.max(1, sphereCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - yy * yy));
      const theta = golden * i + rand() * 0.15;
      result[(maskCount + i) * 3] = Math.cos(theta) * r * radius;
      result[(maskCount + i) * 3 + 1] = yy * radius;
      result[(maskCount + i) * 3 + 2] = Math.sin(theta) * r * radius;
    }
  }

  // Stable sort by x (with slight y tie-break) for smooth left-to-right morphing.
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => {
    const ka = result[a * 3] * 0.85 + result[a * 3 + 1] * 0.15;
    const kb = result[b * 3] * 0.85 + result[b * 3 + 1] * 0.15;
    return ka - kb;
  });
  const sorted = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const src = order[i] * 3;
    const dst = i * 3;
    sorted[dst] = result[src] + offsetX;
    sorted[dst + 1] = result[src + 1] + offsetY;
    sorted[dst + 2] = result[src + 2];
  }
  return sorted;
};

/**
 * Final chapter: the rocket is replaced by a broken-up constellation of the
 * earlier silhouettes, floating gently in a lower band (upper zone on mobile).
 */
export const generateFinale = ({
  count,
  scale,
  offsetX,
  offsetY,
  seed = 7,
  mobile = false,
}: ShapeOptions & { mobile?: boolean }): Float32Array => {
  const fragments: {
    id: DrawableShape;
    x: number;
    y: number;
    size: number;
    share: number;
  }[] = mobile
    ? [
        // Two rows above the contact copy so every fragment stays legible
        { id: "u-arrow", x: -1.5, y: 3.05, size: 1.65, share: 0.21 },
        { id: "globe", x: 0, y: 3.15, size: 1.75, share: 0.21 },
        { id: "laptop", x: 1.55, y: 3.0, size: 1.7, share: 0.19 },
        { id: "phone", x: -0.85, y: 1.5, size: 1.45, share: 0.17 },
        { id: "circuit", x: 0.95, y: 1.5, size: 1.6, share: 0.18 },
      ]
    : [
        { id: "u-arrow", x: -4.35, y: -2.4, size: scale * 0.33, share: 0.21 },
        { id: "phone", x: -2.2, y: -2.8, size: scale * 0.3, share: 0.17 },
        { id: "globe", x: 0, y: -2.25, size: scale * 0.35, share: 0.21 },
        { id: "laptop", x: 2.25, y: -2.75, size: scale * 0.35, share: 0.19 },
        { id: "circuit", x: 4.4, y: -2.35, size: scale * 0.33, share: 0.18 },
      ];

  const result = new Float32Array(count * 3);
  const rand = mulberry32(seed + count);
  let cursor = 0;

  fragments.forEach((frag, idx) => {
    const n = Math.floor(count * frag.share);
    const cloud = generateShape(frag.id, {
      count: n,
      scale: frag.size,
      offsetX: frag.x + offsetX,
      offsetY: frag.y + offsetY,
      seed: seed + idx * 29,
    });
    result.set(cloud, cursor * 3);
    cursor += n;
  });

  // Loose drifting dust around the broken fragments
  const bandX = mobile ? 2.0 : 5.3;
  const bandY = mobile ? 1.35 : 0.85;
  const bandCenterY = mobile ? 2.3 : -2.55;
  for (let i = cursor; i < count; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    result[i * 3] = Math.cos(a) * r * bandX + offsetX;
    result[i * 3 + 1] = bandCenterY + Math.sin(a) * r * bandY + offsetY;
    result[i * 3 + 2] = (rand() - 0.5) * 0.9;
  }

  // Same left-to-right ordering keeps the morph into this finale coherent.
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => {
    const ka = result[a * 3] * 0.85 + result[a * 3 + 1] * 0.15;
    const kb = result[b * 3] * 0.85 + result[b * 3 + 1] * 0.15;
    return ka - kb;
  });
  const sorted = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const src = order[i] * 3;
    const dst = i * 3;
    sorted[dst] = result[src];
    sorted[dst + 1] = result[src + 1];
    sorted[dst + 2] = result[src + 2];
  }
  return sorted;
};
