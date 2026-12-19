import Link from "next/link";
import { PAGES } from "@/lib/pages";

// The footer shown at the bottom of every page.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* The same four pages again, so readers at the bottom do not have to scroll up. */}
        <nav aria-label="Footer menu">
          <ul className="footer-nav">
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          <strong>This is a practice site, not professional advice.</strong> Check the IFRS
          Foundation&apos;s own pages and your advisers before acting on anything here.
        </p>
        <p>Facts are taken from IFRS Foundation pages, linked under each fact.</p>
      </div>
    </footer>
  );
}
