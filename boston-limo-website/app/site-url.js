export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://bosluxlimo.com",
).origin;
