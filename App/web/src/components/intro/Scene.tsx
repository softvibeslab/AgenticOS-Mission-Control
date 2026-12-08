import Image from 'next/image';
import './scene.css';
import { NeuralSplash } from './NeuralSplash';

export type SceneId = 'neuronal' | 'redoble' | 'escaner' | 'cristal';

export function Scene({ id }: { id: SceneId }) {
  if (id === 'neuronal') return <NeuralSplash />;
  return <div aria-hidden="true" className={`sv-scene sv-${id}`}>
    <div className="sv-scope">
      <svg viewBox="0 0 440 216" fill="none" className="sv-trace" aria-hidden="true">
        {id === 'redoble' && [42, 70, 98].map(r => <ellipse key={r} cx="220" cy="108" rx={r * 1.9} ry={r} />)}
        {id === 'escaner' && <><path d="M36 58V28h40m288 0h40v30M36 158v30h40m288 0h40v-30"/><path className="sv-beam" d="M40 32v152"/></>}
        {id === 'cristal' && <><path className="sv-left" d="m28 108 136-88-44 88 44 88ZM28 108h92"/><path className="sv-right" d="m412 108-136-88 44 88-44 88Zm0 0h-92"/></>}
      </svg>
      <Image className="sv-logo" src="/brand/launch-logo.svg" alt="" width={1102} height={809} unoptimized />
    </div>
    <span className="sv-motto">Personas + IA, creando juntas</span>
  </div>;
}

export function LaunchIntro() {
  return <NeuralSplash launch />;
}
