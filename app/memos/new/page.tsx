import type { Metadata } from "next";
import MemoForm from "@/components/MemoForm";
import { createMemoAction } from "../actions";

export const metadata: Metadata = {
  title: "新規作成",
  description: "新しいメモを作成する",
};

/**
 * 作成ページ。ページ自体は Server Component のまま、
 * 状態を持つフォームだけを Client Component にする。
 */
export default function NewMemoPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">新規作成</h1>
      <div className="mt-6">
        <MemoForm
          action={createMemoAction}
          submitLabel="作成する"
          cancelHref="/memos"
        />
      </div>
    </main>
  );
}