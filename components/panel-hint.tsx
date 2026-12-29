import type { Lesion } from "@/types/lesions"
import { Button } from "@/ui"
import { Camera, Plus } from "lucide-react"

type Props = {
    /** Otevřený kožní útvar, nebo žádný (přehled, fotky bez útvaru) */
    lesion: Lesion | null
    /** Otevře formulář: pro otevřený útvar, nebo (startNew) pro nový */
    onOpenForm: (startNew: boolean) => void
}

/** Pravý panel, dokud lékař nezačne přidávat fotku: nápověda a jedna hlavní akce. */
export function PanelHint({ lesion, onOpenForm }: Props) {
    return (
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong bg-hover px-4 py-8 text-center">
            <span className="grid size-11 place-items-center rounded-full bg-surface text-primary-pressed">
                <Camera className="size-5" />
            </span>
            {lesion ? (
                <>
                    <p className="text-[15px] font-semibold">
                        Nová fotka k útvaru „{lesion.label}“
                    </p>
                    <p className="text-[13px] leading-5 text-ink-secondary">
                        Vyfoťte kožní útvar, zadejte největší rozměr a
                        zaškrtněte kritéria ABCDE.
                    </p>
                    <Button size="md" onClick={() => onOpenForm(false)}>
                        <Camera /> Přidat fotku
                    </Button>
                    {/* Dvě různé volby: fotka k tomuto útvaru, nebo úplně jiný útvar */}
                    <div className="flex w-full items-center gap-3 text-xs text-ink-muted">
                        <span className="h-px flex-1 bg-line" />
                        nebo
                        <span className="h-px flex-1 bg-line" />
                    </div>
                    <Button variant="secondary" size="md" onClick={() => onOpenForm(true)}>
                        <Plus /> Nový kožní útvar
                    </Button>
                </>
            ) : (
                <>
                    <p className="text-[15px] font-semibold">Přidání fotky</p>
                    <p className="text-[13px] leading-5 text-ink-secondary">
                        Vyberte sledovaný kožní útvar, nebo začněte nový.
                    </p>
                    <Button size="md" onClick={() => onOpenForm(true)}>
                        <Plus /> Nový kožní útvar
                    </Button>
                </>
            )}
        </section>
    )
}
