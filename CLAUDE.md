@AGENTS.md

# IFRS 18 Ready — project notes for Claude

A small Next.js 16 + TypeScript practice site that helps a finance team in Pakistan prepare for
the move from IAS 1 to IFRS 18. The owner is a chartered accountant with no coding background.

## Ground rules

- **Facts:** use only IFRS Foundation pages (ifrs.org) on IFRS 18, and show a `<Source>` line
  under every fact. Source URLs live in `lib/sources.ts`; cite Project Summary PDF page numbers.
- **Colours:** every colour is a CSS variable in the `:root` block of `app/globals.css`
  (`--brand`, `--brand-dark`, `--brand-tint`, `--background`, `--text`, `--text-muted`,
  `--border`, `--on-brand`). Never put a colour code anywhere else; use `var(--…)`.
- **Privacy:** no database, sign-in, `.env` files, analytics, outside fonts or network calls.
  Checklist ticks stay in the browser's `localStorage` (`components/Checklist.tsx`).
- **Code style:** plain, readable code with short comments a non-programmer can follow.
- **Git:** do not commit or push. The owner commits with GitHub Desktop and deploys on Vercel.

## Commands

- `npm run dev`: run the site at http://localhost:3000
- `npm run lint`: must pass
- `npm run build`: must pass before any change is called done

## Where things are

- Pages: `app/page.tsx`, `app/what-changes/`, `app/your-dates/`, `app/checklist/`
- Shared parts: `components/` (header, footer, sources, Pakistan note, dates picker, checklist)
- Date logic: `lib/ifrs18-dates.ts` (first year = first period starting on or after 1 January 2027)
