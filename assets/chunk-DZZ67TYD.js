import{a as k}from"/tarot-arcana/assets/chunk-LALLZKK5.js";import{a as m,b as u}from"/tarot-arcana/assets/chunk-XQKJTES3.js";var p=m(d=>{"use strict";var C=Symbol.for("react.transitional.element"),L=Symbol.for("react.fragment");function v(n,e,s){var i=null;if(s!==void 0&&(i=""+s),e.key!==void 0&&(i=""+e.key),"key"in e){s={};for(var l in e)l!=="key"&&(s[l]=e[l])}else s=e;return e=s.ref,{$$typeof:C,type:n,key:i,ref:e!==void 0?e:null,props:s}}d.Fragment=L;d.jsx=v;d.jsxs=v});var g=m((R,f)=>{"use strict";f.exports=p()});var t=u(k(),1),E=u(g(),1),S="ta.settings";function P(){let n=(typeof navigator<"u"?navigator.language:"he").toLowerCase();return n.startsWith("he")||n.startsWith("iw")?"he":"en"}function T(){let n={lang:P(),theme:"system",reversals:!0,previewUnlock:!0,dailyReminder:!1};try{return{...n,...JSON.parse(localStorage.getItem(S)??"{}")}}catch{return n}}var x=(0,t.createContext)(null);function w({children:n}){let[e,s]=(0,t.useState)(T),[i,l]=(0,t.useState)(()=>typeof matchMedia<"u"&&matchMedia("(prefers-color-scheme: light)").matches);(0,t.useEffect)(()=>{let r=matchMedia("(prefers-color-scheme: light)"),o=a=>l(a.matches);return r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]);let c=e.theme==="system"?i?"light":"dark":e.theme;(0,t.useEffect)(()=>{let r=document.documentElement;r.dataset.theme=c,r.lang=e.lang,r.dir=e.lang==="he"?"rtl":"ltr",document.querySelector('meta[name="theme-color"]')?.setAttribute("content",c==="dark"?"#0b0c1c":"#f3ead8")},[c,e.lang]);let h=(0,t.useCallback)(r=>{s(o=>{let a={...o,...r};return localStorage.setItem(S,JSON.stringify(a)),a})},[]),y=(0,t.useMemo)(()=>{let r=e.lang;return{settings:e,update:h,lang:r,dir:r==="he"?"rtl":"ltr",theme:c,t:(o,a)=>r==="he"?o:a,tl:o=>o[r]}},[e,h,c]);return(0,E.jsx)(x.Provider,{value:y,children:n})}function N(){let n=(0,t.useContext)(x);if(!n)throw new Error("useSettings must be used inside SettingsProvider");return n}export{g as a,w as b,N as c};
/*! Bundled license information:

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
