import { PORTFOLIO_INTRO } from "@/data/portfolio";
import SectionTitle from "@/components/shared/SectionTitle";
import { Emphasized } from "@/components/sections/resume/ResumeCareer";

export default function PortfolioIntro({ id }: { id?: string }) {
  return (
    <section>
      <SectionTitle id={id}>소개</SectionTitle>
      <h3 className="mb-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{PORTFOLIO_INTRO.headline}</h3>
      <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">{PORTFOLIO_INTRO.lead}</p>
      <ul className="space-y-1.5">
        {PORTFOLIO_INTRO.points.map((point) => (
          <li key={point} className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            <span>
              <Emphasized text={point} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
