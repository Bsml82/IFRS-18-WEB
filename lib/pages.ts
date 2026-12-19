// The four pages of the site, in the order a reader would go through them.
// The header menu, the footer menu and the "Next" / "Back" links at the bottom
// of each page all use this one list. To rename a page in every menu, change its "label".

export const PAGES = [
  { href: "/", label: "Home", description: "What IFRS 18 is and the key dates" },
  { href: "/what-changes", label: "What changes", description: "The five main changes, in plain words" },
  { href: "/your-dates", label: "Your dates", description: "Your first IFRS 18 year and the year to restate" },
  { href: "/checklist", label: "Checklist", description: "Eight transition tasks to tick off" },
];
