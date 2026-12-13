export const DOME_VERTEX_SHADER = /* glsl */ `
varying vec3 vWorldDir;
varying vec2 vUv;

void main() {
  vUv = uv;
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const DOME_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uAccent;
uniform float uScroll;

varying vec3 vWorldDir;
varying vec2 vUv;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float valueNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm(vec3 p) {
  float val = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    val += amp * valueNoise(p);
    p = p * 2.04 + vec3(13.7, 7.1, 19.3);
    amp *= 0.5;
  }
  return val;
}

void main() {
  vec3 dir = normalize(vWorldDir);
  float horizon = 1.0 - abs(dir.y);
  float vertical = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

  vec3 flowPos = dir * 2.4 + vec3(uTime * 0.028, uScroll * 1.35, -uTime * 0.02);
  float cloud = fbm(flowPos);
  float band = smoothstep(0.28, 0.82, cloud);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.15, 0.9, vertical * 0.65 + band * 0.35));
  float accentMask = pow(horizon, 2.2) * (0.28 + 0.72 * band);
  vec3 col = mix(base, uAccent, clamp(accentMask * 0.42, 0.0, 0.48));

  float zenithDarken = smoothstep(0.35, 0.98, abs(dir.y));
  col = mix(col, vec3(0.019, 0.027, 0.039), zenithDarken * 0.75);

  gl_FragColor = vec4(col, 1.0);
}
`;

export const CORE_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uVelocity;
uniform float uScroll;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vDisplace;
varying float vRipple;

vec4 permute(vec4 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(
    permute(
      permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0)
    )
    + i.x + vec4(0.0, i1.x, i2.x, 1.0)
  );

  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float evalDisplacement(vec3 dir, vec3 pointerDir, float velBoost, out float rippleOut) {
  float scrollMorph = 1.0 + smoothstep(0.0, 0.35, uScroll) * 0.45;
  float n1 = snoise(dir * 1.55 + vec3(uTime * 0.22, -uTime * 0.16, uTime * 0.14));
  float n2 = snoise(dir * 3.1 - vec3(uTime * 0.31, uTime * 0.18, -uTime * 0.25)) * 0.42;

  float align = dot(dir, pointerDir);
  float distArc = acos(clamp(align, -1.0, 1.0));
  float ripple = sin(distArc * 8.5 - uTime * 5.2) * exp(-distArc * 1.85) * velBoost;
  rippleOut = abs(ripple);

  return (n1 * 0.19 + n2 * 0.09) * scrollMorph + ripple * 0.16;
}

void main() {
  vec3 dir = normalize(position);
  vec3 pointerDir = normalize(vec3(uPointer.x * 0.9, uPointer.y * 0.9, 0.65));
  float velBoost = 0.25 + clamp(uVelocity, 0.0, 2.0) * 0.85;

  float rippleCenter = 0.0;
  float disp = evalDisplacement(dir, pointerDir, velBoost, rippleCenter);

  // Finite-difference tangent normal perturbation for crisp metallic specular highlights
  vec3 upRef = abs(dir.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(upRef, dir));
  vec3 bitangent = normalize(cross(dir, tangent));
  float eps = 0.04;
  float rT = 0.0;
  float rB = 0.0;
  float dispT = evalDisplacement(normalize(dir + tangent * eps), pointerDir, velBoost, rT);
  float dispB = evalDisplacement(normalize(dir + bitangent * eps), pointerDir, velBoost, rB);

  vec3 posC = dir * (length(position) + disp);
  vec3 posT = normalize(dir + tangent * eps) * (length(position) + dispT);
  vec3 posB = normalize(dir + bitangent * eps) * (length(position) + dispB);
  vec3 perturbedNormal = normalize(cross(posT - posC, posB - posC));
  if (dot(perturbedNormal, dir) < 0.0) {
    perturbedNormal = -perturbedNormal;
  }

  vec4 worldPos = modelMatrix * vec4(posC, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * perturbedNormal);
  vDisplace = disp;
  vRipple = rippleCenter;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const CORE_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec3 uColorBase;
uniform vec3 uColorTeal;
uniform vec3 uColorBlue;
uniform vec3 uColorSilver;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vDisplace;
varying float vRipple;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);

  vec3 keyDir = normalize(vec3(2.8, 3.6, 3.2));
  vec3 fillDir = normalize(vec3(-3.2, -1.8, 2.0));

  float keyDiff = max(dot(N, keyDir), 0.0);
  float fillDiff = max(dot(N, fillDir), 0.0);

  vec3 H1 = normalize(keyDir + V);
  vec3 H2 = normalize(fillDir + V);
  float specKey = pow(max(dot(N, H1), 0.0), 54.0);
  float specBroad = pow(max(dot(N, H1), 0.0), 14.0);
  float specFill = pow(max(dot(N, H2), 0.0), 28.0);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
  float crest = smoothstep(-0.08, 0.24, vDisplace);

  vec3 col = uColorBase * (0.55 + keyDiff * 0.65);
  col += uColorTeal * (fillDiff * 0.24 + crest * 0.16);
  col += uColorSilver * (specKey * 0.72 + specBroad * 0.16);
  col += uColorBlue * specFill * 0.35;

  vec3 rimColor = mix(uColorTeal, uColorBlue, 0.45 + 0.35 * sin(uTime * 0.6 + vDisplace * 6.0));
  col += rimColor * fresnel * (0.95 + vRipple * 0.85);
  col += uColorBlue * clamp(vRipple * 0.45, 0.0, 0.45);

  float heroFade = 1.0 - smoothstep(0.18, 0.38, uScroll);
  gl_FragColor = vec4(col * (0.45 + 0.55 * heroFade), 1.0);
}
`;

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
attribute float aScale;
attribute float aPhase;
attribute float aColorMix;

uniform float uTime;
uniform float uPixelRatio;
uniform vec2 uPointer;
uniform float uSpeed;

varying float vAlpha;
varying float vColorMix;

void main() {
  vec3 pos = position;

  float t = uTime * uSpeed;
  pos.x += sin(t * 0.42 + aPhase) * 0.28;
  pos.y += cos(t * 0.36 + aPhase * 1.37) * 0.24;
  pos.z += sin(t * 0.24 + aPhase * 0.73) * 0.32;

  // Subtle pointer field disturbance near XY screen projection
  vec2 pointerOffset = pos.xy - uPointer * 3.8;
  float pointerDist = length(pointerOffset);
  float influence = smoothstep(3.2, 0.0, pointerDist);
  pos.xy += normalize(pointerOffset + vec2(0.0001)) * influence * 0.35;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(-mvPosition.z, 0.6);

  float nearFade = smoothstep(0.8, 2.8, depth);
  float farFade = 1.0 - smoothstep(26.0, 44.0, depth);
  vAlpha = clamp(nearFade * farFade * 0.85, 0.0, 0.9);
  vColorMix = aColorMix;

  float pointSize = aScale * uPixelRatio * (155.0 / depth);
  gl_PointSize = clamp(pointSize, 1.2, 26.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec3 uColorSilver;

varying float vAlpha;
varying float vColorMix;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float dist = length(uv);
  if (dist > 0.5) {
    discard;
  }

  float radial = smoothstep(0.5, 0.0, dist);
  float glow = pow(radial, 2.2);

  vec3 tint = mix(uColorPrimary, uColorSecondary, smoothstep(0.0, 0.65, vColorMix));
  tint = mix(tint, uColorSilver, smoothstep(0.65, 1.0, vColorMix));

  gl_FragColor = vec4(tint, glow * vAlpha);
}
`;

export const TRAIL_VERTEX_SHADER = /* glsl */ `
attribute float aAlpha;
attribute float aSize;

uniform float uPixelRatio;

varying float vAlpha;

void main() {
  vAlpha = aAlpha;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  float depth = max(-mvPosition.z, 0.5);
  gl_PointSize = clamp(aSize * uPixelRatio * (90.0 / depth), 1.0, 22.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const TRAIL_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uColorHead;
uniform vec3 uColorTail;

varying float vAlpha;

void main() {
  if (vAlpha <= 0.01) {
    discard;
  }
  vec2 uv = gl_PointCoord - vec2(0.5);
  float dist = length(uv);
  if (dist > 0.5) {
    discard;
  }

  float soft = pow(smoothstep(0.5, 0.0, dist), 2.0);
  vec3 col = mix(uColorTail, uColorHead, vAlpha);
  gl_FragColor = vec4(col, soft * vAlpha * 0.72);
}
`;
