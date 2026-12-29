import type { Criterion } from "@/types/lesions"

/**
 * Kritéria ABCDE pro popis kožních útvarů.
 * Je to jen záznam toho, co lékař při vyšetření zaškrtne. Aplikace nic nevyhodnocuje.
 */

export const ABCDE_INTRO =
    "Kritéria ABCDE pro popis pigmentových kožních útvarů. Zaznamenejte nálezy z vyšetření. Aplikace je nevyhodnocuje a záznam nenahrazuje diagnózu."

/** Jen informační hranice průměru u písmene D, nic se podle ní samo nezaškrtává. */
export const DIAMETER_HINT_MM = 6

export const ABCDE: Criterion[] = [
    {
        token: "A",
        name: "Asymetrie",
        short: "Asymetrie",
        help: "Asymetrie tvaru nebo pigmentace v jedné či obou osách.",
    },
    {
        token: "B",
        name: "Border – ohraničení",
        short: "Nepravidelné ohraničení",
        help: "Nepravidelné, neostré nebo zubaté ohraničení.",
    },
    {
        token: "C",
        name: "Color – barva",
        short: "Nehomogenní barva",
        help: "Více odstínů v rámci útvaru (hnědá, černá, červená, bílá, modrá).",
    },
    {
        token: "D",
        name: "Diameter – průměr",
        short: "Průměr nad 6 mm",
        help: "Největší rozměr nad 6 mm.",
    },
    {
        token: "E",
        name: "Evolving – vývoj",
        short: "Vývoj v čase",
        help: "Změna velikosti, tvaru nebo barvy, případně nové příznaky (svědění, krvácení, krusta).",
    },
]
