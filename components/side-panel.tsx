import { PanelHint } from "@/components/panel-hint"
import { RequestTargetNote } from "@/components/request-target"
import { AddPhotoForm, type NewPhotoInput } from "@/forms/add-photo-form"
import type { Consent, Lesion } from "@/types/lesions"
import type { RequestTarget } from "@/types/request"
import { IconButton } from "@/ui"
import { X } from "lucide-react"

/** Otevřený formulář. key se mění s každým otevřením, takže formulář začíná vždy načisto. */
export type PhotoFormState = { key: number; startNew: boolean } | null

type Props = {
    readOnly: boolean
    lesions: Lesion[]
    /** Otevřený kožní útvar (předvybere se ve formuláři), nebo žádný */
    lesion: Lesion | null
    form: PhotoFormState
    /** Kam se fotka uloží (v ukázce null) */
    target: RequestTarget | null
    consent: Consent
    onOpenForm: (startNew: boolean) => void
    onCloseForm: () => void
    onRequestConsent: () => void
    onSubmit: (input: NewPhotoInput) => Promise<void>
    onPhotoPicked: (picked: boolean) => void
}

export function SidePanel({
    readOnly,
    lesions,
    lesion,
    form,
    target,
    consent,
    onOpenForm,
    onCloseForm,
    onRequestConsent,
    onSubmit,
    onPhotoPicked,
}: Props) {
    return (
        <aside
            aria-label="Přidání snímku"
            className="relative flex flex-col gap-6 border-t border-line bg-surface p-4 lg:h-[calc(100dvh-3.5rem)] lg:overflow-y-auto lg:border-t-0 lg:border-l"
        >
            {readOnly ? (
                <section className="flex flex-col gap-2 rounded-xl bg-hover p-3.5 text-[13px] text-ink-secondary">
                    <h2 className="text-[15px] font-semibold tracking-tight text-ink">
                        Pouze ke čtení
                    </h2>
                    <p>
                        Fotky a souhlas se z Medevio zatím jen načítají.
                        Přidávání fotek a zápis do záznamu návštěvy bude doplněn
                        v další verzi.
                    </p>
                </section>
            ) : form ? (
                <section id="add-photo" className="scroll-mt-4">
                    <AddPhotoForm
                        key={form.key}
                        lesions={lesions}
                        preselectKey={lesion?.key ?? null}
                        startNew={form.startNew}
                        consent={consent}
                        onRequestConsent={onRequestConsent}
                        onSubmit={onSubmit}
                        onPhotoPicked={onPhotoPicked}
                        // Nadpis podle výběru ve formuláři: lékař může útvar přepnout i v otevřeném formuláři
                        header={(isNew) => (
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-2">
                                    <h2 className="text-[17px] font-semibold tracking-tight">
                                        {isNew ? "Nový kožní útvar" : "Nový snímek"}
                                    </h2>
                                    <IconButton label="Zavřít formulář" onClick={onCloseForm}>
                                        <X />
                                    </IconButton>
                                </div>
                                {target ? <RequestTargetNote target={target} /> : null}
                            </div>
                        )}
                    />
                </section>
            ) : (
                <PanelHint lesion={lesion} onOpenForm={onOpenForm} />
            )}
        </aside>
    )
}
