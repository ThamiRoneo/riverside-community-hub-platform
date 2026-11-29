import { Router } from "express";
import type { NextFunction, Request, RequestHandler, Response } from "express";

type Handler = (req: Request, res: Response, next: NextFunction) => unknown;

/**
 * Express 4 does not await route handlers: a rejected promise is an unhandled
 * rejection, so the request hangs instead of reaching error middleware. Forward
 * rejections to `next` so they become a normal 500 response.
 */
export function wrapAsync(handler: Handler): RequestHandler {
  if (handler.constructor?.name !== "AsyncFunction")
    return handler as RequestHandler;

  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

const ROUTER_METHODS = ["get", "post", "put", "patch", "delete"] as const;

/**
 * Router that wraps async handlers as they are registered. Doing it here keeps
 * every existing route covered and makes the guarantee hold for new handlers.
 */
export function asyncRouter() {
  const router = Router();

  for (const method of ROUTER_METHODS) {
    const register = router[method].bind(router) as (
      ...handlers: Handler[]
    ) => void;
    (router as any)[method] = (...handlers: Handler[]) =>
      register(...handlers.map(wrapAsync));
  }

  return router;
}
