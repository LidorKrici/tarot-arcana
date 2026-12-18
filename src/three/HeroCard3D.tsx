import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { TarotCard } from '../data/types';
import { CardFace } from '../components/CardFace';
import { sparkBurst } from '../components/Ornaments';
import { backTexture, glowTexture } from './textures';
import { gsap, reducedMotion, finePointer } from '../motion/gsap';
import { useSettings } from '../lib/settings';
import { cosmos } from './bus';

interface Props {
  card: TarotCard;
  faceDown: boolean;
  reversed: boolean;
  onActivate?: () => void;
  label: string;
  /** The turning gold orbits and motes around the card. */
  orbits?: boolean;
}

const W = 1.6;
const H = (W * 1030) / 600;
const DEPTH = 0.028;

function roundedRect(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** A flat face of the card with UVs stretched over the whole rounded rectangle. */
function faceGeometry(shape: THREE.Shape): THREE.ShapeGeometry {
  const g = new THREE.ShapeGeometry(shape, 10);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + W / 2) / W, (pos.getY(i) + H / 2) / H);
  uv.needsUpdate = true;
  return g;
}

/**
 * The card of the day as a real object in 3D space: a lacquered card with gilded edges,
 * floating inside turning orbits of gold, lit by a lamp that follows the pointer.
 * Revealing it lifts it off the table and spins it over.
 */
export function HeroCard3D({ card, faceDown, reversed, onActivate, label, orbits: withOrbits = true }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ setFront: (url: string) => void; flip: (down: boolean, animate: boolean) => void; turn: (reversed: boolean, animate: boolean) => void } | null>(null);
  const shownReversed = useRef<boolean | undefined>(undefined);
  const shown = useRef<boolean | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const { theme } = useSettings();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      return;
    }
    const still = reducedMotion();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, finePointer() ? 2 : 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.domElement.className = 'card3d-canvas';
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.42;
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0, 7.4);

    // Lights: a warm lamp that follows the pointer, and a cool rim from behind.
    scene.add(new THREE.AmbientLight(0xffffff, 0.22));
    const lamp = new THREE.PointLight(0xffd59a, 9, 14, 1.6);
    lamp.position.set(1.5, 1.5, 3.2);
    scene.add(lamp);
    const rim = new THREE.DirectionalLight(0x8fa6ff, 1.6);
    rim.position.set(-3, 2, -4);
    scene.add(rim);

    // The card.
    const shape = roundedRect(W, H, 0.075);
    const loader = new THREE.TextureLoader();
    const frontMat = new THREE.MeshPhysicalMaterial({ roughness: 0.45, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.25, color: 0xffffff });
    const backMat = new THREE.MeshPhysicalMaterial({ roughness: 0.5, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.28, color: 0xffffff });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a94e, metalness: 1, roughness: 0.26 });
    const faceGeo = faceGeometry(shape);
    const edgeGeo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 10 });
    const front = new THREE.Mesh(faceGeo, frontMat);
    front.position.z = DEPTH / 2 + 0.0008;
    const back = new THREE.Mesh(faceGeo, backMat);
    back.rotation.y = Math.PI;
    back.position.z = -DEPTH / 2 - 0.0008;
    const edge = new THREE.Mesh(edgeGeo, goldMat);
    edge.position.z = -DEPTH / 2;
    const cardObj = new THREE.Group();
    cardObj.add(front, back, edge);
    const flipper = new THREE.Group();
    flipper.add(cardObj);
    const floater = new THREE.Group();
    floater.add(flipper);
    scene.add(floater);

    backTexture().then((tex) => {
      backMat.map = tex;
      backMat.needsUpdate = true;
    });

    let frontTex: THREE.Texture | null = null;
    const setFront = (url: string) => {
      loader.load(url, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        frontTex?.dispose();
        frontTex = tex;
        frontMat.map = tex;
        frontMat.needsUpdate = true;
      });
    };

    // A soft halo behind the card.
    const haloTex = glowTexture();
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    halo.scale.set(6.2, 6.2, 1);
    halo.position.z = -1.2;
    scene.add(halo);

    // Three gold orbits with a body travelling on each.
    const orbitGroup = new THREE.Group();
    orbitGroup.visible = withOrbits;
    scene.add(orbitGroup);
    const orbits: { pivot: THREE.Group; speed: number }[] = [];
    const bodyGlows: THREE.Sprite[] = [];
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe8c27a, transparent: true, opacity: 0.55 });
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0xfff1cc });
    const rings = [
      { r: 1.85, tilt: [1.2, 0.3, 0.2], speed: 0.22 },
      { r: 2.05, tilt: [1.35, -0.55, -0.4], speed: -0.15 },
      { r: 2.28, tilt: [1.05, 0.9, 0.6], speed: 0.1 },
    ];
    for (const spec of rings) {
      const tilt = new THREE.Group();
      tilt.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.r, 0.0065, 6, 220), ringMat);
      const pivot = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 18), bodyMat);
      body.position.x = spec.r;
      const bodyGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      bodyGlow.scale.set(0.7, 0.7, 1);
      body.add(bodyGlow);
      bodyGlows.push(bodyGlow);
      pivot.add(body);
      tilt.add(ring, pivot);
      orbitGroup.add(tilt);
      orbits.push({ pivot, speed: spec.speed });
    }

    // Gold motes circling the card.
    const moteCount = 90;
    const motePos = new Float32Array(moteCount * 3);
    const moteSeed = Array.from({ length: moteCount }, (_, i) => ({ r: 1.3 + ((i * 37) % 100) / 70, a: (i / moteCount) * Math.PI * 2, y: (((i * 53) % 100) / 100 - 0.5) * 3.6, s: 0.15 + ((i * 17) % 10) / 40 }));
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xffd98c, size: 0.035, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    motes.visible = withOrbits;
    scene.add(motes);

    // Flip state: 0 is face up, PI is face down.
    const state = { flip: Math.PI, lift: 0 };
    const flip = (down: boolean, animate: boolean) => {
      gsap.killTweensOf(state);
      if (!animate || still) {
        state.flip = down ? Math.PI : 0;
        state.lift = 0;
        return;
      }
      if (!down) {
        state.flip = Math.PI * 3;
        gsap
          .timeline()
          .to(state, { lift: 1, duration: 0.55, ease: 'power2.out' }, 0)
          .to(state, { flip: 0, duration: 1.7, ease: 'expo' }, 0.05)
          .to(state, { lift: 0, duration: 0.9, ease: 'power3.inOut' }, 0.95)
          .add(() => {
            cosmos.emit('pulse');
            sparkBurst(el, 44);
          }, 1.05);
      } else {
        gsap.to(state, { flip: Math.PI, duration: 1, ease: 'turn' });
      }
    };
    // Reversed: the card turns end over end in the air.
    const turn = (isReversed: boolean, animate: boolean) => {
      gsap.killTweensOf(cardObj.rotation);
      const target = isReversed ? Math.PI : 0;
      if (!animate || still) {
        cardObj.rotation.z = target;
        return;
      }
      gsap
        .timeline()
        .to(state, { lift: 0.7, duration: 0.4, ease: 'power2.out' }, 0)
        .to(cardObj.rotation, { z: target, x: '+=' + Math.PI * 2, duration: 1.2, ease: 'expo' }, 0.05)
        .to(state, { lift: 0, duration: 0.7, ease: 'power3.inOut' }, 0.7)
        .add(() => cosmos.emit('pulse'), 0.6);
    };
    api.current = { setFront, flip, turn };

    // Pointer: the card leans toward it, the lamp follows it.
    const aim = { x: 0, y: 0, tx: 0, ty: 0 };
    const touch = !finePointer();
    let lastMove = -10;
    let lastScroll = window.scrollY;
    const onMove = (e: PointerEvent) => {
      lastMove = performance.now() / 1000;
      const r = el.getBoundingClientRect();
      aim.tx = gsap.utils.clamp(-1.4, 1.4, ((e.clientX - r.left) / r.width - 0.5) * 2);
      aim.ty = gsap.utils.clamp(-1.4, 1.4, ((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the whole card in frame on tall, narrow screens.
      // Without orbits around it, the card can come closer and fill its stage.
      const baseZ = withOrbits ? 7.4 : 5.5;
      camera.position.z = width / height < 0.8 ? baseZ / (width / height / 0.8) : baseZ;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    let time = 0;
    const render = (_t: number, delta: number) => {
      if (!visible || document.hidden) return;
      const dt = Math.min(delta, 50) / 1000;
      if (!still) time += dt;
      if (touch && !still && performance.now() / 1000 - lastMove > 1.4) {
        // No finger on it: a slow figure-eight, plus a lean that follows the scroll.
        const sy = window.scrollY;
        const kick = gsap.utils.clamp(-0.9, 0.9, (sy - lastScroll) * 0.04);
        lastScroll = sy;
        aim.tx = Math.sin(time * 0.42) * 0.6;
        aim.ty = Math.sin(time * 0.84) * 0.25 + kick;
      }
      aim.x += (aim.tx - aim.x) * 0.06;
      aim.y += (aim.ty - aim.y) * 0.06;
      floater.position.y = Math.sin(time * 0.9) * 0.07;
      floater.position.z = state.lift * 1.3;
      floater.rotation.x = aim.y * 0.28 + Math.sin(time * 0.6) * 0.03;
      floater.rotation.y = aim.x * 0.42;
      floater.rotation.z = Math.sin(time * 0.45) * 0.025 - state.lift * 0.12;
      flipper.rotation.y = state.flip;
      lamp.position.set(aim.x * 3.2, -aim.y * 2.6 + 0.6, 3.4);
      // Additive light glows on a night sky but only fogs a parchment page.
      const light = themeRef.current === 'light';
      halo.visible = !light;
      for (const g of bodyGlows) g.visible = !light;
      bodyMat.color.setHex(light ? 0xb8862f : 0xfff1cc);
      motes.visible = withOrbits && !light;
      ringMat.color.setHex(light ? 0x9a7430 : 0xe8c27a);
      ringMat.opacity = light ? 0.75 : 0.55;
      halo.material.opacity = 0.6 + state.lift * 0.7;
      orbitGroup.rotation.y = aim.x * 0.18;
      orbitGroup.rotation.x = aim.y * 0.12;
      for (const o of orbits) o.pivot.rotation.z = time * o.speed * Math.PI;
      for (let i = 0; i < moteCount; i++) {
        const m = moteSeed[i];
        const a = m.a + time * m.s;
        motePos[i * 3] = Math.cos(a) * m.r;
        motePos[i * 3 + 1] = m.y + Math.sin(time * 0.5 + i) * 0.08;
        motePos[i * 3 + 2] = Math.sin(a) * m.r * 0.6;
      }
      moteGeo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    gsap.ticker.add(render);

    return () => {
      gsap.ticker.remove(render);
      gsap.killTweensOf(state);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      api.current = null;
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) o.geometry.dispose();
      });
      [frontMat, backMat, goldMat, ringMat, bodyMat].forEach((m) => m.dispose());
      frontTex?.dispose();
      backMat.map?.dispose();
      haloTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  // Keep the front face in step with the card shown.
  useEffect(() => {
    api.current?.setFront(card.image);
  }, [card.image, failed]);

  useEffect(() => {
    if (!api.current) return;
    const before = shownReversed.current;
    shownReversed.current = reversed;
    api.current.turn(reversed, before !== undefined && before !== reversed);
  }, [reversed, failed]);

  // Turn the card when it is revealed; the first state is set without animation.
  useEffect(() => {
    if (!api.current) return;
    const before = shown.current;
    shown.current = faceDown;
    api.current.flip(faceDown, before !== undefined && before !== faceDown);
  }, [faceDown, failed]);

  if (failed) {
    return (
      <div className="card3d card3d-fallback">
        <CardFace card={card} reversed={reversed} faceDown={faceDown} tilt sparks onClick={onActivate} label={label} eager />
      </div>
    );
  }

  return (
    <div className="card3d" ref={host}>
      {onActivate ? <button type="button" className="card3d-hit" onClick={onActivate} aria-label={label} data-cursor-label={faceDown ? '✦' : undefined} /> : <span className="visually-hidden">{label}</span>}
    </div>
  );
}
