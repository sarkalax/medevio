import { logout } from "@/operations/access"
import { IconButton } from "@/ui"
import { LogOut } from "lucide-react"

/** Odhlášení: server smaže cookie s relací a vrátí uživatele na úvod. */
export function LogoutButton() {
    return (
        <form action={logout}>
            <IconButton type="submit" label="Odhlásit" size="md">
                <LogOut />
            </IconButton>
        </form>
    )
}
