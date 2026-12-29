"use server"

import { WRITE_ERRORS } from "@/constants/write-errors"
import { ACCESS_DENIED, hasAccess } from "@/lib/access"
import { MedevioError, post, UUID_RE } from "@/lib/medevio"
import { medicalRecordSchema } from "@/schemas/medevio"
import { LESION_PREFIX } from "@/utils/description"
import { z } from "zod"

/**
 * Nahraje fotku jako přílohu požadavku, stejně jako jsme ověřily v Postmanu:
 * 1. odkaz pro nahrání, 2. PUT souboru na odkaz, 3. vytvoření přílohy s popisem.
 * Příloha je skrytá před pacientem. V Medevio ji nejde upravit ani smazat.
 *
 * Serverovou akci jde zavolat i přímým POST požadavkem, proto nejdřív kontrola přístupu.
 */

const MAX_BYTES = 5 * 1024 * 1024
const TYPES = ["image/jpeg", "image/png", "image/webp"]

const inputSchema = z.object({
    requestId: z.string().regex(UUID_RE),
    description: z.string().startsWith(LESION_PREFIX).max(500),
    file: z
        .instanceof(File)
        .refine((file) => file.size > 0 && file.size <= MAX_BYTES)
        .refine((file) => TYPES.includes(file.type)),
})

const uploadLinkSchema = z.object({ url: z.url(), fileHash: z.string() })

export type UploadPhotoResult =
    | { ok: true; saved: { id: string; url: string; createdAt: string } | null }
    | { ok: false; message: string }

export async function uploadPhoto(formData: FormData): Promise<UploadPhotoResult> {
    if (!(await hasAccess())) return { ok: false, message: ACCESS_DENIED }

    const parsed = inputSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) {
        return { ok: false, message: "Snímek nebo jeho popis nejsou platné (max. 5 MB, JPEG/PNG/WebP)." }
    }
    const { requestId, description, file } = parsed.data
    const base = `/patientRequests/${requestId}/attachments`

    try {
        const link = await post(`${base}/upload-link`, { contentType: file.type }, uploadLinkSchema)

        // Úložiště souborů: bez API klíče, typ musí sedět s typem z kroku 1.
        const stored = await fetch(link.url, {
            method: "PUT",
            headers: { "Content-Type": file.type },
            body: file,
        }).catch(() => null)
        if (!stored?.ok) {
            throw new MedevioError("unavailable", `Úložiště vrátilo ${stored?.status ?? "chybu"}.`)
        }

        const created = await post(
            base,
            {
                fileHash: link.fileHash,
                contentType: file.type,
                description,
                categoryType: "MEDICAL_REPORT",
                visibleToPatient: false,
            },
            z.unknown(),
        )
        // Když odpověď nemá čekaný tvar, fotka je i tak uložená. Prohlížeč ukáže svůj náhled.
        const record = medicalRecordSchema.safeParse(created)
        return {
            ok: true,
            saved: record.success
                ? { id: record.data.id, url: record.data.url, createdAt: record.data.createdAt }
                : null,
        }
    } catch (error) {
        if (!(error instanceof MedevioError)) throw error
        console.error("Medevio: nahrání fotky selhalo", error.kind, error.status, error.code)
        return { ok: false, message: WRITE_ERRORS[error.kind] }
    }
}
