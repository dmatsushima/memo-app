const dateTimeFormatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
});

export function formatDateTime(iso: string): string {
    return dateTimeFormatter.format(new Date(iso));
}

const relativeFormatter = new Intl.RelativeTimeFormat("jp-JP", {
    numeric: "auto",
});

export function formatRelativeTime(iso: string, now: Date = new Date()): string {
    const diffSeconds = Math.round((new Date(iso).getTime() - now.getTime()) / 1000);
    const abs = Math.abs(diffSeconds);

    if (abs < 60) return relativeFormatter.format(diffSeconds, "second");
    if (abs < 3600) return relativeFormatter.format(Math.round(diffSeconds / 60), "minute");
    if (abs < 86400) return relativeFormatter.format(Math.round(diffSeconds / 3600), "hour");
    if (abs < 2592000) return relativeFormatter.format(Math.round(diffSeconds / 86400), "day");
    return formatDateTime(iso);
}

export function excerpt(body: string, maxLength = 80): string {
    const flat = body.replace(/\s+/g, " ").trim();
    if (flat.length <= maxLength) return flat;
    return `${flat.slice(0, maxLength)}...`;
}

export function parseTagsInput(input: string): string[] {
    const tags = input.split(/[,、 \s]+/)
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);
    return [...new Set(tags)];
}