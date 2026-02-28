/**
 * Nepali Monopoly — Express REST API
 * Secure backend with helmet, rate limiting, CORS, JWT auth, and input validation.
 * All routes are prefixed with /api/v1
 */

import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { authRouter } from "./routes/auth";
import { gameRouter } from "./routes/game";
import { leaderboardRouter } from "./routes/leaderboard";
import { userRouter } from "./routes/user";
import { errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";

export function createApiRouter() {
  const app = express.Router();

  // ─── Security Headers (Helmet) ─────────────────────────────────────────────
  // Helmet sets secure HTTP headers to protect against common web vulnerabilities
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", "data:", "https://files.manuscdn.com", "https://private-us-east-1.manuscdn.com"],
          connectSrc: ["'self'"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      crossOriginEmbedderPolicy: false, // Allow CDN images
    })
  );

  // ─── CORS ──────────────────────────────────────────────────────────────────
  // Only allow requests from the same origin in production
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow same-origin requests (origin is undefined for same-origin)
        // and explicitly trusted origins
        const allowed = !origin || origin.includes("manus.space") || origin.includes("localhost");
        callback(null, allowed);
      },
      credentials: true, // Allow cookies
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    })
  );

  // ─── Rate Limiting ─────────────────────────────────────────────────────────
  // Global rate limit: 200 requests per 15 minutes per IP
  const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please try again later." },
    skip: (req) => req.method === "OPTIONS",
  });

  // Strict rate limit for auth endpoints: 10 requests per 15 minutes per IP
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many authentication attempts. Please try again later." },
  });

  app.use(globalLimiter);

  // ─── Body Parsing ──────────────────────────────────────────────────────────
  // Limit body size to 100kb to prevent DoS attacks
  app.use(express.json({ limit: "100kb" }));
  app.use(express.urlencoded({ extended: true, limit: "100kb" }));
  app.use(cookieParser());

  // ─── Request Logger ────────────────────────────────────────────────────────
  app.use(requestLogger);

  // ─── Health Check ──────────────────────────────────────────────────────────
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "nepali-monopoly-api", version: "1.0.0" });
  });

  // ─── API Routes ────────────────────────────────────────────────────────────
  app.use("/auth", authLimiter, authRouter);
  app.use("/game", gameRouter);
  app.use("/leaderboard", leaderboardRouter);
  app.use("/user", userRouter);

  // ─── 404 Handler ──────────────────────────────────────────────────────────
  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  // ─── Global Error Handler ─────────────────────────────────────────────────
  app.use(errorHandler);

  return app;
}
