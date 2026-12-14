"use client";

import type { Route } from "next";
import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { parseTagsInput } from "@/lib/format";
import type { ActionState } from "@/lib/types";
import { cn } from "@/lib/utils";
import SubmitButton from "./SubmitButton";

// Server Action は「Server から Client へ props で渡せる」例外的な値
export type MemoFormAction = (
  prevState: ActionState,
  formData: FormData,
) => Promise<ActionState>;

export interface MemoFormInitialValues {
  title: string;
  body: string;
  tags: string;
  pinned: boolean;
}

interface MemoFormProps {
  action: MemoFormAction;
  initialValues?: MemoFormInitialValues;
  submitLabel: string;
  // typedRoutes が生成する Route 型。存在しないURLへのリンクを型で弾く
  cancelHref: Route;
}

const initialState: ActionState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

/**
 * 作成・編集で共通のフォーム（Client Component）。
 * - useActionState: Server Action の戻り値（エラー）を画面に表示する
 * - useState: 入力中の値を保持し、文字数やタグのプレビューを即時表示する
 * - 送信そのものは <form action> が行うので、JS 無効時も基本動作は保たれる
 */
export default function MemoForm({
  action,
  initialValues,
  submitLabel,
  cancelHref,
}: MemoFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [body, setBody] = useState(initialValues?.body ?? "");
  const [tagsText, setTagsText] = useState(initialValues?.tags ?? "");
  const [pinned, setPinned] = useState(initialValues?.pinned ?? false);

  // 入力が変わった時だけタグのプレビューを再計算する
  const tagPreview = useMemo(() => parseTagsInput(tagsText), [tagsText]);

  // 判別可能な union 型: status が "error" の時だけ fieldErrors に触れる
  const fieldErrors = state.status === "error" ? state.fieldErrors : {};
  const fieldError = (name: string): string | undefined => fieldErrors[name]?.[0];

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
        >
          {state.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="memo-title" className="mb-1 block text-sm font-medium">
          タイトル
        </label>
        <input
          id="memo-title"
          name="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="メモのタイトル"
          aria-invalid={Boolean(fieldError("title"))}
          aria-describedby={fieldError("title") ? "memo-title-error" : undefined}
          className={cn(inputClass, fieldError("title") && "border-red-400")}
        />
        {fieldError("title") ? (
          <p id="memo-title-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {fieldError("title")}
          </p>
        ) : null}
      </div>

      <div>
        <div className="mb-1 flex items-baseline justify-between">
          <label htmlFor="memo-body" className="block text-sm font-medium">
            本文
          </label>
          <span className="text-xs text-zinc-500">{body.length} / 5000文字</span>
        </div>
        <textarea
          id="memo-body"
          name="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          rows={10}
          placeholder="本文を書く"
          aria-invalid={Boolean(fieldError("body"))}
          aria-describedby={fieldError("body") ? "memo-body-error" : undefined}
          className={cn(inputClass, fieldError("body") && "border-red-400")}
        />
        {fieldError("body") ? (
          <p id="memo-body-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {fieldError("body")}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="memo-tags" className="mb-1 block text-sm font-medium">
          タグ
        </label>
        <input
          id="memo-tags"
          name="tags"
          type="text"
          value={tagsText}
          onChange={(event) => setTagsText(event.target.value)}
          placeholder="例: 仕事, 学習（カンマ区切り・5個まで）"
          aria-invalid={Boolean(fieldError("tags"))}
          aria-describedby={fieldError("tags") ? "memo-tags-error" : "memo-tags-hint"}
          className={cn(inputClass, fieldError("tags") && "border-red-400")}
        />
        {fieldError("tags") ? (
          <p id="memo-tags-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {fieldError("tags")}
          </p>
        ) : (
          <p id="memo-tags-hint" className="mt-1 text-xs text-zinc-500">
            カンマ区切りで入力すると、下にタグとして表示されます
          </p>
        )}
        {tagPreview.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="タグのプレビュー">
            {tagPreview.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          name="pinned"
          type="checkbox"
          checked={pinned}
          onChange={(event) => setPinned(event.target.checked)}
          className="h-4 w-4"
        />
        一覧の先頭にピン留めする
      </label>

      <div className="flex items-center gap-3">
        <SubmitButton pendingLabel="保存中…">{submitLabel}</SubmitButton>
        <Link
          href={cancelHref}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          キャンセル
        </Link>
      </div>
    </form>
  );
}