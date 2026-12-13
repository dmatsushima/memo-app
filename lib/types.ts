export type SortOrder = "newest" | "oldest" | "title";

export interface Memo {
    id: string;
    title: string;
    body: string;
    tags: string[];
    pinned: boolean;
    createdAt: string;
    updatedAt: string;
}

export type MemoInput = Omit<Memo, "id" | "createdAt" | "updatedAt">;

export type MemoPatch = Partial<MemoInput>;

export interface MemoQuery {
    q?: string;
    tag?: string;
    sort: SortOrder;
}

export interface MemoStats {
    total: number;
    pinned: number;
    tagCount: number;
}

export type FieldErrors = Record<string, string[]>;

export type ActionState = 
    | {status: "idle"}
    | {status: "error", message: string, fieldErrors: FieldErrors};

export type Result<T, E = string> =
    | {ok: true; value: T}
    | {ok: false; error: E};