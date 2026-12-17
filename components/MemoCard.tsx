import type { Route } from "next";
import Link from "next/link";
import { excerpt } from "@/lib/format";
import { getRelativeTimeLabel } from "@/lib/memos";
import type { Memo } from "@/lib/types";
import PinButton from "./PinButton";

interface MemoCardProps {
    memo: Memo;
}

export default async function MemoCard({ memo }: MemoCardProps) {
    const relativeLabel = await getRelativeTimeLabel(memo.updatedAt);

    return (
        <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-semibold leading-snug">
            <Link href={`/memos/${memo.id}`} className="hover:underline">
                {memo.title}
            </Link>
            </h2>
            <PinButton memoId={memo.id} pinned={memo.pinned} />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {excerpt(memo.body)}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
            {memo.tags.map((tag) => (
            <Link
                key={tag}
                href={`/memos?tag=${encodeURIComponent(tag)}` as Route}
                className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
                {tag}
            </Link>
            ))}
            <time
            dateTime={memo.updatedAt}
            className="ml-auto text-xs text-zinc-500"
            >
            {relativeLabel}に更新
            </time>
        </div>
        </article>
    );
}