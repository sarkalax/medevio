"use client"

import { RequestTargetNote } from "@/components/request-target"
import type { RequestTarget } from "@/types/request"
import { Button, Checkbox, IconButton } from "@/ui"
import { formatDate } from "@/utils/format"
import {
    buildRecordItems,
    consentText,
    RECORD_TITLE,
    splitRecordItem,
} from "@/utils/record"
import { type Consent, type Lesion } from "@/types/lesions"
import { X } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"

type Props = {
    lesions: Lesion[]
    open: boolean
    /** Datum zápisu, zjištěné až při otevření dialogu (ne při renderu) */
    todayIso: string | null
    consent: Consent
    /** Ke kterému požadavku se zápis uloží (v ukázce null) */
    target: RequestTarget | null
    demo: boolean
    /** K otevřenému požadavku je uložen aspoň jeden snímek (v ukázce vždy true) */
    hasVisitPhoto: boolean
    /** Ve formuláři je vybraná fotka, která ještě není uložená */
    hasUnsavedPhoto: boolean
    /** Zápis se právě ukládá do Medevio */
    saving: boolean
    /** Chyba posledního pokusu o uložení */
    error: string | null
    onClose: () => void
    onConfirm: (items: string[]) => void
}

/** Náhled zápisu do záznamu: lékař vybere kožní útvary a vidí přesný text, než se cokoli uloží. */
export function RecordDialog({
    lesions,
    open,
    todayIso,
    consent,
    target,
    demo,
    hasVisitPhoto,
    hasUnsavedPhoto,
    saving,
    error,
    onClose,
    onConfirm,
}: Props) {
    const ref = useRef<HTMLDialogElement>(null)
    const [excluded, setExcluded] = useState<Set<string>>(new Set())

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    const included = useMemo(
        () => lesions.filter((lesion) => !excluded.has(lesion.key)),
        [lesions, excluded],
    )
    const items = useMemo(() => buildRecordItems(included), [included])

    return (
        <dialog
            ref={ref}
            aria-labelledby="record-dialog-title"
            onClose={onClose}
            onClick={(event) => {
                if (event.target === ref.current) onClose()
            }}
            className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-float backdrop:bg-ink/40"
        >
            <div className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="record-dialog-title" className="text-[17px] font-semibold tracking-tight">
                            Zápis do záznamu návštěvy
                        </h2>
                        <p className="mt-0.5 text-[13px] text-ink-secondary">
                            Zápis bude připojen na konec záznamu, původní text zůstane beze změny.
                        </p>
                    </div>
                    <IconButton label="Zavřít" onClick={onClose}>
                        <X />
                    </IconButton>
                </div>

                {target ? <RequestTargetNote target={target} /> : null}

                <fieldset className="flex flex-col gap-2">
                    <legend className="mb-1 text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">
                        Zahrnout kožní útvary
                    </legend>
                    {lesions.map((lesion) => (
                        <Checkbox
                            key={lesion.key}
                            checked={!excluded.has(lesion.key)}
                            onChange={(event) => {
                                setExcluded((current) => {
                                    const next = new Set(current)
                                    if (event.target.checked) next.delete(lesion.key)
                                    else next.add(lesion.key)
                                    return next
                                })
                            }}
                            label={`${lesion.label} · ${lesion.site}`}
                        />
                    ))}
                </fieldset>

                <div className="flex flex-col gap-1.5">
                    <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">
                        Náhled zápisu
                    </p>
                    {/* Stejná struktura jako blok, který sestaví server (record-html.ts) */}
                    <div className="flex max-h-72 flex-col gap-1.5 overflow-y-auto rounded-xl border border-line bg-hover p-3 text-[13px] leading-5">
                        <p className="font-semibold">
                            {RECORD_TITLE} – nová verze ({todayIso ? formatDate(todayIso) : ""})
                        </p>
                        <ul className="list-disc pl-5">
                            {items.map((item, index) => {
                                const { head, rest } = splitRecordItem(item)
                                return (
                                    <li key={index}>
                                        {head ? <strong className="font-semibold">{head}</strong> : null}{" "}
                                        {rest}
                                    </li>
                                )
                            })}
                        </ul>
                        <p>
                            <strong className="font-semibold">
                                Souhlas s fotodokumentací:
                            </strong>{" "}
                            {consentText(consent)}
                        </p>
                        <p className="text-ink-secondary italic">
                            Snímky jsou v přílohách požadavků pacienta.
                        </p>
                    </div>
                </div>

                {demo ? (
                    <p className="rounded-lg bg-soft-yellow px-3 py-2 text-[13px] text-warning">
                        Ukázkový režim: zápis se pouze zobrazí, do Medevio se neodešle.
                    </p>
                ) : null}

                {hasUnsavedPhoto ? (
                    <p role="alert" className="rounded-lg bg-soft-yellow px-3 py-2 text-[13px] text-warning">
                        <strong className="font-semibold">Snímek není uložen.</strong> Ve
                        formuláři je vybraný snímek, který dosud nebyl uložen do Medevio.
                        Zavřete zápis a nejprve klikněte na „Uložit snímek“.
                    </p>
                ) : !hasVisitPhoto ? (
                    <p className="rounded-lg bg-soft-yellow px-3 py-2 text-[13px] text-warning">
                        K této návštěvě zatím není uložen žádný snímek. Zápis shrnuje
                        nový nález, proto nejprve uložte snímek.
                    </p>
                ) : null}

                {error ? (
                    <p role="alert" className="rounded-lg bg-soft-yellow px-3 py-2 text-[13px] text-warning">
                        {error}
                    </p>
                ) : null}

                <div className="flex justify-end gap-2">
                    <Button variant="secondary" size="md" disabled={saving} onClick={onClose}>
                        Zrušit
                    </Button>
                    <Button
                        size="md"
                        disabled={items.length === 0 || !hasVisitPhoto || saving}
                        onClick={() => onConfirm(items)}
                    >
                        {saving ? "Ukládám…" : "Zapsat do záznamu"}
                    </Button>
                </div>
            </div>
        </dialog>
    )
}
