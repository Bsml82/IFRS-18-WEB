import Link from "next/link";
import { PAGES } from "@/lib/pages";

// "Back" and "Next" buttons at the bottom of a page, so readers can go
// through the site in order without returning to the menu.
// Use it like:  <PageNav current="/your-dates" />
export default function PageNav({ current }: { current: string }) {
  const index = PAGES.findIndex((page) => page.href === current);
  const previous = index > 0 ? PAGES[index - 1] : null;
  const next = index < PAGES.length - 1 ? PAGES[index + 1] : null;

  return (
    <nav className="page-nav" aria-label="Next and previous page">
      {previous ? (
        <Link href={previous.href} className="page-nav-link">
          <span className="page-nav-hint">← Back</span>
          <span className="page-nav-title">{previous.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="page-nav-link is-next">
          <span className="page-nav-hint">Next →</span>
          <span className="page-nav-title">{next.label}</span>
          <span className="page-nav-description">{next.description}</span>
        </Link>
      )}
    </nav>
  );
}
