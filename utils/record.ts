import { abcdeShort } from "@/utils/abcde"
import { lesionChange } from "@/utils/change"
import { formatDate, formatDelta, formatMm, formatPhotoCount } from "@/utils/format"
import type { Consent, Lesion } from "@/types/lesions"

/**
 * Obsah zápisu do zdravotního záznamu. Používá ho náhled v dialogu i server,
 * který z něj sestaví HTML (viz record-html.ts), takže lékař vidí přesně to,
 * co se uloží.
 */

export const RECORD_TITLE = "Sledování kožních útvarů"

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

/**
 * Jeden kožní útvar = jedna odrážka zápisu, např.
 * „Névus, záda vlevo: 6 mm (28. 12. 2026); +1 mm (+20 %) od 10. 6. 2026; ABCDE: asymetrie; 2 snímky“.
 * Část před první dvojtečkou je v záznamu tučně (record-html.ts).
 */
export function buildRecordItems(lesions: Lesion[]): string[] {
    const items: string[] = []
    for (const lesion of lesions) {
        const last = lesion.photos[lesion.photos.length - 1]
        if (!last) continue
        const change = lesionChange(lesion)
        const head = lesion.site
            ? `${lesion.label}, ${lowerFirst(lesion.site)}`
            : lesion.label
        const parts: string[] = []
        if (last.sizeMm != null) {
            parts.push(`${formatMm(last.sizeMm)} mm (${formatDate(last.takenAt)})`)
        }
        if (change) {
            parts.push(`${formatDelta(change)} od ${formatDate(change.firstDate)}`)
        }
        if (last.criteria.length) {
            parts.push(
                `ABCDE: ${last.criteria
                    .map((token) => abcdeShort(token).toLowerCase())
                    .join(", ")}`,
            )
        }
        if (last.note) parts.push(`poznámka: ${last.note}`)
        parts.push(formatPhotoCount(lesion.photos.length))
        items.push(`${head}: ${parts.join("; ")}`)
    }
    return items
}

/** Rozdělí odrážku na útvar („Névus, záda vlevo:“) a údaje, aby šel útvar zvýraznit. */
export function splitRecordItem(item: string): { head: string; rest: string } {
    const split = item.indexOf(": ")
    if (split < 0) return { head: "", rest: item }
    return { head: item.slice(0, split + 1), rest: item.slice(split + 2) }
}

/** Text za „Souhlas s fotodokumentací:“ */
export function consentText(consent: Consent): string {
    if (!consent) return "v aplikaci nepotvrzen"
    const text = `potvrzen v aplikaci ${formatDate(consent.confirmedAt)}`
    return consent.earlier ? `${text} (podle dřívějšího zápisu)` : text
}
