// 第4章で本実装に差し替える仮ページ。第3章の Server Action が
// redirect(`/memos/${id}`) するため、先にルートだけ用意しておく。
// 仮ページでは params を読まない（読むと事前描画の制約に触れるため）。
export default function MemoDetailPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-xl font-bold">メモ詳細（第4章で実装）</h1>
    </main>
  );
}