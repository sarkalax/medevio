/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI */

import { CriteriaChips } from "@/components/criteria"
import type { Lesion } from "@/types/lesions"
import { HelpTip, SectionLabel } from "@/ui"
import { formatDate, formatMm } from "@/utils/format"

/** Zobrazení kožního útvaru, který má zatím jen jednu fotku (není co porovnat). */
export function SinglePhoto({ lesion }: { lesion: Lesion }) {
    const photo = lesion.photos[0]
    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
                <SectionLabel>Výchozí snímek</SectionLabel>
                <HelpTip text="Porovnání bude k dispozici po pořízení dalšího snímku." />
            </div>
            <figure className="max-w-xl">
                <img
                    src={photo.url}
                    alt={`${lesion.label}, ${formatDate(photo.takenAt)}`}
                    className="aspect-4/3 w-full rounded-xl border border-line object-cover"
                />
                <figcaption className="mt-1.5 flex justify-between text-[13px]">
                    <span className="font-medium">
                        {formatDate(photo.takenAt)}
                    </span>
                    <span className="text-ink-secondary">
                        {photo.sizeMm != null
                            ? `${formatMm(photo.sizeMm)} mm`
                            : "bez měření"}
                    </span>
                </figcaption>
                <CriteriaChips tokens={photo.criteria} />
                {photo.note ? (
                    <p className="text-xs text-ink-muted">{photo.note}</p>
                ) : null}
            </figure>
        </div>
    )
}
