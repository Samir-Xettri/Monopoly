// Rules Page — Dark Luxe / Neo-Brutalist Game UI
// Full game rules with anchored sections and sidebar navigation

import { useState, useEffect, type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SECTIONS = [
  { id: "objective", title: "Objective" },
  { id: "setup", title: "Game Setup" },
  { id: "turn", title: "Taking a Turn" },
  { id: "properties", title: "Buying Properties" },
  { id: "rent", title: "Paying Rent" },
  { id: "houses-hotels", title: "Houses & Hotels" },
  { id: "mortgages", title: "Mortgages" },
  { id: "jail", title: "Jail" },
  { id: "special-tiles", title: "Special Tiles" },
  { id: "bankruptcy", title: "Bankruptcy" },
  { id: "winning", title: "Winning the Game" },
];

const RULE_CONTENT: Record<string, { heading: string; body: ReactNode }> = {
  objective: {
    heading: "Objective",
    body: (
      <>
        <p>The goal of Nepali Monopoly is to become the wealthiest player by buying, renting, and trading the cities of Nepal. The last player remaining solvent — after all others have gone bankrupt — wins the game.</p>
        <p className="mt-4">Unlike standard Monopoly, all prices are denominated in <strong className="text-[#F4A261]">Nepali Rupees (Rs.)</strong>, and all properties represent real cities across Nepal's seven provinces.</p>
      </>
    ),
  },
  setup: {
    heading: "Game Setup",
    body: (
      <>
        <p>Before play begins, complete the following setup steps:</p>
        <ol className="mt-4 space-y-3 list-decimal list-inside text-white/70">
          <li>Place the board on a flat surface. Each player chooses a token (e.g., yak, khukuri, lotus, pagoda).</li>
          <li>Separate the <strong className="text-white">Chance</strong> and <strong className="text-white">Surprise</strong> (Community Chest) cards into two shuffled decks and place them face-down on their designated board spaces.</li>
          <li>The Banker distributes <strong className="text-[#F4A261]">Rs. 1,50,000</strong> to each player in the following denominations: 2×Rs.50,000, 4×Rs.10,000, 1×Rs.5,000, 1×Rs.1,000, 2×Rs.500, 5×Rs.100.</li>
          <li>All players place their tokens on the <strong className="text-[#06D6A0]">GO</strong> corner tile.</li>
          <li>The youngest player goes first. Play proceeds clockwise.</li>
        </ol>
      </>
    ),
  },
  turn: {
    heading: "Taking a Turn",
    body: (
      <>
        <p>On your turn, roll both dice and move your token clockwise the indicated number of spaces. Then take the appropriate action based on the tile you land on:</p>
        <div className="mt-4 space-y-3">
          {[
            { tile: "Unowned Property", action: "You may buy it from the bank at the listed price, or it goes to auction." },
            { tile: "Owned Property", action: "Pay rent to the owner. Rent increases with houses and hotels." },
            { tile: "Chance / Surprise", action: "Draw the top card from the respective deck and follow its instructions." },
            { tile: "Income Tax", action: "Pay Rs. 2,000 to the bank." },
            { tile: "Luxury Tax", action: "Pay Rs. 750 to the bank." },
            { tile: "GO", action: "Collect Rs. 20,000 salary when you pass or land on GO." },
            { tile: "Free Parking", action: "No action. Rest and relax." },
            { tile: "Go to Jail", action: "Move directly to Jail. Do not pass GO. Do not collect salary." },
          ].map((item) => (
            <div key={item.tile} className="flex gap-4 p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[#E63946] font-semibold text-sm min-w-[140px]">{item.tile}</div>
              <div className="text-white/60 text-sm">{item.action}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-white/60">If you roll <strong className="text-white">doubles</strong>, take another turn after completing your current one. Roll doubles three times in a row and you go directly to Jail.</p>
      </>
    ),
  },
  properties: {
    heading: "Buying Properties",
    body: (
      <>
        <p>When you land on an unowned city, you have the right to buy it at the printed price. If you choose not to buy, the Banker auctions it to the highest bidder — any player may bid, including you.</p>
        <p className="mt-4">Each city belongs to a <strong className="text-white">colour group</strong>. Owning all cities in a group gives you a <strong className="text-[#F4A261]">monopoly</strong> on that group, which doubles the base rent and allows you to build houses and hotels.</p>
        <p className="mt-4">Transport hubs (airports and express routes) and utility companies follow different rent rules — see the Board page for details.</p>
      </>
    ),
  },
  rent: {
    heading: "Paying Rent",
    body: (
      <>
        <p>When you land on a city owned by another player, you must pay rent. The rent amount depends on the number of houses or hotels built on that property:</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 pr-4 text-white/50 font-medium">Development</th>
                <th className="text-right py-2 text-white/50 font-medium">Rent Multiplier</th>
              </tr>
            </thead>
            <tbody className="text-white/70">
              {[
                ["No development (monopoly)", "2× base rent"],
                ["1 House", "Printed house rent 1"],
                ["2 Houses", "Printed house rent 2"],
                ["3 Houses", "Printed house rent 3"],
                ["4 Houses", "Printed house rent 4"],
                ["1 Hotel", "Maximum printed rent"],
              ].map(([dev, rent]) => (
                <tr key={dev} className="border-b border-white/5">
                  <td className="py-2 pr-4">{dev}</td>
                  <td className="py-2 text-right text-[#F4A261]">{rent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-white/60">If a property is mortgaged, no rent is collected. The owner must announce the mortgage status when asked.</p>
      </>
    ),
  },
  "houses-hotels": {
    heading: "Houses & Hotels",
    body: (
      <>
        <p>Once you own all cities in a colour group (a monopoly), you may begin building houses. Houses must be built <strong className="text-white">evenly</strong> across all properties in the group — you cannot build a second house on one property until all others in the group have one house.</p>
        <p className="mt-4">When all four properties in a group have 4 houses each, you may upgrade to a <strong className="text-[#F4A261]">hotel</strong> by returning the 4 houses to the bank and paying the hotel cost. A hotel represents the maximum development level.</p>
        <p className="mt-4">The bank has a limited supply of houses and hotels. If the bank runs out, no further building is permitted until houses are returned.</p>
      </>
    ),
  },
  mortgages: {
    heading: "Mortgages",
    body: (
      <>
        <p>If you need cash, you may mortgage a property to the bank for its <strong className="text-[#F4A261]">mortgage value</strong> (printed on the property card, typically half the purchase price). A mortgaged property cannot collect rent.</p>
        <p className="mt-4">To lift a mortgage, pay the bank the mortgage value plus <strong className="text-white">10% interest</strong>. All houses and hotels must be sold before a property can be mortgaged.</p>
        <p className="mt-4">If you acquire a mortgaged property through trade, you must either lift the mortgage immediately (paying the value + 10%) or pay a 10% fee and lift it later.</p>
      </>
    ),
  },
  jail: {
    heading: "Jail",
    body: (
      <>
        <p>You are sent to Jail when you:</p>
        <ul className="mt-3 space-y-2 list-disc list-inside text-white/70">
          <li>Land on the "Go to Jail" corner tile.</li>
          <li>Draw a Chance or Surprise card that says "Go to Jail."</li>
          <li>Roll doubles three times in a row.</li>
        </ul>
        <p className="mt-4">While in Jail, you do not move but may still collect rent from properties you own. To get out of Jail:</p>
        <ul className="mt-3 space-y-2 list-disc list-inside text-white/70">
          <li>Roll doubles on any of your next three turns.</li>
          <li>Use a "Get Out of Jail Free" card.</li>
          <li>Pay a fine of <strong className="text-[#E63946]">Rs. 500</strong> before rolling.</li>
        </ul>
        <p className="mt-4 text-white/60">If you have not rolled doubles after three turns, you must pay the Rs. 500 fine and move.</p>
      </>
    ),
  },
  "special-tiles": {
    heading: "Special Tiles",
    body: (
      <>
        <div className="space-y-6">
          {[
            {
              name: "Chance (चान्स)",
              color: "#E63946",
              desc: "Draw a card and follow its instructions. Cards may move you to specific locations, grant or take money, or send you to Jail.",
            },
            {
              name: "Surprise / Community Chest (सरप्राइज)",
              color: "#F4A261",
              desc: "Draw a community card. These typically involve collecting or paying money to/from the bank or other players.",
            },
            {
              name: "Income Tax (आयकर)",
              color: "#FFD166",
              desc: "Pay Rs. 2,000 to the bank. No choice is given.",
            },
            {
              name: "Luxury Tax (विलासिता कर)",
              color: "#9B5DE5",
              desc: "Pay Rs. 750 to the bank. This tile is near the end of the board.",
            },
          ].map((t) => (
            <div key={t.name} className="flex gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
              <div className="w-1 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
              <div>
                <h4 className="text-white font-bold mb-1" style={{ fontFamily: "var(--font-display)" }}>{t.name}</h4>
                <p className="text-white/60 text-sm">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  bankruptcy: {
    heading: "Bankruptcy",
    body: (
      <>
        <p>A player is declared <strong className="text-[#E63946]">bankrupt</strong> when they owe more money than they can raise — even after mortgaging all properties and selling all buildings.</p>
        <p className="mt-4">If you go bankrupt owing money to <strong className="text-white">another player</strong>, all your assets (properties, cash, and Get Out of Jail Free cards) are transferred to that player. Mortgaged properties are transferred at their mortgage value.</p>
        <p className="mt-4">If you go bankrupt owing money to <strong className="text-white">the bank</strong>, all your assets are returned to the bank and auctioned off.</p>
        <p className="mt-4 text-white/60">A bankrupt player is eliminated from the game. The game continues until only one player remains.</p>
      </>
    ),
  },
  winning: {
    heading: "Winning the Game",
    body: (
      <>
        <p>The game ends when all players but one have gone bankrupt. The last remaining player is declared the <strong className="text-[#F4A261]">winner</strong> — the richest person in Nepal!</p>
        <p className="mt-4">For a shorter game, players may agree on a <strong className="text-white">time limit</strong> before starting. When the timer expires, the player with the highest net worth (cash + property values + building values − mortgages) wins.</p>
        <div className="mt-6 p-5 rounded-xl border border-[#F4A261]/30 bg-[#F4A261]/5">
          <p className="text-[#F4A261] font-semibold mb-2" style={{ fontFamily: "var(--font-devanagari)" }}>
            विजेताको सन्देश
          </p>
          <p className="text-white/70 text-sm italic">
            "The winner of Nepali Monopoly has mastered the art of investment, negotiation, and strategic thinking — just like the great traders and entrepreneurs of Nepal's history."
          </p>
        </div>
      </>
    ),
  },
};

export default function Rules() {
  const [activeSection, setActiveSection] = useState("objective");

  useEffect(() => {
    const handleScroll = () => {
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(section.id);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white">
      <Navbar />

      {/* ─── Header ─── */}
      <div className="pt-24 pb-12 border-b border-white/10 bg-[#080810]">
        <div className="container">
          <p className="text-[#E63946] text-sm tracking-widest uppercase mb-3">Game Rules</p>
          <h1
            className="text-4xl md:text-6xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How to Play
          </h1>
          <p className="text-white/60 max-w-2xl leading-relaxed">
            A complete guide to the rules of Nepali Monopoly — from setup to winning. All rules are
            adapted from classic Monopoly with Nepali pricing and cultural context.
          </p>
        </div>
      </div>

      {/* ─── Content ─── */}
      <div className="container py-16">
        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24">
              <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Sections</p>
              <nav className="space-y-1">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSection(s.id)}
                    className={`block px-3 py-2 rounded text-sm transition-all duration-200 ${
                      activeSection === s.id
                        ? "bg-[#E63946]/20 text-[#E63946] border-l-2 border-[#E63946]"
                        : "text-white/50 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 max-w-3xl space-y-16">
            {SECTIONS.map((s) => {
              const content = RULE_CONTENT[s.id];
              return (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-[#E63946]/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#E63946]" />
                    </div>
                    <h2
                      className="text-2xl md:text-3xl font-black text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {content.heading}
                    </h2>
                  </div>
                  <div className="text-white/70 leading-relaxed pl-12">
                    {content.body}
                  </div>
                  <div className="mt-8 border-b border-white/5" />
                </section>
              );
            })}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
