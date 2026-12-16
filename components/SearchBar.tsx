"use client";

import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchBar() {
    const router = useRouter();
    const pathname = usePathname() ?? "/memos";
    const searchParams = useSearchParams();

    const urlQuery = searchParams.get("q") ?? "";
    const [value, setValue] = useState(urlQuery);
    const [previousUrlQuery, setPreviousUrlQuery] = useState(urlQuery);
    const debouncedValue = useDebounce(value, 300);
    const [isPending, startTransition] = useTransition();

    if (urlQuery !== previousUrlQuery) {
        setPreviousUrlQuery(urlQuery);
        setValue(urlQuery);
    }

    useEffect(() => {
        const current = searchParams.get("q") ?? "";
        if (debouncedValue === current) return;

        const params = new URLSearchParams(searchParams.toString());
        if (debouncedValue) {
            params.set("q", debouncedValue);
        } else {
            params.delete("q");
        }
        const query = params.toString();
        const href = (query ? `${pathname}?${query}` : pathname) as Route;

        startTransition(() => {
            router.replace(href, { scroll: false});
        });
    }, [debouncedValue, pathname, router, searchParams]);

    return (
        <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="flex items-center gap-2"
        >
        <label htmlFor="memo-search" className="sr-only">
            メモを検索
        </label>
        <input
            id="memo-search"
            type="search"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="タイトル・本文・タグで検索"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        {value ? (
            <button
            type="button"
            onClick={() => setValue("")}
            className="shrink-0 rounded-md border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
            クリア
            </button>
        ) : null}
        {isPending ? <span className="shrink-0 text-xs text-zinc-500">検索中…</span> : null}
        </form>
    );
}