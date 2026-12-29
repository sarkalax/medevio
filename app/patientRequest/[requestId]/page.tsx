import { AppBar } from "@/components/app-bar"
import { ErrorPanel } from "@/components/error-panel"
import { Workspace } from "@/components/workspace"
import { LogoutButton } from "@/components/logout-button"
import { hasAccess } from "@/lib/access"
import { MedevioError, UUID_RE } from "@/lib/medevio"
import { loadRequestData, type RequestData } from "@/operations/load-request"
import { notFound, redirect } from "next/navigation"
import { Suspense } from "react"

export const metadata = { title: "Požadavek | Sledování kožních útvarů" }

export default function RequestPage({
    params,
}: PageProps<"/patientRequest/[requestId]">) {
    return (
        <Suspense
            fallback={
                <>
                    <AppBar />
                    <p
                        role="status"
                        className="grid flex-1 place-items-center p-6 text-[13px] text-ink-secondary"
                    >
                        Načítám požadavek…
                    </p>
                </>
            }
        >
            <Loader params={params} />
        </Suspense>
    )
}

async function Loader({
    params,
}: Pick<PageProps<"/patientRequest/[requestId]">, "params">) {
    const { requestId } = await params
    if (!UUID_RE.test(requestId)) notFound()
    // Bez platného přihlášení se data nenačtou: nejdřív kód, pak zpět sem.
    if (!(await hasAccess())) redirect(`/login?next=/patientRequest/${requestId}`)

    let data: RequestData
    try {
        data = await loadRequestData(requestId)
    } catch (error) {
        if (error instanceof MedevioError) {
            return (
                <>
                    <AppBar actions={<LogoutButton />} />
                    <ErrorPanel error={error} />
                </>
            )
        }
        throw error
    }

    return (
        <Workspace
            patient={data.patient}
            initialPhotos={data.photos}
            demo={false}
            initialConsent={
                data.consentConfirmedAt
                    ? { confirmedAt: data.consentConfirmedAt, earlier: true }
                    : null
            }
            context={{
                requestId,
                request: data.request,
                notice:
                    data.skipped > 0 || data.truncated
                        ? `Některé snímky se nepodařilo načíst${data.truncated ? " (pacient má více požadavků, než aplikace prochází)" : ""}.`
                        : null,
            }}
        />
    )
}
