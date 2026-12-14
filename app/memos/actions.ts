"use server";

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { parseMemoForm } from '@/lib/schemas';
import type { ActionState } from '@/lib/types';

function readForm(formData: FormData): unknown {
    const getString = (name: string) => {
        const value = formData.get(name);
        return typeof value === "string" ? value : "";
    };

    return {
        title: getString("title"),
        body: getString("body"),
        tags: getString("tags"),
        pinned: formData.get("pinned") === "on",
    };
}

function revalidateMemo(id?: string): void{
    updateTag("memos");
    if (id) updateTag(`memo-${id}`);
    revalidatePath("/memos");
    revalidatePath("/");
    if (id) revalidatePath(`/memos/${id}`);
}

export async function createMemoAction(prevState: ActionState, formData: FormData,): Promise<ActionState> {
    const parsed = parseMemoForm(readForm(formData));
    if (!parsed.ok) {
        return {
            status: "error",
            message: "入力内容を確認してください",
            fieldErrors: parsed.error,
        };
    }
    const memo = db.insert(parsed.value);
    revalidateMemo(memo.id);
    redirect(`/memos/${memo.id}`);
}

export async function updateMemoAction(id: string, prevState: ActionState, formData: FormData,): Promise<ActionState> {
    const parsed = parseMemoForm(readForm(formData));
    if (!parsed.ok) {
        return {
            status: "error",
            message: "入力内容を確認してください",
            fieldErrors: parsed.error,
        };
    }

    const updated = db.update(id, parsed.value);
    if (!updated) {
        return {
            status: "error",
            message: "メモが見つかりませんでした",
            fieldErrors: {},
        };
    }

    revalidateMemo(id);
    redirect(`/memos/${id}`);
}

export async function deleteMemoAction(id: string): Promise<void> {
    db.remove(id);
    revalidateMemo(id);
    redirect("/memos");
}

export async function togglePinAction(id: string): Promise<void> {
    const memo = db.findById(id);
    if (!memo) return;
    db.update(id, { pinned: !memo.pinned });
    revalidateMemo(id);
}