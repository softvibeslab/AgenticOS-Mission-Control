import type { Metadata } from 'next';
import Link from 'next/link';
import IntroBoard from '@/components/intro/IntroBoard';
import './intro.css';

export const metadata: Metadata = { title: 'Laboratorio de arranque' };

export default function IntroPage() {
  return <main className="ib-page">
    <header className="ib-header"><Link href="/" aria-label="AgenticOS, ir al inicio">AgenticOS <span>by Softvibes</span></Link><small>LAB / 001</small></header>
    <div className="ib-heading"><small>IDENTIDAD EN MOVIMIENTO</small><h1>Laboratorio de arranque<span>.</span></h1><p>Cuatro formas de dar la bienvenida. Selecciona una propuesta para ver cómo cobra vida la marca.</p></div>
    <IntroBoard />
    <section className="ib-notes"><h2>Un arranque, dos momentos.</h2><div><h3>01 / Splash nativo</h3><p>El sistema muestra una imagen estática mientras abre la app instalada. En ese momento aún no se ejecuta la página.</p></div><div><h3>02 / Intro web</h3><p>La página carga debajo de la red neuronal. Toca la escena o pulsa una tecla para omitirla; no vuelve a empezar al navegar dentro de la app.</p></div></section>
  </main>;
}
