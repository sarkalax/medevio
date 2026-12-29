import { cn } from "@/lib/cn"
import type { HTMLAttributes } from "react"

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
    tone?: "success" | "warning" | "neutral" | "accent" | "primary"
    size?: "sm" | "md"
}

const tones = {
    success: "bg-green-soft text-green",
    warning: "bg-soft-yellow text-warning",
    neutral: "bg-hover text-ink-secondary",
    accent: "bg-purple-soft text-purple",
    primary: "bg-primary-soft text-primary-pressed",
}

export function Badge({
    tone = "neutral",
    size = "md",
    className,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full whitespace-nowrap",
                tones[tone],
                size === "sm"
                    ? "h-5 px-1.5 text-[10px] font-bold tracking-[0.04em] uppercase"
                    : "h-8 px-3 text-[13px] font-medium",
                className,
            )}
            {...props}
        />
    )
}
