import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})

export const metadata: Metadata = {
    title: "Sledování kožních útvarů | Medevio rozšíření",
    description:
        "Sledování kožních útvarů v čase: snímky, porovnání, velikost a ABCDE zadané lékařem.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="cs"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
                {children}
            </body>
        </html>
    )
}
