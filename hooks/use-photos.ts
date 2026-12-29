import type { NewPhotoInput } from "@/forms/add-photo-form"
import { createPhoto } from "@/operations/create-photo"
import type { Photo } from "@/types/lesions"
import { groupPhotos } from "@/utils/group"
import { useMemo, useState } from "react"

/**
 * Fotky pacienta seskupené do kožních útvarů. Nová fotka se nahraje do Medevio
 * (s requestId) a přidá se k seznamu, takže se nemusí znovu načítat celá stránka.
 */
export function usePhotos(initialPhotos: Photo[], requestId: string | null) {
    const [photos, setPhotos] = useState<Photo[]>(initialPhotos)
    const { lesions, unassigned } = useMemo(() => groupPhotos(photos), [photos])

    /** Uloží fotku. Při chybě vyhodí Error s hláškou pro lékaře (formulář ji ukáže). */
    async function addPhoto(input: NewPhotoInput) {
        const existing = lesions.find((item) => item.key === input.lesionKey)
        const { photo, label, key } = await createPhoto(input, existing, requestId)
        setPhotos((current) => [...current, photo])
        return { label, key }
    }

    return { lesions, unassigned, addPhoto }
}
