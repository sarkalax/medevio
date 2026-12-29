import { saveRecord } from "@/operations/save-record"
import type { Consent } from "@/types/lesions"
import { useState, useTransition } from "react"

type Saved = { version: number; savedAt: string }

/** Odeslání zápisu na server: stav ukládání a srozumitelná chyba pro dialog. */
export function useSaveRecord(requestId: string | null) {
    const [saving, startSaving] = useTransition()
    const [error, setError] = useState<string | null>(null)

    function save(items: string[], consent: Consent, onSaved: (saved: Saved) => void) {
        if (!requestId) return
        setError(null)
        startSaving(async () => {
            try {
                const result = await saveRecord({
                    requestId,
                    items,
                    consentConfirmedAt: consent?.confirmedAt ?? null,
                    consentEarlier: consent?.earlier ?? false,
                })
                if (result.ok) onSaved(result)
                else setError(result.message)
            } catch {
                setError("Spojení se serverem selhalo. Zápis se neuložil.")
            }
        })
    }

    return { saving, error, save, clearError: () => setError(null) }
}
