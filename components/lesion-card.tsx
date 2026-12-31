/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI */

import { ChangeBadge } from "@/components/change-badge"
import type { Lesion } from "@/types/lesions"
import { formatDate, formatMm, formatPhotoCount } from "@/utils/format"
import { Plus } from "lucide-react"

const CARD =
    "flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"

/** Karta kožního útvaru v přehledu: poslední fotka, velikost, změna a datum poslední kontroly. */
export function LesionCard({
    lesion,
    onSelect,
}: {
    lesion: Lesion
    onSelect: () => void
}) {
    const last = lesion.photos[lesion.photos.length - 1]
    const measured = lesion.photos.findLast((photo) => photo.sizeMm != null)
    return (
        <button
            type="button"
            onClick={onSelect}
            className={`${CARD} border-line bg-surface hover:border-primary`}
        >
            <img
                src={last.url}
                loading="lazy"
                alt=""
                className="aspect-4/3 w-full border-b border-line object-cover"
            />
            <span className="flex flex-1 flex-col gap-1.5 p-3.5 leading-tight">
                <span className="truncate text-[15px] font-semibold">
                    {lesion.label}
                </span>
                <span className="truncate text-[13px] text-ink-secondary">
                    {lesion.site}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
                    {measured?.sizeMm != null ? (
                        <span className="font-semibold text-ink tabular-nums">
                            {formatMm(measured.sizeMm)} mm
                        </span>
                    ) : null}
                    <ChangeBadge lesion={lesion} />
                </span>
                <span className="text-xs text-ink-muted">
                    {formatPhotoCount(lesion.photos.length)} · poslední{" "}
                    {formatDate(last.takenAt)}
                </span>
            </span>
        </button>
    )
}

/** Poslední karta přehledu: přepne formulář vpravo na nový kožní útvar. */
export function NewLesionCard({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`${CARD} min-h-56 items-center justify-center gap-2 border-dashed border-line-strong bg-hover p-4 text-center text-ink-secondary hover:border-primary hover:bg-primary-soft hover:text-primary-pressed`}
        >
            <span className="grid size-10 place-items-center rounded-full bg-surface">
                <Plus className="size-5" />
            </span>
            <span className="text-[15px] font-semibold">Nový kožní útvar</span>
            <span className="text-xs text-ink-muted">
                Pořiďte nebo nahrajte první snímek
            </span>
        </button>
    )
}
