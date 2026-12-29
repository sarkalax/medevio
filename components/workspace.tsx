"use client"

import { AppBar } from "@/components/app-bar"
import { ConsentDialog } from "@/components/consent"
import { LesionSidebar } from "@/components/lesion-sidebar"
import { LogoutButton } from "@/components/logout-button"
import { RecordDialog } from "@/components/record-dialog"
import { SidePanel } from "@/components/side-panel"
import { Toast } from "@/components/toast"
import { WorkspaceMain } from "@/components/workspace-main"
import { OVERVIEW, UNASSIGNED } from "@/constants/views"
import type { NewPhotoInput } from "@/forms/add-photo-form"
import { useConsent } from "@/hooks/use-consent"
import { usePhotoForm } from "@/hooks/use-photo-form"
import { usePhotos } from "@/hooks/use-photos"
import { useRecordDialog } from "@/hooks/use-record-dialog"
import { useSelection } from "@/hooks/use-selection"
import { useToast } from "@/hooks/use-toast"
import type { Consent, Photo } from "@/types/lesions"
import type { RequestTarget } from "@/types/request"
import { Button } from "@/ui"
import { FileText } from "lucide-react"

type Props = {
    patient: { name: string; dob: string | null }
    initialPhotos: Photo[]
    demo: boolean
    /** Souhlas převzatý z dřívějšího zápisu (jen živá data) */
    initialConsent?: Consent
    /** Jen ke čtení: formulář, souhlas a zápis do záznamu jsou vypnuté */
    readOnly?: boolean
    context?: {
        requestId: string
        /** Kam se ukládají fotky a zápis (zobrazí se u formuláře a v náhledu zápisu) */
        request: RequestTarget
        notice: string | null
    }
}

/** Pracovní plocha: skládá stav z hooků a předává ho třem sloupcům a dialogům. */
export function Workspace({
    patient,
    initialPhotos,
    demo,
    initialConsent = null,
    readOnly = false,
    context,
}: Props) {
    // Do Medevio se zapisuje jen u skutečného požadavku, ne v ukázce
    const requestId = demo ? null : (context?.requestId ?? null)
    const [toast, setToast] = useToast()
    const { lesions, unassigned, addPhoto } = usePhotos(initialPhotos, requestId)
    const selection = useSelection(lesions)
    const photoForm = usePhotoForm()
    const consent = useConsent(initialConsent)
    const record = useRecordDialog({ requestId, consent: consent.consent, onDone: setToast })

    function openForm(startNew: boolean) {
        // Nový útvar s otevřeným jiným útvarem nesouvisí: uprostřed se vrátíme na přehled
        if (startNew && selection.lesion) selection.select(OVERVIEW)
        photoForm.open(startNew)
    }

    async function submitPhoto(input: NewPhotoInput) {
        const { label, key } = await addPhoto(input)
        selection.openFresh(key)
        photoForm.close()
        record.noteAdded()
        setToast(`Fotka přidána ke kožnímu útvaru „${label}“.`)
    }

    return (
        <>
            <AppBar
                demo={demo}
                actions={
                    <>
                        {demo ? null : <LogoutButton />}
                        {readOnly ? null : (
                            <Button size="lg" disabled={lesions.length === 0} onClick={record.prepare}>
                                <FileText /> Připravit zápis
                            </Button>
                        )}
                    </>
                }
            />
            <div className="grid min-h-0 flex-1 lg:grid-cols-[288px_minmax(0,1fr)_336px]">
                <LesionSidebar
                    patient={patient}
                    lesions={lesions}
                    unassignedCount={unassigned.length}
                    selected={selection.selected}
                    showingUnassigned={selection.view === "unassigned"}
                    showingOverview={selection.view === "overview"}
                    onSelect={selection.select}
                    onSelectUnassigned={() => selection.select(UNASSIGNED)}
                    onSelectOverview={() => selection.select(OVERVIEW)}
                />

                <WorkspaceMain
                    view={selection.view}
                    lesion={selection.lesion}
                    lesions={lesions}
                    unassigned={unassigned}
                    notice={context?.notice ?? null}
                    mode={selection.mode}
                    onModeChange={selection.setMode}
                    choiceFor={selection.choiceFor}
                    onChoose={selection.choose}
                    onSelect={selection.select}
                    onSelectUnassigned={() => selection.select(UNASSIGNED)}
                    onAddNew={readOnly ? undefined : () => openForm(true)}
                />

                <SidePanel
                    readOnly={readOnly}
                    lesions={lesions}
                    lesion={selection.lesion}
                    form={photoForm.form}
                    target={context?.request ?? null}
                    consent={consent.consent}
                    onOpenForm={openForm}
                    onCloseForm={photoForm.close}
                    onRequestConsent={consent.request}
                    onSubmit={submitPhoto}
                    onPhotoPicked={photoForm.setHasUnsavedPhoto}
                />

                <RecordDialog
                    lesions={lesions}
                    open={record.open}
                    todayIso={record.todayIso}
                    consent={consent.consent}
                    target={context?.request ?? null}
                    demo={demo}
                    addedCount={record.addedCount}
                    hasUnsavedPhoto={photoForm.hasUnsavedPhoto}
                    saving={record.saving}
                    error={record.error}
                    onClose={record.close}
                    onConfirm={record.confirm}
                />

                <ConsentDialog
                    open={consent.dialogOpen}
                    onClose={consent.closeDialog}
                    onConfirm={() => {
                        consent.confirm()
                        setToast("Souhlas s fotodokumentací potvrzen.")
                    }}
                />

                <Toast message={toast} />
            </div>
        </>
    )
}
