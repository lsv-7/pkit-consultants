"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Brain,
  Code2,
  Globe,
  Smartphone,
  Cloud,
  Shield,
  Network,
  Zap,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Calendar,
  PhoneCall,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import TimelineTracker from "@/components/sections/TimelineTracker";
import TechStackGrid from "@/components/sections/TechStackGrid";

interface ServiceItem {
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  features: string[];
  technologies: string[];
}

interface ServicesClientProps {
  services: ServiceItem[];
  companyInfo: {
    name: string;
    tagline: string;
    whatsappLink: string;
  };
}

// Detailed service details lookup for full sections
const detailedServiceDetails: Record<
  string,
  {
    headline: string;
    problems: string[];
    idealFor: string;
  }
> = {
  "ai-solutions": {
    headline: "Unleash business efficiency with custom intelligence integrations",
    problems: [
      "Inability to handle massive customer support volumes without sacrificing quality",
      "Manual, error-prone data extraction and document processing workflows",
      "Lack of predictive insights to optimize business metrics or forecast demand",
    ],
    idealFor: "Enterprises seeking automation, SaaS platforms adding intelligence, or data-rich operational businesses.",
  },
  "software-dev": {
    headline: "Bespoke systems built around your exact commercial workflows",
    problems: [
      "Off-the-shelf software failing to align with your proprietary operations",
      "Isolated legacy systems that don't talk to each other, creating data silos",
      "Inability to scale software infrastructure as company transaction volume grows",
    ],
    idealFor: "Scaling companies requiring custom ERP/CRM engines, bespoke SaaS architectures, or high-security business platforms.",
  },
  "web-dev": {
    headline: "Blazing-fast, SEO-engineered web applications that convert",
    problems: [
      "Slow page load times hurting search rankings and customer retention",
      "Rigid CMS setups preventing marketing teams from updating content independently",
      "Outdated frontend designs failing to reflect premium brand identity",
    ],
    idealFor: "E-Commerce businesses, tech startups launching products, or premium corporate brands looking for digital leadership.",
  },
  "mobile-apps": {
    headline: "Fluid, high-performance mobile apps built for native platforms",
    problems: [
      "Slow, laggy cross-platform frameworks that frustrate end users",
      "Inefficient sync mechanisms resulting in high offline data loss",
      "Poor UI designs leading to high app store uninstall rates",
    ],
    idealFor: "Startups requiring mobile product launches, consumer-facing service businesses, or enterprise operations requiring mobile workforce apps.",
  },
  "cloud-solutions": {
    headline: "Fail-safe, self-healing cloud infrastructure optimized for cost",
    problems: [
      "High server hosting bills and unoptimized database resources",
      "Frequent application downtime during traffic spikes or deployment windows",
      "Manual deployment pipelines slowing down release cycles",
    ],
    idealFor: "SaaS companies, high-traffic consumer portals, or enterprises migrating from on-premise hardware to secure cloud environments.",
  },
  "cybersecurity": {
    headline: "Zero-trust system design to safeguard intellectual property",
    problems: [
      "Vulnerability to ransomware, SQL injections, and data breaches",
      "Lack of alignment with regional and international data security best practices (e.g. encryption, least-privilege access)",
      "Unsecured API endpoints exposing private user coordinates to external threats",
    ],
    idealFor: "Fintech applications, healthcare systems, and corporate entities storing sensitive client or transaction records.",
  },
  "it-consulting": {
    headline: "Strategic technical roadmaps designed by veteran engineers",
    problems: [
      "Uncertainty about which technology stack to choose for a new project",
      "Lack of system design reviews leading to costly rewrites down the line",
      "Tech teams struggling with performance bottlenecks and query optimization",
    ],
    idealFor: "Executive teams seeking advisory roles, startups validating architectural designs, or businesses modernizing their technology operations.",
  },
  "digital-trans": {
    headline: "Streamline operations by automating manual administration tasks",
    problems: [
      "Staff spending hours copying data between isolated spreadsheets and software tools",
      "Frequent manual input errors costing financial or operational overhead",
      "Slow customer onboarding and support workflows due to disjointed tools",
    ],
    idealFor: "Operational logistics hubs, retail distributors, and professional services looking to eliminate administrative waste.",
  },
};

// Map string icon names to Lucide icons
const iconMap: Record<string, any> = {
  Brain: Brain,
  Code2: Code2,
  Globe: Globe,
  Smartphone: Smartphone,
  Cloud: Cloud,
  Shield: Shield,
  Network: Network,
  Zap: Zap,
};

export default function ServicesClient({ services, companyInfo }: ServicesClientProps) {
  // States
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Why Choose PKIT
  const whyChoosePkit = [
    {
      title: "Custom-built solutions",
      desc: "We never use bloated, generic templates. Every line of code is engineered for your business processes, ensuring maximum performance.",
    },
    {
      title: "Scalable architecture",
      desc: "We plan for growth. Our system designs withstand high transaction traffic, preventing memory leaks, server crashes, and database locking.",
    },
    {
      title: "Security-first development",
      desc: "Zero-trust security models, secure API endpoints, encrypted data pipelines, and vulnerability assessments are baked in from sprint one.",
    },
    {
      title: "Transparent communication",
      desc: "Direct access to senior engineering managers. We share weekly Git commits, clear dashboard progress, and host live demo meetings.",
    },
    {
      title: "Agile delivery",
      desc: "We build iteratively and ship early features. This gathers real-world stakeholder feedback quickly and eliminates market delays.",
    },
    {
      title: "Long-term support",
      desc: "We remain your partner post-launch, delivering database query optimization, security upgrades, and feature additions as transactions scale.",
    },
  ];

  // FAQs
  const faqs = [
    {
      q: "How long does a typical software project take?",
      a: "Discovery and design prototypes generally take 3–5 weeks. Core development cycles scale based on feature complexity, with initial production betas shipping in 2 to 4 months. We provide detailed timeline estimates after scoping workshops.",
    },
    {
      q: "Do you work with startups as well as established enterprises?",
      a: "Yes. For tech startups, we build lean, premium MVPs optimized for rapid validation and user growth. For enterprises, we design high-security SaaS platforms, custom CRM/ERP integrations, and legacy modernization pipelines.",
    },
    {
      q: "Can you take over or modernize existing software?",
      a: "Absolutely. We perform code audits to check database efficiency, library vulnerabilities, and architectural bottlenecks. We then construct a step-by-step modernization strategy to modernize your system without disrupting current operations.",
    },
    {
      q: "Do you provide post-launch maintenance and support?",
      a: "Yes, we offer ongoing maintenance agreements. This covers telemetry monitoring, package version updates, query tuning, security patches, and incremental feature requests.",
    },
    {
      q: "Can you build custom generative AI-powered solutions?",
      a: "Yes. We integrate generative AI models (OpenAI, Anthropic, or open-source LLMs), build automated chatbot representatives, engineer intelligent search using vector databases, and automate manual document processing.",
    },
  ];

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", background: "var(--bg)", color: "var(--text)" }}>
      {/* Geometric Background Lattice */}
      <div
        className="bg-islamic-pattern"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* 1. HERO SECTION */}
        <section style={{ paddingTop: 90, paddingBottom: 80 }} className="max-wrap">
          <div style={{ maxWidth: 880, margin: "0 auto", textAlign: "center", padding: "0 24px" }}>
            <Reveal>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ width: 6, height: 6, transform: "rotate(45deg)", background: "#D5AC42" }} />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "#D5AC42",
                  }}
                >
                  OUR CAPABILITIES
                </span>
                <span style={{ width: 6, height: 6, transform: "rotate(45deg)", background: "#D5AC42" }} />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1
                className="font-serif"
                style={{
                  fontSize: "clamp(24px, 3.2vw, 36px)",
                  fontWeight: 700,
                  color: "#F4F0E8",
                  lineHeight: 1.14,
                  letterSpacing: "-0.015em",
                  textTransform: "uppercase",
                  marginTop: 14,
                }}
              >
                CAPABILITIES ENGINEERED FOR AMBITION
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p
                style={{
                  color: "#9CAAC0",
                  fontSize: "clamp(15px, 1.8vw, 17.5px)",
                  lineHeight: 1.7,
                  marginTop: 20,
                  maxWidth: 720,
                  marginInline: "auto",
                }}
              >
                At {companyInfo.name}, we architect high-concurrency software platforms, deploy sovereign artificial intelligence pipelines, and modernize mission-critical systems with veteran senior engineers.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 36,
                  flexWrap: "wrap",
                }}
              >
                <Link href="/contact" className="btn-gold-pill" style={{ padding: "14px 32px" }}>
                  Book Architecture Scoping <ArrowRight size={14} />
                </Link>
                <a href="#services-overview" className="btn-gold-outline" style={{ padding: "14px 28px" }}>
                  Explore Capabilities
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. SERVICES GRID */}
        <section style={{ paddingBottom: 112 }} className="max-wrap section-pad">
          <div style={{ marginBottom: 56, textAlign: "center" }}>
            <Reveal>
              <span className="eyebrow">Services Catalog</span>
              <h2 className="font-display" style={{ fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 700, marginTop: 12 }}>
                Our Core Technical Capabilities
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, marginTop: 12, maxWidth: 540, marginInline: "auto" }}>
                Select a discipline below to view benefits, or scroll down to explore detailed project implementation details.
              </p>
            </Reveal>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {services.map((s, i) => {
              const IconComp = iconMap[s.icon] || Code2;
              return (
                <Reveal key={s.slug} delay={i * 65}>
                  <div
                    className="card service-grid-card"
                    style={{
                      padding: 28,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div className="icon-box" style={{ marginBottom: 20 }}>
                        <IconComp size={22} />
                      </div>
                      <h3
                        className="font-display"
                        style={{ fontSize: 20, fontWeight: 600, color: "var(--text)" }}
                      >
                        {s.title}
                      </h3>
                      <p
                        style={{
                          color: "var(--muted)",
                          fontSize: 14.5,
                          lineHeight: 1.6,
                          marginTop: 12,
                          marginBottom: 20,
                        }}
                      >
                        {s.shortDescription}
                      </p>
                      <div style={{ marginTop: 16 }}>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: 10.5,
                            textTransform: "uppercase",
                            color: "var(--muted-2)",
                            letterSpacing: "0.05em",
                            display: "block",
                            marginBottom: 8,
                          }}
                        >
                          Key Benefits
                        </span>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {s.features.map((feat) => (
                            <span
                              key={feat}
                              className="font-mono"
                              style={{
                                fontSize: 11,
                                color: "var(--cyan)",
                                background: "rgba(94, 230, 255, 0.05)",
                                border: "1px solid rgba(94, 230, 255, 0.12)",
                                padding: "2px 8px",
                                borderRadius: 4,
                              }}
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border-soft)" }}>
                      <a
                        href={`#section-${s.slug}`}
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: "var(--text)",
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                        className="service-link-btn"
                      >
                        Learn More <ArrowRight size={14} className="arrow-icon" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 3. DETAILED SERVICE SECTIONS */}
        <section
          style={{ paddingBottom: 112, background: "var(--surface-bg-dark)" }}
          className="max-wrap section-pad"
        >
          <div style={{ marginBottom: 64, textAlign: "center" }}>
            <Reveal>
              <span className="eyebrow">Deep Dive</span>
              <h2 className="font-display" style={{ fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 700, marginTop: 12 }}>
                Service Implementations & Workflows
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, marginTop: 12, maxWidth: 580, marginInline: "auto" }}>
                A granular look at the commercial problems we solve, technologies we use, and our engineering specifications.
              </p>
            </Reveal>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 88 }}>
            {services.map((s) => {
              const IconComp = iconMap[s.icon] || Code2;
              const details = detailedServiceDetails[s.slug] || {
                headline: `High-quality development frameworks for ${s.title}`,
                problems: [
                  "System inefficiency and unoptimized resource usage",
                  "Vulnerability to security flaws or code failure points",
                  "Difficult maintenance due to undocumented backend logic",
                ],
                idealFor: "Businesses requiring robust custom technical implementation with structured codebases.",
              };

              return (
                <div
                  key={s.slug}
                  id={`section-${s.slug}`}
                  style={{
                    scrollMarginTop: 100,
                    background: "radial-gradient(ellipse at top left, var(--surface-2), var(--surface))",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    padding: "48px 36px",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: 40,
                    }}
                    className="detail-service-grid"
                  >
                    {/* Column 1: Core Details */}
                    <div>
                      <div className="flex items-center gap-3.5" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div className="icon-box">
                          <IconComp size={20} />
                        </div>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: 12,
                            textTransform: "uppercase",
                            color: "var(--cyan)",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {s.title}
                        </span>
                      </div>

                      <h3
                        className="font-display"
                        style={{
                          fontSize: "clamp(22px, 3vw, 30px)",
                          fontWeight: 700,
                          lineHeight: 1.25,
                          marginTop: 20,
                          color: "var(--text)",
                        }}
                      >
                        {details.headline}
                      </h3>

                      <p
                        style={{
                          color: "var(--muted)",
                          fontSize: 15.5,
                          lineHeight: 1.7,
                          marginTop: 18,
                        }}
                      >
                        {s.longDescription}
                      </p>

                      <div style={{ marginTop: 28 }}>
                        <h4
                          className="font-mono"
                          style={{
                            fontSize: 11,
                            textTransform: "uppercase",
                            color: "var(--muted-2)",
                            letterSpacing: "0.08em",
                            marginBottom: 10,
                          }}
                        >
                          Technologies Used
                        </h4>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {s.technologies.map((tech) => (
                            <span
                              key={tech}
                              style={{
                                fontSize: 12,
                                color: "var(--text)",
                                background: "var(--surface-2)",
                                border: "1px solid var(--border-soft)",
                                padding: "4px 10px",
                                borderRadius: 6,
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginTop: 28, background: "rgba(255,255,255,0.02)", border: "1px dashed var(--border-soft)", borderRadius: 8, padding: 16 }}>
                        <span className="font-mono" style={{ fontSize: 10, textTransform: "uppercase", color: "var(--muted-2)", display: "block" }}>
                          Ideal For
                        </span>
                        <p style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 6, lineHeight: 1.5 }}>
                          {details.idealFor}
                        </p>
                      </div>
                    </div>

                    {/* Column 2: Specs & Problems */}
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div className="space-y-6">
                        {/* Problems solved */}
                        <div>
                          <span
                            className="font-mono"
                            style={{
                              fontSize: 11,
                              textTransform: "uppercase",
                              color: "var(--muted-2)",
                              letterSpacing: "0.08em",
                              display: "block",
                              marginBottom: 14,
                            }}
                          >
                            Business Problems We Solve
                          </span>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0 }} className="space-y-3">
                            {details.problems.map((prob) => (
                              <li
                                key={prob}
                                style={{
                                  fontSize: 14,
                                  color: "var(--muted)",
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: 10,
                                  lineHeight: 1.5,
                                  marginBottom: 12,
                                }}
                              >
                                <span style={{ color: "var(--red)", marginTop: 2, fontWeight: "bold" }}>✕</span>
                                <span>{prob}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div style={{ height: 1, background: "var(--border-soft)", margin: "24px 0" }} />

                        {/* Features */}
                        <div>
                          <span
                            className="font-mono"
                            style={{
                              fontSize: 11,
                              textTransform: "uppercase",
                              color: "var(--muted-2)",
                              letterSpacing: "0.08em",
                              display: "block",
                              marginBottom: 14,
                            }}
                          >
                            Our Deliverable Features
                          </span>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0 }} className="space-y-3">
                            {s.features.map((feat) => (
                              <li
                                key={feat}
                                style={{
                                  fontSize: 14.5,
                                  color: "var(--text)",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 10,
                                  marginBottom: 8,
                                }}
                              >
                                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div style={{ marginTop: 32 }}>
                        <Link
                          href={`/contact?service=${encodeURIComponent(s.title)}`}
                          className="btn-primary"
                          style={{ width: "100%", justifyContent: "center", padding: "12px 24px" }}
                        >
                          Book {s.title} Consultation <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. OUR DEVELOPMENT PROCESS */}
        <TimelineTracker />

        {/* 5. TECHNOLOGY STACK */}
        <TechStackGrid />

        {/* 6. WHY CHOOSE PKIT */}
        <section style={{ paddingBottom: 112 }} className="max-wrap section-pad">
          <div style={{ marginBottom: 56, textAlign: "center" }}>
            <Reveal>
              <span className="eyebrow">Our Value</span>
              <h2 className="font-display" style={{ fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 700, marginTop: 12 }}>
                Why Choose PK IT Consultants?
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, marginTop: 12, maxWidth: 540, marginInline: "auto" }}>
                We act as a committed technology partner, focusing on code quality, infrastructure safety, and transparent communication.
              </p>
            </Reveal>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {whyChoosePkit.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 60}>
                <div className="card" style={{ padding: 28, height: "100%" }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: "rgba(0, 102, 255, 0.06)",
                      border: "1px solid rgba(0, 102, 255, 0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--blue)",
                      marginBottom: 16,
                    }}
                  >
                    <CheckCircle2 size={16} />
                  </div>
                  <h3 className="font-display" style={{ fontSize: 18, fontWeight: 600, color: "var(--text)" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6, marginTop: 8 }}>
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 7. FAQ SECTION */}
        <section
          style={{ paddingBottom: 112, background: "var(--surface-bg-dark)" }}
          className="max-wrap section-pad"
        >
          <div style={{ marginBottom: 56, textAlign: "center" }}>
            <Reveal>
              <span className="eyebrow">Help Center</span>
              <h2 className="font-display" style={{ fontSize: "clamp(22px, 2.6vw, 32px)", fontWeight: 700, marginTop: 12 }}>
                Frequently Asked Questions
              </h2>
              <p style={{ color: "var(--muted)", fontSize: 16, marginTop: 12, maxWidth: 540, marginInline: "auto" }}>
                Common technical and operational questions regarding project scopes, code ownership, and launch details.
              </p>
            </Reveal>
          </div>

          <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
            {faqs.map((faq, idx) => (
              <Reveal key={faq.q} delay={idx * 60}>
                <div
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    overflow: "hidden",
                    transition: "border-color 0.2s",
                  }}
                  className={`faq-item ${activeFaq === idx ? "active" : ""}`}
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    style={{
                      width: "100%",
                      background: "none",
                      border: "none",
                      padding: "20px 24px",
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      style={{
                        transform: activeFaq === idx ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                        color: "var(--muted)",
                      }}
                    />
                  </button>
                  <div
                    style={{
                      maxHeight: activeFaq === idx ? 500 : 0,
                      opacity: activeFaq === idx ? 1 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease",
                    }}
                  >
                    <p
                      style={{
                        padding: "0 24px 20px 24px",
                        color: "var(--muted)",
                        fontSize: 14.5,
                        lineHeight: 1.6,
                      }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 8. FINAL CTA */}
        <section style={{ paddingBottom: 112, paddingTop: 64 }} className="max-wrap">
          <div
            style={{
              background: "linear-gradient(135deg, #0A2540 0%, #06111F 100%)",
              border: "1px solid rgba(200, 155, 60, 0.35)",
              borderRadius: 20,
              padding: "64px 40px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 22px 50px -10px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div style={{ position: "relative", zIndex: 1 }}>
              <Reveal>
                <span className="badge-gold font-mono" style={{ padding: "6px 14px", borderRadius: 999, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
                  DUBAI ARCHITECTURE REVIEW • SENIOR SQUADS
                </span>
                <h2
                  className="font-display"
                  style={{
                    fontSize: "clamp(24px, 2.8vw, 34px)",
                    fontWeight: 700,
                    marginTop: 14,
                    color: "#ffffff",
                  }}
                >
                  Ready to Build Your Next Scalable Digital Platform?
                </h2>
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: 16.5,
                    lineHeight: 1.7,
                    marginTop: 16,
                    maxWidth: 620,
                    marginInline: "auto",
                  }}
                >
                  Book a technical architecture audit or scoping review. Our senior software engineers in Dubai will evaluate your systems and provide actionable architectural specifications.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: 36,
                    flexWrap: "wrap",
                  }}
                >
                  <Link
                    href="/contact"
                    className="btn-primary"
                    style={{
                      padding: "14px 30px",
                      fontSize: 15,
                      fontWeight: 600,
                      borderRadius: 10,
                      background: "linear-gradient(135deg, var(--blue) 0%, #1D4ED8 100%)",
                      boxShadow: "0 6px 20px -4px rgba(37, 99, 235, 0.6)",
                    }}
                  >
                    <Calendar size={16} style={{ marginRight: 6 }} /> Book Technical Consultation
                  </Link>
                  <a
                    href={companyInfo.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{
                      padding: "14px 28px",
                      background: "rgba(37, 211, 102, 0.1)",
                      borderColor: "rgba(37, 211, 102, 0.35)",
                      color: "#25D366",
                      fontSize: 15,
                      fontWeight: 600,
                      borderRadius: 10,
                    }}
                  >
                    <PhoneCall size={15} style={{ marginRight: 6 }} /> WhatsApp Concierge
                  </a>
                  <a
                    href="mailto:info@pkitconsultants.com"
                    className="btn-secondary"
                    style={{
                      padding: "14px 28px",
                      background: "rgba(255, 255, 255, 0.06)",
                      borderColor: "rgba(200, 155, 60, 0.35)",
                      color: "var(--gold)",
                      fontSize: 15,
                      fontWeight: 600,
                      borderRadius: 10,
                    }}
                  >
                    info@pkitconsultants.com
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .service-grid-card {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.3s ease !important;
        }
        .service-grid-card:hover {
          transform: translateY(-6px);
          border-color: rgba(0, 102, 255, 0.45) !important;
          box-shadow: 0 12px 30px -8px rgba(0, 102, 255, 0.12);
        }
        .service-link-btn {
          transition: color 0.2s ease;
        }
        .service-link-btn:hover {
          color: var(--blue) !important;
        }
        .service-link-btn .arrow-icon {
          transition: transform 0.2s ease;
        }
        .service-link-btn:hover .arrow-icon {
          transform: translateX(4px);
        }
        
        .timeline-tab-btn {
          border-color: transparent !important;
        }
        .timeline-tab-btn:hover {
          background: var(--surface-2) !important;
          border-color: var(--border-soft) !important;
        }

        .faq-item:hover {
          border-color: var(--border-soft) !important;
        }
        .faq-item.active {
          border-color: var(--border-soft) !important;
          box-shadow: 0 10px 20px -8px rgba(0, 0, 0, 0.4);
        }

        @media (min-width: 900px) {
          .detail-service-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
            gap: 56px !important;
          }
          .timeline-grid {
            grid-template-columns: 300px 1fr !important;
            gap: 48px !important;
          }
        }
        
        @media (max-width: 899px) {
          .detail-service-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .timeline-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .timeline-tabs {
            flex-direction: row !important;
            overflow-x: auto;
            padding-bottom: 8px;
            scrollbar-width: thin;
          }
          .timeline-tab-btn {
            flex-shrink: 0;
          }
          .tab-goal-anim {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
