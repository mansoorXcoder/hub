import{c as m,j as l,L as $,b as E,u as q,r as h}from"./main-BZcLKIcc.js";import{L as N,G as U}from"./layout-grid-CrCn8_Ye.js";import{u as x,l as B,w as k,s as A}from"./useObjectUrl-BHsCbeaI.js";/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w={name:"briefcase-business",size:24,node:[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]};w.node;const G=m(w);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};M.node;const H=m(M);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _={name:"monitor",size:24,node:[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]};_.node;const R=m(_);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};z.node;const T=m(z);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v={name:"share-2",size:24,node:[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]};v.node;const J=m(v);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};O.node;const F=m(O);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D={name:"user-round",size:24,node:[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],aliases:["user-2"]};D.node;const K=m(D);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};P.node;const ae=m(P),V=[["home","Home",H],["about","About",K],["projects","Projects",N],["showcase","Portfolio",G],["credentials","Credentials",U],["connections","Connections",J]];function ne({items:a=V,page:s,compact:t=!1,homeIcon:n=!1,onNavigate:e}){return a.map(([o,d,y])=>l.jsxs($,{to:E[o],"aria-current":s===o?"page":void 0,"aria-label":t?d:void 0,title:t?d:void 0,onClick:e,children:[(t||n&&o==="home")&&l.jsx(y,{size:17,"aria-hidden":"true"}),!t&&d]},o))}const W=[["light","Light",F],["dark","Dark",T],["system","System",R]];function se(){const{modePreference:a,setMode:s}=q();return l.jsxs("fieldset",{className:"hub-theme-options",children:[l.jsx("legend",{className:"sr-only",children:"Colour theme"}),W.map(([t,n,e])=>l.jsxs("label",{children:[l.jsx("input",{type:"radio",name:"hub-theme",checked:t===a,onChange:()=>s(t)}),l.jsxs("span",{children:[l.jsx(e,{size:18,"aria-hidden":"true"}),n]})]},t))]})}const S="hub_welcome_preferences_v1",X=Object.freeze({opacity:58,blur:18,brightness:100,accent:"#ffcfab",glow:42,animations:!0,autoPlay:!0,interval:7}),p=Object.freeze({wallpaper:"torii-sunset",portrait:"station-portrait"}),Q=Object.freeze({opacity:[22,82],blur:[0,32],brightness:[30,125],glow:[0,100],interval:[2,20]});function b(a,s){const t=a&&typeof a=="object"?a:{},n={...X,...p};for(const[e,[o,d]]of Object.entries(Q))typeof t[e]=="number"&&Number.isFinite(t[e])&&(n[e]=Math.min(d,Math.max(o,Math.round(t[e]))));typeof t.accent=="string"&&/^#[0-9a-f]{6}$/i.test(t.accent)&&(n.accent=t.accent);for(const e of["animations","autoPlay"])typeof t[e]=="boolean"&&(n[e]=t[e]);for(const e of Object.keys(p))(t[e]==="custom"||s[e].some(o=>o.id===t[e]))&&(n[e]=t[e]);return n}function Y(a,s){try{return b(JSON.parse(a.getItem(S)),s)}catch{return b(null,s)}}function j(a,s,t){const n=k[a];return s==="custom"&&t?{src:t,alt:"Custom portrait"}:n.find(e=>e.id===s)||n.find(e=>e.id===p[a])}function oe(){const[a,s]=h.useState(()=>Y({getItem:r=>window.localStorage.getItem(r)},k)),[t,n]=h.useState({}),[e,o]=h.useState(null),d=x((e==null?void 0:e.wallpaper.blob)||t.wallpaper),y=x((e==null?void 0:e.portrait.blob)||t.portrait);h.useEffect(()=>{const r=Object.keys(p);let u=!0;for(const c of r)B(c).then(i=>{u&&i instanceof Blob&&n(f=>({[c]:i,...f}))}).catch(()=>{});return()=>{u=!1}},[]),h.useEffect(()=>{try{localStorage.setItem(S,JSON.stringify(a))}catch{}},[a]);function g(r){s(u=>b({...u,...r},k))}async function I(r){const u=Object.entries(r).filter(([,c])=>c.id==="custom"&&c.blob);if(u.length){const c=u.map(([i,f])=>[i,f.blob]);await A(c),n(i=>({...i,...Object.fromEntries(c)}))}g(Object.fromEntries(Object.entries(r).map(([c,i])=>[c,i.id])))}const C=j("wallpaper",(e==null?void 0:e.wallpaper.id)||a.wallpaper,d),L=j("portrait",(e==null?void 0:e.portrait.id)||a.portrait,y);return{preferences:a,update:g,uploads:t,apply:I,setPreview:o,wallpaper:C,portrait:L,style:{"--welcome-opacity":a.opacity+"%","--welcome-blur":a.blur+"px","--welcome-brightness":a.brightness/100,"--welcome-accent":a.accent,"--welcome-glow":a.glow+"%"}}}export{G as B,T as M,ne as P,F as S,se as T,K as U,ae as X,J as a,X as b,Q as c,V as h,p as i,oe as u};
