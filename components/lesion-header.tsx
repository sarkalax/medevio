import type { Lesion } from "@/types/lesions"
import { lesionChange } from "@/utils/change"
import { formatDate, formatDelta, formatMm, formatSpan } from "@/utils/format"

function Stat({
    label,
    value,
    sub,
}: {
    label: string
    value: string
    sub?: string
}) {
    return (
        <div className="leading-tight">
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">
                {value}
            </dd>
            {sub ? <dd className="text-xs text-ink-muted">{sub}</dd> : null}
        </div>
    )
}

export function LesionHeader({ lesion }: { lesion: Lesion }) {
    const change = lesionChange(lesion)
    return (
        <header className="flex flex-wrap items-start justify-between gap-3">
            <div>
                <h1 className="text-xl font-semibold tracking-tight">
                    {lesion.label}
                </h1>
                <p className="text-[13px] text-ink-secondary">{lesion.site}</p>
            </div>
            {change ? (
                <dl className="flex gap-6 text-[13px]">
                    <Stat
                        label="První měření"
                        value={`${formatMm(change.fromMm)} mm`}
                        sub={formatDate(change.firstDate)}
                    />
                    <Stat
                        label="Poslední měření"
                        value={`${formatMm(change.toMm)} mm`}
                        sub={formatDate(change.lastDate)}
                    />
                    <Stat
                        label={`Změna za ${formatSpan(change.days)}`}
                        value={formatDelta(change)}
                    />
                </dl>
            ) : null}
        </header>
    )
}
