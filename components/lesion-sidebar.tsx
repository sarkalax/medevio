import { LesionRow } from "@/components/lesion-row"
import { cn } from "@/lib/cn"
import type { Lesion } from "@/types/lesions"
import { SectionLabel } from "@/ui"
import { formatDate } from "@/utils/format"
import { ImageOff, LayoutGrid, UserRound } from "lucide-react"

type Props = {
    patient: { name: string; dob: string | null }
    lesions: Lesion[]
    unassignedCount: number
    selected: string
    showingUnassigned: boolean
    showingOverview: boolean
    onSelect: (key: string) => void
    onSelectUnassigned: () => void
    onSelectOverview: () => void
}

export function LesionSidebar({
    patient,
    lesions,
    unassignedCount,
    selected,
    showingUnassigned,
    showingOverview,
    onSelect,
    onSelectUnassigned,
    onSelectOverview,
}: Props) {
    return (
        <aside
            aria-label="Kožní útvary pacienta"
            className="relative flex flex-col gap-4 border-b border-line bg-surface p-3 lg:h-[calc(100dvh-3.5rem)] lg:overflow-y-auto lg:border-r lg:border-b-0"
        >
            <div className="flex items-center gap-3 px-1 pt-1">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-pressed">
                    <UserRound className="size-5" />
                </span>
                <div className="min-w-0 leading-tight">
                    <p className="truncate text-sm font-semibold">
                        {patient.name}
                    </p>
                    {patient.dob ? (
                        <p className="text-xs text-ink-muted">
                            nar. {formatDate(patient.dob)}
                        </p>
                    ) : null}
                </div>
            </div>

            <button
                type="button"
                onClick={onSelectOverview}
                aria-current={showingOverview ? "true" : undefined}
                className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 text-left text-[13px] font-medium transition-colors hover:bg-hover",
                    showingOverview && "bg-primary-soft hover:bg-primary-soft",
                )}
            >
                <LayoutGrid className="size-4 text-ink-muted" />
                Přehled
            </button>

            <div className="flex flex-col gap-1">
                <SectionLabel>
                    Sledované kožní útvary · {lesions.length}
                </SectionLabel>
                <ul className="mt-1.5 flex flex-col gap-1">
                    {lesions.map((item) => (
                        <li key={item.key}>
                            <LesionRow
                                lesion={item}
                                active={selected === item.key}
                                onSelect={() => onSelect(item.key)}
                            />
                        </li>
                    ))}
                    {lesions.length === 0 ? (
                        <li className="rounded-lg bg-hover px-3 py-4 text-[13px] text-ink-muted">
                            Zatím žádný kožní útvar. Přidejte první fotku
                            vpravo.
                        </li>
                    ) : null}
                </ul>
            </div>

            {unassignedCount > 0 ? (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Mimo sledování</SectionLabel>
                    <button
                        type="button"
                        onClick={onSelectUnassigned}
                        aria-current={showingUnassigned ? "true" : undefined}
                        className={cn(
                            "mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-hover",
                            showingUnassigned &&
                                "bg-primary-soft hover:bg-primary-soft",
                        )}
                    >
                        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-canvas text-ink-muted">
                            <ImageOff className="size-5" />
                        </span>
                        <span className="min-w-0 leading-tight">
                            <span className="block text-[13px] font-medium">
                                Ostatní fotky · {unassignedCount}
                            </span>
                        </span>
                    </button>
                </div>
            ) : null}
        </aside>
    )
}
