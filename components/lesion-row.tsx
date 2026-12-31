/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI */

import { ChangeBadge } from "@/components/change-badge"
import { cn } from "@/lib/cn"
import type { Lesion } from "@/types/lesions"
import { formatPhotoCount } from "@/utils/format"

export function LesionRow({
    lesion,
    active,
    onSelect,
}: {
    lesion: Lesion
    active: boolean
    onSelect: () => void
}) {
    const last = lesion.photos[lesion.photos.length - 1]
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-current={active ? "true" : undefined}
            className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-hover focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                active && "bg-primary-soft hover:bg-primary-soft",
            )}
        >
            <img
                src={last.url}
                loading="lazy"
                alt=""
                className="size-12 shrink-0 rounded-lg border border-line object-cover"
            />
            <span className="flex min-w-0 flex-col gap-1 leading-tight">
                <span className="truncate text-[13px] font-semibold">
                    {lesion.label}
                </span>
                <span className="truncate text-xs text-ink-muted">
                    {lesion.site}
                </span>
                <span className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
                    {formatPhotoCount(lesion.photos.length)}
                    <ChangeBadge lesion={lesion} />
                </span>
            </span>
        </button>
    )
}
