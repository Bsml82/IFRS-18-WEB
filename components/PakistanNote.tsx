import Source from "@/components/Source";

// A short note for readers in Pakistan, shown on the Home and Your dates pages.
// Facts come from the IFRS Foundation's jurisdiction profile for Pakistan.
export default function PakistanNote() {
  return (
    <aside className="note" aria-label="Note for Pakistan">
      <h3>Reporting in Pakistan</h3>
      <p>
        The dates on this site are the IASB&apos;s dates. In Pakistan, the Companies Act 2017
        empowers the SECP to adopt each IFRS Accounting Standard by notification in the Official
        Gazette, and the SECP and SBP have granted a few exemptions from or deferrals to adopted
        standards.
      </p>
      <p>
        The IFRS Foundation&apos;s profile for Pakistan was last updated on 11 July 2024 and does not
        mention IFRS 18, so check the SECP&apos;s notification for IFRS 18 before relying on these dates.
      </p>
      <Source ids={["pakistan"]} />
    </aside>
  );
}
