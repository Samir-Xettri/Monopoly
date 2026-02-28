// Footer — Dark Luxe / Neo-Brutalist Game UI

import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080810] py-12 mt-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded bg-[#E63946] flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-devanagari)" }}>न</span>
              </div>
              <span className="text-white font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Nepali Monopoly
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              A Nepali-themed board game inspired by richup.io, featuring the cities and culture of Nepal.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/80 font-semibold text-sm uppercase tracking-wider mb-4">Navigate</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/board", label: "The Board" },
                { href: "/cities", label: "Cities" },
                { href: "/rules", label: "Game Rules" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 hover:text-[#F4A261] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Docs */}
          <div>
            <h4 className="text-white/80 font-semibold text-sm uppercase tracking-wider mb-4">Documentation</h4>
            <ul className="space-y-2">
              {[
                { href: "/docs", label: "Introduction" },
                { href: "/docs/board-layout", label: "Board Layout" },
                { href: "/docs/properties", label: "Properties & Cities" },
                { href: "/docs/developer-guide", label: "Developer Guide" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 hover:text-[#F4A261] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © 2026 Nepali Monopoly. Designed with ❤️ for Nepal.
          </p>
          <p className="text-[#F4A261]/60 text-xs" style={{ fontFamily: "var(--font-devanagari)" }}>
            नेपाल — सगरमाथाको देश
          </p>
        </div>
      </div>
    </footer>
  );
}
