import type { CompareMode } from "@/components/compare"
import { LesionDetail } from "@/components/lesion-detail"
import { LesionOverview } from "@/components/lesion-overview"
import type { View } from "@/hooks/use-selection"
import type { Lesion, PhotoChoice } from "@/types/lesions"

type Props = {
    view: View
    lesion: Lesion | null
    lesions: Lesion[]
    /** Upozornění k načtení dat (např. část fotek se nenačetla) */
    notice: string | null
    mode: CompareMode
    onModeChange: (mode: CompareMode) => void
    choiceFor: (key: string) => PhotoChoice
    onChoose: (key: string, next: PhotoChoice) => void
    onSelect: (key: string) => void
    /** Bez této funkce (jen ke čtení) se karta „Nový kožní útvar“ nezobrazí */
    onAddNew?: () => void
}

/** Prostřední sloupec: přehled kožních útvarů, nebo detail jednoho útvaru. */
export function WorkspaceMain({
    view,
    lesion,
    lesions,
    notice,
    mode,
    onModeChange,
    choiceFor,
    onChoose,
    onSelect,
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
                ) : (
                    <LesionOverview lesions={lesions} onSelect={onSelect} onAddNew={onAddNew} />
                )}
            </div>
        </main>
    )
}
