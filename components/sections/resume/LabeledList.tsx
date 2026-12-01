import type { LabeledLine } from "@/data/overview";
import SectionTitle from "@/components/shared/SectionTitle";

// "굵은 라벨: 설명" 줄로 된 이력서 섹션 (AI 활용 방식, 일하는 방식)
export default function LabeledList({ id, title, lines }: { id?: string; title: string; lines: LabeledLine[] }) {
  return (
    <section>
      <SectionTitle id={id}>{title}</SectionTitle>
      <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <ul className="space-y-1.5">
          {lines.map((line) => (
            <li key={line.label} className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span>
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{line.label}</strong>
                {": "}
                {line.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
