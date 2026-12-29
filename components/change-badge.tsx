import type { Lesion } from "@/types/lesions"
import { Badge } from "@/ui"
import { lesionChange } from "@/utils/change"
import { formatDelta } from "@/utils/format"
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react"

/** Změna velikosti od prvního měření, např. „↗ +3,2 mm (+53 %)“. Bez dvou měření nic. */
export function ChangeBadge({ lesion }: { lesion: Lesion }) {
    const change = lesionChange(lesion)
    if (!change) return null
    const Icon =
        change.deltaMm > 0
            ? ArrowUpRight
            : change.deltaMm < 0
              ? ArrowDownRight
              : ArrowRight
    return (
        <Badge size="md" className="h-6 gap-1 px-2 text-xs">
            <Icon className="size-3.5" /> {formatDelta(change)}
        </Badge>
    )
}
