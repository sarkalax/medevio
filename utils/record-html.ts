import { RECORD_APP, RECORD_TITLE } from "@/utils/record"

/**
 * HTML bloku zápisu ve stylu Mapy vpichů: nadpis s verzí, řádek s metadaty,
 * odrážky, souhlas a oddělovač. Každé uložení přidá nový blok.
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
        `<h3>${RECORD_TITLE} – verze ${version}</h3>`,
        `<p><em>${RECORD_APP} · uloženo ${escapeHtml(savedAt)} · snímky v přílohách požadavků pacienta</em></p>`,
        `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`,
        `<p><strong>Souhlas s fotodokumentací:</strong> ${escapeHtml(consent)}</p>`,
        "<hr>",
    ].join("")
}
