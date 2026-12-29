import type { MedevioError } from "@/lib/medevio"
import Link from "next/link"

const HINTS: Record<MedevioError["kind"], { title: string; text: string }> = {
    "not-configured": {
        title: "Aplikace není nastavená",
        text: "Na serveru chybí MEDEVIO_API_KEY nebo MEDEVIO_CLINIC_SLUG. Doplňte je do souboru .env.",
    },
    unauthorized: {
        title: "API klíč není platný",
        text: "Medevio klíč odmítlo. Zkontrolujte hodnotu v .env a zda klíč patří do prostředí, na které se aplikace ptá (MEDEVIO_API_URL).",
    },
    forbidden: {
        title: "Klíč nemá potřebná práva",
        text: "Klíč smí číst jen jinou část Medevio, nebo patří jiné klinice. Potřebuje právo čtení všech modulů.",
    },
    "not-found": {
        title: "Požadavek nenalezen",
        text: "Požadavek s tímto ID v nastavené klinice neexistuje. Zkontrolujte ID a slug kliniky.",
    },
    "rate-limited": {
        title: "Příliš mnoho dotazů",
        text: "Medevio dočasně omezilo počet volání. Zkuste to za chvíli.",
    },
    "bad-response": {
        title: "Nečekaná odpověď z Medevio",
        text: "API vrátilo data v jiném tvaru, než aplikace čeká. Podrobnosti jsou v logu serveru.",
    },
    unavailable: {
        title: "Medevio neodpovídá",
        text: "Zkuste to znovu za chvíli.",
    },
}

export function ErrorPanel({ error }: { error: MedevioError }) {
    const hint = HINTS[error.kind]
    return (
        <main className="mx-auto mt-14 w-full max-w-xl px-4">
            <div
                role="alert"
                className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6"
            >
                <h1 className="text-[17px] font-semibold tracking-tight">
                    {hint.title}
                </h1>
                <p className="text-[13px] leading-5 text-ink-secondary">
                    {hint.text}
                </p>
                <p className="rounded-lg bg-hover px-3 py-2 text-xs text-ink-muted">
                    {error.message}
                </p>
                <Link
                    href="/"
                    className="text-[13px] font-medium text-primary-pressed underline"
                >
                    Zpět na úvodní stránku
                </Link>
            </div>
        </main>
    )
}
