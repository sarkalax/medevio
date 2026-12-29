import { OLD_REQUEST_DAYS } from "@/constants/request"
import type { RequestTarget } from "@/types/request"
import { formatDate, formatSpan } from "@/utils/format"
import { FileText, TriangleAlert } from "lucide-react"

/**
 * Kam se ukládají fotky a zápis. U staršího požadavku upozornění: lékař mohl
 * rozšíření otevřít ze staré návštěvy a dnešní dokumentace by skončila u ní.
 */
export function RequestTargetNote({ target }: { target: RequestTarget }) {
    const date = formatDate(target.createdAt)
    if (target.ageDays > OLD_REQUEST_DAYS) {
        return (
            <p className="flex items-start gap-2 rounded-xl bg-soft-yellow px-3 py-2.5 text-[13px] leading-5 text-warning">
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                <span>
                    <strong className="font-semibold">Starší požadavek.</strong>{" "}
                    Fotky a zápis se uloží k požadavku {target.label} z{" "}
                    <span className="whitespace-nowrap">{date}</span>,
                    který je {formatSpan(target.ageDays)} starý. Pokud
                    dokumentujete dnešní návštěvu, otevřete rozšíření z jejího
                    požadavku.
                </span>
            </p>
        )
    }
    return (
        <p className="flex items-start gap-2 text-xs leading-5 text-ink-muted">
            <FileText className="mt-0.5 size-3.5 shrink-0" />
            <span>
                Ukládá se k požadavku{" "}
                <span className="font-medium text-ink-secondary">{target.label}</span>{" "}
                <span className="whitespace-nowrap">· {date}</span>
            </span>
        </p>
    )
}
