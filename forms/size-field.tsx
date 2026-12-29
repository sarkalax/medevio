import type { PhotoFormAction } from "@/forms/photo-form-state"
import { TextField } from "@/ui"
import { formatMm } from "@/utils/format"
import type { Dispatch } from "react"

/**
 * Největší rozměr v mm, který změřil lékař. Při neobvyklé změně oproti
 * minulé fotce musí lékař hodnotu potvrdit (přílohu pak už nejde opravit).
 */
export function SizeField({
    size,
    sizeMm,
    sizeValid,
    warning,
    confirmed,
    dispatch,
}: {
    size: string
    sizeMm: number | null
    sizeValid: boolean
    /** Text upozornění na neobvyklou změnu, nebo null */
    warning: string | null
    confirmed: boolean
    dispatch: Dispatch<PhotoFormAction>
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <TextField
                label="Největší rozměr (mm)"
                inputMode="decimal"
                placeholder="nepovinné"
                value={size}
                trailing={<span className="text-xs">mm</span>}
                aria-invalid={!sizeValid}
                onChange={(event) => dispatch({ type: "size", value: event.target.value })}
                hint={
                    !sizeValid
                        ? "Zadejte číslo větší než 0, např. 7,5."
                        : "Rozměr změřený při vyšetření. Aplikace velikost ze snímku neurčuje."
                }
            />
            {warning && sizeMm != null ? (
                <div className="rounded-lg bg-soft-yellow px-3 py-2 text-[13px] text-warning">
                    <p>{warning}</p>
                    <label className="mt-1.5 flex cursor-pointer items-center gap-2 font-medium">
                        <input
                            type="checkbox"
                            checked={confirmed}
                            onChange={(event) =>
                                dispatch({ type: "confirmSize", value: event.target.checked })
                            }
                            className="accent-primary"
                        />
                        Potvrzuji {formatMm(sizeMm)} mm
                    </label>
                </div>
            ) : null}
        </div>
    )
}
