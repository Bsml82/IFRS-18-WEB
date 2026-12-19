"use client"; // runs in the browser so ticks can be saved on this device

import { useSyncExternalStore } from "react";
import Source from "@/components/Source";
import type { SourceId } from "@/lib/sources";

// The eight transition tasks. To edit a task, change the text inside the quotes.
// Keep each "id" unchanged once people have used the site, or their saved ticks for it are lost.
const TASKS: { id: string; title: string; detail: string; sources: SourceId[]; pages?: string }[] = [
  {
    id: "dates",
    title: "Work out your dates",
    detail:
      "Find your first IFRS 18 year and the comparative year to restate, and plan for interim reports in the first year (see the Your dates page).",
    sources: ["summary"],
    pages: "p. 15",
  },
  {
    id: "categories",
    title: "Sort income and expenses into the new categories",
    detail:
      "Map each line in your statement of profit or loss to operating, investing, financing, income taxes or discontinued operations. Foreign exchange differences go in the same category as the item that caused them.",
    sources: ["summary"],
    pages: "pp. 5–7",
  },
  {
    id: "main-business",
    title: "Check your main business activities",
    detail:
      "Decide whether you invest in assets or provide financing to customers as a main business activity, as banks and insurers do. If so, some items move into the operating category.",
    sources: ["summary"],
    pages: "p. 8",
  },
  {
    id: "subtotals",
    title: "Add the two new subtotals",
    detail:
      "Update your profit or loss template to show operating profit, and profit before financing and income taxes.",
    sources: ["standard", "summary"],
    pages: "p. 5",
  },
  {
    id: "mpms",
    title: "Find your management-defined performance measures",
    detail:
      "List the subtotals you use in press releases, investor presentations and management commentary, and draft the single MPM note with reconciliations, including the tax and non-controlling interest effects.",
    sources: ["summary"],
    pages: "pp. 9–11",
  },
  {
    id: "expenses",
    title: "Choose how to present operating expenses",
    detail:
      "Decide between nature, function or a mix. If you present by function, gather depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line item.",
    sources: ["summary"],
    pages: "p. 13",
  },
  {
    id: "grouping",
    title: "Review how items are grouped",
    detail:
      "Check what belongs in the main statements and what belongs in the notes, the level of detail given, and any items labelled 'other'.",
    sources: ["summary"],
    pages: "pp. 4, 12–13",
  },
  {
    id: "cash-flows",
    title: "Update the statement of cash flows",
    detail:
      "Start operating cash flows (indirect method) from operating profit, and reclassify interest and dividends paid and received as IFRS 18 requires.",
    sources: ["summary"],
    pages: "p. 14",
  },
];

// ---- Saving ticks in this browser only (nothing is sent anywhere) ----
// The ticks are kept in the browser's own storage ("localStorage") on this device.

const STORAGE_KEY = "ifrs18-checklist";
const CHANGE_EVENT = "ifrs18-checklist-change";

// Reads the saved ticks as text, e.g. '["dates","mpms"]'.
function readSaved(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]"; // storage switched off (for example some private browsing modes)
  }
}

// Saves the ticks and tells the page to redraw.
function writeSaved(doneIds: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doneIds));
  } catch {
    // Storage switched off: ticks will not be remembered, but the page still works.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Lets React know when the saved ticks change (in this tab or another tab).
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// Turns the saved text back into a list of ticked task ids.
function parseSaved(saved: string): string[] {
  try {
    const value: unknown = JSON.parse(saved);
    return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export default function Checklist() {
  // When the page is first built (before it reaches the browser) nothing is ticked ("[]").
  // In the browser, the saved ticks are read straight away.
  const saved = useSyncExternalStore(subscribe, readSaved, () => "[]");
  const doneIds = parseSaved(saved);
  const doneCount = TASKS.filter((task) => doneIds.includes(task.id)).length;

  function toggle(taskId: string) {
    if (doneIds.includes(taskId)) {
      writeSaved(doneIds.filter((id) => id !== taskId));
    } else {
      writeSaved([...doneIds, taskId]);
    }
  }

  return (
    <>
      <p className="progress" aria-live="polite">
        {doneCount} of {TASKS.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${(doneCount / TASKS.length) * 100}%` }} />
      </div>

      {doneCount === TASKS.length && (
        <p className="note done-note">All eight tasks are ticked. Well done.</p>
      )}

      <ul className="task-list">
        {TASKS.map((task) => {
          const isDone = doneIds.includes(task.id);
          return (
            <li key={task.id} className={isDone ? "task is-done" : "task"}>
              <label>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span>
                  <span className="task-title">
                    {task.title}
                    {/* A small "Done" label instead of crossing the task out, so it stays easy to read. */}
                    {isDone && <span className="tag">Done</span>}
                  </span>
                  <span className="task-detail">{task.detail}</span>
                </span>
              </label>
              <Source ids={task.sources} pages={task.pages} />
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => writeSaved([])}>
        Untick all
      </button>
    </>
  );
}
