import type { MedevioErrorKind } from "@/lib/medevio"

/** Hlášky pro lékaře, když se zápis do Medevio (záznam, fotka) nepovede. */
export const WRITE_ERRORS: Record<MedevioErrorKind, string> = {
    "not-configured": "Aplikace není nastavená (chybí API klíč nebo slug kliniky).",
    unauthorized: "Medevio odmítlo API klíč.",
    forbidden: "API klíč nemá právo zapisovat do Medevio.",
    "not-found": "Požadavek se nepodařilo najít.",
    "rate-limited": "Medevio dočasně omezilo počet volání. Zkuste to za chvíli.",
    "bad-response": "Medevio vrátilo nečekanou odpověď. Nic se neuložilo.",
    unavailable: "Medevio neodpovídá. Zkuste to znovu.",
}
