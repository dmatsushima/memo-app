import type { Metadata } from "next";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import MemoCard from "@/components/MemoCard";
import { env } from "@/lib/env";
import { getMemoStats, getMemos } from "@/lib/memos";

// absolute: layout の template を適用せず、そのままのタイトルにする
export const metadata: Metadata = {
  title: { absolute: env.NEXT_PUBLIC_APP_NAME },
  description: "メモの概要と最近のメモ",
};

/**
 * ホーム（ダッシュボード）。Server Component なので async にして直接取得できる。
 * 取得はキャッシュ済み関数のため、このページは静的シェルとして事前描画される。
 */
export default async function HomePage() {
  // Promise.all: 依存しない取得を並列化し、待ち時間を合計にしない
  const [stats, recentMemos] = await Promise.all([
    getMemoStats(),
    getMemos({ sort: "newest" }),
  ]);
  const recent = recentMemos.slice(0, 3);

  return (
    <main>
      <h1 className="text-2xl font-bold">{env.NEXT_PUBLIC_APP_NAME}</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        メモの作成・検索・タグ絞り込みができる学習用アプリです。
      </p>

      <dl className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-zinc-200 p-4 text-center dark:border-zinc-800">
          <dt className="text-xs text-zinc-500">メモ総数</dt>
          <dd className="mt-1 text-2xl font-bold">{stats.total}</dd>
        </div>
        <div className="rounded-lg border border-zinc-200 p-4 text-center dark:border-zinc-800">
          <dt className="text-xs text-zinc-500">ピン留め</dt>
          <dd className="mt-1 text-2xl font-bold">{stats.pinned}</dd>
        </div>
        <div className="rounded-lg border border-zinc-200 p-4 text-center dark:border-zinc-800">
          <dt className="text-xs text-zinc-500">タグ数</dt>
          <dd className="mt-1 text-2xl font-bold">{stats.tagCount}</dd>
        </div>
      </dl>

      <div className="mt-6 flex gap-3">
        <Link
          href="/memos/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          メモを作成
        </Link>
        <Link
          href="/memos"
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          一覧を見る
        </Link>
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">最近のメモ</h2>
        {recent.length === 0 ? (
          <div className="mt-3">
            <EmptyState
              title="まだメモがありません"
              description="最初のメモを作成しましょう"
            />
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {recent.map((memo) => (
              <MemoCard key={memo.id} memo={memo} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}