// A closed trefoil tube. Its surface coordinates follow the strand so the brushed finish
// and the narrow bands stay attached to it as the visitor rotates the sculpture.
const vertexSource = `
  attribute vec3 position;
  attribute vec3 normal;
  attribute vec2 uv;
  uniform vec2 rotation;
  uniform float aspect;
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec2 vUv;
  void main() {
    float a = rotation.x, b = rotation.y, c = -0.36;
    mat3 rx = mat3(1.,0.,0., 0.,cos(b),sin(b), 0.,-sin(b),cos(b));
    mat3 ry = mat3(cos(a),0.,-sin(a), 0.,1.,0., sin(a),0.,cos(a));
    mat3 rz = mat3(cos(c),sin(c),0., -sin(c),cos(c),0., 0.,0.,1.);
    mat3 model = rz * rx * ry;
    vPoint = model * position;
    vNormal = model * normal;
    vUv = uv;
    float w = 1.0 - vPoint.z * 0.115;
    gl_Position = vec4(vPoint.x * 0.47 / aspect, vPoint.y * 0.47, -vPoint.z * 0.22, w);
  }`;

const fragmentSource = `
  precision mediump float;
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec2 vUv;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 view = normalize(vec3(0., 0., 8.7) - vPoint);
    vec3 r = reflect(-view, n);
    float band = sin(vUv.x * 6.283185 * 94.);
    float side = smoothstep(-0.9, 0.95, r.x + 0.27 * r.y);
    vec3 tint = mix(vec3(.17,.44,.94), vec3(.71,.30,.97), side);
    float facing = max(dot(n,view), 0.);
    float rim = pow(1. - facing, 2.3);
    float key = smoothstep(-.26, .48, r.y + .32 * r.x);
    float softbox = 1. - smoothstep(.06, .49, abs(r.y + .37 * r.x - .56));
    float strip = 1. - smoothstep(.015, .16, abs(r.x - .22 * r.y + .50));
    float lower = 1. - smoothstep(.025, .23, abs(r.y + .72));
    vec3 color = tint * (.27 + .47 * key + .32 * rim);
    color += vec3(.60,.67,.86) * softbox + vec3(.57,.72,.79) * strip * .83;
    color += vec3(.30,.13,.50) * lower;
    float groove = smoothstep(.55, .99, band);
    color *= 1. - .39 * groove;
    color += vec3(.13,.13,.18) * smoothstep(-.15,.25,band) * (1. - groove);
    color += vec3(.27,.26,.37) * rim;
    gl_FragColor = vec4(color, 1.);
  }`;

function center(t: number): number[] {
  const radius = 1.03 + 0.47 * Math.cos(3 * t);
  return [radius * Math.cos(2 * t), radius * Math.sin(2 * t), 0.62 * Math.sin(3 * t)];
}

function unit(vector: number[]): number[] {
  const length = Math.hypot(...vector);
  return vector.map((value) => value / length);
}

function cross(a: number[], b: number[]): number[] {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function makeTube() {
  const steps = 288,
    sides = 32;
  const vertices: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const p = center(t),
      next = center(t + 0.001);
    const tangent = unit(next.map((value, axis) => value - p[axis]));
    const across = unit(cross(tangent, [0, 0, 1]));
    const up = cross(tangent, across);
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const n = across.map((value, axis) => value * Math.cos(a) + up[axis] * Math.sin(a));
      vertices.push(...p.map((value, axis) => value + 0.29 * n[axis]), ...n, i / steps, j / sides);
      if (i < steps && j < sides) {
        const k = i * (sides + 1) + j;
        indices.push(k, k + 1, k + sides + 1, k + 1, k + sides + 2, k + sides + 1);
      }
    }
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function createKnotRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  const vertexBuffer = gl.createBuffer(),
    indexBuffer = gl.createBuffer();
  const dispose = () => {
    gl.deleteBuffer(vertexBuffer);
    gl.deleteBuffer(indexBuffer);
    gl.deleteProgram(program);
  };
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      dispose();
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!vertexBuffer || !indexBuffer || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }
  const mesh = makeTube();
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  for (const [name, size, offset] of [
    ['position', 3, 0],
    ['normal', 3, 3],
    ['uv', 2, 6],
  ] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset * 4);
  }
  const rotation = gl.getUniformLocation(program, 'rotation');
  const aspect = gl.getUniformLocation(program, 'aspect');
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(yaw: number, pitch: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(aspect, canvas.width / canvas.height);
      gl.uniform2f(rotation, yaw, pitch);
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose,
  };
}
