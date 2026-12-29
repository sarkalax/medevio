/**
 * Hledá potvrzení souhlasu ve zdravotním záznamu (HTML), který zapsala tato
 * aplikace: „Souhlas s fotodokumentací: potvrzen v aplikaci 12. 3. 2026“.
 * Vrací datum nejnovějšího potvrzení jako ISO řetězec, nebo null.
 *
 * Záměrně jen z našich zápisů, ne z fotek: fotka s popisem souhlas nedokazuje.
 */

// Mezi „fotodokumentac“ a dvojtečkou může být „í“ i jako HTML entita.
const CONSENT_RE =
    /Souhlas s fotodokumentac[^:]{0,10}:\s*potvrzen v aplikaci\s*(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/g

export function findConsentInRecord(html: string | null | undefined): string | null {
    if (!html) return null
    const text = html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ")
    let latest: number | null = null
    for (const [, day, month, year] of text.matchAll(CONSENT_RE)) {
        // Poledne UTC: datum se v českém pásmu zobrazí jako stejný den
        const time = Date.UTC(Number(year), Number(month) - 1, Number(day), 12)
        if (!Number.isNaN(time) && (latest === null || time > latest)) latest = time
    }
    return latest === null ? null : new Date(latest).toISOString()
}

/** Nejnovější z více dat (ISO), nebo null. */
export function latestDate(dates: (string | null)[]): string | null {
    return dates.reduce<string | null>(
        (latest, date) => (date && (!latest || date > latest) ? date : latest),
        null,
    )
}
