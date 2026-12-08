"use client";
import { useState } from "react";
import Link from "next/link";
import { AlertCircle, MailCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button, Chip } from "@/components/ui";

const soon = ["Facebook", "WhatsApp", "LinkedIn", "Apple", "ChatGPT"];

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function LoginForm({ next, googleEnabled, emailDelivery, initialError }: { next: string; googleEnabled: boolean; emailDelivery: boolean; initialError?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "google" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | undefined>(initialError);

  async function signInGoogle() {
    setError(undefined);
    setStatus("google");
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: next, errorCallbackURL: "/login?error=google" });
    if (error) {
      setStatus("idle");
      setError("No pudimos completar el acceso con Google. Intenta de nuevo.");
    }
  }

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setError(undefined);
    setStatus("sending");
    const { error } = await authClient.signIn.magicLink({ email: email.trim(), callbackURL: next, errorCallbackURL: "/login?error=enlace" });
    if (error) {
      setStatus("idle");
      setError("No pudimos enviar el enlace. Revisa tu correo e intenta de nuevo.");
      return;
    }
    setStatus("sent");
  }

  return (
    <div className="w-full max-w-md rounded-[24px] border border-acero bg-grafito p-6 sm:p-8">
      <h2 className="font-display text-[28px] font-extrabold">Entra a AgenticOS</h2>
      <p className="mt-1 text-niebla">Usa tu cuenta de Google o recibe un enlace en tu correo.</p>

      {error && (
        <div role="alert" className="mt-5 flex items-start gap-3 rounded-[12px] border border-error/30 bg-error/10 p-3 text-sm text-error">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} /> {error}
        </div>
      )}

      {status === "sent" ? (
        <div className="mt-6 flex flex-col gap-3 rounded-[16px] border border-verde/30 bg-bosque/40 p-5">
          <MailCheck aria-hidden className="size-6 text-verde" strokeWidth={1.75} />
          <p className="font-display text-lg font-bold">Revisa tu correo</p>
          <p className="text-sm text-niebla">
            Enviamos un enlace de un solo uso a <span className="text-blanco">{email}</span>. Vence en 15 minutos.
          </p>
          {!emailDelivery && (
            <p className="text-xs text-aviso">Modo desarrollo: el correo no se envía. El enlace está en la terminal del servidor y en .data/dev-mail.log.</p>
          )}
          <button type="button" onClick={() => setStatus("idle")} className="self-start text-sm font-semibold text-verde hover:text-menta">Usar otro correo</button>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={signInGoogle}
            disabled={!googleEnabled || status !== "idle"}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-[12px] bg-white font-semibold text-[#1F1F1F] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <GoogleG /> {status === "google" ? "Abriendo Google…" : "Continuar con Google"}
          </button>
          {!googleEnabled && <p className="mt-2 text-xs text-aviso">Google aún no está configurado en este entorno (faltan GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET).</p>}

          <div className="my-6 flex items-center gap-3 text-xs text-niebla"><span className="h-px flex-1 bg-acero" />o<span className="h-px flex-1 bg-acero" /></div>

          <form onSubmit={sendMagicLink} className="flex flex-col gap-3">
            <label htmlFor="email" className="text-sm font-semibold">Tu correo</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-12 rounded-[12px] border border-acero-fuerte/60 bg-negro px-4 text-blanco placeholder:text-niebla focus:border-verde focus:outline-none"
            />
            <Button type="submit" variant="outline" disabled={status !== "idle" || (!emailDelivery && process.env.NODE_ENV === "production")}>
              {status === "sending" ? "Enviando…" : "Recibir enlace por correo"}
            </Button>
            <p className="text-xs text-niebla">{!emailDelivery && process.env.NODE_ENV === "production" ? "Acceso por correo: próximamente. Usa Google para entrar." : "Te enviamos un enlace de acceso de un solo uso (vence en 15 min)."}</p>
          </form>
        </>
      )}

      <div className="mt-6 border-t border-acero pt-5">
        <p className="text-center text-xs font-medium text-niebla">Próximamente</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {soon.map((p) => (
            <li key={p}><Chip tone="neutro" className="opacity-60">{p}</Chip></li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-center text-xs text-niebla">
        Al continuar aceptas el <Link href="/privacidad" className="text-blanco underline underline-offset-2">Aviso de privacidad</Link> y los <Link href="/terminos" className="text-blanco underline underline-offset-2">Términos</Link>.
      </p>
    </div>
  );
}
