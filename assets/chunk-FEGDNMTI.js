import{F as S,J as L,R as U,W as V,b as R,e as E,g as u,j as H,p as M,v as b}from"/tarot-arcana/assets/chunk-QQEDKLCX.js";import{a as l,g,h as y}from"/tarot-arcana/assets/chunk-FFUOO4K5.js";import{a as z}from"/tarot-arcana/assets/chunk-LALLZKK5.js";import{b as q}from"/tarot-arcana/assets/chunk-XQKJTES3.js";var P=q(z(),1);var B=".card-grid .tcard-front img, .lesson-cards .tcard-front img",D=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,W=`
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
}`;function _(){return(0,P.useEffect)(()=>{if(!y()||g())return;let s;try{s=new V({antialias:!0,alpha:!0})}catch{return}s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.outputColorSpace=E,s.domElement.className="liquid-layer",document.body.appendChild(s.domElement);let h=new M,c=new U(0,1,0,1,-1,1),a={uTex:{value:null},uMouse:{value:new u(.5,.5)},uVelocity:{value:new u},uHover:{value:0},uTime:{value:0},uAspect:{value:.58},uRadius:{value:.046}},i=new b(new S(1,1),new L({vertexShader:D,fragmentShader:W,uniforms:a,transparent:!0,side:R}));i.visible=!1,h.add(i);let d=new Map,r=null,m=null,t={x:0,y:0,px:0,py:0},p=()=>{s.setSize(window.innerWidth,window.innerHeight),c.right=window.innerWidth,c.bottom=window.innerHeight,c.updateProjectionMatrix()};p();let A=n=>{m?.kill(),m=l.to(a.uHover,{value:0,duration:.45,ease:"power2.out",onComplete:()=>{n.style.visibility="",r===n&&(r=null,i.visible=!1)}})},x=n=>{let o=n.target?.closest?.(B);if(!o||o===r||!o.complete||!o.naturalWidth)return;r&&(r.style.visibility="",m?.kill()),r=o;let e=d.get(o.currentSrc);e||(e=new H(o),e.colorSpace=E,e.needsUpdate=!0,d.set(o.currentSrc,e)),a.uTex.value=e;let f=o.closest('[data-reversed="true"]')!==null&&o.closest(".tcard")!==null;i.rotation.z=f?Math.PI:0,i.visible=!0,o.style.visibility="hidden",l.to(a.uHover,{value:1,duration:.6,ease:"power3.out",overwrite:!0});let v=()=>{o.removeEventListener("pointerleave",v),A(o)};o.addEventListener("pointerleave",v)},w=n=>{t.x=n.clientX,t.y=n.clientY},T=(n,o)=>{if(!r||!i.visible){t.px=t.x,t.py=t.y;return}let e=r.getBoundingClientRect();i.position.set(e.left+e.width/2,e.top+e.height/2,0),i.scale.set(e.width,-e.height,1),a.uAspect.value=e.width/e.height;let f=(t.x-e.left)/e.width,v=1-(t.y-e.top)/e.height;a.uMouse.value.lerp(new u(f,v),.2);let C=l.utils.clamp(-1,1,(t.x-t.px)/40),G=l.utils.clamp(-1,1,-(t.y-t.py)/40);a.uVelocity.value.lerp(new u(C,G),.15),t.px=t.x,t.py=t.y,a.uTime.value+=Math.min(o,50)/1e3,s.render(h,c)};return document.addEventListener("pointerover",x),window.addEventListener("pointermove",w,{passive:!0}),window.addEventListener("resize",p),l.ticker.add(T),()=>{document.removeEventListener("pointerover",x),window.removeEventListener("pointermove",w),window.removeEventListener("resize",p),l.ticker.remove(T),r&&(r.style.visibility=""),d.forEach(n=>n.dispose()),i.geometry.dispose(),i.material.dispose(),s.dispose(),s.domElement.remove()}},[]),null}export{_ as LiquidHover};
