export default function UpdatedAt({ date }: { date: string }) {
  return (
    <p className="border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      Updated At {date}
    </p>
  );
}
