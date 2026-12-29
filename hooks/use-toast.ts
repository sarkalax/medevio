import { useEffect, useState } from "react"

/** Krátké oznámení, které samo zmizí po pár vteřinách. */
export function useToast(durationMs = 4500) {
    const [message, setMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!message) return
        const timer = setTimeout(() => setMessage(null), durationMs)
        return () => clearTimeout(timer)
    }, [message, durationMs])

    return [message, setMessage] as const
}
