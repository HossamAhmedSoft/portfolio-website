# Obsidian motion review

Implemented locally on December 5, 2026.

## Intent and boundaries

Add a coordinated, polished motion treatment to the existing Obsidian portfolio, retaining every content item, bilingual explanation, native disclosure, existing user change, integration, and route. The comparison base is the snapshot taken immediately before this motion phase, not the accumulated repository diff.

Three existing source files changed, and two source files were added. No dependencies, application data, providers, APIs, configuration, fonts, page geometry, or CV print rules changed. The root layout mounts a client component beside its existing children; it adds no wrapper or visible markup.

## Implemented treatment

- **Opening sequence:** The profile, name, headline, summary, actions, and pillars settle into place in a short stagger. Essential identity and action content remains fully opaque throughout. Focusing the hero actions settles their entrance immediately.
- **Sculpture assembly:** Six semantic SVG groups provide a finite assembly sequence for the base, core, middle, upper plate, and two sets of guides. Original geometry, gradients, filters, per-shape opacity, and drawing order remain intact. The groups settle within approximately 1.9 seconds; no decorative loop was added.
- **Scroll reveals:** An explicit allowlist of public portfolio headers and cards receives a single opacity/translation entrance per element instance. Stagger is capped at 165ms per visible batch. Content is visible in the base HTML/CSS, including when JavaScript or animation APIs are unavailable.
- **Card and link feedback:** Fine-pointer hover gives cards a small lift, project images one coordinated zoom, and navigation/footer links a directional underline. Buttons have separate hover and pressed feedback. Expanded card disclosures keep their card anchored.
- **Disclosures and overlays:** Screen-only entrance rules refine the existing native detail panels, mobile drawer, backdrop, and dialog presentation. Existing dismissal, focus management, and print implementation were retained. Keyboard-visible dialog focus settles its entrance.
- **Motion preferences:** CSS entrances require the no-preference setting. The controller also listens for reduced-motion changes and cancels its owned effects. Hover-only movement is limited to fine pointers. The hero status indicator is static rather than continuously pulsing.

## Lifecycle and interaction safeguards

`PortfolioMotion` uses an intersection observer and a child-list mutation observer, with no continuous scroll handler, pointer tracking, timer loop, or application-state rerender. Newly inserted route/card subtrees are discovered; removed targets are released. Nested reveal targets, disclosure interiors, dialogs, hidden ancestors, and service-request workflow interiors are excluded.

Pending and newly inserted cards settle immediately while their gallery's filter controls hold focus. Focus entering an animated card cancels that card's effect. Reduced motion, hidden tabs, printing, and cleanup release owned animations and observers as appropriate. Only animations created by this controller are canceled.

## Changed files

- `src/app/layout.tsx`: import and mount the null-rendering controller.
- `src/app/globals.css`: import the motion stylesheet.
- `src/components/ObsidianSculpture.tsx`: add semantic animation groups.
- `src/app/obsidian-motion.css`: new screen-only motion and interaction rules.
- `src/components/PortfolioMotion.tsx`: new progressive motion controller.

## Verification

| Status | Check | Evidence |
| --- | --- | --- |
| PASS | Final TypeScript | `npx.cmd tsc --noEmit --pretty false`, exit 0 after both review corrections. |
| PASS | Final focused lint | Controller, sculpture, and layout: zero errors and zero warnings. |
| FAIL — existing findings | Full source lint | Five errors and 47 warnings, with no new normalized diagnostic keys against the previous phase's evidence. The final controller corrections also passed focused lint. |
| PASS | Final build | `npm.cmd run build`, exit 0, generating 25 pages after both review corrections. The initial attempt stopped after page generation with the existing security reminder. |
| PASS | HTTP source checks | Seven pages returned 200: home, projects, services, about, contact, StudentCare, and request status. No service API, customer lookup, or form submission was invoked. |
| PASS | Content checks | Home markup retains seven projects, 45 skills, six AI capabilities, five named tools, and ten workflow stages. All seven implementation labels, StudentCare scope, and team attribution remain. |
| PASS | Delivered motion rules | Response HTML includes all six sculpture groups. Served CSS contains opening, sculpture, detail, dialog, and backdrop keyframes, the reduced-motion guard, and the hover/pressed correction. This does not establish playback. |
| PASS | Scoped preservation | Hash comparison found exactly the three intended existing source edits and two intended additions. Data, providers, APIs, manifests, and configuration match the phase snapshot. CV print CSS is unchanged. |
| PASS | SVG preservation | Removing only the new grouping tags yields the same original sculpture source after whitespace normalization. |
| PASS | Diff checks | Parent inspected the scoped existing-file diffs, read both new source files, and ran `git diff --check`. |
| PASS — source review | Independent review | Two minor findings were corrected: retained pending cards bypassed the filter exemption, and hover overrode pressed feedback. The reviewer confirmed both resolved in source, with no newly confirmed issue in those fixes. |
| BLOCKED | Browser access | The earlier browser denial was respected. No browser retry or alternative renderer was used. |
| NOT TESTED | Visual and runtime behavior | Animation playback, mobile/tablet/desktop appearance, touch, keyboard journeys, live preference changes, RTL, zoom, actual frame rate, lower-powered devices, and printing. Source/HTTP checks are not device verification. |
| NOT TESTED | Service-system suite | The existing suite can persist requests and send notifications; it was not run for this visual change. |

## Existing limits

The installed framework still reports a known security vulnerability and recommends an upgrade. The successful build retry does not fix it. Existing status-API `NEXT_PRERENDER_INTERRUPTED` logging and full-source lint findings remain. No dependency upgrade or security-setting change was included.

Installed framework documentation for client-component boundaries and CSS was read before implementation. Native animation/intersection/preference APIs were checked against MDN documentation through Context7. No animation library was added.

Evidence is retained in `C:\Users\Hossam Ahmed\AppData\Local\Temp\opencode\portfolio-motion-20261205\`, including the phase snapshot, lint and TypeScript results, both build logs/statuses, served-source checks, and preservation results. All changes remain local and uncommitted; no push or deployment was performed.
