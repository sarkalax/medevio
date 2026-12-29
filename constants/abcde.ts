import type { Criterion } from "@/types/lesions"

/**
 * Pomůcka ABCDE pro popis kožních útvarů.
 * Je to jen záznam toho, co lékař při vyšetření zaškrtne. Aplikace nic nevyhodnocuje.
 */

export const ABCDE_INTRO =
    "ABCDE je orientační pomůcka, podle které se popisují pigmentové kožní útvary. Zaškrtněte, co u kožního útvaru při vyšetření vidíte. Je to jen záznam: aplikace nic nevyhodnocuje a zaškrtnutí ani nezaškrtnutí není diagnóza."

/** Jen informační hranice průměru u písmene D, nic se podle ní samo nezaškrtává. */
export const DIAMETER_HINT_MM = 6

export const ABCDE: Criterion[] = [
    {
        token: "A",
        name: "Asymetrie",
        short: "Asymetrické",
        help: "Kdyby se kožní útvar rozdělil na půl, obě poloviny by si neodpovídaly.",
    },
    {
        token: "B",
        name: "Border – okraj",
        short: "Nepravidelný okraj",
        help: "Okraj je zubatý, rozmazaný nebo nerovný, ne hladký a ostrý.",
    },
    {
        token: "C",
        name: "Color – barva",
        short: "Různá barva",
        help: "Více odstínů v jednom kožním útvaru (hnědá, černá, červená, bílá, modrá), ne jednotná barva.",
    },
    {
        token: "D",
        name: "Diameter – průměr",
        short: "Průměr nad 6 mm",
        help: "Největší rozměr je větší než asi 6 mm (velikost gumičky na tužce).",
    },
    {
        token: "E",
        name: "Evolving – vývoj",
        short: "Mění se",
        help: "Kožní útvar se mění v čase: velikost, tvar, barva, nebo se objevilo svědění, krvácení či strup.",
    },
]
