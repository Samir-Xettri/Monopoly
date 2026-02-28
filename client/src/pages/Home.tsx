// Home Page — Dark Luxe / Neo-Brutalist Game UI
// Hero: asymmetric split-screen with board image on right
// Sections: Features, Board Preview, Cities Teaser, CTA

import { Link } from "wouter";
import { ArrowRight, Dice6, MapPin, BookOpen, Landmark } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GROUPS } from "@/lib/cities";

const HERO_BG = "https://private-us-east-1.manuscdn.com/sessionFile/s0isHS0AO1MZdjRnyeJcTA/sandbox/lDW3uVd0R7rKJEr31S1R3B-img-1_1772109333000_na1fn_aGVyby1iZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvczBpc0hTMEFPMU1aZGpSbnllSmNUQS9zYW5kYm94L2xEVzN1VmQwUjdyS0pFcjMxUzFSM0ItaW1nLTFfMTc3MjEwOTMzMzAwMF9uYTFmbl9hR1Z5YnkxaVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Fe0dEbW5cOjD7lpxQs2G0J8ZPKPK9BXWA~NZfuwGAmAgjiGSMQRt59wPYFQmdRADwXBTkWsrH49mdCKoa9QRsZA1uPUz9g9YnnGRm2JGa261z3SBEK~Xsdu8-ZMUF3W1ei5ZDY46vEFlhxVFLjqsseN4rHj~go5mUSNtJxpmhi91K3KTqBrXwsznH8F0M9mX3ttno0FiBQQt4a5nXgE3KsZljPOx2e-LB1mrA4GlAbo-QTob1Elg0ZSiOCcOTOeCNAdKvkhSA51nWK6QuPEqnQQDhxFmmIDzs0wfkNASXYvw5~CsZs3avMS3JeEdjpZKFPbAUERF8VJR5Ke0RA9DgA__";
const BOARD_IMG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663385285458/JUnJJHLGpnlIPeQQ.png";
const CITIES_BG = "https://private-us-east-1.manuscdn.com/sessionFile/s0isHS0AO1MZdjRnyeJcTA/sandbox/lDW3uVd0R7rKJEr31S1R3B-img-3_1772109348000_na1fn_Y2l0aWVzLWJn.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvczBpc0hTMEFPMU1aZGpSbnllSmNUQS9zYW5kYm94L2xEVzN1VmQwUjdyS0pFcjMxUzFSM0ItaW1nLTNfMTc3MjEwOTM0ODAwMF9uYTFmbl9ZMmwwYVdWekxXSm4ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GVT8Dyzqqpkh2Mfgp4skNPVNKiz3bUOMLuBALMJd-obb331v1INxlfYDnCIpQWmrWvzY~NhuhnJprPnUKceh7TKEYE~B7doRd-hQ3sIuJTwxhJ35U7lyhyLtvJiNa8XrAE1WtuibRMG49PICVwc2CXAb~wOs64kSieo0wASY2~yvu6~O6Or2h8sucOPUpNk3ztiUGY~w9qWMiMkqZWGkw-gjSIyAM6vHDjBgIsyYHLt~jR0SXTnaWac4cgIWQG9-j3Na6uIR4xmSZijyfwAktuokF0G-EJtgn~6mtnP6tSmz3XQs7qc50lEiE6L5tAASBo-6FXDPjy8JTWzA__";

const FEATURES = [
  {
    icon: <MapPin size={24} className="text-[#E63946]" />,
    title: "24 Nepali Cities",
    desc: "From Kathmandu to Mahendranagar — explore the cities of Nepal as board properties.",
  },
  {
    icon: <Dice6 size={24} className="text-[#F4A261]" />,
    title: "Classic Monopoly Rules",
    desc: "All the classic mechanics you love — buy, build, and bankrupt your opponents.",
  },
  {
    icon: <Landmark size={24} className="text-[#06D6A0]" />,
    title: "8 Property Groups",
    desc: "Colour-coded groups from Crimson to Pink, each representing a tier of Nepali cities.",
  },
  {
    icon: <BookOpen size={24} className="text-[#9B5DE5]" />,
    title: "Full Documentation",
    desc: "Complete developer guide, board layout reference, and game rules in one place.",
  },
];

export default function Home() {

  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white">
      <Navbar />

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden pt-16"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D1A] via-[#0D0D1A]/85 to-[#0D0D1A]/40" />

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left: Text */}
          <div>
            <div
              className="inline-block text-[#F4A261] text-sm tracking-[0.3em] uppercase mb-6 px-3 py-1 border border-[#F4A261]/30 rounded"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              नेपाली शहरहरूको खेल
            </div>
            <h1
              className="text-5xl md:text-7xl font-black text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Nepali
              <br />
              <span className="text-[#E63946]">Monopoly</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-md">
              A richup.io-inspired board game reimagined with the cities, culture, and spirit of Nepal.
              Buy properties, build houses, and dominate the board from Kathmandu to Mahendranagar.
            </p>

            {/* Property group colour strip */}
            <div className="flex gap-1 mb-8">
              {GROUPS.map((g) => (
                <div
                  key={g.id}
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: g.color }}
                  title={g.label}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/board"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E63946] text-white font-semibold rounded hover:bg-[#c62f3b] transition-all duration-200 glow-red"
              >
                View the Board <ArrowRight size={16} />
              </Link>
              <Link
                href="/rules"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/80 font-semibold rounded hover:border-[#F4A261]/50 hover:text-[#F4A261] transition-all duration-200"
              >
                Read the Rules
              </Link>
            </div>
          </div>

          {/* Right: Board preview */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#E63946]/20 rounded-2xl blur-2xl" />
              <img
                src={BOARD_IMG}
                alt="Nepali Monopoly Board"
                className="relative w-full max-w-lg rounded-xl shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D1A] to-transparent" />
      </section>

      {/* ─── Features ─── */}
      <section className="py-24 bg-[#0D0D1A]">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#E63946] text-sm tracking-widest uppercase mb-3">What's Inside</p>
            <h2
              className="text-4xl md:text-5xl font-black text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Everything You Need
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3
                  className="text-white font-bold text-lg mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Board Preview ─── */}
      <section className="py-24 bg-[#080810]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#F4A261] text-sm tracking-widest uppercase mb-3">The Game Board</p>
              <h2
                className="text-4xl md:text-5xl font-black text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                A Board Built for Nepal
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                The board features 24 Nepali cities arranged in 8 colour-coded property groups,
                4 transport hubs (airports and express routes), 2 utility companies, and all the
                classic Monopoly special tiles — reimagined with Nepali names and culture.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {GROUPS.map((g) => (
                  <div key={g.id} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: g.color }} />
                    <span className="text-white/60 text-sm">{g.label} Group</span>
                  </div>
                ))}
              </div>
              <Link
                href="/board"
                className="inline-flex items-center gap-2 text-[#E63946] font-semibold hover:gap-3 transition-all duration-200"
              >
                Explore the Full Board <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-radial from-[#E63946]/10 to-transparent rounded-full" />
              <img
                src={BOARD_IMG}
                alt="Nepali Monopoly Board"
                className="relative w-full rounded-2xl shadow-2xl border border-white/10 hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Cities Teaser ─── */}
      <section
        className="relative py-32 overflow-hidden"
        style={{
          backgroundImage: `url(${CITIES_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#0D0D1A]/80" />
        <div className="container relative z-10 text-center">
          <p className="text-[#F4A261] text-sm tracking-widest uppercase mb-4" style={{ fontFamily: "var(--font-devanagari)" }}>
            नेपालका शहरहरू
          </p>
          <h2
            className="text-4xl md:text-6xl font-black text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            24 Cities of Nepal
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            From the ancient temples of Kathmandu to the far-western frontier of Mahendranagar —
            every city on the board has a story.
          </p>
          <Link
            href="/cities"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4A261] text-[#0D0D1A] font-bold rounded hover:bg-[#e8934d] transition-all duration-200 glow-gold"
          >
            Explore All Cities <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ─── Docs CTA ─── */}
      <section className="py-24 bg-[#0D0D1A]">
        <div className="container">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-10 md:p-16 text-center">
            <div className="w-14 h-14 rounded-xl bg-[#9B5DE5]/20 flex items-center justify-center mx-auto mb-6">
              <BookOpen size={28} className="text-[#9B5DE5]" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-black text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Full Documentation Included
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
              Explore the complete developer guide, board layout reference, property data tables,
              and game rules — all written for easy future reference.
            </p>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#9B5DE5]/50 text-[#9B5DE5] font-semibold rounded hover:bg-[#9B5DE5]/10 transition-all duration-200"
            >
              Read the Docs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
