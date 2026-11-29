import rateLimit from "express-rate-limit";
import type { RequestHandler } from "express";

const WINDOW_MS = 15 * 60 * 1000;

/** Shared, in-process limiter factory so tests can use a tiny quota. */
export function createRateLimiter(
  limit: number,
  windowMs: number = WINDOW_MS,
): RequestHandler {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many requests, please try again later" },
  });
}

// Broad abuse protection for the whole API; auth endpoints get a tighter quota.
// These limits stay well above the ~40 sign-ins in the integration suite.
export const apiLimiter = createRateLimiter(1000);
export const authLimiter = createRateLimiter(100);
