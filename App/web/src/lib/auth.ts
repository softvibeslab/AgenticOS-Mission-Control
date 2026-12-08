import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins/magic-link";
import { db } from "./db";
import { sendMagicLinkEmail } from "./email";
import { googleEnabled } from "./auth-config";

/**
 * AgenticOS auth (AUTH-01 in App/SPEC_LOGIN_ONBOARDING_MCP_OAUTH.md).
 * Providers in the MVP: Google (OIDC: openid email profile) + email magic link.
 * Future: Facebook, WhatsApp, LinkedIn, Apple, ChatGPT — add here as socialProviders/plugins.
 */
export const auth = betterAuth({
  appName: "AgenticOS by Softvibes",
  database: db,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  session: {
    expiresIn: 60 * 60 * 24 * 14, // 14 days, sliding (spec proposal, to confirm)
    updateAge: 60 * 60 * 24,
  },
  account: {
    // Google is used for identity only; still, never keep provider tokens in clear text.
    encryptOAuthTokens: true,
    accountLinking: {
      // Auto-link only when both providers assert the same verified email.
      enabled: true,
      trustedProviders: ["google"],
    },
  },
  socialProviders: googleEnabled
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
          // Better Auth already requests only identity scopes (openid email profile).
          // Do not add Gmail, Drive or Calendar scopes.
          prompt: "select_account",
        },
      }
    : {},
  plugins: [
    magicLink({
      expiresIn: 60 * 15, // 15 minutes
      storeToken: "hashed",
      sendMagicLink: async ({ email, url }) => {
        await sendMagicLinkEmail({ to: email, url });
      },
    }),
    nextCookies(), // must be last
  ],
});

export type Session = typeof auth.$Infer.Session;
