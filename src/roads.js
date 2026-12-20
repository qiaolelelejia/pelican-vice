export const STREETS = [-135, -90, -45, 0, 45, 90, 135];
export const BLVD_Z = 0.5;
export const BLVD_MIN_Z = -6.7;
export const BLVD_MAX_Z = 7.7;
export const BACK_Z = 78;
export const BACK_MIN_Z = 74;
export const BACK_MAX_Z = 82;
export const LANE_F = -4.9;
export const LANE_R = 5.9;
export const BACK_LANE_F = 75.8;
export const BACK_LANE_R = 80.2;
export const U_TURN_R = 5.4;

export const WORLD = {
  minX: -176,
  maxX: 176,
  beachEdgeZ: -13.2,
  shoreZ: -31.2,
  maxZ: 85.2,
};

export const PIER = {
  x: -24,
  halfW: 5,
  startZ: -12.8,
  endZ: -102.5,
  ferrisZ: -89,
};

export const FENCE = {
  x: -29.2,
  z: 19.2,
  radius: 2.75,
  alleyMinX: -33,
  alleyMaxX: -25,
  backZ: 26,
  archZ: 12.3,
};

export const START = {
  x: 81,
  z: -1.35,
  yaw: -Math.PI / 2,
};

export function isOnPierDeck(x, z, margin = 0.25) {
  return (
    x >= PIER.x - PIER.halfW - margin &&
    x <= PIER.x + PIER.halfW + margin &&
    z <= PIER.startZ + 0.55 &&
    z >= PIER.endZ - 0.7
  );
}

export function surfaceAt(x, z) {
  if (isOnPierDeck(x, z)) return { y: 0.13, type: 'pier' };
  if (z < -13.2) return { y: -0.28, type: 'sand' };
  if (z < -10.25) return { y: 0.105, type: 'boardwalk' };
  if (z < -6.7) return { y: 0.06, type: 'bikelane' };
  if (z < 7.72) return { y: 0.025, type: 'road' };
  if (z < 12.72) {
    for (const cx of STREETS) {
      if (Math.abs(x - cx) < 5.15) return { y: 0.025, type: 'road' };
    }
    return { y: 0.135, type: 'sidewalk' };
  }
  if (x >= FENCE.alleyMinX - 0.2 && x <= FENCE.alleyMaxX + 0.2 && z <= FENCE.backZ + 0.1) {
    return { y: 0.06, type: 'alley' };
  }
  if (z > 73.95 && z < 82.05) return { y: 0.025, type: 'road' };
  for (const cx of STREETS) {
    const dx = Math.abs(x - cx);
    if (dx < 5.15) return { y: 0.025, type: 'road' };
    if (dx < 8.15) return { y: 0.135, type: 'sidewalk' };
  }
  if (z > 81.95) return { y: 0.135, type: 'sidewalk' };
  if (z > 72.0 && z < 74.05) return { y: 0.135, type: 'sidewalk' };
  return { y: 0.05, type: 'plaza' };
}

export function groundHeight(x, z) {
  return surfaceAt(x, z).y;
}

/**
 * Counter-clockwise coastal loop. Riders travel west in the outer westbound
 * lane (z = -4.9), U-turn at the west end, cruise east in the outer eastbound
 * lane (z = +5.9), and U-turn at the east end. Right-hand traffic throughout.
 */
export function coastLoop(xWestCenter, xEastCenter, step = 12) {
  const pts = [];
  const r = U_TURN_R;
  // Westbound, ocean-side lane.
  for (let x = xEastCenter; x >= xWestCenter + 3; x -= step) pts.push([x, LANE_F]);
  // West-end U-turn
  for (let i = 0; i <= 4; i++) {
    const a = (i / 4) * Math.PI;
    pts.push([xWestCenter - Math.sin(a) * r, BLVD_Z - Math.cos(a) * r]);
  }
  // Eastbound, city-side lane.
  for (let x = xWestCenter + step; x < xEastCenter - 2; x += step) pts.push([x, LANE_R]);
  // East-end U-turn
  for (let i = 0; i <= 4; i++) {
    const a = (i / 4) * Math.PI;
    pts.push([xEastCenter + Math.sin(a) * r, BLVD_Z + Math.cos(a) * r]);
  }
  // The last arc point lands on [xEastCenter, LANE_F]; the next wrap point is xEastCenter - step.
  return pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.2);
}

export function blockLoop(xLeft, xRight, step = 12) {
  // City-block loop: east on the boulevard's city-side lane, north up the
  // right street, west along the quieter back street, south down the left street.
  const pts = [];
  const upX = xRight - 2.45;
  const downX = xLeft + 2.45;
  // East along the boulevard
  for (let x = xLeft + 10; x < xRight - 8; x += step) pts.push([x, LANE_R]);
  pts.push(
    [xRight - 7, LANE_R],
    [xRight - 3.0, 4.5],
    [upX, 3.2]
  );
  // North up the side street
  for (let z = 15.0; z < 68; z += step) pts.push([upX, z]);
  pts.push(
    [upX, 69.5],
    [xRight - 1.2, 73.8],
    [xRight - 3.8, 75.1],
    [xRight - 8.5, BACK_LANE_F]
  );
  // West along the back street
  for (let x = xRight - 20; x > xLeft + 8; x -= step) pts.push([x, BACK_LANE_F]);
  pts.push(
    [xLeft + 7, BACK_LANE_F],
    [xLeft + 3.6, 75.3],
    [xLeft + 1.3, 76.8],
    [downX, 71.5]
  );
  // South down the next side street
  for (let z = 64; z > 12; z -= step) pts.push([downX, z]);
  pts.push(
    [downX, 9.2],
    [xLeft + 3.0, 6.0],
    [xLeft + 6.2, 5.3],
    [xLeft + 10, LANE_R]
  );
  return pts;
}

export function buildRoutes() {
  return {
    coastEast: coastLoop(18, 146, 12),
    coast: coastLoop(-158, 158, 14),
    coastMid: coastLoop(-56, 56, 11),
    coastWest: coastLoop(-146, -8, 12),
    center: blockLoop(-45, 45),
    midWest: blockLoop(-90, 0),
    midEast: blockLoop(0, 90),
    east: blockLoop(45, 135),
    grand: blockLoop(-90, 90),
  };
}

export function closestAheadIndex(route, x, z, dirX = 1, dirZ = 0, maxDist = 9) {
  let best = 0;
  let bestScore = Infinity;
  for (let i = 0; i < route.length; i++) {
    const dx = route[i][0] - x;
    const dz = route[i][1] - z;
    const ahead = dx * dirX + dz * dirZ;
    if (ahead < -1.5) continue;
    const d = Math.hypot(dx, dz) + Math.abs(ahead) * 0.04;
    if (d < bestScore) {
      bestScore = d;
      best = i;
    }
  }
  if (bestScore > maxDist) {
    for (let i = 0; i < route.length; i++) {
      const d = Math.hypot(route[i][0] - x, route[i][1] - z);
      if (d < bestScore) {
        bestScore = d;
        best = i;
      }
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/*  Lightweight road graph for patrol routing                          */
/* ------------------------------------------------------------------ */

const GRAPH_X = [-168, ...STREETS, 168];

export function createRoadGraph() {
  const nodes = [];
  const index = new Map();
  const addNode = (id, x, z) => {
    const node = { id, x, z, edges: [] };
    index.set(id, node);
    nodes.push(node);
    return node;
  };
  const connect = (a, b) => {
    if (!index.get(a).edges.includes(b)) index.get(a).edges.push(b);
    if (!index.get(b).edges.includes(a)) index.get(b).edges.push(a);
  };

  for (const x of GRAPH_X) addNode(`b${x}`, x, BLVD_Z);
  for (const x of GRAPH_X) addNode(`k${x}`, x, BACK_Z);
  for (const cx of STREETS) {
    addNode(`v${cx}`, cx, BACK_Z);
    connect(`b${cx}`, `v${cx}`);
  }
  for (let i = 0; i < GRAPH_X.length - 1; i++) {
    connect(`b${GRAPH_X[i]}`, `b${GRAPH_X[i + 1]}`);
    connect(`k${GRAPH_X[i]}`, `k${GRAPH_X[i + 1]}`);
  }

  const nearest = (x, z) => {
    let best = nodes[0];
    let bestD = Infinity;
    for (const n of nodes) {
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bestD) {
        bestD = d;
        best = n;
      }
    }
    return best;
  };

  const lanePointForEdge = (from, to) => {
    if (Math.abs(from.z - to.z) < 0.01) {
      const dir = Math.sign(to.x - from.x);
      const isBack = Math.abs(from.z - BACK_Z) < 0.1;
      const lane = isBack
        ? dir > 0
          ? BACK_LANE_F
          : BACK_LANE_R
        : dir > 0
          ? LANE_F
          : LANE_R;
      return { x: to.x, z: lane };
    }
    const dir = Math.sign(to.z - from.z);
    return { x: to.x + dir * 2.45, z: to.z };
  };

  const pathPoints = (fromX, fromZ, toX, toZ) => {
    const start = nearest(fromX, fromZ);
    const goal = nearest(toX, toZ);
    if (start.id === goal.id) {
      return [{ x: start.x, z: start.z, node: true }];
    }
    const queue = [start.id];
    const prev = new Map([[start.id, null]]);
    while (queue.length) {
      const cur = queue.shift();
      if (cur === goal.id) break;
      for (const nxt of index.get(cur).edges) {
        if (!prev.has(nxt)) {
          prev.set(nxt, cur);
          queue.push(nxt);
        }
      }
    }
    const ids = [];
    let cur = goal.id;
    while (cur) {
      ids.push(cur);
      cur = prev.get(cur);
    }
    ids.reverse();
    const pts = [];
    for (let i = 1; i < ids.length; i++) {
      const from = index.get(ids[i - 1]);
      const to = index.get(ids[i]);
      const p = lanePointForEdge(from, to);
      pts.push({ x: p.x, z: p.z, node: true });
    }
    return pts;
  };

  return { nodes, nearest, pathPoints };
}

/* ------------------------------------------------------------------ */
/*  Ray casting helpers                                                */
/* ------------------------------------------------------------------ */

export function raySegmentAABB(ax, az, bx, bz, box) {
  const dx = bx - ax;
  const dz = bz - az;
  let tmin = 0;
  let tmax = 1;
  if (Math.abs(dx) < 1e-7) {
    if (ax < box.minX || ax > box.maxX) return null;
  } else {
    let t1 = (box.minX - ax) / dx;
    let t2 = (box.maxX - ax) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  if (Math.abs(dz) < 1e-7) {
    if (az < box.minZ || az > box.maxZ) return null;
  } else {
    let t1 = (box.minZ - az) / dz;
    let t2 = (box.maxZ - az) / dz;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  return tmin;
}

export function hasLineOfSight(ax, az, bx, bz, colliders) {
  for (const c of colliders) {
    if (c.noLOS) continue;
    const t = raySegmentAABB(ax, az, bx, bz, c);
    if (t !== null && t > 0.02 && t < 0.985) return false;
  }
  return true;
}

export function resolveCircleAABB(pos, radius, collider) {
  const nx = Math.max(collider.minX, Math.min(pos.x, collider.maxX));
  const nz = Math.max(collider.minZ, Math.min(pos.z, collider.maxZ));
  let dx = pos.x - nx;
  let dz = pos.z - nz;
  let d2 = dx * dx + dz * dz;
  if (d2 > radius * radius) return null;
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2);
    const push = radius - d;
    pos.x += (dx / d) * push;
    pos.z += (dz / d) * push;
    return { nx: dx / d, nz: dz / d, depth: push };
  }
  // Center is inside the box: push out along the shallowest axis.
  const left = pos.x - collider.minX;
  const right = collider.maxX - pos.x;
  const down = pos.z - collider.minZ;
  const up = collider.maxZ - pos.z;
  const m = Math.min(left, right, down, up);
  if (m === left) {
    pos.x = collider.minX - radius;
    return { nx: -1, nz: 0, depth: radius + left };
  }
  if (m === right) {
    pos.x = collider.maxX + radius;
    return { nx: 1, nz: 0, depth: radius + right };
  }
  if (m === down) {
    pos.z = collider.minZ - radius;
    return { nx: 0, nz: -1, depth: radius + down };
  }
  pos.z = collider.maxZ + radius;
  return { nx: 0, nz: 1, depth: radius + up };
}

export function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function angleTo(fromX, fromZ, toX, toZ) {
  return Math.atan2(toX - fromX, toZ - fromZ);
}

export function forwardOf(yaw) {
  return { x: Math.sin(yaw), z: Math.cos(yaw) };
}

export function rightOf(yaw) {
  return { x: -Math.cos(yaw), z: Math.sin(yaw) };
}
