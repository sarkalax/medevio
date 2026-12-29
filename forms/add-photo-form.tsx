"use client"

import { AbcdeFieldset } from "@/forms/abcde-fieldset"
import { ConsentNotice } from "@/forms/consent-notice"
import { LesionFields } from "@/forms/lesion-fields"
import { initialFields, parseSize, photoFormReducer } from "@/forms/photo-form-state"
import { PhotoPicker } from "@/forms/photo-picker"
import { SizeField } from "@/forms/size-field"
import { type Consent, type Lesion } from "@/types/lesions"
import { Button, TextArea } from "@/ui"
import { sizeWarning } from "@/utils/change"
import { useEffect, useId, useReducer, useRef, useState, type ReactNode } from "react"

export type NewPhotoInput = {
    file: File
    lesionKey: string | "new"
    label: string
    site: string
    sizeMm: number | null
    criteria: string[]
    note: string
}

type Props = {
    lesions: Lesion[]
    /** Kožní útvar, který je právě otevřený – předvyplní se */
    preselectKey: string | null
    /** Formulář začne novým kožním útvarem a kurzor bude v názvu */
    startNew: boolean
    /** Bez souhlasu s fotodokumentací nejde přidat fotku */
    consent: Consent
    onRequestConsent: () => void
    /** Po úspěchu panel formulář zavře, takže se pole nemusí mazat */
    onSubmit: (input: NewPhotoInput) => Promise<void>
    /** Hlásí, jestli je vybraná fotka (okno zápisu pak upozorní, že není uložená) */
    onPhotoPicked?: (picked: boolean) => void
    /** Hlavička nad formulářem. Dostane, jestli je vybraný nový útvar (podle ní se mění nadpis). */
    header?: (isNew: boolean) => ReactNode
}

const HINT = "-mt-1 text-center text-xs text-ink-muted"

export function AddPhotoForm({
    lesions,
    preselectKey,
    startNew,
    consent,
    onRequestConsent,
    onSubmit,
    onPhotoPicked,
    header,
}: Props) {
    const id = useId()
    const fileRef = useRef<HTMLInputElement>(null)
    const [picked, setPicked] = useState<{ file: File; url: string } | null>(null)
    const [fields, dispatch] = useReducer(
        photoFormReducer,
        initialFields(startNew ? "new" : (preselectKey ?? "new")),
    )
    const [pending, setPending] = useState(false)
    const [error, setError] = useState<string | null>(null)

    // Při přepnutí kožního útvaru v seznamu předvyplníme formulář (úprava stavu při renderu, bez efektu)
    const [lastPreselect, setLastPreselect] = useState(preselectKey)
    if (preselectKey !== lastPreselect) {
        setLastPreselect(preselectKey)
        if (preselectKey) dispatch({ type: "lesion", key: preselectKey })
    }

    // Náhled vybrané fotky uvolnit z paměti při výměně fotky i při zavření formuláře
    useEffect(() => () => {
        if (picked) URL.revokeObjectURL(picked.url)
    }, [picked])

    function pick(next: File | null) {
        setPicked(next ? { file: next, url: URL.createObjectURL(next) } : null)
        if (!next && fileRef.current) fileRef.current.value = ""
        onPhotoPicked?.(next !== null)
    }

    const selected = lesions.find((lesion) => lesion.key === fields.lesionKey)
    const isNew = fields.lesionKey === "new"
    const { sizeMm, sizeValid } = parseSize(fields.size)
    const warning = sizeWarning(selected, sizeMm)
    const hasImage = picked !== null
    const nameOk = !isNew || fields.label.trim().length > 0
    const siteOk = !isNew || fields.site !== ""
    const canSubmit =
        consent !== null &&
        hasImage &&
        nameOk &&
        siteOk &&
        sizeValid &&
        (!warning || fields.confirmedSize) &&
        !pending

    async function submit(event: React.FormEvent) {
        event.preventDefault()
        if (!canSubmit || !picked) return
        setPending(true)
        setError(null)
        try {
            await onSubmit({
                file: picked.file,
                lesionKey: fields.lesionKey,
                label: isNew ? fields.label : (selected?.label ?? ""),
                site: isNew ? fields.site : (selected?.site ?? ""),
                sizeMm,
                criteria: fields.criteria,
                note: fields.note,
            })
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : "Snímek se nepodařilo uložit.")
            setPending(false)
        }
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-3.5">
            {header?.(isNew)}
            <ConsentNotice consent={consent} onRequestConsent={onRequestConsent} />

            <PhotoPicker
                inputId={id}
                inputRef={fileRef}
                image={picked?.url ?? null}
                onPick={pick}
                onRemove={() => pick(null)}
            />

            <LesionFields
                idBase={id}
                lesions={lesions}
                fields={fields}
                focusName={startNew}
                dispatch={dispatch}
            />

            <SizeField
                size={fields.size}
                sizeMm={sizeMm}
                sizeValid={sizeValid}
                warning={warning}
                confirmed={fields.confirmedSize}
                dispatch={dispatch}
            />

            <AbcdeFieldset
                criteria={fields.criteria}
                sizeMm={sizeValid ? sizeMm : null}
                dispatch={dispatch}
            />

            <TextArea
                label="Poznámka"
                placeholder="např. okraj, barva, subjektivní potíže"
                className="min-h-16"
                value={fields.note}
                onChange={(event) => dispatch({ type: "note", value: event.target.value })}
                maxLength={200}
            />

            {error ? (
                <p role="alert" className="rounded-lg bg-red-soft px-3 py-2 text-[13px] text-red">
                    {error}
                </p>
            ) : null}

            {/* Přichycené dole: tlačítko je vidět i při vyplňování horní části formuláře */}
            <div className="sticky bottom-0 -mx-4 -mb-4 flex flex-col gap-2 border-t border-line bg-surface px-4 pt-3 pb-4">
                <Button type="submit" size="md" disabled={!canSubmit}>
                    {pending ? "Ukládám…" : "Uložit snímek"}
                </Button>
                {consent === null ? (
                    <p className={HINT}>Nejdřív potvrďte souhlas.</p>
                ) : !hasImage ? (
                    <p className={HINT}>
                        Chybí fotka.{" "}
                        <label
                            htmlFor={id}
                            className="cursor-pointer font-medium text-primary-pressed underline"
                        >
                            Vybrat fotku
                        </label>
                    </p>
                ) : !nameOk ? (
                    <p className={HINT}>Doplňte název kožního útvaru.</p>
                ) : !siteOk ? (
                    <p className={HINT}>Vyberte místo na těle.</p>
                ) : null}
            </div>
        </form>
    )
}
