import { Compare, type CompareMode } from "@/components/compare"
import { CriteriaTable } from "@/components/criteria"
import { LesionHeader } from "@/components/lesion-header"
import { PhotoTimeline } from "@/components/photo-timeline"
import { SinglePhoto } from "@/components/single-photo"
import { SizeChart } from "@/components/size-chart"
import type { Lesion, PhotoChoice } from "@/types/lesions"
import { SectionLabel } from "@/ui"

type Props = {
    lesion: Lesion
    mode: CompareMode
    onModeChange: (mode: CompareMode) => void
    choice: PhotoChoice
    onChoice: (next: PhotoChoice) => void
}

export function LesionDetail({
    lesion,
    mode,
    onModeChange,
    choice,
    onChoice,
}: Props) {
    const { photos } = lesion
    const before = photos.find((p) => p.id === choice.before) ?? photos[0]
    const after =
        photos.find((p) => p.id === choice.after) ?? photos[photos.length - 1]
    const single = photos.length < 2

    return (
        <div className="flex flex-col gap-5">
            <LesionHeader lesion={lesion} />

            {single ? (
                <SinglePhoto lesion={lesion} />
            ) : (
                <Compare
                    before={before}
                    after={after}
                    mode={mode}
                    onModeChange={onModeChange}
                />
            )}

            <PhotoTimeline
                lesion={lesion}
                beforeId={before.id}
                afterId={after.id}
                single={single}
                onChoice={onChoice}
            />

            <section className="flex flex-col gap-2">
                <SectionLabel>ABCDE kritéria v čase</SectionLabel>
                <CriteriaTable photos={photos} />
            </section>

            <section className="flex flex-col gap-2">
                <SectionLabel>Vývoj velikosti</SectionLabel>
                <div className="rounded-xl border border-line bg-surface p-3">
                    <SizeChart
                        photos={photos}
                        activeIds={single ? [] : [before.id, after.id]}
                    />
                </div>
            </section>
        </div>
    )
}
