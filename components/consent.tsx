"use client"

import { Button, Checkbox } from "@/ui"
import { X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ConsentDialog({
    open,
    onClose,
    onConfirm,
}: {
    open: boolean
    onClose: () => void
    onConfirm: () => void
}) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === ref.current) onClose()
            }}
            className="m-auto w-[min(480px,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-float backdrop:bg-ink/40"
        >
            {/* key = open: při každém otevření se zaškrtávátko vrátí do výchozího stavu */}
            <ConsentForm
                key={String(open)}
                onClose={onClose}
                onConfirm={onConfirm}
            />
        </dialog>
    )
}

function ConsentForm({
    onClose,
    onConfirm,
}: {
    onClose: () => void
    onConfirm: () => void
}) {
    const [checked, setChecked] = useState(false)
    return (
        <div className="flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-[17px] font-semibold tracking-tight">
                        Souhlas s fotodokumentací
                    </h2>
                    <p className="mt-1 text-[13px] leading-5 text-ink-secondary">
                        Před focením pacienta poučte o tom, proč se fotografie
                        pořizují a že se uloží do zdravotní dokumentace.
                        Potvrzení se uvede v zápisu do záznamu návštěvy.
                    </p>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Zavřít"
                    onClick={onClose}
                >
                    <X />
                </Button>
            </div>
            <Checkbox
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
                label="Pacient podepsal informovaný souhlas (včetně fotodokumentace)"
            />
            <div className="flex justify-end gap-2">
                <Button variant="secondary" size="md" onClick={onClose}>
                    Zrušit
                </Button>
                <Button size="md" disabled={!checked} onClick={onConfirm}>
                    Potvrdit souhlas
                </Button>
            </div>
        </div>
    )
}
