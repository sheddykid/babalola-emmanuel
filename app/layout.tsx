import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import SiteNav from "./site-nav";

const siteUrl = "https://babalola-emmanuel-sheddykid.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Babalola Emmanuel — Computer Engineer & Software Builder", template: "%s — Babalola Emmanuel" },
  description: "The personal website of Babalola Emmanuel, a computer engineering graduate and software builder exploring web development, embedded systems, IoT and practical engineering.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    title: "Babalola Emmanuel — Computer Engineer & Software Builder",
    description: "Explore the projects, experience and interests of Babalola Emmanuel, working across software, hardware and practical engineering.",
    type: "website",
    url: siteUrl,
    siteName: "Babalola Emmanuel",
    locale: "en_NG"
  },
  twitter: {
    card: "summary_large_image",
    title: "Babalola Emmanuel — Computer Engineer & Software Builder",
    description: "Projects, experience and interests across software, hardware and practical engineering.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><header className="site-header"><Link className="wordmark" href="/">BE<span>.</span></Link><SiteNav /></header><main id="main-content">{children}</main><footer className="footer"><div><Link className="wordmark" href="/">BE<span>.</span></Link><p>Curiosity into capability. Ideas into things that work.</p></div><div className="footer-right"><span>© {new Date().getFullYear()} Babalola Emmanuel</span></div></footer></body></html>;
}
