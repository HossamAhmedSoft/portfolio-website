# Controls and interaction review

Reviewed locally on December 6, 2026, against `8206910` on `main`.

## Scope and resulting behavior

Improve the existing Obsidian/HA controls and interactions while retaining portfolio content, public routes, contact destinations, and the CV. The working tree also contains preserved concurrent changes to the compact homepage, FireBot preview, and request introduction; this report describes the combined reviewed state, not exclusive authorship of its diff.

- Added a dependency-free native `Button` and link-class helper. Principal actions share border geometry, wrapping, focus, hover, active, disabled, and loading presentation. Default controls have a 48px minimum height; compact and icon controls retain 44px targets.
- Applied the controls across navigation, hero, project and service actions, contact, footer, dialogs, certificate filters, and public-page calls to action. Removed competing legacy action styles and corrected primary hover/active specificity.
- Added guarded clipboard operations with success/failure feedback, overlap protection, timer cancellation, and unmount cleanup.
- Added More-menu dismissal and deferred drawer-to-dialog handoff. The command palette connects its combobox, listbox, and active option, clears the active descendant for empty results, and cancels mouse-down focus transfer without suppressing click actions.
- Added focusable skip-link destinations across all public page components, including contact and project details. Final production HTML was checked for all 15 concrete public pages.
- Locked overlapping submission events and pending step navigation. Lost transport, invalid responses, and server errors produce an uncertain-outcome warning; retry requires explicit duplicate-risk acknowledgement and is never automatic. This is client-side protection, not server idempotency or a guarantee against duplicate requests.
- Reconciled primary/add-on service selection. Hidden contextual answers remain in the draft, while submission includes only answers relevant to the primary service. An empty platform selection is shown as “Not specified.”
- Added lookup cancellation/stale-response guards, URL-keyed resets, trimmed reference validation, previous-result clearing, and validation focus.
- Kept three project highlights on the compact homepage and all seven projects, search, filters, and technical disclosures on `/projects`. Full background, education, skills, AI, experience, and certificate sections remain accessible through `/about`; all seven services remain on `/services`.
- Improved small metadata text and scoped muted colors, corrected standalone collection spacing, and retained the existing visual direction.

## Changed paths

New implementation and verification:

- `src/components/ui/Button.tsx`
- `src/hooks/useClipboard.ts`
- `src/lib/serviceRequestDraft.ts`
- `scripts/test-controls.mjs`
- `docs/controls-interactions-review.md`

Updated styling: `src/app/obsidian-design.css`, `src/app/obsidian-motion.css`.

Updated components: `AboutSection`, `CVModal`, `CertificateModal`, `CertificationsGallery`, `CommandPalette`, `ContactSection`, `EducationSection`, `ExperienceSection`, `FireBotCaseStudy`, `Footer`, `Hero`, `Navbar`, `ProjectModal`, `ProjectsShowcase`, `ServiceRequestWorkflow`, and `ServicesSection` under `src/components/`.

Updated page composition or actions: `src/app/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `privacy/page.tsx`, `projects/page.tsx`, `projects/[slug]/page.tsx`, `services/page.tsx`, `services/request/page.tsx`, and `services/request/status/page.tsx` under `src/app/`.

## Executed checks

| Result | Check | Observed evidence |
| --- | --- | --- |
| PASS | `node scripts/test-controls.mjs` | 10 passed, 0 failed. Covers native control props, clipboard concurrency/lifecycle/failures, draft reconciliation, palette handler/ARIA contracts, submission locking, explicit retry acknowledgement, confirmed rejection, uncertain-response variants, and whitespace lookup. |
| PASS | Local ESLint executable over all changed TypeScript/TSX files and the isolated test script | Exit 0, no errors or warnings, after the final source changes. |
| PASS | Local `tsc.cmd --noEmit --pretty false` | Exit 0 after the final production build. |
| PASS | `npm.cmd run build` with a 300000ms allowance | Final build completed compilation, TypeScript, generation of 25 pages, trace collection, and the route summary. The preceding 120000ms attempt timed out during trace collection with exit 143; it was not a successful build. |
| FAIL — existing findings | Local ESLint executable over `src` and `scripts/test-controls.mjs` | 4 errors and 12 warnings; baseline was 5 errors and 44 warnings. No new normalized diagnostic signatures. Errors remain in unchanged `src/app/admin/requests/page.tsx`, `src/components/ThemeProvider.tsx`, and `src/lib/analytics.ts`. |
| PASS | Source/data preservation assertions against `8206910` | 7 projects, 3 highlights, 45 skills, 6 AI capabilities, 5 tools, and 10 workflow stages in each language. Codex and Claude references remain; Employee/Library cards remain removed. |
| PASS | Protected-path and CV comparisons | Datasets, API routes, dependency manifests/lockfile, framework/TypeScript/lint configuration, providers, analytics, global CSS, and modal-accessibility hook are unchanged. The CV from `cv-printable-area` onward is unchanged after line-ending normalization. No tracked files were deleted. |
| PASS | Final production HTML assertions, without a browser | Home has 3 project cards; `/projects` has 7. All 6 about sections, all 6 education highlights, all 7 service links, labelled search/filter markup, and contact destinations are present. All 15 public pages have one focusable main target, a matching skip link, and no duplicate IDs. StudentCare contribution attribution, Project Scope label, and limitations are present. |
| PASS | `git diff --check` and final scoped diff inspection | No whitespace errors; protected paths remain outside the diff. |

The independent read-only QA review found no additional confirmed defects in its inspected controls/workflow scope. Its continuation covered the remaining workflow review/footer, palette mouse-down change, and newest test coverage. It did not independently rerun the final checks above.

The isolated harness mocks hooks, JSX, modal accessibility, clipboard, and transport. Passing it establishes the tested handler/state contracts; it does not establish real React rendering, native focus behavior, or end-to-end accessibility. Full-lint JSON and baseline evidence are in `node_modules/.cache/portfolio-controls-20261206/`. The source-preservation probe initially expected shorthand `isStandalonePage`; accepting the existing equivalent `isStandalonePage={true}` corrected that verifier without changing application code.

## Remaining risks and untested behavior

- OPEN: The installed Next.js build reports a known security vulnerability and recommends upgrading. The final successful build does not resolve that warning. Dependency/security configuration was not changed; address the reported advisory before production deployment.
- OPEN: Build output still includes the existing `NEXT_PRERENDER_INTERRUPTED` status-route diagnostics caused by reading `request.url`; the route is listed as dynamic. No API change or live runtime verification was performed.
- BLOCKED / NOT TESTED: Rendered responsive layouts, clipping, zoom, light/dark and RTL appearance, native keyboard/touch focus journeys, assistive-technology output, animation, and print rendering. The earlier browser denial remains in force; no browser or alternative visual renderer was used.
- NOT TESTED: `npm test`, real service submissions, persisted-request integration, and notifications. Verification used isolated mocked transport and generated HTML only.
- Existing runtime language selection remains English-only; Arabic source content is preserved. No language-switching feature was added.

At review completion, the improvements were local, uncommitted, and unpushed. Any subsequent authorized commit and push are recorded in Git history. No production deployment, external publication, dependency upgrade, provider change, or credential modification was performed as part of this review.
