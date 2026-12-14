"use client"; // runs in the browser so the answer updates when you pick a month

import { useState } from "react";
import { MONTH_NAMES, ifrs18Years } from "@/lib/ifrs18-dates";

export default function DatesCalculator() {
  // The month picked in the list. 5 = June (counting starts at 0 for January).
  const [yearEndMonth, setYearEndMonth] = useState(5);
  const { first, comparative } = ifrs18Years(yearEndMonth);

  return (
    <>
      <div className="field">
        <label htmlFor="year-end-month">My financial year ends in</label>
        <select
          id="year-end-month"
          value={yearEndMonth}
          onChange={(event) => setYearEndMonth(Number(event.target.value))}
        >
          {MONTH_NAMES.map((name, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* A two-part bar: the year you restate, then your first IFRS 18 year. */}
      <div className="year-bar" aria-hidden="true">
        <div className="year-bar-part is-comparative">
          <span className="year-bar-label">Restate</span>
          <span>{comparative.start} – {comparative.end}</span>
        </div>
        <div className="year-bar-part is-first">
          <span className="year-bar-label">First IFRS 18 year</span>
          <span>{first.start} – {first.end}</span>
        </div>
      </div>

      {/* aria-live lets screen readers announce the new dates when the month changes. */}
      <div className="card-grid" aria-live="polite">
        <div className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="result-value">
            {comparative.start} to {comparative.end}
          </p>
          <p>
            The prior-year figures shown alongside your first IFRS 18 year are restated under
            IFRS 18.
          </p>
        </div>
        <div className="card">
          <p className="card-label">Your first IFRS 18 year</p>
          <p className="result-value">
            {first.start} to {first.end}
          </p>
          <p>Your first annual financial statements under IFRS 18 are for this year.</p>
        </div>
      </div>
    </>
  );
}
