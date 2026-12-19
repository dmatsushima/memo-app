import MemoListSkeleton from "@/components/MemoListSkeleton";

export default function MemoLoading() {
    return (
        <main>
            <h1 className="text-2xl font-bold">メモ一覧</h1>
            <div className="mt-6">
                <MemoListSkeleton />
            </div>
        </main>
    );
}