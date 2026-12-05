# Logo, skills, and requested project removals

Completed locally on December 5, 2026.

**Later addition, December 5, 2026:** StudentCare was added at the user's request. The portfolio now contains seven projects with the same three selected highlights. The six-project scope below records the preceding phase; see `student-care-portfolio-review.md` for the addition and current verification results.

## Delivered scope

- Replaced the displayed raster emblem with a shared geometric HA SVG in the navbar and footer. Existing links, navigation handlers, contact actions, and theme controls remain in place.
- Expanded the skills data from 34 to 45 entries across the same seven categories. Original levels are preserved; two names were corrected to remove an unsupported framework version and incorrect Pytest attribution.
- Added six bilingual practical AI capabilities with descriptions and applications: context engineering, task planning and agent coordination, codebase reasoning, testing/debugging, human review, and evidence/safety boundaries.
- Preserved the three existing AI tools, six prompt pillars, and ten workflow stages. Corrected stale testing copy in both languages and in the related About and service text.
- Applied the user's subsequent instruction to remove Employee and Library projects. Removed their records, service references, Employee CV block, and bilingual Employee AI case study. Existing technical skills remain listed without those project names.
- The current collection has six projects, with selected order GDG, MDBoutique, and Classical Cryptography. Empty project categories are hidden. Remaining project records are unchanged except for compacted highlight ranks.

## Changed application paths

- `src/components/BrandMark.tsx` — new shared SVG.
- `src/components/Navbar.tsx` and `src/components/Footer.tsx` — shared logo consumers.
- `src/data/skills.ts` — expanded and corrected skill evidence.
- `src/data/ai-capabilities.ts` — new bilingual capability data.
- `src/components/SkillsMatrix.tsx` — dynamic counts and wrapping.
- `src/components/AIEngineeringSection.tsx` — capability presentation before existing tools.
- `src/app/obsidian-sections.css` — targeted capability and skills-summary styles.
- `src/data/translations.ts` — relevant subtitles, testing terminology, and removal of the Employee case study in both languages.
- `src/components/AboutSection.tsx` — corrected testing evidence sentence.
- `src/data/services.ts` — corrected test label and removed project references.
- `src/data/projects.ts` — removed two requested records and compacted highlight ranks.
- `src/components/ProjectsShowcase.tsx` — hide categories with no remaining projects.
- `src/components/CVModal.tsx` — removed the Employee project block.

The earlier curation report is annotated as historical. Existing unrelated work, dependency manifests, language-provider behavior, assets, and GitHub repositories were preserved. No commit, push, deployment, or dependency upgrade was performed.

## Executed checks

- **PASS:** Targeted TypeScript compilation of the five affected data modules.
- **PASS:** Focused ESLint across 13 affected TypeScript/TSX files: zero errors and 17 warnings. The eight-file logo/skills group has no new findings against its captured baseline; the related About/services comparison also has no new findings.
- **PASS:** Temporary retention assertions confirm all 34 original skills and levels, 45 total skills, seven categories, six bilingual AI capabilities, three bilingual AI case studies, and ten workflow stages per language.
- **PASS:** Before/after data comparison confirms the six retained project records are identical apart from authorized highlight-rank changes. All six thumbnails exist and every remaining service-project reference resolves.
- **PASS:** Seven captured file hashes confirm unchanged global styling/print rules, Hero, FireBot, ProjectModal, language provider, and dependency manifests.
- **PASS:** Final `npm.cmd run build` returned exit code 0 after retrying the existing upgrade reminder; TypeScript checking completed and 24 pages were generated. Earlier attempts exited 1 at `SecurityFatalError` after compilation. The security warning remains unresolved.
- **PASS:** HTTP checks returned 200 for 11 current pages: home, projects, about, services, contact, and all six project details. Both collection pages render six cards in the expected order. Home renders 45 skills and six AI capabilities; the shared logo appears twice on every checked page.
- **PASS:** Both removed project detail URLs return 404. The sitemap contains all six retained projects and neither removed project.
- **PASS:** Scoped diff inspection and `git diff --check`. Read-only QA found no material issues after two residual copy inconsistencies were corrected.

## Remaining limitations

- **NOT TESTED:** Rendered desktop/mobile layout, computed contrast, RTL interaction, keyboard flows, and actual CV print output. Browser access was denied earlier; no alternate browser route was used.
- **NOT TESTED:** Full service-system `npm test`, which can persist requests, alter admin state, or send notifications.
- The installed Next.js version still reports a known security vulnerability. Successful retry is a build result, not a security fix; a separate dependency update is recommended.
- Existing status-API prerender interruption logs remain during the successful build. Unrelated lockfile and lint baseline issues were not changed.
