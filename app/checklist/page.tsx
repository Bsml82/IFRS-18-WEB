import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import PageNav from "@/components/PageNav";

export const metadata: Metadata = { title: "Checklist" };

// CHECKLIST PAGE — eight transition tasks to tick off.
// The tasks and the saving of ticks are in components/Checklist.tsx.
export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p className="lead">
        Eight tasks to prepare for IFRS 18. Tick each one when it is done.
      </p>
      <p>
        Your ticks are saved only in this browser on this device. Nothing is sent anywhere, so a
        colleague on another computer will see their own ticks, not yours.
      </p>
      <Checklist />

      <PageNav current="/checklist" />
    </>
  );
}
