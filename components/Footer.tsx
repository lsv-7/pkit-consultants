"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, Shield } from "lucide-react";
import { getCompanyInfo } from "@/lib/content";

const COMPANY_LINKS = [
  { href: "/about", label: "About Our Firm" },
  { href: "/services", label: "Engineering Disciplines" },
  { href: "/industries", label: "Enterprise Sectors" },
  { href: "/contact", label: "Book Consultation" },
  { href: "/portal/login", label: "Client Portal Access" },
];

interface FooterProps {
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
  services?: any[];
}

export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const companyInfo = settings || getCompanyInfo();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border-gold)",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Site footer"
    >
      {/* Subtle Geometric Background Pattern */}
      <div
        className="bg-islamic-pattern"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />

      <div
        className="max-wrap"
        style={{
          padding: "80px 28px 40px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 48,
            marginBottom: 60,
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: 360 }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 14,
                textDecoration: "none",
                marginBottom: 20,
              }}
            >
              {/* Original Finalized PK IT Consultants Logo */}
              <div
                style={{
                  position: "relative",
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid var(--border-gold)",
                  background: "linear-gradient(135deg, #071326 0%, #0d213f 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.35)",
                  padding: 3,
                }}
              >
                <Image
                  src="/logo.png"
                  alt={companyInfo.name}
                  width={54}
                  height={54}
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
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "var(--text)",
                  lineHeight: 1,
                }}
              >
                PK IT CONSULTANTS
              </span>
            </Link>

            <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>
              Connecting Business with Technology. We architect high-concurrency software, custom AI solutions, and high-performance mobile systems for startups, SMBs, and enterprises.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a
                href={`mailto:${companyInfo.email}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "var(--text)",
                  fontSize: 13.5,
                  textDecoration: "none",
                }}
                className="hover-gold"
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: "rgba(213, 172, 66, 0.12)",
                    border: "1px solid var(--border-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Mail size={13} style={{ color: "var(--gold)" }} />
                </div>
                <span>{companyInfo.email}</span>
              </a>

              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "var(--muted)",
                  fontSize: 13.5,
                  textDecoration: "none",
                }}
                className="hover-gold"
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: "var(--surface-2)",
                    border: "1px solid var(--border-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Phone size={13} style={{ color: "var(--gold)" }} />
                </div>
                <span>{companyInfo.phone}</span>
              </a>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "var(--muted)", fontSize: 13 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: "var(--surface-2)",
                    border: "1px solid var(--border-gold)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <MapPin size={13} style={{ color: "var(--gold)" }} />
                </div>
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Core Disciplines */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              DISCIPLINES
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "AI Solutions & Agent Swarms", href: "/services" },
                { label: "Custom Software Development", href: "/services" },
                { label: "Strategic IT Consultancy", href: "/services" },
                { label: "Mobile Application Systems", href: "/services" },
                { label: "Enterprise Cloud Architecture", href: "/services" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    style={{
                      color: "var(--muted)",
                      fontSize: 13.5,
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    className="hover-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              COMPANY
            </h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    style={{
                      color: "var(--muted)",
                      fontSize: 13.5,
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    className="hover-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Portal & Compliance */}
          <div>
            <h4
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              CLIENT ECOSYSTEM
            </h4>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Link
                href="/portal/login"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 18px",
                  borderRadius: 8,
                  background: "var(--surface-2)",
                  border: "1px solid var(--border-gold)",
                  color: "var(--text)",
                  fontSize: 12.5,
                  textDecoration: "none",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                }}
                className="hover:border-[#D5AC42]"
              >
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Shield size={14} style={{ color: "var(--gold)" }} />
                  <span>Client Portal</span>
                </span>
                <ArrowRight size={13} style={{ color: "var(--gold)" }} />
              </Link>

              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: 8,
                  border: "1px solid var(--border-gold)",
                  background: "var(--surface-2)",
                  fontSize: 11.5,
                  color: "var(--muted)",
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: "var(--gold)", display: "block", marginBottom: 2 }}>
                  ENTERPRISE DATA PRIVACY
                </strong>
                Architecting secure digital platforms aligned with regional standards and enterprise SLAs.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Regulatory Bar */}
        <div
          style={{
            paddingTop: 28,
            borderTop: "1px solid var(--border-gold)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 11.5,
            color: "var(--muted)",
          }}
        >
          <div>
            © {new Date().getFullYear()} PK IT Consultants. All rights reserved.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            <Link
              href="/attribution"
              style={{ color: "var(--muted)", textDecoration: "none", transition: "color 0.2s" }}
              className="hover-gold"
            >
              Photography Credits &amp; Licensing
            </Link>
            <span>•</span>
            <span style={{ color: "var(--gold)" }}>Connecting Business with Technology</span>
            <span>•</span>
            <span>Deira, Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
