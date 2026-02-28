// Cities Page — Dark Luxe / Neo-Brutalist Game UI
// Filterable, searchable city grid with property group filter

import { useState, useMemo } from "react";
import { Search, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CITIES, GROUPS, formatRs, type PropertyGroup } from "@/lib/cities";

const CITIES_BG = "https://private-us-east-1.manuscdn.com/sessionFile/s0isHS0AO1MZdjRnyeJcTA/sandbox/lDW3uVd0R7rKJEr31S1R3B-img-3_1772109348000_na1fn_Y2l0aWVzLWJn.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvczBpc0hTMEFPMU1aZGpSbnllSmNUQS9zYW5kYm94L2xEVzN1VmQwUjdyS0pFcjMxUzFSM0ItaW1nLTNfMTc3MjEwOTM0ODAwMF9uYTFmbl9ZMmwwYVdWekxXSm4ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=GVT8Dyzqqpkh2Mfgp4skNPVNKiz3bUOMLuBALMJd-obb331v1INxlfYDnCIpQWmrWvzY~NhuhnJprPnUKceh7TKEYE~B7doRd-hQ3sIuJTwxhJ35U7lyhyLtvJiNa8XrAE1WtuibRMG49PICVwc2CXAb~wOs64kSieo0wASY2~yvu6~O6Or2h8sucOPUpNk3ztiUGY~w9qWMiMkqZWGkw-gjSIyAM6vHDjBgIsyYHLt~jR0SXTnaWac4cgIWQG9-j3Na6uIR4xmSZijyfwAktuokF0G-EJtgn~6mtnP6tSmz3XQs7qc50lEiE6L5tAASBo-6FXDPjy8JTWzA__";

export default function Cities() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<PropertyGroup | "all">("all");

  const filtered = useMemo(() => {
    return CITIES.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.nameNepali.includes(search) ||
        c.province.toLowerCase().includes(search.toLowerCase());
      const matchGroup = activeGroup === "all" || c.group === activeGroup;
      return matchSearch && matchGroup;
    });
  }, [search, activeGroup]);

  const getGroupInfo = (id: PropertyGroup) => GROUPS.find((g) => g.id === id)!;

  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white">
      <Navbar />

      {/* ─── Header ─── */}
      <div
        className="relative pt-24 pb-20 overflow-hidden"
        style={{
          backgroundImage: `url(${CITIES_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D1A]/60 via-[#0D0D1A]/70 to-[#0D0D1A]" />
        <div className="container relative z-10">
          <p className="text-[#F4A261] text-sm tracking-widest uppercase mb-3" style={{ fontFamily: "var(--font-devanagari)" }}>
            नेपालका शहरहरू
          </p>
          <h1
            className="text-4xl md:text-6xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Cities of Nepal
          </h1>
          <p className="text-white/60 max-w-xl leading-relaxed">
            All 24 properties on the Nepali Monopoly board, each representing a real city of Nepal.
            Filter by property group or search by name.
          </p>
        </div>
      </div>

      {/* ─── Filters ─── */}
      <div className="sticky top-16 z-30 bg-[#0D0D1A]/90 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search cities…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#E63946]/50 transition-colors"
            />
          </div>

          {/* Group filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveGroup("all")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeGroup === "all"
                  ? "bg-white text-[#0D0D1A]"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              All ({CITIES.length})
            </button>
            {GROUPS.map((g) => (
              <button
                key={g.id}
                onClick={() => setActiveGroup(g.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeGroup === g.id ? "text-white" : "text-white/60 hover:text-white"
                }`}
                style={
                  activeGroup === g.id
                    ? { backgroundColor: g.color }
                    : { backgroundColor: g.color + "22", border: `1px solid ${g.color}44` }
                }
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── City Grid ─── */}
      <section className="py-12">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-white/40">
              <MapPin size={40} className="mx-auto mb-4 opacity-30" />
              <p>No cities found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((city) => {
                const group = getGroupInfo(city.group);
                return (
                  <div
                    key={city.id}
                    className="rounded-xl overflow-hidden border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 group flex flex-col"
                  >
                    {/* Color bar */}
                    <div className="h-2" style={{ backgroundColor: group.color }} />

                    <div className="p-5 flex flex-col flex-1">
                      {/* Name */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3
                            className="text-white font-bold text-lg leading-tight"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {city.name}
                          </h3>
                          <p
                            className="text-sm mt-0.5"
                            style={{ color: group.color, fontFamily: "var(--font-devanagari)" }}
                          >
                            {city.nameNepali}
                          </p>
                        </div>
                        <div
                          className="px-2 py-0.5 rounded text-xs font-semibold mt-1"
                          style={{ backgroundColor: group.color + "22", color: group.color }}
                        >
                          {group.label}
                        </div>
                      </div>

                      {/* Province */}
                      <div className="flex items-center gap-1.5 mb-3 text-white/40 text-xs">
                        <MapPin size={11} />
                        <span>{city.province}</span>
                      </div>

                      {/* Description */}
                      <p className="text-white/50 text-sm leading-relaxed flex-1 mb-4">
                        {city.description}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
                        <div>
                          <div className="text-white/30 text-xs mb-0.5">Price</div>
                          <div className="text-white font-bold text-sm">{formatRs(city.price)}</div>
                        </div>
                        <div>
                          <div className="text-white/30 text-xs mb-0.5">Base Rent</div>
                          <div className="font-bold text-sm" style={{ color: group.color }}>
                            {formatRs(city.rent)}
                          </div>
                        </div>
                        {city.population && (
                          <div className="col-span-2">
                            <div className="text-white/30 text-xs mb-0.5">Population</div>
                            <div className="text-white/60 text-sm">{city.population}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="text-center text-white/30 text-sm mt-8">
            Showing {filtered.length} of {CITIES.length} cities
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
