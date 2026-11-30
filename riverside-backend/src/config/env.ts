/**
 * Required configuration is checked once when the app module loads, so a bad
 * deployment fails at startup instead of midway through a request. Supabase
 * clients and step-up tokens both depend on these values.
 */
const REQUIRED_ENV_VARS = [
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "REAUTH_SECRET",
] as const;

export function missingEnvVars(env: NodeJS.ProcessEnv): string[] {
  return REQUIRED_ENV_VARS.filter((name) => !env[name]?.trim());
}

export function assertRequiredEnv(
  env: NodeJS.ProcessEnv = process.env,
): void {
  const missing = missingEnvVars(env);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  }
}
