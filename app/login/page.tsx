import { AppBar } from "@/components/app-bar"
import { LoginForm } from "@/forms/login-form"
import Link from "next/link"
import { Suspense } from "react"

export const metadata = { title: "Přihlášení | Sledování kožních útvarů" }

/** Vstup do aplikace s daty kliniky. Ukázka na /demo je přístupná bez kódu. */
export default function LoginPage({ searchParams }: PageProps<"/login">) {
    return (
        <>
            <AppBar />
            <main className="mx-auto mt-14 flex w-full max-w-md flex-col gap-6 px-4 pb-16">
                <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
                    <header className="flex flex-col gap-1">
                        <h1 className="text-[17px] font-semibold tracking-tight">Přihlášení</h1>
                        <p className="text-[13px] leading-5 text-ink-secondary">
                            Aplikace pracuje s daty kliniky v Medevio. Pro pokračování zadejte
                            přístupový kód.
                        </p>
                    </header>
                    <Suspense fallback={<LoginForm next={null} />}>
                        <LoginWithTarget searchParams={searchParams} />
                    </Suspense>
                </section>

                <p className="text-[13px] text-ink-secondary">
                    Bez kódu si můžete aplikaci{" "}
                    <Link href="/demo" className="font-medium text-primary-pressed underline">
                        vyzkoušet na ukázkových datech
                    </Link>
                    .
                </p>
            </main>
        </>
    )
}

async function LoginWithTarget({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
    const { next } = await searchParams
    return <LoginForm next={typeof next === "string" ? next : null} />
}
