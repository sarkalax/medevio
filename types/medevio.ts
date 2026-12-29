/**
 * Tvary odpovědí Medevio API, které aplikace používá.
 * Jen rozhraní, žádná logika. Pole podle dokumentace; vše, co nemusí přijít, je volitelné.
 */

export interface MedevioPerson {
    name?: string | null
    surname?: string | null
}

/** Příloha požadavku (v API pod `medicalRecords`). */
export interface MedevioAttachment {
    id: string
    description?: string | null
    contentType: string
    createdAt: string
    /** Podepsaná adresa pro zobrazení, platí hodiny */
    url: string
    visibleToPatient?: boolean | null
    createdBy?: MedevioPerson | null
}

export interface MedevioPatient extends MedevioPerson {
    dob?: string | null
}

/** Detail požadavku: `GET .../patientRequests/{id}`. */
export interface MedevioRequest {
    id: string
    title?: string | null
    createdAt: string
    /** HTML zdravotního záznamu návštěvy */
    clinicMedicalRecord?: string | null
    clinicMedicalRecordVisibleToPatient?: boolean | null
    medicalRecords?: MedevioAttachment[] | null
    patient?: MedevioPatient | null
    /** Typ požadavku, např. „Kontrola znamének“ */
    userECRF?: { name?: string | null } | null
}

/** Řádek ze seznamu požadavků pacienta (bez příloh). */
export interface MedevioRequestRow {
    id: string
}

/** Tělo chybové odpovědi API. */
export interface MedevioErrorBody {
    error?: string | null
    code?: string | null
}
