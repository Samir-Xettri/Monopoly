/**
 * Express REST API — Unit Tests
 * Tests for auth, game, leaderboard, and user routes.
 * Uses vitest with mocked database helpers.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import express from "express";
import request from "supertest";
import { createApiRouter } from "./index";

// ─── Mock the DB helpers ───────────────────────────────────────────────────────
vi.mock("./db", () => ({
  getActiveSessions: vi.fn().mockResolvedValue([]),
  getGameSession: vi.fn().mockResolvedValue(null),
  getSessionPlayers: vi.fn().mockResolvedValue([]),
  createGameSession: vi.fn().mockResolvedValue({ id: 1, status: "waiting", playerCount: 1 }),
  joinGameSession: vi.fn().mockResolvedValue({ id: 1, playerName: "Test" }),
  updateGameState: vi.fn().mockResolvedValue(undefined),
  finishGame: vi.fn().mockResolvedValue(undefined),
  getLeaderboard: vi.fn().mockResolvedValue([]),
  getUserStats: vi.fn().mockResolvedValue({ totalGames: 0, wins: 0, losses: 0, winRate: 0, bestMoney: 0, avgMoney: 0, recentGames: [] }),
}));

// ─── Mock JWT auth ─────────────────────────────────────────────────────────────
vi.mock("./middleware/authenticate", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./middleware/authenticate")>();
  return {
    ...actual,
    authenticate: vi.fn((req: any, _res: any, next: any) => {
      req.user = { id: 1, openId: "test-user", name: "Test User", email: "test@example.com", role: "user" };
      next();
    }),
    optionalAuthenticate: vi.fn((_req: any, _res: any, next: any) => next()),
    requireAdmin: vi.fn((_req: any, _res: any, next: any) => next()),
  };
});

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use("/api/v1", createApiRouter());
  return app;
}

// ─── Health Check ──────────────────────────────────────────────────────────────
describe("GET /api/v1/health", () => {
  it("returns 200 with status ok", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.service).toBe("nepali-monopoly-api");
  });
});

// ─── Leaderboard ──────────────────────────────────────────────────────────────
describe("GET /api/v1/leaderboard", () => {
  it("returns 200 with empty entries array", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/leaderboard");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("entries");
    expect(Array.isArray(res.body.entries)).toBe(true);
  });

  it("rejects invalid limit parameter", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/leaderboard?limit=999");
    expect(res.status).toBe(422);
    expect(res.body).toHaveProperty("error");
  });
});

// ─── Game Sessions ─────────────────────────────────────────────────────────────
describe("GET /api/v1/game/sessions", () => {
  it("returns 200 with sessions array", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/game/sessions");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("sessions");
    expect(Array.isArray(res.body.sessions)).toBe(true);
  });
});

describe("GET /api/v1/game/sessions/:id", () => {
  it("returns 404 when session does not exist", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/game/sessions/9999");
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });

  it("rejects non-integer session id", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/game/sessions/abc");
    expect(res.status).toBe(422);
  });
});

describe("POST /api/v1/game/sessions", () => {
  it("creates a session with valid input", async () => {
    const app = createTestApp();
    const res = await request(app)
      .post("/api/v1/game/sessions")
      .send({ playerName: "Hari", color: "#E63946" });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("session");
  });

  it("rejects empty playerName", async () => {
    const app = createTestApp();
    const res = await request(app)
      .post("/api/v1/game/sessions")
      .send({ playerName: "", color: "#E63946" });
    expect(res.status).toBe(422);
  });

  it("rejects missing color", async () => {
    const app = createTestApp();
    const res = await request(app)
      .post("/api/v1/game/sessions")
      .send({ playerName: "Hari" });
    expect(res.status).toBe(422);
  });

  it("rejects playerName longer than 64 characters", async () => {
    const app = createTestApp();
    const res = await request(app)
      .post("/api/v1/game/sessions")
      .send({ playerName: "A".repeat(65), color: "#E63946" });
    expect(res.status).toBe(422);
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
describe("Unknown routes", () => {
  it("returns 404 for unknown routes", async () => {
    const app = createTestApp();
    const res = await request(app).get("/api/v1/nonexistent");
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });
});
