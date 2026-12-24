// Dalongdong Stroll Route (大龍峒 1->12 逛街導覽路線)
// Female protagonist walks continuously through 12 Dalongdong landmarks.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import {
  makeCard,
  boxFold,
  layeredCard,
  fanCard,
  prismFold,
  extrudedLayerStack,
} from 'papercraft/lib/paperkit-3d.js';
import { FLAP_PRESETS } from 'papercraft/lib/paper-sound.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';
import {
  DURATION,
  COLORS,
  STREETS,
  WALK_ROUTE_PTS,
  HERO_SCHEDULE,
  HERO_START,
  STOPS,
} from './dalongdong-walk-data.js';

// ---- 1. Harness Initialization (Female Hero Walking Tour) ------------------------------------------------------------
const H = createHarness({
  ground: COLORS.paper,
  stock: COLORS.stock,
  bounds: { x0: -68, x1: 72, z0: -62, z1: 64 },
  heroHeight: 2.8,
  view: {
    pitch: 44,
    dist: 34,
    fov: 26,
    target: [HERO_START[0], 1.5, HERO_START[1] - 0.8],
    yaw: -8,
    follow: [0, -1.6],
  },
  testView: { dist: 16, target: [-2.5, 1.8, -1.5] },
  walkArea: { x0: -38, x1: 52, z0: -34, z1: 34 },
  camBox: { x0: -32, x1: 44, z0: -26, z1: 26 },
  subject: HERO_START,
  play: true,
  autoOpen: false,
  roam: true,
  crossTurn: 40,
  flapVoicing: FLAP_PRESETS.warm,
  light: {
    keyDir: [-0.75, 0.92, 0.58],
    key: '#FFE2BA',
    keyIntensity: 3.0,
    fill: '#F3E5D0',
    fillIntensity: 0.88,
    sky: '#FFF4E0',
    ground: '#CBBFA9',
    skyIntensity: 0.44,
    leak: COLORS.shadowLeak,
    shadowExtent: 64,
    mapSize: 4096,
    softness: 0.25,
    maxPenumbra: 1.3,
  },
  lens: {
    haze: COLORS.haze,
    hazeStart: 48,
    hazeEnd: 132,
    hazeAmount: 0.22,
    focusBand: 0.36,
    ramp: 0.28,
    maxBlur: 14,
    exposure: 0.85,
    contrast: 1.14,
    saturation: 0.98,
    greenDesat: 0.16,
    vignette: 0.04,
  },
});

const { flags } = H;
const D = P2.draw2;

// ---- 2. Ground Sheet: Paper Fibers, Map Fold Creases, Widened Streets & Numbered Walking Route ---------------------
const chongqingLine = P2.pathLine(STREETS.chongqing.ctrl, { step: 0.5 });
const hamiLine = P2.pathLine(STREETS.hami.ctrl, { step: 0.45 });
const dalongLine = P2.pathLine(STREETS.dalong.ctrl, { step: 0.45 });
const kulunLine = P2.pathLine(STREETS.kulun.ctrl, { step: 0.5 });
const yumenLine = P2.pathLine(STREETS.yumen.ctrl, { step: 0.5 });
const routeLine = P2.pathLine(WALK_ROUTE_PTS, { step: 0.72 });
const secondaryLines = STREETS.secondary.map((s) => ({
  width: s.width,
  line: P2.pathLine(s.ctrl, { step: 0.6 }),
}));

H.printGround(({ g, ppu, X, Z, rnd: grnd, washes, torn, bandOf, line, drifts, water }) => {
  washes([COLORS.washWarm, COLORS.washWarm, COLORS.washCool, '#EFE7D8']);

  // Paper map fold creases
  const drawCrease = (x0, z0, x1, z1, isVert) => {
    const px0 = X(x0), pz0 = Z(z0), px1 = X(x1), pz1 = Z(z1);
    const band = 0.65 * ppu;
    const gr = isVert
      ? g.createLinearGradient(px0 - band, 0, px0 + band, 0)
      : g.createLinearGradient(0, pz0 - band, 0, pz0 + band);
    gr.addColorStop(0, 'rgba(140, 130, 117, 0)');
    gr.addColorStop(0.46, 'rgba(140, 130, 117, 0.13)');
    gr.addColorStop(0.5, 'rgba(255, 252, 244, 0.55)');
    gr.addColorStop(0.54, 'rgba(140, 130, 117, 0.08)');
    gr.addColorStop(1, 'rgba(140, 130, 117, 0)');
    g.save();
    g.strokeStyle = gr;
    g.lineWidth = band * 2;
    g.beginPath();
    g.moveTo(px0, pz0);
    g.lineTo(px1, pz1);
    g.stroke();
    g.restore();
  };
  for (const cx of [-16.5, -8.5, 2.6, 13.5, 24.5, 36.0]) drawCrease(cx, -60, cx, 60, true);
  for (const cz of [-9.4, 1.5, 10.6]) drawCrease(-64, cz, 68, cz, false);

  // Secondary lanes
  g.save();
  g.setLineDash([0.55 * ppu, 0.4 * ppu]);
  for (const sec of secondaryLines) {
    line(sec.line.pts, sec.width, P2.rgba(COLORS.roadFill, 0.72));
    line(sec.line.pts, 0.09, P2.rgba(COLORS.street, 0.48));
  }
  g.restore();

  // Primary widened corridors
  const roadRibbons = [
    [chongqingLine.pts, STREETS.chongqing.halfWidth],
    [hamiLine.pts, STREETS.hami.halfWidth],
    [dalongLine.pts, STREETS.dalong.halfWidth],
    [kulunLine.pts, STREETS.kulun.halfWidth],
    [yumenLine.pts, STREETS.yumen.halfWidth],
  ];
  for (const [pts, hw] of roadRibbons) {
    torn(bandOf(pts, hw + 0.18), COLORS.roadEdge, 'rgba(255,250,242,0.7)');
  }
  for (const [pts, hw] of roadRibbons) {
    torn(bandOf(pts, hw), COLORS.roadFill, 'rgba(255,250,242,0.45)');
  }

  // Street fold edges (#8C8275)
  const drawStreetEdges = (pts, hw) => {
    const leftPts = [];
    const rightPts = [];
    pts.forEach(([x, z], i) => {
      const [ax, az] = pts[Math.max(0, i - 1)];
      const [bx, bz] = pts[Math.min(pts.length - 1, i + 1)];
      const tx = bx - ax;
      const tz = bz - az;
      const n = Math.hypot(tx, tz) || 1;
      leftPts.push([x - (tz / n) * hw, z + (tx / n) * hw]);
      rightPts.push([x + (tz / n) * hw, z - (tx / n) * hw]);
    });
    line(leftPts, 0.1, P2.rgba(COLORS.street, 0.85));
    line(rightPts, 0.1, P2.rgba(COLORS.street, 0.85));
    g.save();
    g.setLineDash([0.75 * ppu, 0.55 * ppu]);
    line(pts, 0.085, P2.rgba(COLORS.street, 0.68));
    g.restore();
  };
  for (const [pts, hw] of roadRibbons) {
    drawStreetEdges(pts, hw - 0.12);
  }

  // Blue dotted Google Maps walking tour path along the street surface
  g.save();
  for (let i = 0; i < routeLine.pts.length; i++) {
    const [rx, rz] = routeLine.pts[i];
    g.fillStyle = P2.rgba(COLORS.cream, 0.92);
    g.beginPath();
    g.arc(X(rx), Z(rz), 0.19 * ppu, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = P2.rgba(COLORS.routeBlue, 0.88);
    g.beginPath();
    g.arc(X(rx), Z(rz), 0.13 * ppu, 0, Math.PI * 2);
    g.fill();
  }
  const [ex, ez] = WALK_ROUTE_PTS[WALK_ROUTE_PTS.length - 1];
  g.fillStyle = P2.rgba(COLORS.confucius, 0.92);
  g.beginPath();
  g.arc(X(ex), Z(ez), 0.27 * ppu, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = COLORS.cream;
  g.beginPath();
  g.arc(X(ex), Z(ez), 0.11 * ppu, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // Landmark foundations & site details
  const rectPad = (cx, cz, w, d, fill, border, lineW = 0.08) => {
    g.save();
    g.fillStyle = fill;
    g.fillRect(X(cx - w / 2), Z(cz - d / 2), w * ppu, d * ppu);
    if (border) {
      g.strokeStyle = border;
      g.lineWidth = lineW * ppu;
      g.strokeRect(X(cx - w / 2), Z(cz - d / 2), w * ppu, d * ppu);
    }
    g.restore();
  };

  // (1) Dalong Market
  rectPad(-11.8, -11.5, 5.4, 3.8, P2.rgba('#DCE4DF', 0.85), P2.rgba(COLORS.market, 0.7), 0.09);

  // (2) Red House Period Museum courtyard
  rectPad(-11.0, -6.2, 3.6, 2.8, P2.rgba('#EFE0DC', 0.9), P2.rgba(COLORS.redHouse, 0.75), 0.08);

  // (3) Baoan Temple courtyard
  rectPad(-2.5, -3.2, 6.8, 5.4, P2.rgba('#E6DCCB', 0.92), P2.rgba(COLORS.baoan, 0.85), 0.1);
  rectPad(-2.5, -1.1, 4.8, 1.6, P2.rgba('#EFE5D2', 0.95), P2.rgba(COLORS.baoan, 0.75), 0.07);
  rectPad(-2.5, -2.2, 0.9, 3.8, P2.rgba(COLORS.baoan, 0.25), P2.rgba(COLORS.street, 0.65), 0.05);

  // (4) Baoan Lin-Sheng Garden courtyard
  rectPad(-2.5, 5.2, 4.8, 3.6, P2.rgba('#E4E8DF', 0.9), P2.rgba(COLORS.linSheng, 0.75), 0.09);

  // (5) Dalong Night Market ground apron along south Dalong St.
  rectPad(2.6, 14.5, 6.4, 4.6, P2.rgba('#DFD3C5', 0.88), P2.rgba(COLORS.nightNeon, 0.7), 0.09);

  // (7) Taipei Confucius Temple courtyard & crescent pond (泮池)
  rectPad(8.6, 6.2, 6.2, 5.6, P2.rgba('#EEDBD4', 0.9), P2.rgba(COLORS.confucius, 0.8), 0.1);
  const panPts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 23) * Math.PI;
    return [8.6 + Math.cos(a) * 1.45, 7.9 - Math.sin(a) * 0.62];
  });
  water(panPts, {
    colors: ['#739490', '#587874'],
    rim: '#E7DFD1',
    edge: 'cut',
    marks: 'ripples',
    density: 0.9,
  });

  // (8) 44-Kan Historic Site corner stone apron
  rectPad(4.8, 2.0, 2.6, 1.8, P2.rgba('#EADBC8', 0.9), P2.rgba(COLORS.shophouse, 0.7), 0.08);

  // (9) Shuren Academy courtyard
  rectPad(8.2, -4.4, 3.8, 3.2, P2.rgba('#EFE2D5', 0.9), P2.rgba(COLORS.shuren, 0.75), 0.08);

  // (10) Dalong Elementary School courtyard & red-green running track
  rectPad(13.5, -4.5, 6.2, 4.4, P2.rgba('#E8E4DC', 0.9), P2.rgba(COLORS.school, 0.72), 0.09);

  // (11) Linji Huguo Zen Temple courtyard
  rectPad(21.2, 8.2, 4.8, 4.6, P2.rgba('#E6E2D8', 0.92), P2.rgba(COLORS.linji, 0.78), 0.09);

  // (12) Taipei Expo Park Yuanshan plaza & flowerbeds (2x scale)
  rectPad(32.2, 5.8, 12.8, 13.6, P2.rgba('#DFEBDC', 0.9), P2.rgba(COLORS.expo, 0.78), 0.12);
  rectPad(32.2, 9.8, 9.2, 2.8, P2.rgba('#F2D5D0', 0.88), P2.rgba(COLORS.redHouse, 0.6), 0.08);
  rectPad(32.2, 1.8, 9.2, 2.8, P2.rgba('#F5E6B8', 0.88), P2.rgba(COLORS.baoan, 0.6), 0.08);
  rectPad(32.2, 5.8, 9.6, 3.6, P2.rgba('#EBF3E8', 0.92), P2.rgba(COLORS.expo, 0.55), 0.07);
  g.save();
  const tx = X(14.2), tz = Z(-3.55), rx = 1.85 * ppu, rz = 0.9 * ppu;
  g.fillStyle = P2.rgba(COLORS.school, 0.72);
  g.beginPath();
  g.ellipse(tx, tz, rx, rz, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = P2.rgba(COLORS.cream, 0.92);
  g.lineWidth = 0.045 * ppu;
  g.stroke();
  g.beginPath();
  g.ellipse(tx, tz, rx * 0.84, rz * 0.80, 0, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = P2.rgba(COLORS.jadeGreen, 0.78);
  g.beginPath();
  g.ellipse(tx, tz, rx * 0.70, rz * 0.62, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = P2.rgba(COLORS.cream, 0.88);
  g.stroke();
  g.restore();

  drifts((x, y) => {
    g.fillStyle = grnd() < 0.5 ? 'rgba(140,130,117,0.16)' : 'rgba(255,250,238,0.45)';
    g.beginPath();
    g.arc(x, y, 0.9 + grnd() * 1.1, 0, 7);
    g.fill();
  }, { n: 3500, inside: 0.45, outside: 0.02 });
});

// ---- 3. Shared Painting & Composition Helpers ------------------------------------------------------------------------
function composeFollow(root, children) {
  const baseFollow = root.userData.follow;
  root.userData.follow = (p) => {
    baseFollow?.(p);
    for (const c of children) c.userData.follow?.(p);
  };
  root.userData.follow(1);
}

const makeShingleRoofPaint = (baseColor, ridgeColor = COLORS.goldLight, rows = 5, eaveTrim = null) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(baseColor, 0.14), P2.shade(baseColor, -0.18), 0.1);
  P.felt(0.5);
  P2.scallopTiles(P, box, { color: baseColor, rows });
  if (eaveTrim) {
    P.layer((g) => {
      g.fillRect(box.x0 - 0.1, box.y0 - 0.02, box.w + 0.2, box.h * 0.12);
    }, eaveTrim, { lip: 0.7, shade: 0.35, depth: 0.7 });
  }
  P.layer((g) => {
    g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.13, box.w + 0.2, box.h * 0.15);
  }, ridgeColor, { lip: 0.9, shade: 0.4, depth: 0.8 });
  P.innerShade(COLORS.ink, { alpha: 0.25, blurPx: 8 });
};

const makeBrickWallPaint = (brickHex, { arches = 2, trimHex = COLORS.cream } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(brickHex, 0.09), P2.shade(brickHex, -0.14), 0.2);
  P.felt(0.5);
  P.marks('brick', { color: P2.shade(brickHex, -0.45), alpha: 0.45, size: 0.08 });
  P.layer((g) => {
    g.fillRect(box.x0 - 0.1, box.y0, box.w + 0.2, box.h * 0.12);
    g.fillRect(box.x0 - 0.1, box.y1 - box.h * 0.1, box.w + 0.2, box.h * 0.12);
  }, trimHex, { lip: 0.6, depth: 0.65 });
  if (arches > 0) {
    P.layer((g) => {
      const span = box.w / (arches + 0.6);
      const aw = span * 0.54;
      const ah = box.h * 0.46;
      for (let i = 0; i < arches; i++) {
        const cx = box.x0 + box.w * ((i + 0.8) / (arches + 0.6));
        g.beginPath();
        g.moveTo(cx - aw / 2, box.y0 + box.h * 0.12);
        g.lineTo(cx - aw / 2, box.y0 + ah * 0.7);
        g.arc(cx, box.y0 + ah * 0.7, aw / 2, Math.PI, 0, true);
        g.lineTo(cx + aw / 2, box.y0 + box.h * 0.12);
        g.closePath();
        g.fill();
      }
    }, P2.shade(brickHex, -0.48), { lip: 0.7, shade: 0.6, depth: 0.8 });
  }
  P.innerShade(COLORS.ink, { alpha: 0.28, blurPx: 8 });
};

function addSwallowtailRidge(house, { w, crestH = 0.55, roofColor, ornamentColor, spireColor = null, seed = 1, x = 0, z = 0 }) {
  const hw = w * 0.52;
  const ridgePts = [
    [-hw, 0],
    [hw, 0],
    [hw * 1.12, crestH * 0.88],
    [hw * 0.82, crestH * 0.56],
    [0, crestH * 0.7],
    [-hw * 0.82, crestH * 0.56],
    [-hw * 1.12, crestH * 0.88],
  ];
  const card = makeCard(ridgePts, {
    paper: H.paper,
    thickness: 0.07,
    edgeWidth: 0.05,
    pxPerUnit: 56,
    seed,
    back: 'mirror',
    folds: ['bottom'],
    paint: (P) => {
      P.gradient(P2.shade(roofColor, 0.1), P2.shade(roofColor, -0.15), 0);
      P.layer((g) => {
        D.ell(g, 0, crestH * 0.72, w * 0.05, crestH * 0.22);
        D.ell(g, -w * 0.15, crestH * 0.62, w * 0.09, crestH * 0.14, 0.2);
        D.ell(g, w * 0.15, crestH * 0.62, w * 0.09, crestH * 0.14, -0.2);
        D.rect(g, -hw * 0.74, crestH * 0.28, hw * 1.48, crestH * 0.12, 0.03);
      }, ornamentColor, { lip: 0.9, shade: 0.3, depth: 0.9 });
      if (spireColor) {
        P.layer((g) => {
          D.rect(g, -w * 0.025, crestH * 0.45, w * 0.05, crestH * 0.52, 0.02);
          D.rect(g, -w * 0.28, crestH * 0.5, w * 0.035, crestH * 0.36, 0.02);
          D.rect(g, w * 0.245, crestH * 0.5, w * 0.035, crestH * 0.36, 0.02);
        }, spireColor, { lip: 0.85, depth: 0.85 });
      }
      P.innerShade(COLORS.ink, { alpha: 0.22, blurPx: 5 });
    },
  });
  card.position.set(x, -0.06, z);
  house.userData.ridge.add(card);
  return card;
}

function makeBanyanTree(h = 2.6, w = 2.2, leafColor = COLORS.foliageA, seed = 10) {
  const pts = P2.roughen(
    P2.shape.radial(P2.rng(seed), { cx: 0, cy: h * 0.62, rx: w * 0.5, ry: h * 0.38, lobes: 7, depth: 0.16, stalk: { w: w * 0.18, base: 0 } }),
    P2.rng(seed + 1),
    { amp: 0.04 }
  );
  const paint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(leafColor, 0.14), P2.shade(leafColor, -0.16), 0.3);
    P.felt(0.6);
    P.layer((g) => {
      D.rect(g, -w * 0.08, 0, w * 0.16, h * 0.38, 0.03);
    }, COLORS.wood, { lip: 0.5, depth: 0.7 });
    P.layer((g) => {
      for (const [lx, ly, r] of [[-w * 0.22, h * 0.58, w * 0.2], [w * 0.2, h * 0.64, w * 0.18], [0, h * 0.76, w * 0.22]]) {
        D.ell(g, lx, ly, r, r * 0.78);
      }
    }, P2.shade(leafColor, 0.18), { lip: 0.85, depth: 0.85 });
    P.marks('leaf', { color: P2.shade(leafColor, -0.3), alpha: 0.45, size: 0.09, region: { ...box, y0: box.y0 + box.h * 0.35 } });
    P.innerShade(COLORS.ink, { alpha: 0.26, blurPx: 7 });
  };
  return [pts, paint];
}

// ---- 4. Female Heroine 3D Paper Model (Photo-matched, Zero cardClips!) -----------------------------------------------
function buildFemaleHeroDoll() {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);

  const PROFILE = -Math.PI / 2; // profile card +x faces forward (+z)
  const T = 0.045;
  const GAP = 0.03;
  const SIDE = 0.012;

  const card = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = 0, parent = body, back = 'mirror', name = '', cut = null } = {}) => {
    const m = makeCard(pts, {
      paint,
      paper: H.paper,
      thickness: T,
      edgeWidth: 0.035,
      pxPerUnit: 64,
      seed,
      back,
      folds: [],
      geomPts: cut,
    });
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.name = name;
    parent.add(m);
    return m;
  };

  const ext = ([pts]) =>
    pts.reduce(
      (e, [x, y]) => ({ x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y0: Math.min(e.y0, y), y1: Math.max(e.y1, y) }),
      { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity }
    );

  const behind = (piece, z0) => z0 - T / 2 - GAP - ext(piece).x1;
  const band = (pts, lo, hi, k = 1) =>
    [[lo, 1], [hi, -1]].reduce((poly, [v, s]) => {
      const out = [];
      const ok = (p) => s * (p[k] - v) >= 0;
      poly.forEach((a, i) => {
        const b = poly[(i + 1) % poly.length];
        if (ok(a)) out.push(a);
        if (ok(a) !== ok(b)) {
          const t = (v - a[k]) / (b[k] - a[k]);
          out.push(k ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t]);
        }
      });
      return out;
    }, pts);

  const plain = (c) => (P) => {
    P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5);
    P.felt();
    P.innerShade(P2.shade(c, -0.5), { alpha: 0.25, blurPx: 8 });
  };

  // Layers front-to-back: hairCap (0.14), face (0.08), torso/arms (0), wide legs (-0.15)
  const Z = { hairCap: 0.14, face: 0.08, torso: 0, legs: -0.15 };

  // 1. Torso: cream open overshirt over light ivory tee + brown belt + high-waist olive band
  const shirtFront = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroShirt);
    D.rect(gg, -0.32, 0.14, 0.64, 0.94, 0.16);
    // Ivory inner tee down center opening
    gg.fillStyle = ink(COLORS.heroTee, 'print');
    D.rect(gg, -0.11, 0.22, 0.22, 0.84, 0.04);
    // Shirt collar lapels
    gg.fillStyle = ink(COLORS.heroShirtSide, 'print');
    D.poly(gg, [[-0.22, 1.08], [-0.07, 1.08], [-0.11, 0.88]]);
    D.poly(gg, [[0.22, 1.08], [0.07, 1.08], [0.11, 0.88]]);
    // High-waisted olive trouser top & brown belt
    gg.fillStyle = ink(COLORS.heroPants);
    D.rect(gg, -0.29, 0, 0.58, 0.26, 0.04);
    gg.fillStyle = ink(COLORS.heroBelt, 'print');
    D.rect(gg, -0.29, 0.19, 0.58, 0.06, 0.02);
    gg.fillStyle = ink(COLORS.goldLight, 'print');
    D.rect(gg, -0.04, 0.195, 0.08, 0.05, 0.01);
  }, { w: 0.72, h: 1.12, name: 'torso' });
  const torsoY = 0.86;
  const tx = ext(shirtFront);
  const torsoTop = torsoY + tx.y1;
  card(shirtFront, 701, { y: torsoY, z: Z.torso, back: plain(COLORS.heroShirtSide), name: 'torso' });

  const shirtSidePiece = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroShirtSide);
    D.rect(gg, -0.2, 0.14, 0.4, 0.92, 0.12);
    gg.fillStyle = ink(COLORS.heroPantsSide);
    D.rect(gg, -0.19, 0, 0.38, 0.25, 0.03);
    gg.fillStyle = ink(COLORS.heroBelt, 'print');
    D.rect(gg, -0.19, 0.19, 0.38, 0.055, 0.01);
  }, { w: 0.46, h: 1.1, name: 'torso side' });
  const TORSO_D = 0.28;
  const torsoSideZ = behind(shirtSidePiece, Z.torso);
  const torsoBack = Z.torso - T / 2 - GAP - TORSO_D;
  card(shirtSidePiece, 702, {
    y: torsoY,
    z: torsoSideZ,
    ry: PROFILE,
    name: 'torso side',
    cut: band(shirtSidePiece[0], torsoBack - torsoSideZ, 9, 0),
  });

  // 2. Wide-leg olive trousers + white sneakers on independent hip pivots (scissor-clean)
  const legFront = (i) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroPants);
    D.poly(gg, [[-0.12, 0.15], [0.12, 0.15], [0.1, 0.92], [-0.1, 0.92]]);
    gg.fillStyle = ink(COLORS.heroPantsSide, 'print');
    D.rect(gg, -0.015, 0.18, 0.03, 0.72); // trouser front pleat line
    gg.fillStyle = ink(COLORS.heroShoe);
    D.rect(gg, -0.1, 0, 0.2, 0.17, 0.05);
  }, { w: 0.28, h: 0.96, name: `leg ${i}` });

  const legSide = (i) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroPantsSide);
    D.poly(gg, [[-0.11, 0.15], [0.11, 0.15], [0.09, 0.92], [-0.09, 0.92]]);
    gg.fillStyle = ink(COLORS.heroShoe);
    D.rect(gg, -0.09, 0, 0.26, 0.17, 0.06);
  }, { w: 0.4, h: 0.96, name: `leg ${i} side` });

  const hipX = ext(legFront(0)).x1 + T / 2 + SIDE;
  const legs = [-hipX, hipX].map((x, i) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.92, Z.legs);
    body.add(hip);
    const side = legSide(i);
    card(legFront(i), 710 + i, { y: -0.92, parent: hip, name: `leg ${i}` });
    card(side, 720 + i, { y: -0.92, z: behind(side, 0), ry: PROFILE, parent: hip, name: `leg ${i} side` });
    return hip;
  });

  // 3. Head & wavy dark brown chin-length bob
  const headY = 1.94;
  const hairCapY = 2.45;
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroHair);
    D.ell(gg, 0, 0.36, 0.4, 0.36); // bob silhouette behind cheeks
    gg.fillStyle = ink(COLORS.heroSkin);
    D.ell(gg, 0, 0.35, 0.29, 0.32);
    // Softly parted wavy bangs & eyes/lips
    gg.fillStyle = ink(COLORS.heroHair, 'print');
    D.poly(gg, [[-0.31, 0.48], [-0.04, 0.66], [0, 0.54], [0.04, 0.66], [0.31, 0.48], [0.24, 0.64], [-0.24, 0.64]]);
    gg.fillStyle = ink('#2C1C14', 'print');
    D.ell(gg, -0.11, 0.35, 0.036, 0.045);
    D.ell(gg, 0.11, 0.35, 0.036, 0.045);
    gg.fillStyle = ink('#C97E6B', 'print');
    D.rect(gg, -0.05, 0.19, 0.1, 0.025, 0.01);
  }, { w: 0.84, h: 0.76, name: 'face' });
  card(face, 704, { y: headY, z: Z.face, back: plain(COLORS.heroHair), name: 'face' });

  const headSide = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroSkinShade);
    D.ell(gg, 0.02, 0.36, 0.28, 0.32);
    gg.fillStyle = ink(COLORS.heroHairShade);
    D.ell(gg, -0.14, 0.39, 0.22, 0.33);
    gg.fillStyle = ink('#2C1C14', 'print');
    D.ell(gg, 0.19, 0.35, 0.028, 0.04);
  }, { w: 0.74, h: 0.76, name: 'head side' });
  const headSideZ = behind(headSide, Z.face);
  card(headSide, 705, {
    y: headY,
    z: headSideZ,
    ry: PROFILE,
    name: 'head side',
    cut: band(headSide[0], torsoTop + GAP - headY, hairCapY - GAP - headY),
  });

  // Top bob crown hair wave layer (replaces hat layer safely above eyes)
  const hairCrown = (c) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(c);
    D.ell(gg, 0, 0.14, 0.36, 0.2);
    gg.fillStyle = ink(P2.shade(c, 0.14), 'print');
    D.ell(gg, -0.08, 0.2, 0.16, 0.07, -0.2);
  }, { w: 0.78, h: 0.38, name: 'hair crown' });
  card(hairCrown(COLORS.heroHair), 706, { y: hairCapY, z: Z.hairCap, name: 'hair crown' });
  const hairCrownSide = hairCrown(COLORS.heroHairShade);
  card(hairCrownSide, 707, { y: hairCapY, z: behind(hairCrownSide, Z.face), ry: PROFILE, name: 'hair crown side' });

  // 4. Arms with rolled-up cream cuffs + Brown leather shoulder tote bag on outer left shoulder (zero clip)
  const armArt = (c, name) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(c);
    D.rect(gg, -0.085, 0.26, 0.17, 0.46, 0.07); // 3/4 rolled sleeve
    gg.fillStyle = ink(COLORS.heroSkin);
    D.rect(gg, -0.065, 0.05, 0.13, 0.23, 0.05); // forearm + hand
    gg.fillStyle = ink(COLORS.heroBelt, 'print');
    D.rect(gg, -0.07, 0.11, 0.14, 0.035, 0.01); // wristwatch band
  }, { w: 0.24, h: 0.78, name });

  const shoulderX = tx.x1 + ext(armArt(COLORS.heroShirt, 'arm')).x1 + SIDE;
  const arms = [-shoulderX, shoulderX].map((x, i) => {
    const sh = new THREE.Group();
    sh.position.set(x, 1.88, Z.torso);
    body.add(sh);
    const side = armArt(COLORS.heroShirtSide, `arm ${i} side`);
    card(armArt(COLORS.heroShirt, `arm ${i}`), 730 + i, { y: -0.72, parent: sh, name: `arm ${i}` });
    card(side, 740 + i, { y: -0.72, z: behind(side, 0), ry: PROFILE, parent: sh, name: `arm ${i} side` });
    return sh;
  });

  // Shoulder leather tote bag mounted cleanly just outside right/left arm plane on torso side
  const bagPiece = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(COLORS.heroBag);
    D.rect(gg, -0.17, 0, 0.34, 0.38, 0.06); // tote body
    gg.fillStyle = ink(COLORS.heroBagShade, 'print');
    D.rect(gg, -0.14, 0.28, 0.28, 0.06, 0.02);
    gg.fillStyle = ink(COLORS.heroBag);
    D.rect(gg, -0.04, 0.36, 0.08, 0.44, 0.02); // strap rising to shoulder
  }, { w: 0.42, h: 0.84, name: 'shoulder tote' });
  const bagX = -(shoulderX + ext(armArt(COLORS.heroShirt, 'a')).x1 + GAP + T / 2);
  card(bagPiece, 750, {
    x: bagX,
    y: 0.98,
    z: Z.torso,
    ry: PROFILE,
    back: plain(COLORS.heroBagShade),
    name: 'shoulder tote',
  });

  // Natural walking stride matched to step length
  const legLen = 0.92;
  const stepLen = 0.96;
  const R = stepLen / (2 * legLen);
  const legCurve = (ph, gait) => {
    const u = (ph / Math.PI) % 2;
    const A = gait * R;
    if (u >= 1) return A * (3 - 2 * u);
    const e = u * u * (3 - 2 * u);
    return A * (2 * e - 1);
  };
  g.userData.stride = (walked, gait) => {
    const ph = (walked / stepLen) * Math.PI;
    const l0 = legCurve(ph, gait);
    const l1 = legCurve(ph + Math.PI, gait);
    legs[0].rotation.x = -l0;
    legs[1].rotation.x = -l1;
    arms[0].rotation.x = l0 * 0.5;
    arms[1].rotation.x = l1 * 0.68;
    body.position.y = Math.abs(Math.sin(ph)) * 0.04 * gait;
  };

  return g;
}

// ---- 5. Landmarks (1..12 Matching Dalongdong Smart Tour Map) ---------------------------------------------------------
const stopById = (id) => STOPS.find((s) => s.id === id);
const CUE_HANDLES = {
  trees: [],
  market: [],
  redHouse: [],
  baoan: [],
  linSheng: [],
  nightMarket: [],
  confucius: [],
  fortyFourKan: [],
  shuren: [],
  school: [],
  linji: [],
  expo: [],
};
const LIFE_ANCHORS = { incense: [], nightSteam: [] };

// 1. 大龍市場 (Twin residential towers + 3F concrete market podium + green awnings)
function buildDalongMarket() {
  const [mx, , mz] = stopById('market').pos;
  const opts = H.cardOpts(mx, mz);

  const podium = boxFold({
    w: 4.5,
    d: 2.0,
    wallH: 1.48,
    roofH: 0.18,
    overhang: 0.12,
    paper: H.paper,
    seed: 101,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.marketBeige, COLORS.marketTaupe, 0);
        P.felt(0.45);
        P.layer((g) => {
          D.rect(g, -box.w * 0.44, box.y0, box.w * 0.88, box.h * 0.34, 0.02);
          for (let i = 0; i < 8; i++) {
            const wx = box.x0 + box.w * (0.08 + i * 0.11);
            D.rect(g, wx, box.y0 + box.h * 0.45, box.w * 0.065, box.h * 0.38, 0.02);
          }
        }, '#3E362E', { lip: 0.7, depth: 0.75 });
        P.layer((g) => {
          D.rect(g, -box.w * 0.42, box.y0 + box.h * 0.33, box.w * 0.84, box.h * 0.09, 0.02);
        }, COLORS.market, { lip: 0.8, depth: 0.8 });
        P.innerShade(COLORS.ink, { alpha: 0.25, blurPx: 7 });
      },
      gable: (P) => {
        P.gradient(COLORS.marketTaupe, P2.shade(COLORS.marketTaupe, -0.15), 0.2);
        P.marks('panel', { color: '#453D34', alpha: 0.35, size: 0.16 });
      },
      roof: (P) => P.fill(COLORS.stone),
    },
  });
  CUE_HANDLES.market.push(H.popup(null, null, { node: podium, height: 1.7, x: mx, z: mz + 0.15, order: 1.4 }));

  const makeTowerPaint = (P) => {
    const { box } = P;
    P.gradient('#D8C8B2', COLORS.marketBeige, 0);
    P.felt(0.4);
    P.layer((g) => g.fillRect(box.x0 - 0.05, box.y0, box.w + 0.1, box.h * 0.28), COLORS.shophouse, { lip: 0.5, depth: 0.6 });
    P.layer((g) => D.rect(g, -box.w * 0.16, box.y0, box.w * 0.32, box.h * 0.92), '#483E35', { lip: 0.7, depth: 0.8 });
    P.marks('stripe', { color: COLORS.cream, alpha: 0.75, size: 0.12 });
    P.marks('window', { color: '#423930', alpha: 0.78, size: 0.14 });
    P.innerShade(COLORS.ink, { alpha: 0.26, blurPx: 7 });
  };
  for (const [dx, sd] of [[-1.12, 111], [1.12, 115]]) {
    const tower = boxFold({
      w: 1.85,
      d: 1.3,
      wallH: 2.65,
      roofH: 0.2,
      overhang: 0.05,
      paper: H.paper,
      seed: sd,
      print: opts,
      paints: { front: makeTowerPaint, gable: makeTowerPaint, roof: (P) => P.fill(COLORS.stoneDark) },
    });
    CUE_HANDLES.market.push(H.popup(null, null, { node: tower, height: 2.9, x: mx + dx, z: mz - 1.1, order: 1.6 }));
  }

  const awningPaint = (P) => {
    const { box } = P;
    P.gradient(COLORS.market, P2.shade(COLORS.market, -0.18), 0);
    P.marks('stripe', { color: COLORS.cream, alpha: 0.88, size: 0.14 });
    P.layer((g) => {
      for (let i = 0; i < 6; i++) D.ell(g, box.x0 + box.w * ((i + 0.5) / 6), box.y0 + box.h * 0.14, box.w * 0.09, box.h * 0.14);
    }, COLORS.jadeGreen, { rim: 0.8, lip: 0.7, depth: 0.75 });
  };
  for (const dx of [-1.25, 0.2, 1.55]) {
    const aw = fanCard(P2.shape.roundedRect(1.25, 0.74, 0.05), {
      paint: awningPaint,
      paper: H.paper,
      seed: 120 + Math.round(dx * 10),
      rear: { scale: 1.04, shift: 0.07, dz: -0.12, tone: 0.86 },
      ...opts,
    });
    CUE_HANDLES.market.push(H.popup(null, null, { node: aw, height: 0.8, x: mx + dx, z: mz + 1.25, rest: 0.26, order: 1.1 }));
  }
}

// 2. 臺北大龍峒保安宮
function buildBaoanTemple() {
  const [bx, , bz] = stopById('baoanTemple').pos;
  const opts = H.cardOpts(bx, bz);

  const plinthShape = [[-2.2, 0], [2.2, 0], [2.2, 0.42], [1.45, 0.42], [1.2, 0.7], [-1.2, 0.7], [-1.45, 0.42], [-2.2, 0.42]];
  const plinth = extrudedLayerStack(plinthShape, {
    paper: H.paper,
    seed: 301,
    layers: [
      { depth: 0.12, color: COLORS.stoneDark, z: 0 },
      { depth: 0.12, color: COLORS.stone, z: 0.16, scale: 0.96 },
      { depth: 0.1, color: COLORS.baoan, z: 0.3, scale: 0.9 },
    ],
  });
  CUE_HANDLES.baoan.push(H.popup(null, null, { node: plinth, height: 0.72, x: bx, z: bz + 1.5, order: 2.8 }));

  const frontHall = boxFold({
    w: 3.5,
    d: 1.45,
    wallH: 1.8,
    roofH: 1.2,
    overhang: 0.24,
    paper: H.paper,
    seed: 311,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.confucius, P2.shade(COLORS.confucius, -0.22), 0);
        P.felt(0.5);
        P.layer((g) => {
          D.rect(g, -box.w * 0.45, box.y0, box.w * 0.9, box.h * 0.14);
          for (const px of [-0.36, -0.15, 0.15, 0.36]) D.rect(g, box.w * px - 0.055, box.y0 + box.h * 0.14, 0.11, box.h * 0.7);
        }, COLORS.stone, { lip: 0.8, depth: 0.8 });
        P.layer((g) => D.rect(g, -box.w * 0.46, box.y0 + box.h * 0.74, box.w * 0.92, box.h * 0.14), COLORS.baoan, { lip: 0.85, depth: 0.85 });
        P.layer((g) => {
          D.rect(g, -box.w * 0.12, box.y0 + box.h * 0.14, box.w * 0.24, box.h * 0.56, 0.03);
        }, '#3E1A14', { lip: 0.7, depth: 0.7 });
        P.innerShade(COLORS.ink, { alpha: 0.25, blurPx: 8 });
      },
      gable: (P) => P.fill(COLORS.plaster),
      roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.goldLight, 5, COLORS.jadeGreen),
    },
  });
  addSwallowtailRidge(frontHall, { w: 3.8, crestH: 0.6, roofColor: COLORS.terracotta, ornamentColor: COLORS.goldLight, spireColor: COLORS.baoan, seed: 315 });
  CUE_HANDLES.baoan.push(H.popup(null, null, { node: frontHall, height: 3.1, x: bx, z: bz + 0.9, order: 3.1 }));

  const mainHall = boxFold({
    w: 4.1,
    d: 2.05,
    wallH: 2.6,
    roofH: 1.58,
    overhang: 0.3,
    paper: H.paper,
    seed: 321,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient('#6D261C', '#3F140E', 0);
        P.felt(0.5);
        P.layer((g) => {
          D.rect(g, -box.w * 0.46, box.y0, box.w * 0.92, box.h * 0.14);
          for (const px of [-0.38, -0.18, 0.18, 0.38]) D.rect(g, box.w * px - 0.06, box.y0 + box.h * 0.13, 0.12, box.h * 0.72);
        }, COLORS.stone, { lip: 0.85, depth: 0.85 });
        P.layer((g) => D.rect(g, -box.w * 0.48, box.y0 + box.h * 0.68, box.w * 0.96, box.h * 0.16), COLORS.baoan, { lip: 0.9, depth: 0.9 });
        P.glow((gg) => gg.fillRect(-box.w * 0.11, box.y0 + box.h * 0.2, box.w * 0.22, box.h * 0.34));
        P.innerShade(COLORS.ink, { alpha: 0.28, blurPx: 9 });
      },
      gable: (P) => P.fill(COLORS.plaster),
      roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.goldLight, 6, COLORS.jadeGreen),
    },
  });
  const upperRoof = boxFold({
    w: 2.65,
    d: 1.15,
    wallH: 0.66,
    roofH: 0.92,
    overhang: 0.22,
    paper: H.paper,
    seed: 325,
    print: opts,
    paints: {
      front: (P) => {
        P.gradient(COLORS.baoan, P2.shade(COLORS.baoan, -0.2), 0);
        P.marks('panel', { color: COLORS.goldLight, alpha: 0.75, size: 0.14 });
      },
      gable: (P) => P.fill(COLORS.terracotta),
      roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.goldLight, 4, COLORS.jadeGreen),
    },
  });
  upperRoof.position.set(0, -0.08, 0.09);
  addSwallowtailRidge(upperRoof, { w: 2.95, crestH: 0.72, roofColor: COLORS.terracotta, ornamentColor: COLORS.goldLight, spireColor: COLORS.baoan, seed: 329 });
  mainHall.userData.ridge.add(upperRoof);
  composeFollow(mainHall, [upperRoof]);
  const mainHandle = H.popup(null, null, { node: mainHall, height: 4.5, x: bx, z: bz - 1.2, order: 3.4 });
  H.glowing(mainHandle.group);
  CUE_HANDLES.baoan.push(mainHandle);

  const rearHall = boxFold({
    w: 3.5,
    d: 1.4,
    wallH: 1.98,
    roofH: 1.15,
    overhang: 0.2,
    paper: H.paper,
    seed: 331,
    print: opts,
    paints: {
      front: makeBrickWallPaint(COLORS.confucius, { arches: 3, trimHex: COLORS.baoan }),
      gable: (P) => P.fill(COLORS.plaster),
      roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.goldLight, 5, COLORS.jadeGreen),
    },
  });
  addSwallowtailRidge(rearHall, { w: 3.65, crestH: 0.54, roofColor: COLORS.terracotta, ornamentColor: COLORS.goldLight, seed: 333 });
  CUE_HANDLES.baoan.push(H.popup(null, null, { node: rearHall, height: 3.2, x: bx, z: bz - 3.2, order: 3.7 }));

  for (const [sd, labelSeed] of [[-1, 341], [1, 351]]) {
    const tx = bx + sd * 2.95;
    const tz = bz + 0.1;
    const lowerTower = prismFold(P2.shape.ngon(4, 0.56), {
      h: 1.55,
      roof: 'flat',
      paper: H.paper,
      seed: labelSeed,
      center: true,
      print: opts,
      paints: {
        wall: makeBrickWallPaint(COLORS.confucius, { arches: 1, trimHex: COLORS.baoan }),
        roof: (P) => P.fill(COLORS.baoan),
      },
    });
    const upperTower = prismFold(P2.shape.ngon(4, 0.44), {
      h: 0.92,
      roof: 'pyramid',
      roofH: 0.95,
      paper: H.paper,
      seed: labelSeed + 3,
      center: true,
      print: opts,
      paints: {
        wall: (P) => {
          P.gradient(COLORS.baoan, P2.shade(COLORS.baoan, -0.15), 0);
          P.marks('window', { color: '#5A2218', alpha: 0.85, size: 0.16 });
        },
        roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.goldLight, 4, COLORS.jadeGreen),
      },
    });
    const lowerHandle = H.popup(null, null, { node: lowerTower, height: 1.65, x: tx, z: tz, order: 3.2 });
    const upperHandle = H.popup(null, null, { node: upperTower, parent: lowerTower.userData.top, height: 1.85, x: 0, z: 0, order: 3.3 });
    CUE_HANDLES.baoan.push(lowerHandle, upperHandle);
  }

  const censerPts = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(COLORS.stoneDark); D.rect(g, -0.22, 0, 0.44, 0.24, 0.04);
    g.fillStyle = ink(COLORS.baoan); D.ell(g, 0, 0.42, 0.24, 0.2);
    g.fillStyle = ink(COLORS.goldLight); D.rect(g, -0.28, 0.36, 0.08, 0.2, 0.03); D.rect(g, 0.2, 0.36, 0.08, 0.2, 0.03);
  }, { w: 0.7, h: 0.75, name: 'censer' });
  const censerHandle = H.popup(...censerPts, { x: bx, z: bz + 1.98, cross: true, order: 2.6 });
  CUE_HANDLES.baoan.push(censerHandle);
  LIFE_ANCHORS.incense.push({ object: censerHandle.pivot, offset: [0, 0.72, 0] });
}

// 3. 大龍夜市 (Photo-matched dark bronze 大龍夜市商圈 pylon sign + glowing night food stalls & signs along south Dalong St.)
function buildDalongNightMarket() {
  const [nx, , nz] = stopById('nightMarket').pos; // [2.6, 0, 14.5]
  const opts = H.cardOpts(nx, nz);

  // Entrance totem pylon ("大龍夜市商圈" dark bronze tower with circular golden badge & lit strip)
  const pylon = boxFold({
    w: 0.78,
    d: 0.48,
    wallH: 2.65,
    roofH: 0.14,
    overhang: 0.04,
    paper: H.paper,
    seed: 801,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.nightDark, '#1B1614', 0);
        P.felt(0.35);
        // Circular gold emblem & vertical illuminated signboard
        P.layer((g) => {
          D.ell(g, 0, box.y1 - box.h * 0.17, box.w * 0.28, box.w * 0.28);
          D.rect(g, -box.w * 0.16, box.y0 + box.h * 0.14, box.w * 0.32, box.h * 0.56, 0.03);
        }, COLORS.cream, { lip: 0.85, depth: 0.8 });
        P.glow((gg) => {
          gg.fillRect(-box.w * 0.12, box.y0 + box.h * 0.18, box.w * 0.24, box.h * 0.5);
          gg.beginPath();
          gg.arc(0, box.y1 - box.h * 0.17, box.w * 0.2, 0, Math.PI * 2);
          gg.fill();
        });
      },
      gable: (P) => P.fill(COLORS.nightDark),
      roof: (P) => P.fill(COLORS.nightGlow),
    },
  });
  const pylonHandle = H.popup(null, null, { node: pylon, height: 2.8, x: nx - 2.35, z: nz - 1.9, order: 4.1 });
  H.glowing(pylonHandle.group);
  CUE_HANDLES.nightMarket.push(pylonHandle);

  // Flanking night-market street-level arcades & glowing vertical shop signs on west (x=0.1) & east (x=5.1)
  for (const [sx, wyaw, sd] of [[nx - 2.6, Math.PI * 0.42, 811], [nx + 2.6, -Math.PI * 0.42, 821]]) {
    const shopRow = boxFold({
      w: 3.1,
      d: 1.25,
      wallH: 1.75,
      roofH: 0.28,
      overhang: 0.12,
      paper: H.paper,
      seed: sd,
      print: opts,
      paints: {
        front: (P) => {
          const { box } = P;
          P.gradient('#3C322D', '#251E1B', 0);
          P.layer((g) => {
            // Warm glowing stall openings + colorful shop lightboxes
            D.rect(g, -box.w * 0.42, box.y0, box.w * 0.38, box.h * 0.48, 0.03);
            D.rect(g, box.w * 0.04, box.y0, box.w * 0.38, box.h * 0.48, 0.03);
          }, COLORS.nightGlow, { lip: 0.7, depth: 0.8 });
          P.layer((g) => {
            D.rect(g, -box.w * 0.35, box.y0 + box.h * 0.62, box.w * 0.22, box.h * 0.22, 0.03);
            D.rect(g, box.w * 0.12, box.y0 + box.h * 0.6, box.w * 0.25, box.h * 0.24, 0.03);
          }, COLORS.nightNeon, { lip: 0.8, depth: 0.85 });
          P.glow((gg) => {
            gg.fillRect(-box.w * 0.38, box.y0 + box.h * 0.06, box.w * 0.3, box.h * 0.36);
            gg.fillRect(box.w * 0.08, box.y0 + box.h * 0.06, box.w * 0.3, box.h * 0.36);
          });
        },
        gable: (P) => P.fill('#453A33'),
        roof: (P) => P.fill(COLORS.stoneDark),
      },
    });
    const sh = H.popup(null, null, { node: shopRow, height: 2.05, x: sx, z: nz + 0.1, yaw: wyaw, order: 4.3 });
    H.glowing(sh.group);
    CUE_HANDLES.nightMarket.push(sh);
  }

  // Warm illuminated snack stalls along both curbs of Dalong St.
  const cartColors = [COLORS.nightNeon, COLORS.nightGlow, COLORS.market, COLORS.confuciusGold];
  [
    [nx - 1.55, nz - 0.55, 0],
    [nx - 1.55, nz + 0.85, 1],
    [nx + 1.55, nz - 0.55, 2],
    [nx + 1.55, nz + 0.85, 3],
  ].forEach(([cx, cz, idx]) => {
    const cart = layeredCard([
      {
        pts: P2.shape.rect(1.0, 0.7),
        paint: (P) => {
          P.gradient(COLORS.wood, COLORS.nightDark, 0);
          P.glow((gg) => gg.fillRect(-0.32, 0.26, 0.64, 0.24));
        },
      },
      {
        pts: [[-0.56, 0.56], [0.56, 0.56], [0.46, 0.94], [-0.46, 0.94]],
        z: 0.14,
        paint: (P) => {
          P.fill(cartColors[idx]);
          P.marks('stripe', { color: COLORS.cream, alpha: 0.8, size: 0.12 });
        },
      },
    ], opts);
    const ch = H.popup(null, null, { node: cart, height: 0.95, x: cx, z: cz, order: 4.5 + idx * 0.1 });
    H.glowing(ch.group);
    CUE_HANDLES.nightMarket.push(ch);
    if (idx % 2 === 0) {
      LIFE_ANCHORS.nightSteam.push({ object: ch.pivot, offset: [0, 0.95, 0] });
    }
  });
}

// 4. 臺北孔廟 (Ochre-gold roof, cobalt blue frieze, 7-tier spire, vermilion East/West wings & Wanren wall)
function buildConfuciusTemple() {
  const [cx, , cz] = stopById('confuciusTemple').pos; // [8.6, 0, 5.6]
  const opts = H.cardOpts(cx, cz);

  const dacheng = boxFold({
    w: 3.65,
    d: 2.0,
    wallH: 2.1,
    roofH: 1.38,
    overhang: 0.26,
    paper: H.paper,
    seed: 501,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.confucius, P2.shade(COLORS.confucius, -0.18), 0);
        P.felt(0.5);
        P.layer((g) => {
          D.rect(g, -box.w * 0.46, box.y0, box.w * 0.92, box.h * 0.16);
          for (const px of [-0.37, -0.16, 0.16, 0.37]) D.rect(g, box.w * px - 0.055, box.y0 + box.h * 0.15, 0.11, box.h * 0.65);
        }, COLORS.stone, { lip: 0.8, depth: 0.8 });
        P.layer((g) => D.rect(g, -box.w * 0.47, box.y0 + box.h * 0.76, box.w * 0.94, box.h * 0.14), COLORS.confuciusBlue, { lip: 0.85, depth: 0.85 });
        P.layer((g) => D.rect(g, -box.w * 0.12, box.y0 + box.h * 0.16, box.w * 0.24, box.h * 0.48, 0.02), '#3E140E', { lip: 0.7, depth: 0.7 });
        P.innerShade(COLORS.ink, { alpha: 0.25, blurPx: 8 });
      },
      gable: (P) => P.fill(COLORS.confucius),
      roof: makeShingleRoofPaint(COLORS.confuciusGold, COLORS.goldLight, 5, COLORS.jadeGreen),
    },
  });
  const dachengUpper = boxFold({
    w: 2.38,
    d: 1.05,
    wallH: 0.58,
    roofH: 0.85,
    overhang: 0.2,
    paper: H.paper,
    seed: 505,
    print: opts,
    paints: {
      front: (P) => {
        P.gradient(COLORS.confuciusBlue, P2.shade(COLORS.confuciusBlue, -0.16), 0);
        P.marks('panel', { color: COLORS.goldLight, alpha: 0.72, size: 0.14 });
      },
      gable: (P) => P.fill(COLORS.confucius),
      roof: makeShingleRoofPaint(COLORS.confuciusGold, COLORS.goldLight, 4, COLORS.jadeGreen),
    },
  });
  dachengUpper.position.set(0, -0.06, 0.09);
  addSwallowtailRidge(dachengUpper, { w: 2.65, crestH: 0.62, roofColor: COLORS.confuciusGold, ornamentColor: COLORS.confuciusBlue, spireColor: COLORS.goldLight, seed: 509 });
  dacheng.userData.ridge.add(dachengUpper);
  composeFollow(dacheng, [dachengUpper]);
  CUE_HANDLES.confucius.push(H.popup(null, null, { node: dacheng, height: 4.1, x: cx, z: cz - 0.2, order: 5.4 }));

  for (const [wx, wyaw, sd] of [[cx - 2.6, Math.PI * 0.45, 511], [cx + 2.6, -Math.PI * 0.45, 515]]) {
    const wingWall = boxFold({
      w: 2.45,
      d: 0.85,
      wallH: 0.92,
      roofH: 0.52,
      overhang: 0.1,
      paper: H.paper,
      seed: sd,
      print: opts,
      paints: {
        front: makeBrickWallPaint(COLORS.confucius, { arches: 3, trimHex: COLORS.plaster }),
        gable: (P) => P.fill(COLORS.plaster),
        roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.confuciusGold, 3),
      },
    });
    CUE_HANDLES.confucius.push(H.popup(null, null, { node: wingWall, height: 1.45, x: wx, z: cz + 0.55, yaw: wyaw, order: 5.1 }));
  }

  const wanrenShape = [[-2.1, 0], [2.1, 0], [2.1, 1.15], [1.45, 1.15], [1.25, 1.48], [-1.25, 1.48], [-1.45, 1.15], [-2.1, 1.15]];
  const wanren = extrudedLayerStack(wanrenShape, {
    paper: H.paper,
    seed: 521,
    layers: [
      { depth: 0.1, color: P2.shade(COLORS.confucius, -0.2), z: 0 },
      { depth: 0.12, color: COLORS.confucius, z: 0.14, scale: 0.97 },
      { depth: 0.09, color: COLORS.confuciusGold, z: 0.27, scale: 0.91 },
    ],
  });
  CUE_HANDLES.confucius.push(H.popup(null, null, { node: wanren, height: 1.5, x: cx, z: cz + 2.55, order: 5.7 }));
}

// 5. 四十四坎舊街遺址 (Photo-matched black stone monument stele "四十四坎舊址" + brick & yellow-tile heritage wall + shrubs at corner)
function buildFortyFourKanSite() {
  const [kx, , kz] = stopById('fortyFourKan').pos; // [4.8, 0, 1.9]
  const opts = H.cardOpts(kx, kz);

  // Heritage brick courtyard wall with yellow glazed tile ridge & stone lattice windows
  const backWall = boxFold({
    w: 2.35,
    d: 0.55,
    wallH: 1.25,
    roofH: 0.36,
    overhang: 0.08,
    paper: H.paper,
    seed: 241,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.shophouse, P2.shade(COLORS.shophouse, -0.14), 0.1);
        P.marks('brick', { color: P2.shade(COLORS.shophouse, -0.45), alpha: 0.5, size: 0.08 });
        P.layer((g) => {
          D.rect(g, -box.w * 0.46, box.y0, box.w * 0.92, box.h * 0.16);
          D.rect(g, -box.w * 0.38, box.y0 + box.h * 0.35, box.w * 0.22, box.h * 0.38, 0.02);
          D.rect(g, box.w * 0.16, box.y0 + box.h * 0.35, box.w * 0.22, box.h * 0.38, 0.02);
        }, COLORS.stone, { lip: 0.7, depth: 0.7 });
      },
      gable: (P) => P.fill(COLORS.shophouse),
      roof: makeShingleRoofPaint(COLORS.confuciusGold, COLORS.goldLight, 3),
    },
  });
  CUE_HANDLES.fortyFourKan.push(H.popup(null, null, { node: backWall, height: 1.62, x: kx, z: kz - 0.15, order: 6.2 }));

  // Black stone stele on stepped granite plinth ("四十四坎舊址" gold plaque)
  const stele = layeredCard([
    {
      pts: [[-0.58, 0], [0.58, 0], [0.5, 0.28], [-0.5, 0.28]],
      paint: (P) => P.gradient(COLORS.stone, COLORS.stoneDark, 0.2),
    },
    {
      pts: [[-0.36, 0.28], [0.36, 0.28], [0.36, 1.38], [-0.36, 1.38]],
      z: 0.14,
      paint: (P) => {
        P.gradient('#2F2E32', '#1C1B1E', 0.1);
        P.layer((g) => {
          D.rect(g, -0.28, 0.36, 0.56, 0.94, 0.02);
        }, COLORS.goldLight, { lip: 0.8, depth: 0.7 });
        P.parts((gg, ink) => {
          gg.fillStyle = ink('#232226');
          D.rect(gg, -0.24, 0.4, 0.48, 0.86, 0.01);
          gg.fillStyle = ink(COLORS.goldLight);
          for (let i = 0; i < 6; i++) D.rect(gg, -0.07, 1.1 - i * 0.12, 0.14, 0.07, 0.01);
        });
      },
    },
  ], opts);
  CUE_HANDLES.fortyFourKan.push(H.popup(null, null, { node: stele, height: 1.4, x: kx, z: kz + 0.42, order: 6.4 }));
}

// 6. 大龍國小 (Washed pebble facade + red-brick trim bands + arches + stone gate + red/green oval track + Six-Row dancers)
function buildDalongSchool() {
  const [sx, , sz] = stopById('dalongSchool').pos; // [13.5, 0, -4.4]
  const opts = H.cardOpts(sx, sz);

  const gateShape = [[-0.82, 0], [-0.4, 0], [-0.4, 0.72], [0.4, 0.72], [0.4, 0], [0.82, 0], [0.82, 1.42], [0.65, 1.54], [-0.65, 1.54], [-0.82, 1.42]];
  const gateNode = extrudedLayerStack(gateShape, {
    paper: H.paper,
    seed: 401,
    layers: [
      { depth: 0.1, color: COLORS.stoneDark, z: 0 },
      { depth: 0.12, color: COLORS.schoolStone, z: 0.14, scale: 0.96 },
      { depth: 0.07, color: COLORS.school, z: 0.25, scale: 0.9 },
    ],
  });
  CUE_HANDLES.school.push(H.popup(null, null, { node: gateNode, height: 1.55, x: sx - 1.75, z: sz + 1.05, order: 7.2 }));

  const wing = boxFold({
    w: 3.5,
    d: 1.55,
    wallH: 2.05,
    roofH: 0.78,
    overhang: 0.18,
    paper: H.paper,
    seed: 411,
    print: opts,
    paints: {
      front: (P) => {
        const { box } = P;
        P.gradient(COLORS.schoolStone, COLORS.schoolDark, 0.1);
        P.felt(0.5);
        P.layer((g) => {
          for (const cx of [-0.42, -0.15, 0.15, 0.42]) {
            D.rect(g, box.w * cx - 0.07, box.y0 + box.h * 0.16, 0.14, box.h * 0.12);
            D.rect(g, box.w * cx - 0.07, box.y0 + box.h * 0.56, 0.14, box.h * 0.12);
          }
          g.fillRect(box.x0 - 0.05, box.y0 + box.h * 0.44, box.w + 0.1, box.h * 0.1);
        }, COLORS.school, { lip: 0.65, depth: 0.65 });
        P.layer((g) => {
          for (const ax of [-0.28, 0, 0.28]) {
            const cx = box.w * ax;
            D.rect(g, cx - 0.24, box.y0 + box.h * 0.08, 0.48, box.h * 0.32, 0.03);
            g.beginPath();
            g.moveTo(cx - 0.24, box.y0 + box.h * 0.56);
            g.lineTo(cx - 0.24, box.y0 + box.h * 0.78);
            g.arc(cx, box.y0 + box.h * 0.78, 0.24, Math.PI, 0, true);
            g.lineTo(cx + 0.24, box.y0 + box.h * 0.56);
            g.closePath();
            g.fill();
          }
        }, '#3B3732', { lip: 0.7, depth: 0.8 });
        P.innerShade(COLORS.ink, { alpha: 0.26, blurPx: 8 });
      },
      gable: makeBrickWallPaint(COLORS.schoolStone, { arches: 1, trimHex: COLORS.school }),
      roof: makeShingleRoofPaint('#6C7A7C', COLORS.cream, 4),
    },
  });
  CUE_HANDLES.school.push(H.popup(null, null, { node: wing, height: 2.85, x: sx + 0.3, z: sz - 1.5, order: 7.4 }));
}

// 2. 小紅厝月經博物館 (Two-story red-brick heritage house with warm timber doorway)
function buildRedHouseMuseum() {
  const [rx, , rz] = stopById('redHouse').pos;
  const opts = H.cardOpts(rx, rz);
  const house = boxFold({
    w: 2.2,
    d: 1.5,
    wallH: 1.65,
    roofH: 0.72,
    overhang: 0.14,
    paper: H.paper,
    seed: 701,
    print: opts,
    paints: {
      front: makeBrickWallPaint(COLORS.redHouse, { arches: 2, trimHex: COLORS.cream }),
      gable: makeBrickWallPaint(COLORS.redHouse, { arches: 1, trimHex: COLORS.cream }),
      roof: makeShingleRoofPaint(COLORS.roofDark, COLORS.terracotta, 4),
    },
  });
  CUE_HANDLES.redHouse.push(H.popup(null, null, { node: house, height: 2.38, x: rx, z: rz, order: 2.2 }));
}

// 4. 保安宮鄰聖苑 (Cultural courtyard pavilion across Hami St. from Baoan Temple)
function buildLinShengGarden() {
  const [lx, , lz] = stopById('linSheng').pos;
  const opts = H.cardOpts(lx, lz);
  const hall = boxFold({
    w: 3.1,
    d: 1.75,
    wallH: 1.85,
    roofH: 0.8,
    overhang: 0.18,
    paper: H.paper,
    seed: 711,
    print: opts,
    paints: {
      front: makeBrickWallPaint(COLORS.plaster, { arches: 3, trimHex: COLORS.linSheng }),
      gable: makeBrickWallPaint(COLORS.plaster, { arches: 1, trimHex: COLORS.linSheng }),
      roof: makeShingleRoofPaint(COLORS.jadeGreen, COLORS.baoan, 4),
    },
  });
  CUE_HANDLES.linSheng.push(H.popup(null, null, { node: hall, height: 2.65, x: lx, z: lz + 0.25, order: 3.8 }));
}

// 9. 樹人書院文昌祠 (Traditional Minnan red-tile academy north of Hami St.)
function buildShurenAcademy() {
  const [ax, , az] = stopById('shurenAcademy').pos;
  const opts = H.cardOpts(ax, az);
  const academy = boxFold({
    w: 2.65,
    d: 1.65,
    wallH: 1.75,
    roofH: 0.88,
    overhang: 0.22,
    paper: H.paper,
    seed: 721,
    print: opts,
    paints: {
      front: makeBrickWallPaint(COLORS.shuren, { arches: 3, trimHex: COLORS.cream }),
      gable: (P) => P.fill(COLORS.plaster),
      roof: makeShingleRoofPaint(COLORS.terracotta, COLORS.confuciusGold, 4),
    },
  });
  CUE_HANDLES.shuren.push(H.popup(null, null, { node: academy, height: 2.65, x: ax, z: az, order: 6.8 }));
}

// 11. 臨濟護國禪寺 (Japanese-style dark-tile timber main hall + bell tower near Yuanshan)
function buildLinjiTemple() {
  const [tx, , tz] = stopById('linjiTemple').pos;
  const opts = H.cardOpts(tx, tz);
  const mainHall = boxFold({
    w: 3.2,
    d: 2.1,
    wallH: 2.0,
    roofH: 1.15,
    overhang: 0.28,
    paper: H.paper,
    seed: 731,
    print: opts,
    paints: {
      front: makeBrickWallPaint(COLORS.plaster, { arches: 3, trimHex: COLORS.linji }),
      gable: (P) => P.fill(COLORS.wood),
      roof: makeShingleRoofPaint('#3D3834', '#5A524B', 5),
    },
  });
  CUE_HANDLES.linji.push(H.popup(null, null, { node: mainHall, height: 3.15, x: tx, z: tz - 0.3, order: 8.2 }));

  const bellTower = boxFold({
    w: 1.1,
    d: 1.1,
    wallH: 1.9,
    roofH: 0.65,
    overhang: 0.18,
    paper: H.paper,
    seed: 735,
    print: opts,
    paints: {
      front: (P) => P.gradient(COLORS.wood, COLORS.linji, 0.2),
      gable: (P) => P.fill(COLORS.wood),
      roof: makeShingleRoofPaint('#3D3834', COLORS.stone, 3),
    },
  });
  CUE_HANDLES.linji.push(H.popup(null, null, { node: bellTower, height: 2.55, x: tx + 1.95, z: tz + 0.9, order: 8.4 }));
}

// 12. 花博公園圓山園區 ＋ 捷運圓山站 (Photo-matched elevated concrete viaduct, round piers, red concourse, orange-tile palace roof with circular gable windows, MRT train, plus Expo Park trees)
function buildExpoPark() {
  const [ex, , ez] = stopById('expoPark').pos;
  const opts = H.cardOpts(ex, ez);
  const stationGroup = new THREE.Group();

  // 4 concrete viaduct piers supporting the elevated track (open underneath)
  for (const px of [-4.4, -1.5, 1.5, 4.4]) {
    const pier = boxFold({
      w: 0.72,
      d: 2.2,
      wallH: 1.92,
      roofH: 0.04,
      overhang: 0.02,
      paper: H.paper,
      seed: 738,
      print: opts,
      paints: {
        front: (P) => P.gradient('#CFC8B9', '#A8A194', 0.12),
        gable: (P) => P.gradient('#C5BEB0', '#9E978A', 0.12),
        roof: (P) => P.fill('#CFC8B9'),
      },
    });
    pier.position.set(px, 0, 0);
    stationGroup.add(pier);
  }

  // Ground-level station concourse with signature red/terracotta accent wall & entrance
  const concourse = boxFold({
    w: 7.2,
    d: 1.45,
    wallH: 1.55,
    roofH: 0.08,
    overhang: 0.06,
    paper: H.paper,
    seed: 741,
    print: opts,
    paints: {
      front: (P) => {
        P.gradient(COLORS.redHouse, P2.shade(COLORS.redHouse, -0.18), 0.1);
        P.parts((gg, ink) => {
          gg.fillStyle = ink('#2A2724');
          D.rect(gg, -1.6, 0.06, 3.2, 1.05, 0.03);
          gg.fillStyle = ink('#ECE4D4');
          D.rect(gg, -1.8, 1.12, 3.6, 0.16, 0.02);
        });
      },
      gable: (P) => P.gradient(COLORS.redHouse, '#8D332E', 0.12),
      roof: (P) => P.fill('#B8B1A5'),
    },
  });
  concourse.position.set(0, 0, -1.0);
  stationGroup.add(concourse);

  // Elevated concrete viaduct girder deck (extending past station ends)
  const viaduct = boxFold({
    w: 12.8,
    d: 4.5,
    wallH: 0.36,
    roofH: 0.02,
    overhang: 0.04,
    paper: H.paper,
    seed: 740,
    print: opts,
    paints: {
      front: (P) => P.gradient('#DAD3C4', '#B5AEA0', 0.1),
      gable: (P) => P.gradient('#CFC8B9', '#A8A194', 0.1),
      roof: (P) => P.gradient('#CEC7B8', '#B8B1A3', 0.08),
    },
  });
  viaduct.position.set(0, 1.92, 0);
  stationGroup.add(viaduct);

  // Taipei Metro train (white/silver body + blue stripe + dark window band) on the elevated track
  const train = boxFold({
    w: 10.8,
    d: 0.7,
    wallH: 0.74,
    roofH: 0.08,
    overhang: 0.02,
    paper: H.paper,
    seed: 744,
    print: opts,
    paints: {
      front: (P) => {
        P.gradient('#F7F5F0', '#E2DDD3', 0.08);
        P.parts((gg, ink) => {
          gg.fillStyle = ink('#2D63B8');
          D.rect(gg, -5.2, 0.12, 10.4, 0.14, 0.02);
          gg.fillStyle = ink('#2B3642');
          for (let i = -9; i <= 9; i++) {
            D.rect(gg, i * 0.52 - 0.18, 0.34, 0.36, 0.24, 0.02);
          }
        });
      },
      gable: (P) => {
        P.gradient('#EAE6DD', '#D0CBC0', 0.08);
        P.parts((gg, ink) => {
          gg.fillStyle = ink('#2D63B8');
          D.rect(gg, -0.3, 0.12, 0.6, 0.14, 0.02);
          gg.fillStyle = ink('#2B3642');
          D.rect(gg, -0.24, 0.34, 0.48, 0.24, 0.02);
        });
      },
      roof: (P) => P.fill('#D6D2C9'),
    },
  });
  train.position.set(0, 2.28, -1.78);
  stationGroup.add(train);

  // Upper palace-style station roof (orange glazed tiles + gray stone ridge)
  const stationRoof = boxFold({
    w: 10.8,
    d: 2.5,
    wallH: 1.35,
    roofH: 1.7,
    overhang: 0.44,
    paper: H.paper,
    seed: 742,
    print: opts,
    paints: {
      front: (P) => P.gradient('#D4CEC4', '#B5AEA3', 0.1),
      gable: (P) => P.gradient('#C7BEB2', '#A89F93', 0.1),
      roof: makeShingleRoofPaint('#D48832', '#B5AEA2', 7),
    },
  });
  stationRoof.position.set(0, 2.28, 0.3);
  stationGroup.add(stationRoof);

  // Circular moon-gate windows on both south & north gable ends
  const circlePts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return [Math.cos(a) * 0.56, 0.56 + Math.sin(a) * 0.56];
  });
  for (const [gx, gy] of [[5.45, Math.PI / 2], [-5.45, -Math.PI / 2]]) {
    const moonGate = makeCard(circlePts, {
      ...opts,
      thickness: 0.08,
      paint: (P) => {
        P.fill('#E6DFD2');
        P.parts((gg, ink) => {
          gg.fillStyle = ink('#2E343B');
          gg.beginPath();
          gg.arc(0, 0.56, 0.42, 0, Math.PI * 2);
          gg.fill();
        });
      },
    });
    moonGate.position.set(gx, 2.68, 0.3);
    moonGate.rotation.y = gy;
    stationGroup.add(moonGate);
  }

  // Raised central tiered palace ridge cap
  const centerTier = boxFold({
    w: 4.4,
    d: 1.9,
    wallH: 0.45,
    roofH: 0.95,
    overhang: 0.3,
    paper: H.paper,
    seed: 743,
    print: opts,
    paints: {
      front: (P) => P.fill('#C4BCB0'),
      gable: (P) => P.fill('#AEA69A'),
      roof: makeShingleRoofPaint('#DFA33A', '#B5AEA2', 5),
    },
  });
  centerTier.position.set(0, 4.75, 0.3);
  stationGroup.add(centerTier);

  CUE_HANDLES.expo.push(H.popup(null, null, { node: stationGroup, height: 6.1, x: ex + 1.2, z: ez, yaw: Math.PI / 2, order: 9.0 }));

  for (const [dx, dz, h, w, col, sd] of [
    [-4.6, -4.4, 3.4, 2.8, COLORS.foliageA, 745],
    [-4.4,  4.4, 3.2, 2.6, COLORS.foliageB, 748],
    [-3.8,  0.2, 3.0, 2.5, COLORS.foliageA, 749],
    [ 4.2, -5.2, 3.4, 2.8, COLORS.foliageB, 746],
    [ 4.2,  5.2, 3.3, 2.7, COLORS.foliageA, 747],
  ]) {
    CUE_HANDLES.expo.push(H.popup(...makeBanyanTree(h, w, col, sd), { x: ex + dx, z: ez + dz, cross: true, sway: 0.75, order: 9.1 }));
  }
}

function buildContextTrees() {
  const treeSpots = [
    [-14.3, -8.8, 2.3, 1.9, COLORS.foliageA, 601],
    [-9.5,  -8.6, 2.4, 2.0, COLORS.foliageB, 602],
    [-19.2, -3.5, 2.5, 2.1, COLORS.foliageA, 603],
    [-11.0,  0.1, 2.2, 1.8, COLORS.foliageA, 604],
    [-6.2,  -4.6, 2.4, 2.0, COLORS.foliageB, 605],
    [ 0.8,  -4.2, 2.3, 1.9, COLORS.foliageA, 606],
    [-5.8,   4.8, 2.4, 2.0, COLORS.foliageB, 607],
    [ 4.6,  -1.4, 2.5, 2.1, COLORS.foliageA, 608],
    [ 6.1,   2.1, 1.9, 1.6, COLORS.foliageB, 609], // shrub beside 44-Kan stele
    [11.4,   7.8, 2.5, 2.1, COLORS.foliageA, 610],
    [10.8,  -7.2, 2.5, 2.1, COLORS.foliageB, 611],
    [16.2,  -6.2, 2.4, 2.0, COLORS.foliageA, 612],
    [18.8,   5.8, 2.4, 2.0, COLORS.foliageA, 613],
    [25.6,   2.4, 2.4, 2.0, COLORS.foliageB, 614],
  ];
  for (const [x, z, h, w, col, sd] of treeSpots) {
    CUE_HANDLES.trees.push(H.popup(...makeBanyanTree(h, w, col, sd), { x, z, cross: true, sway: 0.75, order: 1.0 }));
  }
}

// Build heroine + landmarks
const doll = buildFemaleHeroDoll();
const hero = H.popup(null, null, {
  node: doll,
  height: 2.55,
  x: HERO_START[0],
  z: HERO_START[1],
  sway: 0.15,
  scale: 0.92,
  order: 0.5,
});
H.setHero(hero, { stride: doll.userData.stride, turn: 'yaw', step: 0.72, surface: () => 'stone' });

if (flags.TEST) {
  buildBaoanTemple();
  buildDalongNightMarket();
  buildContextTrees();
  H.cue(0.1, () => H.setOpen(true));
} else {
  buildContextTrees();
  buildDalongMarket();
  buildRedHouseMuseum();
  buildBaoanTemple();
  buildLinShengGarden();
  buildDalongNightMarket();
  buildConfuciusTemple();
  buildFortyFourKanSite();
  buildShurenAcademy();
  buildDalongSchool();
  buildLinjiTemple();
  buildExpoPark();
}

// ---- 6. Living World (paper-life.js) --------------------------------------------------------------------------------
const life = createLife({
  scene: H.scene,
  camera: H.camera,
  heroHeight: 2.6,
  seed: 88,
  wind: [0.92, 0.38],
  box: { w: 86, d: 52, h: 8.0 },
});
life.fallers({ count: 32, cut: 'leaf', colors: [COLORS.foliageA, COLORS.foliageB, COLORS.baoan], size: [0.15, 0.23], land: 7 });
life.flock({ size: 5, height: 4.4, colors: [COLORS.cream, '#E5DCCB'] });
const puffAnchors = [...LIFE_ANCHORS.incense, ...LIFE_ANCHORS.nightSteam];
if (puffAnchors.length) {
  life.puffs({ at: puffAnchors, perEmitter: 3, life: 4.0, rise: 0.42, size: [0.14, 0.32], colors: ['#F7F1E5', '#ECE4D3'] });
}
life.cloudShadows({ count: 3 });
life.reset(H.target);

// ---- 7. Choreographed Timeline Cues & Automatic Guided Shopping Walk ------------------------------------------------
function evalSchedule(t) {
  const clamped = Math.max(0, Math.min(DURATION, t));
  for (let i = 0; i < HERO_SCHEDULE.length - 1; i++) {
    const a = HERO_SCHEDULE[i];
    const b = HERO_SCHEDULE[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      const u = (clamped - a.t) / Math.max(1e-4, b.t - a.t);
      return [a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u];
    }
  }
  const last = HERO_SCHEDULE[HERO_SCHEDULE.length - 1];
  return [last.x, last.z];
}

if (!flags.TEST) {
  H.cue(0.02, () => H.fold(hero, true, 0));
  H.cue(0.10, () => CUE_HANDLES.trees.forEach((h, i) => H.fold(h, true, i * 0.04)));
  H.cue(0.18, () => CUE_HANDLES.market.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(1.60, () => CUE_HANDLES.redHouse.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(5.00, () => CUE_HANDLES.baoan.forEach((h, i) => H.fold(h, true, i * 0.1)));
  H.cue(8.60, () => CUE_HANDLES.linSheng.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(12.2, () => CUE_HANDLES.nightMarket.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(16.0, () => CUE_HANDLES.confucius.forEach((h, i) => H.fold(h, true, i * 0.1)));
  H.cue(21.2, () => CUE_HANDLES.fortyFourKan.forEach((h, i) => H.fold(h, true, i * 0.1)));
  H.cue(23.8, () => CUE_HANDLES.shuren.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(26.4, () => CUE_HANDLES.school.forEach((h, i) => H.fold(h, true, i * 0.08)));
  H.cue(29.8, () => CUE_HANDLES.linji.forEach((h, i) => H.fold(h, true, i * 0.1)));
  H.cue(33.2, () => CUE_HANDLES.expo.forEach((h, i) => H.fold(h, true, i * 0.08)));
}

let manualWalk = false;
addEventListener('keydown', (e) => {
  if (/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)) {
    manualWalk = true;
    window.__papercraft?.steer(null);
  }
  ensureBgmPlaying();
});

// ---- 7b. Background Music (starts at 00:10 of audio/bgm.mp3) ---------------------------------------------------------
const BGM_OFFSET = 10.0;
const BGM_BASE_VOL = 0.68;
const bgm = new Audio('./audio/bgm.mp3');
bgm.preload = 'auto';
bgm.loop = true;
bgm.volume = BGM_BASE_VOL;
let bgmPendingSeek = null;

function seekBgm(trackSec) {
  if (bgm.readyState >= 1) {
    bgm.currentTime = trackSec;
    bgmPendingSeek = null;
  } else {
    bgmPendingSeek = trackSec;
  }
}

bgm.addEventListener('loadedmetadata', () => {
  if (bgmPendingSeek !== null) {
    bgm.currentTime = bgmPendingSeek;
    bgmPendingSeek = null;
  }
});

let isPaused = false;
function startBgmFromTourTime(tourTime = 0) {
  bgm.volume = BGM_BASE_VOL;
  seekBgm(BGM_OFFSET + (tourTime % DURATION));
  bgm.play().catch(() => {});
}

function ensureBgmPlaying() {
  if (isPaused || document.hidden) return;
  const t = (window.__papercraft?.time || 0) % DURATION;
  if (bgm.paused) {
    startBgmFromTourTime(t);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    bgm.pause();
  } else if (!isPaused) {
    ensureBgmPlaying();
  }
});

H.renderer.domElement.addEventListener('pointerdown', ensureBgmPlaying);
startBgmFromTourTime(0);

// ---- 8. HTML/CSS 2D Traditional Chinese Numbered Labels & Playback HUD ----------------------------------------------
function setupOverlayUI() {
  const style = document.createElement('style');
  style.textContent = `
    #dalongdong-labels {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 8;
      font-family: 'Noto Serif TC', 'PingFang TC', 'Microsoft JhengHei', serif;
    }
    .dd-label {
      position: absolute;
      transform: translate(-50%, -100%);
      transition: opacity 0.35s ease, transform 0.35s ease;
      opacity: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      white-space: nowrap;
    }
    .dd-label.visible { opacity: 0.82; }
    .dd-label.active { opacity: 1; z-index: 10; }
    .dd-card {
      background: rgba(250, 245, 234, 0.94);
      border: 1.5px solid #8C8275;
      border-left: 5px solid var(--accent, #8C8275);
      border-radius: 4px;
      padding: 4px 10px 5px;
      color: #3A281A;
      box-shadow: 0 3px 10px rgba(58, 40, 26, 0.16);
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .dd-num {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--accent, #8C8275);
      color: #FAF5EA;
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .dd-label.active .dd-card {
      background: #FAF5EA;
      border-color: var(--accent, #8C8275);
      transform: scale(1.06);
      box-shadow: 0 5px 16px rgba(58, 40, 26, 0.24);
    }
    .dd-title { font-size: 14px; font-weight: 700; letter-spacing: 0.05em; line-height: 1.25; }
    .dd-sub { font-size: 11px; color: #6B5C4E; margin-top: 1px; display: none; }
    .dd-label.active .dd-sub { display: block; }
    .dd-stem { width: 1.5px; height: 14px; background: var(--accent, #8C8275); opacity: 0.85; }
    .dd-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent, #8C8275); border: 1.5px solid #FAF5EA; }
    #dd-hud {
      position: fixed;
      left: 18px;
      bottom: 16px;
      z-index: 12;
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Noto Serif TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif;
    }
    #dd-replay, #dd-pause {
      cursor: pointer;
      background: #FAF5EA;
      color: #3A281A;
      border: 1.5px solid #8C8275;
      border-radius: 4px;
      padding: 6px 12px;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 2px 6px rgba(58, 40, 26, 0.15);
    }
    #dd-replay:hover, #dd-pause:hover { background: #F0E6D2; }
    #dd-time {
      background: rgba(250, 245, 234, 0.88);
      color: #5C4E41;
      border: 1px solid #C9BFA9;
      border-radius: 4px;
      padding: 5px 10px;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement('div');
  container.id = 'dalongdong-labels';
  document.body.appendChild(container);

  const labelItems = STOPS.map((stop) => {
    const el = document.createElement('div');
    el.className = 'dd-label';
    el.style.setProperty('--accent', stop.color);
    el.innerHTML = `
      <div class="dd-card">
        <span class="dd-num">${stop.num}</span>
        <div>
          <div class="dd-title">${stop.name}</div>
          <div class="dd-sub">${stop.subtitle}</div>
        </div>
      </div>
      <div class="dd-stem"></div>
      <div class="dd-dot"></div>
    `;
    container.appendChild(el);
    return { stop, el, worldPos: new THREE.Vector3(stop.pos[0], stop.labelY, stop.pos[2]) };
  });

  const Q = new URLSearchParams(location.search);
  const isCapture = Q.has('capture');
  const isEmbed = Q.has('embed');
  if (isEmbed) document.getElementById('hint')?.remove();
  let timeBadge = null;
  if (!isCapture) {
    const hud = document.createElement('div');
    hud.id = 'dd-hud';
    const btn = document.createElement('button');
    btn.id = 'dd-replay';
    btn.type = 'button';
    btn.textContent = '▶ 重播逛街路線（含配樂與音效）';
    const pauseBtn = document.createElement('button');
    pauseBtn.id = 'dd-pause';
    pauseBtn.type = 'button';
    pauseBtn.textContent = '⏸ 暫停';
    const syncPauseLabel = () => {
      pauseBtn.textContent = isPaused ? '▶ 繼續' : '⏸ 暫停';
    };
    btn.addEventListener('click', () => {
      isPaused = false;
      manualWalk = false;
      syncPauseLabel();
      H.renderer.domElement.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      window.__papercraft?.restart();
      window.__papercraft?.resume();
      startBgmFromTourTime(0);
    });
    pauseBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      syncPauseLabel();
      if (isPaused) {
        window.__papercraft?.pause?.();
        bgm.pause();
      } else {
        window.__papercraft?.resume();
        ensureBgmPlaying();
      }
    });
    timeBadge = document.createElement('div');
    timeBadge.id = 'dd-time';
    timeBadge.textContent = `0.0s / ${DURATION.toFixed(1)}s`;
    hud.append(btn, pauseBtn, timeBadge);
    document.body.appendChild(hud);
  }

  addEventListener('message', (e) => {
    const msg = e.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'dalongdong-replay') {
      manualWalk = false;
      window.__papercraft?.restart();
      window.__papercraft?.resume();
      startBgmFromTourTime(0);
    } else if (msg.type === 'dalongdong-mute') {
      bgm.muted = Boolean(msg.muted);
    }
  });

  const proj = new THREE.Vector3();
  return (loopT, totalT = loopT) => {
    const rect = H.renderer.domElement.getBoundingClientRect();
    if (timeBadge) {
      timeBadge.textContent = `${loopT.toFixed(1)}s / ${DURATION.toFixed(1)}s`;
    }
    for (const item of labelItems) {
      const { stop, el, worldPos } = item;
      proj.copy(worldPos).project(H.camera);
      const inView = proj.z < 1 && Math.abs(proj.x) <= 1.08 && Math.abs(proj.y) <= 1.08;
      const revealed = totalT >= DURATION || loopT >= Math.max(0, stop.tStart - 1.2);
      const isActive = loopT >= stop.tStart && loopT <= stop.tEnd;
      el.classList.toggle('visible', inView && revealed);
      el.classList.toggle('active', inView && isActive);
      if (inView) {
        const px = rect.left + (proj.x * 0.5 + 0.5) * rect.width;
        const py = rect.top + (-proj.y * 0.5 + 0.5) * rect.height;
        el.style.left = `${px.toFixed(1)}px`;
        el.style.top = `${py.toFixed(1)}px`;
      }
    }
  };
}

const updateLabels = setupOverlayUI();

H.onStep((t, dt) => {
  life.update(dt, H.target);
  const loopT = t % DURATION;
  const api = window.__papercraft;
  if (!flags.TEST && !manualWalk && api?.heroPos) {
    const [tx, tz] = evalSchedule(loopT);
    const dx = tx - api.heroPos.x;
    const dz = tz - api.heroPos.z;
    const dist = Math.hypot(dx, dz);
    api.steer(dist > 0.22 ? dx : null, dist > 0.22 ? dz : null);
  }
  updateLabels(loopT, t);
});

H.onRestart(() => {
  manualWalk = false;
  life.reset(H.target);
  window.__papercraft?.steer(null);
  seekBgm(BGM_OFFSET);
});

H.start();
window.__dalongdongWalk = { DURATION, STOPS, HERO_SCHEDULE, bgm };
