/**
 * Single source for the facts quoted in the Aviso de privacidad and Términos.
 *
 * `null` means "not confirmed yet". Pages render it as an amber [Pendiente: …] marker and
 * show a draft banner. Do NOT invent values: fill them only with data confirmed by
 * Roger / legal review (Chris), then set `legalReviewed: true`.
 */
export const legal = {
  productName: "AgenticOS by Softvibes",
  /** Name shown on the Google consent screen; must match. */
  consentScreenName: "AgenticOS",

  /** Razón social o nombre completo de la persona responsable de los datos. */
  responsable: "Jose Rogelio Garcia Vital" as string | null,
  /** Domicilio para oír y recibir notificaciones (obligatorio en el aviso de privacidad). */
  domicilio: "Blvrd Luis Donaldo Colosio 110, Valle de San Javier, 42086 Pachuca de Soto, Hgo." as string | null,
  /** Correo para solicitudes de privacidad / derechos ARCO (sugerido: privacidad@agenticos.club). */
  privacyEmail: "rgarciavital@softvibes.pro" as string | null,
  /** Correo de soporte general. */
  supportEmail: "agenticosvibes@gmail.com" as string | null,
  /** URL pública de la app (sugerido: https://app.agenticos.club). */
  appUrl: "https://agenticos.club" as string | null,
  /** Proveedor de hosting / base de datos de producción. */
  hostingProvider: "Hostinger (VPS)" as string | null,
  /** Ciudad cuyos tribunales tendrán jurisdicción (Términos). */
  jurisdictionCity: "Solidaridad, Quintana Roo" as string | null,

  /** Fecha de última actualización visible en ambos documentos (AAAA-MM-DD). */
  lastUpdated: "2026-12-05",
  /** Pasa a true solo después de la revisión legal. Mientras sea false se muestra "Borrador". */
  legalReviewed: false,
};

export type LegalField = Exclude<keyof typeof legal, "lastUpdated" | "legalReviewed" | "productName" | "consentScreenName">;

export const pendingLabels: Record<LegalField, string> = {
  responsable: "razón social del responsable",
  domicilio: "domicilio del responsable",
  privacyEmail: "correo de privacidad",
  supportEmail: "correo de soporte",
  appUrl: "dominio de la app",
  hostingProvider: "proveedor de hosting",
  jurisdictionCity: "ciudad de jurisdicción",
};

export function pendingFields(): LegalField[] {
  return (Object.keys(pendingLabels) as LegalField[]).filter((k) => !legal[k]);
}

export function isDraft() {
  return !legal.legalReviewed || pendingFields().length > 0;
}

export function formatDateEs(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
}
