import { OrthographicCamera, Vector3, Euler, Matrix4 } from 'three';

// Project a moving wooden hull onto a transparent layer over the still river.
// CPU projection also works on devices without WebGL.
export function river(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 30);
  camera.position.set(0, 1.35, 8);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const model = new Matrix4(),
    vector = new Vector3(),
    rotation = new Euler();
  const sprite = document.createElement('canvas'),
    c = sprite.getContext('2d')!;
  sprite.width = 820;
  sprite.height = 220;
  let width = 0,
    height = 0,
    visible = true,
    frame = 0,
    elapsed = 0,
    prev = 0,
    mobile = false;
  type Point = [number, number, number];
  function strip(points: Point[], fill: string, outline = '', line = 1) {
    c.beginPath();
    points.forEach((p, i) => {
      vector
        .set(...p)
        .applyMatrix4(model)
        .project(camera);
      const x = 410 + vector.x * 376,
        y = 177 - vector.y * 376;
      if (i) c.lineTo(x, y);
      else c.moveTo(x, y);
    });
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (outline) {
      c.strokeStyle = outline;
      c.lineWidth = line;
      c.stroke();
    }
  }
  const hull = (u: number, f: number, side: number): Point => [
    u * (0.82 + 0.18 * f),
    0.012 + 0.146 * f + (0.043 + 0.058 * f) * u ** 4,
    side * (0.12 + 0.117 * f) * (1 - Math.abs(u) ** 2.5),
  ];
  const rim = (f: number, side: number) =>
    Array.from({ length: 39 }, (_, i) => hull(i / 19 - 1, f, side));
  const back = rim(1, -1),
    front = rim(1, 1);
  const boards = ['#211820', '#392323', '#4c2a23', '#623020', '#954227', '#b86739'];
  const planks = boards.map((_, i) => [...rim(i / 6, 1), ...rim((i + 1) / 6, 1).reverse()]);
  function drawHull(t: number) {
    c.clearRect(0, 0, 820, 220);
    model.makeRotationFromEuler(
      rotation.set(
        0.024 * Math.sin(1.6 * t),
        0.29 + Math.sin(0.24 * t) * 0.044,
        0.026 + 0.009 * Math.sin(1.7 * t),
      ),
    );
    strip([...back, ...front.slice().reverse()], '#482719', '#ffce86', 4);
    for (let i = 0; i < 6; i++)
      strip(
        [...rim(i / 6, -1), ...rim((i + 1) / 6, -1).reverse()],
        i % 2 ? '#623721' : '#754328',
        '#44291c',
        1,
      );
    strip(back, '', '#301c16', 6);
    strip(back, '', '#e1a466', 2);
    for (let i = -8; i <= 8; i += 2) {
      const u = i / 10;
      const rib = [hull(u, 0.98, -1), hull(u, 0.04, -1), hull(u, 0.04, 1), hull(u, 0.96, 1)];
      strip(rib, '', '#321c16', 9);
      strip(rib, '', '#aa673b', 3);
    }
    for (const u of [-0.87, -0.58, -0.08, 0.37, 0.83]) {
      strip(
        [
          hull(u - 0.055, 0.94, -1),
          hull(u + 0.055, 0.94, -1),
          hull(u + 0.055, 0.94, 1),
          hull(u - 0.055, 0.94, 1),
        ],
        '#bc814e',
        '#321910',
        3,
      );
    }
    planks.forEach((row, i) => {
      strip(row, boards[i], '#2b1c1b', 1.7);
      for (let j = 0; j < 22; j++) {
        const u = Math.sin(j * 211 + i * 52) * 0.89,
          f = (i + 0.3 + (j % 4) * 0.13) / 6;
        strip([hull(u, f, 1), hull(u + 0.061, f, 1)], '', j % 2 ? '#ffcf842e' : '#180e153d', 1);
      }
    });
    strip(front, '', '#341d18', 8);
    strip(front, '', '#e7ab6e', 2);
    for (const u of [-0.92, -0.73, -0.45, -0.15, 0.15, 0.45, 0.73, 0.92]) {
      strip([hull(u, 0.17, 1), hull(u, 1, 1)], '', '#382020', 4);
      strip([hull(u + 0.008, 0.03, 1), hull(u + 0.008, 1, 1)], '', '#ea9856', 1);
    }
    strip(
      [
        [-0.58, 0.15, -0.16],
        [0.57, 0.006, 0.56],
      ],
      '',
      '#401f14',
      9,
    );
    strip(
      [
        [-0.58, 0.155, -0.16],
        [0.57, 0.012, 0.56],
      ],
      '',
      '#bf8557',
      3,
    );
    strip(
      [
        [0.34, 0.04, 0.42],
        [0.59, 0.005, 0.6],
        [0.68, 0.002, 0.58],
        [0.38, 0.04, 0.41],
      ],
      '#472922',
      '#230f0c',
      1,
    );
    strip(
      [
        [-0.96, 0.21, 0],
        [-0.96, 0.35, 0],
      ],
      '',
      '#331e17',
      9,
    );
    strip(
      [
        [-0.95, 0.25, 0],
        [-0.95, 0.3, 0],
      ],
      '',
      '#ac7753',
      10,
    );
  }
  function bird(x: number, y: number, span: number, phase: number, bank: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bank);
    ctx.scale(span, span);
    const tip = Math.sin(phase) * 0.26 - 0.09;
    ctx.fillStyle = 'rgba(48,33,29,.86)';
    ctx.beginPath();
    ctx.moveTo(-0.5, tip);
    ctx.quadraticCurveTo(-0.26, -0.2, 0, -0.02);
    ctx.quadraticCurveTo(0.21, -0.22, 0.49, tip * 0.92);
    ctx.quadraticCurveTo(0.24, -0.15, 0.045, 0.032);
    ctx.lineTo(0.095, 0.083);
    ctx.lineTo(-0.04, 0.04);
    ctx.quadraticCurveTo(-0.27, -0.14, -0.5, tip);
    ctx.fill();
    ctx.restore();
  }
  const flock = [
    [0.636, 0.246, 35, 0, -0.32],
    [0.588, 0.335, 24, 2, 0.18],
    [0.542, 0.405, 18, 1, -0.1],
    [0.618, 0.391, 13, 5, -0.2],
    [0.518, 0.431, 11, 3, 0.25],
    [0.477, 0.46, 8, 2, -0.22],
    [0.57, 0.235, 12, 1, 0.04],
  ];
  function draw(t: number) {
    ctx.clearRect(0, 0, width, height);
    const k = mobile ? 100 : 300;
    for (let i = 0; i < k; i++) {
      const v = ((i * 71) % k) / k,
        s = Math.sin(i * 591.21),
        bright = (Math.cos(i * 83 + t * 2.7) + 1) / 2;
      const x = width * (0.53 + s * (i % 4 ? 0.033 + 0.045 * v : 0.43)) + 5 * Math.sin(i + t * 0.92);
      const y = height * (0.798 + 0.202 * v) + Math.sin(i + t * 1.4) * 1.65;
      ctx.fillStyle = 'rgba(255,241,188,' + bright * (i % 4 ? 0.68 : 0.27) + ')';
      ctx.fillRect(x, y, (1 + v * 12) * (0.25 + bright), 1 + v * 0.6);
    }
    for (const [u, v, w, p, b] of flock) {
      const x = width * (u + 0.046 * Math.sin(t * 0.103 + p * 0.34) + (mobile ? -0.065 : 0));
      const y = height * (v + 0.034 * Math.cos(t * 0.16 + p) + (mobile ? 0.12 : 0));
      bird(x, y, w * Math.max(0.57, width / 1290), t * 3 + p, b + Math.sin(t * 0.43 + p) * 0.21);
    }
    const length = width * (mobile ? 0.3 : 0.217),
      h = (length * 220) / 820;
    const x = width * ((mobile ? 0.307 : 0.165) + 0.036 * Math.sin(t * 0.098)),
      y = height * 0.905 + Math.sin(t * 1.85) * 1.55;
    drawHull(t);
    ctx.save();
    ctx.translate(x, y);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, length * 0.47);
    shadow.addColorStop(0, '#45241fc2');
    shadow.addColorStop(0.74, '#66332190');
    shadow.addColorStop(1, '#522c1f00');
    ctx.save();
    ctx.scale(1, 0.085);
    ctx.fillStyle = shadow;
    ctx.fillRect(-length * 0.5, -length * 0.5, length, length);
    ctx.restore();
    for (let i = 0; i < 90; i += 3) {
      ctx.globalAlpha = 0.77 * (1 - i / 90);
      ctx.drawImage(
        sprite,
        0,
        182 - i,
        820,
        3,
        -length / 2 + Math.sin(i * 31 + t * 2.3) * length * 0.018,
        ((i - 5) * h) / 220,
        length,
        (h * 3) / 220 + 1,
      );
    }
    ctx.restore();
    ctx.drawImage(sprite, x - length / 2, y - (h * 177) / 220, length, h);
    ctx.strokeStyle = '#e2a370ab';
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(x + length * (0.19 * Math.sin(i * 6.6 + t * 0.34) - 0.35), y + 3 + i * 1.45);
      ctx.lineTo(x + length * (0.36 + 0.1 * Math.cos(i * 6.7 + t * 0.76)), y + 3 + i * 1.45);
      ctx.stroke();
    }
  }
  const paused = () => document.documentElement.classList.contains('paused');
  function tick(time: number) {
    if (!visible || paused() || document.hidden) {
      frame = 0;
      return;
    }
    if (time - prev >= (mobile ? 48 : 32)) {
      elapsed += Math.min(65, time - prev) * 0.001;
      prev = time;
      draw(elapsed);
    }
    frame = requestAnimationFrame(tick);
  }
  function start() {
    if (!frame && visible && !paused() && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    mobile = innerWidth <= 700;
    const ratio = Math.min(devicePixelRatio, mobile ? 1.5 : 1.75, 3000 / width);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(elapsed);
    start();
  }
  const watch = new ResizeObserver(resize),
    view = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      start();
    });
  const pauseWatcher = new MutationObserver(start);
  watch.observe(canvas);
  view.observe(canvas);
  pauseWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', start);
  resize();
  return () => {
    watch.disconnect();
    view.disconnect();
    pauseWatcher.disconnect();
    document.removeEventListener('visibilitychange', start);
    cancelAnimationFrame(frame);
  };
}
