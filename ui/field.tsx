import { cn } from "@/lib/cn"
import {
    useId,
    type InputHTMLAttributes,
    type ReactNode,
    type TextareaHTMLAttributes,
} from "react"

/** Hvězdička u povinného pole. Čtečka ji přeskočí, povinnost hlásí atribut required. */
export function RequiredMark() {
    return (
        <span className="text-red" aria-hidden="true">
            {" *"}
        </span>
    )
}

const control =
    "w-full rounded-lg border border-line bg-surface text-[13px] text-ink outline-none placeholder:text-ink-muted focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-40"

export function TextField({
    label,
    hint,
    trailing,
    id,
    className,
    ...props
}: {
    label?: string
    hint?: string
    trailing?: ReactNode
} & InputHTMLAttributes<HTMLInputElement>) {
    const autoId = useId()
    const fieldId = id ?? autoId
    return (
        <div className="flex flex-col gap-1.5">
            {label ? (
                <label
                    htmlFor={fieldId}
                    className="text-[13px] font-medium text-ink"
                >
                    {label}
                    {props.required ? <RequiredMark /> : null}
                </label>
            ) : null}
            <div className="relative">
                <input
                    id={fieldId}
                    aria-describedby={hint ? `${fieldId}-hint` : undefined}
                    className={cn(
                        "h-9 px-3",
                        trailing ? "pr-9" : undefined,
                        control,
                        className,
                    )}
                    {...props}
                />
                {trailing ? (
                    <span className="absolute inset-y-0 right-2 grid place-items-center text-ink-muted">
                        {trailing}
                    </span>
                ) : null}
            </div>
            {hint ? (
                <p id={`${fieldId}-hint`} className="text-xs text-ink-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}

export function TextArea({
    label,
    hint,
    id,
    className,
    ...props
}: {
    label?: string
    hint?: string
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
    const autoId = useId()
    const fieldId = id ?? autoId
    return (
        <div className="flex flex-col gap-1.5">
            {label ? (
                <label
                    htmlFor={fieldId}
                    className="text-[13px] font-medium text-ink"
                >
                    {label}
                </label>
            ) : null}
            <textarea
                id={fieldId}
                aria-describedby={hint ? `${fieldId}-hint` : undefined}
                className={cn(
                    "min-h-24 resize-y px-3 py-2 leading-5",
                    control,
                    className,
                )}
                {...props}
            />
            {hint ? (
                <p id={`${fieldId}-hint`} className="text-xs text-ink-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}

export function Checkbox({
    label,
    className,
    ...props
}: { label: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
    return (
        <label
            className={cn(
                "relative flex cursor-pointer items-start gap-2.5 text-[13px] leading-5 text-ink",
                className,
            )}
        >
            <input type="checkbox" className="peer sr-only" {...props} />
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-sm border border-line-strong bg-surface text-transparent peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30 peer-disabled:opacity-40">
                <svg
                    viewBox="0 0 16 16"
                    className="size-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                >
                    <path
                        d="M3.5 8.2 6.4 11.2 12.5 4.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
            <span>{label}</span>
        </label>
    )
}
