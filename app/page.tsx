import Link from "next/link";
import Source from "@/components/Source";
import PakistanNote from "@/components/PakistanNote";

// HOME PAGE — what IFRS 18 is, and four key facts.
// Each fact has a "Source" line pointing to the IFRS Foundation page it came from.
export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new IFRS
        Accounting Standard on how companies present and disclose information in their financial
        statements, with a focus on the statement of profit or loss.
      </p>
      <p>
        It will affect all companies in all industries. It does not change how companies measure
        their financial performance, but it does change how they present and disclose it.
      </p>
      <Source ids={["summary"]} pages="p. 2" />

      <h2>Four key facts</h2>
      <ul className="card-grid">
        <li className="card">
          <p className="card-label">Issued</p>
          <h3>April 2024</h3>
          <p>Issued by the International Accounting Standards Board (IASB) in April 2024.</p>
          <Source ids={["standard", "summary"]} pages="p. 2" />
        </li>

        <li className="card">
          <p className="card-label">Effective date</p>
          <h3>1 January 2027</h3>
          <p>
            Effective for annual reporting periods beginning on or after 1 January 2027. Earlier
            application is permitted.
          </p>
          <Source ids={["standard", "project"]} />
        </li>

        <li className="card">
          <p className="card-label">What it replaces</p>
          <h3>IAS 1</h3>
          <p>
            IFRS 18 replaces IAS 1 <em>Presentation of Financial Statements</em>. Requirements in
            IAS 1 that are unchanged have been carried into IFRS 18, or moved to IAS 8 or IFRS 7.
          </p>
          <Source ids={["standard", "summary"]} pages="p. 14" />
        </li>

        <li className="card">
          <p className="card-label">How it is applied</p>
          <h3>Retrospectively</h3>
          <p>
            Companies restate comparative information for the prior year, in line with IAS 8. They
            also apply the new requirements in interim financial statements in the first year.
          </p>
          <Source ids={["summary"]} pages="p. 15" />
        </li>
      </ul>

      <PakistanNote />

      <h2>Where next?</h2>
      <ul>
        <li>
          <Link href="/what-changes">What changes</Link>: the five main changes in plain words.
        </li>
        <li>
          <Link href="/your-dates">Your dates</Link>: your first IFRS 18 year and the year to
          restate.
        </li>
        <li>
          <Link href="/checklist">Checklist</Link>: eight transition tasks to tick off.
        </li>
      </ul>
    </>
  );
}
