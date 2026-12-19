export default function MemoDetailLoading() {
  return (
    <main aria-busy="true">
      <span className="sr-only">メモを読み込んでいます</span>
      <div className="animate-pulse rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
        <div className="h-8 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-4 h-4 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-6 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-2 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </main>
  );
}