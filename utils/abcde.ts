import { ABCDE } from "@/constants/abcde"

/** Očistí zaškrtnutá písmena: jen A–E, bez opakování, v pořadí ABCDE. */
export function normalizeAbcde(tokens: string[]): string[] {
    const upper = tokens.map((token) => token.trim().toUpperCase())
    return ABCDE.map((item) => item.token).filter((token) =>
        upper.includes(token),
    )
}

/** Krátký český název písmene, např. „B“ → „Nepravidelný okraj“. */
export function abcdeShort(token: string): string {
    return ABCDE.find((item) => item.token === token)?.short ?? token
}
