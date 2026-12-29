import { HelpButton } from "@/components/help-dialog"
import { AppHeader, Badge, BrandLockup } from "@/ui"
import type { ReactNode } from "react"

/**
 * Horní lišta aplikace. Vpravo nápověda a akce stránky (např. Odhlásit,
 * „Připravit zápis“), jako u Mapy vpichů.
 */
export function AppBar({
    demo = false,
    actions,
}: {
    demo?: boolean
    actions?: ReactNode
}) {
    return (
        <AppHeader
            start={<BrandLockup title="Sledování kožních útvarů" />}
            end={
                <div className="flex items-center gap-2">
                    {demo ? <Badge tone="warning">Demo</Badge> : null}
                    <HelpButton />
                    {actions}
                </div>
            }
        />
    )
}
