# Portfolio project selection

Reviewed on December 5, 2026 against the public repositories owned by `HossamAhmedSoft`.

**Later user revision, December 5, 2026:** The user requested removal of the Employee API and Library projects. The current portfolio contains six projects and three selected highlights. The eight-project review below records the earlier curation phase. See `branding-skills-and-projects-review.md` for the current scope and checks.

## Scope and acceptance criteria

- Curate the portfolio, with no writes to GitHub or the source projects.
- Keep all eight case studies, their route IDs, screenshots, private-repository handling, search, categories, and modal actions.
- Present four selected projects first and explain the engineering strength of each.
- Correct contradicted stack, feature, testing, and readiness claims in those four projects, in English and Arabic.
- Preserve Obsidian styling and unrelated portfolio data, application logic, dependencies, and configuration.

## Selection

The public repository listing contained 22 repositories. The seven substantial public projects already represented in the portfolio were inspected through repository metadata, README files, and selected implementation, manifest, or test sources. The private library project was retained without attempting access. Small exercises, duplicate prototype archives, the profile repository, and the portfolio itself do not add stronger evidence than the selected projects.

This is an editorial ranking for a backend/full-stack portfolio, based on implemented scope, relevance, inspectable source, and documentation. It is not a security certification or a popularity ranking.

| Order | Project | Reason |
| --- | --- | --- |
| 1 | GDG Operations & Member Performance Platform | Broad operational application with member records, points, reports, reminders, bilingual screens, database sources, and verification sources. |
| 2 | Employee & Department Management API | Focused Java backend with controllers, validation, service/repository boundaries, authentication, and relational models. |
| 3 | MDBoutique Retail Platform & PWA | Commerce interface with catalog/cart/checkout/admin scope, web manifest, service worker, and database integration sources. |
| 4 | Classical Cryptography Toolkit | Algorithm modules separated from GUI/CLI presentation, bilingual processing, and inspectable automated tests. |

Troy FireBot, Student Information System CLI, the Java desktop cryptography suite, and the private library system remain in the collection after the selected projects. Their existing records were preserved.

## Verified corrections

### Employee API

Reviewed revision: `0257e1452ae9d0399bbcd17942a58a6a1fc477c5`.

- `pom.xml` declares Spring Boot 4.0.3 and Java 21. The previous portfolio said Spring Boot 3.
- A Spring Security major version is not asserted from an outdated README.
- The public test tree contains one context-load test, rather than comprehensive unit and integration tests.
- Leave-request implementation supports creation/listing and an initial PENDING state; approval history and pagination are not established by the inspected code.
- JWT and BCrypt code exists, but this does not establish complete endpoint authorization or production readiness.

Sources: [manifest](https://github.com/HossamAhmedSoft/employee-management-api/blob/0257e1452ae9d0399bbcd17942a58a6a1fc477c5/pom.xml), [leave service](https://github.com/HossamAhmedSoft/employee-management-api/blob/0257e1452ae9d0399bbcd17942a58a6a1fc477c5/src/main/java/com/TroyBackEnd/employee_managment/Service/LeaveRequestServiceImpl.java), [test](https://github.com/HossamAhmedSoft/employee-management-api/blob/0257e1452ae9d0399bbcd17942a58a6a1fc477c5/src/test/java/com/TroyBackEnd/employee_managment/EmployeeManagmentApplicationTests.java).

### HR platform

Reviewed revision: `99335c2f5e8200ef11dcb8c0183625bd645a100c`.

- `package.json` declares Next.js 16.4.0 and React 19.3.0, rather than the portfolio's Next.js 14 or the repository description's Next.js 15.
- Database integration coexists with an internal/local-storage fallback.
- Reports offer CSV/JSON downloads and browser print / Save as PDF. A separate PDF-generation engine, virtualized scrolling, and server-side report pagination were not substantiated.
- RLS migration definitions and test sources exist; this review does not establish which policies are applied to a deployed database.
- The repository records earlier checks in `docs/TEST_RESULTS.md`. Those checks were not rerun for this review.

Sources: [manifest](https://github.com/HossamAhmedSoft/hr-management-platform/blob/99335c2f5e8200ef11dcb8c0183625bd645a100c/package.json), [reports](https://github.com/HossamAhmedSoft/hr-management-platform/blob/99335c2f5e8200ef11dcb8c0183625bd645a100c/src/app/%5Blocale%5D/reports/page.tsx), [database service](https://github.com/HossamAhmedSoft/hr-management-platform/blob/99335c2f5e8200ef11dcb8c0183625bd645a100c/src/lib/db-service.ts), [recorded checks](https://github.com/HossamAhmedSoft/hr-management-platform/blob/99335c2f5e8200ef11dcb8c0183625bd645a100c/docs/TEST_RESULTS.md).

### MDBoutique

Reviewed revision: `eb4e1d4810596270be59395c845b3d3600be00cb`.

- `sw.js` implements network-first fetching with cached fallback, contradicting the previous cache-first claim.
- Storefront, checkout/admin pages, and Supabase schema sources exist.
- The SQL policy definitions in `supabase/full-schema.sql` and `supabase_tables.sql` differ. Deployment configuration and access rules require reconciliation.
- No automated test suite was found in the reviewed tree. Production payment processing, exhaustive sanitization, and measured sub-second performance are not claimed.

Sources: [service worker](https://github.com/HossamAhmedSoft/mdboutique-ecommerce-pwa/blob/eb4e1d4810596270be59395c845b3d3600be00cb/sw.js), [scoped schema](https://github.com/HossamAhmedSoft/mdboutique-ecommerce-pwa/blob/eb4e1d4810596270be59395c845b3d3600be00cb/supabase/full-schema.sql), [alternate schema](https://github.com/HossamAhmedSoft/mdboutique-ecommerce-pwa/blob/eb4e1d4810596270be59395c845b3d3600be00cb/supabase_tables.sql).

### Python cryptography toolkit

- The source uses `unittest`, not Pytest.
- `tests/test_caesar.py`, `tests/test_vigenere.py`, and `tests/test_rail_fence.py` define 26, 20, and 23 test methods respectively: 69 core methods.
- `tests/test_multilang.py` defines 24 additional methods.
- `tests/run_tests.py` explicitly loads the three core modules; it does not load the multilingual module.
- The README records an earlier 69-test run. Source-method counts are not a claim of a new successful execution or a performance measurement.
- Algorithm code resides in `ciphers/`, with the GUI in `gui/` and the CLI in `cli.py`.

Sources: [test runner](https://github.com/HossamAhmedSoft/classical-cryptography-toolkit/blob/main/tests/run_tests.py), [core tests](https://github.com/HossamAhmedSoft/classical-cryptography-toolkit/tree/main/tests), [CLI](https://github.com/HossamAhmedSoft/classical-cryptography-toolkit/blob/main/cli.py).

## Advertised demo checks

Read-only HTTP requests on December 5, 2026 returned 404 for all three advertised URLs:

- `https://hr-management-platform-eta.vercel.app/`
- `https://hr-platform-cyan.vercel.app/`
- `https://kabtinbandar.github.io/mdboutique-ecommerce-pwa/`

No `liveUrl` was added to those records. No deployment or GitHub modification was attempted.

## Verification boundaries

Remote project code was read, not executed. Source tests and historical test reports are distinguished from portfolio checks executed locally. Browser access was denied earlier in this session; no alternate browser route was used. The portfolio's request-system test command is excluded because it has persistence and notification side effects.

## Completed local checks

- **PASS:** Data-module TypeScript compilation for `projects.ts` and `translations.ts`.
- **PASS:** Focused ESLint on both data files, `ProjectsShowcase.tsx`, `ProjectModal.tsx`, and both project page files: zero errors, three existing warnings, no new findings against the captured baseline.
- **PASS:** Temporary assertion script verified eight unique original IDs, selected order and bilingual highlight metadata, all eight thumbnail files, the private-library flag, populated case-study fields, and both project-copy locales.
- **PASS:** The four supporting project records match the original source exactly. Eight captured SHA-256 hashes confirm the Obsidian styles, Hero, FireBot, navigation, footer, and dependency manifests were unchanged in this task.
- **PASS:** Final `npm run build` returned exit code 0, including TypeScript checking and 26 generated pages. The initial attempt stopped at the existing security-upgrade reminder; the retry continued with the warning. This does not resolve the reported Next.js vulnerability.
- **PASS:** Ten local HTTP checks covered the homepage, project directory, and all eight dedicated case-study routes. Both collection pages rendered all eight cards in the selected-first order. After the final translation changes, both collection pages were rechecked successfully for the updated heading and eight cards.
- **PASS:** Scoped diff review and `git diff --check`; independent read-only QA found no material regression.
- **NOT TESTED:** Rendered browser layout, filter/reset interactions, keyboard behavior, remote project builds/tests, and deployed authorization or database policies.

Changed application paths: `src/data/projects.ts`, `src/data/translations.ts`, `src/components/ProjectsShowcase.tsx`, `src/components/ProjectModal.tsx`, and `src/app/projects/page.tsx`. This document records the source evidence. No dependency upgrade, commit, push, or deployment was performed.
