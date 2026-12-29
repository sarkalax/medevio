import { ABCDE } from "@/constants/abcde"
import { cn } from "@/lib/cn"
import { abcdeShort } from "@/utils/abcde"
import { formatDate } from "@/utils/format"
import type { LesionPhoto } from "@/types/lesions"

const LETTER =
    "inline-grid size-5 place-items-center rounded text-[11px] font-bold"

/** Štítky zaškrtnutých písmen ABCDE u fotky. */
export function CriteriaChips({ tokens }: { tokens: string[] }) {
    if (tokens.length === 0) return null
    return (
        <span
            className="inline-flex flex-wrap gap-1"
            aria-label={`ABCDE: ${tokens.map(abcdeShort).join(", ")}`}
        >
            {tokens.map((token) => (
                <span
                    key={token}
                    title={abcdeShort(token)}
                    className={cn(LETTER, "bg-purple-soft text-purple")}
                >
                    {token}
                </span>
            ))}
        </span>
    )
}

/** Přehled ABCDE v čase: řádek = písmeno, sloupec = fotka. */
export function CriteriaTable({ photos }: { photos: LesionPhoto[] }) {
    if (!photos.some((photo) => photo.criteria.length > 0)) {
        return (
            <p className="rounded-lg bg-hover px-3 py-4 text-[13px] text-ink-muted">
                U tohoto kožního útvaru zatím není zaškrtnuté žádné kritérium.
            </p>
        )
    }
    return (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full min-w-max border-collapse text-[13px]">
                <caption className="sr-only">ABCDE podle data fotky</caption>
                <thead>
                    <tr className="border-b border-line text-xs text-ink-muted">
                        <th scope="col" className="px-3 py-2 text-left font-medium">
                            Kritérium
                        </th>
                        {photos.map((photo) => (
                            <th
                                key={photo.id}
                                scope="col"
                                className="px-3 py-2 text-center font-medium"
                            >
                                {formatDate(photo.takenAt)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {ABCDE.map((item) => (
                        <tr
                            key={item.token}
                            className="border-b border-line last:border-0"
                        >
                            <th scope="row" className="px-3 py-2 text-left font-medium">
                                <span
                                    className={cn(
                                        LETTER,
                                        "mr-2 bg-primary-soft text-primary-pressed",
                                    )}
                                >
                                    {item.token}
                                </span>
                                {item.short}
                            </th>
                            {photos.map((photo) => {
                                const on = photo.criteria.includes(item.token)
                                return (
                                    <td key={photo.id} className="px-3 py-2 text-center">
                                        <span
                                            className={cn(
                                                "inline-block size-3.5 rounded-full",
                                                on
                                                    ? "bg-purple"
                                                    : "border border-line-strong",
                                            )}
                                            role="img"
                                            aria-label={on ? "ano" : "ne"}
                                        />
                                    </td>
                                )
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
