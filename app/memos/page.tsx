import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import EmptyState from "@/components/EmptyState";
import MemoCard from "@/components/MemoCard";
import MemoListSkeleton from "@/components/MemoListSkeleton";
import SearchBar from "@/components/SearchBar";
import SortSelect from "@/components/SortSelect";
import TagFilter from "@/components/TagFilter";
import { getAllTags, getMemoStats, getMemos } from "@/lib/memos";
import { parseMemoQuery } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "メモ一覧",
  description: "メモの一覧・検索・タグ絞り込み・並び替え",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function MemosPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">メモ一覧</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            検索・タグ・並び替えは URL に保存されます
          </p>
        </div>
        <Link
          href="/memos/new"
          className="shrink-0 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          新規作成
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {/* useSearchParams を使う Client Component は Suspense 境界で包む */}
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-10 animate-pulse rounded-md bg-zinc-100 dark:bg-zinc-800"
            />
          }
        >
          <SearchBar />
        </Suspense>

        <Suspense fallback={<MemoListSkeleton />}>
          <MemoListSection searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function MemoListSection({ searchParams }: { searchParams: SearchParams }) {
  const query = parseMemoQuery(await searchParams);

  // 互いに依存しない取得は Promise.all で並列化する（逐次 await のウォーターフォール回避）
  const [memos, tags, stats] = await Promise.all([
    getMemos(query),
    getAllTags(),
    getMemoStats(),
  ]);

  const hasFilter = Boolean(query.q || query.tag);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TagFilter tags={tags} activeTag={query.tag} q={query.q} sort={query.sort} />
        <Suspense fallback={null}>
          <SortSelect />
        </Suspense>
      </div>

      {/* 絞り込みが効いているかの診断表示。無言で効いていない事故に気づける */}
      <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
        {hasFilter
          ? `絞り込み中: ${memos.length}件`
          : `全${stats.total}件（ピン留め${stats.pinned}件）`}
      </p>

      {memos.length === 0 ? (
        <EmptyState
          title="メモが見つかりません"
          description={
            hasFilter
              ? "検索条件を変えるか、絞り込みを解除してください"
              : "最初のメモを作成しましょう"
          }
          action={
            hasFilter ? (
              <Link
                href="/memos"
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                絞り込みを解除
              </Link>
            ) : (
              <Link
                href="/memos/new"
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
              >
                メモを作成
              </Link>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {memos.map((memo) => (
            <MemoCard key={memo.id} memo={memo} />
          ))}
        </div>
      )}
    </section>
  );
}
