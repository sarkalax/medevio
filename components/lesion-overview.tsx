import { LesionCard, NewLesionCard } from "@/components/lesion-card"
import type { Lesion } from "@/types/lesions"
import { formatPhotoCount } from "@/utils/format"
import { ChevronRight, ImageOff } from "lucide-react"

type Props = {
    lesions: Lesion[]
    unassignedCount: number
    onSelect: (key: string) => void
    onSelectUnassigned: () => void
    /** Bez této funkce (jen ke čtení) karta „Nový kožní útvar“ není vidět */
    onAddNew?: () => void
}

/** Výchozí obrazovka: všechny sledované kožní útvary pacienta. Lékař si vybere sám. */
export function LesionOverview({
    lesions,
    unassignedCount,
    onSelect,
    onSelectUnassigned,
    onAddNew,
}: Props) {
    return (
        <div className="flex flex-col gap-4">
            <header>
                <h1 className="text-xl font-semibold tracking-tight">
                    Přehled kožních útvarů
                </h1>
                <p className="text-[13px] text-ink-secondary">
                    {lesions.length > 0
                        ? "Vyberte kožní útvar a porovnejte jeho fotky v čase."
                        : "Pacient zatím nemá žádný sledovaný kožní útvar."}
                </p>
            </header>

            {unassignedCount > 0 ? (
                <button
                    type="button"
                    onClick={onSelectUnassigned}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-hover px-3.5 py-2.5 text-left text-[13px] text-ink-secondary hover:text-ink"
                >
                    <ImageOff className="size-4 shrink-0" />
                    <span className="flex-1">
                        Ostatní fotky pacienta mimo sledování:{" "}
                        <strong className="font-semibold">
                            {formatPhotoCount(unassignedCount)}
                        </strong>
                    </span>
                    <span className="flex items-center font-medium">
                        Zobrazit <ChevronRight className="size-4" />
                    </span>
                </button>
            ) : null}

            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {onAddNew ? (
                    <li>
                        <NewLesionCard onClick={onAddNew} />
                    </li>
                ) : null}
                {lesions.map((lesion) => (
                    <li key={lesion.key}>
                        <LesionCard
                            lesion={lesion}
                            onSelect={() => onSelect(lesion.key)}
                        />
                    </li>
                ))}
            </ul>
        </div>
    )
}
