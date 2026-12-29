import type { LesionChange } from "@/types/lesions"

/** Formátování čísel a dat pro češtinu. Žádná jiná logika. */

export const round1 = (value: number) => Math.round(value * 10) / 10

export function formatMm(value: number): string {
    return String(round1(value)).replace(".", ",")
}

export function formatDate(iso: string): string {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return iso
    return date.toLocaleDateString("cs-CZ", {
        day: "numeric",
        month: "numeric",
        year: "numeric",
        timeZone: "Europe/Prague",
    })
}

/** Datum a čas v českém pásmu, např. „28. 12. 2026 14:05“ (i když server běží v UTC). */
export function formatDateTime(iso: string): string {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return iso
    return `${formatDate(iso)} ${date.toLocaleTimeString("cs-CZ", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Prague",
    })}`
}

/** Např. „+3,2 mm (+53 %)“. Jen popis změny, nic se nehodnotí. */
export function formatDelta(change: LesionChange): string {
    const sign = change.deltaMm > 0 ? "+" : change.deltaMm < 0 ? "−" : "±"
    return `${sign}${formatMm(Math.abs(change.deltaMm))} mm (${sign}${Math.abs(change.deltaPct)} %)`
}

/** Např. „1 snímek“, „3 snímky“, „5 snímků“. */
export function formatPhotoCount(count: number): string {
    const word = count === 1 ? "snímek" : count >= 2 && count < 5 ? "snímky" : "snímků"
    return `${count} ${word}`
}

/** Délka období slovy, např. „5 měsíců“. */
export function formatSpan(days: number): string {
    if (days < 45) return `${days} dní`
    const months = Math.round(days / 30.4)
    if (months < 24)
        return months === 1
            ? "1 měsíc"
            : months < 5
              ? `${months} měsíce`
              : `${months} měsíců`
    return `${Math.round((days / 365) * 10) / 10} let`.replace(".", ",")
}
