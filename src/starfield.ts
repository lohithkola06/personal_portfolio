// Layered parallax starfield + drifting constellation lines.
// Renders into a fixed full-viewport canvas behind everything.
export function initStarfield(): () => void {
  const canvas = document.getElementById("starfield") as HTMLCanvasElement | null;
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let W = 0;
  let H = 0;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  type Star = {
    x: number;
    y: number;
    r: number;
    a: number;
    tp: number;
    ts: number;
    hueShift: number;
  };
  type Layer = {
    count: number;
    speed: number;
    sizeMin: number;
    sizeMax: number;
    alphaMin: number;
    alphaMax: number;
    hue: number;
    stars: Star[];
  };

  const layers: Layer[] = [
    { count: 140, speed: 0.012, sizeMin: 0.4, sizeMax: 1.0, alphaMin: 0.25, alphaMax: 0.55, hue: 220, stars: [] },
    { count: 90, speed: 0.025, sizeMin: 0.7, sizeMax: 1.6, alphaMin: 0.45, alphaMax: 0.85, hue: 215, stars: [] },
    { count: 40, speed: 0.05, sizeMin: 1.0, sizeMax: 2.2, alphaMin: 0.7, alphaMax: 1.0, hue: 210, stars: [] },
  ];

  type Anchor = { x: number; y: number; r: number; twPhase: number };
  const anchors: Anchor[] = [];
  const ANCHOR_COUNT = 14;

  function rand(min: number, max: number) {
    return min + Math.random() * (max - min);
  }

  function seedLayer(layer: Layer) {
    layer.stars = [];
    for (let i = 0; i < layer.count; i++) {
      layer.stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(layer.sizeMin, layer.sizeMax),
        a: rand(layer.alphaMin, layer.alphaMax),
        tp: Math.random() * Math.PI * 2,
        ts: rand(0.5, 1.6),
        hueShift: rand(-15, 15),
      });
    }
  }

  function seedAnchors() {
    anchors.length = 0;
    for (let i = 0; i < ANCHOR_COUNT; i++) {
      anchors.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(1.2, 2.2),
        twPhase: Math.random() * Math.PI * 2,
      });
    }
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas!.width = W * DPR;
    canvas!.height = H * DPR;
    canvas!.style.width = W + "px";
    canvas!.style.height = H + "px";
    ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    layers.forEach(seedLayer);
    seedAnchors();
  }
  window.addEventListener("resize", resize);
  resize();

  let mx = 0;
  let my = 0;
  let tmx = 0;
  let tmy = 0;
  const onMouseMove = (e: MouseEvent) => {
    tmx = (e.clientX / W - 0.5) * 2;
    tmy = (e.clientY / H - 0.5) * 2;
  };
  window.addEventListener("mousemove", onMouseMove);

  type Shooter = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number };
  const shooters: Shooter[] = [];

  let rafId = 0;
  let t0 = performance.now();
  function frame(now: number) {
    const dt = Math.min(now - t0, 50);
    t0 = now;

    mx += (tmx - mx) * 0.04;
    my += (tmy - my) * 0.04;

    ctx!.clearRect(0, 0, W, H);

    const g1 = ctx!.createRadialGradient(
      W * 0.78,
      H * 0.25,
      0,
      W * 0.78,
      H * 0.25,
      Math.max(W, H) * 0.6
    );
    g1.addColorStop(0, "rgba(60, 90, 180, 0.10)");
    g1.addColorStop(0.5, "rgba(40, 50, 110, 0.04)");
    g1.addColorStop(1, "rgba(0,0,0,0)");
    ctx!.fillStyle = g1;
    ctx!.fillRect(0, 0, W, H);

    const g2 = ctx!.createRadialGradient(
      W * 0.12,
      H * 0.85,
      0,
      W * 0.12,
      H * 0.85,
      Math.max(W, H) * 0.5
    );
    g2.addColorStop(0, "rgba(120, 70, 160, 0.07)");
    g2.addColorStop(0.5, "rgba(60, 30, 90, 0.03)");
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx!.fillStyle = g2;
    ctx!.fillRect(0, 0, W, H);

    for (let li = 0; li < layers.length; li++) {
      const layer = layers[li];
      const pxOff = mx * (li + 1) * 8;
      const pyOff = my * (li + 1) * 8;
      for (const s of layer.stars) {
        s.x -= layer.speed * dt;
        if (s.x < -4) {
          s.x = W + 4;
          s.y = Math.random() * H;
        }
        s.tp += (layer.speed + 0.002) * s.ts * dt * 0.05;
        const twinkle = 0.7 + Math.sin(s.tp) * 0.3;
        const alpha = s.a * twinkle;
        ctx!.beginPath();
        ctx!.fillStyle = `hsla(${layer.hue + s.hueShift}, 30%, 92%, ${alpha})`;
        ctx!.arc(s.x + pxOff, s.y + pyOff, s.r, 0, Math.PI * 2);
        ctx!.fill();
        if (li === 2 && s.r > 1.5) {
          ctx!.beginPath();
          ctx!.fillStyle = `hsla(${layer.hue + s.hueShift}, 50%, 80%, ${alpha * 0.18})`;
          ctx!.arc(s.x + pxOff, s.y + pyOff, s.r * 3.2, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    const MAX_DIST = Math.min(W, H) * 0.22;
    ctx!.lineWidth = 0.6;
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      a.twPhase += 0.005;
      const aTw = 0.6 + Math.sin(a.twPhase) * 0.4;
      ctx!.beginPath();
      ctx!.fillStyle = `rgba(180, 210, 255, ${0.8 * aTw})`;
      ctx!.arc(a.x + mx * 12, a.y + my * 12, a.r, 0, Math.PI * 2);
      ctx!.fill();
      for (let j = i + 1; j < anchors.length; j++) {
        const b = anchors[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          const t = 1 - d / MAX_DIST;
          ctx!.strokeStyle = `rgba(140, 180, 230, ${0.07 * t})`;
          ctx!.beginPath();
          ctx!.moveTo(a.x + mx * 12, a.y + my * 12);
          ctx!.lineTo(b.x + mx * 12, b.y + my * 12);
          ctx!.stroke();
        }
      }
    }

    if (Math.random() < 0.0015) {
      shooters.push({
        x: rand(0, W * 0.6),
        y: rand(0, H * 0.5),
        vx: rand(6, 10),
        vy: rand(1.5, 3),
        life: 0,
        maxLife: rand(40, 80),
      });
    }
    for (let i = shooters.length - 1; i >= 0; i--) {
      const sh = shooters[i];
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life++;
      const f = 1 - sh.life / sh.maxLife;
      ctx!.strokeStyle = `rgba(220, 235, 255, ${0.7 * f})`;
      ctx!.lineWidth = 1.2;
      ctx!.beginPath();
      ctx!.moveTo(sh.x, sh.y);
      ctx!.lineTo(sh.x - sh.vx * 8, sh.y - sh.vy * 8);
      ctx!.stroke();
      if (sh.life > sh.maxLife) shooters.splice(i, 1);
    }

    rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("mousemove", onMouseMove);
  };
}
