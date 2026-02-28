/**
 * User Routes — /api/v1/user
 *
 * GET /stats   → current user's game statistics (auth required)
 */

import { Router, Response, NextFunction } from "express";
import { authenticate, AuthenticatedRequest } from "../middleware/authenticate";
import { getUserStats } from "../db";

export const userRouter = Router();

userRouter.get(
  "/stats",
  authenticate,
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const stats = await getUserStats(req.user!.id);
      res.json({ stats });
    } catch (err) {
      next(err);
    }
  }
);
