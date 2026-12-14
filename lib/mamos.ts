import { cacheLife, cacheTag } from 'next/cache';
import { db } from './db';
import {filterMemos } from './filter';
import { formatRelativeTime } from './format';
import type { Memo, MemoQuery, MemoStats } from './types';
import { sleep } from './utils';

export async function getMemos(query: MemoQuery): Promise<Memo[]> {
    "use cache";
    cacheLife("minutes");
    cacheTag("memos");

    await sleep(300);

    return filterMemos(db.findAll(), query);
}

export async function getMemoById(id: string): Promise<Memo | null> {
    "use cache";
    cacheLife("minutes");
    cacheTag("memos", `memo-${id}`);

    await sleep(200);
    return db.findById(id);
}

export async function getAllTags(): Promise<string[]> {
    "use cache";
    cacheLife("minutes");
    cacheTag("memos");

    const tags = new Set<string>();
    for (const memo of db.findAll()) {
        for (const tag of memo.tags) tags.add(tag);
    }
    return [...tags].sort((a, b) => a.localeCompare(b, "ja"));
}

export async function getMemoStats(): Promise<MemoStats> {
    "use cache";
    cacheLife("minutes");
    cacheTag("memos");

    const all = db.findAll();
    return {
        total: all.length,
        pinned: all.filter((memo) => memo.pinned).length,
        tagCount: new Set(all.flatMap((memo) => memo.tags)).size,
    };
}

export async function getMemoIds(): Promise<string[]> {
    return db.findAll().map((memo) => memo.id);
}

export async function getRelativeTimeLabel(iso: string): Promise<string> {
    "use cache";
    cacheLife("minutes");
    return formatRelativeTime(iso);
}