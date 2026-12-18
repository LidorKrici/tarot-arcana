import * as THREE from 'three';
import { ATLAS_COLS, ATLAS_ROWS } from './atlas';

/** Card width over height. */
export const CARD_ASPECT = 600 / 1030;

const VERT = /* glsl */ `
attribute vec2 aCell;
attribute vec3 aTint;
attribute float aGroup;
attribute float aHover;
varying vec2 vUv;
varying vec2 vCell;
varying vec3 vTint;
varying float vGroup;
varying float vHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vDepth;
void main() {
  vUv = uv;
  vCell = aCell;
  vTint = aTint;
  vGroup = aGroup;
  vHover = aHover;
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix * instanceMatrix) * normal);
  vView = normalize(cameraPosition - world.xyz);
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

// Rounded corners, a gilded rim, a lamp, a glint, and fading with distance, all in one pass.
const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uAtlas;
uniform sampler2D uBack;
uniform vec3 uLight;
uniform float uTint;
uniform float uMinor;
uniform float uMajor;
uniform float uFar;
uniform float uTime;
varying vec2 vUv;
varying vec2 vCell;
varying vec3 vTint;
varying float vGroup;
varying float vHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vDepth;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(1.0, ${(1 / CARD_ASPECT).toFixed(4)});
  float d = roundedBox(p, vec2(0.5, ${(0.5 / CARD_ASPECT).toFixed(4)}), 0.045);
  if (d > 0.0) discard;

  vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 col;
  if (gl_FrontFacing) {
    vec2 uv = vec2((vCell.x + vUv.x) / ${ATLAS_COLS.toFixed(1)}, 1.0 - (vCell.y + 1.0 - vUv.y) / ${ATLAS_ROWS.toFixed(1)});
    col = texture2D(uAtlas, uv).rgb;
  } else {
    col = texture2D(uBack, vec2(1.0 - vUv.x, vUv.y)).rgb;
  }

  vec3 l = normalize(uLight);
  float diff = max(dot(n, l), 0.0);
  float spec = pow(max(dot(reflect(-l, n), vView), 0.0), 28.0);
  col *= 0.5 + 0.6 * diff;
  col += vec3(1.0, 0.86, 0.6) * spec * 0.35;

  // The gilded rim, tinted by the card's element when the scene asks for it.
  vec3 gold = vec3(0.86, 0.66, 0.3);
  vec3 rimCol = mix(gold, vTint, uTint);
  float rim = smoothstep(-0.022, -0.008, d);
  col = mix(col, rimCol * (0.8 + 0.5 * diff + spec), rim);
  col += rimCol * vHover * 0.35 * (0.5 + 0.5 * sin(uTime * 4.0));
  col += rimCol * uTint * 0.12;

  float groupAlpha = mix(uMinor, uMajor, vGroup);
  float fade = 1.0 - smoothstep(uFar * 0.55, uFar, vDepth);
  gl_FragColor = vec4(col, groupAlpha * fade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createDeckMaterial(atlas: THREE.Texture, back: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uAtlas: { value: atlas },
      uBack: { value: back },
      uLight: { value: new THREE.Vector3(0.4, 0.8, 0.6) },
      uTint: { value: 0 },
      uMinor: { value: 1 },
      uMajor: { value: 1 },
      uFar: { value: 80 },
      uTime: { value: 0 },
    },
    side: THREE.DoubleSide,
    transparent: true,
  });
}
