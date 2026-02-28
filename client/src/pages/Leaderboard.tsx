// Leaderboard Page — Dark Luxe / Neo-Brutalist Game UI
// Static mock data for local demo (no backend required)

import { Trophy, Medal, Crown, TrendingUp, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface LeaderboardEntry {
  id: number;
  playerName: string;
  finalMoney: number;
  propertiesOwned: number;
  rank: number;
  gameDurationMinutes: number | null;
  createdAt: string;
  userName: string | null;
}

// Mock data for demo purposes
const MOCK_ENTRIES: LeaderboardEntry[] = [
  {
    id: 1,
    playerName: "Aarav Shrestha",
    finalMoney: 2450000,
    propertiesOwned: 12,
    rank: 1,
    gameDurationMinutes: 95,
    createdAt: "2026-02-25T14:30:00Z",
    userName: null,
  },
  {
    id: 2,
    playerName: "Saanvi Maharjan",
    finalMoney: 1890000,
    propertiesOwned: 10,
    rank: 2,
    gameDurationMinutes: 82,
    createdAt: "2026-02-24T18:15:00Z",
    userName: null,
  },
  {
    id: 3,
    playerName: "Arjun Thapa",
    finalMoney: 1650000,
    propertiesOwned: 9,
    rank: 3,
    gameDurationMinutes: 78,
    createdAt: "2026-02-23T20:45:00Z",
    userName: null,
  },
  {
    id: 4,
    playerName: "Priya Gurung",
    finalMoney: 1420000,
    propertiesOwned: 8,
    rank: 4,
    gameDurationMinutes: 90,
    createdAt: "2026-02-22T16:20:00Z",
    userName: null,
  },
  {
    id: 5,
    playerName: "Rohan Adhikari",
    finalMoney: 1180000,
    propertiesOwned: 7,
    rank: 5,
    gameDurationMinutes: 65,
    createdAt: "2026-02-21T12:10:00Z",
    userName: null,
  },
  {
    id: 6,
    playerName: "Ananya Rai",
    finalMoney: 980000,
    propertiesOwned: 6,
    rank: 6,
    gameDurationMinutes: 72,
    createdAt: "2026-02-20T19:30:00Z",
    userName: null,
  },
  {
    id: 7,
    playerName: "Kabir Tamang",
    finalMoney: 820000,
    propertiesOwned: 5,
    rank: 7,
    gameDurationMinutes: 88,
    createdAt: "2026-02-19T15:45:00Z",
    userName: null,
  },
  {
    id: 8,
    playerName: "Isha Basnet",
    finalMoney: 650000,
    propertiesOwned: 4,
    rank: 8,
    gameDurationMinutes: 55,
    createdAt: "2026-02-18T11:00:00Z",
    userName: null,
  },
];

function formatMoney(amount: number) {
  if (amount >= 1_000_000) return `Rs. ${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `Rs. ${(amount / 1_000).toFixed(0)}K`;
  return `Rs. ${amount.toLocaleString()}`;
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <Crown size={20} className="text-yellow-400" />;
  if (rank === 2) return <Medal size={20} className="text-slate-300" />;
  if (rank === 3) return <Medal size={20} className="text-amber-600" />;
  return <span className="text-white/40 text-sm font-mono">#{rank}</span>;
}

export default function Leaderboard() {
  const entries = MOCK_ENTRIES;

  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white">
      <Navbar />

      {/* ─── Header ─── */}
      <section className="pt-28 pb-12 bg-gradient-to-b from-[#1a0a0a] to-[#0D0D1A]">
        <div className="container">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#E63946] text-sm tracking-widest uppercase mb-2">
                Hall of Fame
              </p>
              <h1
                className="text-4xl md:text-5xl font-black text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Leaderboard
              </h1>
              <p className="text-white/50 mt-2">
                Top winners ranked by final net worth
              </p>
            </div>
            <div className="px-4 py-2 border border-[#F4A261]/30 rounded-lg text-[#F4A261] text-sm">
              Demo Data
            </div>
          </div>
        </div>
      </section>

      {/* ─── Table ─── */}
      <section className="pb-24">
        <div className="container">
          <div className="rounded-2xl border border-white/10 overflow-hidden">
            {/* Top 3 podium */}
            <div className="grid grid-cols-3 gap-px bg-white/5 border-b border-white/10">
              {[entries[1], entries[0], entries[2]].map((entry, i) => {
                const positions = [2, 1, 3];
                const pos = positions[i];
                const heights = ["h-28", "h-36", "h-24"];
                const colors = [
                  "bg-slate-700/40",
                  "bg-yellow-500/10",
                  "bg-amber-700/30",
                ];
                return (
                  <div
                    key={entry.id}
                    className={`${heights[i]} ${colors[i]} flex flex-col items-center justify-end pb-4 px-4 relative`}
                  >
                    <div className="absolute top-3 right-3">
                      <RankBadge rank={pos} />
                    </div>
                    <p className="font-bold text-white text-sm truncate w-full text-center">
                      {entry.playerName}
                    </p>
                    <p className="text-[#F4A261] text-xs font-mono">
                      {formatMoney(entry.finalMoney)}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Full table */}
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium">
                    Rank
                  </th>
                  <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium">
                    Player
                  </th>
                  <th className="text-right px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium">
                    <span className="flex items-center gap-1 justify-end">
                      <TrendingUp size={12} /> Net Worth
                    </span>
                  </th>
                  <th className="text-right px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium hidden md:table-cell">
                    Properties
                  </th>
                  <th className="text-right px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium hidden lg:table-cell">
                    <span className="flex items-center gap-1 justify-end">
                      <Clock size={12} /> Duration
                    </span>
                  </th>
                  <th className="text-right px-6 py-4 text-white/40 text-xs uppercase tracking-wider font-medium hidden lg:table-cell">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, idx) => (
                  <tr
                    key={entry.id}
                    className={`border-b border-white/5 hover:bg-white/[0.03] transition-colors ${
                      idx === 0 ? "bg-yellow-500/5" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center w-8">
                        <RankBadge rank={idx + 1} />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">
                          {entry.playerName}
                        </p>
                        {entry.userName &&
                          entry.userName !== entry.playerName && (
                            <p className="text-white/30 text-xs">
                              {entry.userName}
                            </p>
                          )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono font-bold text-[#F4A261]">
                        {formatMoney(entry.finalMoney)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right hidden md:table-cell">
                      <span className="text-white/60 text-sm">
                        {entry.propertiesOwned}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right hidden lg:table-cell">
                      <span className="text-white/40 text-sm">
                        {entry.gameDurationMinutes
                          ? `${entry.gameDurationMinutes}m`
                          : "—"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right hidden lg:table-cell">
                      <span className="text-white/30 text-xs">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
