import { COMPANIES, type WorkCard } from "@/data/experience";
import SectionTitle from "@/components/shared/SectionTitle";

function Card({ card }: { card: WorkCard }) {
  return (
    <div className="h-full rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      {card.title && <p className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{card.title}</p>}
      <ul className="space-y-1">
        {card.bullets.map((b) => (
          <li key={b} className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

// "Development Lead · AWS, PHP · 2020.01~2021.10" → 앞부분만 굵게
function SectionLabel({ section }: { section: string }) {
  const [head, ...rest] = section.split(" · ");
  return (
    <p className="mb-2 break-after-avoid text-sm font-semibold text-zinc-900 dark:text-zinc-100">
      {head}
      {rest.length > 0 && (
        <span className="font-normal text-zinc-500 dark:text-zinc-400"> · {rest.join(" · ")}</span>
      )}
    </p>
  );
}

// 같은 section 끼리 묶어 2열로 놓고, 홀수 개면 마지막 카드를 한 줄 전체로 둔다(원본 배치)
export function CardGrid({ cards }: { cards: WorkCard[] }) {
  const groups: { section?: string; cards: WorkCard[] }[] = [];
  for (const card of cards) {
    const last = groups[groups.length - 1];
    if (last && last.section === card.section) last.cards.push(card);
    else groups.push({ section: card.section, cards: [card] });
  }

  return (
    <div className="space-y-4">
      {groups.map((group, gi) => (
        <div key={`${group.section ?? ""}-${gi}`}>
          {group.section && <SectionLabel section={group.section} />}
          <div className="grid gap-3 sm:grid-cols-2">
            {group.cards.map((card, i) => {
              const full = group.cards.length % 2 === 1 && i === group.cards.length - 1;
              return (
                <div key={`${card.title ?? ""}-${i}`} className={full ? "sm:col-span-2" : undefined}>
                  <Card card={card} />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ExperienceSection({ id }: { id?: string }) {
  return (
    <section>
      <SectionTitle id={id}>경력별 상세</SectionTitle>
      <div className="space-y-10">
        {COMPANIES.map((company) => (
          <div key={company.company}>
            <h3 className="mb-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">{company.company}</h3>
            <div className="space-y-8">
              {company.projects.map((project) => (
                <div key={project.name ?? project.period}>
                  <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {project.name && (
                      <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{project.name}</h4>
                    )}
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {[project.period, project.role].filter(Boolean).join(" · ")}
                    </span>
                  </div>
                  {project.stack && (
                    <p className="mb-3 rounded-lg bg-zinc-100 px-3 py-2 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                      {project.stack}
                    </p>
                  )}
                  <CardGrid cards={project.cards} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
