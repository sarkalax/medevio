import "server-only"

import { createHash, createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { connection } from "next/server"

/**
 * Přístup do aplikace sdíleným kódem.
 *
 * 1. Uživatel zadá kód, server ho porovná s ACCESS_CODE.
 * 2. Když sedí, server uloží do cookie čas vypršení a podpis: `vyprší.podpis`.
 *    Podpis umí vyrobit jen server (klíč je odvozený z ACCESS_CODE a API klíče),
 *    takže cookie nejde vyrobit ani prodloužit ručně.
 * 3. Stránka požadavku a obě serverové akce cookie ověří, než sáhnou na data.
 *
 * Cookie podle dokumentace Medevio: HttpOnly, Secure, SameSite=Lax, nejdéle 12 h.
 */

const COOKIE = "access_session"
const SESSION_MS = 12 * 60 * 60 * 1000

/** Hláška pro akce, když přihlášení chybí nebo vypršelo. */
export const ACCESS_DENIED = "Přihlášení vypršelo. Obnovte stránku a zadejte přístupový kód."

function signingKey(): string | null {
    const code = process.env.ACCESS_CODE
    const apiKey = process.env.MEDEVIO_API_KEY
    if (!code || !apiKey) return null
    return createHash("sha256").update(`${code}:${apiKey}`).digest("hex")
}

function sign(text: string, key: string): string {
    return createHmac("sha256", key).update(text).digest("base64url")
}

/** Porovnání v konstantním čase: podle rychlosti odpovědi nejde hádat, kolik znaků sedí. */
function sameText(a: string, b: string): boolean {
    const hashA = createHash("sha256").update(a).digest()
    const hashB = createHash("sha256").update(b).digest()
    return timingSafeEqual(hashA, hashB)
}

/** Bez ACCESS_CODE se nepřihlásí nikdo (raději zavřeno než otevřeno). */
export function accessConfigured(): boolean {
    return signingKey() !== null
}

export function codeMatches(input: string): boolean {
    const code = process.env.ACCESS_CODE
    if (!code) return false
    return sameText(input, code)
}

/** Má návštěvník platnou cookie? Platí: podpis sedí a čas nevypršel. */
export async function hasAccess(): Promise<boolean> {
    // Kontrola patří ke každému skutečnému otevření stránky, ne k předpřipravené verzi.
    await connection()
    const key = signingKey()
    const value = (await cookies()).get(COOKIE)?.value
    if (!key || !value) return false

    const [expires, signature] = value.split(".")
    if (!expires || !signature || !sameText(signature, sign(expires, key))) return false
    return Date.now() < Number(expires)
}

/** Po správném kódu: nastaví cookie na 12 h. Jen v serverové akci. */
export async function startSession(): Promise<boolean> {
    const key = signingKey()
    if (!key) return false
    const expires = String(Date.now() + SESSION_MS)
    ;(await cookies()).set(COOKIE, `${expires}.${sign(expires, key)}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_MS / 1000,
    })
    return true
}

/** Odhlášení: smaže cookie. Jen v serverové akci. */
export async function endSession(): Promise<void> {
    ;(await cookies()).delete(COOKIE)
}
