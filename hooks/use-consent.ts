import type { Consent } from "@/types/lesions"
import { useState } from "react"

/** Souhlas s fotodokumentací a dialog pro jeho potvrzení. */
export function useConsent(initialConsent: Consent) {
    const [consent, setConsent] = useState<Consent>(initialConsent)
    const [dialogOpen, setDialogOpen] = useState(false)

    function confirm() {
        // Datum až při kliknutí, ne při renderu (cacheComponents by ho zamrazil)
        setConsent({ confirmedAt: new Date().toISOString() })
        setDialogOpen(false)
    }

    return {
        consent,
        dialogOpen,
        request: () => setDialogOpen(true),
        closeDialog: () => setDialogOpen(false),
        confirm,
    }
}
