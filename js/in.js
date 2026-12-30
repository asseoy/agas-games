// Loaded first inside every game. Tells the site what happens in there, so that a stuck game never takes the site with it
// Some games carry their small files in parcels: ask for a file, and it comes out of its parcel
(()=>{const X=self.AGP||{},A=self.AGL||{},Z=self.AGZ||{};if(!self.AGP&&!self.AGL&&!self.AGZ)return;const base=location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,''),T={jpg:'image/jpeg',png:'image/png',webp:'image/webp',mp3:'audio/mpeg'},P=[],F=self.fetch.bind(self);
const key=u=>{try{const h=new URL(String(u&&u.url||u),location.href).href;const k=h.startsWith(base)?h.slice(base.length):'';return k in X||k in A||k in Z?k:''}catch(e){return''}};
const box=i=>P[i]=P[i]||(async()=>{for(let t=0;;t++)try{const r=await F('p'+i+'.json');if(!r.ok)throw Error('p'+i);const j=await r.json(),m={};for(const k in j){const s=atob(j[k]),n=s.length,u=new Uint8Array(n);j[k]=0;for(let q=0;q<n;q++)u[q]=s.charCodeAt(q);m[k]=new Blob([u],{type:T[k.split('.').pop()]||''})}return m}catch(e){if(t>1)throw e;await new Promise(r=>setTimeout(r,700))}})();
// the biggest ones are squeezed on the shelf and let out here
const un=async r=>{if(!r.ok)return r;const s=atob(await r.text()),n=s.length,b=new Uint8Array(n);for(let q=0;q<n;q++)b[q]=s.charCodeAt(q);return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')),{headers:{'content-type':'application/json'}})};
self.fetch=(u,o)=>{const k=key(u);return k in A?(A[k].includes('.z.')?F('../../lib/s/'+A[k],o).then(un):F('../../lib/s/'+A[k],o)):k in Z?F(u,o).then(un):k?box(X[k]).then(m=>new Response(m[k],{headers:{'content-type':m[k].type}})):F(u,o)};
for(const C of[HTMLImageElement,HTMLMediaElement]){const d=Object.getOwnPropertyDescriptor(C.prototype,'src');Object.defineProperty(C.prototype,'src',{...d,set(u){const k=key(String(u));if(!k){d.set.call(this,u);return}if(k in A){d.set.call(this,'../../lib/s/'+A[k]);return}box(X[k]).then(m=>{const l=URL.createObjectURL(m[k]);this.addEventListener('load',()=>URL.revokeObjectURL(l),{once:true});d.set.call(this,l)},()=>this.dispatchEvent(new Event('error')))}})}
})();
(()=>{if(parent===self)return;const say=(t,d)=>{try{parent.postMessage({agas:t,d:String(d||'').slice(0,200)},'*')}catch(e){}};
addEventListener('error',e=>{if(e.message)say('error',e.message)});addEventListener('unhandledrejection',e=>say('error',e.reason&&e.reason.message||e.reason));
addEventListener('webglcontextlost',()=>say('lost'),true);
// the first pictures drawn mean that the game is really alive
let n=0,t0=performance.now();const f=()=>{n++;if(n===3)say('alive');requestAnimationFrame(f)};requestAnimationFrame(f);})();
