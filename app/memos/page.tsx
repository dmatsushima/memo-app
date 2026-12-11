// 第4章で本実装に差し替える仮ページ。
// typedRoutes が有効なため、layout のリンク先が存在しないと型エラーになる。
// 先に「器」だけ置いておくのがこの教材の進め方。
export default function MemosPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-xl font-bold">メモ一覧（第4章で実装）</h1>
    </main>
  );
}