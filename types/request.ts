/** Požadavek, ke kterému se ukládají fotky a zápis (otevřený v Medevio). */
export type RequestTarget = {
    /** Typ požadavku (např. „Kontrola znamének“), jinak jeho název */
    label: string
    /** Kdy požadavek vznikl (ISO) */
    createdAt: string
    /** Stáří požadavku ve dnech, spočítané na serveru při načtení */
    ageDays: number
}
