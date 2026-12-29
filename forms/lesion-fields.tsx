import { BODY_SITES } from "@/constants/body-sites"
import type { PhotoFormAction, PhotoFormFields } from "@/forms/photo-form-state"
import type { Lesion } from "@/types/lesions"
import { RequiredMark, Select, TextField } from "@/ui"
import type { Dispatch } from "react"

const LABEL = "text-[13px] font-medium text-ink"

/** Ke kterému kožnímu útvaru fotka patří. U nového útvaru i jeho název a místo na těle. */
export function LesionFields({
    idBase,
    lesions,
    fields,
    focusName,
    dispatch,
}: {
    idBase: string
    lesions: Lesion[]
    fields: PhotoFormFields
    /** Kurzor rovnou do názvu (otevřeno přes „Nový kožní útvar“) */
    focusName: boolean
    dispatch: Dispatch<PhotoFormAction>
}) {
    return (
        <>
            <div className="flex flex-col gap-1.5">
                <label htmlFor={`${idBase}-lesion`} className={LABEL}>
                    Sledovaný kožní útvar
                    <RequiredMark />
                </label>
                <Select
                    id={`${idBase}-lesion`}
                    required
                    value={fields.lesionKey}
                    onChange={(event) => dispatch({ type: "lesion", key: event.target.value })}
                >
                    {lesions.map((lesion) => (
                        <option key={lesion.key} value={lesion.key}>
                            {lesion.label} · {lesion.site}
                        </option>
                    ))}
                    <option value="new">+ Nový kožní útvar</option>
                </Select>
            </div>

            {fields.lesionKey === "new" ? (
                <>
                    <TextField
                        // focus pole i posune do zorného pole (i na mobilu)
                        autoFocus={focusName}
                        label="Název kožního útvaru"
                        required
                        placeholder="např. Névus na zádech"
                        value={fields.label}
                        onChange={(event) => dispatch({ type: "label", value: event.target.value })}
                        maxLength={60}
                    />
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor={`${idBase}-site`} className={LABEL}>
                            Místo na těle
                            <RequiredMark />
                        </label>
                        <Select
                            id={`${idBase}-site`}
                            required
                            value={fields.site}
                            onChange={(event) => dispatch({ type: "site", value: event.target.value })}
                        >
                            <option value="" disabled>
                                Vyberte místo…
                            </option>
                            {BODY_SITES.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </Select>
                    </div>
                </>
            ) : null}
        </>
    )
}
