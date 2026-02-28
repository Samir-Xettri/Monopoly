/**
 * Auth Routes — /api/v1/auth
 *
 * GET  /me       → return current user (requires auth)
 * POST /logout   → clear session cookie
 *
 * Login is handled by the existing Manus OAuth flow at /api/oauth/callback.
 * These routes complement that flow with REST-style endpoints.
 */

import { Router } from "express";
import { authenticate, AuthenticatedRequest } from "../middleware/authenticate";

export const authRouter = Router();

/**
 * GET /api/v1/auth/me
 * Returns the currently authenticated user's profile.
 * Requires a valid session cookie.
 */
authRouter.get("/me", authenticate, (req: AuthenticatedRequest, res) => {
  res.json({
    user: req.user,
  });
});

/**
 * POST /api/v1/auth/logout
 * Clears the session cookie and logs the user out.
 * Safe to call even if not authenticated.
 */
authRouter.post("/logout", (req, res) => {
  const isSecure = req.protocol === "https" || req.headers["x-forwarded-proto"] === "https";

  res.clearCookie("nm_session", {
    httpOnly: true,
    secure: isSecure,
    sameSite: isSecure ? "none" : "lax",
    path: "/",
  });

  res.json({ success: true, message: "Logged out successfully." });
});
