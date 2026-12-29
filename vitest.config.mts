import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

/** Testy čisté logiky (bez prohlížeče). Zkratka @/ míří do kořene projektu jako v tsconfig.json. */
export default defineConfig({
    resolve: {
        alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
    },
    test: {
        include: ["tests/**/*.test.ts"],
    },
})
