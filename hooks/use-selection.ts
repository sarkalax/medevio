import type { CompareMode } from "@/components/compare"
import { OVERVIEW, UNASSIGNED } from "@/constants/views"
import type { Lesion, PhotoChoice } from "@/types/lesions"
import { useState } from "react"

export type View = "overview" | "unassigned" | "lesion"

/** Co je otevřené uprostřed (přehled, fotky bez útvaru, útvar) a jak se porovnává. */
export function useSelection(lesions: Lesion[]) {
    // Výchozí je přehled: lékař si kožní útvar vybere sám
    const [selected, setSelected] = useState<string>(OVERVIEW)
    const [mode, setMode] = useState<CompareMode>("side")
    // Vybrané fotky k porovnání, zvlášť pro každý kožní útvar
    const [choices, setChoices] = useState<Record<string, PhotoChoice>>({})

    const lesion = lesions.find((item) => item.key === selected) ?? null
    const view: View = lesion
        ? "lesion"
        : selected === UNASSIGNED
          ? "unassigned"
          : "overview"

    function choose(key: string, next: PhotoChoice) {
        setChoices((current) => ({
            ...current,
            [key]: { ...current[key], ...next },
        }))
    }

    /** Otevře útvar a porovnání vrátí na první a poslední fotku (např. po přidání fotky). */
    function openFresh(key: string) {
        setChoices((current) => ({ ...current, [key]: {} }))
        setSelected(key)
    }

    return {
        selected,
        lesion,
        view,
        select: setSelected,
        openFresh,
        mode,
        setMode,
        choiceFor: (key: string) => choices[key] ?? {},
        choose,
    }
}
