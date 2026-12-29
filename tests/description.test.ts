import { formatDescription, parseDescription } from "@/utils/description"
import { describe, expect, it } from "vitest"

/** Popis fotky je jediné místo, kde aplikace ukládá údaje o kožním útvaru. */

describe("parseDescription", () => {
    it("přečte název, místo, velikost, kritéria a poznámku", () => {
        expect(
            parseDescription("[Kožní útvar] Névus | Záda vlevo | 8,5 mm | ABCDE: A, B | kontrola za 3 měsíce"),
        ).toEqual({
            label: "Névus",
            site: "Záda vlevo",
            sizeMm: 8.5,
            criteria: ["A", "B"],
            note: "kontrola za 3 měsíce",
        })
    })

    it("fotka bez značky [Kožní útvar] (např. od pacienta) není ve sledování", () => {
        expect(parseDescription("Fotka od pacienta")).toBeNull()
        expect(parseDescription(null)).toBeNull()
    })

    it("bez názvu útvaru popis neplatí", () => {
        expect(parseDescription("[Kožní útvar]  | Záda")).toBeNull()
    })

    it("chybějící velikost a kritéria nevadí", () => {
        expect(parseDescription("[Kožní útvar] Névus | Paže")).toMatchObject({
            label: "Névus",
            site: "Paže",
            sizeMm: null,
            criteria: [],
            note: "",
        })
    })

    it("přečte i popisy ze starší verze aplikace", () => {
        expect(parseDescription("[Léze] Névus | Záda | 6 mm | Znaménko: B")).toMatchObject({
            label: "Névus",
            sizeMm: 6,
            criteria: ["B"],
        })
    })
})

describe("formatDescription", () => {
    it("zapsaný popis jde přečíst zpět beze ztráty", () => {
        const fields = {
            label: "Névus",
            site: "Záda vlevo",
            sizeMm: 8.5,
            criteria: ["B", "A"],
            note: "kontrola",
        }
        expect(parseDescription(formatDescription(fields))).toEqual({ ...fields, criteria: ["A", "B"] })
    })

    it("svislítko v textu lékaře nerozbije rozdělení popisu", () => {
        const text = formatDescription({ label: "Névus | velký", site: "Záda", sizeMm: null, note: "" })
        expect(parseDescription(text)).toMatchObject({ label: "Névus velký", site: "Záda" })
    })
})
