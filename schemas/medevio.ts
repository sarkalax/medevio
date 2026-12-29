import { z } from "zod"

/**
 * Schémata odpovědí Medevio API. Ruční a záměrně malá: popisují jen pole, která
 * aplikace používá, a nepovinná pole jsou nullish. Skutečné odpovědi se mohou od
 * dokumentace lišit, proto vše ověřujeme na hranici (viz medevio.ts) a chybu
 * ukážeme srozumitelně, ne jako záhadné `undefined` v UI.
 */

const person = z
    .object({
        name: z.string().nullish(),
        surname: z.string().nullish(),
    })
    .nullish()

/** Jedna příloha požadavku (v API pod názvem `medicalRecords`). */
export const medicalRecordSchema = z.object({
    id: z.string(),
    description: z.string().nullish(),
    contentType: z.string(),
    createdAt: z.string(),
    url: z.string(),
    visibleToPatient: z.boolean().nullish(),
    createdBy: person,
})

export const requestDetailSchema = z.object({
    id: z.string(),
    title: z.string().nullish(),
    createdAt: z.string(),
    clinicMedicalRecord: z.string().nullish(),
    // Při zápisu ji zachováváme. Když chybí, zapisujeme jako skryté před pacientem.
    clinicMedicalRecordVisibleToPatient: z.boolean().nullish(),
    // Přílohy se ověřují po jedné (medevio.ts): jedna vadná nesmí shodit celý požadavek.
    medicalRecords: z.array(z.unknown()).nullish(),
    patient: z
        .object({
            name: z.string().nullish(),
            surname: z.string().nullish(),
            dob: z.string().nullish(),
        })
        .nullish(),
    userECRF: z
        .object({
            name: z.string().nullish(),
        })
        .nullish(),
})

/** Řádek ze seznamu požadavků pacienta (bez příloh). */
export const requestRowSchema = z.object({ id: z.string() })

export const errorBodySchema = z.object({
    error: z.string().nullish(),
    code: z.string().nullish(),
})

export type RequestDetail = z.infer<typeof requestDetailSchema>
