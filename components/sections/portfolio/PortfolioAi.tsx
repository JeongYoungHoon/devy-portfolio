import { PORTFOLIO_AI, type AiCard } from "@/data/portfolio";
import SectionTitle from "@/components/shared/SectionTitle";
import Figure from "./Figure";

function Card({ card, children }: { card: AiCard; children?: React.ReactNode }) {
  return (
    <div className="h-full rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{card.title}</p>
      <ul className="space-y-1.5">
        {card.lines.map((line) => (
          <li key={line} className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
            {line}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

export default function PortfolioAi({ id }: { id?: string }) {
  const { sessions } = PORTFOLIO_AI;
  return (
    <section>
      <SectionTitle id={id}>AI 활용 방식</SectionTitle>
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{PORTFOLIO_AI.title}</h3>
      <div className="space-y-3">
        <Card card={sessions}>
          <Figure {...sessions.figure} className="w-full sm:w-[60%]" />
        </Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {PORTFOLIO_AI.pair.map((card) => (
            <Card key={card.title} card={card} />
          ))}
        </div>
        {PORTFOLIO_AI.rest.map((card) => (
          <Card key={card.title} card={card} />
        ))}
      </div>
    </section>
  );
}
