import{c as f,r as n,j as r}from"./main-DuT3rXIb.js";/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};h.node;const p=f(h);/**
 * @license lucide-react v1.66.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};b.node;const g=f(b);function L({label:l,itemLabel:d,resetKey:v,children:m}){const a=n.useRef(null),c=n.useId(),[u,x]=n.useState({previous:!1,next:!1});n.useEffect(()=>{const e=a.current;e.scrollTo({left:0,behavior:"instant"});const t=()=>x({previous:e.scrollLeft>1,next:e.scrollLeft+e.clientWidth<e.scrollWidth-1}),s=new ResizeObserver(t);return s.observe(e),Array.from(e.children).forEach(o=>s.observe(o)),e.addEventListener("scroll",t,{passive:!0}),t(),()=>{s.disconnect(),e.removeEventListener("scroll",t)}},[v]);function i(e){const t=a.current,[s,o]=t.children;o&&t.scrollBy({left:e*(o.offsetLeft-s.offsetLeft)})}return r.jsxs("div",{className:"dash-carousel",role:"region","aria-label":l,children:[r.jsx("button",{className:"dash-icon-button dash-bordered",type:"button","aria-controls":c,"aria-label":`Previous ${d}`,disabled:!u.previous,onClick:()=>i(-1),children:r.jsx(p,{size:19})}),r.jsx("div",{className:"dash-carousel-track",id:c,ref:a,tabIndex:0,"aria-label":l,onKeyDown:e=>{e.target!==e.currentTarget||!["ArrowLeft","ArrowRight"].includes(e.key)||(e.preventDefault(),i(e.key==="ArrowLeft"?-1:1))},children:m}),r.jsx("button",{className:"dash-icon-button dash-bordered",type:"button","aria-controls":c,"aria-label":`Next ${d}`,disabled:!u.next,onClick:()=>i(1),children:r.jsx(g,{size:19})})]})}export{L as C};
