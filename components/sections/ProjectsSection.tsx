import { PROJECTS, type Project } from "@/data/projects";
import { PERSONAL_COMMON_STACK } from "@/data/portfolio";
import SectionTitle from "@/components/shared/SectionTitle";
import { CardGrid } from "./ExperienceSection";

function StackLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg bg-zinc-100 px-3 py-2 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">{children}</p>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const meta = [project.period, project.description, project.note].filter(Boolean).join(" · ");

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="h-1 w-full" style={{ backgroundColor: project.accent }} />
      <div className="p-5">
        <h3 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">{project.name}</h3>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{meta}</p>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block break-all text-sm text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            {project.link.replace(/^https?:\/\//, "")}
          </a>
        )}
        {project.stack && (
          <div className="mt-3">
            <StackLine>{project.stack}</StackLine>
          </div>
        )}
        <div className="mt-3">
          <CardGrid cards={project.cards} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ id }: { id?: string }) {
  const recent = PROJECTS.filter((p) => p.group === "recent");
  const past = PROJECTS.filter((p) => p.group === "past");

  return (
    <>
      <section>
        <SectionTitle id={id}>개인 프로젝트</SectionTitle>
        <div className="mb-4">
          <StackLine>{PERSONAL_COMMON_STACK}</StackLine>
        </div>
        <div className="space-y-4">
          {recent.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>
      <section>
        <SectionTitle id="past-projects">이전 프로젝트</SectionTitle>
        <div className="space-y-4">
          {past.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
