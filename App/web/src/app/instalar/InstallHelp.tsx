"use client";
import Link from "next/link";
import { Download, Smartphone, Monitor } from "lucide-react";
import { Card, Button, Chip } from "@/components/ui";
import { useInstall } from "@/components/pwa/InstallProvider";

const guides = [
  { id: "ios", title: "iPhone y iPad", subtitle: "Safari · instalación manual", steps: ["Abre esta app en Safari, no dentro de Instagram, WhatsApp u otra aplicación.", "Toca Compartir y busca Agregar a pantalla de inicio. Si no aparece, revisa las acciones disponibles del menú.", "Si aparece Abrir como app web, actívalo. Confirma Agregar y abre el icono AgenticOS desde tu pantalla de inicio."] },
  { id: "android", title: "Android", subtitle: "Chrome, Edge y navegadores compatibles", steps: ["Abre la app en el navegador y toca Instalar si el botón está disponible.", "También puedes abrir el menú del navegador y buscar Instalar app o Agregar a pantalla de inicio.", "Confirma la opción disponible y abre AgenticOS desde el icono. Algunos navegadores crean un acceso directo en lugar de una app independiente."] },
  { id: "mac", title: "Mac", subtitle: "Safari reciente, Chrome o Edge", steps: ["En Safari 17 o posterior, con una versión compatible de macOS, usa Archivo → Agregar al Dock (también puede aparecer en Compartir).", "En Chrome o Edge, usa el botón Instalar o el icono de instalación de la barra de direcciones; también puedes buscarlo en el menú del navegador.", "Confirma el nombre AgenticOS. Si tu versión no ofrece instalación, actualiza el navegador o utiliza Chrome/Edge compatibles."] },
  { id: "other", title: "Windows y otros equipos", subtitle: "Chrome, Edge y otros navegadores", steps: ["En Chrome o Edge, toca Instalar si aparece o busca la opción de instalar este sitio como aplicación en su menú.", "Confirma el cuadro del navegador. Puedes anclar la app al inicio o a la barra de tareas si Windows lo ofrece.", "En Firefox u otro navegador, revisa si tu versión ofrece instalación. Si no, usa un navegador compatible o guarda un marcador; la web sigue funcionando."] },
];
export function InstallHelp() {
  const { ready, standalone, installed, canInstall, busy, message, platform, install } = useInstall();
  return <div className="space-y-6">
    <header className="space-y-3">
      <Chip tone="neutro">App web instalable · PWA</Chip>
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">AgenticOS, a un toque</h1>
      <p className="text-niebla">Instálala desde el navegador en tu teléfono o computadora. No necesitas App Store ni una descarga de Microsoft Store.</p>
    </header>
    <Card>
      {ready && (standalone || installed) ? <p className="font-semibold text-cristal">{standalone ? "Estás usando AgenticOS en modo app." : "Este navegador registró una instalación de AgenticOS."}</p> : canInstall ? <Button disabled={busy} onClick={() => void install()}><Download aria-hidden className="size-5" />{busy ? "Abriendo instalador…" : "Instalar en este dispositivo"}</Button> : <p className="text-niebla">{ready ? "Este navegador no ofrece ahora un instalador automático. Sigue los pasos de abajo; puede que ya esté instalada o que debas usar el menú del navegador." : "Comprobando las opciones de tu navegador…"}</p>}
      <p role="status" aria-live="polite" className="mt-3 text-sm text-aviso">{message}</p>
      <p className="mt-3 text-sm text-niebla">La instalación requiere HTTPS y depende del navegador, su versión y las políticas de tu equipo. En navegación privada o navegadores internos puede no estar disponible.</p>
    </Card>
    <div className="grid gap-4 md:grid-cols-2">
      {guides.map(g => <Card key={g.id} as="article" highlight={ready && platform === g.id}>
        <div className="flex items-center gap-3">{g.id === "ios" || g.id === "android" ? <Smartphone aria-hidden className="size-5 text-verde" /> : <Monitor aria-hidden className="size-5 text-verde" />}<h2 className="font-display text-xl font-bold">{g.title}</h2></div>
        <p className="mt-2 text-sm text-niebla">{g.subtitle}</p>
        {ready && platform === g.id && <p className="mt-2 text-xs text-cristal">Guía sugerida para este dispositivo</p>}
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm">{g.steps.map(s => <li key={s}>{s}</li>)}</ol>
      </Card>)}
    </div>
    <Card>
      <h2 className="font-display text-xl font-bold">Lo que debes saber</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-niebla">
        <li>Necesitas internet para entrar y consultar o guardar tu contexto. No almacenamos páginas privadas en una caché offline.</li>
        <li>En algunos dispositivos tendrás que iniciar sesión otra vez al abrir la app instalada.</li>
        <li>La franja permanece hasta que la cierres o se detecte la instalación. Cerrar la franja no quita la opción de Perfil. Si se detecta que ya instalaste la app, se ocultan ambas.</li>
        <li>Instalar no guarda respuestas sin confirmar. Usa Guardar antes de salir de la entrevista.</li>
        <li>La instalación pertenece al dominio actual. Si después cambiamos de dominio, puede ser necesario instalarla nuevamente.</li>
      </ul>
      <Link href="/inicio" className="mt-5 inline-flex min-h-11 items-center text-cristal underline underline-offset-4">Volver a la app</Link>
    </Card>
  </div>;
}
