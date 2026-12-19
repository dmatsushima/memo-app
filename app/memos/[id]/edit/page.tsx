import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import MemoForm from "@/components/MemoForm";
import { getMemoById } from "@/lib/memos";
import { updateMemoAction } from "../../actions";

export const metadata: Metadata = {
  title: "メモを編集",
  description: "メモを編集する",
};

type Params = Promise<{ id: string }>;

export default async function EditMemoPage({ params }: { params: Params }) {
  const { id } = await params;
  const memo = await getMemoById(id);
  if (!memo) {
    notFound();
  }

  // bind: id を固定した Server Action を作る。フォーム側は通常の action と同じ形で呼べる
  const action = updateMemoAction.bind(null, memo.id);

  return (
    <main>
      <h1 className="text-2xl font-bold">メモを編集</h1>
      <div className="mt-6">
        <MemoForm
          action={action}
          initialValues={{
            title: memo.title,
            body: memo.body,
            tags: memo.tags.join(", "),
            pinned: memo.pinned,
          }}
          submitLabel="保存する"
          // 変数経由の動的URLは型推論が効かないため、実在するルートだと分かっている場所で Route に寄せる
          cancelHref={`/memos/${memo.id}` as Route}
        />
      </div>
    </main>
  );
}