import type { ErrorRequestHandler } from "express";

/** Body-parser flags JSON syntax failures with this error type. */
export function isMalformedJsonError(error: unknown): boolean {
  return (
    error instanceof SyntaxError &&
    (error as { type?: string }).type === "entity.parse.failed"
  );
}

/**
 * Sits immediately after express.json() so an invalid request body gets a JSON
 * 400 instead of Express's default HTML error page. Other errors keep flowing
 * to the application's general error handler.
 */
export const malformedJsonHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  next,
) => {
  if (!isMalformedJsonError(error)) return next(error);
  return res.status(400).json({ error: "Malformed JSON body" });
};
