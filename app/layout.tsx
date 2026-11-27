import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

/* One place decides the canonical home. Everything else reads it. */
/* Vercel serves www as the primary and 308s the apex to it, so every canonical,
   the sitemap and the OG url say www too. If the primary is ever flipped to the
   bare domain in Vercel, this line flips with it. */
export const SITE = "https://www.mariasebares.com";

const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--app-sans",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--app-mono",
});
/** A display face with an actual voice, for the greeting and the headings. */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--app-display",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "María Sebares - Neuroscientist and AI Engineer",
  description:
    "Portfolio of María Sebares. Neuroscientist (UCL) and AI engineer, ex-IBM, building NeuroPop.",
  openGraph: {
    title: "María Sebares - Neuroscientist and AI Engineer",
    description:
      "Neuroscientist (UCL) and AI engineer, ex-IBM, building NeuroPop.",
    url: SITE,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "María Sebares - Neuroscientist and AI Engineer",
    description:
      "Neuroscientist (UCL) and AI engineer, ex-IBM, building NeuroPop.",
  },
  alternates: {
    canonical: SITE,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} ${display.variable} antialiased`}>
        {/* Tells a search engine that this page IS this person, and links the
            identities it already trusts. It is the single biggest lever for
            someone searching her name. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "María Sebares",
              alternateName: "Maria Sebares",
              url: SITE,
              jobTitle: "Neuroscientist and AI Engineer",
              description:
                "Neuroscientist and AI engineer. Founder of NeuroPop, tools that turn brain research into something a person can use. Previously AI Engineer at IBM. MSci Neuroscience, UCL.",
              nationality: ["Spanish", "British"],
              knowsLanguage: ["en", "es", "fr"],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "University College London",
              },
              worksFor: { "@type": "Organization", name: "NeuroPop", url: "https://neurpop.space" },
              sameAs: [
                "https://www.linkedin.com/in/maria-sebares9",
                "https://github.com/mariasebarespersona",
                "https://neurpop.space",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
