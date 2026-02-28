import { Request, Response, NextFunction } from "express";
import { jwtVerify } from "jose";
import { createError } from "./errorHandler";

const JWT_SECRET = process.env.JWT_SECRET;

export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    openId: string;
    name: string | null;
    email: string | null;
    role: "user" | "admin";
  };
}

/**
 * JWT authentication middleware.
 * Reads the session token from the HTTP-only cookie set during OAuth login.
 * Attaches the decoded user to req.user.
 * Throws 401 if the token is missing or invalid.
 */
export async function authenticate(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
) {
  try {
    if (!JWT_SECRET) {
      throw createError("Server misconfiguration: JWT secret not set.", 500, "SERVER_ERROR");
    }

    // Read token from HTTP-only cookie (set by OAuth callback)
    const token = req.cookies?.["nm_session"];
    if (!token) {
      throw createError("Authentication required. Please log in.", 401, "UNAUTHENTICATED");
    }

    // Verify and decode the JWT
    const secret = new TextEncoder().encode(JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (
      typeof payload.id !== "number" ||
      typeof payload.openId !== "string"
    ) {
      throw createError("Invalid session token.", 401, "INVALID_TOKEN");
    }

    req.user = {
      id: payload.id as number,
      openId: payload.openId as string,
      name: (payload.name as string) ?? null,
      email: (payload.email as string) ?? null,
      role: (payload.role as "user" | "admin") ?? "user",
    };

    next();
  } catch (err: unknown) {
    if ((err as { statusCode?: number }).statusCode) {
      next(err);
    } else {
      next(createError("Invalid or expired session. Please log in again.", 401, "INVALID_TOKEN"));
    }
  }
}

/**
 * Optional authentication — attaches user if token is present, but does not block.
 */
export async function optionalAuthenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.["nm_session"];
  if (!token) return next();
  return authenticate(req, res, next);
}

/**
 * Admin-only guard. Must be used after `authenticate`.
 */
export function requireAdmin(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
) {
  if (!req.user || req.user.role !== "admin") {
    return next(createError("Admin access required.", 403, "FORBIDDEN"));
  }
  next();
}
