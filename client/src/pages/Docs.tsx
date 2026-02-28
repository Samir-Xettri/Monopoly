// Docs Page — Dark Luxe / Neo-Brutalist Game UI
// Integrated documentation site with sidebar navigation and MDX-style content

import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ChevronRight,
  ExternalLink,
  Code2,
  BookOpen,
  Layers,
  Map,
  Settings,
  FileText,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CITIES, GROUPS, RAILROADS, UTILITIES, formatRs } from "@/lib/cities";

// ─── Sidebar structure ────────────────────────────────────────────────────────
const DOC_SECTIONS = [
  {
    group: "Getting Started",
    icon: <BookOpen size={14} />,
    items: [
      { id: "introduction", label: "Introduction" },
      { id: "quick-start", label: "Quick Start" },
    ],
  },
  {
    group: "Game Concepts",
    icon: <Map size={14} />,
    items: [
      { id: "board-layout", label: "Board Layout" },
      { id: "properties", label: "Properties & Cities" },
      { id: "special-tiles", label: "Special Tiles" },
    ],
  },
  {
    group: "Developer Guide",
    icon: <Code2 size={14} />,
    items: [
      { id: "project-structure", label: "Project Structure" },
      { id: "tech-stack", label: "Tech Stack" },
      { id: "deployment", label: "Deployment" },
    ],
  },
  {
    group: "Reference",
    icon: <FileText size={14} />,
    items: [
      { id: "property-data", label: "Full Property Data" },
      { id: "changelog", label: "Changelog" },
    ],
  },
];

// ─── Doc content ─────────────────────────────────────────────────────────────
function DocIntroduction() {
  return (
    <article className="prose-custom">
      <h1>Introduction</h1>
      <p className="lead">
        <strong>Nepali Monopoly</strong> is a richup.io-inspired board game
        reimagined with the cities, culture, and spirit of Nepal. This
        documentation covers everything you need to understand the game design,
        the website codebase, and how to extend or deploy the project.
      </p>
      <h2>What is Nepali Monopoly?</h2>
      <p>
        Nepali Monopoly replaces the traditional Monopoly countries and cities
        with 24 real cities from across Nepal's seven provinces. The game uses
        Nepali Rupees (Rs.) as currency, features Nepali cultural motifs
        (mountains, pagodas, the national flag), and is designed to be both a
        playable board game and an educational tool about Nepali geography.
      </p>
      <h2>Project Goals</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose my-6">
        {[
          {
            icon: "🎲",
            title: "Playable Game",
            desc: "A fully functional Monopoly variant with Nepali cities and pricing.",
          },
          {
            icon: "🗺️",
            title: "Cultural Education",
            desc: "Each city card teaches players about Nepal's geography and culture.",
          },
          {
            icon: "💻",
            title: "Open Source Website",
            desc: "A React + Vite website with full documentation for developers.",
          },
          {
            icon: "🎨",
            title: "Professional Design",
            desc: "A dark-luxe aesthetic inspired by richup.io and Nepali cultural motifs.",
          },
        ].map(g => (
          <div
            key={g.title}
            className="p-4 rounded-xl border border-white/10 bg-white/[0.03]"
          >
            <div className="text-2xl mb-2">{g.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">
              {g.title}
            </div>
            <div className="text-white/50 text-sm">{g.desc}</div>
          </div>
        ))}
      </div>
      <h2>How to Use This Documentation</h2>
      <p>
        Use the sidebar to navigate between sections. The{" "}
        <strong>Game Concepts</strong> section covers the board design and
        property data. The <strong>Developer Guide</strong> covers the codebase
        structure, tech stack, and deployment instructions. The{" "}
        <strong>Reference</strong> section provides a full property data table.
      </p>
    </article>
  );
}

function DocQuickStart() {
  return (
    <article className="prose-custom">
      <h1>Quick Start</h1>
      <p className="lead">
        Get the Nepali Monopoly website running locally in under 5 minutes.
      </p>
      <h2>Prerequisites</h2>
      <p>Ensure you have the following installed:</p>
      <div className="space-y-2 not-prose my-4">
        {[
          { tool: "Node.js", version: "v22+", url: "https://nodejs.org" },
          { tool: "pnpm", version: "v10+", url: "https://pnpm.io" },
          { tool: "Git", version: "any", url: "https://git-scm.com" },
        ].map(t => (
          <div
            key={t.tool}
            className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/10"
          >
            <div className="flex items-center gap-3">
              <Code2 size={14} className="text-[#E63946]" />
              <span className="text-white font-mono text-sm">{t.tool}</span>
            </div>
            <span className="text-white/40 text-xs">{t.version}</span>
          </div>
        ))}
      </div>
      <h2>Installation</h2>
      <p>Clone the repository and install dependencies:</p>
      <CodeBlock>{`# Clone the repository
git clone <your-repository-url>
cd nepali-monopoly-website

# Install dependencies
pnpm install

# Start the development server
pnpm dev`}</CodeBlock>
      <p>
        The development server will start at <code>http://localhost:3000</code>.
      </p>
      <h2>Building for Production</h2>
      <CodeBlock>{`# Build the project
pnpm build

# Preview the production build
pnpm preview`}</CodeBlock>
    </article>
  );
}

function DocBoardLayout() {
  return (
    <article className="prose-custom">
      <h1>Board Layout</h1>
      <p className="lead">
        The Nepali Monopoly board is a 2600×2600 px square board with 40 tiles
        arranged around the perimeter, a central branding area, and 8
        colour-coded property groups.
      </p>
      <h2>Board Dimensions</h2>
      <table className="not-prose w-full text-sm border-collapse my-4">
        <tbody>
          {[
            ["Canvas Size", "2600 × 2600 px"],
            ["Tile Count", "40 tiles total"],
            ["Corner Tiles", "4 (GO, Jail, Free Parking, Go to Jail)"],
            ["Property Tiles", "22 city properties"],
            ["Transport Tiles", "4 (airports & express routes)"],
            ["Utility Tiles", "2 (electricity & water)"],
            ["Special Tiles", "8 (Chance, Surprise, Tax)"],
          ].map(([k, v]) => (
            <tr key={k} className="border-b border-white/10">
              <td className="py-2 pr-4 text-white/50">{k}</td>
              <td className="py-2 text-white font-mono text-xs">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Side Layout</h2>
      <p>
        The board is divided into four sides, each containing tiles read from
        the corner outward:
      </p>
      <div className="not-prose space-y-3 my-4">
        {[
          {
            side: "Bottom Row (→)",
            tiles:
              "GO, Birgunj, Surprise, Janakpur, Income Tax, TIA Airport, Dharan, Chance, Itahari, Biratnagar, Jail",
          },
          {
            side: "Right Column (↑)",
            tiles:
              "Butwal, Hetauda, Electricity Co., Nepalgunj, Chance, Dhangadhi, Bhairahawa, Water Works, Mahendranagar, Karnali Express, Free Parking",
          },
          {
            side: "Top Row (←)",
            tiles:
              "Bharatpur, Chance, Tulsipur, Dang, Gandaki Express, Bhaktapur, Surprise, Kirtipur, Luxury Tax, Lalitpur, Go to Jail",
          },
          {
            side: "Left Column (↓)",
            tiles:
              "Pokhara, Gorkha, Bagmati Express, Chitwan, Surprise, Patan, Chance, Kathmandu, Income Tax, TIA Airport 2, GO",
          },
        ].map(s => (
          <div
            key={s.side}
            className="p-4 rounded-lg border border-white/10 bg-white/[0.03]"
          >
            <div className="text-[#E63946] font-semibold text-sm mb-1">
              {s.side}
            </div>
            <div className="text-white/50 text-xs leading-relaxed">
              {s.tiles}
            </div>
          </div>
        ))}
      </div>
      <h2>Center Panel</h2>
      <p>
        The center of the board features the game title "NEPALI MONOPOLY" in
        large bold typography, with the Devanagari subtitle "नेपाली शहरहरूको
        खेल". Decorative elements include mountain silhouettes, pagoda icons, a
        large dice illustration, and the Nepal flag colour palette.
      </p>
    </article>
  );
}

function DocProperties() {
  return (
    <article className="prose-custom">
      <h1>Properties & Cities</h1>
      <p className="lead">
        All 24 city properties on the board, organised by colour group from
        cheapest (Crimson) to most expensive (Pink).
      </p>
      {GROUPS.map(g => {
        const cities = CITIES.filter(c => c.group === g.id);
        return (
          <div key={g.id} className="not-prose mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: g.color }}
              />
              <h3
                className="text-white font-bold text-lg"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {g.label} Group
              </h3>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th className="text-left px-4 py-3 text-white/50 font-medium">
                      City
                    </th>
                    <th className="text-left px-4 py-3 text-white/50 font-medium">
                      Nepali
                    </th>
                    <th className="text-right px-4 py-3 text-white/50 font-medium">
                      Price
                    </th>
                    <th className="text-right px-4 py-3 text-white/50 font-medium">
                      Base Rent
                    </th>
                    <th className="text-right px-4 py-3 text-white/50 font-medium">
                      Hotel Rent
                    </th>
                    <th className="text-left px-4 py-3 text-white/50 font-medium">
                      Province
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cities.map(c => (
                    <tr
                      key={c.id}
                      className="border-b border-white/5 hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 text-white font-semibold">
                        {c.name}
                      </td>
                      <td
                        className="px-4 py-3 text-white/60"
                        style={{ fontFamily: "var(--font-devanagari)" }}
                      >
                        {c.nameNepali}
                      </td>
                      <td className="px-4 py-3 text-right text-white/80">
                        {formatRs(c.price)}
                      </td>
                      <td
                        className="px-4 py-3 text-right"
                        style={{ color: g.color }}
                      >
                        {formatRs(c.rent)}
                      </td>
                      <td className="px-4 py-3 text-right text-[#F4A261]">
                        {formatRs(c.houseRent[4])}
                      </td>
                      <td className="px-4 py-3 text-white/40 text-xs">
                        {c.province}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </article>
  );
}

function DocSpecialTiles() {
  return (
    <article className="prose-custom">
      <h1>Special Tiles</h1>
      <p className="lead">
        Non-property tiles that trigger special actions when landed on.
      </p>
      <h2>Chance (चान्स)</h2>
      <p>
        There are 3 Chance tiles on the board. When you land on one, draw the
        top card from the Chance deck. Sample Chance cards include:
      </p>
      <div className="not-prose space-y-2 my-4">
        {[
          "Advance to Kathmandu. If you pass GO, collect Rs. 20,000.",
          "Go back 3 spaces.",
          "You have been elected Chairman of the Board. Pay each player Rs. 500.",
          "Get Out of Jail Free. Keep this card until needed.",
          "Go directly to Jail. Do not pass GO.",
          "Bank error in your favour. Collect Rs. 2,000.",
          "Advance to TIA Airport. If unowned, you may buy it.",
        ].map(card => (
          <div
            key={card}
            className="flex gap-3 p-3 rounded-lg bg-[#E63946]/5 border border-[#E63946]/20 text-sm text-white/70"
          >
            <span className="text-[#E63946] font-bold">→</span>
            {card}
          </div>
        ))}
      </div>
      <h2>Surprise / Community Chest (सरप्राइज)</h2>
      <p>
        There are 3 Surprise tiles on the board. Sample Surprise cards include:
      </p>
      <div className="not-prose space-y-2 my-4">
        {[
          "Collect Rs. 10,000 from the bank — Dashain bonus!",
          "Pay hospital fees of Rs. 1,000.",
          "You have won second prize in a beauty contest. Collect Rs. 1,000.",
          "Income tax refund. Collect Rs. 2,000.",
          "Pay school fees of Rs. 1,500.",
          "Receive Rs. 500 from each player — it's your birthday!",
        ].map(card => (
          <div
            key={card}
            className="flex gap-3 p-3 rounded-lg bg-[#F4A261]/5 border border-[#F4A261]/20 text-sm text-white/70"
          >
            <span className="text-[#F4A261] font-bold">→</span>
            {card}
          </div>
        ))}
      </div>
      <h2>Tax Tiles</h2>
      <table className="not-prose w-full text-sm border-collapse my-4">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-2 pr-4 text-white/50">Tile</th>
            <th className="text-right py-2 text-white/50">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-white/5">
            <td className="py-2 pr-4 text-white">Income Tax (आयकर)</td>
            <td className="py-2 text-right text-[#FFD166]">Rs. 2,000</td>
          </tr>
          <tr className="border-b border-white/5">
            <td className="py-2 pr-4 text-white">Luxury Tax (विलासिता कर)</td>
            <td className="py-2 text-right text-[#FFD166]">Rs. 750</td>
          </tr>
        </tbody>
      </table>
    </article>
  );
}

function DocProjectStructure() {
  return (
    <article className="prose-custom">
      <h1>Project Structure</h1>
      <p className="lead">
        The Nepali Monopoly website is a React + Vite static web application.
        Here is the complete file structure.
      </p>
      <CodeBlock>{`nepali-monopoly-website/
├── client/
│   ├── index.html              # HTML entry point (fonts, meta tags)
│   ├── public/                 # Static assets (favicon, etc.)
│   └── src/
│       ├── App.tsx             # Router and top-level layout
│       ├── main.tsx            # React entry point
│       ├── index.css           # Global styles & design tokens
│       ├── components/
│       │   ├── Navbar.tsx      # Sticky navigation bar
│       │   ├── Footer.tsx      # Site footer
│       │   └── ui/             # shadcn/ui components
│       ├── pages/
│       │   ├── Home.tsx        # Landing page with hero
│       │   ├── Board.tsx       # Zoomable board viewer
│       │   ├── Cities.tsx      # Filterable city grid
│       │   ├── Rules.tsx       # Full game rules
│       │   ├── Docs.tsx        # Integrated documentation
│       │   └── NotFound.tsx    # 404 page
│       └── lib/
│           ├── cities.ts       # All city/property data
│           └── utils.ts        # Utility helpers
├── server/
│   └── index.ts                # Express server (serves static files)
├── shared/
│   └── const.ts                # Shared constants
├── package.json
├── vite.config.ts
└── tsconfig.json`}</CodeBlock>
      <h2>Key Files</h2>
      <div className="not-prose space-y-3 my-4">
        {[
          {
            file: "client/src/lib/cities.ts",
            desc: "The single source of truth for all property data. Edit this file to change city names, prices, or groups.",
          },
          {
            file: "client/src/index.css",
            desc: "All design tokens (colors, fonts, spacing) are defined here as CSS custom properties.",
          },
          {
            file: "client/src/App.tsx",
            desc: "Route definitions. Add new pages here.",
          },
          {
            file: "client/src/pages/Docs.tsx",
            desc: "The entire documentation site is rendered from this single file using section-based routing.",
          },
        ].map(f => (
          <div
            key={f.file}
            className="p-4 rounded-lg border border-white/10 bg-white/[0.03]"
          >
            <code className="text-[#E63946] text-xs">{f.file}</code>
            <p className="text-white/60 text-sm mt-1">{f.desc}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function DocTechStack() {
  return (
    <article className="prose-custom">
      <h1>Tech Stack</h1>
      <p className="lead">
        The Nepali Monopoly website is built with a modern, minimal tech stack
        optimised for a static frontend experience.
      </p>
      <div className="not-prose space-y-4 my-6">
        {[
          {
            name: "React 19",
            role: "UI Framework",
            desc: "Component-based UI with hooks and concurrent rendering.",
            color: "#61DAFB",
          },
          {
            name: "Vite 7",
            role: "Build Tool",
            desc: "Lightning-fast HMR and optimised production builds.",
            color: "#646CFF",
          },
          {
            name: "TypeScript 5.6",
            role: "Type Safety",
            desc: "Full type coverage across all components and data models.",
            color: "#3178C6",
          },
          {
            name: "Tailwind CSS 4",
            role: "Styling",
            desc: "Utility-first CSS with custom design tokens in OKLCH colour space.",
            color: "#38BDF8",
          },
          {
            name: "Wouter 3",
            role: "Routing",
            desc: "Lightweight client-side routing (alternative to React Router).",
            color: "#06D6A0",
          },
          {
            name: "shadcn/ui",
            role: "Component Library",
            desc: "Accessible, unstyled Radix UI primitives with Tailwind styling.",
            color: "#F4A261",
          },
          {
            name: "Lucide React",
            role: "Icons",
            desc: "Consistent, clean SVG icon set.",
            color: "#E63946",
          },
        ].map(t => (
          <div
            key={t.name}
            className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]"
          >
            <div
              className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
              style={{ backgroundColor: t.color }}
            />
            <div className="flex-1">
              <div className="flex items-baseline gap-3">
                <span className="text-white font-bold">{t.name}</span>
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{ backgroundColor: t.color + "22", color: t.color }}
                >
                  {t.role}
                </span>
              </div>
              <p className="text-white/50 text-sm mt-1">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <h2>Design System</h2>
      <p>
        The design follows the{" "}
        <strong>Dark Luxe / Neo-Brutalist Game UI</strong> philosophy:
      </p>
      <div className="not-prose grid grid-cols-2 gap-3 my-4">
        {[
          { label: "Background", value: "#0D0D1A", color: "#0D0D1A" },
          { label: "Primary (Nepal Red)", value: "#E63946", color: "#E63946" },
          { label: "Accent (Gold)", value: "#F4A261", color: "#F4A261" },
          { label: "Teal", value: "#2EC4B6", color: "#2EC4B6" },
        ].map(c => (
          <div
            key={c.label}
            className="flex items-center gap-3 p-3 rounded-lg border border-white/10"
          >
            <div
              className="w-8 h-8 rounded border border-white/20 flex-shrink-0"
              style={{ backgroundColor: c.color }}
            />
            <div>
              <div className="text-white text-xs font-semibold">{c.label}</div>
              <div className="text-white/40 text-xs font-mono">{c.value}</div>
            </div>
          </div>
        ))}
      </div>
      <p>
        Typography uses <strong>Playfair Display</strong> for headings,{" "}
        <strong>DM Sans</strong> for body text, and{" "}
        <strong>Noto Sans Devanagari</strong> for Nepali script.
      </p>
    </article>
  );
}

function DocDeployment() {
  return (
    <article className="prose-custom">
      <h1>Deployment</h1>
      <p className="lead">
        The Nepali Monopoly website is a static React application that can be
        deployed to any static hosting provider.
      </p>
      <h2>Building for Production</h2>
      <CodeBlock>{`pnpm build`}</CodeBlock>
      <p>
        This generates a <code>dist/</code> directory containing the optimised
        static files.
      </p>
      <h2>Deploying to Vercel</h2>
      <CodeBlock>{`# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod`}</CodeBlock>
      <h2>Deploying to Netlify</h2>
      <CodeBlock>{`# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
netlify deploy --prod --dir=dist`}</CodeBlock>
      <h2>Environment Variables</h2>
      <p>The following environment variables are used by the application:</p>
      <table className="not-prose w-full text-sm border-collapse my-4">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-2 pr-4 text-white/50">Variable</th>
            <th className="text-left py-2 text-white/50">Purpose</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["VITE_APP_TITLE", "Page title shown in the browser tab"],
            ["VITE_ANALYTICS_ENDPOINT", "Analytics server endpoint (optional)"],
            ["VITE_ANALYTICS_WEBSITE_ID", "Analytics website ID (optional)"],
          ].map(([k, v]) => (
            <tr key={k} className="border-b border-white/5">
              <td className="py-2 pr-4 font-mono text-[#E63946] text-xs">
                {k}
              </td>
              <td className="py-2 text-white/60 text-xs">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

function DocPropertyData() {
  return (
    <article className="prose-custom">
      <h1>Full Property Data</h1>
      <p className="lead">
        Complete reference table for all 24 city properties, 4 transport hubs,
        and 2 utility companies.
      </p>
      <h2>City Properties</h2>
      <div className="not-prose overflow-x-auto rounded-xl border border-white/10 my-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.05]">
              <th className="text-left px-3 py-3 text-white/50">City</th>
              <th className="text-left px-3 py-3 text-white/50">Group</th>
              <th className="text-right px-3 py-3 text-white/50">Price</th>
              <th className="text-right px-3 py-3 text-white/50">Rent</th>
              <th className="text-right px-3 py-3 text-white/50">1H</th>
              <th className="text-right px-3 py-3 text-white/50">2H</th>
              <th className="text-right px-3 py-3 text-white/50">3H</th>
              <th className="text-right px-3 py-3 text-white/50">4H</th>
              <th className="text-right px-3 py-3 text-white/50">Hotel</th>
              <th className="text-right px-3 py-3 text-white/50">Mortgage</th>
            </tr>
          </thead>
          <tbody>
            {CITIES.map(c => {
              const g = GROUPS.find(g => g.id === c.group)!;
              return (
                <tr
                  key={c.id}
                  className="border-b border-white/5 hover:bg-white/[0.02]"
                >
                  <td className="px-3 py-2 text-white font-semibold">
                    {c.name}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className="px-1.5 py-0.5 rounded text-white text-xs"
                      style={{ backgroundColor: g.color }}
                    >
                      {g.label}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right text-white/70">
                    {c.price.toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-right text-white/70">
                    {c.rent.toLocaleString()}
                  </td>
                  {c.houseRent.map((r, i) => (
                    <td key={i} className="px-3 py-2 text-right text-white/50">
                      {r.toLocaleString()}
                    </td>
                  ))}
                  <td className="px-3 py-2 text-right text-white/50">
                    {c.mortgage.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h2>Transport Hubs</h2>
      <div className="not-prose overflow-x-auto rounded-xl border border-white/10 my-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.05]">
              <th className="text-left px-4 py-3 text-white/50">Name</th>
              <th className="text-right px-4 py-3 text-white/50">Price</th>
              <th className="text-right px-4 py-3 text-white/50">
                Rent (1 owned)
              </th>
              <th className="text-right px-4 py-3 text-white/50">
                Rent (2 owned)
              </th>
              <th className="text-right px-4 py-3 text-white/50">
                Rent (3 owned)
              </th>
              <th className="text-right px-4 py-3 text-white/50">
                Rent (4 owned)
              </th>
            </tr>
          </thead>
          <tbody>
            {RAILROADS.map(r => (
              <tr key={r.id} className="border-b border-white/5">
                <td className="px-4 py-3 text-white font-semibold">{r.name}</td>
                <td className="px-4 py-3 text-right text-white/70">
                  {formatRs(r.price)}
                </td>
                <td className="px-4 py-3 text-right text-white/50">
                  {formatRs(2500)}
                </td>
                <td className="px-4 py-3 text-right text-white/50">
                  {formatRs(5000)}
                </td>
                <td className="px-4 py-3 text-right text-white/50">
                  {formatRs(10000)}
                </td>
                <td className="px-4 py-3 text-right text-[#2EC4B6]">
                  {formatRs(20000)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Utility Companies</h2>
      <div className="not-prose overflow-x-auto rounded-xl border border-white/10 my-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.05]">
              <th className="text-left px-4 py-3 text-white/50">Name</th>
              <th className="text-right px-4 py-3 text-white/50">Price</th>
              <th className="text-left px-4 py-3 text-white/50">Rent Rule</th>
            </tr>
          </thead>
          <tbody>
            {UTILITIES.map(u => (
              <tr key={u.id} className="border-b border-white/5">
                <td className="px-4 py-3 text-white font-semibold">{u.name}</td>
                <td className="px-4 py-3 text-right text-white/70">
                  {formatRs(u.price)}
                </td>
                <td className="px-4 py-3 text-white/50 text-xs">
                  {u.id === "electricity"
                    ? "Own 1: 4× dice roll. Own both: 10× dice roll."
                    : "Own 1: 4× dice roll. Own both: 10× dice roll."}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function DocChangelog() {
  return (
    <article className="prose-custom">
      <h1>Changelog</h1>
      <p className="lead">
        A record of all significant changes to the Nepali Monopoly project.
      </p>
      <div className="not-prose space-y-6 my-6">
        {[
          {
            version: "v1.0.0",
            date: "February 2026",
            changes: [
              "Initial release of the Nepali Monopoly board design (2600×2600 px).",
              "24 Nepali cities across 8 colour-coded property groups.",
              "Full Next.js / React website with Home, Board, Cities, Rules, and Docs pages.",
              "Integrated documentation site with developer guide and property data tables.",
              "Dark Luxe / Neo-Brutalist design system with Nepal flag colours.",
              "Canva project file created and uploaded to user's account.",
            ],
          },
        ].map(entry => (
          <div
            key={entry.version}
            className="p-6 rounded-xl border border-white/10 bg-white/[0.03]"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#E63946]/20 text-[#E63946] text-sm font-bold">
                {entry.version}
              </span>
              <span className="text-white/40 text-sm">{entry.date}</span>
            </div>
            <ul className="space-y-2">
              {entry.changes.map(c => (
                <li key={c} className="flex gap-3 text-white/60 text-sm">
                  <span className="text-[#06D6A0] mt-0.5">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

// ─── Code block component ─────────────────────────────────────────────────────
function CodeBlock({ children }: { children: string }) {
  return (
    <div className="not-prose my-4 rounded-xl overflow-hidden border border-white/10">
      <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] border-b border-white/10">
        <div className="w-2.5 h-2.5 rounded-full bg-[#E63946]/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#FFD166]/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#06D6A0]/60" />
      </div>
      <pre className="p-4 text-xs text-white/70 overflow-x-auto leading-relaxed bg-[#080810]">
        <code>{children}</code>
      </pre>
    </div>
  );
}

// ─── Doc page map ─────────────────────────────────────────────────────────────
const DOC_PAGES: Record<string, () => React.ReactElement> = {
  introduction: DocIntroduction,
  "quick-start": DocQuickStart,
  "board-layout": DocBoardLayout,
  properties: DocProperties,
  "special-tiles": DocSpecialTiles,
  "project-structure": DocProjectStructure,
  "tech-stack": DocTechStack,
  deployment: DocDeployment,
  "property-data": DocPropertyData,
  changelog: DocChangelog,
};

// ─── Main Docs component ──────────────────────────────────────────────────────
export default function Docs() {
  const [location] = useLocation();
  const pageId =
    location.replace("/docs/", "").replace("/docs", "") || "introduction";
  const PageComponent = DOC_PAGES[pageId] || DocIntroduction;

  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white">
      <Navbar />

      <div className="pt-16 flex">
        {/* ─── Sidebar ─── */}
        <aside className="hidden lg:block w-64 flex-shrink-0 border-r border-white/10 min-h-screen bg-[#080810]">
          <div className="sticky top-16 p-6 overflow-y-auto max-h-[calc(100vh-4rem)]">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen size={16} className="text-[#E63946]" />
                <span
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Documentation
                </span>
              </div>
              <p className="text-white/30 text-xs">Nepali Monopoly v1.0.0</p>
            </div>

            <nav className="space-y-6">
              {DOC_SECTIONS.map(section => (
                <div key={section.group}>
                  <div className="flex items-center gap-2 text-white/30 text-xs uppercase tracking-widest mb-2">
                    {section.icon}
                    {section.group}
                  </div>
                  <ul className="space-y-0.5">
                    {section.items.map(item => {
                      const isActive = pageId === item.id;
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/docs/${item.id}`}
                            className={`flex items-center gap-2 px-3 py-2 rounded text-sm transition-all ${
                              isActive
                                ? "bg-[#E63946]/15 text-[#E63946] border-l-2 border-[#E63946]"
                                : "text-white/50 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            {isActive && <ChevronRight size={12} />}
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* ─── Content ─── */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <PageComponent />

            {/* Navigation arrows */}
            <div className="mt-16 pt-8 border-t border-white/10 flex justify-between items-center">
              <p className="text-white/30 text-xs">
                Nepali Monopoly Documentation — v1.0.0
              </p>
              <a
                href="https://www.canva.com/design/DAHCbD-gIWs/lXKC5ZsRfZ-RIQNvL_m_AA/edit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#E63946] text-sm hover:underline"
              >
                View in Canva <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </main>
      </div>

      <Footer />

      {/* Prose styles */}
      <style>{`
        .prose-custom h1 {
          font-family: var(--font-display);
          font-size: 2.25rem;
          font-weight: 900;
          color: white;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        .prose-custom h2 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          color: rgba(255,255,255,0.9);
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .prose-custom h3 {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 700;
          color: rgba(255,255,255,0.85);
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .prose-custom p {
          color: rgba(255,255,255,0.65);
          line-height: 1.8;
          margin-bottom: 1rem;
        }
        .prose-custom p.lead {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.75);
          margin-bottom: 2rem;
        }
        .prose-custom strong {
          color: rgba(255,255,255,0.9);
          font-weight: 600;
        }
        .prose-custom code {
          background: rgba(255,255,255,0.08);
          color: #E63946;
          padding: 0.15em 0.4em;
          border-radius: 4px;
          font-family: var(--font-mono);
          font-size: 0.85em;
        }
        .prose-custom ul, .prose-custom ol {
          color: rgba(255,255,255,0.65);
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose-custom li {
          margin-bottom: 0.4rem;
          line-height: 1.7;
        }
        .prose-custom table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.5rem 0;
        }
        .prose-custom th {
          text-align: left;
          padding: 0.5rem 1rem;
          color: rgba(255,255,255,0.4);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .prose-custom td {
          padding: 0.6rem 1rem;
          color: rgba(255,255,255,0.65);
          font-size: 0.875rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
      `}</style>
    </div>
  );
}
