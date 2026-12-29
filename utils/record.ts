import { abcdeShort } from "@/utils/abcde"
import { lesionChange } from "@/utils/change"
import { formatDate, formatDelta, formatMm } from "@/utils/format"
import type { Consent, Lesion } from "@/types/lesions"

/**
 * Obsah zápisu do zdravotního záznamu. Používá ho náhled v dialogu i server,
 * který z něj sestaví HTML (viz record-html.ts), takže lékař vidí přesně to,
 * co se uloží.
 */

export const RECORD_TITLE = "Sledování kožních útvarů"
/** Název aplikace v řádku s metadaty (stejný jako nadpis, jako u Mapy vpichů) */
export const RECORD_APP = RECORD_TITLE

/** Jeden kožní útvar = jedna odrážka zápisu. */
export function buildRecordItems(lesions: Lesion[]): string[] {
    const items: string[] = []
    for (const lesion of lesions) {
        const last = lesion.photos[lesion.photos.length - 1]
        if (!last) continue
        const change = lesionChange(lesion)
        const parts = [
            lesion.site ? `${lesion.label} (${lesion.site})` : lesion.label,
            `snímků: ${lesion.photos.length}`,
        ]
        if (last.sizeMm != null) {
            parts.push(
                `poslední velikost ${formatMm(last.sizeMm)} mm (${formatDate(last.takenAt)})`,
            )
        }
        if (change) {
            parts.push(
                `změna od ${formatDate(change.firstDate)}: ${formatDelta(change)}`,
            )
        }
        if (last.criteria.length) {
            parts.push(
                `ABCDE: ${last.criteria
                    .map((token) => abcdeShort(token).toLowerCase())
                    .join(", ")}`,
            )
        }
        if (last.note) parts.push(`poznámka: ${last.note}`)
        items.push(parts.join("; "))
    }
    return items
}

/** Text za „Souhlas s fotodokumentací:“ */
export function consentText(consent: Consent): string {
    if (!consent) return "v aplikaci nepotvrzen"
    const text = `potvrzen v aplikaci ${formatDate(consent.confirmedAt)}`
    return consent.earlier ? `${text} (podle dřívějšího zápisu)` : text
}
