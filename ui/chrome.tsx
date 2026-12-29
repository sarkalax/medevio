import { Mark } from "@/ui/mark"
import type { ReactNode } from "react"

export function SectionLabel({ children }: { children: ReactNode }) {
    return (
        <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-muted uppercase">
            {children}
        </p>
    )
}

export function AppHeader({
    start,
    center,
    end,
}: {
    start?: ReactNode
    center?: ReactNode
    end?: ReactNode
}) {
    return (
        <header className="flex h-16 items-center gap-4 border-b border-line bg-surface px-3">
            <div className="flex min-w-0 items-center gap-3">{start}</div>
            <div className="hidden min-w-0 flex-1 items-center gap-3 sm:flex">
                {center}
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1">{end}</div>
        </header>
    )
}

export function BrandLockup({
    title,
    product = "Medevio Connect",
}: {
    title: string
    product?: string
}) {
    return (
        <div className="flex min-w-0 items-center gap-3">
            <Mark className="size-10 shrink-0" />
            <div className="min-w-0 leading-tight">
                <div className="truncate text-base font-semibold tracking-tight text-ink">
                    {title}
                </div>
                <div className="truncate text-[13px] text-ink-muted">{product}</div>
            </div>
        </div>
    )
}
