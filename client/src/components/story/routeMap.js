/*
 * The night-city map behind RouteMapStory: geometry of the sample airport run
 * (home → NH-48 → Terminal 3), a base map rendered once to an offscreen canvas,
 * and the per-frame drawing of the live route, waypoints and cab.
 * Everything is in map units (MAP_W × MAP_H); the component supplies the camera.
 */

export const MAP_W = 3200;
export const MAP_H = 2000;

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

function catmullRom(ctrl, steps) {
  const pts = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)];
    const p1 = ctrl[i];
    const p2 = ctrl[i + 1];
    const p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      pts.push([0, 1].map((d) =>
        0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)
      ));
    }
  }
  pts.push(ctrl[ctrl.length - 1]);
  return pts;
}

// City streets: straight segments joined by rounded corners
function roundedPolyline(ctrl, radius) {
  const out = [ctrl[0]];
  for (let i = 1; i < ctrl.length - 1; i++) {
    const [ax, ay] = ctrl[i - 1];
    const [bx, by] = ctrl[i];
    const [cx, cy] = ctrl[i + 1];
    const d1 = Math.hypot(bx - ax, by - ay);
    const d2 = Math.hypot(cx - bx, cy - by);
    const k1 = Math.min(radius, d1 / 2) / d1;
    const k2 = Math.min(radius, d2 / 2) / d2;
    const p = [bx - (bx - ax) * k1, by - (by - ay) * k1];
    const q = [bx + (cx - bx) * k2, by + (cy - by) * k2];
    for (let s = 0; s <= 8; s++) {
      const t = s / 8;
      out.push([
        (1 - t) * (1 - t) * p[0] + 2 * (1 - t) * t * bx + t * t * q[0],
        (1 - t) * (1 - t) * p[1] + 2 * (1 - t) * t * by + t * t * q[1],
      ]);
    }
  }
  out.push(ctrl[ctrl.length - 1]);
  return out;
}

/* ------------------------------------------------------------------ */
/* The route                                                           */
/* ------------------------------------------------------------------ */

const HIGHWAY_STEPS = 30;
const HIGHWAY = catmullRom(
  [[-200, 1560], [520, 1420], [1150, 1250], [1500, 1080], [1900, 905], [2250, 720], [2480, 600], [2820, 360], [3400, 120]],
  HIGHWAY_STEPS
);
const JOIN = 2 * HIGHWAY_STEPS; // the cab joins NH-48 at its 3rd control point...
const EXIT = 6 * HIGHWAY_STEPS; // ...and takes the airport exit at its 7th
const STREET_IN = roundedPolyline([[420, 1640], [560, 1640], [560, 1510], [800, 1510], [880, 1380], [1020, 1320], HIGHWAY[JOIN]], 46);
const STREET_OUT = roundedPolyline([HIGHWAY[EXIT], [2600, 600], [2700, 520], [2840, 520], [2880, 470]], 40);

const ROUTE = [...STREET_IN, ...HIGHWAY.slice(JOIN + 1, EXIT), ...STREET_OUT];
const CUMULATIVE = ROUTE.reduce((acc, [x, y], i) => {
  acc.push(i ? acc[i - 1] + Math.hypot(x - ROUTE[i - 1][0], y - ROUTE[i - 1][1]) : 0);
  return acc;
}, []);
const ROUTE_LENGTH = CUMULATIVE[CUMULATIVE.length - 1];

// Position and heading at route fraction r (0 = home, 1 = drop-off)
export function pointAt(r) {
  const d = Math.min(1, Math.max(0, r)) * ROUTE_LENGTH;
  let i = 1;
  while (i < CUMULATIVE.length - 1 && CUMULATIVE[i] < d) i++;
  const t = (d - CUMULATIVE[i - 1]) / (CUMULATIVE[i] - CUMULATIVE[i - 1] || 1);
  const [ax, ay] = ROUTE[i - 1];
  const [bx, by] = ROUTE[i];
  return { x: ax + (bx - ax) * t, y: ay + (by - ay) * t, angle: Math.atan2(by - ay, bx - ax) };
}

export const WAYPOINTS = [
  { r: 0, label: '01 PICKUP · HOME' },
  { r: 0.42, label: '02 NH-48 EXPRESSWAY' },
  { r: 0.86, label: '03 TERMINAL 3' },
  { r: 1, label: '04 DROP · FAREWELL' },
];

/* ------------------------------------------------------------------ */
/* Base map (drawn once)                                               */
/* ------------------------------------------------------------------ */

function roundRectPath(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function strokeLine(g, pts, width, color, cap = 'round') {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.lineWidth = width;
  g.strokeStyle = color;
  g.lineCap = cap;
  g.lineJoin = 'round';
  g.stroke();
}

function setLetterSpacing(g, value) {
  if ('letterSpacing' in g) g.letterSpacing = value;
}

// Returns a canvas with the static city (streets, river, parks, NH-48, airport, labels) at `scale`
export function renderBaseMap(scale = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(MAP_W * scale);
  canvas.height = Math.round(MAP_H * scale);
  const g = canvas.getContext('2d');
  g.scale(scale, scale);

  // seeded random so the map is identical on every visit
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  g.fillStyle = '#081231';
  g.fillRect(0, 0, MAP_W, MAP_H);

  // parks
  [[760, 1170, 110, 70], [1640, 1660, 150, 90], [2200, 1160, 120, 80], [380, 900, 130, 90], [2900, 1450, 160, 110], [1180, 520, 120, 70]].forEach(
    ([x, y, rx, ry]) => {
      g.beginPath();
      g.ellipse(x, y, rx, ry, rnd() * 3, 0, Math.PI * 2);
      g.fillStyle = '#0A2230';
      g.fill();
    }
  );

  // river
  const river = catmullRom([[1180, -100], [1330, 300], [1240, 700], [1390, 1100], [1690, 1420], [1780, 2100]], 30);
  strokeLine(g, river, 120, '#0A1A40');
  strokeLine(g, river, 92, '#0B1F4D');

  // districts: rotated street grids clipped to circles, with scattered city lights
  const district = (cx, cy, rad, deg, gap) => {
    g.save();
    g.beginPath();
    g.arc(cx, cy, rad, 0, Math.PI * 2);
    g.clip();
    g.translate(cx, cy);
    g.rotate((deg * Math.PI) / 180);
    for (let i = -rad; i <= rad; i += gap) {
      const major = Math.round(i / gap) % 4 === 0;
      g.beginPath();
      g.moveTo(i + (rnd() - 0.5) * 6, -rad);
      g.lineTo(i, rad);
      g.moveTo(-rad, i + (rnd() - 0.5) * 6);
      g.lineTo(rad, i);
      g.lineWidth = major ? 5 : 2.4;
      g.strokeStyle = major ? '#22386E' : '#172A58';
      g.stroke();
    }
    g.restore();
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * rad * 0.95;
      g.beginPath();
      g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.5 + rnd() * 2.5, 0, Math.PI * 2);
      g.fillStyle = rnd() > 0.45 ? 'rgba(255, 196, 120, 0.45)' : 'rgba(140, 180, 255, 0.4)';
      g.fill();
    }
  };
  district(600, 1500, 560, 8, 64);
  district(1560, 1420, 600, -18, 72);
  district(1900, 480, 520, 30, 62);
  district(2620, 1220, 560, 12, 70);
  district(860, 700, 520, -6, 66);
  district(2500, 1780, 420, -24, 68);

  // arterial roads and the local streets the cab uses
  strokeLine(g, catmullRom([[0, 980], [700, 1000], [1400, 820], [2200, 1000], [3200, 900]], 20), 7, '#253E75');
  strokeLine(g, catmullRom([[980, 2000], [1100, 1400], [1050, 800], [1200, 0]], 20), 7, '#253E75');
  strokeLine(g, catmullRom([[2100, 2000], [2200, 1500], [2350, 1000], [2500, 400], [2600, 0]], 20), 7, '#253E75');
  strokeLine(g, STREET_IN, 9, '#1F3466');
  strokeLine(g, STREET_OUT, 9, '#1F3466');

  // airport: runways + terminal
  g.save();
  g.translate(2930, 300);
  g.rotate((-28 * Math.PI) / 180);
  [[-520, -120, 1040, 46], [-420, 60, 900, 40]].forEach(([x, y, w, h]) => {
    g.fillStyle = '#0F1C40';
    g.fillRect(x, y, w, h);
    g.setLineDash([26, 22]);
    strokeLine(g, [[x + 20, y + h / 2], [x + w - 20, y + h / 2]], 3, '#2A3D70', 'butt');
    g.setLineDash([]);
  });
  g.restore();
  g.save();
  g.translate(2900, 440);
  g.rotate((-28 * Math.PI) / 180);
  g.fillStyle = '#1A2B56';
  roundRectPath(g, -150, -40, 300, 80, 18);
  g.fill();
  g.restore();

  // NH-48 expressway (over the river = bridge)
  strokeLine(g, HIGHWAY, 26, '#1B2F60');
  strokeLine(g, HIGHWAY, 16, '#24407A');
  g.setLineDash([22, 26]);
  strokeLine(g, HIGHWAY, 2.5, '#4263A8', 'butt');
  g.setLineDash([]);

  // labels
  const label = (text, x, y, deg = 0, size = 26, color = '#5873A6') => {
    g.save();
    g.translate(x, y);
    g.rotate((deg * Math.PI) / 180);
    g.font = `600 ${size}px ${MONO}`;
    g.fillStyle = color;
    setLetterSpacing(g, '6px');
    g.fillText(text, 0, 0);
    g.restore();
  };
  label('SECTOR 24', 300, 1760);
  label('NH-48 EXPRESSWAY', 1560, 1030, -27, 30, '#6F8CC4');
  label('YAMUNA', 1300, 560, 72, 24, '#3F5E9A');
  label('AEROCITY', 2220, 880);
  label('IGI AIRPORT', 2980, 190, -28, 30, '#6F8CC4');
  label('TERMINAL 3', 2950, 540, -28);
  label('CYBER CITY', 780, 620);

  return canvas;
}

/* ------------------------------------------------------------------ */
/* Per-frame drawing                                                   */
/* ------------------------------------------------------------------ */

function traceRoute(g, upTo) {
  const shown = upTo * ROUTE_LENGTH;
  g.beginPath();
  g.moveTo(ROUTE[0][0], ROUTE[0][1]);
  for (let i = 1; i < ROUTE.length; i++) {
    if (CUMULATIVE[i] > shown) {
      const q = pointAt(upTo);
      g.lineTo(q.x, q.y);
      return;
    }
    g.lineTo(ROUTE[i][0], ROUTE[i][1]);
  }
}

function drawCab(g, x, y, angle, scale) {
  g.save();
  g.translate(x, y);
  // soft blue halo (a radial gradient is much cheaper than shadowBlur)
  const halo = g.createRadialGradient(0, 0, 0, 0, 0, 80 * scale);
  halo.addColorStop(0, 'rgba(76, 141, 255, 0.45)');
  halo.addColorStop(1, 'rgba(76, 141, 255, 0)');
  g.fillStyle = halo;
  g.fillRect(-80 * scale, -80 * scale, 160 * scale, 160 * scale);
  g.rotate(angle);
  g.scale(scale, scale);
  // headlight beam
  const beam = g.createLinearGradient(30, 0, 190, 0);
  beam.addColorStop(0, 'rgba(255, 244, 214, 0.55)');
  beam.addColorStop(1, 'rgba(255, 244, 214, 0)');
  g.fillStyle = beam;
  g.beginPath();
  g.moveTo(28, -11);
  g.lineTo(190, -62);
  g.lineTo(190, 62);
  g.lineTo(28, 11);
  g.closePath();
  g.fill();
  // body, roof, glass, lamps (top-down white sedan)
  g.fillStyle = '#F2F5FB';
  roundRectPath(g, -34, -16, 68, 32, 9);
  g.fill();
  g.fillStyle = '#FFFFFF';
  roundRectPath(g, -12, -12, 22, 24, 5);
  g.fill();
  g.fillStyle = '#1B2438';
  g.beginPath();
  g.moveTo(10, -12); g.lineTo(21, -14); g.lineTo(21, 14); g.lineTo(10, 12); g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(-12, -12); g.lineTo(-22, -13); g.lineTo(-22, 13); g.lineTo(-12, 12); g.closePath();
  g.fill();
  g.fillStyle = '#FFF6DE';
  g.fillRect(31, -13, 3, 6);
  g.fillRect(31, 7, 3, 6);
  g.fillStyle = '#FF3B3B';
  g.fillRect(-34, -13, 2.5, 6);
  g.fillRect(-34, 7, 2.5, 6);
  g.restore();
}

/**
 * Draws one frame. `camera` maps map units to canvas CSS px:
 * screen = (map - cam) * zoom + origin. `travelled` is the route fraction already driven.
 */
export function drawMapFrame(g, { base, width, height, dpr, originX, originY, camX, camY, zoom, travelled, car, time, pulses }) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = '#060C1F';
  g.fillRect(0, 0, width, height);
  g.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * (originX - camX * zoom), dpr * (originY - camY * zoom));
  g.drawImage(base, 0, 0, MAP_W, MAP_H);

  g.lineCap = 'round';
  g.lineJoin = 'round';

  // route still to drive: dashed
  traceRoute(g, 1);
  g.setLineDash([18, 16]);
  g.lineWidth = 7;
  g.strokeStyle = 'rgba(76, 141, 255, 0.35)';
  g.stroke();
  g.setLineDash([]);

  // route already driven: glowing (layered strokes instead of shadowBlur)
  if (travelled > 0) {
    traceRoute(g, travelled);
    [[34, 'rgba(47, 123, 255, 0.10)'], [20, 'rgba(47, 123, 255, 0.22)'], [11, '#2F7BFF'], [4, '#BFD6FF']].forEach(([w, c]) => {
      g.lineWidth = w;
      g.strokeStyle = c;
      g.stroke();
    });
  }

  // waypoints
  WAYPOINTS.forEach((w, k) => {
    const q = pointAt(w.r);
    const reached = travelled >= w.r - 0.002;
    if (pulses) {
      const pulse = (time * 0.8 + k * 0.3) % 1;
      g.beginPath();
      g.arc(q.x, q.y, 16 + pulse * 42, 0, Math.PI * 2);
      g.strokeStyle = reached ? `rgba(52, 211, 153, ${0.55 * (1 - pulse)})` : `rgba(76, 141, 255, ${0.5 * (1 - pulse)})`;
      g.lineWidth = 3;
      g.stroke();
    }
    g.beginPath();
    g.arc(q.x, q.y, 13, 0, Math.PI * 2);
    g.fillStyle = '#060C1F';
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = reached ? '#34D399' : '#4C8DFF';
    g.stroke();
    g.font = `700 22px ${MONO}`;
    setLetterSpacing(g, '3px');
    const tw = g.measureText(w.label).width;
    g.fillStyle = 'rgba(6, 12, 31, 0.8)';
    roundRectPath(g, q.x + 26, q.y - 50, tw + 26, 38, 10);
    g.fill();
    g.fillStyle = reached ? '#6EE7B7' : '#9CC0FF';
    g.fillText(w.label, q.x + 39, q.y - 24);
  });

  drawCab(g, car.x, car.y, car.angle, 1.25);
}
