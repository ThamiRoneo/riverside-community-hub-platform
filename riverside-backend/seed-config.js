// The seed creates shared demo accounts, so their password must be supplied by
// the operator. Keeping it in source control would publish working credentials
// for every seeded role.
function readSeedPassword(env) {
  const password = env.SEED_PASSWORD;

  if (typeof password !== "string" || password.trim().length === 0) {
    throw new Error("Missing SEED_PASSWORD for the seed script");
  }
  if (password.length < 8) {
    throw new Error("SEED_PASSWORD must be at least 8 characters");
  }

  return password;
}

module.exports = { readSeedPassword };
