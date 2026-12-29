/**
 * Doménové typy aplikace: fotky, kožní útvary, souhlas.
 * Jen rozhraní, žádná logika.
 */

/** Jedno zaškrtávací kritérium pomůcky ABCDE (např. písmeno A). */
export interface Criterion {
    /** Písmeno ukládané do popisu fotky */
    token: string
    /** Plný název pro formulář */
    name: string
    /** Krátký název pro štítky, tabulku a zápis do záznamu */
    short: string
    /** Vysvětlivka pod zaškrtávátkem */
    help: string
}

/** Fotka (příloha požadavku) tak, jak ji aplikace používá. */
export interface Photo {
    id: string
    /** Adresa pro zobrazení (v Medevio podepsaná, platí hodiny) */
    url: string
    contentType: string
    /** Kdy byla fotka přidána do Medevio */
    takenAt: string
    /** Surový popis přílohy */
    description: string | null
    uploadedBy: string | null
    visibleToPatient: boolean
    requestId: string
}

/** Fotka přiřazená ke kožnímu útvaru, s údaji přečtenými z popisu. */
export interface LesionPhoto extends Photo {
    sizeMm: number | null
    note: string
    /** Písmena ABCDE, která lékař zaškrtl */
    criteria: string[]
}

export interface Lesion {
    key: string
    label: string
    site: string
    /** Od nejstarší po nejnovější */
    photos: LesionPhoto[]
}

export interface LesionChange {
    firstDate: string
    lastDate: string
    days: number
    fromMm: number
    toMm: number
    deltaMm: number
    deltaPct: number
}

/**
 * Souhlas pacienta s fotodokumentací. Lékař ho potvrdí v aplikaci, nebo ho
 * aplikace převezme z dřívějšího zápisu (earlier), kde je řádek
 * „Souhlas s fotodokumentací: potvrzen v aplikaci {datum}“.
 */
export type Consent = {
    confirmedAt: string
    /** Převzato z dřívějšího zápisu, ne potvrzeno při této návštěvě */
    earlier?: boolean
} | null

/** Které fotky má lékař právě vybrané k porovnání (před / po). */
export interface PhotoChoice {
    before?: string
    after?: string
}
