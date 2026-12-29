import { AppBar } from "@/components/app-bar"
import { OpenRequestForm } from "@/forms/open-request-form"
import Link from "next/link"

export default function Home() {
    return (
        <>
        <AppBar />
        <main className="mx-auto mt-14 flex w-full max-w-xl flex-col gap-6 px-4 pb-16">
            <header className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">Sledování kožních útvarů</h1>
                <p className="text-[15px] leading-6 text-ink-secondary">
                    Sleduje kožní útvary pacienta v čase. Sbírá fotky z jeho požadavků v Medevio,
                    seskupuje je podle kožního útvaru, porovnává před a po a ukazuje, jak se mění
                    velikost a kritéria ABCDE, která zadal lékař. Fotky nehodnotí a diagnózu
                    nestanovuje.
                </p>
            </header>

            <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
                <h2 className="text-[17px] font-semibold tracking-tight">Otevřít požadavek pacienta</h2>
                <OpenRequestForm />
            </section>

            <p className="text-[13px] text-ink-secondary">
                Chcete se jen podívat, jak aplikace vypadá?{" "}
                <Link href="/demo" className="font-medium text-primary-pressed underline">
                    Vyzkoušet na ukázkových datech
                </Link>
                .
            </p>
        </main>
        </>
    )
}
