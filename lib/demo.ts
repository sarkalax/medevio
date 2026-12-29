import { type Photo } from "@/types/lesions"
import { formatDescription } from "@/utils/description"

/**
 * Ukázková data: vygenerované „fotky“ kůže (SVG), žádní skuteční pacienti.
 * Tři příběhy: kožní útvar, který roste, kožní útvar beze změny a nový kožní útvar s jednou fotkou.
 */

export const DEMO_PATIENT = { name: "Demo Pacient", dob: "1988-04-17" }

type Spec = {
    skin: [string, string]
    lesion: { inner: string; outer: string }
    sizeMm: number
    /** posun „fotoaparátu“, aby snímky nebyly dokonale zarovnané */
    dx: number
    dy: number
    seed: number
}

const PX_PER_MM = 16

function svg(spec: Spec): string {
    const r = (spec.sizeMm * PX_PER_MM) / 2
    const cx = 300 + spec.dx
    const cy = 225 + spec.dy
    const wobble = (i: number) => 1 + 0.1 * Math.sin(spec.seed * 3.1 + i * 1.7)
    const points = Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const radius = r * wobble(i)
        return [
            cx + Math.cos(angle) * radius,
            cy + Math.sin(angle) * radius * 0.92,
        ]
    })
    const path =
        points
            .map(([x, y], i) => {
                const [nx, ny] = points[(i + 1) % points.length]
                const mx = (x + nx) / 2
                const my = (y + ny) / 2
                return i === 0
                    ? `M${mx.toFixed(1)},${my.toFixed(1)}`
                    : `Q${x.toFixed(1)},${y.toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`
            })
            .join(" ") +
        ` Q${points[0][0].toFixed(1)},${points[0][1].toFixed(1)} ${((points[0][0] + points[1][0]) / 2).toFixed(1)},${((points[0][1] + points[1][1]) / 2).toFixed(1)}Z`

    const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
<defs>
<radialGradient id="s" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${spec.skin[0]}"/><stop offset="1" stop-color="${spec.skin[1]}"/></radialGradient>
<radialGradient id="l" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${spec.lesion.inner}"/><stop offset="1" stop-color="${spec.lesion.outer}"/></radialGradient>
<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${spec.seed}" result="t"/><feColorMatrix in="t" type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.18"/></feComponentTransfer></filter>
<filter id="b"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>
<rect width="600" height="450" fill="url(#s)"/>
<rect width="600" height="450" filter="url(#n)"/>
<path d="${path}" fill="url(#l)" filter="url(#b)"/>
<rect width="600" height="450" filter="url(#n)" opacity=".5"/>
</svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`
}

const MOLE = { inner: "#6b4126", outer: "#3d2314" }
const TONE_A: [string, string] = ["#e8b99b", "#cf9877"]
const TONE_B: [string, string] = ["#e6b497", "#c98f6f"]
const TONE_C: [string, string] = ["#ebc0a2", "#d49d7d"]

const MOLE_ABCDE: string[][] = [
    [],
    ["E"],
    ["B", "D", "E"],
    ["A", "B", "C", "D", "E"],
]
const LIGHT_MOLE = { inner: "#8a5a3c", outer: "#5e3a24" }

const MOLE_STORY: [string, number, number, number][] = [
    ["2025-03-12T09:30:00+01:00", 6, 4, -6],
    ["2025-09-18T10:05:00+02:00", 6.8, -7, 5],
    ["2026-03-20T09:45:00+01:00", 7.9, 6, 8],
    ["2026-12-10T11:10:00+01:00", 9.2, -3, -5],
]

/** Kožní útvar beze změny: kontroly ukazují stejnou velikost */
const STABLE_STORY: [string, number, number, number][] = [
    ["2025-09-18T10:08:00+02:00", 4, 0, 0],
    ["2026-03-20T09:50:00+01:00", 4.1, 8, -4],
    ["2026-12-10T11:14:00+01:00", 4, -6, 6],
]

function make(
    id: string,
    takenAt: string,
    image: string,
    description: string | null,
    uploadedBy: string | null,
): Photo {
    return {
        id,
        url: image,
        contentType: "image/svg+xml",
        takenAt,
        description,
        uploadedBy,
        visibleToPatient: false,
        requestId: "demo",
    }
}

export function demoPhotos(): Photo[] {
    const photos: Photo[] = []
    const doctor = "MUDr. Novák"

    MOLE_STORY.forEach(([date, sizeMm, dx, dy], index) => {
        photos.push(
            make(
                `mole-${index}`,
                date,
                svg({
                    skin: TONE_A,
                    lesion: MOLE,
                    sizeMm,
                    dx,
                    dy,
                    seed: index + 3,
                }),
                formatDescription({
                    label: "Névus",
                    site: "Záda vlevo",
                    sizeMm,
                    criteria: MOLE_ABCDE[index],
                    note:
                        index === 3
                            ? "nepravidelný okraj"
                            : index === 0
                              ? "výchozí stav"
                              : "",
                }),
                doctor,
            ),
        )
    })

    STABLE_STORY.forEach(([date, sizeMm, dx, dy], index) => {
        photos.push(
            make(
                `stable-${index}`,
                date,
                svg({
                    skin: TONE_B,
                    lesion: LIGHT_MOLE,
                    sizeMm,
                    dx,
                    dy,
                    seed: 11,
                }),
                formatDescription({
                    label: "Znaménko",
                    site: "Paže vpravo",
                    sizeMm,
                    criteria: [],
                    note: index === 0 ? "pravidelné, sledovat" : "beze změny",
                }),
                doctor,
            ),
        )
    })

    photos.push(
        make(
            "new-0",
            "2026-12-10T11:20:00+01:00",
            svg({
                skin: TONE_C,
                lesion: MOLE,
                sizeMm: 3.5,
                dx: 5,
                dy: -3,
                seed: 21,
            }),
            formatDescription({
                label: "Pigmentová skvrna",
                site: "Obličej",
                sizeMm: 3.5,
                criteria: [],
                note: "nově zjištěno, kontrola za 3 měsíce",
            }),
            doctor,
        ),
        make(
            "patient-0",
            "2026-12-22T18:42:00+01:00",
            svg({
                skin: TONE_A,
                lesion: MOLE,
                sizeMm: 5,
                dx: 12,
                dy: 10,
                seed: 31,
            }),
            null,
            "Demo Pacient",
        ),
    )

    return photos
}
