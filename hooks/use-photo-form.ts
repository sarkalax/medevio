import type { PhotoFormState } from "@/components/side-panel"
import { useState } from "react"

/** Pravý panel: dokud lékař nezačne přidávat fotku, ukazuje jen nápovědu. */
export function usePhotoForm() {
    const [form, setForm] = useState<PhotoFormState>(null)
    /** Ve formuláři je vybraná fotka, která ještě není uložená */
    const [hasUnsavedPhoto, setHasUnsavedPhoto] = useState(false)

    /** key se zvýší s každým otevřením, takže formulář začne vždy načisto. */
    function open(startNew: boolean) {
        setForm((current) => ({ key: (current?.key ?? 0) + 1, startNew }))
        setHasUnsavedPhoto(false)
    }

    function close() {
        setForm(null)
        setHasUnsavedPhoto(false)
    }

    return { form, open, close, hasUnsavedPhoto, setHasUnsavedPhoto }
}
