import { TagIcon } from "@heroicons/react/20/solid";
import { classNames } from "libs/styles";

const COLOR_PAIRS = [
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
    "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200",
    "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-200",
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200",
    "bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-200",
    "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200",
    "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-200",
    "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200",
    "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
    "bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-200",
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
    "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200",
    "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200",
    "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-200",
    "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
];

function getDeterministicColor(tag: string) {
    let hash = 5381;
    for (let i = 0; i < tag.length; i++) {
        hash = (hash << 5) + hash + tag.charCodeAt(i); /* hash * 33 + char */
    }
    const index = Math.abs(hash) % COLOR_PAIRS.length;
    return COLOR_PAIRS[index];
}

export function NoteTagBadge({
    tag,
    className,
}: {
    tag: string;
    className?: string;
}) {
    const colorClass = getDeterministicColor(tag);

    return (
        <span
            className={classNames(
                "inline-flex items-center gap-x-1 rounded-md px-2 py-0.5 text-xs font-medium font-mono relative",
                colorClass,
                className || ""
            )}
        >
            <div className="absolute left-0.5 w-1 h-1 rounded-full bg-white/40 dark:bg-black/20" />
            <TagIcon className="h-3 w-3 opacity-70" />
            {tag}
        </span>
    );
}
