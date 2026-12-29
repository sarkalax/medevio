import { parseDescription } from "@/utils/description"
import type { Lesion, Photo } from "@/types/lesions"

/** Klíč kožního útvaru = název + místo. Bez diakritických úprav, jen sjednocení velikosti písmen a mezer. */
export function lesionKey(label: string, site: string): string {
    return `${label}|${site}`
        .toLocaleLowerCase("cs")
        .replace(/\s+/g, " ")
        .trim()
}

/**
 * Rozdělí fotky na kožní útvary (podle popisu) a na nepřiřazené.
 * Fotky v každém útvaru jsou od nejstarší, útvary od toho s nejnovější fotkou.
 */
export function groupPhotos(photos: Photo[]): {
    lesions: Lesion[]
    unassigned: Photo[]
} {
    const map = new Map<string, Lesion>()
    const unassigned: Photo[] = []
    const sorted = [...photos].sort(
        (a, b) => Date.parse(a.takenAt) - Date.parse(b.takenAt),
    )
    for (const photo of sorted) {
        const parsed = parseDescription(photo.description)
        if (!parsed) {
            unassigned.push(photo)
            continue
        }
        const key = lesionKey(parsed.label, parsed.site)
        let lesion = map.get(key)
        if (!lesion) {
            lesion = {
                key,
                label: parsed.label,
                site: parsed.site,
                photos: [],
            }
            map.set(key, lesion)
        }
        lesion.photos.push({
            ...photo,
            sizeMm: parsed.sizeMm,
            note: parsed.note,
            criteria: parsed.criteria,
        })
    }
    const lesions = [...map.values()].sort(
        (a, b) =>
            Date.parse(b.photos[b.photos.length - 1].takenAt) -
            Date.parse(a.photos[a.photos.length - 1].takenAt),
    )
    return { lesions, unassigned }
}
