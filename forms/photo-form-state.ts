/** Hodnoty polí formuláře nové fotky (bez souboru, ten drží výběr fotky). */
export type PhotoFormFields = {
    /** Klíč sledovaného útvaru, nebo „new“ */
    lesionKey: string
    label: string
    site: string
    /** Rozměr tak, jak ho lékař napsal (např. „7,5“) */
    size: string
    note: string
    criteria: string[]
    /** Lékař potvrdil neobvyklou změnu velikosti */
    confirmedSize: boolean
}

export type PhotoFormAction =
    | { type: "lesion"; key: string }
    | { type: "label"; value: string }
    | { type: "site"; value: string }
    | { type: "size"; value: string }
    | { type: "note"; value: string }
    | { type: "criterion"; token: string; checked: boolean }
    | { type: "confirmSize"; value: boolean }

export function initialFields(lesionKey: string): PhotoFormFields {
    return {
        lesionKey,
        label: "",
        // Prázdné: lékař musí místo vybrat sám, předvyplněné by snadno přehlédl
        site: "",
        size: "",
        note: "",
        criteria: [],
        confirmedSize: false,
    }
}

export function photoFormReducer(
    state: PhotoFormFields,
    action: PhotoFormAction,
): PhotoFormFields {
    switch (action.type) {
        case "lesion":
            // Jiný útvar = jiná kritéria i jiná kontrola velikosti
            return { ...state, lesionKey: action.key, criteria: [], confirmedSize: false }
        case "label":
            return { ...state, label: action.value }
        case "site":
            return { ...state, site: action.value }
        case "size":
            return { ...state, size: action.value, confirmedSize: false }
        case "note":
            return { ...state, note: action.value }
        case "criterion":
            return {
                ...state,
                criteria: action.checked
                    ? [...state.criteria, action.token]
                    : state.criteria.filter((token) => token !== action.token),
            }
        case "confirmSize":
            return { ...state, confirmedSize: action.value }
    }
}

/** Rozměr jako číslo (desetinná čárka i tečka) a zda je platný. Prázdný = nezadán. */
export function parseSize(size: string): { sizeMm: number | null; sizeValid: boolean } {
    const sizeMm = size.trim() === "" ? null : Number(size.replace(",", "."))
    const sizeValid =
        sizeMm == null || (Number.isFinite(sizeMm) && sizeMm > 0 && sizeMm <= 500)
    return { sizeMm, sizeValid }
}
