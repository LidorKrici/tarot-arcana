import{a as _}from"/tarot-arcana/assets/chunk-TRH32JCX.js";import{a as D,c as Y}from"/tarot-arcana/assets/chunk-DZZ67TYD.js";import{F as I,J as S,O as J,P as K,W as O,c as k,g as z,o as T,p as F,q as y,r as j,v as X,z as R}from"/tarot-arcana/assets/chunk-QQEDKLCX.js";import{a as x,g as q,h as N}from"/tarot-arcana/assets/chunk-FFUOO4K5.js";import{a as ie}from"/tarot-arcana/assets/chunk-LALLZKK5.js";import{b as M}from"/tarot-arcana/assets/chunk-XQKJTES3.js";var b=M(ie(),1);var Z=M(D(),1),ne=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,re=`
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
}`,Q=`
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
}`,ae=`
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
}`,se=`
precision highp float;
varying vec3 vColor;
varying float vTwinkle;
uniform float uLight;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 col = mix(vec3(1.0, 0.82, 0.45), vec3(0.7, 0.5, 0.2), uLight);
  gl_FragColor = vec4(col, a * a * 0.85 * vTwinkle);
}`;function B(l,d,c,p,e=1){let g=p,t=()=>(g=g*1664525+1013904223>>>0,g/4294967296),u=new Float32Array(l*3),H=new Float32Array(l),o=new Float32Array(l),m=new Float32Array(l*3),r=[new T("#fff4dc"),new T("#dce6ff"),new T("#ffd98c"),new T("#ffffff")];for(let i=0;i<l;i++){u[i*3]=(t()-.5)*d*1.8,u[i*3+1]=(t()-.5)*d,u[i*3+2]=-(c[0]+t()*(c[1]-c[0]));let P=t()<.06;H[i]=(P?3+t()*3.5:.7+t()*1.6)*e,o[i]=t();let h=r[Math.floor(t()*r.length)];m.set([h.r,h.g,h.b],i*3)}let s=new j;return s.setAttribute("position",new y(u,3)),s.setAttribute("aSize",new y(H,1)),s.setAttribute("aPhase",new y(o,1)),s.setAttribute("aColor",new y(m,3)),s}function fe(){let l=(0,b.useRef)(null),{theme:d}=Y(),c=(0,b.useRef)(d);return c.current=d,(0,b.useEffect)(()=>{let p=l.current;if(!p)return;let e;try{e=new O({antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{p.dataset.fallback="true";return}let g=q(),t=Math.min(window.devicePixelRatio||1,N()?1.75:1);e.setPixelRatio(t),e.setClearColor(329231,1),p.appendChild(e.domElement);let u=new F,H=new J,o=new S({vertexShader:ne,fragmentShader:re,uniforms:{uTime:{value:0},uRes:{value:new z(1,1)},uMouse:{value:new z(.62,.42)},uScroll:{value:0},uLight:{value:c.current==="light"?1:0},uPulse:{value:0}},depthTest:!1,depthWrite:!1});u.add(new X(new I(2,2),o));let m=new F,r=new K(55,1,.1,400);r.position.set(0,0,10);let s={uTime:{value:0},uPixel:{value:t},uLight:o.uniforms.uLight},i=new S({vertexShader:Q,fragmentShader:ae,uniforms:s,transparent:!0,depthWrite:!1,blending:k}),P=new R(B(1600,220,[80,180],7),i),h=new R(B(420,90,[20,60],19),i),U=new S({vertexShader:Q,fragmentShader:se,uniforms:s,transparent:!0,depthWrite:!1,blending:k}),C=new R(B(70,26,[3,14],31,.16),U);m.add(P,h,C);let n={x:.62,y:.42,tx:.62,ty:.42},v={x:0,y:0},w=0,W=0;function L(){let a=window.innerWidth,E=window.innerHeight;e.setSize(a,E,!1),e.domElement.style.width="100%",e.domElement.style.height="100%",o.uniforms.uRes.value.set(a*t,E*t),r.aspect=a/E,r.updateProjectionMatrix()}L();let G=a=>{n.tx=a.clientX/window.innerWidth,n.ty=1-a.clientY/window.innerHeight},V=()=>{w=window.scrollY};window.addEventListener("resize",L),window.addEventListener("pointermove",G,{passive:!0}),window.addEventListener("scroll",V,{passive:!0});let $=_.on("pulse",()=>{x.fromTo(o.uniforms.uPulse,{value:1.6},{value:0,duration:2.4,ease:"power2.out"})}),ee=_.on("warp",()=>{x.fromTo({v:0},{v:0},{v:1,duration:1.1,ease:"power3.out",onUpdate(){W=1-this.targets()[0].v}})}),f=0,A=(a,E)=>{if(document.hidden)return;let te=Math.min(E,50)/1e3;f+=g?0:te,n.x+=(n.tx-n.x)*.04,n.y+=(n.ty-n.y)*.04,v.x+=((n.x-.5)*1.4-v.x)*.05,v.y+=((n.y-.5)*.9-v.y)*.05;let oe=c.current==="light"?1:0;o.uniforms.uLight.value+=(oe-o.uniforms.uLight.value)*.08,o.uniforms.uTime.value=f,o.uniforms.uMouse.value.set(n.x,n.y),o.uniforms.uScroll.value=w,s.uTime.value=f,r.position.x=v.x,r.position.y=v.y-w*.004,r.position.z=10-W*6,r.lookAt(v.x*.3,-w*.004,0),P.rotation.z=f*.004,h.rotation.z=-f*.007,C.position.y=(f*.35+w*.01)%14-7,C.rotation.y=f*.05,e.autoClear=!1,e.clear(),e.render(u,H),e.render(m,r)};return x.ticker.add(A),A(0,16),()=>{x.ticker.remove(A),$(),ee(),window.removeEventListener("resize",L),window.removeEventListener("pointermove",G),window.removeEventListener("scroll",V),m.traverse(a=>{a instanceof R&&a.geometry.dispose()}),i.dispose(),U.dispose(),o.dispose(),e.dispose(),e.domElement.remove()}},[]),(0,Z.jsx)("div",{className:"cosmos",ref:l,"aria-hidden":"true"})}export{fe as Cosmos};
