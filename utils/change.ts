import type { Lesion, LesionChange } from "@/types/lesions"
import { formatMm, round1 } from "@/utils/format"

/** Změna mezi první a poslední změřenou fotkou. Null, pokud nejsou aspoň dvě měření. */
export function lesionChange(lesion: Lesion): LesionChange | null {
    const measured = lesion.photos.filter((photo) => photo.sizeMm != null)
    if (measured.length < 2) return null
    const first = measured[0]
    const last = measured[measured.length - 1]
    const fromMm = first.sizeMm!
    const toMm = last.sizeMm!
    return {
        firstDate: first.takenAt,
        lastDate: last.takenAt,
        days: Math.round(
            (Date.parse(last.takenAt) - Date.parse(first.takenAt)) / 86_400_000,
        ),
        fromMm,
        toMm,
        deltaMm: round1(toMm - fromMm),
        deltaPct: fromMm > 0 ? Math.round(((toMm - fromMm) / fromMm) * 100) : 0,
    }
}

/**
 * Kontrola zjevného překlepu: nová velikost se od posledního měření liší
 * víc než třikrát. Jen upozornění, lékař může potvrdit.
 */
export function sizeWarning(
    lesion: Lesion | undefined,
    sizeMm: number | null,
): string | null {
    if (!lesion || sizeMm == null) return null
    const last = [...lesion.photos].reverse().find((p) => p.sizeMm != null)
    if (!last || !last.sizeMm) return null
    const ratio = sizeMm / last.sizeMm
    if (ratio > 3 || ratio < 1 / 3) {
        return `Předchozí měření ${formatMm(last.sizeMm)} mm, nyní ${formatMm(sizeMm)} mm. Ověřte hodnotu.`
    }
    return null
}
