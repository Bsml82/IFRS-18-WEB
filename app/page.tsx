import Link from "next/link";
import Source from "@/components/Source";
import PakistanNote from "@/components/PakistanNote";

// HOME PAGE — what IFRS 18 is, a timeline, four key facts and links onward.
// Each fact has a "Source" line pointing to the IFRS Foundation page it came from.
export default function HomePage() {
  return (
    <>
      {/* Banner across the top of the page with the one date everyone needs. */}
      <section className="hero">
        <p className="hero-kicker">IAS 1 is being replaced</p>
        <h1>Getting ready for IFRS 18</h1>
        <p className="hero-big">1 January 2027</p>
        <p>IFRS 18 applies to annual reporting periods beginning on or after this date.</p>
        <div className="hero-actions">
          <Link href="/your-dates" className="button button-light">
            Find my dates
          </Link>
          <Link href="/checklist" className="button button-outline">
            Open the checklist
          </Link>
        </div>
      </section>
      <Source ids={["standard"]} />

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

      {/* A simple timeline: three dots on a line. */}
      <h2>The timeline</h2>
      <ol className="timeline">
        <li>
          <span className="timeline-date">April 2024</span>
          <span>IASB issues IFRS 18</span>
        </li>
        <li>
          <span className="timeline-date">1 January 2026</span>
          <span>Comparative year starts (December year-end)</span>
        </li>
        <li className="timeline-key">
          <span className="timeline-date">1 January 2027</span>
          <span>IFRS 18 is effective</span>
        </li>
      </ol>
      <p className="source">
        The middle date is worked out from the effective date for a company with a 31 December
        year-end. See <Link href="/your-dates">Your dates</Link> for other year-ends.
      </p>
      <Source ids={["standard", "summary"]} pages="pp. 2, 15" />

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

      {/* Big clickable cards leading to the other pages. */}
      <h2>Where next?</h2>
      <ul className="link-cards">
        <li>
          <Link href="/what-changes" className="link-card">
            <span className="link-card-meta">5 main changes</span>
            <span className="link-card-title">What changes →</span>
            <span>The five main changes, in plain words.</span>
          </Link>
        </li>
        <li>
          <Link href="/your-dates" className="link-card">
            <span className="link-card-meta">2 key years</span>
            <span className="link-card-title">Your dates →</span>
            <span>Your first IFRS 18 year and the year to restate.</span>
          </Link>
        </li>
        <li>
          <Link href="/checklist" className="link-card">
            <span className="link-card-meta">8 tasks</span>
            <span className="link-card-title">Checklist →</span>
            <span>Eight transition tasks to tick off.</span>
          </Link>
        </li>
      </ul>
    </>
  );
}
