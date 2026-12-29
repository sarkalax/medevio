import { AppBar } from "@/components/app-bar"
import { LogoutButton } from "@/components/logout-button"
import { OpenRequestForm } from "@/forms/open-request-form"
import { hasAccess } from "@/lib/access"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

/** Otevření požadavku podle ID. Jen pro přihlášené: nejdřív kód, pak ID. */
export default function Home() {
    return (
        <Suspense fallback={<AppBar />}>
            <Content />
        </Suspense>
    )
}

async function Content() {
    if (!(await hasAccess())) redirect("/login")

    return (
        <>
        <AppBar actions={<LogoutButton />} />
        <main className="mx-auto mt-14 flex w-full max-w-xl flex-col gap-6 px-4 pb-16">
            <header className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">Sledování kožních útvarů</h1>
                <p className="text-[15px] leading-6 text-ink-secondary">
                    Sleduje kožní útvary pacienta v čase. Sbírá snímky z jeho požadavků v Medevio,
                    seskupuje je podle kožního útvaru, porovnává před a po a ukazuje, jak se mění
                    velikost a kritéria ABCDE, která zadal lékař. Snímky nehodnotí a diagnózu
                    nestanovuje.
                </p>
            </header>

            <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
                <h2 className="text-[17px] font-semibold tracking-tight">Otevřít požadavek pacienta</h2>
                <OpenRequestForm />
            </section>

            <p className="text-center text-[13px] text-ink-secondary">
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
