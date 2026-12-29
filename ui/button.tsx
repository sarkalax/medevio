import { cn } from "@/lib/cn"
import type { ButtonHTMLAttributes } from "react"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost" | "danger" | "link"
    size?: "sm" | "md" | "lg"
}

const variants = {
    primary:
        "bg-primary text-white hover:bg-primary-hover active:bg-primary-pressed",
    secondary: "border border-line bg-surface text-ink hover:bg-hover",
    ghost: "bg-transparent text-ink-secondary hover:bg-hover hover:text-ink",
    danger: "border border-line bg-surface text-red hover:bg-red-soft",
    link: "h-auto rounded-md bg-transparent px-0 text-primary hover:text-primary-pressed",
}

const sizes = {
    sm: "h-8 gap-1.5 rounded-lg px-3 text-[13px]",
    md: "h-9 gap-2 rounded-lg px-3.5 text-sm",
    lg: "h-10 gap-2 rounded-lg px-4 text-[15px]",
}

const linkSizes = {
    sm: "gap-1.5 text-[13px]",
    md: "gap-2 text-sm",
    lg: "gap-2 text-[15px]",
}

export function Button({
    variant = "primary",
    size = "sm",
    className,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={cn(
                "inline-flex cursor-pointer items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
                variants[variant],
                variant === "link" ? linkSizes[size] : sizes[size],
                className,
            )}
            {...props}
        />
    )
}
