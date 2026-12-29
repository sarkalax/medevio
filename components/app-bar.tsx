import { AppHeader, Badge, BrandLockup, HelpTip } from "@/ui"
import type { ReactNode } from "react"

/** Horní lišta aplikace. Akce stránky (např. „Připravit zápis“) jsou vpravo, jako u Mapy vpichů. */
export function AppBar({
    demo = false,
    actions,
}: {
    demo?: boolean
    actions?: ReactNode
}) {
    return (
        <AppHeader
            start={
                <div className="flex items-center gap-2">
                    <BrandLockup title="Sledování kožních útvarů" />
                    <HelpTip text="Dokumentační nástroj. Fotky neanalyzuje, nehodnotí a nestanovuje diagnózu." />
                </div>
            }
            end={
                <div className="flex items-center gap-2">
                    {demo ? <Badge tone="warning">Demo</Badge> : null}
                    {actions}
                </div>
            }
        />
    )
}
