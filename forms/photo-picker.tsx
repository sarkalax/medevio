/* eslint-disable @next/next/no-img-element -- náhled je dočasná blob URL vybraného souboru, optimalizace přes next/image tu nedává smysl */

import { RequiredMark } from "@/ui"
import { Camera, X } from "lucide-react"
import type { RefObject } from "react"

type Props = {
    /** id skrytého pole souboru (na něj odkazuje i „Vybrat fotku“ pod tlačítkem) */
    inputId: string
    inputRef: RefObject<HTMLInputElement | null>
    /** Náhled vybrané fotky, nebo null */
    image: string | null
    onPick: (file: File | null) => void
    onRemove: () => void
}

/** Výběr fotky: velká plocha pro vyfocení / výběr souboru, nebo náhled s křížkem. */
export function PhotoPicker({
    inputId,
    inputRef,
    image,
    onPick,
    onRemove,
}: Props) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
                Snímek
                <RequiredMark />
            </label>
            {image ? (
                <div className="relative overflow-hidden rounded-xl border border-line">
                    <img
                        src={image}
                        alt="Náhled nového snímku"
                        className="aspect-4/3 w-full object-cover"
                    />
                    <button
                        type="button"
                        aria-label="Odebrat snímek"
                        title="Odebrat snímek"
                        onClick={onRemove}
                        className="absolute top-2 right-2 grid size-7 cursor-pointer place-items-center rounded-full bg-ink/70 text-white hover:bg-ink"
                    >
                        <X />
                    </button>
                </div>
            ) : (
                <label
                    htmlFor={inputId}
                    className="flex aspect-4/3 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line-strong bg-hover text-ink-secondary transition-colors focus-within:ring-2 focus-within:ring-primary/40 hover:border-primary hover:bg-primary-soft hover:text-primary-pressed"
                >
                    <Camera className="size-6" />
                    <span className="text-[13px] font-medium">
                        Pořídit snímek nebo vybrat soubor
                    </span>
                    <span className="text-xs text-ink-muted">
                        JPEG, PNG, WebP
                    </span>
                </label>
            )}
            <input
                ref={inputRef}
                id={inputId}
                type="file"
                required
                accept="image/jpeg,image/png,image/webp"
                // Na telefonu rovnou zadní fotoaparát
                capture="environment"
                className="sr-only"
                onChange={(event) => onPick(event.target.files?.[0] ?? null)}
            />
        </div>
    )
}
