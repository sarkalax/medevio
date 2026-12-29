"use client"

import { logout } from "@/operations/access"
import { IconButton } from "@/ui"
import { LogOut } from "lucide-react"

/**
 * Odhlášení: server smaže cookie s relací, pak se přihlášení načte úplně znovu.
 * Next.js si jinak drží navštívené stránky v paměti a tlačítko Zpět by ukázalo
 * data pacienta i po odhlášení. replace() navíc stránku pacienta vyřadí z historie.
 */
export function LogoutButton() {
    return (
        <form
            action={async () => {
                await logout()
                window.location.replace("/login")
            }}
        >
            <IconButton type="submit" label="Odhlásit" size="md">
                <LogOut />
            </IconButton>
        </form>
    )
}
