import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "../components/layout/Header.client";
import Footer from "../components/layout/Footer";
import site from "../data/site.json";
import { pageMetadata } from "../lib/seo";

export const metadata: Metadata = pageMetadata(
  "Real Estate Website Demo | ElixCode",
  "Explore ElixCode's real estate website demo with sample property listings, image carousels and contact layouts for South African property businesses.",
  "/"
);

export const viewport: Viewport = {
  themeColor: site.theme.brand,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const bodyStyle: React.CSSProperties = {
    // CSS variables from JSON theme
    ['--brand' as any]: site.theme.brand,
    ['--accent' as any]: site.theme.accent,
    ['--bg' as any]: site.theme.bg,
    ['--fg' as any]: site.theme.fg,
    ['--container' as any]: site.layout.containerMax,
    ['--sectionY' as any]: site.layout.sectionY,
  };
  return (
    <html lang={site.locale} dir={site.dir}>
      <body style={bodyStyle as any} className="min-h-screen antialiased">
        <Header />
        <aside aria-label="Website demo information" className="border-b border-black/5 bg-white px-4 py-3 text-sm">
          <div className="mx-auto max-w-[--container]">
            <strong>Website demo by ElixCode.</strong>{" "}
            Listings, prices, agency details and testimonials are illustrative; properties are not offered for sale or rent here.{" "}
            <a className="underline font-medium" href="https://elixcode.com/quote?service=website-design">Request a website like this.</a>
          </div>
        </aside>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
