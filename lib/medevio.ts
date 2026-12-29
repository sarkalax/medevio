import "server-only"
import {
    errorBodySchema,
    requestDetailSchema,
    type RequestDetail,
} from "@/schemas/medevio"
import { z } from "zod"

/**
 * Klient Medevio API. Používá se jen na serveru: API klíč se
 * nikdy nedostane do prohlížeče. Slug kliniky je pevně z prostředí, nikdy z URL,
 * takže rozšíření nejde použít na cizí kliniku.
 */

const BASE_URL = process.env.MEDEVIO_API_URL ?? "https://api.medevio.cz"

export type MedevioErrorKind =
    | "not-configured"
    | "unauthorized"
    | "forbidden"
    | "not-found"
    | "rate-limited"
    | "bad-response"
    | "unavailable"

export class MedevioError extends Error {
    constructor(
        readonly kind: MedevioErrorKind,
        message: string,
        readonly status?: number,
        readonly code?: string,
    ) {
        super(message)
    }
}

export const UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function config() {
    const key = process.env.MEDEVIO_API_KEY
    const clinic = process.env.MEDEVIO_CLINIC_SLUG
    if (!key || !clinic) {
        throw new MedevioError(
            "not-configured",
            "Chybí MEDEVIO_API_KEY nebo MEDEVIO_CLINIC_SLUG v nastavení serveru.",
        )
    }
    return { key, clinic }
}

function kindFor(status: number): MedevioErrorKind {
    if (status === 401) return "unauthorized"
    if (status === 403) return "forbidden"
    if (status === 404) return "not-found"
    if (status === 429) return "rate-limited"
    return "unavailable"
}

/** Jedno volání API. Chybu sítě i chybovou odpověď převede na MedevioError. */
async function send(
    method: "GET" | "POST" | "PUT",
    path: string,
    { query = {}, body }: { query?: Record<string, string>; body?: unknown } = {},
): Promise<unknown> {
    const { key, clinic } = config()
    const url = new URL(
        `${BASE_URL}/external/v1/clinics/${encodeURIComponent(clinic)}${path}`,
    )
    for (const [name, value] of Object.entries(query)) {
        url.searchParams.set(name, value)
    }

    let response: Response
    try {
        response = await fetch(url, {
            method,
            headers: {
                Authorization: `Bearer ${key}`,
                ...(body === undefined ? {} : { "Content-Type": "application/json" }),
            },
            body: body === undefined ? undefined : JSON.stringify(body),
            cache: "no-store",
        })
    } catch {
        throw new MedevioError("unavailable", "Medevio API neodpovídá.")
    }

    const json: unknown = await response.json().catch(() => null)

    if (!response.ok) {
        const parsed = errorBodySchema.safeParse(json)
        throw new MedevioError(
            kindFor(response.status),
            parsed.success && parsed.data.error
                ? parsed.data.error
                : `Medevio API vrátilo ${response.status}.`,
            response.status,
            parsed.success ? (parsed.data.code ?? undefined) : undefined,
        )
    }
    return json
}

/** Načte data z API a odpověď ověří schématem. */
export async function get<S extends z.ZodType>(
    path: string,
    schema: S,
    query: Record<string, string> = {},
): Promise<z.infer<S>> {
    return unwrap(path, await send("GET", path, { query }), schema)
}

/** Odešle data do API (POST) a odpověď ověří schématem. */
export async function post<S extends z.ZodType>(
    path: string,
    body: unknown,
    schema: S,
): Promise<z.infer<S>> {
    return unwrap(path, await send("POST", path, { body }), schema)
}

/** Odpověď je { data: ... }. Nečekaný tvar převede na MedevioError. */
function unwrap<S extends z.ZodType>(path: string, body: unknown, schema: S): z.infer<S> {
    // Obálku a obsah ověřujeme zvlášť.
    const wrapped = z.object({ data: z.unknown() }).safeParse(body)
    const result = wrapped.success ? schema.safeParse(wrapped.data.data) : wrapped
    if (!result.success) {
        // Do logu jdou jen názvy chybných polí, nikdy data pacienta.
        console.error(
            "Medevio: odpověď neodpovídá schématu",
            path.replace(/[0-9a-f-]{36}/gi, ":id"),
            result.error.issues.map((issue) => issue.path.join(".")),
        )
        throw new MedevioError(
            "bad-response",
            "Medevio API vrátilo odpověď v nečekaném tvaru.",
        )
    }
    return result.data as z.infer<S>
}

export function getRequest(requestId: string): Promise<RequestDetail> {
    return get(`/patientRequests/${requestId}`, requestDetailSchema)
}

/**
 * Přepíše celý zdravotní záznam požadavku (Medevio si drží historii verzí).
 * Nevolat napřímo: saveRecord nejdřív načte stávající text a nový k němu připojí.
 */
export async function putClinicRecord(
    requestId: string,
    record: { text: string; visibleToPatient: boolean },
): Promise<void> {
    await send("PUT", `/patientRequests/${requestId}/clinic-medical-record`, {
        body: record,
    })
}
