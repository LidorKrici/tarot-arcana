import { useEffect } from 'react';
import * as THREE from 'three';
import { finePointer, gsap, reducedMotion } from '../motion/gsap';

/** Card images that ripple under the pointer. */
// Only pictures that sit flat on the page: the layer is drawn axis-aligned over them.
const TARGETS = '.card-grid .tcard-front img, .lesson-cards .tcard-front img';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// The picture ripples like water around the pointer, and its colour channels drift apart with the pointer's speed.
const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uMouse;
uniform vec2 uVelocity;
uniform float uHover;
uniform float uTime;
uniform float uAspect;
uniform float uRadius;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(1.0, 1.0 / uAspect);
  if (roundedBox(p, vec2(0.5, 0.5 / uAspect), uRadius) > 0.0) discard;

  vec2 toMouse = (vUv - uMouse) * vec2(1.0, 1.0 / uAspect);
  float d = length(toMouse);
  float ring = smoothstep(0.45, 0.0, d) * uHover;
  float wave = sin(d * 38.0 - uTime * 7.0) * 0.5 + 0.5;
  vec2 n = vec2(noise(vUv * 7.0 + uTime * 0.6), noise(vUv * 7.0 - uTime * 0.6 + 3.1)) - 0.5;
  vec2 offset = (n * 0.045 + normalize(toMouse + 1e-5) * wave * 0.018) * ring;

  vec2 shift = uVelocity * 0.06 * uHover;
  float r = texture2D(uTex, vUv + offset + shift).r;
  float g = texture2D(uTex, vUv + offset).g;
  float b = texture2D(uTex, vUv + offset - shift).b;
  vec3 col = vec3(r, g, b);
  col += vec3(1.0, 0.85, 0.55) * ring * wave * 0.08;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

/**
 * One transparent WebGL layer over the page. When the pointer rests on a card picture, the layer
 * draws that picture in its place, rippling and splitting into colour, and hands it back on leave.
 */
export function LiquidHover() {
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'liquid-layer';
    document.body.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1);
    const uniforms = {
      uTex: { value: null as THREE.Texture | null },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: new THREE.Vector2() },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uAspect: { value: 0.58 },
      uRadius: { value: 0.046 },
    };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, side: THREE.DoubleSide }));
    mesh.visible = false;
    scene.add(mesh);

    const textures = new Map<string, THREE.Texture>();
    let current: HTMLImageElement | null = null;
    let leaving: gsap.core.Tween | null = null;
    const mouse = { x: 0, y: 0, px: 0, py: 0 };

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.right = window.innerWidth;
      camera.bottom = window.innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();

    const release = (img: HTMLImageElement) => {
      leaving?.kill();
      leaving = gsap.to(uniforms.uHover, {
        value: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => {
          img.style.visibility = '';
          if (current === img) {
            current = null;
            mesh.visible = false;
          }
        },
      });
    };

    const onOver = (e: PointerEvent) => {
      const img = (e.target as Element | null)?.closest?.(TARGETS) as HTMLImageElement | null;
      if (!img || img === current || !img.complete || !img.naturalWidth) return;
      if (current) {
        current.style.visibility = '';
        leaving?.kill();
      }
      current = img;
      let tex = textures.get(img.currentSrc);
      if (!tex) {
        tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        textures.set(img.currentSrc, tex);
      }
      uniforms.uTex.value = tex;
      const reversed = img.closest('[data-reversed="true"]') !== null && img.closest('.tcard') !== null;
      mesh.rotation.z = reversed ? Math.PI : 0;
      mesh.visible = true;
      img.style.visibility = 'hidden';
      gsap.to(uniforms.uHover, { value: 1, duration: 0.6, ease: 'power3.out', overwrite: true });
      const leave = () => {
        img.removeEventListener('pointerleave', leave);
        release(img);
      };
      img.addEventListener('pointerleave', leave);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const render = (_t: number, delta: number) => {
      if (!current || !mesh.visible) {
        mouse.px = mouse.x;
        mouse.py = mouse.y;
        return;
      }
      const r = current.getBoundingClientRect();
      mesh.position.set(r.left + r.width / 2, r.top + r.height / 2, 0);
      mesh.scale.set(r.width, -r.height, 1);
      uniforms.uAspect.value = r.width / r.height;
      const mx = (mouse.x - r.left) / r.width;
      const my = 1 - (mouse.y - r.top) / r.height;
      uniforms.uMouse.value.lerp(new THREE.Vector2(mx, my), 0.2);
      const vx = gsap.utils.clamp(-1, 1, (mouse.x - mouse.px) / 40);
      const vy = gsap.utils.clamp(-1, 1, -(mouse.y - mouse.py) / 40);
      uniforms.uVelocity.value.lerp(new THREE.Vector2(vx, vy), 0.15);
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      uniforms.uTime.value += Math.min(delta, 50) / 1000;
      renderer.render(scene, camera);
    };

    document.addEventListener('pointerover', onOver);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);
    gsap.ticker.add(render);

    return () => {
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      gsap.ticker.remove(render);
      if (current) current.style.visibility = '';
      textures.forEach((t) => t.dispose());
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return null;
}
