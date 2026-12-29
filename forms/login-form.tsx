"use client"

import { login, type LoginState } from "@/operations/access"
import { Button, TextField } from "@/ui"
import { useActionState } from "react"

const initialState: LoginState = { error: null }

/**
 * Kam se po přihlášení vrátit, se přečte z adresy až při odeslání. Stránka tak
 * nemusí čekat na parametry z URL a formulář se po načtení nevymění (kód by zmizel).
 * Server cíl stejně ověří (safeTarget).
 */
async function loginWithTarget(previous: LoginState, formData: FormData) {
    const next = new URLSearchParams(window.location.search).get("next")
    if (next) formData.set("next", next)
    return login(previous, formData)
}

/** Zadání přístupového kódu. Kód ověří server, prohlížeč dostane jen cookie. */
export function LoginForm() {
    const [state, action, pending] = useActionState(
        loginWithTarget,
        initialState,
    )

    return (
        <form action={action} className="flex flex-col gap-3">
            <TextField
                label="Přístupový kód"
                name="code"
                type="password"
                autoComplete="off"
                autoFocus
                required
                aria-invalid={state.error ? true : undefined}
            />
            {state.error ? (
                <p role="alert" className="text-xs font-medium text-red">
                    {state.error}
                </p>
            ) : null}
            <Button type="submit" size="md" disabled={pending}>
                {pending ? "Ověřuji…" : "Pokračovat"}
            </Button>
        </form>
    )
}
