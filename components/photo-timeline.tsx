/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI */

import { CriteriaChips } from "@/components/criteria"
import { SectionLabel } from "@/ui"
import { cn } from "@/lib/cn"
import { formatDate, formatMm } from "@/utils/format"
import type { Lesion, PhotoChoice } from "@/types/lesions"

function MiniToggle({
    active,
    onClick,
    children,
}: {
    active: boolean
    onClick: () => void
    children: React.ReactNode
}) {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onClick}
            className={cn(
                "h-6 cursor-pointer rounded-md text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none",
                active
                    ? "bg-ink text-white"
                    : "bg-hover text-ink-secondary hover:bg-line hover:text-ink",
            )}
        >
            {children}
        </button>
    )
}

type Props = {
    lesion: Lesion
    beforeId: string
    afterId: string
    /** U jediné fotky není co porovnávat, tlačítka Před / Po se skryjí */
    single: boolean
    onChoice: (next: PhotoChoice) => void
}

export function PhotoTimeline({
    lesion,
    beforeId,
    afterId,
    single,
    onChoice,
}: Props) {
    return (
        <section className="flex flex-col gap-2">
            <SectionLabel>Časová osa · {lesion.photos.length}</SectionLabel>
            <ol className="flex gap-3 overflow-x-auto pb-2">
                {[...lesion.photos].reverse().map((photo) => {
                    const isBefore = !single && photo.id === beforeId
                    const isAfter = !single && photo.id === afterId
                    return (
                        <li
                            key={photo.id}
                            className={cn(
                                "flex w-32 shrink-0 flex-col gap-1.5 rounded-xl border p-1.5",
                                isAfter
                                    ? "border-primary bg-primary-soft"
                                    : isBefore
                                      ? "border-ink/40 bg-hover"
                                      : "border-line bg-surface",
                            )}
                        >
                            <img
                                src={photo.url}
                                loading="lazy"
                                alt={`${lesion.label}, ${formatDate(photo.takenAt)}`}
                                className="aspect-[4/3] w-full rounded-lg object-cover"
                            />
                            <div className="px-0.5 leading-tight">
                                <p className="text-xs font-semibold">
                                    {formatDate(photo.takenAt)}
                                </p>
                                <p className="text-xs text-ink-secondary">
                                    {photo.sizeMm != null
                                        ? `${formatMm(photo.sizeMm)} mm`
                                        : "bez měření"}
                                </p>
                                {photo.criteria.length ? (
                                    <div className="mt-1">
                                        <CriteriaChips
                                            tokens={photo.criteria}
                                        />
                                    </div>
                                ) : null}
                            </div>
                            {!single ? (
                                <div className="mt-auto grid grid-cols-2 gap-1">
                                    <MiniToggle
                                        active={isBefore}
                                        onClick={() =>
                                            onChoice({ before: photo.id })
                                        }
                                    >
                                        Před
                                    </MiniToggle>
                                    <MiniToggle
                                        active={isAfter}
                                        onClick={() =>
                                            onChoice({ after: photo.id })
                                        }
                                    >
                                        Po
                                    </MiniToggle>
                                </div>
                            ) : null}
                        </li>
                    )
                })}
            </ol>
        </section>
    )
}
