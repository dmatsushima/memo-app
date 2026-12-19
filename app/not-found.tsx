import Link from "next/link";

/** アプリ全体の 404（どのルートにも一致しない URL 用）。 */
export default function NotFound() {
  return (
    <main className="py-10 text-center">
      <h1 className="text-xl font-bold">ページが見つかりませんでした</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        URL を確認するか、ホームから探してください
      </p>
      <Link
        href="/"
        className="mt-4 inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
      >
        ホームに戻る
      </Link>
    </main>
  );
}