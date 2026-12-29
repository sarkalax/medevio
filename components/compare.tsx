"use client"

/* eslint-disable @next/next/no-img-element -- fotky jsou podepsané URL / blob / data URI, next/image se nehodí */

import { CriteriaChips } from "@/components/criteria"
import { Button, Segmented } from "@/ui"
import { cn } from "@/lib/cn"
import { formatDate, formatMm } from "@/utils/format"
import { type LesionPhoto } from "@/types/lesions"
import { Minus, Plus, RotateCcw } from "lucide-react"
import { useState } from "react"

export type CompareMode = "side" | "overlay"

type Props = {
    before: LesionPhoto
    after: LesionPhoto
    mode: CompareMode
    onModeChange: (mode: CompareMode) => void
}

/** Porovnání dvou fotek stejného kožního útvaru: vedle sebe, nebo překrytí s posuvníkem. Zoom je společný. */
export function Compare({ before, after, mode, onModeChange }: Props) {
    const [zoom, setZoom] = useState(1)
    const [origin, setOrigin] = useState({ x: 50, y: 50 })
    const [split, setSplit] = useState(50)

    const reset = () => {
        setZoom(1)
        setOrigin({ x: 50, y: 50 })
    }

    const pickOrigin = (event: React.MouseEvent<HTMLElement>) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setOrigin({
            x: ((event.clientX - rect.left) / rect.width) * 100,
            y: ((event.clientY - rect.top) / rect.height) * 100,
        })
        if (zoom === 1) setZoom(2)
    }

    const imageStyle = {
        transform: `scale(${zoom})`,
        transformOrigin: `${origin.x}% ${origin.y}%`,
    }

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Segmented
                    label="Způsob porovnání"
                    variant="neutral"
                    value={mode}
                    onChange={onModeChange}
                    options={[
                        { value: "side", label: "Vedle sebe" },
                        { value: "overlay", label: "Překrytí" },
                    ]}
                />
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        aria-label="Oddálit"
                        onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))}
                        disabled={zoom <= 1}
                    >
                        <Minus />
                    </Button>
                    <span className="w-12 text-center text-[13px] tabular-nums text-ink-secondary">
                        {Math.round(zoom * 100)} %
                    </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        aria-label="Přiblížit"
                        onClick={() => setZoom((z) => Math.min(4, +(z + 0.5).toFixed(1)))}
                        disabled={zoom >= 4}
                    >
                        <Plus />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={reset} disabled={zoom === 1}>
                        <RotateCcw /> Původní
                    </Button>
                </div>
            </div>

            {mode === "side" ? (
                <div className="grid gap-3 sm:grid-cols-2">
                    <Frame
                        photo={before}
                        tag="Před"
                        style={imageStyle}
                        onClick={pickOrigin}
                    />
                    <Frame
                        photo={after}
                        tag="Po"
                        style={imageStyle}
                        onClick={pickOrigin}
                    />
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    <div
                        className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl border border-line bg-canvas select-none"
                        onClick={pickOrigin}
                    >
                        <img
                            src={before.url}
                            alt={`Před: ${formatDate(before.takenAt)}`}
                            className="absolute inset-0 size-full object-cover"
                            style={imageStyle}
                            draggable={false}
                        />
                        <img
                            src={after.url}
                            alt={`Po: ${formatDate(after.takenAt)}`}
                            className="absolute inset-0 size-full object-cover"
                            style={{ ...imageStyle, clipPath: `inset(0 ${100 - split}% 0 0)` }}
                            draggable={false}
                        />
                        <div
                            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.25)]"
                            style={{ left: `${split}%` }}
                        />
                        <Caption className="left-2" tone="after">
                            Po · {formatDate(after.takenAt)}
                        </Caption>
                        <Caption className="right-2" tone="before">
                            Před · {formatDate(before.takenAt)}
                        </Caption>
                    </div>
                    <label className="flex items-center gap-3 text-[13px] text-ink-secondary">
                        <span className="w-16 shrink-0">Posuvník</span>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={split}
                            onChange={(event) => setSplit(Number(event.target.value))}
                            className="h-1.5 w-full cursor-pointer accent-primary"
                            aria-label="Poměr fotek Po a Před"
                        />
                    </label>
                </div>
            )}
            <p className="text-xs text-ink-muted">
                Klikněte do fotky pro přiblížení daného místa. Zoom se mění u obou fotek najednou.
            </p>
        </div>
    )
}

function Frame({
    photo,
    tag,
    style,
    onClick,
}: {
    photo: LesionPhoto
    tag: string
    style: React.CSSProperties
    onClick: (event: React.MouseEvent<HTMLElement>) => void
}) {
    return (
        <figure className="flex flex-col gap-1.5">
            <div
                className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl border border-line bg-canvas"
                onClick={onClick}
            >
                <img
                    src={photo.url}
                    alt={`${tag}: ${formatDate(photo.takenAt)}`}
                    className="size-full object-cover"
                    style={style}
                    draggable={false}
                />
                <Caption className="left-2" tone={tag === "Po" ? "after" : "before"}>
                    {tag}
                </Caption>
            </div>
            <figcaption className="flex items-baseline justify-between text-[13px]">
                <span className="font-medium text-ink">{formatDate(photo.takenAt)}</span>
                <span className="text-ink-secondary">
                    {photo.sizeMm != null ? `${formatMm(photo.sizeMm)} mm` : "bez měření"}
                </span>
            </figcaption>
            <CriteriaChips tokens={photo.criteria} />
            {photo.note ? <p className="text-xs text-ink-muted">{photo.note}</p> : null}
        </figure>
    )
}

function Caption({
    children,
    className,
    tone,
}: {
    children: React.ReactNode
    className?: string
    tone: "before" | "after"
}) {
    return (
        <span
            className={cn(
                "pointer-events-none absolute top-2 rounded-md px-2 py-0.5 text-[11px] font-semibold text-white",
                tone === "after" ? "bg-primary" : "bg-ink/70",
                className,
            )}
        >
            {children}
        </span>
    )
}
