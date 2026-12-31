import { get, getRequest } from "@/lib/medevio"
import {
    medicalRecordSchema,
    requestRowSchema,
    type RequestDetail,
} from "@/schemas/medevio"
import type { Photo } from "@/types/lesions"
import type { RequestTarget } from "@/types/request"
import { findConsentInRecord, latestDate } from "@/utils/consent"
import { parseDescription } from "@/utils/description"
import "server-only"
import { z } from "zod"

/** Kolik dalších požadavků pacienta procházíme kvůli fotkám */
const MAX_REQUESTS = 25
const CONCURRENCY = 5

function fullName(
    person:
        | { name?: string | null; surname?: string | null }
        | null
        | undefined,
) {
    return `${person?.name ?? ""} ${person?.surname ?? ""}`.trim()
}

/**
 * Fotky kožních útvarů z příloh požadavku. Vadnou přílohu přeskočí.
 * Přílohy bez značky [Kožní útvar] (od pacienta, dokumenty, jiné fotky) do prohlížeče
 * vůbec nepošle: aplikace z dat pacienta ukazuje jen to, co sleduje.
 */
function toPhotos(request: RequestDetail): {
    photos: Photo[]
    invalid: number
} {
    const photos: Photo[] = []
    let invalid = 0
    for (const raw of request.medicalRecords ?? []) {
        const parsed = medicalRecordSchema.safeParse(raw)
        if (!parsed.success) {
            invalid += 1
            continue
        }
        const record = parsed.data
        if (!record.contentType.startsWith("image/")) continue
        if (!parseDescription(record.description ?? null)) continue
        photos.push({
            id: record.id,
            url: record.url,
            contentType: record.contentType,
            takenAt: record.createdAt,
            description: record.description ?? null,
            uploadedBy: fullName(record.createdBy) || null,
            visibleToPatient: record.visibleToPatient ?? false,
            requestId: request.id,
        })
    }
    return { photos, invalid }
}

export type RequestData = {
    patient: { name: string; dob: string | null }
    /** Otevřený požadavek, ke kterému se ukládají fotky a zápis */
    request: RequestTarget
    photos: Photo[]
    /** Kolik požadavků nebo příloh se nepodařilo načíst */
    skipped: number
    /** Pacient má víc požadavků, než kolik procházíme */
    truncated: boolean
    /** Datum posledního potvrzení souhlasu v našich dřívějších zápisech (ISO), nebo null */
    consentConfirmedAt: string | null
}

/** Všechny fotky pacienta z otevřeného požadavku i z jeho dřívějších požadavků. */
export async function loadRequestData(requestId: string): Promise<RequestData> {
    // Otevřený požadavek a seznam ostatních na sobě nezávisí: načteme je současně
    const [current, others] = await Promise.all([
        getRequest(requestId),
        get(
            `/patientRequests/${requestId}/patient-requests`,
            z.array(requestRowSchema),
            {
                limit: "100",
                hasMedicalRecord: "true",
            },
        ),
    ])
    const first = toPhotos(current)
    const photos = [...first.photos]
    let skipped = first.invalid
    const consents = [findConsentInRecord(current.clinicMedicalRecord)]

    const ids = others.map((item) => item.id).filter((id) => id !== requestId)
    const queue = ids.slice(0, MAX_REQUESTS)

    for (let i = 0; i < queue.length; i += CONCURRENCY) {
        const batch = await Promise.allSettled(
            queue.slice(i, i + CONCURRENCY).map((id) => getRequest(id)),
        )
        for (const result of batch) {
            if (result.status === "fulfilled") {
                const extra = toPhotos(result.value)
                photos.push(...extra.photos)
                skipped += extra.invalid
                consents.push(
                    findConsentInRecord(result.value.clinicMedicalRecord),
                )
            } else {
                skipped += 1
            }
        }
    }

    return {
        patient: {
            name: fullName(current.patient) || "Pacient",
            dob: current.patient?.dob ?? null,
        },
        request: {
            label: current.userECRF?.name || current.title || "bez názvu",
            createdAt: current.createdAt,
            // Až po načtení dat: čas se čte za běhu požadavku, ne při předrenderu
            ageDays: Math.max(
                0,
                Math.floor(
                    (Date.now() - Date.parse(current.createdAt)) / 86_400_000,
                ),
            ),
        },
        photos,
        skipped,
        truncated: ids.length > MAX_REQUESTS,
        consentConfirmedAt: latestDate(consents),
    }
}
