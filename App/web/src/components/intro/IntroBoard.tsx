'use client';

import { useState } from 'react';
import { AudioLines, Diamond, Radar, RotateCcw, Check } from 'lucide-react';
import { Scene, type SceneId } from './Scene';

const studies = [
  { id: 'neuronal', title: 'Génesis neuronal', time: '4.0', icon: Radar, idea: 'Amplificador cognitivo: una idea, muchas conexiones.', tech: 'Un nodo enciende a sus vecinos. Los pulsos se ramifican y dejan un cerebro hecho de puntos, sin contorno. La última señal llega al + de «Personas + IA, creando juntos».', phases: [['0–0.35 s', 'Primera sinapsis'], ['0.35–1.85 s', 'Emerge el cerebro'], ['1.85–2.32 s', 'Relevo hasta el signo +'], ['2.32–4.0 s', 'Firma y pausa de lectura']] },
  { id: 'redoble', title: 'Redoble de Nodo', time: '2.2', icon: AudioLines, idea: 'Tres ondas nacen de un nodo común.', tech: 'Tres elipses SVG cambian de escala con un desfase de 160 ms.', phases: [['0.0 s', 'Nace el pulso'], ['0.3 s', 'Se abre la órbita'], ['1.4–2.2 s', 'Aparece el lema']] },
  { id: 'escaner', title: 'Escáner de señal', time: '1.8', icon: Radar, idea: 'Un barrido encuentra la señal de marca.', tech: 'Un trazo SVG recorre el marco con una traslación CSS horizontal.', phases: [['0.0 s', 'Arranca el barrido'], ['0.3 s', 'Emerge la marca'], ['1.1–1.8 s', 'Se lee la señal']] },
  { id: 'cristal', title: 'Cristal convergente', time: '2.5', icon: Diamond, idea: 'Dos facetas convergen alrededor de la marca.', tech: 'Dos polígonos SVG se acercan desde lados opuestos con transformaciones CSS.', phases: [['0.0 s', 'Entran las facetas'], ['0.3 s', 'Se forma el centro'], ['1.6–2.5 s', 'Se revela el lema']] },
] as const satisfies readonly { id: SceneId; title: string; time: string; icon: typeof Radar; idea: string; tech: string; phases: readonly (readonly [string,string])[] }[];

export default function IntroBoard() {
  const [index, select] = useState(0);
  const [take, replay] = useState(0);
  const scene = studies[index];
  return <>
    <div className="ib-workbench">
      <section className="ib-monitor" aria-label="Vista previa">
        <div className="ib-strip"><span><i/> MONITOR DE ESCENA</span><span>0{index + 1} / 0{studies.length}</span></div>
        <div className="ib-screen"><Scene id={scene.id} key={`${index}-${take}`} /></div>
        <div className="ib-controls"><div><small>ESCENA ACTIVA</small><h2>{scene.title}</h2></div><button type="button" onClick={() => replay(n => n + 1)}><RotateCcw size={15} aria-hidden="true"/>Repetir</button></div>
      </section>
      <section className="ib-library" aria-label="Seleccionar propuesta"><h2 className="ib-label">Seleccionar propuesta</h2>
        {studies.map((s, i) => <button type="button" key={s.id} aria-pressed={index === i} onClick={() => { select(i); replay(n => n + 1); }}><span className="ib-glyph"><s.icon size={22} aria-hidden="true"/></span><span><small>ESTUDIO 0{i + 1} · {s.time} S</small><strong>{s.title}</strong></span>{index === i && <Check size={17} aria-hidden="true"/>}</button>)}
        <p>La selección solo cambia este monitor. La app instalada abre con Génesis neuronal. Toca la escena o presiona Escape para omitirla.</p>
      </section>
    </div>
    <section className="ib-sheet" aria-label="Ficha de la propuesta"><div><small>GUION DE MOVIMIENTO</small><h2>{scene.idea}</h2><p>{scene.tech}</p></div><ol>{scene.phases.map(([time, text]) => <li key={time}><small>{time}</small><span>{text}</span></li>)}</ol></section>
    <p className="ib-reduced">Movimiento reducido activo: el monitor muestra el fotograma final y la app omite la intro.</p>
  </>;
}
