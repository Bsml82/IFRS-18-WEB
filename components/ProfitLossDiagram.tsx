import Source from "@/components/Source";

// A picture of the new statement of profit or loss, built from coloured boxes.
// Based on Figure 1 of the IFRS Foundation's IFRS 18 Project Summary (page 5).
// Each "row" is either a category with example lines, or a subtotal.
// "required: true" marks the two new subtotals IFRS 18 requires.
const ROWS: (
  | { kind: "category"; name: string; lines: string[] }
  | { kind: "subtotal"; name: string; required?: boolean }
)[] = [
  {
    kind: "category",
    name: "Operating",
    lines: ["Revenue", "Cost of sales", "Selling, admin and other operating expenses"],
  },
  { kind: "subtotal", name: "Operating profit", required: true },
  {
    kind: "category",
    name: "Investing",
    lines: ["Share of profit of associates and joint ventures", "Income from investments"],
  },
  { kind: "subtotal", name: "Profit before financing and income taxes", required: true },
  { kind: "category", name: "Financing", lines: ["Interest expense on borrowings, leases and pensions"] },
  { kind: "subtotal", name: "Profit before income taxes" },
  { kind: "category", name: "Income taxes", lines: ["Income tax expense"] },
  { kind: "category", name: "Discontinued operations", lines: ["Profit or loss from discontinued operations"] },
  { kind: "subtotal", name: "Profit" },
];

export default function ProfitLossDiagram() {
  return (
    <figure className="pl-diagram">
      <figcaption>
        <strong>The new shape of the statement of profit or loss</strong> (for most companies;
        example lines only)
      </figcaption>
      <div className="pl-rows">
        {ROWS.map((row) =>
          row.kind === "category" ? (
            <div key={row.name} className="pl-row">
              <div className="pl-category">{row.name}</div>
              <ul className="pl-lines">
                {row.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div key={row.name} className={row.required ? "pl-subtotal is-required" : "pl-subtotal"}>
              <span>{row.name}</span>
              {row.required && <span className="pl-badge">New, required</span>}
            </div>
          ),
        )}
      </div>
      <Source ids={["summary"]} pages="pp. 5–7" />
    </figure>
  );
}
