"use client"; // runs in the browser so it can tell which page you are on

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGES } from "@/lib/pages";

export default function SiteHeader() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-title">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          <ul>
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  // Marks the page you are on, so it is highlighted in the menu.
                  aria-current={currentPath === page.href ? "page" : undefined}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
