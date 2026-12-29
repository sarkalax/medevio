import type { Consent } from "@/types/lesions"
import { Button } from "@/ui"
import { formatDate } from "@/utils/format"
import { ShieldAlert, ShieldCheck } from "lucide-react"

/**
 * Stav souhlasu nad formulářem: bez souhlasu výzva k potvrzení, převzatý
 * souhlas jen s datem (platí dál). Potvrzený dnes = nic.
 */
export function ConsentNotice({
    consent,
    onRequestConsent,
}: {
    consent: Consent
    onRequestConsent: () => void
}) {
    if (!consent) {
        return (
            <div className="flex flex-col gap-2 rounded-xl bg-soft-yellow px-3 py-2.5 text-[13px] text-warning">
                <p className="flex items-start gap-2">
                    <ShieldAlert className="mt-0.5 size-4" />
                    <span>
                        Souhlas s fotodokumentací zatím není potvrzen. Bez něj nelze
                        fotku přidat.
                    </span>
                </p>
                <Button size="sm" onClick={onRequestConsent} className="self-start">
                    Potvrdit souhlas
                </Button>
            </div>
        )
    }
    if (!consent.earlier) return null
    return (
        <p className="flex items-start gap-2 rounded-xl bg-hover px-3 py-2 text-xs leading-5 text-ink-secondary">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary-pressed" />
            <span>
                Souhlas potvrzen{" "}
                <span className="whitespace-nowrap">{formatDate(consent.confirmedAt)}</span> (podle
                dřívějšího zápisu).
            </span>
        </p>
    )
}
