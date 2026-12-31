import { RECORD_TITLE, splitRecordItem } from "@/utils/record"

/**
 * HTML bloku zápisu ve stylu Mapy vpichů: nadpis s verzí a časem, odrážky,
 * souhlas a oddělovač. Každé uložení přidá nový blok.
 */

const escapeHtml = (text: string) =>
    text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")

// Medevio může pomlčku uložit i jako entitu, proto více variant.
const VERSION_RE = new RegExp(
    `${RECORD_TITLE}\\s*(?:–|&ndash;|&#8211;|-)\\s*verze\\s*(\\d+)`,
    "gi",
)

/** Další číslo verze podle bloků, které už v záznamu jsou. */
export function nextRecordVersion(existingHtml: string): number {
    let max = 0
    for (const match of existingHtml.matchAll(VERSION_RE)) {
        max = Math.max(max, Number(match[1]))
    }
    return max + 1
}

export function recordBlockHtml({
    items,
    consent,
    version,
    savedAt,
}: {
    items: string[]
    consent: string
    version: number
    savedAt: string
}): string {
    return [
        `<h3>${RECORD_TITLE} – verze ${version} (${escapeHtml(savedAt)})</h3>`,
        `<ul>${items.map((item) => `<li>${itemHtml(item)}</li>`).join("")}</ul>`,
        `<p><strong>Souhlas s fotodokumentací:</strong> ${escapeHtml(consent)}</p>`,
        "<p><em>Snímky jsou v přílohách požadavků pacienta.</em></p>",
        "<hr>",
    ].join("")
}

/** Odrážka „Névus, záda vlevo: 6 mm…“ s útvarem tučně. */
function itemHtml(item: string): string {
    const { head, rest } = splitRecordItem(item)
    if (!head) return escapeHtml(rest)
    return `<strong>${escapeHtml(head)}</strong> ${escapeHtml(rest)}`
}
