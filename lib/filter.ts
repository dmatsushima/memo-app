import type { Memo, MemoQuery, SortOrder } from './types';
import { assertNever } from './utils';

function compareBySort(sort: SortOrder): (a: Memo, b: Memo) => number {
    switch (sort) {
        case "newest":
            return (a, b) => b.createdAt.localeCompare(a.createdAt);
        case "oldest":
            return (a, b) => a.createdAt.localeCompare(b.createdAt);
        case "title":
            return (a, b) => a.title.localeCompare(b.title, "ja");
        default:
            return assertNever(sort);
    }
}

export function filterMemos(memos: Memo[], query: MemoQuery): Memo[] {
    const q = query.q?.toLowerCase();
    const filtered = memos.filter((memo) => {
        if (query.tag && !memo.tags.includes(query.tag)) return false;
        if (!q) return true;
        return (
            memo.title.toLowerCase().includes(q) ||
            memo.body.toLowerCase().includes(q) ||
            memo.tags.some((tag) => tag.toLowerCase().includes(q))
        );
    });

    const compare = compareBySort(query.sort);

    return [...filtered].sort(
        (a, b) => Number(b.pinned) - Number(a.pinned) || compare(a, b),
    );
}