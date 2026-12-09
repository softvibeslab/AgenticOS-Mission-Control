import "server-only";

/** Pilot access is explicit and bound to one authenticated Better Auth account. */
export function musePilotEnabled() {
  return process.env.MUSE_REMOTE_LOGIN_ENABLED === "true"
    && Boolean(process.env.MUSE_PILOT_USER_ID)
    && Boolean(process.env.MUSE_BROKER_URL)
    && Boolean(process.env.MUSE_BROKER_TOKEN);
}

export function musePilotMember(userId: string) {
  return musePilotEnabled() && userId === process.env.MUSE_PILOT_USER_ID;
}
