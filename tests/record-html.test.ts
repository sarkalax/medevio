import { nextRecordVersion, recordBlockHtml } from "@/utils/record-html"
import { describe, expect, it } from "vitest"

/** Zápis do záznamu: původní text se nikdy nepřepisuje, každý zápis je nová verze. */

const block = (version: number) =>
    recordBlockHtml({
        items: ["Névus, záda vlevo: 6 mm (12. 3. 2026); 2 snímky"],
        consent: "potvrzen v aplikaci 12. 3. 2026",
        version,
        savedAt: "12. 3. 2026 10:15",
    })

describe("nextRecordVersion", () => {
    it("prázdný záznam začíná verzí 1", () => {
        expect(nextRecordVersion("")).toBe(1)
    })

    it("záznam bez našich bloků (text lékaře) začíná verzí 1", () => {
        expect(nextRecordVersion("<p>Pacient přichází na kontrolu.</p>")).toBe(1)
    })

    it("po verzích 1 a 2 následuje verze 3", () => {
        expect(nextRecordVersion(block(1) + block(2))).toBe(3)
    })

    it("bere nejvyšší verzi, i když bloky nejsou popořadě", () => {
        expect(nextRecordVersion(block(4) + block(2))).toBe(5)
    })

    it("pozná verzi i s pomlčkou uloženou jako HTML entita", () => {
        const html = "<h3>Sledování kožních útvarů &ndash; verze 7</h3>"
        expect(nextRecordVersion(html)).toBe(8)
    })
})

describe("recordBlockHtml", () => {
    it("obsahuje nadpis s verzí, odrážky s útvarem tučně, souhlas a oddělovač", () => {
        const html = block(2)
        expect(html).toContain("<h3>Sledování kožních útvarů – verze 2 (12. 3. 2026 10:15)</h3>")
        expect(html).toContain("<li><strong>Névus, záda vlevo:</strong> 6 mm (12. 3. 2026); 2 snímky</li>")
        expect(html).toContain("<strong>Souhlas s fotodokumentací:</strong> potvrzen v aplikaci 12. 3. 2026")
        expect(html.endsWith("<hr>")).toBe(true)
    })

    it("text od lékaře nemůže vložit HTML do záznamu", () => {
        const html = recordBlockHtml({
            items: ['<script>alert("x")</script>'],
            consent: "v aplikaci nepotvrzen",
            version: 1,
            savedAt: "1. 1. 2027 8:00",
        })
        expect(html).not.toContain("<script>")
        expect(html).toContain("&lt;script&gt;")
    })

    it("připojený blok nechá původní text beze změny", () => {
        const existing = "<p>Původní zápis lékaře.</p>"
        const updated = existing + block(nextRecordVersion(existing))
        expect(updated.startsWith(existing)).toBe(true)
    })
})
