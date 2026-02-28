/**
 * Leaderboard Routes — /api/v1/leaderboard
 *
 * GET /       → paginated list of top winners (public)
 */

import { Router } from "express";
import { query, validationResult } from "express-validator";
import { getLeaderboard } from "../db";

export const leaderboardRouter = Router();

leaderboardRouter.get(
  "/",
  [
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("offset").optional().isInt({ min: 0 }).toInt(),
  ],
  async (req: any, res: any, next: any) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ error: "Validation failed.", details: errors.array() });
    }

    try {
      const limit = (req.query.limit as number | undefined) ?? 20;
      const offset = (req.query.offset as number | undefined) ?? 0;
      const entries = await getLeaderboard(limit, offset);
      res.json({ entries, limit, offset });
    } catch (err) {
      next(err);
    }
  }
);
