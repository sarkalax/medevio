import { ABCDE, ABCDE_INTRO, DIAMETER_HINT_MM } from "@/constants/abcde"
import type { PhotoFormAction } from "@/forms/photo-form-state"
import { Checkbox } from "@/ui"
import { formatMm } from "@/utils/format"
import { Info } from "lucide-react"
import type { Dispatch } from "react"

/** Zaškrtávání kritérií ABCDE. Jen pomůcka pro lékaře, aplikace nic nevyhodnocuje. */
export function AbcdeFieldset({
    criteria,
    sizeMm,
    dispatch,
}: {
    criteria: string[]
    /** Zadaný rozměr, pokud je platný: u D se ukáže vedle hranice */
    sizeMm: number | null
    dispatch: Dispatch<PhotoFormAction>
}) {
    return (
        <fieldset className="flex flex-col gap-2.5 rounded-xl border border-line p-3">
            <legend className="px-1 text-[13px] font-medium text-ink">
                ABCDE kritéria
            </legend>
            <details className="group text-[13px] text-ink-secondary">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 font-medium text-primary-pressed hover:text-primary [&::-webkit-details-marker]:hidden">
                    <Info className="size-3.5" />
                    <span className="group-open:hidden">Popis kritérií</span>
                    <span className="hidden group-open:inline">
                        Skrýt popis
                    </span>
                </summary>
                <p className="mt-2 leading-5">{ABCDE_INTRO}</p>
            </details>
            <ul className="flex flex-col gap-2.5">
                {ABCDE.map((item) => (
                    <li key={item.token}>
                        <Checkbox
                            checked={criteria.includes(item.token)}
                            onChange={(event) =>
                                dispatch({
                                    type: "criterion",
                                    token: item.token,
                                    checked: event.target.checked,
                                })
                            }
                            label={
                                <span className="flex flex-col">
                                    <span className="font-medium">
                                        <span className="mr-1.5 inline-grid size-5 place-items-center rounded bg-primary-soft text-xs font-bold text-primary-pressed">
                                            {item.token}
                                        </span>
                                        {item.name}
                                    </span>
                                    <span className="text-xs leading-4 text-ink-muted">
                                        {item.help}
                                    </span>
                                    {item.token === "D" && sizeMm != null ? (
                                        <span className="mt-0.5 text-xs text-ink-secondary">
                                            Zadáno {formatMm(sizeMm)} mm
                                            (hranice {DIAMETER_HINT_MM} mm).
                                        </span>
                                    ) : null}
                                </span>
                            }
                        />
                    </li>
                ))}
            </ul>
        </fieldset>
    )
}
