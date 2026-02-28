import { Request, Response, NextFunction } from "express";

export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
}

/**
 * Global Express error handler.
 * Catches all errors thrown in route handlers and returns a clean JSON response.
 * Never leaks stack traces or internal details to the client in production.
 */
export function errorHandler(
  err: ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = err.statusCode ?? 500;
  const isDev = process.env.NODE_ENV === "development";

  console.error(`[Error] ${req.method} ${req.path} →`, err.message, isDev ? err.stack : "");

  res.status(statusCode).json({
    error: err.message || "Internal server error.",
    code: err.code,
    // Only expose stack trace in development
    ...(isDev && { stack: err.stack }),
  });
}

/**
 * Helper to create a typed API error with a status code.
 */
export function createError(message: string, statusCode: number, code?: string): ApiError {
  const err: ApiError = new Error(message);
  err.statusCode = statusCode;
  err.code = code;
  return err;
}
