"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MemosErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

/**
 * 予期しないエラー用の境界。error.tsx は Client Component でなければならない。
 * 入力ミスのような「期待されるエラー」はここではなく、戻り値で扱う（actions.ts 参照）。
 */
export default function MemosError({ error, retry }: MemosErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="rounded-lg border border-red-300 bg-red-50 px-4 py-8 text-center dark:border-red-800 dark:bg-red-950">
      <h1 className="text-lg font-semibold text-red-800 dark:text-red-200">
        メモの読み込みに失敗しました
      </h1>
      <p className="mt-1 text-sm text-red-700 dark:text-red-300">
        時間をおいて、もう一度お試しください
      </p>
      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
        >
          再試行
        </button>
        <Link
          href="/memos"
          className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-800 hover:bg-red-100 dark:text-red-200 dark:hover:bg-red-900"
        >
          一覧に戻る
        </Link>
      </div>
    </main>
  );
}