"use client";

import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { SortOrder } from "@/lib/types";

const sortOptions: Array<{ value: SortOrder; label: string }> = [
  { value: "newest", label: "新しい順" },
  { value: "oldest", label: "古い順" },
  { value: "title", label: "タイトル順" },
];

export default function SortSelect() {
    const router = useRouter();
    const pathname = usePathname() ?? "/memos";
    const searchParams = useSearchParams();
    const current = (searchParams.get("sort") ?? "newest") as SortOrder;

    function handleChange(next: SortOrder) {
        const params = new URLSearchParams(searchParams.toString());
        if (next === "newest") {
            params.delete("sort");
        } else {
            params.set("sort", next);
        }
        const query = params.toString();
        router.replace((query ? `${pathname}?${query}` : pathname) as Route, {
            scroll: false,
        });
    }

    return (
        <div className="flex items-center gap-2">
        <label htmlFor="memo-sort" className="text-sm text-zinc-600 dark:text-zinc-400">
            並び替え
        </label>
        <select
            id="memo-sort"
            value={current}
            onChange={(event) => handleChange(event.target.value as SortOrder)}
            className="rounded-md border border-zinc-300 bg-white px-2 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
            {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
                {option.label}
            </option>
            ))}
        </select>
        </div>
    );
}