import type { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    description: string;
    action?: ReactNode;
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
    return (
        <div className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center dark:border-zinc-700">
        <p className="text-base font-medium">{title}</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
        {action ? <div className="mt-4">{action}</div> : null}
        </div>
    );
}