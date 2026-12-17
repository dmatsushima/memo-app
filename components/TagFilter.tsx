import type { Route } from "next";
import Link from "next/link";
import type { SortOrder } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TagFilterProps {
    tags: string[];
    activeTag?: string;
    q?: string;
    sort: SortOrder;
}

export default function TagFilter({ tags, activeTag, q, sort }: TagFilterProps) {
    function buildHref(tag?: string): Route {
        const params = new URLSearchParams();
        if (q) params.set("q", q);
        if (tag) params.set("tag", tag);
        if (sort !== "newest") params.set("sort", sort);
        const query = params.toString();
        return (query ? `/memos?${query}` : "/memos") as Route;
    }

    const chipClass = (active: boolean) =>
        cn(
        "rounded-full border px-3 py-1 text-xs transition",
        active
            ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
            : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800",
        );

    return (
        <nav aria-label="タグで絞り込み" className="flex flex-wrap gap-2">
        <Link
            href={buildHref(undefined)}
            aria-current={!activeTag ? "page" : undefined}
            className={chipClass(!activeTag)}
        >
            すべて
        </Link>
        {tags.map((tag) => (
            <Link
            key={tag}
            href={buildHref(tag)}
            aria-current={activeTag === tag ? "page" : undefined}
            className={chipClass(activeTag === tag)}
            >
            {tag}
            </Link>
        ))}
        </nav>
    );
}