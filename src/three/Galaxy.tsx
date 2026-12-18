import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { CARDS } from '../data/cards';
import type { TarotCard } from '../data/types';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, useGSAP, finePointer } from '../motion/gsap';
import { loadAtlas } from './atlas';
import { CARD_ASPECT, createDeckMaterial } from './deckMaterial';
import { backTexture, glowTexture } from './textures';

const TINT: Record<string, [number, number, number]> = {
  wands: [0.98, 0.46, 0.2],
  cups: [0.32, 0.62, 0.98],
  swords: [0.96, 0.86, 0.42],
  pentacles: [0.36, 0.82, 0.5],
  major: [0.9, 0.7, 0.34],
};
const SUIT_ORDER = ['wands', 'cups', 'swords', 'pentacles'];

/** Where every card sits in the galaxy: the majors in a ring around the core, each suit along its own arm. */
function layout(card: TarotCard): { pos: THREE.Vector3; rot: THREE.Euler; scale: number } {
  if (card.arcana === 'major') {
    const a = (card.number / 22) * Math.PI * 2;
    const r = 3.1;
    return {
      pos: new THREE.Vector3(Math.cos(a) * r, 0.55 + Math.sin(card.number * 1.7) * 0.22, Math.sin(a) * r),
      rot: new THREE.Euler(0, Math.PI / 2 - a, 0),
      scale: 1,
    };
  }
  const s = SUIT_ORDER.indexOf(card.suit!);
  const k = card.number - 1;
  const theta = (s * Math.PI) / 2 + k * 0.34 + 0.4;
  const r = 5.6 + k * 1.05;
  return {
    pos: new THREE.Vector3(Math.cos(theta) * r, Math.sin(k * 1.3 + s) * 0.55, Math.sin(theta) * r),
    rot: new THREE.Euler(-0.08, Math.PI / 2 - theta + 0.55, Math.sin(k + s) * 0.12),
    scale: 0.86,
  };
}

// The camera's flight: from far above the whole galaxy, down along an arm, to the ring of majors at the core.
const PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 30, 33),
  new THREE.Vector3(21, 10, 15),
  new THREE.Vector3(13, 2.6, -5),
  new THREE.Vector3(-7, 2.3, -9),
  new THREE.Vector3(-2, 1.7, 8.5),
  new THREE.Vector3(0, 1.1, 5.6),
]);
const AIM = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(4, 0, 0),
  new THREE.Vector3(2, 0.4, -11),
  new THREE.Vector3(0, 0.5, 0),
  new THREE.Vector3(0, 0.6, 0),
  new THREE.Vector3(0, 0.8, 0),
]);

/**
 * All 78 cards as a spiral galaxy. Scrolling flies the camera through it: the whole deck from above,
 * the four suits as glowing arms, then into the core where the major arcana stand in a ring.
 * Every card can be hovered and opened.
 */
export function Galaxy() {
  const { t, tl } = useSettings();
  const navigate = useNavigate();
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const ctl = useRef({ t: 0, tint: 0, minor: 1, major: 1 });
  const [hover, setHover] = useState<TarotCard | null>(null);
  const [failed, setFailed] = useState(false);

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
    let disposed = false;
    const still = reducedMotion();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, finePointer() ? 2 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'galaxy-canvas';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 160);
    const galaxy = new THREE.Group();
    scene.add(galaxy);

    // The core: layered glows.
    const glowGold = glowTexture('255, 210, 130');
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowGold, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    core.scale.set(9, 9, 1);
    core.position.y = 0.6;
    const coreHot = core.clone();
    coreHot.scale.set(3.2, 3.2, 1);
    galaxy.add(core, coreHot);

    // Star dust along the arms, tinted by each suit's element.
    const dustCount = 2600;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const arm = i % 4;
      const k = Math.random() * 15;
      const theta = (arm * Math.PI) / 2 + k * 0.34 + 0.4 + (Math.random() - 0.5) * 0.5;
      const r = 4 + k * 1.05 + (Math.random() - 0.5) * 2.6;
      dustPos.set([Math.cos(theta) * r, (Math.random() - 0.5) * 1.4 * (1 - k / 20), Math.sin(theta) * r], i * 3);
      const tint = TINT[SUIT_ORDER[arm]];
      const mix = Math.random() * 0.6;
      dustCol.set([tint[0] * mix + (1 - mix), tint[1] * mix + (1 - mix) * 0.9, tint[2] * mix + (1 - mix) * 0.75], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    const dustMat = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
    galaxy.add(new THREE.Points(dustGeo, dustMat));

    let deck: THREE.InstancedMesh | null = null;
    let deckMat: THREE.ShaderMaterial | null = null;
    let atlasTex: THREE.Texture | null = null;
    let backTex: THREE.Texture | null = null;
    const hoverArr = new Float32Array(CARDS.length);
    // The minor arcana turn to face the camera as it flies past; the majors keep their ring.
    const minors: { i: number; pos: THREE.Vector3; scale: number; seed: number }[] = [];
    const dummy = new THREE.Object3D();
    const localCam = new THREE.Vector3();

    Promise.all([loadAtlas(), backTexture()]).then(([atlas, back]) => {
      if (disposed) {
        back.dispose();
        return;
      }
      atlasTex = new THREE.CanvasTexture(atlas.canvas);
      atlasTex.colorSpace = THREE.SRGBColorSpace;
      atlasTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      backTex = back;
      deckMat = createDeckMaterial(atlasTex, backTex);
      deckMat.uniforms.uFar.value = 70;
      const geo = new THREE.PlaneGeometry(1, 1 / CARD_ASPECT);
      const cells = new Float32Array(CARDS.length * 2);
      const tints = new Float32Array(CARDS.length * 3);
      const groups = new Float32Array(CARDS.length);
      deck = new THREE.InstancedMesh(geo, deckMat, CARDS.length);
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      CARDS.forEach((card, i) => {
        const { pos, rot, scale } = layout(card);
        m.compose(pos, q.setFromEuler(rot), new THREE.Vector3(scale, scale, scale));
        deck!.setMatrixAt(i, m);
        const [col, row] = atlas.cell.get(card.id)!;
        cells.set([col, row], i * 2);
        tints.set(TINT[card.arcana === 'major' ? 'major' : card.suit!], i * 3);
        groups[i] = card.arcana === 'major' ? 1 : 0;
        if (card.arcana === 'minor') minors.push({ i, pos: pos.clone(), scale, seed: i * 1.7 });
      });
      geo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cells, 2));
      geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3));
      geo.setAttribute('aGroup', new THREE.InstancedBufferAttribute(groups, 1));
      const hoverAttr = new THREE.InstancedBufferAttribute(hoverArr, 1);
      hoverAttr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('aHover', hoverAttr);
      deck.instanceMatrix.needsUpdate = true;
      galaxy.add(deck);
      gsap.from(deck.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 2.2, ease: 'expo' });
    });

    // Pointer: a little parallax, and picking the card under it.
    const pointer = new THREE.Vector2(9, 9);
    const sway = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    let hovered = -1;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      sway.x = pointer.x;
      sway.y = pointer.y;
      if (tip.current) gsap.to(tip.current, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.25, ease: 'power3.out' });
    };
    const onLeave = () => {
      pointer.set(9, 9);
    };
    const onClick = () => {
      if (hovered >= 0) navigate(`/cards/${CARDS[hovered].slug}`);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('click', onClick);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = width / height < 0.8 ? 62 : 48;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: '200px' });
    io.observe(el);

    const camPos = new THREE.Vector3();
    const camAim = new THREE.Vector3();
    let time = 0;
    let lastHover = -1;
    const render = (_t: number, delta: number) => {
      if (!visible || document.hidden) return;
      const dt = Math.min(delta, 50) / 1000;
      if (!still) time += dt;
      const s = ctl.current;
      PATH.getPointAt(gsap.utils.clamp(0, 1, s.t), camPos);
      AIM.getPointAt(gsap.utils.clamp(0, 1, s.t), camAim);
      camera.position.set(camPos.x + sway.x * 0.8, camPos.y + sway.y * 0.5, camPos.z);
      camera.lookAt(camAim);
      galaxy.rotation.y = time * 0.025 + s.t * 0.9;
      core.material.rotation = time * 0.05;
      coreHot.scale.setScalar(3.2 + Math.sin(time * 1.6) * 0.25);

      if (deck && deckMat) {
        localCam.copy(camera.position);
        galaxy.worldToLocal(localCam);
        for (const mc of minors) {
          dummy.position.copy(mc.pos);
          dummy.position.y += Math.sin(time * 0.7 + mc.seed) * 0.12;
          dummy.lookAt(localCam);
          dummy.rotateZ(Math.sin(time * 0.5 + mc.seed) * 0.12);
          dummy.scale.setScalar(mc.scale);
          dummy.updateMatrix();
          deck.setMatrixAt(mc.i, dummy.matrix);
        }
        deck.instanceMatrix.needsUpdate = true;
        deckMat.uniforms.uTime.value = time;
        deckMat.uniforms.uTint.value = s.tint;
        deckMat.uniforms.uMinor.value = s.minor;
        deckMat.uniforms.uMajor.value = s.major;
        // Light from the core outward, shifting with the flight.
        deckMat.uniforms.uLight.value.set(Math.sin(time * 0.2) * 0.4 + 0.3, 0.9, 0.5);

        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObject(deck, false)[0];
        hovered = hit?.instanceId ?? -1;
        if (hovered !== lastHover) {
          lastHover = hovered;
          setHover(hovered >= 0 ? CARDS[hovered] : null);
          el.style.cursor = hovered >= 0 ? 'pointer' : '';
        }
        let changed = false;
        for (let i = 0; i < hoverArr.length; i++) {
          const target = i === hovered ? 1 : 0;
          const next = hoverArr[i] + (target - hoverArr[i]) * 0.15;
          if (Math.abs(next - hoverArr[i]) > 0.001) {
            hoverArr[i] = next;
            changed = true;
          }
        }
        if (changed) (deck.geometry.getAttribute('aHover') as THREE.InstancedBufferAttribute).needsUpdate = true;
      }
      renderer.render(scene, camera);
    };
    gsap.ticker.add(render);

    return () => {
      disposed = true;
      gsap.ticker.remove(render);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('click', onClick);
      ro.disconnect();
      io.disconnect();
      deck?.geometry.dispose();
      deckMat?.dispose();
      atlasTex?.dispose();
      backTex?.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      glowGold.dispose();
      core.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [navigate]);

  // The scroll drives the flight and the captions.
  useGSAP(
    () => {
      const s = ctl.current;
      if (reducedMotion()) {
        s.t = 0.92;
        return;
      }
      const caps = gsap.utils.toArray<HTMLElement>('.galaxy-cap');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
      });
      tl.to(s, { t: 1, duration: 1 }, 0);
      const spans: [number, number][] = [
        [0, 0.3],
        [0.36, 0.66],
        [0.72, 1],
      ];
      caps.forEach((cap, i) => {
        const [a, b] = spans[i];
        if (i > 0) tl.fromTo(cap, { opacity: 0, y: 70, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.06, ease: 'power2.out' }, a);
        if (i < caps.length - 1) tl.to(cap, { opacity: 0, y: -70, filter: 'blur(10px)', duration: 0.06, ease: 'power2.in' }, b - 0.06);
      });
      tl.to(s, { tint: 1, major: 0.2, duration: 0.06 }, 0.36).to(s, { tint: 0, major: 1, minor: 0.15, duration: 0.06 }, 0.68);
    },
    { scope: section },
  );

  const captions = [
    { h: t('78 קלפים, יקום אחד', '78 cards, one universe'), p: t('גוללים כדי לעוף פנימה.', 'Scroll to fly in.') },
    { h: t('ארבע סדרות, ארבעה יסודות', 'Four suits, four elements'), p: t('אש, מים, אוויר ואדמה: 56 קלפים של החיים היומיומיים.', 'Fire, water, air and earth: 56 cards of everyday life.') },
    { h: t('22 קלפי הארקנה הגדולה', 'The 22 major arcana'), p: t('התחנות הגדולות של המסע. לוחצים על קלף כדי לפתוח.', 'The great stations of the journey. Click a card to open it.') },
  ];

  if (failed) return null;

  return (
    <section className="galaxy" ref={section} aria-label={t('גלקסיית הקלפים', 'The galaxy of cards')}>
      <div className="galaxy-stage">
        <div className="galaxy-host" ref={host} />
        <div className="galaxy-caps" aria-live="polite">
          {captions.map((c, i) => (
            <div key={i} className="galaxy-cap" style={i === 0 ? undefined : { opacity: 0 }}>
              <h2>{c.h}</h2>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
        <div className="galaxy-tip" ref={tip} data-on={hover ? 'true' : 'false'} aria-hidden="true">
          {hover && tl(hover.name)}
        </div>
      </div>
    </section>
  );
}
