# AdamPortfolio

Adam R. Romas's personal portfolio, focused on AI engineering, n8n automation, web development, and practical technology projects.

## Features

- One Showcase destination for the portfolio, with balanced responsive project rows. The former `/projects` route redirects to `/showcase`.
- Responsive desktop and mobile layouts with light and dark themes.
- Japanese-inspired About bento with the same AI introduction as Home, education, credentials, and a practical toolkit.
- Accessibility controls for enlarged text, high contrast, reduced motion, and underlined links.
- Colored tool icons, including Vercel for project deployment.
- Project galleries with back/close controls, zoom, and scroll restoration.
- Consistent Closeby-style overview covers on every project card and opening gallery tab, composed from original screenshots, workflow diagrams, or design artwork.
- Click any gallery image to open a fullscreen viewer with a translucent backdrop, zoom buttons, Ctrl/Cmd + scroll zoom, drag-to-pan, and Fit width. Close with Escape, the close button, or the background to return to the same gallery image.
- HD workflow diagrams and explanations derived from n8n exports.
- FU Media demo video, 5S Plumbing website, restaurant app designs, and pet shop business card.
- Three featured video demos at the top of Showcase: AI Customer Support & Lead Automation, Joblink Tracker, and Appointment Booking Automation. Each uses an uploaded MP4 with a visible poster thumbnail and native playback, volume, seeking, and fullscreen controls. Visitors watch directly in the portfolio; AI support and Joblink also have video tabs in their project galleries.
- Closeby mobile app with its React Native / Expo stack, screenshot gallery, and GitHub source link.
- Resume download and LinkedIn, Facebook, Upwork, and GitHub links.

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Vite prints the local preview URL, normally http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

The build typechecks the app and writes production files to `dist/`. Hosting must route application paths such as `/projects` and `/showcase` to `index.html`.

### Vercel deployment

Use `adam-port/portfolio-template-main` as the Root Directory if deploying the entire workspace, or the repository root if deploying AdamPortfolio directly. Select Vite, build with `npm run build`, and use `dist` as the Output Directory. The included `vercel.json` rewrites application routes to `index.html`, allowing direct visits and refreshes on `/projects` and other React Router pages. Redeploy after uploading or pushing this configuration; existing deployments do not receive local edits automatically.

## Update content

- Profile, introduction, contact details, and social links: `src/data/profile.ts`
- Project thumbnails and galleries: `src/data/portfolio.ts`
- Featured video sources and thumbnails: `src/data/projectDemos.ts`, `public/videos/demos/`, and `public/images/demos/`
- Overview captions and assets: `src/data/projectOverviews.ts` and `public/images/overviews/`. Regenerate the eight matching covers with `node scripts/capture-project-overviews.mjs`; Closeby keeps its original overview.
- 5S Plumbing page captions and gallery: `src/data/plumbing.ts`
- n8n workflow descriptions and captions: `src/data/workflows.ts`
- Images, workflow previews, and resume: `public/`
- Shared preview and card styling: `src/styles/portfolio-ui.css`

The three featured MP4s are web copies of the supplied project recordings, encoded as 1080p H.264 video with AAC audio and fast-start metadata. The original recordings remain unchanged. Players load metadata only when their preview opens; thumbnails load separately. Keep `public/videos/demos/` and `public/images/demos/` in the deployment so playback also works on the published website. FU Media retains its existing YouTube embed.

Generated workflow diagrams and screenshots are included. `node scripts/capture-workflows.mjs "<path-to-updated-workflow.json>"` renders the updated PH WFH workflow; the original Gemini Gmail Assistant export must also exist two directories above the checkout. Diagrams show node labels and connections, not live n8n executions. Raw exports and their credentials are not published.

The featured **AI Customer Support & Lead CRM** keeps its original title and presentation template while featuring the ClearFlow Next.js frontend and the supplied Gemini-only n8n workflow. Its gallery includes actual Dashboard, Leads, Inbox, Reply review, Follow-ups, and Settings captures from the source repository’s isolated fictional workspace, plus workflow overview, support, lead capture, follow-up, dashboard sync, confirmed sending, and full-map diagrams. Live-dashboard and GitHub links are available in the gallery.

Refresh the six pinned demo screenshots with `node scripts/fetch-customer-support.mjs`; source URLs, hashes, and dummy-data provenance are recorded under `public/images/customer-support/`. The production dashboard requires sign-in, so these captures use the repository’s documented mock account and sample customers, rather than accessing real customer records. Render the seven workflow images with `node scripts/capture-customer-support.mjs "<path-to-workflow.json>"`, then refresh just this project’s matching cover with `node scripts/capture-project-overviews.mjs customer-support`. The supplied export has 118 automation nodes and 10 notes (128 total). Only node labels, types, positions, and connections enter public diagrams; account bindings, parameters, prompts, and the private export remain excluded. Screenshots show sample states and diagrams show structure, without claiming measured outcomes or verified live email delivery.

Closeby appears in Projects and Showcase, with a screenshot composition on the homepage. Its seven gallery views include four fresh local browser captures, the repository's original Android map and browser history captures, and an overview composed from real app screens. Each caption identifies its source. Screenshots and pinned source provenance live in `public/images/closeby/`. To refresh, start a local-only Closeby web preview with `EXPO_NO_DOTENV=1`, then run `node scripts/capture-closeby.mjs http://127.0.0.1:8085` from this portfolio. The script uses a fixed test GPS location, blocks cloud account/database requests, and retains the original map/history captures; it needs internet to retrieve those pinned images and Chrome for Playwright. The source link points to [adam-Dev2002/closeby](https://github.com/adam-Dev2002/closeby).

The Joblink gallery features live 4K (3840 x 2160) screenshots of all nine workspace pages: dashboard, job search, news, applications, task board, calendar, links, sheet, and account settings. Run `node scripts/capture-joblink-authenticated.mjs` and sign in interactively to refresh them. Its dedicated browser profile is ignored by Git. `node scripts/capture-joblink.mjs` captures the public desktop and mobile sign-in screens included as additional views; authenticated screenshots are retained separately. The workbook gallery is a rendered excerpt of JOBHACK2026 (1).xlsx, with job metadata and snapshot status counts; it is not a screenshot of the Google Sheets interface. Email addresses, application messages, and draft IDs are excluded from the public excerpt.

The contact form opens the visitor's email application by default. An optional backend can be configured with `VITE_CONTACT_ENDPOINT`.

The 5S Plumbing gallery contains full-page screenshots of its 12 working public marketing pages at 3840 pixels wide. `node scripts/capture-plumbing.mjs` follows the site's public links and captures them; add `--resume` to reuse existing images. The footer's `/heating-and-cooling-adam/` link returned 404 during capture; the gallery uses the working `/heating-and-cooling/` page. Forms are pictured without submitting inquiries.

Joblink's application tracker demonstration includes eight clearly labeled fictional records. `node scripts/demo-joblink-applications.mjs` adds those records to the signed-in account if missing, verifies that they persist, clicks Export CSV, checks the downloaded records, and refreshes the dashboard, tracker, and CSV-preview screenshots. Run it only when adding demo records is intended. Actual downloads remain in the ignored `.preview-tools/joblink-exports/` directory; `docs/exports/joblink-demo-applications.csv` includes only the eight demo records. The CSV screenshot is a rendered preview of the verified download, not a spreadsheet-app screenshot.

## Technology

React, TypeScript, Vite, React Router, CSS, Three.js, GSAP, and Phosphor icons. Browser preview checks use Playwright with Google Chrome.

## Template attribution

Adapted from [BrewedOps Portfolio Template](https://github.com/brewed-ops/portfolio-template). The original license and required copyright notice are retained in `LICENSE`.

## Credits

- Contour background technique inspired by the landonorris.com site by OFF+BRAND. The simplex noise is Ashima Arts / Ian McEwan (MIT).
- Icons: [Phosphor](https://phosphoricons.com) (MIT). Tool logos in `public/icons/` are trademarks of their owners and are included as examples only.
- Font: Poppins (SIL Open Font License).
- Tool brand icons: [Simple Icons](https://simpleicons.org) (CC0). Brand marks remain trademarks of their owners.

## License

[PolyForm Noncommercial 1.0.0](LICENSE), plus one extra permission: you can use it for **your own** portfolio, even if that portfolio promotes your paid services.

What it does not allow without a commercial license: selling or reselling this template, or building portfolio sites for other people for payment. For a commercial license, email brewedops@gmail.com.

Versions up to tag `v1.0.0-mit` (commit d3c05da) were MIT and stay MIT. Everything after that is under the license above.
