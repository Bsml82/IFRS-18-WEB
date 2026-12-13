// The IFRS Foundation pages that every fact on this site comes from.
// If a web address changes, fix it here once and every page picks it up.

export type SourceId = "standard" | "project" | "summary" | "pakistan";

export const SOURCES: Record<SourceId, { title: string; url: string }> = {
  // The IFRS 18 page in the IFRS Foundation's list of standards.
  standard: {
    title: "IFRS Foundation — IFRS 18 Presentation and Disclosure in Financial Statements",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  // The IASB's completed project page that led to IFRS 18.
  project: {
    title: "IFRS Foundation — Primary Financial Statements project page",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  // A free PDF summary written by IFRS Foundation staff (April 2024).
  summary: {
    title: "IFRS Foundation — IFRS 18 Project Summary (April 2024, PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  // How IFRS Accounting Standards are adopted in Pakistan.
  pakistan: {
    title: "IFRS Foundation — Jurisdiction profile: Pakistan (last updated 11 July 2024)",
    url: "https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/",
  },
};
