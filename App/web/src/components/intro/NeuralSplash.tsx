'use client';
import { useEffect, useRef, useId, type CSSProperties } from 'react';
import './neural.css';

const motto = 'Personas + IA, creando juntos';
const cortex = 'M64 108 C60 97 68 83 78 80 Q78 65 94 62 Q99 49 118 50 Q127 38 144 42 Q158 29 176 35 Q191 25 209 33 Q227 26 243 36 Q263 31 275 45 Q295 42 304 58 Q320 58 324 74 Q339 78 338 94 Q351 105 344 119 Q350 134 335 144 Q329 156 310 154 C286 151 275 150 260 158 C244 169 229 176 208 177 Q182 188 169 176 Q151 179 143 166 Q132 158 140 145 Q119 151 107 140 Q91 146 82 134 Q65 135 66 121 Q59 116 64 108Z';
// The anatomical paths only clip a field of dots; their outlines are never painted.
const stem = 'M220 160 Q236 162 239 177 Q242 195 255 212 L266 208 Q254 184 263 153Z';
const cerebellum = 'M256 164 Q280 151 313 157 Q337 159 317 179 Q290 200 266 184 Q251 178 256 164Z';
const waves = Array.from({length:15},()=>['','','']);
function noise(n:number) { const h=Math.imul(n ^ (n>>>16),0x45d9f3b);return ((Math.imul(h ^ (h>>>16),0x45d9f3b)>>>0)/4294967296); }
for(let row=0;row<33;row++) for(let col=0;col<53;col++) {
  const n=1+row*53+col, x=Math.round(59+col*5.6+noise(n)*4.5), y=Math.round(30+row*5.6+noise(n+5000)*4.5);
  // Vary point density along curved folds, not along a visible lattice.
  const ridge=y>155 && x>258 ? Math.cos(y*.78+x*.12) : Math.sin(x*.095+2.1*Math.sin(y*.066+x*.021)+y*.035);
  if(ridge<-.58 && noise(n+9000)>.14) continue;
  const layer=ridge>.62 && noise(n+2300)>.38 ? 2 : ridge>-.18 ? 1 : 0;
  const wave=Math.min(14,Math.floor(Math.hypot(x-83,(y-107)*1.25)/19));
  waves[wave][layer]+=`M${x} ${y}h.01`;
}
type Point = readonly [number,number];
const tracks:Point[][]=[
  [[83,107],[104,89],[121,70],[145,64],[163,50],[188,52],[208,41],[230,56],[253,50],[271,65],[294,69],[309,86],[325,100]],
  [[83,107],[102,123],[125,132],[145,122],[164,138],[181,152],[203,144],[218,158],[238,149],[252,164]],
  [[145,64],[157,82],[179,77],[197,88],[217,74],[241,82],[261,94],[283,84],[300,102],[316,119],[303,142]],
  [[303,142],[288,159],[305,168],[287,180],[269,174],[252,164]],
  [[252,164],[245,178],[251,193],[258,207],[234,215],[209,219],[183,225],[165,233],[155,245]],
];
const starts=[0,100,345,1450,1850], steps=[116,139,123,80,58];
const timing=(ms:number)=>({'--delay':`${ms}ms`} as CSSProperties);
function Circuit() {
  const clip=useId();
  return <svg viewBox="0 0 420 266" className="nn-circuit" role="img" aria-label={`Sinapsis: los nodos forman un cerebro de perfil. AgenticOS. ${motto}`}>
    <defs><clipPath id={clip}>{[cortex,stem,cerebellum].map(d=><path key={d} d={d}/>)}</clipPath></defs>
    <text x="210" y="24" textAnchor="middle" className="nn-caption">AMPLIFICADOR COGNITIVO</text>
    <g clipPath={`url(#${clip})`}>{waves.map((layers,i)=><g key={i} className="nn-wave" style={timing(i*105)}>{layers.map((d,j)=><path className={`nn-grain nn-grain-${j}`} key={j} d={d}/>)}</g>)}</g>
    {tracks.map((track,t)=><g key={t}>{track.map(([x,y],i)=>{
      const arrival=starts[t]+i*steps[t], prev=track[i-1];
      return <g key={i}>
        {prev && <path className="nn-pulse" pathLength="1" d={`M${prev}L${x},${y}`} style={{...timing(arrival-steps[t]),'--flight':`${steps[t]}ms`} as CSSProperties}/>}
        <circle className={t===4 && i>3?'nn-receiver nn-relay':'nn-receiver'} cx={x} cy={y} r={t===4?1.9:i%4===0?3.1:2} style={timing(arrival)}/>
      </g>;
    })}</g>)}
    <image href="/brand/neural-wordmark.svg" x="90" y="75" width="224" height="63"/>
    <text className="nn-signature" y="252" aria-hidden="true"><tspan x="143" textAnchor="end">Personas</tspan><tspan x="155" textAnchor="middle" fill="var(--color-verde)">+</tspan><tspan x="167">IA, creando juntos</tspan></text>
  </svg>;
}

export function NeuralSplash({ launch=false }: { launch?:boolean }) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current!;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    if(media.matches || document.hidden || (launch && !(matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & {standalone?:boolean}).standalone))) return;
    let timer:number|undefined;
    const stop=()=>{delete el.dataset.playing;clearTimeout(timer);window.removeEventListener('keydown',key,true);el.removeEventListener('click',stop);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',stop);};
    const key=(e:KeyboardEvent)=>{if(launch || e.key==='Escape' || el.closest('.ib-workbench')?.contains(document.activeElement)){if(launch){e.preventDefault();e.stopPropagation();}stop();}};
    const visibility=()=>{if(document.hidden)stop();};
    const frame=requestAnimationFrame(()=>{
      if(launch){const stamp=String(performance.timeOrigin);try{if(sessionStorage.getItem('agenticos:launch-document')===stamp)return;sessionStorage.setItem('agenticos:launch-document',stamp);}catch{/* Root layout survives route changes. */}}
      el.dataset.playing='true';timer=window.setTimeout(stop,4000);
      window.addEventListener('keydown',key,true);el.addEventListener('click',stop);media.addEventListener('change',stop);document.addEventListener('visibilitychange',visibility);
    });
    return ()=>{cancelAnimationFrame(frame);stop();};
  },[launch]);
  return <div ref={ref} className={launch?'nn-host nn-launch':'nn-host nn-preview'}><Circuit/><button type="button" className="nn-skip">Omitir intro</button></div>;
}
