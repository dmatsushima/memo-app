"use client";

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

interface SubmitButtonProps {
    children: ReactNode;
    pendingLabel?: string;
}

export default function SubmitButton({ children, pendingLabel = "送信中..." }: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending} 
        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 
        disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
            {pending ? pendingLabel : children}
        </button>
    );
}