import { PORTFOLIO_CASES, type PortfolioCase } from "@/data/portfolio";
import SectionTitle from "@/components/shared/SectionTitle";
import Figure from "./Figure";

const ROWS: { label: string; key: "problem" | "decision" | "result" }[] = [
  { label: "문제", key: "problem" },
  { label: "판단", key: "decision" },
  { label: "결과", key: "result" },
];

function CaseCard({ item }: { item: PortfolioCase }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {item.title} <span className="font-normal text-zinc-500 dark:text-zinc-400">{item.company}</span>
      </p>
      <dl className="grid grid-cols-[2.5rem_1fr] gap-x-2 gap-y-1 text-sm leading-relaxed">
        {ROWS.map((row) => (
          <div key={row.key} className="contents">
            <dt className="font-semibold text-zinc-500 dark:text-zinc-400">{row.label}</dt>
            <dd className="text-zinc-600 dark:text-zinc-400">{item[row.key]}</dd>
          </div>
        ))}
      </dl>
      {item.figure && <Figure {...item.figure} className="w-full sm:w-[88%]" />}
    </div>
  );
}

export default function PortfolioCases({ id }: { id?: string }) {
  return (
    <section>
      <SectionTitle id={id}>대표 사례</SectionTitle>
      <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{PORTFOLIO_CASES.title}</h3>
      <div className="space-y-3">
        {PORTFOLIO_CASES.cases.map((item) => (
          <CaseCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
