import { cn } from "@/lib/cn"
import { ChevronDown } from "lucide-react"
import type { SelectHTMLAttributes } from "react"

/** Nativní select s vlastní šipkou. Prohlížeč by ji jinak kreslil až u samého okraje. */
export function Select({
    className,
    children,
    ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <div className="relative">
            <select
                className={cn(
                    "h-9 w-full cursor-pointer appearance-none rounded-lg border border-line bg-surface pr-9 pl-3 text-[13px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
                    className,
                )}
                {...props}
            >
                {children}
            </select>
            <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-muted"
            />
        </div>
    )
}
