import { Workspace } from "@/components/workspace"
import { DEMO_PATIENT, demoPhotos } from "@/lib/demo"

export const metadata = { title: "Ukázka | Sledování kožních útvarů" }

export default function DemoPage() {
    return (
        <Workspace
            patient={DEMO_PATIENT}
            initialPhotos={demoPhotos()}
            demo
        />
    )
}
