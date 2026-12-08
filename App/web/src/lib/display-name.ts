/** Name to show for a member. Magic-link sign-ups have no name yet, so fall back to the email's local part. */
export function displayName(user: { name?: string | null; email: string }) {
  const name = user.name?.trim();
  if (name) return name;
  // "ana.lopez@…" -> "Ana Lopez"
  const local = user.email.split("@")[0] ?? user.email;
  return local
    .split(/[._\-+]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function firstName(user: { name?: string | null; email: string }) {
  return displayName(user).split(/\s+/)[0];
}

export function initials(user: { name?: string | null; email: string }) {
  const parts = displayName(user).split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? parts[0]?.[1] ?? "")).toUpperCase();
}
