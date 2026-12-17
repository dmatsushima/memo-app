export default function MemoListSkeleton() {
  return (
    <div aria-busy="true" className="space-y-3">
      <span className="sr-only">メモを読み込んでいます</span>
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="animate-pulse rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
        >
          <div className="h-5 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-3 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-2 h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      ))}
    </div>
  );
}