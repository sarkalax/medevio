import type { CompareMode } from "@/components/compare"
import { LesionDetail } from "@/components/lesion-detail"
import { LesionOverview } from "@/components/lesion-overview"
import { UnassignedView } from "@/components/unassigned-view"
import type { View } from "@/hooks/use-selection"
import type { Lesion, Photo, PhotoChoice } from "@/types/lesions"

type Props = {
    view: View
    lesion: Lesion | null
    lesions: Lesion[]
    unassigned: Photo[]
    /** Upozornění k načtení dat (např. část fotek se nenačetla) */
    notice: string | null
    mode: CompareMode
    onModeChange: (mode: CompareMode) => void
    choiceFor: (key: string) => PhotoChoice
    onChoose: (key: string, next: PhotoChoice) => void
    onSelect: (key: string) => void
    onSelectUnassigned: () => void
    /** Bez této funkce (jen ke čtení) se karta „Nový kožní útvar“ nezobrazí */
    onAddNew?: () => void
}

/** Prostřední sloupec: přehled, fotky bez kožního útvaru, nebo detail útvaru. */
export function WorkspaceMain({
    view,
    lesion,
    lesions,
    unassigned,
    notice,
    mode,
    onModeChange,
    choiceFor,
    onChoose,
    onSelect,
    onSelectUnassigned,
    onAddNew,
}: Props) {
    return (
        <main className="relative flex min-w-0 flex-col lg:h-[calc(100dvh-3.5rem)] lg:overflow-y-auto">
            <div className="flex flex-col gap-4 p-4 lg:p-6">
                {notice ? (
                    <p
                        role="status"
                        className="rounded-xl bg-soft-yellow px-3.5 py-2.5 text-[13px] text-warning"
                    >
                        {notice}
                    </p>
                ) : null}

                {view === "lesion" && lesion ? (
                    <LesionDetail
                        key={lesion.key}
                        lesion={lesion}
                        mode={mode}
                        onModeChange={onModeChange}
                        choice={choiceFor(lesion.key)}
                        onChoice={(next) => onChoose(lesion.key, next)}
                    />
                ) : view === "unassigned" ? (
                    <UnassignedView photos={unassigned} />
                ) : (
                    <LesionOverview
                        lesions={lesions}
                        unassignedCount={unassigned.length}
                        onSelect={onSelect}
                        onSelectUnassigned={onSelectUnassigned}
                        onAddNew={onAddNew}
                    />
                )}
            </div>
        </main>
    )
}
