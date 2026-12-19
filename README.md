# IFRS 18 Ready

A small practice website to help a finance team in Pakistan prepare for the move from
**IAS 1 *Presentation of Financial Statements*** to **IFRS 18 *Presentation and Disclosure in
Financial Statements***.

> This is a practice site, not professional advice.

## What is on the site

| Page | What it does |
| --- | --- |
| **Home** (`/`) | What IFRS 18 is, and four key facts: when it was issued, the effective date, what it replaces and how it is applied. |
| **What changes** (`/what-changes`) | The five main changes, each in two or three plain sentences. |
| **Your dates** (`/your-dates`) | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** (`/checklist`) | Eight transition tasks you can tick, with a count of tasks done. Ticks are saved only in your own browser. |

There is no database, no sign-in, no secret keys and nothing is sent anywhere.

## Where the facts come from

Every fact on the site has a "Source:" link under it. All sources are IFRS Foundation pages:

1. [IFRS 18 page in the list of standards](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/): issued April 2024, effective date, early application, replaces IAS 1, the two new subtotals, MPMs, aggregation and disaggregation.
2. [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/): effective date and early application.
3. [IFRS 18 Project Summary, April 2024 (PDF)](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf): the categories, banks and insurers, MPM disclosures, grouping and expenses, cash flow changes, retrospective application and interim reports. Page numbers are given on the site. This summary is written by IFRS Foundation staff and says it is not authoritative. The full standard is only available to IFRS Foundation subscribers.
4. [Jurisdiction profile: Pakistan](https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/): how the SECP adopts standards. The profile was last updated on 11 July 2024 and does not mention IFRS 18.

The web addresses are kept in one file, `lib/sources.ts`.

## How to run it on your computer

You need [Node.js](https://nodejs.org) (the "LTS" version is fine) installed once.

1. Open a terminal (in GitHub Desktop: **Repository → Open in Command Prompt**, or open
   PowerShell in this folder).
2. Install the building blocks (only needed the first time, or after they change):

   ```powershell
   npm install
   ```

3. Start the site:

   ```powershell
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks the code for common mistakes. |
| `npm run build` | Builds the finished site, the same way Vercel will. If this passes, Vercel should be able to publish it. |
| `npm start` | Runs the built site (after `npm run build`). |

## How to change the colours

All colours are in **one place**: the `:root { ... }` block at the top of
[`app/globals.css`](app/globals.css). Each colour has a plain name:

| Name | Used for | Starting colour |
| --- | --- | --- |
| `--brand` | Header, headings, buttons, links | deep blue `#1d4170` |
| `--brand-dark` | Footer, hover, focus outline | navy `#12294a` |
| `--brand-tint` | Light background of notes and ticked tasks | pale blue `#edf3fa` |
| `--accent` | Gold line under the page you are on in the menu; "Skip to main content" link | warm gold `#f0b429` |
| `--background` | Page background | white `#ffffff` |
| `--text` | Normal text | near-black `#1f2328` |
| `--text-muted` | Smaller text such as "Source:" lines | dark grey `#4a5462` |
| `--border` | Thin lines around boxes | light grey-blue `#c3cedc` |
| `--on-brand` | Text that sits on the main colour | white `#ffffff` |

To change the theme, replace a colour code (for example change `#14532d` to `#1e3a8a` for dark
blue), save the file, and the whole site updates. No other file contains a colour. Keep dark
text on light backgrounds (and light text on dark ones) so the site stays readable on a phone.

## Where things are

| File | What is in it |
| --- | --- |
| `app/globals.css` | All colours and all styling. |
| `app/layout.tsx` | The frame around every page (header and footer). |
| `app/page.tsx` | Home page. |
| `app/what-changes/page.tsx` | What changes page (edit the wording of the five changes here). |
| `app/your-dates/page.tsx` | Your dates page. |
| `app/checklist/page.tsx` | Checklist page. |
| `components/Checklist.tsx` | The eight checklist tasks and how ticks are saved. |
| `components/DatesCalculator.tsx` | The month picker on the Your dates page. |
| `lib/ifrs18-dates.ts` | How the first IFRS 18 year and comparative year are worked out. |
| `components/SiteHeader.tsx`, `components/SiteFooter.tsx` | Header menu and footer text. |
| `lib/sources.ts` | The IFRS Foundation web addresses. |
| `lib/pages.ts` | The list of the four pages, used by the header menu, footer menu and Back/Next buttons. |
| `components/PageNav.tsx` | The Back and Next buttons at the bottom of each page. |
| `AGENTS.md` | Notes for AI coding assistants. Next.js re-creates this file when you run `npm run dev`. You can leave it alone. |

## Publishing on Vercel

1. Commit and push your changes with GitHub Desktop.
2. In Vercel, choose **Add New → Project**, import this GitHub repository and keep the default
   settings (Vercel recognises Next.js). No environment variables are needed.
3. Each later push to `main` publishes a new version automatically.

## Privacy note

- Checklist ticks are stored in the browser's own storage (`localStorage`) on the device you use.
  They are never sent to a server, and clearing your browser data removes them.
- The site downloads no outside fonts and has no analytics.
- Next.js itself sends anonymous usage statistics from your computer to its makers when you run
  `npm run dev` or `npm run build`. This contains no site content. To switch it off on your
  computer, run once:

  ```powershell
  npx next telemetry disable
  ```
