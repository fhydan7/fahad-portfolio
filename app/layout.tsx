import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/layout/Motion";

const alexandria = Alexandria({ subsets: ["latin"], variable: "--font-alexandria" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });

const themeScript = `try{if(localStorage.getItem("theme-choice")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://fahad-portfolio-roan.vercel.app"),
  title: {
    default: "Fahad Dahish — Senior Data Analyst | Healthcare Performance & Strategy Analytics | Riyadh",
    template: "%s · Fahad Dahish",
  },
  description:
    "Senior Data Analyst in a Strategic Management Office, Riyadh. Healthcare performance and strategy analytics, KPI governance and BI: 30% less reporting time, 40% fewer data errors, 80% better query performance. Open to new opportunities.",
  keywords: [
    "Senior Data Analyst", "Business Analyst", "Business Analytics", "Strategy Analyst", "Strategic Planning",
    "Performance Management", "KPI Governance", "Healthcare Analytics", "Business Intelligence", "Power BI",
    "SQL", "Data Visualization", "Saudi Arabia",
  ],
  openGraph: {
    title: "Fahad Dahish — Senior Data Analyst",
    description: "Healthcare performance and strategy analytics, KPI governance and BI. 30% less reporting time, 40% fewer data errors. Riyadh, Saudi Arabia.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${alexandria.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply a saved light-mode choice before first paint, so the page never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Motion />
        <ThemeProvider>
          <Nav />
          <main style={{ paddingTop: "var(--nav-h)" }}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
