const DEFAULT_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
] as const;

/**
 * CORS with credentials cannot use `*`. Fall back to the local dev origins and
 * require explicit, absolute http(s) origins from the environment otherwise.
 */
export function corsOrigins(env: NodeJS.ProcessEnv): string[] {
  const configured = env.CORS_ORIGIN?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const origins = configured?.length ? configured : [...DEFAULT_ORIGINS];

  for (const origin of origins) {
    let parsed: URL;
    try {
      parsed = new URL(origin);
    } catch {
      throw new Error(`Invalid CORS origin: ${origin}`);
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error(`Invalid CORS origin: ${origin}`);
    }
  }

  return [...new Set(origins)];
}
