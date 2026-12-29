import type { NewPhotoInput } from "@/forms/add-photo-form"
import { uploadPhoto } from "@/operations/upload-photo"
import { compressImage } from "@/utils/compress-image"
import { formatDescription } from "@/utils/description"
import { lesionKey } from "@/utils/group"
import type { Lesion, Photo } from "@/types/lesions"

/**
 * Z údajů formuláře sestaví novou fotku. Popis fotky nese údaje o kožním útvaru.
 * S requestId se fotka nahraje do Medevio (jinak, v ukázce, zůstane jen v prohlížeči).
 * Když nahrání selže, vyhodí chybu s hláškou pro lékaře a formulář ji ukáže.
 */
export async function createPhoto(
    input: NewPhotoInput,
    existing: Lesion | undefined,
    requestId: string | null,
): Promise<{ photo: Photo; label: string; key: string }> {
    const label = existing?.label ?? input.label.trim()
    const site = existing?.site ?? input.site
    const description = formatDescription({
        label,
        site,
        sizeMm: input.sizeMm,
        criteria: input.criteria,
        note: input.note.trim(),
    })
    const photo: Photo = {
        id: crypto.randomUUID(),
        url: "",
        contentType: "image/jpeg",
        takenAt: new Date().toISOString(),
        description,
        uploadedBy: "Vy",
        visibleToPatient: false,
        requestId: requestId ?? "demo",
    }

    const blob = await compressImage(input.file)
    photo.url = URL.createObjectURL(blob)
    if (requestId) {
        const data = new FormData()
        data.set("requestId", requestId)
        data.set("description", description)
        data.set("file", new File([blob], "foto.jpg", { type: "image/jpeg" }))
        const result = await uploadPhoto(data)
        if (!result.ok) {
            URL.revokeObjectURL(photo.url)
            throw new Error(result.message)
        }
        if (result.saved) {
            photo.id = result.saved.id
            photo.takenAt = result.saved.createdAt
        }
    }
    return { photo, label, key: lesionKey(label, site) }
}
