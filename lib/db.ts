import type { Memo, MemoInput, MemoPatch } from "./types";

/**
 * 本物の DB の代わり（in-memory）。
 * 関数名と戻り値の型を DB 版と同じ形にしておくと、後で中身だけ差し替えられる。
 * サーバーを再起動すると初期データに戻るのは仕様（フェーズ2で DB に替える）。
 */

function seedMemos(): Memo[] {
  return [
    {
      id: "1",
      title: "Next.js の Server Component まとめ",
      body: "デフォルトは Server Component。データ取得と秘密情報はサーバー側で扱い、useState や onClick が必要な部品だけ Client Component にする。",
      tags: ["Next.js", "学習"],
      pinned: true,
      createdAt: "2026-12-05T00:00:00.000Z",
      updatedAt: "2026-12-06T03:00:00.000Z",
    },
    {
      id: "2",
      title: "買い物リスト",
      body: "牛乳、卵、米、洗剤。週末にまとめて買う。",
      tags: ["生活"],
      pinned: false,
      createdAt: "2026-12-04T09:30:00.000Z",
      updatedAt: "2026-12-04T09:30:00.000Z",
    },
    {
      id: "3",
      title: "TypeScript の型メモ",
      body: "Omit は項目を除く、Partial は全項目を任意にする。判別可能な union 型は status のような共通キーで分岐すると型が絞り込まれる。",
      tags: ["TypeScript", "学習"],
      pinned: false,
      createdAt: "2026-12-03T12:00:00.000Z",
      updatedAt: "2026-12-05T12:00:00.000Z",
    },
    {
      id: "4",
      title: "週末の予定",
      body: "土曜は午前中に学習2時間、午後は散歩。日曜はポートフォリオの README を仕上げる。",
      tags: ["生活", "予定"],
      pinned: false,
      createdAt: "2026-12-02T08:00:00.000Z",
      updatedAt: "2026-12-02T08:00:00.000Z",
    },
    {
      id: "5",
      title: "面接で話すこと",
      body: "Server / Client の分け方、キャッシュで古いデータが出る原因、Server Action と Route Handler の使い分けを自分の言葉で説明できるようにする。",
      tags: ["転職", "学習"],
      pinned: true,
      createdAt: "2026-12-01T10:00:00.000Z",
      updatedAt: "2026-12-06T10:00:00.000Z",
    },
  ];
}

// ストアは globalThis 経由で共有する定番パターン。
// 理由は2つ: 開発時のホットリロードでモジュールが再評価されてもデータが消えないこと。
// そして本番ビルドではルートごとにモジュールが分かれることがあり、
// 通常の変数だけだと「API で作ったメモが画面側のストアに無い」という不整合が起きること。
// （実際に本番ビルドで確認した。globalThis に置くと全ての束が同じストアを見る）
type Store = { memos: Memo[] };
const globalForDb = globalThis as typeof globalThis & { __memoStore?: Store };
const store: Store = globalForDb.__memoStore ?? { memos: seedMemos() };
globalForDb.__memoStore = store;

// 外部に渡す時はコピーを返す。呼び出し側の変更が内部データに漏れないようにする
function clone(memo: Memo): Memo {
  return { ...memo, tags: [...memo.tags] };
}

export const db = {
  findAll(): Memo[] {
    return store.memos.map(clone);
  },

  findById(id: string): Memo | null {
    const found = store.memos.find((memo) => memo.id === id);
    return found ? clone(found) : null;
  },

  insert(input: MemoInput): Memo {
    const now = new Date().toISOString();
    const memo: Memo = {
      id: crypto.randomUUID(),
      ...input,
      tags: [...input.tags],
      createdAt: now,
      updatedAt: now,
    };
    store.memos.unshift(memo);
    return clone(memo);
  },

  update(id: string, patch: MemoPatch): Memo | null {
    const index = store.memos.findIndex((memo) => memo.id === id);
    const current = store.memos[index];
    if (!current) return null;

    const updated: Memo = {
      ...current,
      ...patch,
      tags: patch.tags ? [...patch.tags] : [...current.tags],
      updatedAt: new Date().toISOString(),
    };
    store.memos[index] = updated;
    return clone(updated);
  },

  remove(id: string): boolean {
    const before = store.memos.length;
    store.memos = store.memos.filter((memo) => memo.id !== id);
    return store.memos.length < before;
  },
};
