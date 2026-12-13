// Works out a company's first IFRS 18 year and the comparative year to restate.
//
// The rule (IFRS Foundation): IFRS 18 applies to annual reporting periods
// beginning on or after 1 January 2027, and the prior year is restated.
//
// So, if your year ends in June, your year starts in July. The first July on or
// after 1 January 2027 is July 2027, so your first IFRS 18 year runs from
// 1 July 2027 to 30 June 2028, and you restate 1 July 2026 to 30 June 2027.

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export type Period = { start: string; end: string; endYear: number };

// Writes a date as e.g. "1 July 2027". We use our own month names (not the
// browser's) so the text is the same on every phone and computer.
function formatDate(day: number, monthIndex: number, year: number): string {
  return `${day} ${MONTH_NAMES[monthIndex]} ${year}`;
}

// The last day of a month, e.g. 29 for February 2028 (a leap year).
// Day 0 of the next month is the last day of this month.
function lastDayOfMonth(monthIndex: number, year: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

// One year that starts on the 1st of startMonthIndex in startYear and
// ends on the last day of yearEndMonthIndex.
function periodFrom(startMonthIndex: number, startYear: number, yearEndMonthIndex: number): Period {
  // A year starting in January ends in December of the same year;
  // any other start month ends in the following calendar year.
  const endYear = startMonthIndex === 0 ? startYear : startYear + 1;
  return {
    start: formatDate(1, startMonthIndex, startYear),
    end: formatDate(lastDayOfMonth(yearEndMonthIndex, endYear), yearEndMonthIndex, endYear),
    endYear,
  };
}

// yearEndMonthIndex: 0 = January ... 11 = December.
export function ifrs18Years(yearEndMonthIndex: number): { first: Period; comparative: Period } {
  // The year starts the month after the year-end month (December -> January).
  const startMonthIndex = (yearEndMonthIndex + 1) % 12;
  return {
    first: periodFrom(startMonthIndex, 2027, yearEndMonthIndex),
    comparative: periodFrom(startMonthIndex, 2026, yearEndMonthIndex),
  };
}
