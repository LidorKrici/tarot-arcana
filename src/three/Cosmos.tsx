import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, finePointer } from '../motion/gsap';
import { cosmos } from './bus';

const NEBULA_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// Domain-warped fractal noise: slow nebula clouds, lit by a golden glow that follows the pointer.
const NEBULA_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uScroll;
uniform float uLight;
uniform float uPulse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 6; i++) { v += a * noise(p); p = r * p * 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  p.y += uScroll * 0.00018;
  float t = uTime * 0.025;

  vec2 q = vec2(fbm(p * 1.6 + t), fbm(p * 1.6 - t + 4.7));
  vec2 r = vec2(fbm(p * 1.9 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3), fbm(p * 1.9 + 3.0 * q + vec2(8.3, 2.8) - t));
  float n = fbm(p * 1.4 + 2.6 * r);

  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float glow = exp(-2.6 * length(p - m)) * (0.55 + 0.45 * uPulse);

  vec3 night = mix(vec3(0.025, 0.028, 0.075), vec3(0.06, 0.05, 0.16), smoothstep(0.2, 0.9, n));
  night = mix(night, vec3(0.2, 0.09, 0.32), smoothstep(0.55, 1.0, n * r.x) * 0.75);
  night = mix(night, vec3(0.05, 0.17, 0.3), smoothstep(0.5, 1.0, q.y * n) * 0.6);
  night += vec3(0.95, 0.7, 0.32) * glow * 0.2 * smoothstep(0.25, 0.95, n);
  night += vec3(0.85, 0.62, 0.3) * pow(smoothstep(0.62, 1.0, n), 3.0) * 0.18;

  vec3 day = mix(vec3(0.965, 0.93, 0.86), vec3(0.93, 0.86, 0.74), smoothstep(0.25, 0.95, n));
  day = mix(day, vec3(0.86, 0.74, 0.52), smoothstep(0.6, 1.0, n * r.x) * 0.45);
  day += vec3(0.9, 0.72, 0.4) * glow * 0.12;

  // Aurora: three slow curtains of green and violet light high in the sky, rippling sideways.
  vec3 aurora = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float base = 0.66 + fi * 0.07 + 0.05 * sin(p.x * (1.6 + fi * 0.5) + t * (5.0 + fi * 2.0));
    float wob = fbm(vec2(p.x * 2.4 + t * 6.0 + fi * 3.0, fi + t * 2.0));
    float h = uv.y - base - (wob - 0.5) * 0.12;
    float curtain = exp(-h * h * 160.0) + exp(-max(h, 0.0) * 9.0) * step(0.0, h) * 0.35 * exp(-h * h * 20.0);
    float rays = 0.55 + 0.45 * fbm(vec2(p.x * 14.0 + t * 12.0 + fi * 7.0, t * 3.0));
    vec3 tint = mix(vec3(0.12, 0.95, 0.62), vec3(0.62, 0.32, 1.0), fi * 0.5);
    aurora += tint * curtain * rays;
  }
  night += aurora * 0.11 * (0.8 + 0.2 * sin(uTime * 0.3));

  vec3 col = mix(night, day, uLight);
  float vig = smoothstep(1.25, 0.2, length(p * vec2(0.85, 1.0)));
  col *= mix(0.55, 1.0, vig) * mix(1.0, 1.04, uLight);
  // Film grain, so gradients never band.
  col += (hash(uv * uRes + fract(uTime)) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}`;

const STAR_VERT = /* glsl */ `
attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;
uniform float uTime;
uniform float uPixel;
varying vec3 vColor;
varying float vTwinkle;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase) + aPhase * 30.0);
  gl_PointSize = aSize * uPixel * (300.0 / -mv.z);
  vColor = aColor;
}`;

const STAR_FRAG = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying float vTwinkle;
uniform float uLight;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.0, d);
  float cross = max(smoothstep(0.06, 0.0, abs(c.x)) * smoothstep(0.5, 0.1, abs(c.y)), smoothstep(0.06, 0.0, abs(c.y)) * smoothstep(0.5, 0.1, abs(c.x)));
  float a = (pow(core, 3.0) + cross * 0.35) * vTwinkle;
  vec3 col = mix(vColor, vec3(0.62, 0.45, 0.18), uLight);
  gl_FragColor = vec4(col, a * mix(1.0, 0.55, uLight));
}`;

const DUST_FRAG = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying float vTwinkle;
uniform float uLight;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 col = mix(vec3(1.0, 0.82, 0.45), vec3(0.7, 0.5, 0.2), uLight);
  gl_FragColor = vec4(col, a * a * 0.85 * vTwinkle);
}`;

function makeStars(count: number, spread: number, depth: [number, number], seed: number, sizeScale = 1) {
  let s = seed;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const pos = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const phase = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const palette = [new THREE.Color('#fff4dc'), new THREE.Color('#dce6ff'), new THREE.Color('#ffd98c'), new THREE.Color('#ffffff')];
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * spread * 1.8;
    pos[i * 3 + 1] = (rand() - 0.5) * spread;
    pos[i * 3 + 2] = -(depth[0] + rand() * (depth[1] - depth[0]));
    const big = rand() < 0.06;
    size[i] = (big ? 3 + rand() * 3.5 : 0.7 + rand() * 1.6) * sizeScale;
    phase[i] = rand();
    const c = palette[Math.floor(rand() * palette.length)];
    color.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  g.setAttribute('aColor', new THREE.BufferAttribute(color, 3));
  return g;
}

/**
 * The living backdrop behind every screen, drawn with WebGL:
 * a shader nebula, three depths of twinkling stars and a drift of gold dust,
 * all moving with the pointer and the scroll. Falls back to a CSS gradient without WebGL.
 */
export function Cosmos() {
  const host = useRef<HTMLDivElement>(null);
  const { theme } = useSettings();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    } catch {
      el.dataset.fallback = 'true';
      return;
    }
    const still = reducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, finePointer() ? 1.75 : 1);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x05060f, 1);
    el.appendChild(renderer.domElement);

    // Layer 1: the nebula, a full-screen quad in its own scene.
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.Camera();
    const nebula = new THREE.ShaderMaterial({
      vertexShader: NEBULA_VERT,
      fragmentShader: NEBULA_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0.62, 0.42) },
        uScroll: { value: 0 },
        uLight: { value: themeRef.current === 'light' ? 1 : 0 },
        uPulse: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    });
    bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), nebula));

    // Layer 2: stars and dust in a perspective scene, so they parallax by depth.
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
    camera.position.set(0, 0, 10);
    const starUniforms = { uTime: { value: 0 }, uPixel: { value: dpr }, uLight: nebula.uniforms.uLight };
    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const far = new THREE.Points(makeStars(1600, 220, [80, 180], 7), starMat);
    const near = new THREE.Points(makeStars(420, 90, [20, 60], 19), starMat);
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERT,
      fragmentShader: DUST_FRAG,
      uniforms: starUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(makeStars(70, 26, [3, 14], 31, 0.16), dustMat);
    scene.add(far, near, dust);

    const pointer = { x: 0.62, y: 0.42, tx: 0.62, ty: 0.42 };
    const look = { x: 0, y: 0 };
    let scroll = 0;
    let warp = 0;

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      nebula.uniforms.uRes.value.set(w * dpr, h * dpr);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth;
      pointer.ty = 1 - e.clientY / window.innerHeight;
    };
    const onScroll = () => {
      scroll = window.scrollY;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Other parts of the app can ask the sky to pulse (a card revealed) or warp (a page change).
    const offPulse = cosmos.on('pulse', () => {
      gsap.fromTo(nebula.uniforms.uPulse, { value: 1.6 }, { value: 0, duration: 2.4, ease: 'power2.out' });
    });
    const offWarp = cosmos.on('warp', () => {
      gsap.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: 1.1, ease: 'power3.out', onUpdate() { warp = 1 - (this.targets()[0] as { v: number }).v; } });
    });

    let time = 0;
    const render = (_t: number, delta: number) => {
      if (document.hidden) return;
      const dt = Math.min(delta, 50) / 1000;
      time += still ? 0 : dt;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      look.x += ((pointer.x - 0.5) * 1.4 - look.x) * 0.05;
      look.y += ((pointer.y - 0.5) * 0.9 - look.y) * 0.05;
      const light = themeRef.current === 'light' ? 1 : 0;
      nebula.uniforms.uLight.value += (light - nebula.uniforms.uLight.value) * 0.08;
      nebula.uniforms.uTime.value = time;
      nebula.uniforms.uMouse.value.set(pointer.x, pointer.y);
      nebula.uniforms.uScroll.value = scroll;
      starUniforms.uTime.value = time;
      camera.position.x = look.x;
      camera.position.y = look.y - scroll * 0.004;
      camera.position.z = 10 - warp * 6;
      camera.lookAt(look.x * 0.3, -scroll * 0.004, 0);
      far.rotation.z = time * 0.004;
      near.rotation.z = -time * 0.007;
      dust.position.y = ((time * 0.35 + scroll * 0.01) % 14) - 7;
      dust.rotation.y = time * 0.05;
      renderer.autoClear = false;
      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(render);
    render(0, 16);

    return () => {
      gsap.ticker.remove(render);
      offPulse();
      offWarp();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      scene.traverse((o) => {
        if (o instanceof THREE.Points) o.geometry.dispose();
      });
      starMat.dispose();
      dustMat.dispose();
      nebula.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="cosmos" ref={host} aria-hidden="true" />;
}
