import type { Metadata } from "next";
import DatesCalculator from "@/components/DatesCalculator";
import PakistanNote from "@/components/PakistanNote";
import Source from "@/components/Source";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = { title: "Your dates" };

// YOUR DATES PAGE — pick your year-end month to see your IFRS 18 dates.
// The working-out is in lib/ifrs18-dates.ts; the month picker is in components/DatesCalculator.tsx.
export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="lead">
        Pick the month your financial year ends. The page shows your first IFRS 18 year and the
        comparative year you will need to restate.
      </p>

      <DatesCalculator />

      <h2>How this is worked out</h2>
      <p>
        IFRS 18 is effective for annual reporting periods beginning on or after 1 January 2027, so
        your first IFRS 18 year is the first financial year that starts on or after that date.
        IFRS 18 is applied retrospectively, so the prior year&apos;s comparative information is
        restated.
      </p>
      <Source ids={["standard", "summary"]} pages="p. 15" />

      <h2>Good to know</h2>
      <ul>
        <li>
          <p>
            Earlier application is permitted. If you choose to apply IFRS 18 early, your dates will
            be earlier than those shown.
          </p>
          <Source ids={["standard"]} />
        </li>
        <li>
          <p>
            Companies must also apply the new requirements in their interim financial statements
            during the first IFRS 18 year.
          </p>
          <Source ids={["summary"]} pages="p. 15" />
        </li>
      </ul>

      <PakistanNote />

      <PageNav current="/your-dates" />
    </>
  );
}
