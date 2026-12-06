import type { Project } from "@/data/projects";

/** The same evidence summary appears on cards and in the full case study. */
export function ProjectEvidence({ project, isAr = false, compact = false }: { project: Project; isAr?: boolean; compact?: boolean }) {
  const evidence = project.evidence;
  if (!evidence) return null;
  const copy = isAr ? evidence.ar : evidence;
  const artifacts = compact ? evidence.artifacts.slice(0, 2) : evidence.artifacts;
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
      <dl className="space-y-3">
        {[
          [isAr ? "قرار التنفيذ" : "Implementation decision", copy.decision],
          [isAr ? "ما يوضحه العمل" : "What the work demonstrates", copy.result],
          [isAr ? "حدود الدليل" : "Evidence limits", copy.limit],
        ].filter((_, index) => !compact || index !== 0).map(([label, value]) => (
          <div key={label}>
            <dt className="font-semibold text-slate-900 dark:text-white">{label}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={isAr ? "مصادر المشروع" : "Project artifacts"}>
        {artifacts.map((artifact) => (
          <li key={artifact.path}>
            <a className="text-sky-700 dark:text-sky-300 underline underline-offset-4 break-words" href={`${project.githubUrl}/blob/${evidence.revision}/${artifact.path.split("/").map(encodeURIComponent).join("/")}`} target="_blank" rel="noopener noreferrer">
              {isAr ? artifact.labelAr : artifact.label}<span className="sr-only">{isAr ? " (يفتح في علامة تبويب جديدة)" : " (opens in a new tab)"}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
