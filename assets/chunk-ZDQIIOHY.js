import{a as Xe,b as Ye}from"/tarot-arcana/assets/chunk-QPLKAFCO.js";import{a as Me,b as be,d as Ae}from"/tarot-arcana/assets/chunk-IWVVSMVT.js";import{b as He}from"/tarot-arcana/assets/chunk-C7ZZQWNR.js";import"/tarot-arcana/assets/chunk-KR7IK55Y.js";import"/tarot-arcana/assets/chunk-BCVOHO3W.js";import{d as T}from"/tarot-arcana/assets/chunk-XABPT7AB.js";import{a as ye,c as xe}from"/tarot-arcana/assets/chunk-DZZ67TYD.js";import{A as ze,C as re,F as _e,J as Oe,P as qe,U as We,W as $e,b as Ce,c as K,e as ee,f as Se,g as Ve,h as Fe,i as r,k as Pe,l as te,m as Le,n as ke,p as De,q as oe,r as Be,s as Ge,t as je,w as G,x as Ie,y as Ne,z as Ue}from"/tarot-arcana/assets/chunk-QQEDKLCX.js";import{a as f,b as Re,g as J,h as we}from"/tarot-arcana/assets/chunk-FFUOO4K5.js";import{a as it}from"/tarot-arcana/assets/chunk-LALLZKK5.js";import{b as Z}from"/tarot-arcana/assets/chunk-XQKJTES3.js";var d=Z(it(),1);var _=600/1030,lt=`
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
}`,ct=`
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
  vec2 p = (vUv - 0.5) * vec2(1.0, ${(1/_).toFixed(4)});
  float d = roundedBox(p, vec2(0.5, ${(.5/_).toFixed(4)}), 0.045);
  if (d > 0.0) discard;

  vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 col;
  if (gl_FrontFacing) {
    vec2 uv = vec2((vCell.x + vUv.x) / ${Me.toFixed(1)}, 1.0 - (vCell.y + 1.0 - vUv.y) / ${be.toFixed(1)});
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
}`;function Qe(i,R){return new Oe({vertexShader:lt,fragmentShader:ct,uniforms:{uAtlas:{value:i},uBack:{value:R},uLight:{value:new r(.4,.8,.6)},uTint:{value:0},uMinor:{value:1},uMajor:{value:1},uFar:{value:80},uTime:{value:0}},side:Ce,transparent:!0})}var v=Z(ye(),1),Ze={wands:[.98,.46,.2],cups:[.32,.62,.98],swords:[.96,.86,.42],pentacles:[.36,.82,.5],major:[.9,.7,.34]},Je=["wands","cups","swords","pentacles"];function ut(i){if(i.arcana==="major"){let y=i.number/22*Math.PI*2,P=3.1;return{pos:new r(Math.cos(y)*P,.55+Math.sin(i.number*1.7)*.22,Math.sin(y)*P),rot:new te(0,Math.PI/2-y,0),scale:1}}let R=Je.indexOf(i.suit),w=i.number-1,H=R*Math.PI/2+w*.34+.4,F=5.6+w*1.05;return{pos:new r(Math.cos(H)*F,Math.sin(w*1.3+R)*.55,Math.sin(H)*F),rot:new te(-.08,Math.PI/2-H+.55,Math.sin(w+R)*.12),scale:.86}}var mt=new re([new r(0,30,33),new r(21,10,15),new r(13,2.6,-5),new r(-7,2.3,-9),new r(-2,1.7,8.5),new r(0,1.1,5.6)]),vt=new re([new r(0,0,0),new r(4,0,0),new r(2,.4,-11),new r(0,.5,0),new r(0,.6,0),new r(0,.8,0)]);function Ht(){let{t:i,tl:R}=xe(),w=He(),H=(0,d.useRef)(null),F=(0,d.useRef)(null),y=(0,d.useRef)(null),P=(0,d.useRef)({t:0,tint:0,minor:1,major:1}),[O,Ke]=(0,d.useState)(null),[et,tt]=(0,d.useState)(!1);(0,d.useEffect)(()=>{let t=F.current;if(!t)return;let a;try{a=new $e({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{tt(!0);return}let x=!1,q=J();a.setPixelRatio(Math.min(window.devicePixelRatio||1,we()?2:1.5)),a.outputColorSpace=ee,a.domElement.className="galaxy-canvas",t.appendChild(a.domElement);let L=new De,s=new qe(48,1,.1,160),h=new ke;L.add(h);let j=Ye("255, 210, 130"),b=new je(new Ge({map:j,blending:K,depthWrite:!1,transparent:!0}));b.scale.set(9,9,1),b.position.y=.6;let W=b.clone();W.scale.set(3.2,3.2,1),h.add(b,W);let $=2600,ne=new Float32Array($*3),ae=new Float32Array($*3);for(let o=0;o<$;o++){let n=o%4,u=Math.random()*15,l=n*Math.PI/2+u*.34+.4+(Math.random()-.5)*.5,C=4+u*1.05+(Math.random()-.5)*2.6;ne.set([Math.cos(l)*C,(Math.random()-.5)*1.4*(1-u/20),Math.sin(l)*C],o*3);let p=Ze[Je[n]],e=Math.random()*.6;ae.set([p[0]*e+(1-e),p[1]*e+(1-e)*.9,p[2]*e+(1-e)*.75],o*3)}let I=new Be;I.setAttribute("position",new oe(ne,3)),I.setAttribute("color",new oe(ae,3));let ie=new Ne({size:.07,vertexColors:!0,transparent:!0,opacity:.8,blending:K,depthWrite:!1});h.add(new Ue(I,ie));let c=null,m=null,k=null,X=null,A=new Float32Array(T.length),se=[],M=new Le,Y=new r;Promise.all([Ae(),Xe()]).then(([o,n])=>{if(x){n.dispose();return}k=new ze(o.canvas),k.colorSpace=ee,k.anisotropy=a.capabilities.getMaxAnisotropy(),X=n,m=Qe(k,X),m.uniforms.uFar.value=70;let u=new _e(1,1/_),l=new Float32Array(T.length*2),C=new Float32Array(T.length*3),p=new Float32Array(T.length);c=new Ie(u,m,T.length);let e=new Pe,Q=new Fe;T.forEach((S,V)=>{let{pos:ge,rot:rt,scale:z}=ut(S);e.compose(ge,Q.setFromEuler(rt),new r(z,z,z)),c.setMatrixAt(V,e);let[nt,at]=o.cell.get(S.id);l.set([nt,at],V*2),C.set(Ze[S.arcana==="major"?"major":S.suit],V*3),p[V]=S.arcana==="major"?1:0,S.arcana==="minor"&&se.push({i:V,pos:ge.clone(),scale:z,seed:V*1.7})}),u.setAttribute("aCell",new G(l,2)),u.setAttribute("aTint",new G(C,3)),u.setAttribute("aGroup",new G(p,1));let B=new G(A,1);B.setUsage(Se),u.setAttribute("aHover",B),c.instanceMatrix.needsUpdate=!0,h.add(c),f.from(c.scale,{x:.001,y:.001,z:.001,duration:2.2,ease:"expo"})});let D=new Ve(9,9),N={x:0,y:0},le=new We,E=-1,ce=o=>{let n=t.getBoundingClientRect();D.set((o.clientX-n.left)/n.width*2-1,-((o.clientY-n.top)/n.height)*2+1),N.x=D.x,N.y=D.y,y.current&&f.to(y.current,{x:o.clientX-n.left,y:o.clientY-n.top,duration:.25,ease:"power3.out"})},ue=()=>{D.set(9,9)},me=()=>{E>=0&&w(`/cards/${T[E].slug}`)};t.addEventListener("pointermove",ce),t.addEventListener("pointerleave",ue),t.addEventListener("click",me);let ve=()=>{let{width:o,height:n}=t.getBoundingClientRect();!o||!n||(a.setSize(o,n,!1),s.aspect=o/n,s.fov=o/n<.8?62:48,s.updateProjectionMatrix())},de=new ResizeObserver(ve);de.observe(t),ve();let Ee=!1,pe=new IntersectionObserver(([o])=>Ee=o.isIntersecting,{rootMargin:"200px"});pe.observe(t);let U=new r,fe=new r,g=0,Te=-1,he=(o,n)=>{if(!Ee||document.hidden)return;let u=Math.min(n,50)/1e3;q||(g+=u);let l=P.current;if(mt.getPointAt(f.utils.clamp(0,1,l.t),U),vt.getPointAt(f.utils.clamp(0,1,l.t),fe),s.position.set(U.x+N.x*.8,U.y+N.y*.5,U.z),s.lookAt(fe),h.rotation.y=g*.025+l.t*.9,b.material.rotation=g*.05,W.scale.setScalar(3.2+Math.sin(g*1.6)*.25),c&&m){Y.copy(s.position),h.worldToLocal(Y);for(let e of se)M.position.copy(e.pos),M.position.y+=Math.sin(g*.7+e.seed)*.12,M.lookAt(Y),M.rotateZ(Math.sin(g*.5+e.seed)*.12),M.scale.setScalar(e.scale),M.updateMatrix(),c.setMatrixAt(e.i,M.matrix);c.instanceMatrix.needsUpdate=!0,m.uniforms.uTime.value=g,m.uniforms.uTint.value=l.tint,m.uniforms.uMinor.value=l.minor,m.uniforms.uMajor.value=l.major,m.uniforms.uLight.value.set(Math.sin(g*.2)*.4+.3,.9,.5),le.setFromCamera(D,s),E=le.intersectObject(c,!1)[0]?.instanceId??-1,E!==Te&&(Te=E,Ke(E>=0?T[E]:null),t.style.cursor=E>=0?"pointer":"");let p=!1;for(let e=0;e<A.length;e++){let Q=e===E?1:0,B=A[e]+(Q-A[e])*.15;Math.abs(B-A[e])>.001&&(A[e]=B,p=!0)}p&&(c.geometry.getAttribute("aHover").needsUpdate=!0)}a.render(L,s)};return f.ticker.add(he),()=>{x=!0,f.ticker.remove(he),t.removeEventListener("pointermove",ce),t.removeEventListener("pointerleave",ue),t.removeEventListener("click",me),de.disconnect(),pe.disconnect(),c?.geometry.dispose(),m?.dispose(),k?.dispose(),X?.dispose(),I.dispose(),ie.dispose(),j.dispose(),b.material.dispose(),a.dispose(),a.domElement.remove()}},[w]),Re(()=>{let t=P.current;if(J()){t.t=.92;return}let a=f.utils.toArray(".galaxy-cap"),x=f.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:H.current,start:"top top",end:"bottom bottom",scrub:1.2}});x.to(t,{t:1,duration:1},0);let q=[[0,.3],[.36,.66],[.72,1]];a.forEach((L,s)=>{let[h,j]=q[s];s>0&&x.fromTo(L,{opacity:0,y:70,filter:"blur(10px)"},{opacity:1,y:0,filter:"blur(0px)",duration:.06,ease:"power2.out"},h),s<a.length-1&&x.to(L,{opacity:0,y:-70,filter:"blur(10px)",duration:.06,ease:"power2.in"},j-.06)}),x.to(t,{tint:1,major:.2,duration:.06},.36).to(t,{tint:0,major:1,minor:.15,duration:.06},.68)},{scope:H});let ot=[{h:i("78 \u05E7\u05DC\u05E4\u05D9\u05DD, \u05D9\u05E7\u05D5\u05DD \u05D0\u05D7\u05D3","78 cards, one universe"),p:i("\u05D2\u05D5\u05DC\u05DC\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05E2\u05D5\u05E3 \u05E4\u05E0\u05D9\u05DE\u05D4.","Scroll to fly in.")},{h:i("\u05D0\u05E8\u05D1\u05E2 \u05E1\u05D3\u05E8\u05D5\u05EA, \u05D0\u05E8\u05D1\u05E2\u05D4 \u05D9\u05E1\u05D5\u05D3\u05D5\u05EA","Four suits, four elements"),p:i("\u05D0\u05E9, \u05DE\u05D9\u05DD, \u05D0\u05D5\u05D5\u05D9\u05E8 \u05D5\u05D0\u05D3\u05DE\u05D4: 56 \u05E7\u05DC\u05E4\u05D9\u05DD \u05E9\u05DC \u05D4\u05D7\u05D9\u05D9\u05DD \u05D4\u05D9\u05D5\u05DE\u05D9\u05D5\u05DE\u05D9\u05D9\u05DD.","Fire, water, air and earth: 56 cards of everyday life.")},{h:i("22 \u05E7\u05DC\u05E4\u05D9 \u05D4\u05D0\u05E8\u05E7\u05E0\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4","The 22 major arcana"),p:i("\u05D4\u05EA\u05D7\u05E0\u05D5\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05E1\u05E2. \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E7\u05DC\u05E3 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7.","The great stations of the journey. Click a card to open it.")}];return et?null:(0,v.jsx)("section",{className:"galaxy",ref:H,"aria-label":i("\u05D2\u05DC\u05E7\u05E1\u05D9\u05D9\u05EA \u05D4\u05E7\u05DC\u05E4\u05D9\u05DD","The galaxy of cards"),children:(0,v.jsxs)("div",{className:"galaxy-stage",children:[(0,v.jsx)("div",{className:"galaxy-host",ref:F}),(0,v.jsx)("div",{className:"galaxy-caps","aria-live":"polite",children:ot.map((t,a)=>(0,v.jsxs)("div",{className:"galaxy-cap",style:a===0?void 0:{opacity:0},children:[(0,v.jsx)("h2",{children:t.h}),(0,v.jsx)("p",{children:t.p})]},a))}),(0,v.jsx)("div",{className:"galaxy-tip",ref:y,"data-on":O?"true":"false","aria-hidden":"true",children:O&&R(O.name)})]})})}export{Ht as Galaxy};
