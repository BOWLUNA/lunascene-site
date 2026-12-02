const TAU = 2 * Math.PI;
const TONES = 32;
const SUN_TILT = -0.19;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function smoothstep(min, max, value) {
  const t = clamp((value - min) / (max - min), 0, 1);
  return t * t * (3 - 2 * t);
}

function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let bits = Math.imul(seed ^ (seed >>> 15), seed | 1);
    bits ^= bits + Math.imul(bits ^ (bits >>> 7), bits | 61);
    return ((bits ^ (bits >>> 14)) >>> 0) / 4294967296;
  };
}

function hashNoise(x, y) {
  let value = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x, y) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const u = smoothstep(0, 1, x - left);
  const v = smoothstep(0, 1, y - top);
  const a = hashNoise(left, top) * (1 - u) + hashNoise(left + 1, top) * u;
  const b = hashNoise(left, top + 1) * (1 - u) + hashNoise(left + 1, top + 1) * u;
  return a * (1 - v) + b * v;
}

// Overlapping basins approximate the dark maria on the visible hemisphere.
const maria = [
  [-0.57, -0.02, 0.28, 0.38, 0.57],
  [-0.31, -0.33, 0.30, 0.22, 0.66],
  [-0.12, -0.46, 0.42, 0.12, 0.45],
  [0.17, -0.28, 0.19, 0.23, 0.64],
  [0.34, -0.02, 0.24, 0.20, 0.62],
  [0.70, -0.24, 0.14, 0.23, 0.58],
  [0.53, 0.32, 0.18, 0.27, 0.50],
  [-0.28, 0.34, 0.24, 0.12, 0.53],
];

const impactSites = [
  [-0.15, 0.58, 0.092, 0.28],
  [-0.36, 0.12, 0.071, 0.23],
  [-0.68, -0.43, 0.085, 0.19],
  [0.25, 0.74, 0.13, 0.17],
  [0.48, -0.52, 0.095, 0.23],
  [0.78, 0.22, 0.092, 0.20],
];

function craterField() {
  const random = seededRandom(0x7363656e);
  const craters = [...impactSites];
  for (let i = 0; i < 30; i += 1) {
    const angle = random() * TAU;
    const radius = 0.93 * Math.sqrt(random());
    craters.push([
      radius * Math.cos(angle), radius * Math.sin(angle),
      0.028 + 0.065 * random() ** 2, 0.08 + 0.14 * random(),
    ]);
  }
  return craters;
}

const craters = craterField();

function surfacePoint(x, y, z, random) {
  const grain = valueNoise(x * 24 + 5.4, y * 24 - 3.1);
  const rock = valueNoise(x * 8 - 4.8, y * 8 + 6.2);
  const warpX = x + (valueNoise(6 * y, 6 * x + 4) - 0.5) * 0.16;
  const warpY = y + (rock - 0.5) * 0.19;
  let shade = 0;
  for (const [left, top, wide, high, depth] of maria) {
    const dx = (warpX - left) / wide;
    const dy = (warpY - top) / high;
    const edge = dx * dx + dy * dy + (grain - 0.5) * 0.48;
    shade = Math.max(shade, depth * (1 - smoothstep(0.38, 1.25, edge)));
  }

  let albedo = 0.70 + rock * 0.24 + grain * 0.14 - shade + (random() - 0.5) * 0.20;
  let slopeX = 0;
  let slopeY = 0;
  for (const [cx, cy, radius, depth] of craters) {
    const dx = (x - cx) / radius;
    const dy = (y - cy) / radius;
    const distance = dx * dx + dy * dy;
    if (distance > 1.38) continue;
    const rim = smoothstep(0.61, 0.91, distance) * (1 - smoothstep(0.95, 1.38, distance));
    albedo += depth * (1.16 * rim - Math.max(0, 1 - distance));
    const slope = depth * (distance < 0.8 ? 0.55 * (1 - distance) : -0.22 * rim);
    slopeX -= dx * slope;
    slopeY -= dy * slope;
  }

  return {
    x, y, z, slopeX, slopeY,
    albedo: clamp(albedo, 0.18, 1.12),
    size: 0.68 + random() * 0.53 + random() ** 4 * 0.60,
  };
}

function buildSurface(compact) {
  const grid = compact ? 65 : 106;
  const cell = 2 / grid;
  const random = seededRandom(0x6c756e61);
  const points = [];
  for (let row = 0; row < grid; row += 1) {
    for (let column = 0; column < grid; column += 1) {
      const x = (column + 0.12 + random() * 0.76) * cell - 1;
      const y = (row + 0.12 + random() * 0.76) * cell - 1;
      const r2 = x * x + y * y;
      if (r2 < 0.998) points.push(surfacePoint(x, y, Math.sqrt(1 - r2), random));
    }
  }
  return points;
}

const palette = Array.from({length: TONES}, (_, index) => {
  const light = index / (TONES - 1);
  const colour = (dark, bright) => Math.round(dark + (bright - dark) * light);
  return `rgba(${colour(65, 255)}, ${colour(49, 245)}, ${colour(91, 254)}, ${0.32 + light * 0.65})`;
});

export function createMoon(canvas) {
  let context;
  try { context = canvas.getContext('2d'); } catch { return null; }
  if (!context) return null;

  let width = 0;
  let height = 0;
  let radius = 0;
  let compactMode;
  let points = [];
  const buckets = Array.from({length: TONES}, () => []);

  function resize({compact, pixelRatio}) {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(pixelRatio, compact ? 1.5 : 2);
    const backingWidth = Math.max(1, Math.round(width * ratio));
    const backingHeight = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== backingWidth) canvas.width = backingWidth;
    if (canvas.height !== backingHeight) canvas.height = backingHeight;
    context.setTransform(backingWidth / width, 0, 0, backingHeight / height, 0, 0);
    radius = Math.min(width, height) * 0.39;
    if (compactMode !== compact) {
      points = buildSurface(compact);
      compactMode = compact;
    }
  }

  function draw(phase, elapsed, pointerX, pointerY) {
    if (!width || !height) return;

    // The visible lit fraction is (1 + sunZ) / 2. Dotting each spherical
    // normal with this light direction produces the curved terminator.
    const sunZ = 2 * phase - 1;
    const sideways = Math.sqrt(Math.max(0, 1 - sunZ * sunZ));
    const sunX = sideways * Math.cos(SUN_TILT);
    const sunY = sideways * Math.sin(SUN_TILT);
    const breath = Math.sin(elapsed * 1.16);
    const exposure = 1 + 0.028 * breath;
    const projectedRadius = radius * (1 + 0.005 * breath);
    const parallax = Math.min(3.8, 0.015 * radius);
    const offsetX = pointerX * parallax + 0.40 * Math.sin(elapsed * 0.7);
    const offsetY = pointerY * parallax + 0.30 * Math.sin(elapsed * 0.55);
    const pointWidth = 0.9 + 0.0048 * radius;

    for (const bucket of buckets) bucket.length = 0;
    for (const point of points) {
      const {x, y, z, slopeX, slopeY, albedo} = point;
      const incidence = x * sunX + y * sunY + z * sunZ;
      const relief = Math.max(0, incidence + slopeX * sunX + slopeY * sunY);
      const terminator = smoothstep(-0.023, 0.065, incidence);
      // A soft incidence floor keeps grazing light visible on the thin rim.
      const sunlight = terminator * (0.72 + 0.32 * Math.sqrt(relief)) * (0.88 + 0.12 * z);
      const earthshine = (0.055 + 0.058 * z) * (0.58 + albedo * 0.42);
      const light = clamp((earthshine + sunlight * albedo) * exposure, 0, 1);
      buckets[Math.round(light * (TONES - 1))].push(point);
    }

    context.clearRect(0, 0, width, height);
    for (let tone = 0; tone < TONES; tone += 1) {
      if (buckets[tone].length === 0) continue;
      const dotScale = pointWidth * (0.62 + 0.64 * tone / (TONES - 1));
      context.beginPath();
      for (const point of buckets[tone]) {
        const depth = 0.5 + 0.5 * (1 - point.z);
        const size = point.size * dotScale;
        const x = width / 2 + point.x * projectedRadius + offsetX * depth;
        const y = height / 2 + point.y * projectedRadius + offsetY * depth;
        context.rect(x - size / 2, y - size / 2, size, size);
      }
      context.fillStyle = palette[tone];
      context.fill();
    }
  }

  return {resize, draw};
}
