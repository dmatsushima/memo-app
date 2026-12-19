import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/DeleteButton";
import PinButton from "@/components/PinButton";
import { excerpt, formatDateTime } from "@/lib/format";
import { getMemoById, getMemoIds } from "@/lib/memos";

// Next.js 15 以降、params は Promise。await してから使う
type Params = Promise<{ id: string }>;

// ビルド時に初期メモの詳細ページを事前生成する
export async function generateStaticParams(): Promise<Array<{ id: string }>> {
  const ids = await getMemoIds();
  return ids.map((id) => ({ id }));
}

// メモごとにタイトルと説明を変える（ブラウザのタブ・検索結果・OGP の入口）
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  "use cache";
  const { id } = await params;
  const memo = await getMemoById(id);
  if (!memo) return { title: "メモが見つかりません" };
  return {
    title: memo.title,
    description: excerpt(memo.body, 120),
  };
}

export default async function MemoDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const memo = await getMemoById(id);

  // 存在しない ID は例外ではなく notFound() で 404 にする
  if (!memo) {
    notFound();
  }

  return (
    <main>
      <Link href="/memos" className="text-sm text-zinc-600 hover:underline dark:text-zinc-400">
        ← 一覧に戻る
      </Link>

      <article className="mt-4 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-bold leading-snug">{memo.title}</h1>
          <PinButton memoId={memo.id} pinned={memo.pinned} />
        </div>

        <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
          <div className="flex gap-1">
            <dt>作成</dt>
            <dd>
              <time dateTime={memo.createdAt}>{formatDateTime(memo.createdAt)}</time>
            </dd>
          </div>
          <div className="flex gap-1">
            <dt>更新</dt>
            <dd>
              <time dateTime={memo.updatedAt}>{formatDateTime(memo.updatedAt)}</time>
            </dd>
          </div>
        </dl>

        {memo.tags.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="タグ">
            {memo.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/memos?tag=${encodeURIComponent(tag)}` as Route}
                  className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {/* whitespace-pre-wrap: 入力した改行をそのまま表示する */}
        <p className="mt-5 whitespace-pre-wrap leading-relaxed">{memo.body}</p>
      </article>

      <div className="mt-4 flex gap-3">
        <Link
          href={`/memos/${memo.id}/edit`}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          編集する
        </Link>
        <DeleteButton memoId={memo.id} />
      </div>
    </main>
  );
}