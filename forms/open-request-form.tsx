"use client"

import { Button, TextField } from "@/ui"
import { useRouter } from "next/navigation"
import { useState } from "react"

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** Vstup do aplikace: ID požadavku (UUID z adresy požadavku v Medevio). */
export function OpenRequestForm() {
    const router = useRouter()
    const [value, setValue] = useState("")
    const [touched, setTouched] = useState(false)
    const id = value.trim()
    const valid = UUID_RE.test(id)

    return (
        <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
                event.preventDefault()
                setTouched(true)
                if (valid) router.push(`/patientRequest/${id}`)
            }}
        >
            <TextField
                label="ID požadavku"
                placeholder="např. 46a68e23-20eb-4764-a84f-d9d83cc956c1"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-invalid={touched && !valid}
                hint={
                    touched && !valid
                        ? "To není platné ID. Má tvar 8-4-4-4-12 znaků (písmena a-f a číslice)."
                        : "Najdete ho v adrese požadavku v Medevio."
                }
            />
            <Button type="submit" size="md">
                Otevřít požadavek
            </Button>
        </form>
    )
}
