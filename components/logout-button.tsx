import { logout } from "@/operations/access"
import { Button } from "@/ui"
import { LogOut } from "lucide-react"

/** Odhlášení: server smaže cookie s relací a vrátí uživatele na úvod. */
export function LogoutButton() {
    return (
        <form action={logout}>
            <Button type="submit" variant="ghost" size="md" aria-label="Odhlásit" title="Odhlásit">
                <LogOut />
            </Button>
        </form>
    )
}
