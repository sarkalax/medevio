export function Toast({ message }: { message: string | null }) {
    if (!message) return null
    return (
        <div
            role="status"
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-ink px-4 py-2.5 text-[13px] font-medium text-white shadow-float"
        >
            {message}
        </div>
    )
}
