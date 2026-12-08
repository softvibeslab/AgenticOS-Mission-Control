import "server-only";

/** Google sign-in is available only when its OAuth client is configured. */
export const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

/** Real email delivery is available only when Resend is configured. */
export const emailDeliveryEnabled = Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
