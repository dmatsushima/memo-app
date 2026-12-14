"use client";

import { useTransition } from "react";
import { deleteMemoAction } from "@/app/memos/actions";

interface DeleteButtonProps {
    memoId: string;
}

export default function DeleteButton({ memoId }: DeleteButtonProps) {
    const [isPending, startTransition] = useTransition();

    function handleDelete() {
        if (!window.confirm("このメモを削除しますか？")) return;
        startTransition(async () => {
            await deleteMemoAction(memoId);
        });
    }

    return (
        <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950"
        >
        {isPending ? "削除中…" : "削除する"}
        </button>
    );
}