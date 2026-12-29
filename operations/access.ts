"use server"

import { accessConfigured, codeMatches, endSession, startSession } from "@/lib/access"
import { UUID_RE } from "@/lib/medevio"
import { redirect } from "next/navigation"

/** Přihlášení přístupovým kódem a odhlášení. */

export type LoginState = { error: string | null }

const REQUEST_PATH = "/patientRequest/"
const WRONG_CODE_DELAY_MS = 1000

/** Kam po přihlášení: jen na stránku požadavku v této aplikaci, jinak na úvod. */
function safeTarget(next: FormDataEntryValue | null): string {
    if (typeof next !== "string" || !next.startsWith(REQUEST_PATH)) return "/"
    return UUID_RE.test(next.slice(REQUEST_PATH.length)) ? next : "/"
}

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
    if (!accessConfigured()) {
        return { error: "Přístup není nastavený. Na serveru chybí ACCESS_CODE." }
    }

    const code = formData.get("code")
    if (typeof code !== "string" || !codeMatches(code.trim())) {
        // Zpomalení ztěžuje hádání kódu zkoušením.
        await new Promise((resolve) => setTimeout(resolve, WRONG_CODE_DELAY_MS))
        return { error: "Nesprávný přístupový kód." }
    }

    if (!(await startSession())) {
        return { error: "Přihlášení se nepodařilo. Zkuste to znovu." }
    }
    redirect(safeTarget(formData.get("next")))
}

/** Jen smaže přihlášení. Na zadání kódu přesměruje tlačítko úplným načtením stránky (viz LogoutButton). */
export async function logout(): Promise<void> {
    await endSession()
}
