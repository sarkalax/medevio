/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI */

import type { Photo } from "@/types/lesions"
import { formatDate } from "@/utils/format"

/**
 * Fotky z požadavků pacienta, které nejsou součástí sledování (nemají popis
 * [Kožní útvar]), například od pacienta. Jen kontext: do porovnání ani do
 * vývoje velikosti se nepočítají, protože jejich kvalitu a měřítko nelze zajistit.
 */
export function UnassignedView({ photos }: { photos: Photo[] }) {
    return (
        <div className="flex flex-col gap-4">
            <header>
                <h1 className="text-xl font-semibold tracking-tight">Ostatní fotky</h1>
                <p className="text-[13px] text-ink-secondary">
                    Fotky z požadavků pacienta, které nejsou součástí sledování,
                    například od pacienta. Slouží jako kontext. Do porovnání ani
                    do vývoje velikosti se nepočítají.
                </p>
            </header>
            {photos.length === 0 ? (
                <p className="rounded-lg bg-hover px-3 py-6 text-center text-[13px] text-ink-muted">
                    Žádné další fotky.
                </p>
            ) : (
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {photos.map((photo) => (
                        <li key={photo.id} className="flex flex-col gap-2">
                            <img
                                src={photo.url}
                                alt={`Fotka z ${formatDate(photo.takenAt)}`}
                                className="aspect-4/3 w-full rounded-xl border border-line object-cover"
                            />
                            <div className="leading-tight">
                                <p className="text-[13px] font-medium">
                                    {formatDate(photo.takenAt)}
                                </p>
                                {photo.uploadedBy ? (
                                    <p className="text-xs text-ink-muted">{photo.uploadedBy}</p>
                                ) : null}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
