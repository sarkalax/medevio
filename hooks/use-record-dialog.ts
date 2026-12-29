import { useSaveRecord } from "@/hooks/use-save-record"
import type { Consent } from "@/types/lesions"
import { useState } from "react"

/**
 * Dialog „Připravit zápis“: otevření s dnešním datem, uložení do Medevio
 * (v ukázce jen hláška) a počet fotek uložených při této návštěvě.
 */
export function useRecordDialog({
    requestId,
    consent,
    onDone,
}: {
    /** null = ukázka, nic se neukládá */
    requestId: string | null
    consent: Consent
    /** Hláška pro lékaře po uložení */
    onDone: (message: string) => void
}) {
    const [open, setOpen] = useState(false)
    // Datum se zjišťuje až při kliknutí. new Date() při renderu by Next.js (cacheComponents) zamrazil.
    const [todayIso, setTodayIso] = useState<string | null>(null)
    const [addedCount, setAddedCount] = useState(0)
    const record = useSaveRecord(requestId)

    function prepare() {
        setTodayIso(new Date().toISOString())
        setOpen(true)
    }

    function close() {
        if (record.saving) return
        record.clearError()
        setOpen(false)
    }

    function confirm(items: string[]) {
        if (!requestId) {
            setOpen(false)
            onDone("Ukázkový režim: zápis by se přidal na konec záznamu návštěvy.")
            return
        }
        record.save(items, consent, ({ version, savedAt }) => {
            setOpen(false)
            onDone(`Uloženo do záznamu jako verze ${version} · ${savedAt}`)
        })
    }

    return {
        open,
        todayIso,
        addedCount,
        saving: record.saving,
        error: record.error,
        prepare,
        close,
        confirm,
        noteAdded: () => setAddedCount((count) => count + 1),
    }
}
