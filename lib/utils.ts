export function cn(
    ...classes: Array<string | false | null | undefined>
): string {
    return classes.filter((c): c is string => Boolean(c)).join(" ");
}

export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function assertNever(value: never): never {
    throw new Error(`想定外の値です: ${value}`);
}