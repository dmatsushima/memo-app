"use client";

import Link from "next/link";
import { useEffect } from "react";

interface RootErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

/**
 * アプリ全体のエラー境界。セグメント別の error.tsx（app/memos/error.tsx）で
 * 捕まえられなかった予期しないエラーをここで受ける。
 */
export default function RootError({ error, retry }: RootErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="rounded-lg border border-red-300 bg-red-50 px-4 py-8 text-center dark:border-red-800 dark:bg-red-950">
      <h1 className="text-lg font-semibold text-red-800 dark:text-red-200">
        問題が発生しました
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
          href="/"
          className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-800 hover:bg-red-100 dark:text-red-200 dark:hover:bg-red-900"
        >
          ホームに戻る
        </Link>
      </div>
    </main>
  );
}