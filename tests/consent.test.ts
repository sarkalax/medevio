import { findConsentInRecord, latestDate } from "@/utils/consent"
import { consentText } from "@/utils/record"
import { recordBlockHtml } from "@/utils/record-html"
import { describe, expect, it } from "vitest"

/** Souhlas s fotodokumentací se přebírá jen z našich dřívějších zápisů, nikdy se nedomýšlí. */

const recordWith = (consent: string) =>
    recordBlockHtml({ items: ["Névus"], consent, version: 1, savedAt: "1. 1. 2027 8:00" })

describe("findConsentInRecord", () => {
    it("bez záznamu souhlas není", () => {
        expect(findConsentInRecord(null)).toBeNull()
        expect(findConsentInRecord("")).toBeNull()
    })

    it("najde datum potvrzení v našem bloku", () => {
        expect(findConsentInRecord(recordWith("potvrzen v aplikaci 12. 3. 2026"))).toBe(
            "2026-03-12T12:00:00.000Z",
        )
    })

    it("nepotvrzený souhlas nebere jako potvrzený", () => {
        expect(findConsentInRecord(recordWith("v aplikaci nepotvrzen"))).toBeNull()
    })

    it("z více zápisů vezme nejnovější potvrzení", () => {
        const html =
            recordWith("potvrzen v aplikaci 5. 1. 2026") +
            recordWith("potvrzen v aplikaci 20. 6. 2026") +
            recordWith("potvrzen v aplikaci 2. 2. 2026")
        expect(findConsentInRecord(html)).toBe("2026-06-20T12:00:00.000Z")
    })

    it("pozná i „í“ uložené jako HTML entita", () => {
        const html = "<p><strong>Souhlas s fotodokumentac&iacute;:</strong> potvrzen v aplikaci 3. 4. 2026</p>"
        expect(findConsentInRecord(html)).toBe("2026-04-03T12:00:00.000Z")
    })

    it("text, který zapíšeme, umíme později znovu přečíst", () => {
        const written = consentText({ confirmedAt: "2026-11-15T09:30:00.000Z" })
        expect(findConsentInRecord(recordWith(written))).toBe("2026-11-15T12:00:00.000Z")
    })
})

describe("latestDate", () => {
    it("vrátí nejnovější datum a ignoruje prázdné hodnoty", () => {
        expect(latestDate([null, "2026-01-01T12:00:00.000Z", "2026-05-01T12:00:00.000Z", null])).toBe(
            "2026-05-01T12:00:00.000Z",
        )
        expect(latestDate([null, null])).toBeNull()
    })
})
