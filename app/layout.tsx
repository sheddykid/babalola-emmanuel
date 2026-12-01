import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = {
 title: { default: "Babalola Emmanuel — Engineer & Builder", template: "%s — Babalola Emmanuel" },
 metadataBase: new URL("https://babalola-emmanuel-sheddykid.vercel.app"),
 description: "The personal website of Babalola Emmanuel — computer engineering graduate, software builder and curious technologist.",
 robots: { index: true, follow: true },
 openGraph: { title: "Babalola Emmanuel", description: "Engineer. Builder. Curious by nature.", type: "website", url: "https://babalola-emmanuel-sheddykid.vercel.app" },
 twitter: { card: "summary", title: "Babalola Emmanuel", description: "Engineer. Builder. Curious by nature." }
};
const nav = [{href:"/about",label:"About"},{href:"/journey",label:"Journey"},{href:"/projects",label:"Projects"},{href:"/interests",label:"Beyond tech"},{href:"/contact",label:"Contact"}];
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><header className="site-header"><Link className="wordmark" href="/">BE<span>.</span></Link><nav aria-label="Main navigation">{nav.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</nav><Link className="header-cta" href="/contact">Let’s connect <ArrowUpRight size={14}/></Link></header><main id="main-content">{children}</main><footer className="footer"><div><Link className="wordmark" href="/">BE<span>.</span></Link><p>Curiosity into capability. Ideas into things that work.</p></div><div className="footer-right"><span>© {new Date().getFullYear()} Babalola Emmanuel</span></div></footer></body></html>;
}