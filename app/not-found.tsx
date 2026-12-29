import { AppBar } from "@/components/app-bar"
import Link from "next/link"

export const metadata = {
    title: "Stránka nenalezena | Sledování kožních útvarů",
}

/** Neexistující adresa i ID požadavku ve špatném tvaru (notFound() na stránce požadavku). */
export default function NotFound() {
    return (
        <>
            <AppBar />
            <main className="mx-auto mt-14 w-full max-w-md px-4 pb-16">
                <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
                    <h1 className="text-[17px] font-semibold tracking-tight">
                        Stránka nenalezena
                    </h1>
                    <p className="text-[13px] leading-5 text-ink-secondary">
                        Adresa nebo ID požadavku není platné. Rozšíření otevřete
                        z požadavku pacienta v Medevio, nebo zadejte ID
                        požadavku na úvodní stránce.
                    </p>
                    <Link
                        href="/"
                        className="text-[13px] font-medium text-primary-pressed underline"
                    >
                        Zpět na úvodní stránku
                    </Link>
                </section>
            </main>
        </>
    )
}
