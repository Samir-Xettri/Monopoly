// Board Page — Full-screen board viewer
// Board fits exactly to screen, clean and simple for gameplay

import { Home, Info } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";

const BOARD_IMG =
  "https://files.manuscdn.com/user_upload_by_module/session_file/310519663385285458/JUnJJHLGpnlIPeQQ.png";

export default function Board() {
  return (
    <div className="h-screen w-screen bg-[#0D0D1A] overflow-hidden relative flex items-center justify-center">
      {/* Hidden navbar that shows on hover near top */}
      <Navbar hideByDefault />

      {/* Board image - fits exactly to screen */}
      <img
        src={BOARD_IMG}
        alt="Nepali Monopoly Board"
        className="max-w-full max-h-full w-auto h-auto object-contain select-none"
        style={{
          width: "min(100vw, 100vh)",
          height: "min(100vw, 100vh)",
        }}
        draggable={false}
      />

      {/* Simple navigation controls - bottom center */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0D0D1A]/90 backdrop-blur-md border border-white/10 shadow-2xl">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <Home size={18} />
          <span className="text-sm">Home</span>
        </Link>

        <div className="w-px h-6 bg-white/20" />

        <Link
          href="/cities"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <Info size={18} />
          <span className="text-sm">City Details</span>
        </Link>
      </div>

      {/* Title - top right */}
      <div className="fixed top-4 right-4 text-right">
        <div className="text-[#E63946] text-xs tracking-widest uppercase">
          Game Board
        </div>
        <div
          className="text-white font-bold text-sm"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Nepali Monopoly
        </div>
      </div>
    </div>
  );
}
