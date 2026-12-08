import "server-only";
import fs from "node:fs";
import path from "node:path";
import { Resend } from "resend";
import { emailDeliveryEnabled } from "./auth-config";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function magicLinkHtml(url: string) {
  const safe = escapeHtml(url);
  return `<!doctype html><html lang="es-MX"><body style="margin:0;background:#070B0B;font-family:Inter,Arial,sans-serif;color:#F5F7F4">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
  <table role="presentation" width="100%" style="max-width:480px;background:#111817;border:1px solid #25302E;border-radius:24px;padding:32px">
  <tr><td style="font-size:22px;font-weight:800;letter-spacing:-0.035em">Agentic<span style="color:#2EF59B">OS</span></td></tr>
  <tr><td style="padding-top:24px;font-size:20px;font-weight:700">Tu enlace para entrar</td></tr>
  <tr><td style="padding-top:8px;font-size:15px;line-height:1.55;color:#8E9C98">Toca el botón para entrar a AgenticOS. El enlace es de un solo uso y vence en 15 minutos.</td></tr>
  <tr><td style="padding-top:24px"><a href="${safe}" style="display:inline-block;background:#2EF59B;color:#070B0B;font-weight:700;text-decoration:none;padding:14px 22px;border-radius:12px">Entrar a AgenticOS</a></td></tr>
  <tr><td style="padding-top:24px;font-size:12px;color:#8E9C98">Si no pediste este enlace, ignora este correo. Nadie podrá entrar sin abrirlo.</td></tr>
  </table></td></tr></table></body></html>`;
}

/**
 * Sends the magic link. With RESEND_API_KEY + EMAIL_FROM it is delivered by Resend.
 * Without them (development only) the link is written to the server log and to
 * .data/dev-mail.log so the flow can be tested locally. Never enabled in production.
 */
export async function sendMagicLinkEmail({ to, url }: { to: string; url: string }) {
  if (emailDeliveryEnabled) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM as string,
      to,
      subject: "Tu enlace para entrar a AgenticOS",
      html: magicLinkHtml(url),
      text: `Entra a AgenticOS con este enlace (un solo uso, vence en 15 min): ${url}`,
    });
    if (error) throw new Error(`No se pudo enviar el correo: ${error.message}`);
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("El envío de correo no está configurado (RESEND_API_KEY / EMAIL_FROM).");
  }

  const line = `[${new Date().toISOString()}] Enlace mágico para ${to}: ${url}\n`;
  console.info(`\n[dev-mail] ${line}`);
  const logFile = path.join(process.cwd(), ".data", "dev-mail.log");
  fs.mkdirSync(path.dirname(logFile), { recursive: true });
  fs.appendFileSync(logFile, line);
}
