import { cn } from "@/lib/cn"
import type { ButtonHTMLAttributes } from "react"

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string
    variant?: "ghost" | "primary" | "danger" | "secondary"
    shape?: "square" | "circle"
    size?: "sm" | "md"
}

const variants = {
    ghost: "text-ink-secondary hover:bg-hover hover:text-ink",
    primary:
        "bg-primary text-white hover:bg-primary-hover active:bg-primary-pressed",
    danger: "text-red hover:bg-red-soft",
    secondary: "border border-line bg-surface text-ink hover:bg-hover",
}

export function IconButton({
    label,
    variant = "ghost",
    shape = "square",
    size = "sm",
    className,
    type = "button",
    ...props
}: IconButtonProps) {
    return (
        <button
            type={type}
            aria-label={label}
            title={label}
            className={cn(
                "inline-flex cursor-pointer items-center justify-center font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
                variants[variant],
                shape === "circle" ? "rounded-full" : "rounded-lg",
                size === "sm" ? "size-8 text-[13px]" : "size-9 text-sm",
                className,
            )}
            {...props}
        />
    )
}
