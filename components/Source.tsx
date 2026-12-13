import { SOURCES, type SourceId } from "@/lib/sources";

// Shows a small "Source:" line under a fact, linking to the IFRS Foundation page.
// Use it like:  <Source ids={["summary"]} pages="p. 15" />
//   ids   = which page(s) in lib/sources.ts the fact comes from
//   pages = optional page numbers, used for the PDF summary
export default function Source({ ids, pages }: { ids: SourceId[]; pages?: string }) {
  return (
    <p className="source">
      Source:{" "}
      {ids.map((id, index) => (
        <span key={id}>
          {index > 0 && "; "}
          <a href={SOURCES[id].url} target="_blank" rel="noopener noreferrer">
            {SOURCES[id].title}
          </a>
          {id === "summary" && pages ? `, ${pages}` : ""}
        </span>
      ))}
    </p>
  );
}
