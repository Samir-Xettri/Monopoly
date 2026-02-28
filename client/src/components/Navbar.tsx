// Navbar — Dark Luxe / Neo-Brutalist Game UI
// Sticky top nav with blur backdrop, Nepal flag crimson accent, Playfair Display brand name

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/board", label: "The Board" },
  { href: "/cities", label: "Cities" },
  { href: "/rules", label: "Rules" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/docs", label: "Docs" },
];

interface NavbarProps {
  /** If true, navbar hides by default and shows on mouse movement near top */
  hideByDefault?: boolean;
}

export default function Navbar({ hideByDefault = false }: NavbarProps) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(!hideByDefault);

  useEffect(() => {
    if (!hideByDefault) {
      setVisible(true);
      return;
    }

    let hideTimeout: ReturnType<typeof setTimeout>;

    const handleMouseMove = (e: MouseEvent) => {
      // Show navbar when mouse is near top of screen (within 80px)
      if (e.clientY < 80) {
        setVisible(true);
        clearTimeout(hideTimeout);
      } else {
        // Hide navbar after 2 seconds of mouse being away from top
        clearTimeout(hideTimeout);
        hideTimeout = setTimeout(() => setVisible(false), 2000);
      }
    };

    const handleMouseLeave = () => {
      if (hideByDefault) {
        hideTimeout = setTimeout(() => setVisible(false), 1000);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(hideTimeout);
    };
  }, [hideByDefault]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0D0D1A]/80 backdrop-blur-md transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded bg-[#E63946] flex items-center justify-center glow-red">
            <span
              className="text-white font-bold text-sm"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              न
            </span>
          </div>
          <div className="leading-none">
            <div
              className="text-white font-bold text-sm tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Nepali Monopoly
            </div>
            <div
              className="text-[#F4A261] text-[10px] tracking-widest uppercase"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              नेपाली शहरहरूको खेल
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => {
            const isActive =
              location === link.href ||
              (link.href !== "/" && location.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#E63946]/20 text-[#E63946]"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0D0D1A]/95 backdrop-blur-md">
          <nav className="container py-4 flex flex-col gap-1">
            {NAV_LINKS.map(link => {
              const isActive =
                location === link.href ||
                (link.href !== "/" && location.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#E63946]/20 text-[#E63946]"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
