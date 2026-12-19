import type { Metadata } from "next";
import Source from "@/components/Source";
import ProfitLossDiagram from "@/components/ProfitLossDiagram";
import type { SourceId } from "@/lib/sources";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = { title: "What changes" };

// The five main changes. To edit the wording, change the text inside the quotes.
// "sources" says which IFRS Foundation page(s) each change comes from (see lib/sources.ts),
// and "pages" gives the page numbers in the PDF Project Summary.
const CHANGES: { title: string; text: string[]; sources: SourceId[]; pages: string }[] = [
  {
    title: "New categories in the statement of profit or loss",
    text: [
      "Every item of income and expense is classified into one of three main categories: operating, investing or financing. There are also categories for income taxes and for discontinued operations.",
      "Operating is the default category. Companies like banks and insurers, which invest in assets or provide financing to customers as a main business activity, classify some of those items in operating instead.",
    ],
    sources: ["summary"],
    pages: "pp. 5–8",
  },
  {
    title: "Two new required subtotals",
    text: [
      "The statement of profit or loss must show two new defined subtotals: operating profit, and profit before financing and income taxes.",
      "These give every company the same structure, so results are easier to compare. They do not change how profit is measured or the overall profit figure.",
    ],
    sources: ["standard", "summary"],
    pages: "pp. 4–5",
  },
  {
    title: "Disclosure of management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses, not set by IFRS Accounting Standards, that a company uses in public communications such as press releases and investor presentations, to show management's view of its performance.",
      "They must be explained in a single note, with a reconciliation to the most directly comparable IFRS subtotal, showing the income tax effect and the effect on non-controlling interests for each reconciling item.",
    ],
    sources: ["standard", "summary"],
    pages: "pp. 9–11",
  },
  {
    title: "Better grouping of information",
    text: [
      "New principles decide whether information goes in the main statements or the notes, and how much detail to give: group items that share characteristics and separate those that do not.",
      "Operating expenses are presented by nature, by function, or a mix. Companies presenting by function must disclose in the notes depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line item, and give more information on items labelled 'other'.",
    ],
    sources: ["standard", "summary"],
    pages: "pp. 4, 13",
  },
  {
    title: "Changes to the statement of cash flows (IAS 7)",
    text: [
      "Under the indirect method, cash flows from operating activities now start from the operating profit subtotal.",
      "For most companies the choices for interest and dividends are removed: interest and dividends paid generally go in financing activities, and interest and dividends received generally go in investing activities.",
    ],
    sources: ["summary"],
    pages: "p. 14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="lead">The five main changes when you move from IAS 1 to IFRS 18.</p>

      {/* Quick links that jump down to each change. */}
      <nav aria-label="Jump to a change">
        <ul className="chips">
          {CHANGES.map((change, index) => (
            <li key={change.title}>
              <a href={`#change-${index + 1}`} className="chip">
                {index + 1}. {change.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ProfitLossDiagram />

      <ol className="change-list">
        {CHANGES.map((change, index) => (
          <li key={change.title} id={`change-${index + 1}`} className="card">
            <h2>
              <span className="change-number" aria-hidden="true">
                {index + 1}
              </span>
              {change.title}
            </h2>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <Source ids={change.sources} pages={change.pages} />
          </li>
        ))}
      </ol>

      <PageNav current="/what-changes" />
    </>
  );
}
