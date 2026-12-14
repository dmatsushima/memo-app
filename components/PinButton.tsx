"use client";

import { useOptimistic } from "react";
import { togglePinAction } from "@/app/memos/actions";
import { cn } from "@/lib/utils";

interface PinButtonProps {
    memoId: string;
    pinned: boolean;
}

export default function PinButton({memoId, pinned}: PinButtonProps){
    const [optimisticPinned, setOptimisticPinned] = useOptimistic(
        pinned,
        (_current: boolean, next: boolean) => next,
    );
    return (
        <form
        action={async () => {
            setOptimisticPinned(!optimisticPinned);
            await togglePinAction(memoId);
        }}
        >
        <button
            type="submit"
            aria-pressed={optimisticPinned}
            className={cn(
            "shrink-0 rounded-md border px-2 py-1 text-xs transition",
            optimisticPinned
                ? "border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800",
            )}
        >
            {optimisticPinned ? "★ ピン留め中" : "☆ ピン留め"}
        </button>
        </form>
    );
}