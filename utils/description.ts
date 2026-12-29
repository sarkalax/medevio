import { normalizeAbcde } from "@/utils/abcde"
import { formatMm } from "@/utils/format"

/**
 * Popis fotky = jediné místo, kam aplikace ukládá stav kožního útvaru (nemá databázi):
 *
 *   [Kožní útvar] Névus | Záda vlevo | 8 mm | ABCDE: A, B, D | poznámka
 *
 * Přílohy bez prefixu (např. od pacienta) nejsou součástí sledování a aplikace je nezobrazuje.
 */

export const LESION_PREFIX = "[Kožní útvar]"

/** Starší verze aplikace psaly „[Léze]“; takové popisy se pořád čtou. */
const LEGACY_PREFIXES = ["[Léze]"]

/** Segment s kritérii; „Znaménko:“ psaly starší verze aplikace. */
const ABCDE_SEGMENT = /^(?:ABCDE|Znaménko)\s*:\s*(.*)$/i

const clean = (value: string) => value.replace(/\s*[|\r\n]+\s*/g, " ").trim()

export interface DescriptionFields {
    label: string
    site: string
    sizeMm: number | null
    note: string
    /** Zaškrtnutá písmena ABCDE */
    criteria: string[]
}

export function formatDescription(
    input: Omit<DescriptionFields, "criteria"> &
        Partial<Pick<DescriptionFields, "criteria">>,
): string {
    const size = input.sizeMm != null ? `${formatMm(input.sizeMm)} mm` : ""
    const abcde = `ABCDE: ${normalizeAbcde(input.criteria ?? []).join(", ")}`
    return [
        `${LESION_PREFIX} ${clean(input.label)}`,
        clean(input.site),
        size,
        abcde.trim(),
        clean(input.note),
    ]
        .join(" | ")
        .replace(/(?:\s*\|)+\s*$/, "")
}

export function parseDescription(
    description: string | null,
): DescriptionFields | null {
    if (!description) return null
    const prefix = [LESION_PREFIX, ...LEGACY_PREFIXES].find((item) =>
        description.startsWith(item),
    )
    if (!prefix) return null
    const parts = description
        .slice(prefix.length)
        .split("|")
        .map((part) => part.trim())
    const label = parts[0] ?? ""
    if (!label) return null
    const sizeMatch = (parts[2] ?? "").match(/^(\d+(?:[.,]\d+)?)\s*mm$/i)

    // Segment s kritérii je nepovinný: když chybí, poznámka začíná hned za velikostí
    const segment = ABCDE_SEGMENT.exec(parts[3] ?? "")
    const criteria = segment ? normalizeAbcde(segment[1].split(",")) : []
    const skip = segment ? 4 : 3

    return {
        label,
        site: parts[1] ?? "",
        sizeMm: sizeMatch ? Number(sizeMatch[1].replace(",", ".")) : null,
        // prázdné sloty se přeskočí, ať se v poznámce neobjeví oddělovač
        note: parts.slice(skip).filter(Boolean).join(" | "),
        criteria,
    }
}
