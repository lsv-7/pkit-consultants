import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Shield } from "lucide-react";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Photography Credits & Licensing",
  description: "Licensing, provenance, and photographer attribution for photographic assets used on PK IT Consultants.",
  alternates: {
    canonical: `${COMPANY.website}/attribution`,
  },
};

export default function AttributionPage() {
  const images = [
    {
      title: "Burj Khalifa & Downtown Dubai Night Skyline (Hero)",
      filename: "burj-khalifa.webp",
      photographer: "Imran Shahabuddin",
      sourceName: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      notes: "High-resolution architectural master photograph (5496 × 3670 px) scaled and optimized to 3200 × 2137 px WebP for web delivery.",
    },
    {
      title: "Museum of the Future Architecture (AI Solutions)",
      filename: "museum-of-the-future.webp",
      photographer: "EditQ",
      sourceName: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Museum_of_the_Future_9.jpg",
      licenseName: "CC0 1.0 (Public Domain)",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      notes: "Ultra-crisp 4000 × 3000 px RAW architectural photograph optimized to 2560 × 1920 px WebP.",
    },
    {
      title: "DIFC Corporate Architecture (Custom Software Development)",
      filename: "dubai-difc.jpg",
      photographer: "Jpbowen",
      sourceName: "Wikimedia Commons / Panoramio",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:DIFC_-_Dubai_-_United_Arab_Emirates_-_panoramio_(1).jpg",
      licenseName: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      notes: "Cropped and optimized for web responsive display.",
    },
    {
      title: "Dubai Skyscrapers Nocturnal Skyline (IT Advisory)",
      filename: "dubai-skyscrapers-night.webp",
      photographer: "Michaelbibin",
      sourceName: "Wikimedia Commons / Pixabay",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_skyscrapers_at_night_2011.jpg",
      licenseName: "CC0 1.0 (Public Domain)",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      notes: "Master 3827 × 2395 px twilight corporate cityscape optimized to 2560 × 1603 px WebP.",
    },
    {
      title: "Dubai Marina Skyline (Mobile Engineering)",
      filename: "dubai-marina-highres.webp",
      photographer: "Norlando Pobre",
      sourceName: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Marina_Skyline.jpg",
      licenseName: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      notes: "6000 × 4000 px master high-resolution architectural photograph optimized to 2560 × 1707 px WebP.",
    },
    {
      title: "Dunes in the Dubai Desert Conservation Reserve (About & Vision)",
      filename: "dubai-desert.jpg",
      photographer: "NepGrow",
      sourceName: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dunes_in_the_Dubai_Desert_Conservation.jpg",
      licenseName: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      notes: "1280 × 1707 px vertical desert portrait optimized for web responsive display.",
    },
    {
      title: "Palm Jumeirah Aerial View (Engineering Pillars)",
      filename: "palm-jumeirah.webp",
      photographer: "Alec Wilson",
      sourceName: "Wikimedia Commons / Flickr",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Palm_Jumeirah%2CDubai_%2815048707596%29.jpg",
      licenseName: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      notes: "2304 × 1536 px aerial photograph optimized to WebP for responsive web delivery.",
    },
    {
      title: "Sheikh Zayed Road & Dubai Marina at Night (Closing Consultation CTA)",
      filename: "dubai-sheikh-zayed-night.webp",
      photographer: "Yourusernamewillbepublic2",
      sourceName: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Marina_and_Sheikh_Zayed_Road_from_Saba_3_JLT_at_night.jpg",
      licenseName: "CC0 1.0 (Public Domain)",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      notes: "6000 × 4000 px 6K RAW master photograph scaled and optimized to 3200 × 2133 px WebP.",
    },
  ];

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden", background: "var(--bg)", color: "var(--text)" }}>
      <div className="bg-islamic-pattern absolute inset-0 opacity-10 pointer-events-none" />

      <div className="max-wrap" style={{ position: "relative", zIndex: 1, padding: "80px 24px 120px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#D5AC42",
            textDecoration: "none",
            marginBottom: 32,
          }}
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div style={{ marginBottom: 48, maxWidth: 800 }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#D5AC42",
              display: "block",
              marginBottom: 12,
            }}
          >
            LEGAL TRANSPARENCY
          </span>
          <h1
            className="font-serif"
            style={{
              fontSize: "clamp(28px, 3.8vw, 44px)",
              fontWeight: 700,
              color: "#F4F0E8",
              textTransform: "uppercase",
              margin: "0 0 16px",
              lineHeight: 1.15,
            }}
          >
            Photography Credits &amp; Licensing
          </h1>
          <p style={{ color: "#9CAAC0", fontSize: 16, lineHeight: 1.7, margin: 0 }}>
            In compliance with open licenses and ethical digital stewardship, PK IT Consultants publishes full photographer attribution, direct repository links, and applicable Creative Commons and Unsplash licensing documentation for all photography used on this website.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {images.map((img) => (
            <div
              key={img.filename}
              style={{
                padding: "24px 28px",
                borderRadius: 12,
                background: "rgba(16, 30, 54, 0.6)",
                border: "1px solid rgba(213, 172, 66, 0.2)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 20,
                alignItems: "center",
              }}
            >
              <div>
                <h3
                  className="font-serif"
                  style={{ fontSize: 19, fontWeight: 700, color: "#F4F0E8", margin: "0 0 6px" }}
                >
                  {img.title}
                </h3>
                <span style={{ fontSize: 12, color: "#9CAAC0", fontFamily: "'Inter', sans-serif" }}>
                  File: <code style={{ color: "#D5AC42" }}>{img.filename}</code>
                </span>
              </div>

              <div>
                <span style={{ fontSize: 11, color: "#9CAAC0", textTransform: "uppercase", letterSpacing: "0.1em", display: "block" }}>
                  Photographer / Creator
                </span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#F4F0E8" }}>
                  {img.photographer}
                </span>
              </div>

              <div>
                <span style={{ fontSize: 11, color: "#9CAAC0", textTransform: "uppercase", letterSpacing: "0.1em", display: "block" }}>
                  License &amp; Source
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                  <a
                    href={img.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: "#EBD68C",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <span>{img.licenseName}</span>
                    <ExternalLink size={12} />
                  </a>
                  <span style={{ color: "rgba(213, 172, 66, 0.3)" }}>•</span>
                  <a
                    href={img.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 12.5,
                      color: "#9CAAC0",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <span>{img.sourceName}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
