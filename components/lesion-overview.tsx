import { LesionCard, NewLesionCard } from "@/components/lesion-card"
import type { Lesion } from "@/types/lesions"

type Props = {
    lesions: Lesion[]
    onSelect: (key: string) => void
    /** Bez této funkce (jen ke čtení) karta „Nový kožní útvar“ není vidět */
    onAddNew?: () => void
}

/** Výchozí obrazovka: všechny sledované kožní útvary pacienta. Lékař si vybere sám. */
export function LesionOverview({
    lesions,
    onSelect,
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
                        ? "Vyberte kožní útvar a porovnejte jeho snímky v čase."
                        : "U pacienta není evidován žádný sledovaný kožní útvar."}
                </p>
            </header>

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
