/* eslint-disable @next/next/no-img-element -- malé statické logo, optimalizace obrázků tu není potřeba */
import { cn } from "@/lib/cn"

/** Logo aplikace (public/logo.png, 96 px pro ostré zobrazení na 32 px). */
export function Mark({ className }: { className?: string }) {
    return (
        <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className={cn("size-8 shrink-0", className)}
        />
    )
}
