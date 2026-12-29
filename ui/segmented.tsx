"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

export type SegmentOption<T extends string> = {
    value: T
    label: ReactNode
    badge?: ReactNode
}

type SegmentedProps<T extends string> = {
    label: string
    value: T
    onChange: (value: T) => void
    options: SegmentOption<T>[]
    variant?: "accent" | "neutral"
    fullWidth?: boolean
    className?: string
}

export function Segmented<T extends string>({
    label,
    value,
    onChange,
    options,
    variant = "accent",
    fullWidth = false,
    className,
}: SegmentedProps<T>) {
    return (
        <div
            role="group"
            aria-label={label}
            className={cn(
                variant === "neutral" ? "inline-flex rounded-lg bg-canvas p-0.5" : "inline-flex items-center gap-0.5",
                fullWidth && "flex w-full",
                className,
            )}
        >
            {options.map((option) => {
                const selected = option.value === value
                return (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onChange(option.value)}
                        className={cn(
                            "inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                            fullWidth && "min-w-0 flex-1",
                            variant === "accent" && selected && "bg-primary text-white",
                            variant === "accent" && !selected && "text-ink-secondary hover:bg-surface hover:text-ink",
                            variant === "neutral" &&
                                selected &&
                                "bg-surface text-ink shadow-[0_1px_2px_rgb(28_31_36/0.08)]",
                            variant === "neutral" && !selected && "text-ink-secondary hover:text-ink",
                        )}
                    >
                        {option.label}
                        {option.badge != null ? (
                            <span className="text-xs font-medium text-ink-muted">{option.badge}</span>
                        ) : null}
                    </button>
                )
            })}
        </div>
    )
}
