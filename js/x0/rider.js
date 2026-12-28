/* X0 standing on things. While the thing under it moves, X0 is glued to it. When it goes somewhere else it springs across, carrying its speed with it, so no move can start, stop or change with a jerk. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
  cl = (v, a, b) => Math.min(b, Math.max(a, v));
export function rider(el, canvas, base = 240) {
  let at = null,
    was = "",
    tv = [0, 0, 0],
    o = [0, 0, 0],
    v = [0, 0, 0],
    roll = 0,
    vr = 0,
    pull = 0,
    last = "",
    age = 9,
    up = 0;
  const K = 205,
    D = 2 * 0.84 * Math.sqrt(K),
    ramp = (t) => {
      t = cl(t / 0.26, 0, 1);
      return 0.04 + 0.96 * t * t * (3 - 2 * t);
    };
  return {
    /* a jump is a push that builds and fades, not a sudden speed */
    hop(k = 260) {
      if (!calm) up += k;
    },
    reset() {
      at = null;
      was = "";
      o = [0, 0, 0];
      v = [0, 0, 0];
      roll = vr = pull = up = 0;
      age = 9;
    },
    now: () => at && [at[0] + o[0], at[1] + o[1], at[2] + o[2]],
    /* spot: x, y and how big, now; id: which spot it is */
    tick(spot, id, dt, how = {}) {
      dt = Math.max(dt, 0.001);
      if (!at || calm) {
        o = [0, 0, 0];
        v = [0, 0, 0];
        tv = [0, 0, 0];
      } else if (id !== was) {
        const far = Math.hypot(spot[0] - at[0], spot[1] - at[1]);
        for (let i = 0; i < 3; i++) {
          o[i] += at[i] - spot[i];
          v[i] += tv[i];
        }
        tv = [0, 0, 0];
        if (how.hop !== 0) up += Math.min(430, 110 + far * 0.9) * (how.hop ?? 1);
        age = 0;
      } else for (let i = 0; i < 3; i++) tv[i] += ((spot[i] - at[i]) / dt - tv[i]) * Math.min(1, dt * 30);
      at = spot.slice();
      was = id;
      /* the pull towards the new spot comes on gently, so it leans into a move and never gets yanked */
      const n = Math.ceil(dt / 0.004),
        h = dt / n;
      for (let j = 0; j < n; j++) {
        age += h;
        const g = ramp(age),
          k = K * g,
          d = D * (0.35 + 0.65 * g),
          f = up * Math.min(1, h * 11);
        up -= f;
        v[1] -= f;
        for (let i = 0; i < 3; i++) {
          v[i] += (-k * o[i] - d * v[i]) * h;
          o[i] += v[i] * h;
        }
      }
      /* it leans the way it goes, and stretches a little when it is quick */
      const vx = v[0] + tv[0],
        vy = v[1] + tv[1],
        fast = Math.hypot(vx, vy),
        e = 1 - Math.exp(-dt * 14);
      vr += (-(roll - cl(vx * 0.011, -15, 15)) * 150 - vr * 17) * dt;
      roll += vr * dt;
      pull += (cl(fast / 7000, 0, 0.2) - pull) * e;
      const a = fast > 60 ? Math.atan2(vy, vx) * 57.3 : 0,
        z = Math.max(1, at[2] + o[2]) / base,
        s = pull;
      const t = `translate(${(at[0] + o[0] - base / 2).toFixed(2)}px,${(at[1] + o[1] - base * 0.56).toFixed(2)}px) rotate(${(roll + a).toFixed(2)}deg) scale(${(z * (1 + s)).toFixed(4)},${(z * (1 - s * 0.55)).toFixed(4)}) rotate(${(-a).toFixed(2)}deg)`;
      if (t !== last) last = el.style.transform = t;
      canvas.extra = { yaw: cl(vx * 0.0011, -0.75, 0.75), pitch: cl(vy * 0.0004, -0.25, 0.25), sway: cl(-vx * 0.0007, -0.4, 0.4) };
    },
  };
}
