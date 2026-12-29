"use client"

import { login, type LoginState } from "@/operations/access"
import { Button, TextField } from "@/ui"
import { useActionState } from "react"

const initialState: LoginState = { error: null }

/** Zadání přístupového kódu. Kód ověří server, prohlížeč dostane jen cookie. */
export function LoginForm({ next }: { next: string | null }) {
    const [state, action, pending] = useActionState(login, initialState)

    return (
        <form action={action} className="flex flex-col gap-3">
            {next ? <input type="hidden" name="next" value={next} /> : null}
            <TextField
                label="Přístupový kód"
                name="code"
                type="password"
                // Sdílený kód, ne osobní heslo: prohlížeč ho nemá nabízet ani ukládat
                autoComplete="off"
                autoFocus
                required
                aria-invalid={state.error ? true : undefined}
                hint={state.error ? undefined : "Kód vám předá správce aplikace."}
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
