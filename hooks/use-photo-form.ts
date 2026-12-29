import type { PhotoFormState } from "@/components/side-panel"
import { useState } from "react"

/** Pravý panel: dokud lékař nezačne přidávat fotku, ukazuje jen nápovědu. */
export function usePhotoForm() {
    const [form, setForm] = useState<PhotoFormState>(null)

    /** key se zvýší s každým otevřením, takže formulář začne vždy načisto. */
    function open(startNew: boolean) {
        setForm((current) => ({ key: (current?.key ?? 0) + 1, startNew }))
    }

    return { form, open, close: () => setForm(null) }
}
