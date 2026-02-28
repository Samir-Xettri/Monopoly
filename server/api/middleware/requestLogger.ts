import { Request, Response, NextFunction } from "express";

/**
 * Simple request logger middleware.
 * Logs method, path, status, and duration for every request.
 * Does NOT log request bodies to avoid leaking sensitive data.
 */
export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  const { method, path } = req;

  res.on("finish", () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    // Only log non-health-check routes to reduce noise
    if (path !== "/health") {
      console.log(`[API] ${method} ${path} → ${statusCode} (${duration}ms)`);
    }
  });

  next();
}
