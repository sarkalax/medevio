import { cn } from "@/lib/cn"
import { CircleHelp } from "lucide-react"
import { useId } from "react"

/**
 * Ikona otazníku s nápovědou. Text se ukáže po najetí myší, po zaměření
 * klávesnicí i po klepnutí na dotykovém displeji (klepnutí tlačítko zaměří).
 */
export function HelpTip({ text, className }: { text: string; className?: string }) {
    const id = useId()
    return (
        <span className={cn("group relative inline-flex", className)}>
            <button
                type="button"
                aria-label="Nápověda"
                aria-describedby={id}
                className="grid size-5 cursor-help place-items-center rounded-full text-ink-muted hover:text-ink focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            >
                <CircleHelp className="size-4" />
            </button>
            <span
                role="tooltip"
                id={id}
                className="pointer-events-none invisible absolute top-full -left-2 z-20 mt-1.5 w-64 rounded-lg bg-ink px-3 py-2 text-xs leading-5 font-normal tracking-normal text-white normal-case opacity-0 shadow-float transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
            >
                {text}
            </span>
        </span>
    )
}
