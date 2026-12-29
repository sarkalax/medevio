import { type LesionPhoto } from "@/types/lesions"
import { formatDate, formatMm } from "@/utils/format"

/** Jednoduchý graf ručně zadaných velikostí v čase. Osa X je skutečný čas. */
export function SizeChart({
    photos,
    activeIds,
}: {
    photos: LesionPhoto[]
    activeIds: string[]
}) {
    const points = photos.filter((photo) => photo.sizeMm != null)
    if (points.length < 2) {
        return (
            <p className="rounded-lg bg-hover px-3 py-6 text-center text-[13px] text-ink-muted">
                Graf se zobrazí od dvou změřených hodnot.
            </p>
        )
    }

    const W = 520
    const H = 150
    const padL = 36
    const padR = 16
    const padT = 24
    const padB = 26

    const times = points.map((p) => Date.parse(p.takenAt))
    const values = points.map((p) => p.sizeMm!)
    const minT = Math.min(...times)
    const maxT = Math.max(...times)
    // „hezký“ horní okraj osy: násobek kroku 1/2/5/10, aby popisky nebyly 11, 5, 0
    const rawTop = Math.max(...values) * 1.15
    const step = rawTop <= 8 ? 2 : rawTop <= 20 ? 5 : rawTop <= 50 ? 10 : 20
    const maxV = Math.ceil(rawTop / step) * step
    const x = (t: number) =>
        padL + ((t - minT) / Math.max(1, maxT - minT)) * (W - padL - padR)
    const y = (v: number) => padT + (1 - v / maxV) * (H - padT - padB)

    const ticks = Array.from({ length: maxV / step + 1 }, (_, i) => i * step)
    const line = points
        .map((p) => `${x(Date.parse(p.takenAt))},${y(p.sizeMm!)}`)
        .join(" ")

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Vývoj velikosti: ${points
                .map(
                    (p) => `${formatDate(p.takenAt)} ${formatMm(p.sizeMm!)} mm`,
                )
                .join(", ")}`}
            className="h-auto w-full"
        >
            {ticks.map((tick) => (
                <g key={tick}>
                    <line
                        x1={padL}
                        x2={W - padR}
                        y1={y(tick)}
                        y2={y(tick)}
                        className="stroke-line"
                        strokeWidth="1"
                    />
                    <text
                        x={padL - 6}
                        y={y(tick) + 3.5}
                        textAnchor="end"
                        className="fill-ink-muted text-[10px]"
                    >
                        {tick}
                    </text>
                </g>
            ))}
            <polyline
                points={line}
                fill="none"
                className="stroke-primary"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
            {points.map((p) => {
                const active = activeIds.includes(p.id)
                return (
                    <g key={p.id}>
                        <circle
                            cx={x(Date.parse(p.takenAt))}
                            cy={y(p.sizeMm!)}
                            r={active ? 5.5 : 3.5}
                            className={
                                active
                                    ? "fill-primary stroke-white"
                                    : "fill-surface stroke-primary"
                            }
                            strokeWidth="2"
                        />
                        <text
                            x={x(Date.parse(p.takenAt))}
                            y={y(p.sizeMm!) - 9}
                            textAnchor="middle"
                            className="fill-ink text-[10px] font-medium"
                        >
                            {formatMm(p.sizeMm!)}
                        </text>
                        <text
                            x={x(Date.parse(p.takenAt))}
                            y={H - 8}
                            textAnchor="middle"
                            className="fill-ink-muted text-[9px]"
                        >
                            {new Date(p.takenAt).toLocaleDateString("cs-CZ", {
                                month: "numeric",
                                year: "2-digit",
                                timeZone: "Europe/Prague",
                            })}
                        </text>
                    </g>
                )
            })}
            <text
                x={padL - 6}
                y={10}
                textAnchor="end"
                className="fill-ink-muted text-[9px]"
            >
                mm
            </text>
        </svg>
    )
}
