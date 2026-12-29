"use server"

import { ACCESS_DENIED, hasAccess } from "@/lib/access"
import {
    getRequest,
    MedevioError,
    putClinicRecord,
    UUID_RE,
} from "@/lib/medevio"
import { WRITE_ERRORS } from "@/constants/write-errors"
import { formatDateTime } from "@/utils/format"
import { consentText } from "@/utils/record"
import { nextRecordVersion, recordBlockHtml } from "@/utils/record-html"
import { z } from "zod"

/**
 * Zápis shrnutí do zdravotního záznamu požadavku. Klient posílá jen odrážky
 * a datum potvrzení souhlasu. Nadpis, verzi, čas a HTML sestaví server.
 *
 * Postup: 1. načíst stávající záznam, 2. připojit nový blok na konec,
 * 3. uložit celý text s původní viditelností pro pacienta.
 *
 * Serverovou akci jde zavolat i přímým POST požadavkem, proto nejdřív kontrola přístupu.
 */

const inputSchema = z.object({
    requestId: z.string().regex(UUID_RE),
    items: z.array(z.string().trim().min(1).max(1000)).min(1).max(50),
    consentConfirmedAt: z.iso.datetime().nullable(),
    /** Souhlas převzatý z dřívějšího zápisu, ne potvrzený při této návštěvě */
    consentEarlier: z.boolean(),
})

export type SaveRecordInput = z.infer<typeof inputSchema>
export type SaveRecordResult =
    | { ok: true; version: number; savedAt: string }
    | { ok: false; message: string }

export async function saveRecord(input: SaveRecordInput): Promise<SaveRecordResult> {
    if (!(await hasAccess())) return { ok: false, message: ACCESS_DENIED }

    const parsed = inputSchema.safeParse(input)
    if (!parsed.success) {
        return { ok: false, message: "Zápis má neplatný obsah." }
    }
    const { requestId, items, consentConfirmedAt, consentEarlier } = parsed.data

    try {
        const request = await getRequest(requestId)
        const existing = request.clinicMedicalRecord ?? ""
        const version = nextRecordVersion(existing)
        const savedAt = formatDateTime(new Date().toISOString())
        const block = recordBlockHtml({
            items,
            consent: consentText(
                consentConfirmedAt
                    ? { confirmedAt: consentConfirmedAt, earlier: consentEarlier }
                    : null,
            ),
            version,
            savedAt,
        })

        await putClinicRecord(requestId, {
            text: existing + block,
            visibleToPatient: request.clinicMedicalRecordVisibleToPatient ?? false,
        })
        return { ok: true, version, savedAt }
    } catch (error) {
        if (!(error instanceof MedevioError)) throw error
        // Do logu jen druh chyby a stav, nikdy obsah záznamu.
        console.error("Medevio: zápis záznamu selhal", error.kind, error.status, error.code)
        return { ok: false, message: WRITE_ERRORS[error.kind] }
    }
}
