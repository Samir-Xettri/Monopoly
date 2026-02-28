/**
 * Database helpers for the Express REST API.
 * All queries go through Drizzle ORM — no raw SQL strings.
 */

import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  gameSessions,
  gamePlayers,
  leaderboard,
  users,
  InsertGameSession,
  InsertGamePlayer,
} from "../../drizzle/schema";

let _db: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    _db = drizzle(process.env.DATABASE_URL);
  }
  if (!_db) throw new Error("Database not available.");
  return _db;
}

// ─── Game Sessions ─────────────────────────────────────────────────────────────

export async function createGameSession({
  hostUserId,
  playerName,
  color,
}: {
  hostUserId: number;
  playerName: string;
  color: string;
}) {
  const db = getDb();

  // Create the session
  const [result] = await db.insert(gameSessions).values({
    hostUserId,
    status: "waiting",
    playerCount: 1,
    gameState: null,
    startedAt: null,
    finishedAt: null,
  });

  const sessionId = (result as { insertId: number }).insertId;

  // Add the host as the first player
  await db.insert(gamePlayers).values({
    sessionId,
    userId: hostUserId,
    playerName,
    color,
    position: 0,
    money: 150000,
    isJailed: false,
    jailTurns: 0,
    isBankrupt: false,
  });

  return getGameSession(sessionId);
}

export async function getGameSession(sessionId: number) {
  const db = getDb();
  const sessions = await db
    .select()
    .from(gameSessions)
    .where(eq(gameSessions.id, sessionId))
    .limit(1);
  return sessions[0] ?? null;
}

export async function getActiveSessions() {
  const db = getDb();
  return db
    .select()
    .from(gameSessions)
    .where(eq(gameSessions.status, "waiting"))
    .orderBy(desc(gameSessions.createdAt))
    .limit(20);
}

export async function joinGameSession({
  sessionId,
  userId,
  playerName,
  color,
}: {
  sessionId: number;
  userId: number;
  playerName: string;
  color: string;
}) {
  const db = getDb();

  // Add the player
  await db.insert(gamePlayers).values({
    sessionId,
    userId,
    playerName,
    color,
    position: 0,
    money: 150000,
    isJailed: false,
    jailTurns: 0,
    isBankrupt: false,
  });

  // Increment player count
  const session = await getGameSession(sessionId);
  if (session) {
    await db
      .update(gameSessions)
      .set({ playerCount: session.playerCount + 1 })
      .where(eq(gameSessions.id, sessionId));
  }

  // Return the new player record
  const players = await db
    .select()
    .from(gamePlayers)
    .where(
      and(
        eq(gamePlayers.sessionId, sessionId),
        eq(gamePlayers.userId, userId)
      )
    )
    .orderBy(desc(gamePlayers.createdAt))
    .limit(1);

  return players[0];
}

export async function getSessionPlayers(sessionId: number) {
  const db = getDb();
  return db
    .select()
    .from(gamePlayers)
    .where(eq(gamePlayers.sessionId, sessionId));
}

export async function updateGameState(
  sessionId: number,
  gameState: Record<string, unknown>
) {
  const db = getDb();
  await db
    .update(gameSessions)
    .set({ gameState, status: "active", startedAt: new Date() })
    .where(eq(gameSessions.id, sessionId));
}

export async function finishGame(
  sessionId: number,
  results: Array<{
    playerId: number;
    finalMoney: number;
    propertiesOwned: number;
    rank: number;
  }>
) {
  const db = getDb();

  // Mark session as finished
  await db
    .update(gameSessions)
    .set({ status: "finished", finishedAt: new Date() })
    .where(eq(gameSessions.id, sessionId));

  // Get session to calculate duration
  const session = await getGameSession(sessionId);
  const durationMinutes = session?.startedAt
    ? Math.round((Date.now() - session.startedAt.getTime()) / 60000)
    : null;

  // Record each player's result in the leaderboard
  for (const result of results) {
    const player = await db
      .select()
      .from(gamePlayers)
      .where(eq(gamePlayers.id, result.playerId))
      .limit(1);

    if (player[0]?.userId) {
      await db.insert(leaderboard).values({
        userId: player[0].userId,
        sessionId,
        playerName: player[0].playerName,
        finalMoney: result.finalMoney,
        propertiesOwned: result.propertiesOwned,
        rank: result.rank,
        gameDurationMinutes: durationMinutes,
      });

      // Update player rank
      await db
        .update(gamePlayers)
        .set({ rank: result.rank, isBankrupt: result.rank > 1 })
        .where(eq(gamePlayers.id, result.playerId));
    }
  }
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────

export async function getLeaderboard(limit = 20, offset = 0) {
  const db = getDb();
  return db
    .select({
      id: leaderboard.id,
      playerName: leaderboard.playerName,
      finalMoney: leaderboard.finalMoney,
      propertiesOwned: leaderboard.propertiesOwned,
      rank: leaderboard.rank,
      gameDurationMinutes: leaderboard.gameDurationMinutes,
      createdAt: leaderboard.createdAt,
      userName: users.name,
    })
    .from(leaderboard)
    .leftJoin(users, eq(leaderboard.userId, users.id))
    .where(eq(leaderboard.rank, 1)) // Only show winners
    .orderBy(desc(leaderboard.finalMoney))
    .limit(limit)
    .offset(offset);
}

// ─── User Stats ───────────────────────────────────────────────────────────────

export async function getUserStats(userId: number) {
  const db = getDb();

  const entries = await db
    .select()
    .from(leaderboard)
    .where(eq(leaderboard.userId, userId))
    .orderBy(desc(leaderboard.createdAt));

  const totalGames = entries.length;
  const wins = entries.filter((e) => e.rank === 1).length;
  const bestMoney = entries.reduce((max, e) => Math.max(max, e.finalMoney), 0);
  const avgMoney =
    totalGames > 0
      ? Math.round(entries.reduce((sum, e) => sum + e.finalMoney, 0) / totalGames)
      : 0;

  return {
    totalGames,
    wins,
    losses: totalGames - wins,
    winRate: totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0,
    bestMoney,
    avgMoney,
    recentGames: entries.slice(0, 5),
  };
}
