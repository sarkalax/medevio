"use client"

import { IconButton } from "@/ui"
import { CircleHelp, X } from "lucide-react"
import { useRef } from "react"

const STEPS = [
    {
        title: "Otevření.",
        text: "Rozšíření otevřete z požadavku pacienta v Medevio. Snímky i zápis se uloží k tomuto požadavku. U formuláře vždy vidíte, ke kterému.",
    },
    {
        title: "Souhlas.",
        text: "Před prvním snímkem potvrďte souhlas s fotodokumentací. Pokud je uveden v dřívějším zápisu, aplikace ho převezme.",
    },
    {
        title: "Snímek.",
        text: "U sledovaného útvaru zvolte „Přidat snímek“, jinak „Nový kožní útvar“. Zaznamenejte největší rozměr v mm a kritéria ABCDE.",
    },
    {
        title: "Porovnání.",
        text: "U útvaru vidíte snímky v čase, porovnání před a po a vývoj velikosti a ABCDE.",
    },
    {
        title: "Zápis.",
        text: "„Připravit zápis“ připojí shrnutí na konec zdravotního záznamu požadavku jako novou verzi. Původní text se nemění. Zápis lze uložit po uložení snímku k tomuto požadavku.",
    },
]

const NOTES = [
    "Uložený snímek nelze v Medevio upravit ani smazat. Před uložením ho zkontrolujte.",
    "Dokumentační nástroj: snímky neanalyzuje, nehodnotí a nestanovuje diagnózu.",
]

/** Otazník v horní liště a okno s návodem k použití. */
export function HelpButton() {
    const ref = useRef<HTMLDialogElement>(null)
    const close = () => ref.current?.close()

    return (
        <>
            <IconButton
                label="Jak aplikaci používat"
                size="md"
                onClick={() => ref.current?.showModal()}
            >
                <CircleHelp />
            </IconButton>
            <dialog
                ref={ref}
                aria-labelledby="help-dialog-title"
                onClick={(event) => {
                    if (event.target === ref.current) close()
                }}
                className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-ink shadow-float backdrop:bg-ink/40"
            >
                <div className="flex flex-col gap-4 p-5">
                    <div className="flex items-start justify-between gap-4">
                        <h2
                            id="help-dialog-title"
                            className="text-[17px] font-semibold tracking-tight"
                        >
                            Jak aplikaci používat
                        </h2>
                        <IconButton label="Zavřít" onClick={close}>
                            <X />
                        </IconButton>
                    </div>

                    <ol className="flex list-decimal flex-col gap-2 pl-5 text-[13px] leading-5 text-ink-secondary">
                        {STEPS.map((step) => (
                            <li key={step.title}>
                                <strong className="font-semibold text-ink">
                                    {step.title}
                                </strong>{" "}
                                {step.text}
                            </li>
                        ))}
                    </ol>

                    <section className="flex flex-col gap-1.5 rounded-xl bg-hover px-4 py-3">
                        <h3 className="text-[13px] font-semibold">
                            Dobré vědět
                        </h3>
                        <ul className="flex list-disc flex-col gap-1 pl-4 text-[13px] leading-5 text-ink-secondary">
                            {NOTES.map((note) => (
                                <li key={note}>{note}</li>
                            ))}
                        </ul>
                    </section>
                </div>
            </dialog>
        </>
    )
}
