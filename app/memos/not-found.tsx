import Link from "next/link";

/** notFound() が呼ばれた時の表示（404）。エラーではなく「存在しない」の正常な分岐。 */
export default function MemosNotFound() {
  return (
    <main className="py-10 text-center">
      <h1 className="text-xl font-bold">メモが見つかりませんでした</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        削除されたか、URL が間違っている可能性があります
      </p>
      <Link
        href="/memos"
        className="mt-4 inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
      >
        一覧に戻る
      </Link>
    </main>
  );
}