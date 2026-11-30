"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  User,
  Phone,
  Mail,
} from "lucide-react";
import { getCompanyInfo } from "@/lib/content";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/services", label: "SERVICES" },
  { href: "/industries", label: "INDUSTRIES" },
  { href: "/contact", label: "CONTACT" },
];

interface NavbarProps {
  settings?: {
    name: string;
    tagline: string;
    email: string;
    phone: string;
    whatsappLink: string;
    address: string;
    hours: string;
    mapEmbedUrl: string;
  };
}

export default function Navbar({ settings }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const companyInfo = settings || getCompanyInfo();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header
        aria-label="Main navigation header"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          background: scrolled
            ? "var(--nav-bg-scroll)"
            : "var(--nav-bg-idle)",
          borderBottom: "1px solid var(--border-gold)",
          transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
          boxShadow: scrolled
            ? "var(--shadow-premium)"
            : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1380,
            width: "100%",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 clamp(16px, 2.8vw, 36px)",
            height: scrolled ? 64 : 76,
            transition: "height 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* ─── LEFT: Finalized PK IT Consultants Logo + Wordmark (Clean Horizontal Lockup) ─── */}
          <Link
            href="/"
            aria-label={`${companyInfo.name} — Home`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(8px, 1.2vw, 12px)",
              textDecoration: "none",
              flexShrink: 0,
            }}
            className="group"
          >
            {/* Original Finalized Logo Asset with Tailored Architectural Bezel */}
            <div
              style={{
                position: "relative",
                width: scrolled ? 34 : 38,
                height: scrolled ? 34 : 38,
                borderRadius: 8,
                overflow: "hidden",
                border: "1px solid var(--border-gold)",
                background: "linear-gradient(135deg, #071326 0%, #0d213f 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 2px 10px -2px rgba(0, 0, 0, 0.35)",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                padding: 3,
              }}
            >
              <Image
                src="/logo.png"
                alt={`${companyInfo.name} logo`}
                width={48}
                height={48}
                priority
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(15px, 1.6vw, 20.5px)",
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: "var(--text)",
                lineHeight: 1,
                whiteSpace: "nowrap",
                transition: "font-size 0.3s ease, color 0.2s ease",
              }}
            >
              PK IT CONSULTANTS
            </span>
          </Link>

          {/* ─── CENTRE: Navigation Links ─── */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              gap: "clamp(18px, 2vw, 28px)",
            }}
            className="nav-desktop"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    position: "relative",
                    fontSize: 12,
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: active ? "var(--gold)" : "var(--muted)",
                    textDecoration: "none",
                    padding: "8px 0",
                  }}
                  className={`nav-link-hover ${active ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* ─── RIGHT: Compact Client Login + Theme Toggle + Book Consultation Pill ─── */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Redesigned Compact Client Login Button */}
            <Link
              href="/portal/login"
              style={{
                display: "none",
                alignItems: "center",
                gap: 6,
                fontSize: 11.5,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--text)",
                textDecoration: "none",
                border: "1px solid var(--border-gold)",
                padding: "6px 12px",
                borderRadius: 6,
                background: "var(--surface-2)",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
              className="portal-link-desktop hover:border-[var(--gold)]"
            >
              <User size={12} style={{ color: "var(--gold)" }} />
              <span>CLIENT LOGIN</span>
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "1px solid var(--border-gold)",
                background: "var(--surface-2)",
                color: "var(--gold)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              className="hover:border-[var(--gold)] hover:bg-[var(--gold-soft)]"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Gold Pill CTA Button */}
            <Link
              href="/contact"
              className="btn-gold-pill group"
              style={{
                display: "none",
                padding: "8px 20px",
                fontSize: 12,
                letterSpacing: "0.06em",
              }}
            >
              <span>Book Consultation</span>
              <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                border: "1px solid var(--border-gold)",
                background: "var(--surface-2)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              className="mobile-toggle"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ─── LUXURY MOBILE ARCHITECTURAL DRAWER ─────────────────────── */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "var(--bg)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
          }}
          className="bg-islamic-pattern"
        >
          {/* Drawer Top Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 24px",
              borderBottom: "1px solid var(--border-gold)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  position: "relative",
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid var(--border-gold)",
                  background: "linear-gradient(135deg, #071326 0%, #0d213f 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.3)",
                  padding: 3,
                }}
              >
                <Image
                  src="/logo.png"
                  alt={`${companyInfo.name} logo`}
                  width={46}
                  height={46}
                  priority
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "var(--text)",
                }}
              >
                PK IT CONSULTANTS
              </span>
            </div>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid var(--border-gold)",
                background: "var(--surface-2)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div style={{ padding: "36px 28px", flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            <span
              style={{
                fontSize: 10,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#D5AC42",
              }}
            >
              NAVIGATION DIRECTORY
            </span>

            {NAV_LINKS.map((link, idx) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(213, 172, 66, 0.1)",
                    textDecoration: "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 24,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: active ? "var(--gold)" : "var(--text)",
                    }}
                  >
                    {link.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      color: "var(--gold)",
                    }}
                  >
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}

            {/* Mobile Actions */}
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-gold-pill"
                style={{ width: "100%", justifyContent: "center", padding: "14px 20px" }}
              >
                <span>Book Consultation</span>
                <ArrowRight size={14} />
              </Link>

              <Link
                href="/portal/login"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  fontSize: 12,
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  textDecoration: "none",
                  border: "1px solid var(--border-gold)",
                  padding: "12px 20px",
                  borderRadius: 6,
                  background: "var(--surface-2)",
                }}
              >
                <User size={14} style={{ color: "var(--gold)" }} />
                <span>CLIENT LOGIN</span>
              </Link>
            </div>

            {/* Mobile Direct Concierge Coordinates */}
            <div
              style={{
                marginTop: "auto",
                paddingTop: 28,
                borderTop: "1px solid var(--border-gold)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                fontSize: 12,
                color: "var(--muted)",
              }}
            >
              <a
                href={`mailto:${companyInfo.email}`}
                style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", textDecoration: "none" }}
              >
                <Mail size={13} style={{ color: "var(--gold)" }} />
                <span>{companyInfo.email}</span>
              </a>
              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", textDecoration: "none" }}
              >
                <Phone size={13} style={{ color: "var(--gold)" }} />
                <span>{companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Responsive helper styles for header */}
      <style jsx global>{`
        @media (min-width: 1024px) {
          .nav-desktop {
            display: flex !important;
          }
          .portal-link-desktop {
            display: inline-flex !important;
          }
          .btn-gold-pill {
            display: inline-flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
