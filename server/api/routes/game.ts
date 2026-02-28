/**
 * Game Routes — /api/v1/game
 *
 * GET  /sessions          → list open game sessions (public)
 * GET  /sessions/:id      → get a single session (public)
 * POST /sessions          → create a new session (auth required)
 * POST /sessions/:id/join → join a session (auth required)
 * PUT  /sessions/:id/state → update game state (host only)
 * POST /sessions/:id/finish → finish game and record results (host only)
 */

import { Router, Response, NextFunction } from "express";
import { body, param, validationResult } from "express-validator";
import { authenticate, AuthenticatedRequest } from "../middleware/authenticate";
import { createError } from "../middleware/errorHandler";
import {
  getActiveSessions,
  getGameSession,
  getSessionPlayers,
  createGameSession,
  joinGameSession,
  updateGameState,
  finishGame,
} from "../db";

export const gameRouter = Router();

// ─── Validation helpers ────────────────────────────────────────────────────────
function handleValidation(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ error: "Validation failed.", details: errors.array() });
  }
  next();
}

// ─── GET /sessions ─────────────────────────────────────────────────────────────
gameRouter.get("/sessions", async (_req, res, next) => {
  try {
    const sessions = await getActiveSessions();
    res.json({ sessions });
  } catch (err) {
    next(err);
  }
});

// ─── GET /sessions/:id ─────────────────────────────────────────────────────────
gameRouter.get(
  "/sessions/:id",
  param("id").isInt({ min: 1 }).toInt(),
  handleValidation,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id, 10);
      const session = await getGameSession(sessionId);
      if (!session) {
        return next(createError("Game session not found.", 404, "NOT_FOUND"));
      }
      const players = await getSessionPlayers(sessionId);
      res.json({ session, players });
    } catch (err) {
      next(err);
    }
  }
);

// ─── POST /sessions ────────────────────────────────────────────────────────────
gameRouter.post(
  "/sessions",
  authenticate,
  [
    body("playerName").isString().trim().isLength({ min: 1, max: 64 }).withMessage("Player name must be 1–64 characters."),
    body("color").isString().trim().isLength({ min: 1, max: 16 }).withMessage("Color must be 1–16 characters."),
  ],
  handleValidation,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const session = await createGameSession({
        hostUserId: req.user!.id,
        playerName: req.body.playerName,
        color: req.body.color,
      });
      res.status(201).json({ session });
    } catch (err) {
      next(err);
    }
  }
);

// ─── POST /sessions/:id/join ───────────────────────────────────────────────────
gameRouter.post(
  "/sessions/:id/join",
  authenticate,
  [
    param("id").isInt({ min: 1 }).toInt(),
    body("playerName").isString().trim().isLength({ min: 1, max: 64 }),
    body("color").isString().trim().isLength({ min: 1, max: 16 }),
  ],
  handleValidation,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id, 10);
      const session = await getGameSession(sessionId);

      if (!session) return next(createError("Game session not found.", 404, "NOT_FOUND"));
      if (session.status !== "waiting") return next(createError("This game has already started or finished.", 400, "GAME_STARTED"));
      if (session.playerCount >= 6) return next(createError("This game is full (max 6 players).", 400, "GAME_FULL"));

      const player = await joinGameSession({
        sessionId,
        userId: req.user!.id,
        playerName: req.body.playerName,
        color: req.body.color,
      });

      res.status(201).json({ player });
    } catch (err) {
      next(err);
    }
  }
);

// ─── PUT /sessions/:id/state ───────────────────────────────────────────────────
gameRouter.put(
  "/sessions/:id/state",
  authenticate,
  [
    param("id").isInt({ min: 1 }).toInt(),
    body("gameState").isObject().withMessage("gameState must be an object."),
  ],
  handleValidation,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id, 10);
      const session = await getGameSession(sessionId);

      if (!session) return next(createError("Game session not found.", 404, "NOT_FOUND"));
      // Security: only the host can update game state
      if (session.hostUserId !== req.user!.id) {
        return next(createError("Only the game host can update the game state.", 403, "FORBIDDEN"));
      }
      if (session.status === "finished") {
        return next(createError("Cannot update a finished game.", 400, "GAME_FINISHED"));
      }

      await updateGameState(sessionId, req.body.gameState);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }
);

// ─── POST /sessions/:id/finish ─────────────────────────────────────────────────
gameRouter.post(
  "/sessions/:id/finish",
  authenticate,
  [
    param("id").isInt({ min: 1 }).toInt(),
    body("results").isArray({ min: 1 }).withMessage("results must be a non-empty array."),
    body("results.*.playerId").isInt({ min: 1 }),
    body("results.*.finalMoney").isInt({ min: 0 }),
    body("results.*.propertiesOwned").isInt({ min: 0 }),
    body("results.*.rank").isInt({ min: 1 }),
  ],
  handleValidation,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const sessionId = parseInt(req.params.id, 10);
      const session = await getGameSession(sessionId);

      if (!session) return next(createError("Game session not found.", 404, "NOT_FOUND"));
      if (session.hostUserId !== req.user!.id) {
        return next(createError("Only the game host can finish the game.", 403, "FORBIDDEN"));
      }
      if (session.status === "finished") {
        return next(createError("Game is already finished.", 400, "GAME_FINISHED"));
      }

      await finishGame(sessionId, req.body.results);
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }
);
