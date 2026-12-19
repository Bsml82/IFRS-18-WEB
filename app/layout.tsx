import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// The text shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: {
    default: "IFRS 18 Ready — moving from IAS 1 to IFRS 18",
    template: "%s | IFRS 18 Ready",
  },
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// The frame around every page: header at the top, footer at the bottom,
// and the page itself ("children") in between.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {/* Hidden until you press Tab: lets keyboard users jump past the menu. */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">
          <div className="container">{children}</div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
